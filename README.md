# Fizika Yechim — joylashtirish (deploy) qo'llanmasi

Bu saytda ikki qism bor:
- `index.html`, `styles.css` — frontend (dizayn va kamera/klaviatura logikasi)
- `api/solve.js` — backend (Google Gemini API bilan xavfsiz ishlaydigan server funksiyasi, **bepul**)

Frontend hech qachon API kalitini o'zida saqlamaydi — u faqat `/api/solve` manziliga so'rov yuboradi, kalit esa serverda, environment variable sifatida turadi.

## 1. Gemini API kalitini oling (bepul, karta talab qilinmaydi)

1. https://aistudio.google.com/apikey manziliga o'ting.
2. Google akkountingiz bilan kiring.
3. **Create API key** tugmasini bosing.
4. Chiqqan kalitni nusxalab oling.

Eslatma: bepul tarifda kunlik va daqiqalik so'rovlar soni cheklangan (odatda bir necha yuzta so'rov/kun — oddiy o'quv sayti uchun yetarli). Aniq joriy limitlarni https://ai.google.dev/gemini-api/docs/rate-limits sahifasidan tekshirishingiz mumkin, chunki Google ularni vaqti-vaqti bilan o'zgartirib turadi.

## 2. Loyihani GitHub'ga joylashtiring

1. GitHub'da yangi repository yarating.
2. Shu papkadagi barcha fayllarni (`index.html`, `styles.css`, `api/solve.js`, `package.json`, `vercel.json`) o'sha repository'ga yuklang.

## 3. Vercel'da deploy qiling (bepul)

1. https://vercel.com ga kiring (GitHub akkountingiz bilan ro'yxatdan o'tish mumkin).
2. **Add New → Project** tugmasini bosing va GitHub repository'ngizni tanlang.
3. **Environment Variables** bo'limida quyidagini qo'shing:
   - Key: `GEMINI_API_KEY`
   - Value: (1-qadamda olgan kalitingiz)
4. **Deploy** tugmasini bosing. Bir necha soniyadan so'ng saytingiz `https://loyiha-nomi.vercel.app` manzilida ishga tushadi.

Vercel'ning shaxsiy loyihalar uchun bepul (Hobby) tarifi ham yetarli — kredit karta talab qilinmaydi.

## Diqqat: nega hozir "Failed to fetch" chiqmoqda

`/api/solve` — bu server funksiyasi, u faqat saytni Vercel (yoki shunga o'xshash hosting)ga **deploy qilganingizdan keyin** ishlaydi. Agar `index.html` faylini kompyuteringizda ikki marta bosib, brauzerda to'g'ridan-to'g'ri ochsangiz (`file://...`), server umuman ishlamaydi va bu xatolik chiqaveradi. Yuqoridagi 1–3 qadamlarni bajarib, saytni haqiqiy manzilga (`https://...vercel.app`) joylashtirgandan keyingina kamera/klaviatura orqali yechim ishlay boshlaydi.

## Boshqa hostinglar (Netlify, Railway va h.k.)

Ular ham xuddi shu tamoyilda ishlaydi:
- `index.html` va `styles.css` — statik fayllar sifatida joylashtiriladi
- `api/solve.js` — Node.js server funksiyasi/route sifatida ishga tushiriladi (platformaga qarab `req.body`ni JSON qilib parse qilish sozlamasi kerak bo'lishi mumkin)
- `GEMINI_API_KEY` — albatta environment variable sifatida qo'shilishi kerak, kodga yozib qo'yilmasin

## Lokal test qilish

Vercel CLI orqali:
```
npm install -g vercel
vercel dev
```
Bu buyruq `http://localhost:3000` manzilida saytni ishga tushiradi va `/api/solve` funksiyasini ham lokal simulyatsiya qiladi. Loyiha papkasida `.env` fayl yaratib, ichiga `GEMINI_API_KEY=...` qatorini qo'shing (`.env.example` faylga qarang).
