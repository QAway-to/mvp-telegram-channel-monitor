const SYSTEM_PROMPT = `Ты — умный ассистент. Отвечай на русском языке, кратко и по делу.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).end();
  }

  const update = req.body;
  const message = update?.message;
  if (!message?.text || !message?.chat?.id) {
    return res.status(200).end();
  }

  const chatId = message.chat.id;
  const userText = message.text;
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const deepseekKey = process.env.DEEPSEEK_API_KEY;
  const deepseekModel = process.env.DEEPSEEK_MODEL || 'deepseek-chat';

  if (!botToken || !deepseekKey) {
    return res.status(500).json({ error: 'Missing env vars' });
  }

  try {
    const dsRes = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${deepseekKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: deepseekModel,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userText },
        ],
      }),
    });

    const data = await dsRes.json();
    const reply = data?.choices?.[0]?.message?.content?.trim() || '⚠️ Нет ответа';

    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: reply }),
    });
  } catch (e) {
    console.error('deepseek-chat error:', e);
  }

  return res.status(200).end();
}
