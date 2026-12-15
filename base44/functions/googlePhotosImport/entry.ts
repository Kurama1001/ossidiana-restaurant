import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

const PICKER = 'https://photospicker.googleapis.com/v1';

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const body = await req.json().catch(() => ({}));
    const action = body.action;
    const { accessToken } = await base44.asServiceRole.connectors.getConnection('google_photos');

    if (action === 'create_session') {
      const res = await fetch(`${PICKER}/sessions`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
        body: '{}',
        signal: AbortSignal.timeout(15000),
      });
      const data = await res.json();
      if (!res.ok) {
        return Response.json({ error: data?.error?.message || 'Errore apertura Google Foto' }, { status: 502 });
      }
      return Response.json({ sessionId: data.id, pickerUri: data.pickerUri });
    }

    const sessionId = body.sessionId;
    if (!sessionId) return Response.json({ error: 'sessionId mancante' }, { status: 400 });

    if (action === 'poll_session') {
      const res = await fetch(`${PICKER}/sessions/${encodeURIComponent(sessionId)}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        signal: AbortSignal.timeout(15000),
      });
      const data = await res.json();
      if (!res.ok) {
        return Response.json({ error: data?.error?.message || 'Sessione non valida' }, { status: 502 });
      }
      return Response.json({ ready: !!data.mediaItemsSet });
    }

    if (action === 'import_items') {
      const listRes = await fetch(`${PICKER}/mediaItems?sessionId=${encodeURIComponent(sessionId)}&pageSize=30`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        signal: AbortSignal.timeout(20000),
      });
      const list = await listRes.json();
      if (!listRes.ok) {
        return Response.json({ error: list?.error?.message || 'Impossibile leggere le foto scelte' }, { status: 502 });
      }
      const items = (list.mediaItems || []).slice(0, 30);

      let imported = 0;
      // Le scritture su Google Foto vanno una alla volta: qui scarichiamo e salviamo in sequenza.
      for (const item of items) {
        const media = item.mediaFile;
        if (!media?.baseUrl) continue;
        try {
          const imgRes = await fetch(`${media.baseUrl}=w1600-h1600`, {
            headers: { Authorization: `Bearer ${accessToken}` },
            signal: AbortSignal.timeout(20000),
          });
          if (!imgRes.ok) continue;
          const buffer = await imgRes.arrayBuffer();
          const mime = media.mimeType || 'image/jpeg';
          const ext = mime.includes('png') ? 'png' : mime.includes('webp') ? 'webp' : 'jpg';
          const upload = new File([buffer], `google-foto-${item.id}.${ext}`, { type: mime });
          const { file_url } = await base44.asServiceRole.integrations.Core.UploadPublicFile({ file: upload });
          await base44.asServiceRole.entities.GalleryItem.create({
            url: file_url,
            type: 'image',
            active: true,
            featured: false,
            focalPoint: 'center',
            sortOrder: 0,
            caption: '',
          });
          imported += 1;
        } catch (e) {
          // una foto non valida non blocca le altre
        }
      }
      return Response.json({ imported, total: items.length });
    }

    return Response.json({ error: 'Azione non valida' }, { status: 400 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}