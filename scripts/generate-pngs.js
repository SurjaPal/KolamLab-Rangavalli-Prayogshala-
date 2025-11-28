const fs = require('fs');
const path = require('path');

// 1x1 white PNG (base64)
const onePxPng = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=';

const outDir = path.join(__dirname, '..', 'public', 'assets', 'generated_images');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const files = [
  'hero_kolam_banner.png',
  'kolam_gallery_1.png',
  'kolam_gallery_2.png',
  'kolam_gallery_3.png',
  'kolam_gallery_4.png',
  'kolam_gallery_5.png',
  'kolam_gallery_6.png',
  'kolam_gallery_7.png',
  'kolam_gallery_8.png',
  'kolam_gallery_9.png',
];

files.forEach((f) => {
  const dest = path.join(outDir, f);
  fs.writeFileSync(dest, Buffer.from(onePxPng, 'base64'));
  console.log('Wrote', dest);
});
