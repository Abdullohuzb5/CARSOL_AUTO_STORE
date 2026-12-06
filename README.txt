CARSOL AUTO — React asosidagi mahalliy internet-do‘kon.

TEXNOLOGIYALAR:
- React va JavaScript (Vite orqali).
- Mahsulotlar, savatcha, profillar, buyurtmalar va sozlamalar browser localStorage
  xotirasida saqlanadi.
- Firebase, Supabase, backend yoki ma’lumotlar bazasi ishlatilmaydi.

ISHGA TUSHIRISH:
1. Node.js o‘rnatilgan bo‘lsin.
2. Loyiha papkasida `npm install` buyrug‘ini bajaring.
3. `npm run dev` buyrug‘ini bajaring.
4. Terminal ko‘rsatgan lokal manzilni brauzerda oching.
5. Tekshiruv/prod build uchun `npm run build` bajaring.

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
