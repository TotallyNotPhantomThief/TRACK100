import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from '../src/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.resolve(__dirname, '../../client/public/images/horses/horse pics');
const publicPrefix = '/images/horses/horse pics';

function normalizeName(str) {
  return String(str ?? '')
    .toLowerCase()
    .replace(/\.[^/.]+$/, '') // dosya uzantısını kaldır
    .replace(/[^a-z0-9]/g, ''); // harf ve rakam dışındakileri sadeleştir
}

async function run() {
  const files = fs.readdirSync(imagesDir).filter((f) =>
    /\.(png|jpe?g|webp|gif|avif)$/i.test(f)
  );

  // Normalize edilmiş ada göre dosya haritası
  const fileMap = new Map();
  for (const file of files) {
    const key = normalizeName(file);
    if (key && !fileMap.has(key)) {
      fileMap.set(key, file);
    }
  }

  const { rows } = await pool.query('SELECT id, horse_name FROM horses ORDER BY id');
  let updated = 0;
  const missing = [];

  for (const horse of rows) {
    const key = normalizeName(horse.horse_name);
    const matchedFile = fileMap.get(key);

    if (matchedFile) {
      const imageUrl = `${publicPrefix}/${matchedFile}`;
      await pool.query('UPDATE horses SET image_url = $1 WHERE id = $2', [
        imageUrl,
        horse.id,
      ]);
      updated++;
    } else {
      missing.push(horse.horse_name);
    }
  }

  console.log(`Güncellenen at sayısı: ${updated} / ${rows.length}`);
  if (missing.length > 0) {
    console.log('Eşleşmeyen atlar:', missing);
  }

  await pool.end();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});