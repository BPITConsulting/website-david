// Renders the Astryx React components to plain HTML in the repository root.
import {build} from 'esbuild';
import {PurgeCSS} from 'purgecss';
import {createHash} from 'node:crypto';
import {cpSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';

const out = resolve('..');
const mod = (p) => `node_modules/@astryxdesign/${p}`;
const read = (p) => readFileSync(p, 'utf8');

const bundle = resolve('node_modules/.site.mjs');
await build({entryPoints: ['site.jsx'], bundle: true, platform: 'node', format: 'esm', jsx: 'automatic', outfile: bundle, logLevel: 'error',
  define: {'process.env.NODE_ENV': '"production"'},
  banner: {js: "import {createRequire} from 'node:module';const require=createRequire(import.meta.url);"}});
const {render} = await import(pathToFileURL(bundle));

// Only the Latin faces the site uses, and only the component styles it uses
const faces = read(mod('theme-stone/fonts.css')).match(/@font-face\s*{[^}]*}/g)
  .filter((f) => /(figtree|montserrat)-latin-\d/.test(f));
const html = render('x').map(([, h]) => h).join('\n');
const [core] = await new PurgeCSS().purge({content: [{raw: html, extension: 'html'}], css: [{raw: read(mod('core/dist/astryx.css'))}],
  defaultExtractor: (c) => c.match(/[^\s"'<>=]+/g) ?? []});
const css = [faces.join('\n'), read(mod('core/src/reset.css')), core.css, read(mod('theme-stone/dist/theme.css')), read('site.css')].join('\n');
const js = read('site.js');
const version = createHash('sha256').update(css + js).digest('hex').slice(0, 8);

rmSync(`${out}/assets`, {recursive: true, force: true});
mkdirSync(`${out}/assets/fonts`, {recursive: true});
mkdirSync(`${out}/post`, {recursive: true});
cpSync('images', `${out}/assets/img`, {recursive: true});
for (const [, name] of faces.join('').matchAll(/fonts\/([\w-]+\.woff2)/g)) cpSync(mod(`theme-stone/fonts/${name}`), `${out}/assets/fonts/${name}`);
for (const f of ['figtree', 'montserrat']) cpSync(mod(`theme-stone/fonts/${f}.LICENSE.txt`), `${out}/assets/fonts/${f}.LICENSE.txt`);
writeFileSync(`${out}/assets/style.css`, css);
writeFileSync(`${out}/assets/site.js`, js);
for (const [file, page] of render(version)) writeFileSync(`${out}/${file}`, page);
console.log('css', css.length, 'version', version);
