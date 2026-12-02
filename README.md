# Kampüs Etkinlikleri Yönetim Sistemi

Canlı adres: https://erencemcelik-frontend.vercel.app/

Bu proje, üniversite kampüsündeki seminer, atölye, söyleşi ve yarışma gibi etkinliklerin takip edilmesi, filtrelenmesi, yeni etkinlik eklenmesi ve mevcut etkinliklerin güncellenmesi amacıyla geliştirilmiş bir web uygulamasıdır.

## 👨‍🎓 Öğrenci Bilgileri
- **Ad Soyad:** Eren Cem Çelik
- **Öğrenci Numarası:** `2321032014`

---

## 🚀 Kurulum

```bash
cd frontend
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresi açılır. Üretim derlemesi için `npm run build`.

---

## 🧭 Route Listesi

| Adres | Sayfa |
|---|---|
| `/` | HomePage |
| `/events` | EventsPage |
| `/events/:id` | EventDetailPage |
| `/login` | LoginPage |
| `/register` | RegisterPage |
| `/forgot-password` | ForgotPasswordPage |
| `/admin` | AdminPage |
| `/admin/new` | AddEventPage |
| `/admin/:id/edit` | EditEventPage |
| `*` | NotFoundPage |

Etkinlik listesi ve ekle / güncelle / sil işlemleri `EventsContext` üzerinden tüm sayfalara ulaşır. Giriş, kayıt ve şifremi unuttum sayfaları şimdilik yalnızca form doğrulaması yapar.

---

## 🎨 Renk ve Tipografi

Renk ve yazı tipi `frontend/src/App.css` dosyasındaki `:root` bloğunda tanımlıdır.

```css
:root {
  --no: 2321032014;
  --ton: mod(var(--no), 360);
  --renk-ana: hsl(var(--ton) 65% 38%);
  --renk-zemin: hsl(var(--ton) 30% 97%);
  --font: Georgia, serif;
}
```

- **Ton:** `2321032014 mod 360 = 54`
- **Yazı Tipi:** `Georgia, serif` (numara son hanesi `4`)

---

## 📁 Klasör Yapısı

```text
frontend/
├── public/afis.svg
├── src/
│   ├── components/
│   │   ├── layout/   Header, Navigation, Footer
│   │   ├── events/   EventCard, EventList, EventFilter, EventDetail
│   │   └── forms/    EventForm
│   ├── context/      EventsContext.tsx
│   ├── pages/        HomePage, EventsPage, EventDetailPage,
│   │                 AdminPage, AddEventPage, EditEventPage,
│   │                 LoginPage, RegisterPage, ForgotPasswordPage, NotFoundPage
│   ├── data/         events.ts
│   ├── types/        campus-event.ts
│   ├── utils/        filter-events.ts, format-date.ts, validate-event.ts
│   ├── App.tsx, App.css, index.css, main.tsx
├── index.html
└── package.json
```
