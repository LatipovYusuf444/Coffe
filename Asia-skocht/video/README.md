# Asia Scotch — reklama video

`out/asia-scotch-reklama-9x16.mp4`: 30 soniya, 1080×1920 (9:16), 30 fps, H.264 + AAC, ovoz −14 LUFS. Instagram Reels, Stories, TikTok va YouTube Shorts uchun.

## Ssenariy

| Vaqt | Kadr |
|---|---|
| 0–3,4 s | 3D qizil rulon aylanib kiradi, lentasi tortiladi. “O‘zbekistonda ishlab chiqarilgan qadoqlash lentalari” |
| 3,4–6,6 s | Logo ochiladi. “Har bir qadoq — mustahkam yopiladi” |
| 6,6–10 s | 6 xil 3D rulon (shaffof, qizil, kumush folga, sariq, signal, izolenta) aylanib turadi, toifalar chiqadi |
| 10–20 s | Haqiqiy fotosuratlar: 6 ta mahsulot, nomi va o‘lchamlari, zarbga mos montaj |
| 20–21,7 s | Maxsus lentalar: folga, signal, ko‘pikli, kristall |
| 21,7–25,2 s | Raqamlar: 10 mahsulot turi, 46 o‘lcham va rang, 5 qutidan buyurtma, yetkazib berish |
| 25,2–30 s | Yakun: 3D rulon, telefon, Telegram, Instagram, sayt manzili |

Musiqa va ovoz effektlari `soundtrack.py` da noldan sintez qilingan: tayyor namuna yoki litsenziyali musiqa ishlatilmagan, shuning uchun reklamada erkin foydalanish mumkin.

## Qayta yaratish

Kerakli dasturlar: Node, Playwright (Chromium), Python 3 + numpy, ffmpeg.

```bash
python3 -m http.server 4330 --bind 127.0.0.1   # loyiha ildizidan
```

```bash
node video/render.cjs /tmp/frames 30 4
```

```bash
python3 video/soundtrack.py /tmp/music.wav
```

```bash
ffmpeg -framerate 30 -i /tmp/frames/f%04d.jpg -i /tmp/music.wav -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -movflags +faststart -af "loudnorm=I=-14:TP=-1:LRA=9" -c:a aac -b:a 192k -shortest video/out/asia-scotch-reklama-9x16.mp4
```

Matnlar, vaqtlar va mahsulotlar `stage.html` faylidagi `shots`, `stats` va `T` o‘zgaruvchilarida. Bitta kadrni tekshirish uchun: `node video/preview.cjs /tmp/out 12.5`.
