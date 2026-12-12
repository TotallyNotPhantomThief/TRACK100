import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from '../src/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../client/public/family-trees');
function escapeXml(str) {
  return String(str ?? 'Unknown')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildPedigreeSvg(horse) {
  const name = escapeXml(horse.horse_name);
  const year = horse.year_of_birth ? `(${horse.year_of_birth})` : '';
  const owner = escapeXml(horse.name_of_owner || 'Unknown Owner');
  const sire = escapeXml(horse.sire || 'Unknown');
  const dam = escapeXml(horse.dam || 'Unknown');
  const rank = horse.rank ? `#${horse.rank}` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="300" viewBox="0 0 760 300">
  <rect width="760" height="300" rx="14" fill="#f6f4ef" stroke="#c9c4b5" stroke-width="2"/>
  <rect x="0" y="0" width="760" height="48" rx="14" fill="#1f3d2b"/>
  <rect x="0" y="34" width="760" height="14" fill="#1f3d2b"/>
  <text x="24" y="30" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#d9b45a" letter-spacing="1.5">TRACK100 · PEDIGREE</text>
  <text x="736" y="30" text-anchor="end" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#ffffff">${rank}</text>

  <!-- Bağlantı çizgileri -->
  <path d="M 320 172 H 375 V 112 H 420 M 375 172 V 232 H 420" fill="none" stroke="#1f3d2b" stroke-width="2.5"/>

  <!-- Ana At Kutusu -->
  <rect x="28" y="118" width="292" height="108" rx="10" fill="#ffffff" stroke="#1f3d2b" stroke-width="2.5"/>
  <text x="46" y="148" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#b8902f">HORSE</text>
  <text x="46" y="176" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#1f2a1f">${name} ${year}</text>
  <text x="46" y="204" font-family="system-ui, sans-serif" font-size="13" fill="#555555">Owner: ${owner}</text>

  <!-- Sire (Baba) Kutusu -->
  <rect x="420" y="72" width="312" height="80" rx="10" fill="#ffffff" stroke="#c9c4b5" stroke-width="2"/>
  <text x="438" y="98" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1f3d2b">SIRE (FATHER)</text>
  <text x="438" y="128" font-family="system-ui, sans-serif" font-size="18" font-weight="600" fill="#1f2a1f">${sire}</text>

  <!-- Dam (Anne) Kutusu -->
  <rect x="420" y="192" width="312" height="80" rx="10" fill="#ffffff" stroke="#c9c4b5" stroke-width="2"/>
  <text x="438" y="218" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#b8902f">DAM (MOTHER)</text>
  <text x="438" y="248" font-family="system-ui, sans-serif" font-size="18" font-weight="600" fill="#1f2a1f">${dam}</text>
</svg>`;
}

async function run() {
  fs.mkdirSync(outDir, { recursive: true });
  const { rows } = await pool.query(
    'SELECT id, horse_name, year_of_birth, name_of_owner, rank, sire, dam FROM horses ORDER BY id'
  );

  for (const horse of rows) {
    const svg = buildPedigreeSvg(horse);
    fs.writeFileSync(path.join(outDir, `${horse.id}.svg`), svg, 'utf8');
  }

  console.log(`${rows.length} family tree görseli oluşturuldu: ${outDir}`);
  await pool.end();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});