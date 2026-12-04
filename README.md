# Albüm Rafı · BSM447 Dönem Ödevi

| | |
|---|---|
| **Öğrenci no** | B231210061 |
| **Konu** | K26 · Albüm Rafı (iTunes Search) |
| **Varyant** | c · Klasik |
| **Ek kural** | 8 · Son 5 arama |
| **Kalıcı veri** | expo-sqlite (`saved_albums` ve `recent_searches` tabloları) |

API: `https://itunes.apple.com/search?limit=25&term=classical&entity=album`

## Ekranlar

- **Liste** (alt sekme): albümler `fetch` + `useEffect` ile çekilir, `FlatList` ile listelenir. Arama kutusu albüm adına göre büyük/küçük harfe duyarsız süzer.
- **Detay** (Stack): albüm `route.params` ile gelir. 600x600 kapak, tür, çıkış yılı, parça sayısı, para birimiyle fiyat; "Kaydet / Kaydedilenlerden çıkar" düğmesi.
- **Kaydedilenler** (alt sekme): SQLite'ta saklanan albümler; uygulama kapatılıp açılınca yerinde durur.

## Ek kural 8 · Son 5 arama

Arama klavyeden gönderilince (`onSubmitEditing`) SQLite'a yazılır. Arama kutusunun altında son 5 arama çip olarak görünür, çipe dokununca o arama yapılır. Aramalar uygulama yeniden açıldığında da korunur.

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](docs/liste.png) | ![Detay](docs/detay.png) | ![Kaydedilenler](docs/kaydedilenler.png) |

## Bağlantılar

- APK: _eklenecek_
- Ekran kaydı (≤ 1 dk): _eklenecek_

## Çalıştırma

```bash
npm install
npx expo start
```

APK: `eas build -p android --profile preview`
