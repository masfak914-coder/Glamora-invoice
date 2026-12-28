'use strict';
const field = id => document.getElementById(id);
const value = id => field(id).value.trim();
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const template = new Image();
const dateText = id => value(id).split('-').reverse().join('/');
const cents = id => Math.round((Number(value(id)) || 0) * 100);
const money = n => (n / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function render() {
  const charges = ['fee', 'deposit', 'delivery'].map(cents);
  const total = charges.reduce((a, b) => a + b, 0);
  const paid = cents('paid');
  const due = total - paid;
  const status = due === 0 && (total > 0 || value('fee')) ? 'Paid' : 'Pending';
  field('paid').setCustomValidity(due < 0 ? 'Amount paid exceeds the total payable.' : '');
  field('num').setCustomValidity(value('num') ? '' : 'Enter an invoice number.');
  field('customer').setCustomValidity(value('customer') ? '' : 'Enter a customer name.');
  field('back').min = value('collect');
  field('total').textContent = 'Rs. ' + money(total);
  field('balance').textContent = 'Rs. ' + money(due);
  field('status').value = status;
  if (!template.naturalWidth) return;
  ctx.setTransform(4, 0, 0, 4, 0, 0);
  ctx.drawImage(template, 0, 0, 595.5, 842);
  ctx.fillStyle = 'white';
  for (const rect of [[135.25, 117, 62, 17], [358, 117, 110, 17], [169, 535, 120, 16], [169, 558, 120, 16]]) ctx.fillRect(...rect);
  ctx.fillStyle = '#151515';
  function line(text, x, y, width, strong = false) {
    ctx.font = (strong ? 'bold ' : '') + '9.5px Arial, sans-serif';
    ctx.fillText(text, x, y, width);
  }
  ctx.textAlign = 'left';
  line(value('num'), 135.3, 128.6, 155);
  line(dateText('issued'), 360, 128.6, 162);
  line(value('customer'), 145, 180.3, 385);
  line(value('phone'), 145, 205.8, 385);
  line(value('setName'), 145, 252.2, 385);
  line(value('extras'), 145, 274.9, 385);
  line(dateText('eventDay'), 125, 297.6, 165);
  line(dateText('collect'), 380, 297.6, 148);
  line(dateText('back'), 125, 320.3, 165);
  line(value('duration'), 380, 320.3, 148);
  line(value('method'), 170.4, 546.4, 350);
  line(status, 170.4, 569, 350);
  ctx.textAlign = 'right';
  [...charges, total, paid, due].forEach((amount, i) =>
    line(money(amount), 531, 388 + i * 22.67, 200, i === 3 || i === 5));
}

// A single A4 PDF page with the same high-resolution image as the preview.
function makePDF() {
  const jpg = Uint8Array.from(atob(canvas.toDataURL('image/jpeg', 0.98).split(',')[1]), c => c.charCodeAt(0));
  const parts = [], offsets = [];
  let size = 0;
  function append(data) {
    const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
    parts.push(bytes);
    size += bytes.length;
  }
  function object(id, body) {
    offsets.push(size);
    append(id + ' 0 obj\n' + body + '\n');
    if (id === 4) { append(jpg); append('\nendstream\n'); }
    append('endobj\n');
  }
  append('%PDF-1.4\n');
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  object(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.276 841.89] /Resources << /XObject << /Invoice 4 0 R >> >> /Contents 5 0 R >>');
  object(4, '<< /Type /XObject /Subtype /Image /Width ' + canvas.width + ' /Height ' + canvas.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>\nstream');
  const ops = 'q 595.276 0 0 841.89 0 0 cm /Invoice Do Q\n';
  object(5, '<< /Length ' + ops.length + ' >>\nstream\n' + ops + 'endstream');
  const start = size;
  append('xref\n0 6\n0000000000 65535 f \n');
  offsets.forEach(offset => append(String(offset).padStart(10, '0') + ' 00000 n \n'));
  append('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + start + '\n%%EOF\n');
  return new Blob(parts, { type: 'application/pdf' });
}

function resetForm() {
  field('invoice').reset();
  const now = new Date();
  field('issued').value = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  render();
}
field('clear').onclick = () => { if (confirm('Clear all invoice details?')) resetForm(); };
field('invoice').oninput = render;
field('invoice').onsubmit = async e => {
  e.preventDefault();
  await template.decode();
  render();
  if (!field('invoice').reportValidity()) return;
  const link = document.createElement('a');
  link.download = 'GLM-' + value('num').replace(/[^a-z0-9_-]/gi, '-') + '.pdf';
  link.href = URL.createObjectURL(makePDF());
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
};
template.onload = render;
template.src = templateURL;
resetForm();
