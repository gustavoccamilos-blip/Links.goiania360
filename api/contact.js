export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido.' });
  const { nome, telefone, email, empreendimento = '', website = '' } = req.body || {};
  // Honeypot anti-spam: bots que preenchem este campo recebem resposta neutra.
  if (website) return res.status(200).json({ ok: true });
  if (!nome || !telefone || !email) return res.status(400).json({ error: 'Preencha nome, telefone e e-mail.' });
  if (String(nome).length > 120 || String(telefone).length > 30 || String(email).length > 180 || String(empreendimento).length > 180)
    return res.status(400).json({ error: 'Um dos campos excedeu o tamanho permitido.' });
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email));
  if (!validEmail) return res.status(400).json({ error: 'Informe um e-mail válido.' });
  if (!process.env.RESEND_API_KEY || !process.env.LEAD_EMAIL || !process.env.FROM_EMAIL)
    return res.status(500).json({ error: 'O recebimento ainda não foi configurado pelo administrador.' });
  const safe = value => String(value || '').replace(/[<>]/g, '').trim();
  const message = {
    from: process.env.FROM_EMAIL,
    to: [process.env.LEAD_EMAIL],
    reply_to: safe(email),
    subject: `Novo contato pelo Goiânia 360 — ${safe(nome)}`,
    text: `Novo lead recebido pelo site Goiânia 360\n\nNome: ${safe(nome)}\nTelefone: ${safe(telefone)}\nE-mail: ${safe(email)}\nEmpreendimento de interesse: ${safe(empreendimento) || 'Não informado'}`
  };
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(message)
    });
    if (!response.ok) return res.status(502).json({ error: 'O serviço de e-mail não confirmou o envio. Tente novamente mais tarde.' });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ error: 'Falha ao enviar. Tente novamente mais tarde.' });
  }
}
