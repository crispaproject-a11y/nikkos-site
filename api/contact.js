export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

  const { name, phone, form_name } = req.body || {};

  if (!phone) return res.status(400).json({ error: 'Phone required' });

  const lines = ['📩 <b>Нова заявка з сайту nikkos.online</b>'];
  if (form_name) lines.push(`📋 Форма: ${form_name}`);
  if (name) lines.push(`👤 Ім'я: ${name}`);
  lines.push(`📞 Телефон: ${phone}`);

  const text = lines.join('\n');

  const tgRes = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: 'HTML' }),
  });

  const tgData = await tgRes.json();
  if (!tgData.ok) return res.status(500).json({ error: 'Telegram error', detail: tgData });

  res.status(200).json({ ok: true });
}
