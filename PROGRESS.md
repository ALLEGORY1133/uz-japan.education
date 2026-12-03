# PROGRESS

Oxirgi yangilanish: 2026-10-29 (zip uzjapan_17 dan davom)

## Tugagan
- 2026-12-03 Render (bepul sinov): `render.yaml` (Blueprint) — `uzjapan-backend` (Docker, rootDir backend, frankfurt) + `uzjapan-db` (Postgres free). `SERVE_MEDIA=1` da media Django orqali beriladi (nginx yo'q joyda). Dockerfile CMD endi `${PORT:-8000}` va `${GUNICORN_WORKERS:-3}`. `.gitattributes`: `*.sh` doim LF. Bepul tarifda media qayta ishga tushganda o'chadi, baza 30 kun.
- 2026-12-03 Netlify: `web/` va `admin/` alohida Netlify loyihasi sifatida (Base directory = `web` yoki `admin`, `netlify.toml` shu papkada). `NETLIFY=true` da `output: standalone` o'chadi. Backend ulanmagan bo'lsa web bo'sh ma'lumot bilan ochiladi (getHome/getUniversities/getNews/getNewsPage zaxira qiymat qaytaradi). Backend (Django) Netlify'da ishlamaydi — alohida joylanadi, so'ng `API_URL`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_MEDIA_URL` Netlify env'ga yoziladi.
- Saytda bosh sahifa, universitetlar, yangiliklar, "Biz haqimizda" (fotorealistik banner, 3 tilli), talaba kabineti.
- Kabinet: faqat email bilan kirish (ixtiyoriy kod: `CABINET_REQUIRE_CODE=1`), ariza holati + murojaatlar va admin javoblari.
- Admin: arizalar (faqat o'qish, ZIP yuklash), murojaatlar + javob yuborish, KPI, login/parolni tiklash/bloklash.
- Yangi o'zbek alifbosi: sayt, admin, backend xabarlari, model nomlari, KPI, demo ma'lumotlar. `convert_alphabet` buyrug'i (bazadagi matnlar uchun).
- Fayl xavfsizligi (virus/skaner tekshiruvi), shriftlar serverda (@fontsource).
- Migratsiya `applications/0007_repair_missing_columns` (bazada `reply` ustuni yo'q bo'lgan 500 xatosi uchun).

- RBAC: 3 rol — platform_admin, university_rep, content_manager (Kontent menejeri: slayder, sayt media, yangilik/tadbir, statistika, media kutubxonasi; arizalar/murojaatlar/foydalanuvchilar/KPI/tarix/sozlamalar/universitetlarga KIRA OLMAYDI). Migratsiya accounts/0003. Oxirgi yangilanish: 2026-10-27.
- Yordamchi (AI'siz, qoidalar + qidiruv): backend/apps/assistant (engine.py, views.py). `POST /api/public/assistant/` (mehmonlar, ochiq ma'lumot, uz/en/ja) va `POST /api/admin/assistant/` (rolga qarab: admin hammasi, vakil o'z universiteti, menejer faqat kontent). Veb: components/Assistant.tsx + assistant.css; admin: components/AdminAssistant.tsx. Keyin LLM ulash mumkin (engine natijasini modelga berish).
- Dinamik RBAC: superadmin admin paneldagi «Rollar» sahifasida rol yaratadi va bo'limlar bo'yicha Ko'rish/Tahrirlash beradi (bo'limlar: arizalar, murojaatlar, KPI, slayder, sayt media, media kutubxonasi, yangilik, statistika, sozlamalar, tarix). Foydalanuvchi formasida bitta «Rol» ro‘yxati (tayyor rollar + yaratilgan rollar, `/roles/options/`, `role_key`). Backend: accounts/rbac.py, roles_api.py, core/permissions.SectionPermission; migratsiya accounts/0004_roles. Foydalanuvchilar va rollarni boshqarish faqat platform_admin. Login endi has_panel_access bo'yicha (avval kontent menejeri kira olmasdi — tuzatildi).
- Admin: fayl yuklash jarayoni (UploadTray): foiz, MB, tezlik, qolgan vaqt, bekor qilish, «server tekshirmoqda» holati. lib/api.ts XHR orqali (`uzj-upload` hodisasi). Faqat adminda; saytdagi ariza hujjatlari yuklashida hali yo'q.
- Qabul holati sanalar bo'yicha: `University.effective_status` (boshlanish sanasi kelmagan → «Tez orada», muddat o'tgan → «Yopiq»). Public API `admission_status` shuni qaytaradi; web'da ariza tugmasi/formasi faqat `open` da, `soon` da «Ariza qabuli boshlanadi: sana» ko'rsatiladi; backend ham arizani rad etadi.
- Media izohlari (caption) rasm/video ustida animatsiya bilan (MediaView `.mv-cap`).
- Admin kiritgan `*_uz` matnlar saqlashda avtomatik yangi alifboga o'tadi (core/apps.py pre_save + alphabet.normalize_instance, havola/email'ga tegmaydi); entrypoint har ishga tushganda `convert_alphabet` ham ishlaydi.
- Yordamchi qidiruvi yaxshilandi: fold x/h, q/k, w/v; universitet nomi bo'yicha so'z/prefiks/yaqin yozilish (jahon, milliy, milli), bir nechta mos kelsa hammasini ko'rsatadi; yo'nalish/talab/yangilik/tavsif bo'yicha umumiy qidiruv; «qachon boshlanadi» intenti.
- Bosh sahifa v2 (web/src/app/home2.css, components/Carousel.tsx): statistika hero tagida kartalar; bo'limlar ketma-ket (#students, #cooperation, #exchange), har biri animatsiyali karusel (scroll-snap, avto-aylanish, nuqtalar); universitetlar karuseli (banner/brend gradient, holat) + Marquee; yangiliklar karuseli (rasm yoki video, `news.video` API maydoni). Footerga «Foydali havolalar» ustuni (admin havolalari + JASSO/MEXT/JICA). Faqat sintaksis tekshirilgan, haqiqiy next build qilinmagan.
- Admin: nav'da «Sozlamalar» (avval «Aloqa va tarmoqlar») + kichik admin footer (Shell.tsx, skin.css `.admin-foot`).
- CORS: localhost va 127.0.0.1 juftligi avtomatik ruxsat (127.0.0.1:3011 dan login osilib qolardi). Backend qayta ishga tushirilsin.
- Gunicorn endi gthread (3 worker x 4 thread): sync worker brauzerning bo'sh preconnect ulanishlarida osilib qolardi (admin login/me/ javobsiz, curl esa ishlardi). Dockerfile CMD.
- Qaltirash tuzatildi (web+admin `steady.css`, oxirida import): hover/tilt'da element o'zi siljimaydi (kursor chekkada turganda titrash sababi: element qochib-qaytishi va 3D tilt teskari aloqasi). Soya/rang/ichki animatsiya qoldi. Brauzerda tekshirilmagan.
- Bosh sahifa v3 (home3.css, lib/demo.ts, public/demo/): rasm/video markazida. Hero → statistika kartalari → harakatdagi galereya lentasi → video band (sakura.mp4, matn ustida) → rasm ustida matnli karusel kartalar (talaba kabineti, universitetlar, yangiliklar; avto-aylanish 3.0–3.4 s) → onlayn ariza bandi (lanterns.mp4 fon). Demo tasvirlar (12 jpg + 2 mp4, ~1.5 MB) o'zim chizgan illyustratsiyalar (real foto emas — sandbox internetdan yuklay olmaydi); admin yuklagan rasm/banner/cover ustun turadi, yo'q joyda demo chiqadi (country/category bo'yicha). Skrinshot (SSR harness) bilan 1440 va 390 px tekshirilgan; haqiqiy next build qilinmagan.
- Real foto/video qo'yish: admin panelda universitet banner, yangilik cover/video, sayt media.
- Admin «Sayt rasm va videolari» endi joylar (slot) ko'rinishida: video_band, apply_bg, students_card, gallery_1..12; har birida joriy rasm (yoki demo), «Yuklash/Almashtirish», «Standartga qaytarish» + yo'riqnoma. Backend: SiteMedia.Key kengaytirildi, migratsiya content/0005_sitemedia_keys. Web home shu joylardan oladi, yo'q bo'lsa demo.
- Yangiliklar bosh sahifadan olib tashlandi; /news sahifasi tepasida karusel (rasm/video, demo fallback). NewsCard ham demo fallback ishlatadi.
- Footer ixcham: asosiy menyu ustuni olib tashlandi; faqat brend+tarmoqlar, foydali havolalar, aloqa, pastki qator.
- Haqiqiy fotosuratlar: sandbox foto saytlariga (Unsplash/Pexels/Wikimedia) kira olmaydi — demo rasmlar chizilgan. Foydalanuvchi real foto yuklashi kerak (web/public/demo/README.md).
- Yangiliklar karuseli bosh sahifaga qaytdi: «Biz haqimizda» video bandidan keyin (#exchange), so'ng talaba kabineti va universitetlar. Header: «Yangiliklar» → /news?category=news, «Tadbirlar» → ?category=event; faol havola kategoriya bo'yicha (ikkalasi bir vaqtda belgilanmaydi).
- Admin yon menyu telefon rejimiga faqat ≤640px da o'tadi (oldin ≤900px: DevTools ochiq tor oynada ham yashirinardi); 641–900px oralig'ida 220px keng, doim ko'rinadi.
- 2026-10-29 (yangi sessiya, sandbox): yordamchi (`backend/apps/assistant/engine.py`, 27 ta uz matn) va boshqa joylarda qolgan ESKI alifbo matnlari yangi alifboga o'tkazildi: web `global-error.tsx`, `[locale]/layout.tsx` (metadata), `i18n.ts` (`asst.hi`), admin `AdminAssistant.tsx`, settings/site-media/inquiries/universities sahifalari, backend `media_library.py`, `accounts/serializers.py`. Usul: faqat o'zbekcha literallar `core.alphabet.to_new_alphabet` orqali (butun fayl emas — universitet nomlari, masalan "Shiga", buzilmasligi uchun). Statik tekshiruv: 86 ta .py `ast` OK, web 45 + admin 36 fayl esbuild OK, i18n.ts da uz/en/ja 354 tadan, kalit yetishmovchiligi yo'q.
- 2026-10-29 (maqsad: tabiiy dizayn + alohida sahifalar + sahifa CMS):
  - Alohida sahifalar: `/news` (faqat yangilik), `/cooperation`, `/events` (`components/NewsListPage.tsx`); eski `/news?category=event|cooperation` shularga yo'naltiriladi; header va bosh sahifa havolalari yangilandi. i18n: `news.lead`, `coop.*`, `events.*` (3 tilda).
  - Rasm hover-zoom va Ken Burns olib tashlandi; o'rniga qoplama yumshoq qoraytiriladi (`web/src/app/natural.css`, eng oxirida ulanadi). Yorug' dog'lar/aurora/glow/ikonka halqalari yashirildi, gradientlar tekis rangga, burchaklar kichraytirildi, TiltRoot layout'dan olib tashlandi.
  - Statistika hero/header ustiga chiqmaydi (`.hs` margin-top: 0, oddiy oqim, bitta tekis panel).
  - Sahifa CMS: model `content.PageBlock` (migratsiya `content/0006_pageblock`, QO'LDA yozilgan — `makemigrations --check` bilan tekshirish kerak), `content/page_registry.py` (bo'limlar ro'yxati), `content/page_api.py`; `GET /api/public/blocks/`, `GET /api/admin/pages/`, `PATCH|DELETE /api/admin/pages/<key>/`; RBAC bo'limi `pages` (kontent menejeri ham kiradi). Web: `lib/blocks.ts` (`bt` matn, `bm` rasm/video, `bl` havola) — bosh sahifa (5 bo'lim), Biz haqimizda (4), Universitetlar/Yangilik/Hamkorlik/Tadbirlar sarlavha+fon. Maydon bo'sh bo'lsa standart matn/demo chiqadi. Admin: «Sahifalar va bölimlar» (`admin/src/app/(panel)/pages/page.tsx`): til tablari, rasm/video yuklash-o'chirish, havola, standartga qaytarish.
  - Brauzer tekshiruvi (Chromium, soxta api bilan): admin «Sahifalar» — til tablari, matn, rasm yuklash (multipart), saqlash xabari, standartga qaytarish (DELETE) ishladi; topilgan xato (saqlashda bo'lim qayta mount bo'lib xabar yo'qolardi) tuzatildi. Web sahifalar haqiqiy React SSR + to'liq CSS bilan ko'rilgan (statistika hero'dan 40px pastda).
  - Tekshirilmagan: Django/`next build` ishga tushmagan (sandbox'da PyPI/npm yopiq); faqat sintaksis (esbuild/ast) va i18n pariteti (361 kalit) tekshirilgan. Yangi bo'limlar ro'yxatini kengaytirish: `page_registry.py` + tegishli web sahifada `bt/bm` ishlatish.

- 2026-10-29 (rasmlar asl o'lchamda): kontent rasmlari qirqilmaydigan qilindi — `web/src/app/original.css` (eng oxirida ulanadi): yangilik muqovasi, `.card-cover`, karusel `.cs-pic`/`.ev-pic`, havola kartasi `.lc-media`, galereya (`.gallery .g`), galereya lentasi (`.gl-track`) endi `object-fit: contain` va balandlik rasm nisbatiga qarab. Fon rasm/videolar (hero, video band, ariza foni, bannerlar) matn ostida bo'lgani uchun `cover` qoldi. Admin: `admin/src/app/original.css` — oldindan ko'rish rasmlari to'liq ko'rinadi. Brauzerda tekshirilmagan (faqat sintaksis).
- 2026-10-30 (Sayt yangiliklari + yangilik videosi):
  - Yangi turkum `News.category = "platform"` («Sayt yangiliklari») — saytning o'zi haqidagi yangilik/ma'lumot. Alohida sahifa `/updates` (`NewsListPage` kind=platform, blok `updates.head`), headerda «E’lonlar», bosh sahifada video band yonidagi o'ng blok (`vb-ev`) endi shu yozuvlarni ko'rsatadi (`HomeView.updates`; oldingi «yaqinda bo'ladigan tadbirlar» bloki shu o'rinda almashtirildi, tadbirlar `/events` da). Bosh sahifa yangiliklar karuselidan `platform` chiqarib tashlangan. Blok sarlavhasi admin «Sahifalar» → `home.updates`.
  - Yangilik videosi: avval video faqat pastdagi «Yangilik galereyasi» da edi va ro'yxat kartalarida ko'rinmasdi. Endi `News.video` maydoni (yangilik formasida «Video (MP4/WebM)»): kartada avto-o'ynaydi (▶ belgisi bilan), yangilik sahifasi tepasida pleyer. Galereyadagi video ham saqlanadi (eski yozuvlar uchun `video` bo'sh bo'lsa shu olinadi).
  - Migratsiya `content/0009_news_video_platform` (QO'LDA yozilgan; `video` maydoni, `category` choices, 3 ta boshlang'ich «Sayt yangiligi» yozuvi RunPython bilan — admin o'chirishi/tahrirlashi mumkin). Admin: `/updates` sahifasi, menyuda «Hamkorlik yangiliklari», «Tadbirlar», «Sayt yangiliklari» alohida; `/news` formasiga turkum «Sayt yangiliklari» va video qo'shildi. i18n: `nav.updates`, `news.cat.platform`, `updates.*`, `home.up.*` (380 kalit, 3 tilda teng).
  - Testlar: `backend/tests/test_site_content.py` (sahifa CMS: matn/rasm/o'chirish/standartga qaytarish/ruxsat, alifbo, `platform` turkumi va bosh sahifa `updates`, seed, yangilik videosi). Ishga tushirish: `docker compose exec backend python manage.py test tests`. YOZILGAN, lekin sandbox'da ishga tushirilmagan.
  - Tekshirilgan: esbuild/ast sintaksis, i18n pariteti, haqiqiy React SSR + Chromium (bosh sahifa bloki, /updates, videoli karta). Tekshirilmagan: Django/migratsiya/`next build` (sandbox'da yopiq).
  - Tuzatish: e'lon kartasi bosilganda `/news/<slug>` ga ketardi. Endi `href` turkumga mos: `/updates/<slug>`, `/events/<slug>`, `/cooperation/<slug>`, `/news/<slug>` (`PublicNewsListSerializer.get_href`); har bir bo'limda `[slug]` sahifasi bor (umumiy maqola komponenti qayta ishlatiladi). Eski `/news/<slug>` havolalari ham ishlaydi, yo'l (breadcrumb) turkumga qarab chiqadi. Test qo'shildi.
  - Footerlar: aloqa operatorlari endi FAQAT admin panel footerida (yangi dizayn: bosh harfli avatar, telefon/Telegram «pill»lar) va ommaviy API'dan (`PublicSiteSettingsSerializer`) olib tashlandi. Operatorlarni tahrirlash — admin «Sozlamalar» (har biri alohida karta). Sayt footeri: email/telefon/manzil ikonkali ro'yxat + Telegram/Instagram/YouTube/LinkedIn SVG ikonkalar (hover'da brend rangi); `web/src/components/Footer.tsx`, `Icons.tsx` (MailIcon, PinIcon, InstagramIcon, YouTubeIcon, LinkedInIcon), stil `natural.css` oxirida. Haqiqiy komponentlar SSR + Chromium skrinshot bilan ko'rildi.

- 2026-10-30 (hero animatsiyasi qotishi): sabablar — har slaydda 3 ta 62vmax dog' `filter: blur(90px)` bilan (3 slayd = 9 ta ulkan xira qatlam, ko'rinmaydigan slaydlarda ham animatsiyada), aylanuvchi SVG halqada `drop-shadow` + SVG ichidagi `<g>` aylanishi (har kadrda qayta chizish), progress `width` animatsiyasi, tugma/badge `box-shadow` pulsatsiyasi. Tuzatildi: dog'lar radial-gradient (`--bc`, filtrsiz), halqa har aylanuvchi qism alohida `<svg class="ring-l">` (GPU'da aylanadi, `HeroArt.tsx`), progress `scaleX`, `.slide:not(.active)` va `.hero.hero-off` (IntersectionObserver, `HeroSlider.tsx`) da animatsiya pauza, ekrandan chiqqanda avto-aylanish ham to'xtaydi; `lv-breathe` statik soya, `ev-pulse` `::before` transform/opacity. `next build` OK. Eslatma: ilova brauzer paneli kadrlarni talab bo'yicha chizadi — FPS o'lchovi u yerda ishonchsiz.

- 2026-10-30: bosh sahifa yangiliklar karuselida tugma matni toifaga qarab (`NewsCard.tsx` → `newsCta`: tashqi tadbir «Tadbirga ulanish», tashqi manba «Manba: …», qolgani «Batafsil öqiş»); avval har qanday tashqi havola «Tadbirga ulanish» edi. Docker'da tekshirildi.
- 2026-10-30: Docker kompyuter qayta yoqilgandan keyin yana yiqildi — bu safar `%LOCALAPPDATA%\docker-secrets-engine\engine.sock`. Har noto'g'ri yopilishda socketlar qulflanadi (Windows 10.0.26300 xatosi bo'lsa kerak). Doimiy yechim: Docker'ni FAQAT `.\scripts\start-docker.ps1` orqali ishga tushirish (socket papkalarini chetga surib ochadi). Eslatma: `.claude/launch.json` dagi `cmd /c` serverlar `preview_stop` dan keyin ham qoladi (3010/8010 band bo'ladi) — kerak bo'lsa node/python jarayonini qo'lda to'xtatish.

- 2026-10-30: yuqoridagi uch yozuv (hero, `newsCta`, Docker skripti) Windows mashinasidan GitHub `main` ga ko'chirildi. Lokal sozlamalar git'da emas: `%USERPROFILE%\.wslconfig` (6 GB RAM, 4 yadro), `.env` da `CLAMAV_HOST=`/`CLAMAV_REQUIRED=0`, `docker-compose.override.yml` (clamav `profiles`) — SERVERDA ClamAV yoqiq bo'lsin.
- 2026-10-30: /news — uzswlu.uz/yangiliklar kabi: qidiruv (`?q=`), tablar sonlari bilan — 1 Yangiliklar (`news`), 2 Tadbirlar (`event`), 3 E'lonlar (`platform`, avvalgi /updates), sahifalash (`&page=`, 12 tadan). Navbarda faqat «Yangiliklar» (Tadbirlar/E'lonlar bandlari olib tashlandi); `/events`, `/updates`, `/news?category=…` → tegishli tabga 307; maqola sahifalari (`/events/[slug]`, `/updates/[slug]`) o'z joyida, «orqaga» tabga qaytadi. Backend: `GET /api/public/news/?q=&page_size=`, `GET /api/public/news/counts/?q=` (barcha tillarda, eski alifboda yozilsa ham topadi). Web: `components/NewsHub.tsx`, `app/newshub.css`. `next build` va Docker'da tekshirildi.

## Ochiq / tekshirilmagan
- Yordamchi mantiqi soxta (stub) ma'lumot bilan sinalgan, haqiqiy Django/DB bilan emas.
- Haqiqiy `next build` va Postgres bilan sinalmagan (faqat sintaksis va mock). Sandboxda PyPI va npm siyosat bo'yicha yopiq (403) — Django testlari, `makemigrations` va `next build` faqat foydalanuvchi mashinasida (`docker compose`) ishlaydi.
- Backend uz xabarlarida (views/serializers/tests) apostrofsiz eski-alifbo so'zlar (sh/ch) qolgan bo'lishi mumkin — faqat apostrofli qoldiqlar tozalandi; to'liq ko'zdan kechirish kerak.
- Paket nomlari (@fontsource-*) tekshirilmagan — `npm install` 404 bersa nomni to'g'rilash kerak.
- Alifbo o'tkazish avtomatik: so'zlarni ko'zdan kechirish kerak.
- `makemigrations` — model nomlari o'zgargani uchun bir marta ishga tushirib commit qilish.
- Bosh sahifa slayderiga yangi manzara qo'yilmagan (ixtiyoriy).

## Keyingi qadam
- `docker compose up --build -d` (migratsiya 0006 qo'llanadi), `makemigrations --check`, so'ng admin Murojaatlar va kabinetni tekshirish; xato bo'lsa `docker compose logs backend --tail 80`.

## Footer pastki qator + tepaga tugma (2026-11-02)
- Tugadi: footer-bottom bitta qator (mobilda wrap); tepadagi qizil o‘qish chizig‘i (#rv-progress) olib tashlandi; dumaloq "tepaga" tugmasi (`ToTop.tsx`, layout’da, `footer.top` kaliti 3 tilda).
- Fayllar: web/src/components/{ToTop,RevealRoot}.tsx, app/[locale]/layout.tsx, app/natural.css, app/refine.css, lib/i18n.ts.
- 2026-11-02: «tepaga» tugmasi chap pastga ko‘chirildi (`natural.css` `.to-top { left: 22px }`) — o‘ngda «Savol bering» tugmasini to‘sib qolardi.
- Tekshirilmadi: real `next build`, brauzerda ko‘rinish.

## Universitetlar marquee — 1 qator (2026-11-02)
- Tugadi: `Marquee.tsx` da ikkinchi (teskari) qator olib tashlandi, faqat bitta qator aylanadi.
- Tekshirilmadi: real `next build`, brauzerda ko‘rinish.

## Tepaga tugma chapga (2026-11-02)
- Tugadi: `.to-top` natural.css’da chap pastga ko‘chirildi (left:22px).

## Galereya: hover dizayni + qo‘shimcha rasmlar (2026-11-02)
- Tugadi: kursor tushgan rasm kattalashadi (scale 1.12), qolganlari xira/blur (natural.css, sensorli ekranda o‘chiq). Yangi model `GalleryImage` + migratsiya `0010_galleryimage` (qo‘lda yozilgan), admin API `/api/admin/gallery-images/` (RBAC: site_media), public `home.gallery_extra`, admin «Sayt rasm va videolari» sahifasida «Galereya: qöşimça rasmlar» (ko‘p rasm yuklash/o‘chirish), web lentasi 12 ta + qo‘shimcha rasmlar.
- Fayllar: backend/apps/content/{models,serializers,admin_api,public}.py, migrations/0010, config/urls.py, web/src/app/[locale]/page.tsx, lib/types.ts, app/natural.css, admin/.../site-media/page.tsx.
- Tekshirilmadi: `makemigrations --check`, Django testlar, `next build`, brauzer.
- Qo‘shimcha: `public.py` da `gallery_extra` DB xatosida bo‘sh ro‘yxat qaytaradi (migratsiya 0010 qo‘llanmagan bo‘lsa ham bosh sahifa ishlaydi).
- Tuzatish: natural.css dagi "rasm: yaqinlashish yo‘q" qoidasi `.gl-track img` ni `transform:none !important` bilan o‘chirib qo‘ygan edi — galereya rasmi ro‘yxatdan olindi, hover kattalashishi ishlaydi (animatsiya/zoom boshqa rasmlarda o‘chiq qoladi).

## Sozlamalar: 2 ta bo‘lim (2026-11-02)
- Tugadi: admin «Sozlamalar» sahifasi endi 2 tab: «Aloqa» (email/telefon/manzil/ijtimoiy tarmoqlar) va «Texnik yordam» (admin footeridagi operatorlar; oldingi «Aloqa operatorlari»). Fayl: admin/src/app/(panel)/settings/page.tsx.
- Tekshirilmadi: real `next build`, brauzer.
- Sozlamalar tablari segmentli dizaynga o‘tkazildi (`.set-tabs` in admin/src/app/skin.css).

## Sozlamalar qayta dizayn: Aloqa + Texnik yordam (2026-11-02)
- Tugadi: admin footeridagi «Aloqa operatorlari» kartasi olib tashlandi (Shell.tsx). «Aloqa» tabi: Manzil / Email va telefon / ijtimoiy tarmoqlar (brend ikonkali Telegram, Instagram, YouTube, LinkedIn). «Texnik yordam» tabi: qidiruvli xodim tanlash kartalari (bosib qo‘shiladi) + har bir xodim uchun email, telefon, Telegram. Operator JSON’iga `email` maydoni qo‘shildi (migratsiya shart emas, JSONField); validatsiya: email/telefon/Telegram’dan kamida bittasi; candidates API email qaytaradi.
- Fayllar: admin/src/app/(panel)/settings/page.tsx, components/{Shell,Operators}.tsx, app/skin.css; backend/apps/content/{serializers,admin_api}.py.
- Eslatma: sayt uchun email/telefon hali bittadan (ko‘p qiymat kerak bo‘lsa — modelni o‘zgartirish kerak). Tekshirilmadi: next build, brauzer.

## Aloqa: bir nechta email va telefon (2026-11-02)
- Tugadi: `SiteSettings.extra_emails` / `extra_phones` (JSONField, ko‘pi bilan 5 ta, validatsiya) + migratsiya `0011_sitesettings_extra_contacts` (qo‘lda yozilgan); public API shu maydonlarni beradi; web footer hammasini ikonkalar bilan ko‘rsatadi; admin «Aloqa» tabida «Asosiy» + «+ Email/Telefon qöşiş» tugmalari (×, dashed tugma).
- Fayllar: backend/apps/content/{models,serializers}.py, migrations/0011, web/src/{components/Footer.tsx,lib/types.ts}, admin/.../settings/page.tsx, admin/src/app/skin.css.
- Tekshirilmadi: migrate/makemigrations --check, testlar, next build, brauzer.

## Toast bildirishnomalar + Sozlamalarda saqlangan ma’lumotlar (2026-11-02)
- Tugadi: admin panelning barcha «saqlandi/xato» xabarlari (`.notice.ok/.err`) endi ekranning yuqori markazida iPhone uslubidagi toast (`components/Toaster.tsx`, MutationObserver; Shell’da). Muvaffaqiyat xabari sahifa ichida yashirildi (`.shell .notice.ok{display:none}`), xato xabari ham sahifada qoladi. Sozlamalar sahifasi tagida «Saqlangan ma’lumotlar»: Aloqa (manzil, email, telefon, tarmoqlar) va Texnik yordam (xodimlar) kartalari + «Tahrirlaş» (qalamcha) tugmasi tegishli tabni ochib yuqoriga olib chiqadi.
- Fayllar: admin/src/components/{Toaster,Shell}.tsx, app/(panel)/settings/page.tsx, app/skin.css.
- Tekshirilmadi: next build, brauzer (toast ko‘rinishi/animatsiya).

## Qaytarildi (2026-11-02)
- Foydalanuvchi so‘rovi bilan 456410e («saqlangan ma’lumotlar tabma-tab, bosiladigan havolalar, picker») qaytarildi. Holat: 046e896 dagidek (Saqlangan ma’lumotlar ikki kartada birga, toast bor).

## Sozlamalar: saqlangan ma’lumotlar tabma-tab (qayta, 2026-11-02)
- Tugadi: «Saqlangan ma’lumotlar» faqat joriy tabniki (Aloqa / Texnik yordam alohida). Ijtimoiy tarmoq qatori to‘liq bosiladigan havola (↗, yangi oynada, sxema yo‘q bo‘lsa https://), email/telefon ham mailto:/tel:. Xodim tanlash ro‘yxati o‘zgarishsiz (avvalgidek).
- Fayllar: admin/src/app/(panel)/settings/page.tsx, app/skin.css.

## Admin footer: Texnik yordam — faqat admin (2026-11-02)
- Tugadi: admin footerida yana «Texnik yordam» bloki, lekin faqat platforma administratori(lari)ga mos xodim yozuvi (ism = foydalanuvchi nomi yoki to‘liq ismi) ko‘rsatiladi: email, telefon, Telegram. `/api/admin/operators/` shunga filtrlaydi; test yangilandi. Mos yozuv yo‘q bo‘lsa blok chiqmaydi.
- Fayllar: backend/apps/content/admin_api.py, backend/tests/test_site_content.py, admin/src/components/{Shell,Operators}.tsx.
- Tekshirilmadi: Django testlar, next build, brauzer.

## «Körsatiş/Yaşiriş» tugmalari → ko‘z ikonkasi (2026-11-02)
- Tugadi: ro‘yxatlardagi «Körsatiş/Yaşiriş» tugmasi (ResourceManager: Statistika, Slayder, Havolalar, Universitet bo‘limlari) endi ko‘z ikonkasi (ko‘rinadi — ochiq ko‘z, yashirin — chizilgan ko‘z, tooltip bilan); login/parol tiklashdagi parolni ko‘rsatish tugmasi ham ikonka. Yangi `admin/src/components/EyeIcon.tsx`.
- Tekshirilmadi: next build, brauzer.

## Footer aloqa ustuni kengaytirildi (2026-11-02)
- Tugadi: sayt footerida email qutidan chiqib ketayotgan edi — aloqa ustuni kengaytirildi (grid 1 : 1.3 : 1.9), matn o‘ralishi (min-width:0, overflow-wrap) qo‘shildi; <1100px da aloqa ustuni butun qatorni egallaydi. Fayl: web/src/app/natural.css.
- Tekshirilmadi: brauzerda ko‘rinish.

## Admin footer texnik yordam kartasi (2026-11-02)
- Tugadi: email kartadan chiqib ketayotgan edi — karta endi mazmuniga qarab kengayadi (flex, width: fit-content, max-width 100%), uzun email o‘raladi. Fayl: admin/src/app/skin.css.
- Tuzatish: footer kartasidagi email/telefon endi qatorga o‘tmaydi (nowrap), karta `width: max-content` bilan uzunligiga moslashadi.

## Admin menyu qayta tartiblandi (2026-11-02)
- Tugadi: yon menyu sayt sahifalari bo‘yicha guruhlandi (yig‘iladigan sarlavhalar, faol bölim doim ochiq): Boşqaruv · Arizalar (arizalar, murojaatlar, KPI) · Boş sahifa (slayder, matn va rasm bölimlari, rasm/video/galereya, statistika) · Yangiliklar (barça yozuvlar, hamkorlik, tadbirlar, sayt yangiliklari) · Universitetlar · Umumiy (media kutubxonasi, havolalar, sozlamalar) · Tizim (foydalanuvçilar, rollar, tarix). Admin va menejer uchun bitta MASTER ro‘yxat (ruxsatga qarab filtrlanadi).
- Fayllar: admin/src/components/Shell.tsx, app/skin.css.
- Tekshirilmadi: next build, brauzer.

## Admin menyu — veb-sayt tuzilmasiga moslandi (2026-11-02, oldingi guruhlash o‘rniga)
- Tugadi: menyu endi saytdagi sahifalar bo‘yicha: «Sayt sahifalari» ostida Boş sahifa / Yangiliklar / Universitetlar / Biz haqimizda; har birini bossangiz markaziy sahifa (`/site/[key]`, kartalar) ochiladi, menyuda ichki bölimlar chiqadi.
  - Boş sahifa: Slayder, Statistika, Galereya (`/gallery`, yangi), Matn va rasm bölimlari (`/pages/home`), Katta rasm va videolar (`/site-media`), Foydali havolalar.
  - Yangiliklar: Barça yozuvlar, Hamkorlik, Tadbirlar, Sayt yangiliklari, Sahifa matni (`/pages/news`).
  - Universitetlar: röyxat, Sahifa matni. Biz haqimizda: `/pages/about`, `/pages/cabinet`.
- Yangi/o‘zgargan: lib/sitemap.ts (yagona ro‘yxat), components/{PagesEditor,SiteMediaManager}.tsx, app/(panel)/{site/[key],gallery,pages/[key]}, Shell.tsx, skin.css. Qidiruv (Ctrl+K) ichki bandlarni ham topadi. Umumiy: Media kutubxonasi, Sozlamalar; Tizim: foydalanuvchilar, rollar, tarix.
- Tekshirilmadi: next build, brauzer.

## PR #2 merge (2026-11-02)
- `footer-totop` (PR #2: admin sozlamalari/Texnik yordam, ko'p email/telefon, galereya rasmlari, admin menyusi sayt tuzilishi bo'yicha) `main` ga qo'shildi; konflikt faqat `natural.css` izohida. web/admin `next build` OK, migratsiyalar `content.0010_galleryimage`, `0011_sitesettings_extra_contacts` qo'llandi, Docker'da localhost yangilandi.
- Backend testlari: 10/10 OK. Ikki test tuzatildi (kod emas, test xatosi): platform demo yozuvlari migratsiyada qo'shilgani uchun aniq ro'yxat o'rniga tegishlilik tekshiriladi; multipart POST'da `is_published` yuborilmasa DRF uni `False` qiladi — testda `True` beriladi.

## Footer xaritasi (2026-11-02)
- Footerga 4-ustun: Google Maps (API kalitsiz `output=embed`), «Xaritada oçiş» havolasi. Standart nuqta: ÖzMU qoşidagi Fizika-matematika maktabi (41.289318, 69.196078). Admin «Sozlamalar» → «Xarita uçun manzil» (`SiteSettings.map_query`, tarjima/alifbo o'girilmaydi; koordinata yoki lotinça manzil) bilan almaştiriladi. Migratsiya `content.0012_sitesettings_map_query`. 1600px da 4 ustun, ≤1100px da 2 ustun, ≤860px da 1 ustun. Brauzerda tekşirildi.

## Admin menyu soddalashtirildi (2026-11-02)
- Tugadi: ortiqcha bandlar olib tashlandi. Menyuda: Boş sahifa ▸ Slayder, Statistika, Galereya, Foydali havolalar, Matnlar; Yangiliklar ▸ Yangiliklar, Hamkorlik, Tadbirlar, Sayt yangiliklari; Universitetlar (bitta havola); Biz haqimizda (markaziy sahifa). «Katta rasm va videolar» va «Sahifa matni» kartalari faqat markaziy sahifada (hubOnly) qoldi. Fayllar: admin/src/lib/sitemap.ts, components/Shell.tsx.
- GitHub tekshirildi: main’da footer-totop ishlari birlashgan + boshqa sessiya (footer xaritasi, sidebar scroll, testlar). Bu ish `menu-simplify` shoxida (main 996f86f’dan).

## Biz haqimizda: tarix / yutuqlar / tahlillar — 1-qadam backend (2026-11-02)
- Tugadi: `AboutItem` modeli (kind: history/achievement/analysis; title/summary/body uz-ja-en, year, image, video, sort_order, is_visible) + migratsiya `0013_aboutitem` (qo‘lda yozilgan, 0012 dan keyin), admin API `/api/admin/about-items/?kind=` (RBAC: pages), public `/api/public/about/` ({history, achievements, analyses}), home API’da `achievements` (8 ta gacha).
- Keyingi: page_registry (about.s3 «Kabinetda nimalar bor» o‘rniga tarix/yutuq/tahlil sarlavhalari), web About sahifasi, bosh sahifadagi video band (o‘ng — yutuqlar, chap — tarix/axborot/tahlil), admin boshqaruv.
- 2-qadam (web) tugadi: «Biz haqimizda» da «Kabinetda nimalar bor» olib tashlandi → Tarix (taymlayn, #history), Yutuqlarimiz katalogi (#achievements), Tahlillar (#analysis) — bo‘sh bo‘lsa bölim yashirinadi. Bosh sahifadagi video bandda o‘ng aside endi «Yutuqlarimiz» (achievements karuseli, /about#achievements), chap 3 band: Sayt tarixi / Axborotlar / Tahlillar (havola). page_registry: about.s3 → about.history/achievements/analysis sarlavhalari. i18n 3 tilda. Fayllar: web/src/{app/[locale]/page.tsx, app/[locale]/about/page.tsx, lib/{api,types,i18n}.ts, app/{about,natural}.css}, backend/apps/content/page_registry.py.
- Keyingi: admin boshqaruv (menyu «Biz haqimizda» ichida Yutuqlar/Tarix/Tahlillar).
- 3-qadam (admin) tugadi: menyuda «Biz haqimizda» ▸ Yutuqlarimiz / Tarix / Tahlillar (`/about/[kind]`, ResourceManager: sarlavha, qisqa/batafsil matn uz-ja-en, yil, rasm, video, ko‘rsatish/yashirish, tartib) + Matnlar (`/pages/about`) + Talaba kabineti sahifasi (hub kartasi). Test qo‘shildi (`test_about_items_admin_and_public`, ishga tushirilmagan). Fayllar: admin/src/{app/(panel)/about/[kind]/page.tsx, lib/sitemap.ts}, backend/tests/test_site_content.py.
- Eslatma: seed (demo) yutuqlar qo‘shilmadi — yolg‘on da’vo bo‘lmasligi uchun. Admin yutuq qo‘shmaguncha bosh sahifadagi o‘ng blok va About’dagi bölimlar yashirin turadi.
- Tekshirilmadi: migrate/makemigrations --check (0013), manage.py test, next build, brauzer.

## Build tuzatish (2026-11-02)
- Foydalanuvchining haqiqiy `docker compose up --build` (next build) natijasi: admin Shell.tsx:68 da TS xatosi (type predicate). Tuzatildi: menyu elementlari oddiy sikl bilan `Item[]` ga yig‘iladi. Migratsiyalar 0012, 0013 haqiqiy bazada OK.
- Eslatma: web `next build` xato topishdan oldin bekor qilingan (CANCELED) — web’ning tur tekshiruvi hali o‘tmagan.

## Bosh sahifa: video banddagi 3 tugma olib tashlandi (2026-11-02)
- «Biz haqimizda» yozuvli video bandda ostidagi Stipendiyalar / Hamkorlik / Yangiliklar tugmalari (`.vb-chips`) olib tashlandi. Fayl: web/src/app/[locale]/page.tsx.

## Bosh sahifa «Yangi imkoniyatlar»: Hamkorlik → E’lonlar (2026-11-02)
- Tugadi: tugma «Hamkorlik» o‘rniga «E’lonlar» (`/news?tab=3`); karuselda hamkorlik yozuvlari o‘rniga e’lonlar (platform) — backend `HomeView.news` endi `cooperation`ni chiqarib tashlaydi; kartadagi teg «E’lon / Announcement / お知らせ» (`news.cat.platform`); `home.c3.d` matni 3 tilda yangilandi. Test yangilandi (ishga tushirilmagan).
- Fayllar: backend/apps/content/public.py, backend/tests/test_site_content.py, web/src/{app/[locale]/page.tsx, lib/i18n.ts}.
