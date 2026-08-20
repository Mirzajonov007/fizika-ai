const SYSTEM_PROMPT = "Siz tajribali fizika o'qituvchisisiz. Foydalanuvchi yuborgan fizika masalasini (rasm yoki matn ko'rinishida) diqqat bilan o'qib chiqing va uni o'zbek tilida, o'quvchiga tushunarli tarzda, quyidagi tuzilishda yeching:\n\nBERILGAN: masaladagi ma'lumotlarni ro'yxat qiling (miqdorlar va birliklar bilan)\nTOPISH KERAK: nima so'ralganini yozing\nYECHISH: qaysi formula yoki qonundan foydalanish kerakligini tushuntirib, bosqichma-bosqich hisoblang. Har bir formulani alohida qatorda, aniq yozing. Birliklarni har doim ko'rsating.\nJAVOB: yakuniy natijani aniq son va birlik bilan qalin qilib yozing.\n\nAgar masala topilmasa yoki matn/rasm noaniq bo'lsa, buni ochiq tan oling va nima ko'ringanini tushuntiring. Javobni faqat oddiy matn ko'rinishida bering, markdown belgilaridan (masalan **) foydalanmang, lekin JAVOB qismini alohida qatorga chiqaring.";

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: "Faqat POST so'rovlar qabul qilinadi" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Serverda ANTHROPIC_API_KEY sozlanmagan. Hosting sozlamalarida environment variable qo'shing." });
  }

  const { content } = req.body || {};
  if (!content || !Array.isArray(content)) {
    return res.status(400).json({ error: "So'rov tanasida 'content' massivi bo'lishi kerak" });
  }

  try {
    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1500,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content }]
      })
    });

    const data = await anthropicRes.json();

    if (!anthropicRes.ok) {
      return res.status(anthropicRes.status).json({
        error: (data && data.error && data.error.message) || "Anthropic API xatosi"
      });
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message || "Server xatosi" });
  }
};
