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

`npm run seed` veritabanını silip 6 örnek etkinlikle yeniden doldurur (ikisi geçmiş, dördü gelecek tarihli; `/events/upcoming` farkı böyle görünür). Sunucu `http://localhost:3000` adresinde açılır. Sağlık kontrolü: `GET /health`.

## Ayarlar

| Değişken | Açıklama | Örnek |
|---|---|---|
| `PORT` | Sunucunun dinlediği port | `3000` |
| `MONGODB_URI` | MongoDB bağlantı adresi | `mongodb://127.0.0.1:27017/kampus` |

Gerçek Atlas adresi yalnızca `.env` dosyasına yazılır; `.env` repoya girmez.

## REST sözleşmesi

| Method | Endpoint | Amaç | Başarılı | Hata | Durum |
|---|---|---|---|---|---|
| GET | /health | Sunucu ayakta mı | 200 | — | çalışıyor |
| GET | /events | Listeyi getir | 200 | — | çalışıyor |
| GET | /events?search=&category= | Başlık araması ve kategori filtresi | 200 | — | çalışıyor |
| GET | /events/upcoming | Yaklaşan etkinlikler, tarih sırasıyla | 200 | — | çalışıyor |
| GET | /events/:id | Tek etkinlik | 200 | 404 | çalışıyor |
| POST | /events | Yeni etkinlik | 201 | 400 | çalışıyor |
| PATCH | /events/:id | Kısmi güncelleme | 200 | 400, 404 | çalışıyor |
| DELETE | /events/:id | Silme, yanıt gövdesiz | 204 | 404 | çalışıyor |

Hatalar her zaman aynı biçimde döner:

```json
{ "error": { "message": "Event not found" } }
```

Notlar:

- `date` alanı istekte ve yanıtta `GG-AA-YYYY` biçimindedir (örnek `05-12-2026`); veritabanında tarih olarak saklanır.
- Geçersiz ya da olmayan id her uç noktada 404 döner.
- PATCH ile `_id`, `createdAt`, `updatedAt` değiştirilemez (400).
