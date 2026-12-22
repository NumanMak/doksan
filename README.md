# DOKSAN

Türkçe, retro piksel futbol bilgi oyunu. **Oyna: https://numanmak.github.io/doksan/**

- Maç başına 7 soru, soru başına 25 saniye. Yanlış cevap bedava, tekrar dene.
- Cevabın ne kadar nadirse gol o kadar güzel: Boş kaleye, Direkten, Füze, Panenka, Doksana.
- Her gün herkese aynı günün maçı (Normal ve Zor), ayrıca sınırsız antrenman.

Fikir [TopBinz](https://topbinz.io)'den esinlenildi. Kod, çizimler ve soru bankası bu proje için ayrıca hazırlandı; TopBinz ile bağlantısı yoktur.

## Puanlar

Başlangıç puanı kulüpte oynanan maç sayısı, Wikipedia okunma sayısı ve elle verilen puandan hesaplanır. Oyuncuların cevapları isimsiz bir sayaçta ([Abacus](https://abacus.jasoncameron.dev)) toplanır; bir soruya cevap geldikçe puan gerçek orana kayar. Cevap adları ve soru sırası sayaç anahtarıdır, değiştirme.

## Soru eklemek

`sorular.js` içindeki listenin sonuna bir satır ekle, sonra kontrol et:

```
node kontrol.js
```

Kurulum yok; `index.html` dosyasını açman yeterli.
