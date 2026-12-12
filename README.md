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
| :---: | :---: | :---: |
| <img src="docs/liste.jpeg" alt="Liste" width="250"> | <img src="docs/detay.jpeg" alt="Detay" width="250"> | <img src="docs/kaydedilenler.jpeg" alt="Kaydedilenler" width="250"> |

## Bağlantılar

- APK: [APK URL](https://expo.dev/accounts/mete_pukkada/projects/b23120061-mobile-programming-project/builds/d4e40921-813b-413d-afce-980f5c6d692f) (Geçerlilik 25 Aralık Tarihine Kadar!)
- Ekran kaydı: [YT URL](https://www.youtube.com/watch?v=eHguUAy_Yuk)

## Çalıştırma

```bash
npm install
npx expo start
```

APK: `eas build -p android --profile preview`
