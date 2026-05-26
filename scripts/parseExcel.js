const fs = require('fs');
const path = require('path');
try {
  const XLSX = require('xlsx');

  const infile = path.join(__dirname, '..', 'data', 'projects.xlsx');
  if (!fs.existsSync(infile)) {
    console.error('Excel file not found at', infile);
    console.error('Place your spreadsheet at data/projects.xlsx and run: npm run import-data');
    process.exit(1);
  }

  const wb = XLSX.readFile(infile);
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });

  // Find header row (look for Names / Verses / Projects)
  let headerIdx = 0;
  let header = rows[0] || [];
  for (let i = 0; i < Math.min(6, rows.length); i++) {
    const r = (rows[i] || []).map(String).join(' ').toLowerCase();
    if (r.includes('name') || r.includes('names') || r.includes('verses')) {
      headerIdx = i;
      header = rows[i];
      break;
    }
  }

  const head = (header || []).map(h => String(h).trim().toLowerCase());
  const nameIdx = head.findIndex(h => /name|names/.test(h));
  const verseIdx = head.findIndex(h => /verse|verses/.test(h));
  const projectIdx = head.findIndex(h => /project|projects|link|url/.test(h));

  if (nameIdx === -1 || verseIdx === -1) {
    console.error('Could not find required columns (Names, Verses). Header detected:', header);
    process.exit(1);
  }

  const verseMap = new Map();
  let currentVerse = '';
  const allStudents = new Set();
  let totalProjects = 0;

  for (let i = headerIdx + 1; i < rows.length; i++) {
    const row = rows[i] || [];
    const name = String(row[nameIdx] || '').trim();
    const verseCell = String(row[verseIdx] || '').trim();
    const project = projectIdx >= 0 ? String(row[projectIdx] || '').trim() : '';

    if (verseCell) currentVerse = verseCell;
    if (!currentVerse) continue;

    if (name) {
      allStudents.add(name);
      if (!verseMap.has(currentVerse)) verseMap.set(currentVerse, []);
      verseMap.get(currentVerse).push({ name, project });
      if (project) totalProjects++;
    } else if (project) {
      const arr = verseMap.get(currentVerse) || [];
      if (arr.length > 0) {
        arr[arr.length - 1].project = project;
        totalProjects++;
      }
    }
  }

  // Normalize: ensure team roles Beginner/Intermediate/Advanced by order
  const VERSES = [];
  let beginner = 0, intermediate = 0, advanced = 0;

  for (const [verse, members] of verseMap.entries()) {
    const team = members.map((m, idx) => {
      const role = idx === 0 ? 'Beginner' : idx === 1 ? 'Intermediate' : 'Advanced';
      if (role === 'Beginner') beginner++;
      if (role === 'Intermediate') intermediate++;
      if (role === 'Advanced') advanced++;
      return { name: m.name, role, project: m.project || '' };
    });

    VERSES.push({ name: verse, icon: '🪐', description: '', hue: '', team });
  }

  const STATS = {
    totalProjects,
    totalStudents: allStudents.size,
    totalVerses: VERSES.length,
    beginner,
    intermediate,
    advanced,
  };

  const out = `export const VERSES = ${JSON.stringify(VERSES, null, 2)};
export const STATS = ${JSON.stringify(STATS, null, 2)};
`;

  const outPath = path.join(__dirname, '..', 'src', 'data', 'generatedVerses.ts');
  fs.writeFileSync(outPath, out, 'utf8');
  console.log('Wrote', outPath);
  console.log(STATS);
} catch (err) {
  console.error('Error parsing Excel:', err && err.message ? err.message : err);
  process.exit(1);
}
