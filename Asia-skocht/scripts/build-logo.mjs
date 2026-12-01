// Rebuilds the Asia Scotch logo as clean vector paths (SVG) and a 3D model (GLB).
// Usage: node build-logo.mjs <outDir>
import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";
import { JSDOM } from "jsdom";

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });

const RED = "#DB1616";
const TEXT_RED = "#DA0000";

// ---- Mark geometry (traced from the 256×256 original) ----
const C = { cx: 155, cy: 102.5, rx: 45, ry: 39.4 }; // red roll (slightly wider than tall)
const BAND = { left: 55, top: 126, bottom: 142, slant: 15 };
const WHITE = { cx: 167, cy: 102.5, r: 28 };
const BLACK = { cx: 166.5, cy: 105, r: 22 };

const f = (n) => Math.round(n * 100) / 100;
const dxAt = (y) => C.rx * Math.sqrt(Math.max(0, 1 - ((y - C.cy) / C.ry) ** 2));
const xAt = (y) => C.cx - dxAt(y); // left intersection
const xAtR = (y) => C.cx + dxAt(y); // right intersection

// Red outline: band top-left → circle (over the top) → bottom → slanted left end.
const redPath =
  `M${BAND.left} ${BAND.top} L${f(xAt(BAND.top))} ${BAND.top} ` +
  `A${C.rx} ${C.ry} 0 1 1 ${f(xAtR(BAND.bottom - 0.4))} ${BAND.bottom - 0.4} ` +
  `L${f(xAtR(BAND.bottom - 0.4))} ${BAND.bottom} ` +
  `L${BAND.left + BAND.slant} ${BAND.bottom} Z`;
const circlePath = ({ cx, cy, r }) => `M${f(cx - r)} ${cy} A${r} ${r} 0 1 0 ${f(cx + r)} ${cy} A${r} ${r} 0 1 0 ${f(cx - r)} ${cy} Z`;

// ---- Text: Arial-metric bold italic, fitted to the original’s width/baseline ----
const font = opentype.loadSync("/usr/share/fonts/truetype/liberation/LiberationSans-BoldItalic.ttf");
const TEXT = "Asia Scotch";
let size = 44;
const measure = (s) => font.getPath(TEXT, 0, 0, s).getBoundingBox();
for (let i = 0; i < 30; i++) {
  const bb = measure(size);
  size *= 248 / (bb.x2 - bb.x1);
}
const bb0 = measure(size);
const textPathObj = font.getPath(TEXT, 4 - bb0.x1, 195, size);
const textD = textPathObj.toPathData(2);

// ---- SVGs ----
const markGroup = `<path d="${redPath}" fill="${RED}"/><path d="${circlePath(WHITE)}" fill="#fff"/><path d="${circlePath(BLACK)}" fill="#000"/>`;
const full = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 52 256 152" role="img" aria-label="Asia Scotch">${markGroup}<path d="${textD}" fill="${TEXT_RED}"/></svg>\n`;
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="50 56 156 92">${markGroup}</svg>\n`;
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" rx="56" fill="#fff"/><g transform="translate(128 128) scale(1.55) translate(-128 -100)">${markGroup}</g></svg>\n`;
fs.writeFileSync(path.join(out, "asia-scotch-logo.svg"), full);
fs.writeFileSync(path.join(out, "asia-scotch-mark.svg"), mark);
fs.writeFileSync(path.join(out, "icon.svg"), icon);
fs.writeFileSync(
  path.join(out, "paths.json"),
  JSON.stringify({ red: redPath, white: circlePath(WHITE), black: circlePath(BLACK), text: textD, colors: { red: RED, text: TEXT_RED } }, null, 2),
);

// ---- 3D model (GLB) ----
const dom = new JSDOM("");
globalThis.DOMParser = dom.window.DOMParser;
globalThis.FileReader = dom.window.FileReader;
globalThis.Blob = dom.window.Blob;
globalThis.document = dom.window.document;
globalThis.window = dom.window;
const THREE = await import("three");
const { SVGLoader } = await import("three/examples/jsm/loaders/SVGLoader.js");
const { GLTFExporter } = await import("three/examples/jsm/exporters/GLTFExporter.js");

const shapesOf = (d) => new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths[0].toShapes(true);

const mat = (color, rough, metal = 0) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, name: color });
const extrude = async (d, depth, bevel, material, holes = [], segs = 32) => {
  const shapes = shapesOf(d);
  for (const h of holes) for (const s of shapes) s.holes.push(...shapesOf(h).map((x) => new THREE.Path(x.getPoints(segs))));
  const g = new THREE.ExtrudeGeometry(shapes, {
    depth,
    curveSegments: segs,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel * 0.7,
    bevelSegments: 3,
  });
  const merged = (await import("three/examples/jsm/utils/BufferGeometryUtils.js")).mergeVertices(g.deleteAttribute("uv") ?? g, 1e-4);
  merged.computeVertexNormals();
  return new THREE.Mesh(merged, material);
};

const root = new THREE.Group();
root.name = "AsiaScotchLogo";
const red = mat(RED, 0.32, 0.05);
const textRed = mat(TEXT_RED, 0.35, 0.05);
const white = mat("#ffffff", 0.25);
const black = mat("#0b0b0c", 0.55);

// Roll body with a hole; white ring and black core sit slightly recessed inside it — like a real tape roll.
const body = await extrude(redPath, 14, 2, red, [circlePath(WHITE)]);
body.name = "Roll";
const ring = await extrude(circlePath(WHITE), 9, 1, white, [circlePath(BLACK)]);
ring.name = "Ring";
ring.position.z = 3;
const core = await extrude(circlePath(BLACK), 4, 0.6, black);
core.name = "Core";
core.position.z = 3;
const text = await extrude(textD, 10, 1.4, textRed, [], 6);
text.name = "Wordmark";
root.add(body, ring, core, text);

// SVG space is y-down: flip, centre and scale to ~2 units wide.
root.scale.set(1, -1, 1);
const box = new THREE.Box3().setFromObject(root);
const centre = box.getCenter(new THREE.Vector3());
const wrapper = new THREE.Group();
wrapper.name = "AsiaScotch";
root.position.set(-centre.x, -centre.y, -centre.z);
const s = 2 / (box.max.x - box.min.x);
wrapper.scale.setScalar(s);
wrapper.add(root);
const scene = new THREE.Scene();
scene.add(wrapper);

const glb = await new GLTFExporter().parseAsync(scene, { binary: true });
fs.writeFileSync(path.join(out, "asia-scotch-logo.glb"), Buffer.from(glb));
console.log("ok", { textSize: size.toFixed(2), glbKB: Math.round(glb.byteLength / 1024) });
