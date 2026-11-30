# 3D modellar

Hozir lenta modeli koddan (protsedural) yaratiladi: `src/components/three/TapeRoll.tsx`. Unda quyidagilar bor:

- karton vtulka (ichki diametri 76 mm proporsiyasida) va uning tolali teksturasi;
- yon tomonda yuzlab qatlamni ko‘rsatuvchi halqa teksturasi va bump;
- lentaning ko‘chgan uchi (tail), qirralardagi yaltiroq bevel;
- PBR materiallar: shaffof variantda haqiqiy `transmission`, kuchsiz qurilmalarda arzonroq alpha.

## Haqiqiy GLB modelni ulash

1. Modelni Blender'da tayyorlang. O‘lchami: tashqi radius ≈ 1 birlik, o‘qi Y bo‘ylab, markazi (0,0,0) da.
2. Siqib eksport qiling:
   ```bash
   npx @gltf-transform/cli optimize roll.glb roll.opt.glb --compress draco --texture-compress webp
   ```
3. Faylni `public/models/roll.glb` ga qo‘ying va mahsulotga `model: "/models/roll.glb"` yozing (`src/data/products.ts`).
4. `TapeRoll` o‘rniga `useGLTF` (drei) bilan yuklovchi komponent yozing. Uni `<Suspense>` ichida ishlating va `useGLTF.preload` qo‘shing.
   Fayl topilmasa yoki yuklanmasa, mavjud `CanvasErrorBoundary` sahifani buzmaydi va SVG rasm (`TapeIllustration`) ko‘rsatadi.

## Ishlash tezligi bo‘yicha qoidalar

- Qurilma darajasi `src/lib/device.ts` da aniqlanadi:
  - `none` (WebGL yo‘q yoki Save-Data yoqilgan) → statik rasm;
  - `low` (telefon) → DPR ≤ 1.25, transmission o‘chiq;
  - `high` → DPR ≤ 1.75.
- Kanvas ekrandan chiqsa yoki tab yashirilsa, render to‘xtaydi (`frameloop="never"`).
- Teksturalar bitta to‘plamda umumiy ishlatiladi, komponent yopilganda geometriya va materiallar `dispose` qilinadi.
