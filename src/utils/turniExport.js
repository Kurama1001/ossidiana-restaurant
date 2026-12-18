import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';

const RUOLI = { admin: 'Admin', cameriere: 'Cameriere', cucina: 'Cucina', bar: 'Bar', user: 'Utente' };
const TURNO_LABEL = { pranzo: 'Pranzo', cena: 'Cena' };

const giornoLabel = (iso) => format(new Date(iso + 'T12:00:00'), 'EEEE d MMMM yyyy', { locale: it });

function ordinaTurni(turni) {
  return [...turni].sort((a, b) => {
    const d = String(a.data || '').localeCompare(String(b.data || ''));
    if (d !== 0) return d;
    const t = (a.turno === 'pranzo' ? 0 : 1) - (b.turno === 'pranzo' ? 0 : 1);
    if (t !== 0) return t;
    return String(a.user_name || '').localeCompare(String(b.user_name || ''));
  });
}

function raggruppa(turni) {
  const gruppi = [];
  ordinaTurni(turni).forEach(t => {
    const chiave = `${t.data}|${t.turno}`;
    const ultimo = gruppi[gruppi.length - 1];
    if (ultimo && ultimo.chiave === chiave) ultimo.righe.push(t);
    else gruppi.push({ chiave, data: t.data, turno: t.turno, righe: [t] });
  });
  return gruppi;
}

export function exportTurniExcel(turni, periodoLabel) {
  const rows = [
    ['Turni — Ossidiana Restaurant'],
    [`Periodo: ${periodoLabel}`],
    [`Esportato il ${format(new Date(), 'dd/MM/yyyy HH:mm')}`],
    [],
    ['Data', 'Giorno', 'Turno', 'Dipendente', 'Ruolo', 'Inizio', 'Fine', 'Note'],
  ];

  ordinaTurni(turni).forEach(t => {
    rows.push([
      t.data || '',
      t.data ? giornoLabel(t.data) : '',
      TURNO_LABEL[t.turno] || t.turno || '',
      t.user_name || t.user_email || '',
      RUOLI[t.ruolo] || t.ruolo || '',
      t.ora_inizio || '',
      t.ora_fine || '',
      t.note || '',
    ]);
  });

  rows.push([]);
  rows.push(['Totale turni', turni.length]);

  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws['!cols'] = [{ wch: 12 }, { wch: 26 }, { wch: 10 }, { wch: 24 }, { wch: 12 }, { wch: 8 }, { wch: 8 }, { wch: 32 }];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Turni');
  XLSX.writeFile(wb, `turni_${new Date().toISOString().split('T')[0]}.xlsx`);
}

export function exportTurniPdf(turni, periodoLabel) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const marginX = 14;
  const fondoPagina = 280;
  let y = 18;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('Turni — Ossidiana Restaurant', marginX, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(110);
  doc.text(`Periodo: ${periodoLabel}`, marginX, y);
  y += 4.5;
  doc.text(`Esportato il ${format(new Date(), 'dd/MM/yyyy HH:mm')} · ${turni.length} turni`, marginX, y);
  y += 8;
  doc.setTextColor(0);

  raggruppa(turni).forEach(g => {
    if (y > fondoPagina - 14) { doc.addPage(); y = 18; }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(`${giornoLabel(g.data)} · ${TURNO_LABEL[g.turno] || g.turno}`, marginX, y);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    g.righe.forEach(t => {
      if (y > fondoPagina) { doc.addPage(); y = 18; }
      const orario = t.ora_inizio || t.ora_fine ? `  ${t.ora_inizio || '?'}–${t.ora_fine || '?'}` : '';
      const ruolo = RUOLI[t.ruolo] || t.ruolo || '';
      const riga = `${t.user_name || t.user_email || '—'}${ruolo ? ` (${ruolo})` : ''}${orario}`;
      doc.text(riga, marginX + 4, y);
      y += 4.5;
      if (t.note) {
        if (y > fondoPagina) { doc.addPage(); y = 18; }
        doc.setTextColor(120);
        doc.setFontSize(8.5);
        doc.text(`Nota: ${t.note}`, marginX + 8, y);
        doc.setFontSize(9.5);
        doc.setTextColor(0);
        y += 4;
      }
    });

    y += 3;
  });

  if (turni.length === 0) {
    doc.setFontSize(10);
    doc.setTextColor(110);
    doc.text('Nessun turno registrato in questo periodo.', marginX, y);
  }

  doc.save(`turni_${new Date().toISOString().split('T')[0]}.pdf`);
}