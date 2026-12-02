# Kampüs Etkinlikleri API

Etkinlikleri JSON olarak veren Express sunucusu. Veri şimdilik bellekte tutulur.

## Kurulum ve çalıştırma

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Sunucu `http://localhost:3000` adresinde açılır. Sağlık kontrolü: `GET /health`.

## Ayarlar

| Değişken | Açıklama | Örnek |
|---|---|---|
| `PORT` | Sunucunun dinlediği port | `3000` |

## REST sözleşmesi

| Method | Endpoint | Amaç | Başarılı | Hata | Durum |
|---|---|---|---|---|---|
| GET | /events | Listeyi getir | 200 | — | Sprint 7 |
| GET | /events/:id | Tek etkinlik | 200 | 404 | Sprint 7 |
| POST | /events | Yeni etkinlik | 201 | 400 | Sprint 7 |
| PATCH | /events/:id | Güncelle | 200 | 400, 404 | Sprint 9 |
| DELETE | /events/:id | Sil | 204 | 404 | Sprint 9 |

Hatalar her zaman aynı biçimde döner:

```json
{ "error": { "message": "Event not found" } }
```
