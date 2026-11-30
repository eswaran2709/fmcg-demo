import fs from 'fs'
import {products,cats} from '../src/data.js'
const shape=(t,c)=>({
bottle:`<rect x="250" y="120" width="100" height="50" rx="10" fill="#1f3d2b"/><rect x="215" y="165" width="170" height="320" rx="40" fill="${c}"/><rect x="235" y="260" width="130" height="150" rx="14" fill="#f7f3e8"/>`,
oil:`<rect x="275" y="90" width="50" height="90" rx="12" fill="#1f3d2b"/><rect x="255" y="170" width="90" height="30" fill="#3f6b4a"/><rect x="200" y="195" width="200" height="290" rx="60" fill="${c}"/><rect x="225" y="290" width="150" height="130" rx="12" fill="#f7f3e8"/>`,
soap:`<rect x="150" y="230" width="300" height="190" rx="50" fill="${c}" transform="rotate(-8 300 325)"/><rect x="200" y="290" width="200" height="70" rx="12" fill="#f7f3e8" transform="rotate(-8 300 325)"/>`,
tube:`<polygon points="215,150 385,150 365,470 235,470" fill="${c}"/><rect x="250" y="95" width="100" height="58" rx="10" fill="#1f3d2b"/><rect x="245" y="470" width="110" height="14" fill="#1f3d2b"/><rect x="250" y="260" width="100" height="110" rx="10" fill="#f7f3e8"/>`,
jar:`<rect x="170" y="190" width="260" height="60" rx="16" fill="#1f3d2b"/><rect x="180" y="245" width="240" height="230" rx="40" fill="${c}"/><rect x="215" y="310" width="170" height="110" rx="12" fill="#f7f3e8"/>`,
lotion:`<rect x="285" y="80" width="30" height="60" fill="#1f3d2b"/><rect x="285" y="80" width="90" height="22" rx="8" fill="#1f3d2b"/><rect x="225" y="135" width="150" height="350" rx="34" fill="${c}"/><rect x="245" y="250" width="110" height="140" rx="12" fill="#f7f3e8"/>`}[t])
const svg=(c,t,label)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><radialGradient id="g" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="${c}" stop-opacity=".35"/></radialGradient></defs><rect width="600" height="600" fill="url(#g)"/><circle cx="470" cy="130" r="60" fill="${c}" opacity=".18"/><ellipse cx="300" cy="500" rx="150" ry="14" fill="#1f3d2b" opacity=".15"/>${shape(t,c)}<text x="300" y="${t==='soap'?335:340}" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#1f3d2b">KAINOVEX</text><text x="300" y="${t==='soap'?358:365}" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#3f6b4a">${label.slice(0,24).replace(/&/g,'&amp;')}</text></svg>`
products.forEach(p=>fs.writeFileSync(`public/images/${p.id}.svg`,svg(p.color,p.type,p.name)))
cats.forEach(c=>fs.writeFileSync(`public/images/cat-${c.id}.svg`,svg(c.color,c.type,c.name)))
console.log('images generated')
