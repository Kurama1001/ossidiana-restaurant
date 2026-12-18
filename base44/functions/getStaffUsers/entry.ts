import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

const STAFF_ROLES = ['admin', 'cameriere', 'cucina'];

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const result = await base44.asServiceRole.entities.User.list();
    const users = Array.isArray(result) ? result : (result?.items || []);
    const staff = users
      .filter((u) => STAFF_ROLES.includes(u.role))
      .map((u) => ({
        id: u.id,
        full_name: u.full_name || '',
        email: u.email || '',
        role: u.role,
      }))
      .sort((a, b) => (a.full_name || a.email).localeCompare(b.full_name || b.email));

    return Response.json({ staff });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}