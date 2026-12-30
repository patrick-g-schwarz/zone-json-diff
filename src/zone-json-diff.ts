const [urlA, urlB] = process.argv.slice(2);
const [a, b] = await Promise.all([fetch(urlA).then((r) => r.json()), fetch(urlB).then((r) => r.json())]);
const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].sort();
console.log(`| record | left | right | checked_utc |\n| --- | --- | --- | --- |`);
const ts = new Date().toISOString();
for (const k of keys) {
  if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) {
    console.log(`| ${k} | ${JSON.stringify(a[k] ?? null)} | ${JSON.stringify(b[k] ?? null)} | ${ts} |`);
  }
}