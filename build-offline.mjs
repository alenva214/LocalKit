import {copyFileSync,readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
for(const f of ['manifest.json','icon.svg'])copyFileSync(f,'dist/'+f);
const assets=['./','./index.html','./manifest.json','./icon.svg',...readdirSync('dist/assets').map(f=>'./assets/'+f)];
const version=createHash('sha256').update(JSON.stringify(assets)+readFileSync('dist/index.html')).digest('hex').slice(0,12);
writeFileSync('dist/sw.js',readFileSync('sw.js','utf8').replace(/const CACHE=.*?;self.addEventListener/,'const CACHE='+JSON.stringify('localkit-'+version)+',ASSETS='+JSON.stringify(assets)+';self.addEventListener'));