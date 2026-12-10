// Builds the site for GitHub Pages and the locked list of every preview at /all/.
//
//   SHOWCASE_PASSWORD=… node .github/showcase/build.mjs <site folder> <output folder>
//
// Copies the site into the output folder, then puts together the list of previews from
// work/<slug>/index.html (name, and the ng:area / ng:blurb / ng:listed tags that tools/publish.js
// writes) and encrypts it with the password: AES-256-GCM, key from PBKDF2-SHA256. /all/ holds only
// the encrypted list and a password box; the browser decrypts it after the password is typed.
// Without a password the list is left out and /all/ says it is not set up.
// Source: showcase/github/ in the private website-builder repository.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [src = '.', out = '_site'] = process.argv.slice(2);
const SKIP = new Set(['.git', '.github', '_site', 'node_modules', 'all']);
const ITERATIONS = 600000;

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const e of fs.readdirSync(src)) {
  if (SKIP.has(e)) continue;
  fs.cpSync(path.join(src, e), path.join(out, e), { recursive: true });
}

const workDir = path.join(src, 'work');
const meta = (html, name) => (html.match(new RegExp(`<meta name="${name}" content="([^"]*)">`)) || [])[1] || '';
const items = (fs.existsSync(workDir) ? fs.readdirSync(workDir) : [])
  .filter((slug) => fs.existsSync(path.join(workDir, slug, 'index.html')))
  .map((slug) => {
    const html = fs.readFileSync(path.join(workDir, slug, 'index.html'), 'utf8');
    const name = (html.match(/<span class="proj__name">([\s\S]*?)<\/span>/) || [])[1] || slug;
    return {
      slug, name,
      area: meta(html, 'ng:area'),
      blurb: meta(html, 'ng:blurb'),
      listed: meta(html, 'ng:listed') !== 'false',
      live: /<span class="chip">Live site<\/span>/.test(html),
      thumb: fs.existsSync(path.join(workDir, slug, 'desk.jpg'))
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

const HEAD = (title) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#161513">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/studio.css">
</head>`;
const BAR = `<header class="sbar">
  <a class="brand" href="/" aria-label="Home">
    <span class="brand__mark" aria-hidden="true">NG</span>
    <span class="brand__name">Nico Gutierrez</span>
    <span class="brand__tag">All previews</span>
  </a>
</header>`;

function card(x) {
  const info = [x.blurb, x.area].filter(Boolean).join(' · ');
  const chip = x.live ? '<span class="chip chip--live">Live site</span>' : `<span class="chip">${x.listed ? 'Preview' : 'Preview · unlisted'}</span>`;
  return `<a class="card" href="/work/${x.slug}/" data-find="${(x.name + ' ' + x.area + ' ' + x.slug).toLowerCase()}">
      <div class="card__shot">${x.thumb ? `<img class="d" src="/work/${x.slug}/desk.jpg" alt="" width="960" height="600" loading="lazy">` : ''}</div>
      <div class="card__body">
        ${chip}
        <h3 class="card__name">${x.name}</h3>
        ${info ? `<p class="card__meta">${info}</p>` : ''}
        <span class="card__go">Open the preview</span>
      </div>
    </a>`;
}

const listPage = `${HEAD('All previews')}
<body>
${BAR}
<main class="section"><div class="wrap">
  <div class="section__head">
    <h2>All previews (${items.length})</h2>
    <p class="section__note">Only you can see this list. Each preview's own link still works for anyone who has it.</p>
  </div>
  <p><input id="find" type="search" placeholder="Find a business or neighborhood" aria-label="Find a business or neighborhood" style="font:inherit;padding:10px 14px;border:1px solid currentColor;border-radius:10px;width:min(100%,420px)"></p>
  <div class="work">
    ${items.map(card).join('\n    ') || '<p class="work__empty">No previews are published.</p>'}
  </div>
</div></main>
<script>
document.getElementById('find').addEventListener('input', function () {
  var q = this.value.trim().toLowerCase();
  document.querySelectorAll('[data-find]').forEach(function (c) { c.hidden = q && c.getAttribute('data-find').indexOf(q) < 0; });
});
</script>
</body>
</html>
`;

const password = process.env.SHOWCASE_PASSWORD || '';
let page;
if (!password) {
  page = `${HEAD('All previews')}
<body>
${BAR}
<main class="section"><div class="wrap"><h2 style="font:400 48px/1 var(--serif)">Not set up yet.</h2>
<p>This page needs its password set as the SHOWCASE_PASSWORD repository secret.</p></div></main>
</body>
</html>
`;
  console.log('SHOWCASE_PASSWORD is not set: /all/ shows "Not set up yet" and holds no list.');
} else {
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(password, salt, ITERATIONS, 32, 'sha256');
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const data = Buffer.concat([cipher.update(listPage, 'utf8'), cipher.final(), cipher.getAuthTag()]);
  const box = JSON.stringify({ i: ITERATIONS, s: salt.toString('base64'), v: iv.toString('base64'), d: data.toString('base64') });
  page = `${HEAD('Password needed')}
<body>
${BAR}
<main class="section"><div class="wrap" style="max-width:460px">
  <h2 style="font:400 48px/1 var(--serif);margin:0 0 16px">Password needed</h2>
  <form id="lock">
    <label for="pw">Password</label>
    <p><input id="pw" type="password" autocomplete="current-password" required autofocus style="font:inherit;padding:10px 14px;border:1px solid currentColor;border-radius:10px;width:100%"></p>
    <p><button class="btn btn--green" type="submit">Open</button> <span id="msg" role="status"></span></p>
  </form>
</div></main>
<script>
(function () {
  var box = ${box};
  var bin = function (b) { return Uint8Array.from(atob(b), function (c) { return c.charCodeAt(0); }); };
  var msg = document.getElementById('msg');
  document.getElementById('lock').addEventListener('submit', async function (e) {
    e.preventDefault();
    msg.textContent = 'Checking…';
    try {
      var raw = await crypto.subtle.importKey('raw', new TextEncoder().encode(document.getElementById('pw').value), 'PBKDF2', false, ['deriveKey']);
      var key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: bin(box.s), iterations: box.i, hash: 'SHA-256' }, raw, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      var html = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bin(box.v) }, key, bin(box.d)));
      document.open(); document.write(html); document.close();
    } catch (err) {
      msg.textContent = 'That password is not right.';
    }
  });
})();
</script>
</body>
</html>
`;
  console.log(`Locked list of ${items.length} previews written to /all/.`);
}
fs.mkdirSync(path.join(out, 'all'), { recursive: true });
fs.writeFileSync(path.join(out, 'all', 'index.html'), page);
