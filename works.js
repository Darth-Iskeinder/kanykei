{
const R='#d9124f',S='#a9d8f5',Y='#ffd02e',P='#2a0d2e',W='#fff',RD='#a80a3b',YD='#eeb000',SD='#78b7de';
const svg=(w,h,s)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Эскиз работы">${s}</svg>`;
const txt=(x,y,size,fill,t,a='middle')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${a}">${t}</text>`;
// завиток «рог», общий мотив этикетки и обложки; центр 0,0
const horn=(c,k=1)=>`<g transform="scale(${k})" fill="none" stroke="${c}" stroke-width="13"><path d="M0 52V-6C0-46-54-46-54-10C-54 14-24 14-24-6M0-6C0-46 54-46 54-10C54 14 24 14 24-6"/><path d="M-34 46H34"/></g>`;

const bottle=(x,y,label,ink,id)=>`<g transform="translate(${x} ${y})">
<path d="M-70 400H190L250 420H-20Z" fill="${RD}"/>
<clipPath id="${id}"><path d="M-30 0H30V96C30 132 78 142 78 196V384Q78 404 58 404H-58Q-78 404-78 384V196C-78 142-30 132-30 96Z"/></clipPath>
<g clip-path="url(#${id})"><rect x="-80" width="160" height="410" fill="${W}"/><rect x="-80" y="196" width="160" height="164" fill="${label}"/>
<rect x="-34" width="68" height="44" fill="${P}"/>
<g transform="translate(0 262)">${horn(ink,.72)}</g>${txt(0,344,32,ink,'Кымыз')}
<path d="M12 0H90V410H42V190C42 150 12 140 12 96Z" fill="${P}" opacity=".13"/></g></g>`;

const kymyz=svg(800,560,bottle(210,80,Y,R,'b1')+bottle(410,80,S,P,'b2')+bottle(610,80,P,Y,'b3'));

const alatoo=svg(560,560,`<path d="M400 40L450 70V545H160L130 520Z" fill="${SD}"/><clipPath id="po"><rect x="120" y="30" width="320" height="490"/></clipPath>
<g clip-path="url(#po)"><rect x="120" y="30" width="320" height="490" fill="${R}"/><circle cx="330" cy="200" r="86" fill="${Y}"/>
<path d="M100 350L190 210L250 285L350 150L460 330V530H100Z" fill="${S}"/><path d="M350 150L460 330V400L372 300L384 240Z" fill="${SD}"/><path d="M190 210L250 285L262 380L204 300Z" fill="${SD}"/>
<path d="M350 150L318 194L340 214L356 196L376 220L390 212Z" fill="${W}"/><path d="M190 210L164 250L184 262L198 246L216 256L222 250Z" fill="${W}"/>
<path d="M100 400C190 330 260 400 330 370S430 350 460 340V530H100Z" fill="${P}"/>
${txt(140,452,66,W,'Ала-Тоо','start')}${txt(140,488,25,Y,'Фестиваль горного кино','start')}</g>`);

const dots=(n,r,s,c)=>Array.from({length:n},(_,i)=>`<circle cx="${(r*Math.cos(i/n*6.2832)).toFixed(1)}" cy="${(r*Math.sin(i/n*6.2832)).toFixed(1)}" r="${s}" fill="${c}"/>`).join('');
const nan=svg(560,560,`<path d="M320 150L400 190V500H110V470Z" fill="${YD}"/>
<path d="M100 110L120 96L140 110L160 96L180 110L200 96L220 110L240 96L260 110L280 96L300 110L320 96V490H100Z" fill="${W}"/><path d="M270 104L280 96L300 110L320 96V490H270Z" fill="${P}" opacity=".12"/>
${txt(188,240,96,R,'Нан')}${txt(188,274,23,P,'пекарня у дома')}
<ellipse cx="372" cy="414" rx="134" ry="120" fill="${YD}"/>
<g transform="translate(362 392)"><circle r="124" fill="#c9641c"/><path d="M-124 0A124 124 0 0 1 60-108A130 130 0 0 0-96 78A124 124 0 0 1-124 0Z" fill="#f0a04a"/><circle r="82" fill="#e88a34"/>
${dots(16,66,5,P)}${dots(10,42,5,P)}${dots(5,18,5,P)}</g>`);

const rings=[250,205,160,115,70].map((r,i)=>`<circle cx="120" cy="450" r="${r}" fill="${[R,Y,S,W,R][i]}"/>`).join('');
const yrlar=svg(800,560,`<circle cx="500" cy="280" r="196" fill="#120414"/>${[176,156,136,116,96].map(r=>`<circle cx="500" cy="280" r="${r}" fill="none" stroke="#5a3a60" stroke-width="2"/>`).join('')}<circle cx="500" cy="280" r="66" fill="${R}"/><circle cx="500" cy="280" r="9" fill="${P}"/>
<clipPath id="sl"><rect x="120" y="70" width="380" height="420"/></clipPath>
<g clip-path="url(#sl)"><rect x="120" y="70" width="380" height="420" fill="${P}"/><rect x="120" y="70" width="380" height="420" fill="${Y}"/>
<g transform="translate(0 40)">${rings.replace(`fill="${Y}"`,`fill="${P}"`)}</g>${txt(146,158,92,P,'Ырлар','start')}<rect x="484" y="70" width="16" height="420" fill="${P}" opacity=".2"/></g>`);

const covers=[[R,Y,'Сказки'],[Y,R,'Эпос'],[P,S,'Стихи'],[W,R,'Письма'],[R,W,'Рассказы']];
const art=[f=>`<g transform="translate(90 200)">${horn(f,1.05)}</g>`,
 f=>`<circle cx="112" cy="136" r="34" fill="${P}"/><path d="M18 270L70 140L104 206L122 178L164 270Z" fill="${f}"/><circle r="0" fill="${P}"/>`,
 f=>[0,1,2,3].map(i=>`<path d="M20 ${150+i*36}Q55 ${116+i*36} 90 ${150+i*36}T160 ${150+i*36}" fill="none" stroke="${f}" stroke-width="13"/>`).join(''),
 f=>`<rect x="26" y="140" width="128" height="96" fill="${f}"/><path d="M26 140L90 196L154 140" fill="none" stroke="${W}" stroke-width="10"/>`,
 f=>`<path d="M30 120H150V210H96L64 246V210H30Z" fill="${f}"/><circle cx="66" cy="165" r="9" fill="${R}"/><circle cx="92" cy="165" r="9" fill="${R}"/><circle cx="118" cy="165" r="9" fill="${R}"/>`];
const kitep=svg(1200,520,covers.map(([b,f,t],i)=>`<g transform="translate(${70+i*216} 90)"><path d="M180 14L206 40V352H24L0 330Z" fill="${SD}"/><rect width="180" height="330" fill="${b}"/>${art[i](f)}${txt(18,62,42,f,t,'start')}<rect width="12" height="330" fill="${P}" opacity=".22"/>${txt(18,310,20,f,'Китеп','start')}</g>`).join(''));

const icons=[
 `<path d="M20 100C20 40 60 20 104 16C106 66 80 104 34 100L20 116Z"/><path d="M34 100L82 42" stroke="${R}" stroke-width="7"/>`,
 `<path d="M8 60C30 24 72 24 92 56L114 34V88L92 66C72 98 30 98 8 60Z"/><circle cx="36" cy="54" r="6" fill="${R}"/>`,
 `<path d="M6 104L46 32L66 66L82 44L116 104Z"/>`,
 `<circle cx="60" cy="60" r="28"/>${[0,45,90,135,180,225,270,315].map(a=>`<rect x="54" y="4" width="12" height="20" transform="rotate(${a} 60 60)"/>`).join('')}`,
 `<path d="M60 10L100 44L84 110H36L20 44Z"/><path d="M20 44H100M60 10L44 44L60 110L76 44Z" fill="none" stroke="${R}" stroke-width="5"/>`,
 `<path d="M10 40C40 40 50 60 60 70C70 60 84 14 114 14C108 74 90 104 50 104C62 92 40 60 10 40Z"/>`,
 `<path d="M78 14A50 50 0 1 0 108 80A42 42 0 1 1 78 14Z"/>`,
 `<path d="M60 8C90 44 98 58 98 74A38 38 0 0 1 22 74C22 58 30 44 60 8Z"/><path d="M42 76A18 18 0 0 0 60 94" fill="none" stroke="${R}" stroke-width="7"/>`];
const est=svg(800,560,icons.map((d,i)=>`<g transform="translate(${70+i%4*180} ${100+(i>>2)*200})" fill="${W}">${d}</g>`).join(''));

const yeti=svg(560,560,`<circle cx="294" cy="296" r="216" fill="${YD}"/><circle cx="280" cy="280" r="216" fill="${P}"/><circle cx="280" cy="280" r="196" fill="${S}"/>
<clipPath id="ye"><circle cx="280" cy="280" r="196"/></clipPath><g clip-path="url(#ye)"><path d="M60 330L160 170L215 250L370 130L520 340V500H60Z" fill="${SD}"/>
<path d="M110 500C110 400 150 380 158 310C164 220 210 176 280 176S396 220 402 310C410 380 450 400 450 500Z" fill="${W}"/><path d="M330 188C380 206 398 250 402 310C410 380 450 400 450 500H350C390 400 370 260 330 188Z" fill="#dcebf5"/>
<path d="M196 300C196 244 236 232 280 250C324 232 364 244 364 300C364 366 330 392 280 392S196 366 196 300Z" fill="${R}"/>
<circle cx="246" cy="296" r="15" fill="${W}"/><circle cx="314" cy="296" r="15" fill="${W}"/><circle cx="249" cy="298" r="7" fill="${P}"/><circle cx="311" cy="298" r="7" fill="${P}"/>
<path d="M240 338H320Q316 370 280 370T240 338Z" fill="${P}"/><path d="M252 338H266L259 352ZM294 338H308L301 352Z" fill="${W}"/>
<rect x="60" y="416" width="440" height="80" fill="${P}"/></g>${txt(280,462,52,Y,'Йети')}`);

// Чтобы заменить пример настоящей работой, поменяйте тексты и поставьте в art: '<img src="..." alt="...">'
const works=[
{id:'kymyz',w:1.3,b:R,f:Y,t:'Кымыз',k:'Упаковка',d:'Линейка из трёх бутылок. Знак рога и крупный цвет помогают найти свой вкус с другого конца полки.',c:7,art:kymyz,
 l:'M0 0H34V100H0ZM100 0C100 28 72 50 34 50C52 40 62 22 62 0ZM100 100C100 72 72 50 34 50C52 60 62 78 62 100Z'},
{id:'ala-too',w:1.1,b:S,f:P,t:'Ала-Тоо',k:'Плакат',d:'Афиша фестиваля горного кино: солнце садится за хребет, как луч проектора за экран.',c:5,art:alatoo,
 l:'M0 100V50A50 50 0 0 1 100 50V100H66V78H34V100ZM50 32A15 15 0 0 0 50 62A15 15 0 0 0 50 32Z'},
{id:'nan',w:.9,b:Y,f:R,t:'Нан',k:'Айдентика',d:'Пекарня во дворе. Узор печати для лепёшки стал фирменным знаком и рисунком на пакете.',c:5,art:nan,
 l:'M0 0H34V38H66V0H100V100H66V62H34V100H0Z'},
{id:'yrlar',w:1.3,b:P,f:S,t:'Ырлар',k:'Обложка пластинки',d:'Сборник песен. Звук расходится кругами из угла конверта и продолжается дорожками на виниле.',c:7,art:yrlar,
 l:'M0 0H26V42H34A30 29 0 0 1 34 100H0ZM26 62V80H33A8 9 0 0 0 33 62ZM74 0H100V100H74Z'},
{id:'kitep',w:.95,b:S,f:R,t:'Китеп',k:'Книжная серия',d:'Пять обложек на одной сетке: общий шрифт, одна фигура и два цвета на каждую книгу.',c:12,art:kitep,
 l:'M0 0H34V100H0ZM34 50L64 0H100L68 50L100 100H64Z'},
{id:'estestvoznanie',w:1.3,b:R,f:W,t:'Естествознание',k:'Пиктограммы',d:'Знаки для навигации по залам музея природы. Читаются издалека и без подписи.',c:7,art:est,
 l:'M0 0H100V26H34V38H86V62H34V74H100V100H0Z'},
{id:'yeti',w:1.05,b:Y,f:P,t:'Йети',k:'Логотип',d:'Нашивка клуба походов выходного дня. Добродушный талисман для шапок, рюкзаков и наклеек.',c:5,art:yeti,
 l:'M26 0H42C42 9 58 9 58 0H74C74 24 26 24 26 0ZM0 26H32V62L68 26H100V100H68V64L32 100H0Z'}];

document.getElementById('name').innerHTML=works.map(o=>`<a href="#${o.id}" style="--w:${o.w};--b:${o.b};--f:${o.f}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path fill-rule="evenodd" d="${o.l}"/></svg><span>${o.t}</span></a>`).join('');
document.getElementById('grid').innerHTML=works.map(o=>`<article id="${o.id}"${o.c==12?' class="wide"':''} style="--c:${o.c};--b:${o.b}"><div class="art">${o.art}</div><h3>${o.t}</h3><p class="kind">${o.k}</p><p>${o.d}</p></article>`).join('');
}
