// 손님 문의를 수파베이스 inquiries 표에 저장합니다.
// 주소와 공개용 열쇠는 Vercel 환경변수에서 읽습니다. 코드에는 값을 쓰지 않습니다.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return res.status(500).json({ ok: false });

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  // 사람 눈에 안 보이는 칸이 채워져 있으면 자동 프로그램으로 보고 저장하지 않습니다.
  if (body.website) return res.status(200).json({ ok: true });

  const text = v => (typeof v === 'string' ? v.trim() : '');
  const row = { name: text(body.name), contact: text(body.contact), item: text(body.item), message: text(body.message) };
  const valid = row.name && row.name.length <= 50
    && row.contact.length >= 5 && row.contact.length <= 100
    && row.item.length <= 100
    && row.message && row.message.length <= 2000
    && body.agree === true;
  if (!valid) return res.status(400).json({ ok: false });

  const saved = await fetch(url + '/rest/v1/inquiries', {
    method: 'POST',
    headers: { apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(row)
  });
  return res.status(saved.ok ? 200 : 502).json({ ok: saved.ok });
};
