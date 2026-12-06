CARSOL AUTO — React asosidagi mahalliy internet-do‘kon.

TEXNOLOGIYALAR:
- React va JavaScript (Vite orqali).
- Mahsulotlar, savatcha, profillar, buyurtmalar va sozlamalar browser localStorage
  xotirasida saqlanadi.
- Do‘konning asosiy ma’lumotlari hozircha browser localStorage’da saqlanadi.
- Supabase Edge Function namunasi `supabase/functions/whoami` ichida mavjud.

ISHGA TUSHIRISH:
1. Node.js o‘rnatilgan bo‘lsin.
2. Loyiha papkasida `npm install` buyrug‘ini bajaring.
3. `npm run dev` buyrug‘ini bajaring.
4. Terminal ko‘rsatgan lokal manzilni brauzerda oching.
5. Tekshiruv/prod build uchun `npm run build` bajaring.

SUPABASE EDGE FUNCTION:
- `whoami` funksiyasi Supabase JWT bilan autentifikatsiya qilingan foydalanuvchini
  aniqlaydi va uning ID hamda emailini qaytaradi.
- Edge Function uchun `@supabase/server` npm orqali o‘rnatilmaydi; funksiya
  `npm:@supabase/server@1` modulini bevosita import qiladi.
- Supabase Edge Functions kerakli Supabase muhit o‘zgaruvchilarini avtomatik
  beradi. Secret keyni frontend kodiga yoki repoga qo‘shmang.
- Lokal ishlatish uchun Supabase CLI va Docker kerak: `supabase start`, so‘ng
  boshqa terminalda `supabase functions serve whoami`.
- Loyihaga bog‘langan Supabase CLI bilan joylash: `supabase functions deploy whoami`.

MAHSULOTLAR:
- Birinchi ishga tushganda loyihadagi namunaviy katalog localStorage’ga yoziladi.
- Admin paneldagi “Mahsulot qo‘shish” mavjud birinchi mahsulotdan mustaqil nusxa
  yaratadi. ID va mahsulot kodi takrorlanmas tarzda avtomatik yaratiladi.
- Nusxa faqat “Saqlash” bosilganda katalogga yoziladi; “Bekor qilish” nusxani
  tashlab yuboradi.
- Mahsulot rasmi brauzerda Data URL ko‘rinishida saqlanadi; rasm fayli 1 MB’dan
  kichik bo‘lishi kerak.

ADMIN VA PROFIL:
- Yangi ro‘yxatdan o‘tgan birinchi hisob ushbu brauzerda admin bo‘ladi.
- Admin boshqa mahalliy profillarga admin huquqini berishi mumkin.
- Bu demo/localStorage rejimi bo‘lib, admin huquqi yoki hisob server orqali
  himoyalanmaydi va faqat shu brauzer/profil ma’lumotlariga taalluqlidir.
- Mahsulotlar, savatcha, buyurtmalar va sozlamalar shu brauzer xotirasida qoladi.
- Buyurtma WhatsApp yoki Telegram’ga yuborilishidan oldin localStorage’ga yoziladi.
