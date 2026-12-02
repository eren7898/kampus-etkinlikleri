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
| `JWT_SECRET` | JWT imzalama gizli anahtarı (zorunlu) | `uzun-rastgele-bir-deger` |
| `JWT_EXPIRES_IN` | Token geçerlilik süresi | `1h` |

Gerçek Atlas adresi yalnızca `.env` dosyasına yazılır; `.env` repoya girmez.

## REST sözleşmesi

| Method | Endpoint | Amaç | Başarılı | Hata | Durum |
|---|---|---|---|---|---|
| GET | /health | Sunucu ayakta mı | 200 | — | çalışıyor |
| POST | /auth/register | Yeni kullanıcı kaydı | 201 | 400, 409 | çalışıyor |
| POST | /auth/login | Giriş ve JWT üretimi | 200 | 400, 401 | çalışıyor |
| GET | /auth/me | Token sahibini getir (Bearer token) | 200 | 401 | çalışıyor |
| GET | /events | Listeyi getir | 200 | — | çalışıyor |
| GET | /events?search=&category= | Başlık araması ve kategori filtresi | 200 | — | çalışıyor |
| GET | /events/upcoming | Yaklaşan etkinlikler, tarih sırasıyla | 200 | — | çalışıyor |
| GET | /events/:id | Tek etkinlik | 200 | 404 | çalışıyor |
| POST | /events | Yeni etkinlik (Bearer token) | 201 | 400, 401 | çalışıyor |
| PATCH | /events/:id | Kısmi güncelleme (sadece sahibi) | 200 | 400, 401, 403, 404 | çalışıyor |
| DELETE | /events/:id | Silme, yanıt gövdesiz (sadece sahibi) | 204 | 401, 403, 404 | çalışıyor |

Hatalar her zaman aynı biçimde döner:

```json
{ "error": { "message": "Event not found" } }
```

Notlar:

- `date` alanı istekte ve yanıtta `GG-AA-YYYY` biçimindedir (örnek `05-12-2026`); veritabanında tarih olarak saklanır.
- Geçersiz ya da olmayan id her uç noktada 404 döner.
- PATCH ile `_id`, `createdAt`, `updatedAt`, `owner` değiştirilemez (400).
- `POST /events`, `PATCH /events/:id`, `DELETE /events/:id` ve `GET /auth/me` istekleri `Authorization: Bearer <token>` başlığı ister; başkasının etkinliğini değiştirmeye çalışmak 403 döner.
