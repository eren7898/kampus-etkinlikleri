# Kampüs Etkinlikleri API

Etkinlikleri JSON olarak veren Express sunucusu. Veriler MongoDB'de, Mongoose ile tutulur.

## Kurulum ve çalıştırma

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

`npm run seed` veritabanını silip 6 örnek etkinlikle yeniden doldurur. Sunucu `http://localhost:3000` adresinde açılır. Sağlık kontrolü: `GET /health`.

## Ayarlar

| Değişken | Açıklama | Örnek |
|---|---|---|
| `PORT` | Sunucunun dinlediği port | `3000` |
| `MONGODB_URI` | MongoDB bağlantı adresi | `mongodb://127.0.0.1:27017/kampus` |

Gerçek Atlas adresi yalnızca `.env` dosyasına yazılır; `.env` repoya girmez.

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
