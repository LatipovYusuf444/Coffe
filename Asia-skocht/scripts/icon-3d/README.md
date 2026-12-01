# Saytning 3D ikonkasi

Brauzer ikonkasi (`src/app/*/icon.png`, `apple-icon.png`, `public/favicon.ico`) navbardagi 3D rulon modelidan render qilingan, oq fonda.

Qayta yaratish:

1. Shu papkaga `three.module.js`, `three.core.js` (`node_modules/three/build/`) va `RoomEnvironment.js` (`node_modules/three/examples/jsm/environments/`) fayllarini nusxalang.
2. Papkani lokal serverda oching (masalan, `python3 -m http.server 4321`) va `render.html?rx=0.34&ry=-0.3&rz=-0.5&env=0.3&exp=0.85` sahifasini oching. Rasm `window.__png` ichida bo'ladi (shaffof fonli PNG).
3. `python3 mkicon.py raw.png out 0.04` buyrug'i rasmni oq kvadrat fonga joylab, 512, 180, 64, 32 va 16 px o'lchamlarini yaratadi.
