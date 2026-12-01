/* NORVEGICUS — style.css  (Punk Collage × Pixo × Graffiti)
   Noir #1B1717 · Cherry #810100 · Maroon #630000 · Vermelho vivo #E0361E · Cotton #EDEBDD · Bege-cinza #9C9680 */
:root{--bg:#1B1717;--bg2:#2a0b0b;--ink:#EDEBDD;--metal:#9C9680;--accent:#E0361E;--deep:#810100;--maroon:#630000;--paper:#EDEBDD;
--display:'Anton','Impact',sans-serif;--marker:'Permanent Marker','Comic Sans MS',cursive;--type:'Special Elite','Courier New',monospace;--mono:'Space Mono',ui-monospace,monospace;--hdr:64px;--line:#3b2626;
--concrete:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='420' height='420'><filter id='c'><feTurbulence type='fractalNoise' baseFrequency='.012 .02' numOctaves='5' seed='4' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .58 0 0 0 0 .5 0 0 0 0 .46 0 0 0 .5 -.12'/></filter><rect width='100%' height='100%' filter='url(%23c)'/></svg>");
--cracks:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='520' height='520'><g fill='none' stroke='%23ffffff' stroke-opacity='.13' stroke-width='1.5' stroke-linejoin='round'><path d='M0 130L58 148 92 206 150 220 172 300 160 360'/><path d='M92 206L70 262 96 330'/><path d='M330 0L346 70 312 120 360 190 420 214 520 200'/><path d='M360 190L350 260 392 330 380 420 430 520'/><path d='M150 220L240 250 290 320'/></g></svg>");
--wrinkle:repeating-linear-gradient(112deg,rgba(0,0,0,.05) 0 2px,transparent 2px 23px),linear-gradient(60deg,rgba(255,255,255,.35),transparent 40%,rgba(0,0,0,.07) 70%,transparent);
--grain:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
[data-theme="xerox"]{--accent:#EDEBDD;--deep:#E0361E}
*{box-sizing:border-box;margin:0;padding:0}
html{overflow-x:clip;scroll-behavior:smooth;scroll-padding-top:calc(var(--hdr) + 8px);background:var(--bg)}
body{font-family:var(--mono);background:var(--bg);color:var(--ink);line-height:1.55;overflow-x:hidden;-webkit-text-size-adjust:100%}
img{max-width:100%;height:auto;display:block}
[hidden]{display:none!important}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;cursor:pointer;background:none;border:0}
ul,ol{list-style:none}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.skip{position:absolute;left:-999px;top:8px;background:var(--accent);color:#080808;padding:8px 12px;z-index:100}
.skip:focus{left:8px}
.wrap{width:min(1200px,100% - 32px);margin-inline:auto;position:relative}
/* granulação xerox global */
body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:90;opacity:.16;background-image:var(--grain);mix-blend-mode:overlay}
.deco{position:absolute;pointer-events:none;fill:currentColor}

/* botões */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:12px 20px;border:2px solid var(--accent);font-weight:700;text-transform:uppercase;letter-spacing:.08em;font-size:.78rem;box-shadow:4px 4px 0 var(--deep);transition:transform .15s,box-shadow .15s,background .15s,color .15s}
.btn:hover{background:var(--accent);color:#080808;transform:translate(-2px,-2px) rotate(-1deg);box-shadow:6px 6px 0 var(--ink)}
.btn:active{transform:translate(3px,3px);box-shadow:0 0 0 var(--accent)}
.btn-solid{background:var(--accent);color:#080808;box-shadow:4px 4px 0 var(--ink)}
.btn-solid:hover{background:var(--ink);border-color:var(--ink);box-shadow:6px 6px 0 var(--accent)}
.btn-sm{min-height:40px;padding:8px 12px;font-size:.7rem}
.btn-wa{background:#080808;color:var(--ink);border-color:#080808;box-shadow:5px 5px 0 var(--accent);width:100%;min-height:56px;font-size:.9rem}
.btn-wa:hover{background:var(--accent);color:#080808;border-color:#080808;box-shadow:7px 7px 0 #080808}
.dot{width:10px;height:10px;background:var(--accent);border:1px solid #000;display:inline-block}
.tape{position:absolute;width:84px;height:24px;background:rgba(237,235,221,.55);top:-12px;left:calc(50% - 42px);transform:rotate(-5deg);box-shadow:0 1px 0 rgba(0,0,0,.2);z-index:5}

/* cabeçalho */
.site-header{position:fixed;inset:0 0 auto;z-index:60;height:var(--hdr);background:rgba(27,23,23,.94);backdrop-filter:blur(8px);border-bottom:3px solid var(--accent)}
.site-header::after{content:"";position:absolute;left:0;right:0;bottom:-11px;height:8px;background:linear-gradient(135deg,var(--deep) 25%,transparent 25%) 0 0,linear-gradient(225deg,var(--deep) 25%,transparent 25%) 0 0;background-size:16px 16px;pointer-events:none}
.bar{height:100%;display:flex;align-items:center;justify-content:space-between;gap:10px}
.brand{display:flex;align-items:center;gap:10px}
.brand-sticker{display:block;transform:rotate(-6deg);transition:transform .25s cubic-bezier(.3,1.6,.5,1);margin-top:6px}
.brand-logo{height:54px;width:auto;filter:drop-shadow(3px 3px 0 var(--deep))}
.brand:hover .brand-sticker{transform:rotate(5deg) scale(1.1)}
.brand-txt{display:flex;flex-direction:column;line-height:1}
.brand-txt strong{font-family:var(--display);font-size:1.5rem;letter-spacing:.05em;font-weight:400}
.brand-txt small{font-family:var(--marker);font-size:.62rem;color:var(--accent);margin-top:3px;letter-spacing:.06em}
.nav{display:flex;align-items:center;gap:18px;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.12em}
.nav>a,.dd-t{position:relative;padding:6px 0}
.nav>a::after,.dd-t::after{content:"";position:absolute;left:0;bottom:0;height:4px;width:100%;background:var(--accent);transform:scaleX(0) skewX(-30deg);transform-origin:left;transition:transform .2s}
.nav>a:hover::after,.dd-t:hover::after{transform:scaleX(1) skewX(-30deg)}
.nav .nav-ig{border:2px solid var(--ink);padding:8px 12px}
.nav .nav-ig:hover{background:var(--ink);color:#080808}
.nav .nav-ig::after{display:none}
.dd{position:relative}
.dd-m{position:absolute;top:100%;left:-12px;min-width:200px;background:var(--paper);color:#080808;border:2px solid #080808;box-shadow:5px 5px 0 var(--accent);padding:6px;display:none;transform:rotate(-1deg)}
.dd:hover .dd-m,.dd:focus-within .dd-m{display:block}
.dd-m a{display:block;padding:10px;border-bottom:1px dashed #555}
.dd-m a:hover{background:#080808;color:var(--accent)}
.tools{display:flex;align-items:center;gap:10px}
.burger{display:none;width:46px;height:46px;border:2px solid var(--ink);flex-direction:column;align-items:center;justify-content:center;gap:5px}
.burger span{width:22px;height:3px;background:var(--ink);transition:transform .25s,opacity .2s}
.burger[aria-expanded="true"] span:nth-child(1){transform:translateY(8px) rotate(45deg)}
.burger[aria-expanded="true"] span:nth-child(2){opacity:0}
.burger[aria-expanded="true"] span:nth-child(3){transform:translateY(-8px) rotate(-45deg)}

/* tipografia de colagem */
.typed{display:inline-block;font-family:var(--type);background:var(--paper);color:#080808;padding:4px 10px;font-size:.72rem;letter-spacing:.12em;transform:rotate(-1.5deg);box-shadow:3px 3px 0 var(--deep);margin-bottom:16px}
.typed-dark{background:#080808;color:var(--paper);box-shadow:3px 3px 0 var(--paper)}
.rl{display:inline-block;padding:0 .08em;line-height:1.25;margin:0 .01em}
.r0{background:var(--paper);color:#080808;font-family:var(--display);transform:rotate(-3deg)}
.r1{background:#080808;color:var(--paper);font-family:var(--type);font-weight:700;transform:rotate(2deg) translateY(.06em)}
.r2{background:var(--accent);color:#080808;font-family:var(--display);transform:rotate(3deg)}
.r3{background:var(--deep);color:#fff;font-family:var(--marker);transform:rotate(-2deg) translateY(-.05em)}
.r4{background:var(--metal);color:#080808;font-family:var(--display);transform:rotate(1.5deg)}
.r5{background:var(--paper);color:var(--deep);font-family:var(--marker);transform:rotate(-1deg)}
.rw{display:inline-block;white-space:nowrap}

/* hero */
.hero{padding-top:var(--hdr);position:relative;overflow:hidden;overflow:clip;background:var(--cracks),var(--concrete),radial-gradient(circle at 80% 30%,rgba(129,1,0,.5),transparent 45%),radial-gradient(circle at 5% 90%,rgba(224,54,30,.22),transparent 40%),var(--bg);background-size:520px,cover,auto,auto,auto;background-repeat:repeat,no-repeat,no-repeat,no-repeat,no-repeat}
.hero::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(237,235,221,.14) 1.2px,transparent 1.4px);background-size:9px 9px;-webkit-mask-image:linear-gradient(100deg,transparent 40%,#000);mask-image:linear-gradient(100deg,transparent 40%,#000);pointer-events:none}
.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:center;padding:48px 0 64px}
.tagline{font-family:var(--display);font-size:clamp(1.15rem,3vw,1.7rem);line-height:1.45;max-width:24ch;margin-bottom:14px}
.lead{font-family:var(--type);font-size:clamp(.95rem,2.3vw,1.15rem);max-width:36ch;border-left:5px solid var(--accent);padding-left:14px;margin-bottom:24px}
.cta{display:flex;flex-wrap:wrap;gap:16px}
.d-star{color:var(--accent);animation:float 6s ease-in-out infinite}
.s1{width:90px;height:90px;top:90px;left:3%;transform:rotate(14deg)}
.s2{width:150px;height:150px;bottom:40px;right:48%;color:var(--deep);animation-duration:9s}
.s3{width:64px;height:64px;top:-14px;left:2%;color:var(--paper)}
.s4{width:120px;height:120px;top:20px;right:2%;color:var(--deep)}
@keyframes float{50%{transform:translateY(-12px) rotate(10deg)}}
/* colagem */
.collage{position:relative;aspect-ratio:4/5;width:100%;max-width:520px;margin-inline:auto}
.pc{position:absolute}
.pc-deep{left:2%;top:2%;width:62%;height:48%;place-content:center start;padding-left:7%;background:var(--deep);transform:rotate(-5deg);display:grid;place-items:center;box-shadow:8px 8px 0 #080808;background-image:radial-gradient(rgba(0,0,0,.35) 2px,transparent 2.4px);background-size:10px 10px}
.pc-deep span{font-family:var(--display);font-size:clamp(1.8rem,6vw,3.6rem);text-align:left;line-height:.85;color:var(--paper);text-align:center;-webkit-text-stroke:2px #080808;paint-order:stroke fill;transform:rotate(6deg)}
.pc-photo{right:0;top:12%;width:64%;aspect-ratio:1;background:var(--paper);padding:3.5%;transform:rotate(4deg);box-shadow:9px 9px 0 var(--accent);z-index:2;transition:transform .35s}
.pc-photo:hover{transform:rotate(0) scale(1.03)}
.pc-photo img{position:relative;width:100%;height:100%;object-fit:contain;background:var(--accent);padding:6%;filter:grayscale(1) contrast(1.5);mix-blend-mode:multiply}
.pc-photo::after{content:"";position:absolute;inset:3.5%;background-image:radial-gradient(#080808 1.2px,transparent 1.5px);background-size:6px 6px;opacity:.35;mix-blend-mode:multiply;pointer-events:none}
.pc-paper{left:0;bottom:6%;width:58%;background:var(--wrinkle),var(--paper);color:#080808;padding:14px 12px 10px;transform:rotate(-6deg);box-shadow:6px 6px 0 var(--deep);z-index:3;clip-path:polygon(0 0,100% 3%,98% 100%,70% 96%,45% 100%,20% 96%,0 100%)}
.pc-paper b{display:block;font-family:var(--display);font-weight:400;font-size:clamp(1.3rem,4.5vw,2.2rem);line-height:1.15}
.pc-paper small{font-family:var(--marker);font-size:.8rem;color:var(--deep)}
.pc-burst{right:2%;bottom:0;width:36%;aspect-ratio:1;background:var(--accent);z-index:4;display:grid;place-items:center;text-align:center;font-family:var(--display);font-size:clamp(1rem,3.4vw,1.7rem);line-height:.95;color:#080808;clip-path:polygon(50% 0,61% 14%,79% 7%,80% 27%,98% 31%,88% 48%,100% 62%,82% 69%,79% 90%,61% 84%,50% 100%,39% 84%,21% 90%,18% 69%,0 62%,12% 48%,2% 31%,20% 27%,21% 7%,39% 14%);transform:rotate(12deg);animation:spin 14s linear infinite}
.pc-burst span{transform:rotate(-12deg)}
@keyframes spin{to{transform:rotate(372deg)}}
.d-scrib{width:34%;height:auto;left:30%;top:49%;color:var(--paper);z-index:5;transform:rotate(-8deg)}
.d-arrow{width:24%;height:auto;right:8%;top:0;color:var(--accent);z-index:5;transform:rotate(18deg)}
/* revelação de foto (wipe) */
.js .wipe{clip-path:inset(0 100% 0 0);transition:clip-path .9s steps(8)}
.js .collage.in .wipe{clip-path:inset(0 0 0 0)}
.js .pc-photo.wipe{clip-path:inset(0 0 100% 0)}
.js .collage.in .pc-photo.wipe{clip-path:inset(0 0 0 0);transition-delay:.35s}
/* letreiro */
.marquee{background:var(--accent);color:#080808;border-block:3px solid #080808;overflow:hidden;padding:10px 0;font-family:var(--display);font-size:1.15rem;letter-spacing:.14em;white-space:nowrap;transform:rotate(-1deg);margin-inline:-4px;position:relative;z-index:3}
.marquee-track{display:flex;width:max-content;animation:scroll 34s linear infinite}
.marquee-track span{padding:0 22px}
@keyframes scroll{to{transform:translateX(-50%)}}

/* bordas rasgadas entre seções */
.torn{position:relative;--sb:var(--bg)}
.torn::before{content:"";position:absolute;left:0;right:0;top:-14px;height:15px;background:linear-gradient(135deg,var(--sb) 25%,transparent 25%) 0 0,linear-gradient(225deg,var(--sb) 25%,transparent 25%) 0 0;background-size:22px 22px;z-index:2;pointer-events:none}

/* títulos */
.sec-title{font-family:var(--display);font-weight:400;font-size:clamp(2.4rem,8vw,5.4rem);line-height:1.05;text-transform:uppercase}
.sec-title small{display:block;font-family:var(--type);font-size:.74rem;letter-spacing:.2em;color:var(--accent);margin-bottom:10px}
.sec-title em{display:block;font-style:normal;color:var(--paper);-webkit-text-stroke:0;text-shadow:4px 4px 0 var(--deep)}

/* manifesto */
.manifesto{--sb:var(--bg2);background-color:var(--bg2);padding:96px 0 90px;background-image:var(--grain),radial-gradient(rgba(129,1,0,.35) 1.5px,transparent 1.8px);background-size:160px,12px 12px}
.man-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:24px;margin-top:46px}
.man{background:var(--bg);border:2px solid var(--paper);padding:26px 24px;position:relative;transform:rotate(var(--r,0));transition:transform .2s}
.man:hover{transform:rotate(0) translateY(-5px)}
.man .num{font-family:var(--display);font-weight:400;font-size:5.4rem;line-height:.8;color:var(--accent);display:block;margin-bottom:14px;text-shadow:3px 3px 0 var(--deep)}
.man h3{font-family:var(--display);font-weight:400;font-size:1.75rem;text-transform:uppercase;line-height:1;margin-bottom:10px}
.man p{color:#c9c2d4;font-size:.85rem}
.m1{grid-column:1/6}.m2{grid-column:6/13;margin-top:50px;box-shadow:9px 9px 0 var(--deep)}
.m3{grid-column:2/8;background:var(--paper);color:#080808;border-color:#080808;box-shadow:8px 8px 0 var(--accent)}.m3 p{color:#222}.m3 .num{text-shadow:3px 3px 0 #080808}
.man-quote{grid-column:8/13;align-self:center;font-family:var(--marker);font-size:clamp(1.8rem,4.6vw,3rem);line-height:1;color:var(--paper);background:var(--deep);padding:16px 18px;transform:rotate(var(--r));box-shadow:6px 6px 0 #080808}
.about{grid-column:3/12;position:relative;background:var(--wrinkle),var(--paper);color:#080808;padding:26px 26px 22px;margin-top:20px;transform:rotate(var(--r));box-shadow:9px 9px 0 var(--accent);clip-path:polygon(0 0,100% 2%,99% 100%,60% 97%,30% 100%,0 98%)}
.about h3{font-family:var(--display);font-weight:400;font-size:1.8rem;margin-bottom:8px}
.about p{font-family:var(--type);max-width:60ch}

/* catálogo */
.catalog{--sb:var(--bg);padding:96px 0;background:var(--bg);position:relative;overflow:hidden}
.cat-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:24px;border-bottom:4px solid var(--accent);padding-bottom:24px;margin-bottom:46px}
.filters{display:flex;flex-wrap:wrap;gap:8px}
.pill{min-height:44px;padding:8px 14px;border:2px solid var(--metal);color:var(--ink);text-transform:uppercase;font-size:.72rem;letter-spacing:.1em;font-weight:700;transition:all .15s}
.pill:nth-child(odd){transform:rotate(-1.5deg)}.pill:nth-child(even){transform:rotate(1.2deg)}
.pill:hover,.pill.active{background:var(--accent);border-color:var(--accent);color:#080808;box-shadow:3px 3px 0 var(--deep)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:40px 30px}
.card{--c-bg:var(--paper);--c-img:var(--wrinkle);--c-ink:#080808;--c-sub:#333;position:relative;background:var(--c-img),var(--c-bg);color:var(--c-ink);border:3px solid #080808;display:flex;flex-direction:column;cursor:pointer;box-shadow:7px 7px 0 var(--accent);transform:rotate(var(--rot,0deg));transition:transform .2s,box-shadow .2s;animation:paste .5s both}
.card:nth-child(3n+1){--rot:-1.2deg}.card:nth-child(3n+2){--rot:1.4deg;--c-img:none;--c-bg:var(--deep);--c-ink:#fff;--c-sub:#e9dcff;box-shadow:7px 7px 0 var(--paper)}.card:nth-child(3n){--rot:-.6deg;--c-img:var(--concrete);--c-bg:#0f0f0f;--c-ink:var(--paper);--c-sub:#b9b9b9;border-color:var(--paper);box-shadow:7px 7px 0 var(--deep)}
.card:hover{transform:translate(-4px,-6px) rotate(0) scale(1.02);box-shadow:11px 11px 0 var(--accent)}
.card.featured::before{content:"DESTAQUE ★";position:absolute;z-index:6;top:-14px;right:10px;background:var(--accent);color:#080808;font-family:var(--display);font-size:.95rem;letter-spacing:.08em;padding:2px 10px;transform:rotate(4deg);border:2px solid #080808}
.art{position:relative;aspect-ratio:4/3;display:grid;place-items:center;background:radial-gradient(circle,#3a0c0a,#080808);border-bottom:3px solid #080808;overflow:hidden;clip-path:polygon(0 0,100% 0,100% 93%,93% 100%,82% 94%,68% 100%,52% 95%,36% 100%,20% 94%,8% 100%,0 95%)}
.art::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(224,54,30,.3) 1.3px,transparent 1.6px);background-size:8px 8px}
.card .art svg{position:relative;width:58%;height:58%;transition:transform .25s}
.card:hover .art svg{transform:scale(1.14) rotate(-6deg) skewX(-3deg)}
.badge{position:absolute;top:10px;left:10px;background:var(--accent);color:#080808;font-family:var(--display);font-size:.85rem;padding:1px 9px;letter-spacing:.08em;z-index:2;transform:rotate(-3deg)}
.pid{position:absolute;top:12px;right:10px;font-size:.66rem;color:var(--paper);z-index:2}
.soon{position:absolute;bottom:14px;left:10px;font-family:var(--type);font-size:.58rem;letter-spacing:.12em;color:var(--paper);opacity:.7;z-index:2}
.card-body{padding:18px 18px 8px;flex:1}
.cat{font-family:var(--marker);font-size:.8rem;color:var(--accent)}
.card:nth-child(3n+1) .cat{color:var(--deep)}
.card h3{font-family:var(--display);font-weight:400;font-size:1.8rem;text-transform:uppercase;line-height:1;margin:6px 0 8px}
.card p{font-size:.78rem;color:var(--c-sub);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.card-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px 18px}
.card-price{font-family:var(--display);font-size:2.1rem;line-height:1;background:var(--accent);color:#080808;padding:4px 12px;transform:rotate(-3deg);border:2px solid #080808;box-shadow:3px 3px 0 #080808}
.card-btns{display:flex;gap:8px;flex-wrap:wrap}
@keyframes paste{from{opacity:0;transform:scale(1.15) rotate(calc(var(--rot,0deg) + 6deg))}}

/* encomendas */
.order{--sb:var(--accent);background:var(--accent);color:#080808;padding:96px 0;overflow:hidden;background-image:radial-gradient(rgba(0,0,0,.18) 1.5px,transparent 1.8px);background-size:10px 10px}
.order::after{content:"SOB MEDIDA";position:absolute;right:-2%;bottom:-8%;font-family:var(--display);font-size:clamp(6rem,22vw,18rem);color:rgba(8,8,8,.12);line-height:.8;pointer-events:none;white-space:nowrap}
.order-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:44px;align-items:center;position:relative;z-index:1}
.order h2{font-family:var(--display);font-weight:400;font-size:clamp(2.2rem,5.6vw,4.4rem);line-height:1;margin-bottom:18px}
.order mark{background:#080808;color:var(--accent);padding:0 .15em;transform:rotate(-2deg);display:inline-block}
.order-txt{font-family:var(--type);font-size:1.05rem;max-width:46ch}
.order-box{position:relative;background:var(--paper);padding:28px 24px 24px;border:3px solid #080808;box-shadow:9px 9px 0 #080808;transform:rotate(var(--r))}
.order-box ol{counter-reset:s;margin-bottom:22px}
.order-box li{counter-increment:s;display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:2px dashed #080808;font-weight:700;text-transform:uppercase;font-size:.78rem}
.order-box li::before{content:counter(s,decimal-leading-zero);font-family:var(--display);font-size:1.8rem;color:var(--deep);line-height:1}

/* contato */
.contact{--sb:var(--deep);background:var(--deep);padding:80px 0;background-image:radial-gradient(rgba(0,0,0,.3) 1.5px,transparent 1.8px);background-size:10px 10px}
.contact-grid{display:grid;grid-template-columns:1.3fr 1fr;gap:34px;align-items:center}
.contact h2{font-family:var(--display);font-weight:400;font-size:clamp(3rem,10vw,7.5rem);line-height:.88;text-transform:uppercase}
.contact h2 span{display:inline-block;background:#080808;color:var(--paper);padding:0 .1em;margin:0 .06em .06em 0}
.contact h2 span:nth-child(2){background:var(--paper);color:#080808;transform:rotate(-2deg)}
.contact h2 span:nth-child(3){background:var(--accent);color:#080808;transform:rotate(1.5deg)}
.contact-links{display:grid;gap:16px;transform:rotate(var(--r))}
.contact-links .btn{box-shadow:5px 5px 0 #080808;background:var(--paper);color:#080808;border-color:#080808}
.contact-links .btn-solid{background:var(--accent)}
.contact-links .btn:hover{background:#080808;color:var(--accent)}
.contact-links p{font-family:var(--marker);font-size:1.1rem}

/* rodapé */
.footer{background:#120d0d;padding:60px 0 20px;border-top:4px solid var(--accent);position:relative}
.foot-grid{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:32px}
.foot-brand{display:flex;gap:16px;align-items:center}
.brand-sticker.big{margin:0}.brand-sticker.big img{height:100px;width:auto;filter:drop-shadow(4px 4px 0 var(--deep))}
.foot-brand strong{font-family:var(--display);font-size:2.2rem;font-weight:400;letter-spacing:.05em}
.foot-brand p{font-size:.75rem;color:var(--metal)}
.foot-nav,.foot-contact{display:flex;flex-direction:column;gap:8px;font-size:.78rem;text-transform:uppercase;letter-spacing:.12em;font-weight:700}
.foot-nav a,.foot-contact a{padding:4px 0;min-height:32px}
.foot-nav a:hover,.foot-contact a:hover{color:var(--accent);padding-left:8px;transition:.15s}
.copy{margin-top:40px;padding-top:16px;border-top:2px dashed var(--line);text-align:center;font-family:var(--type);font-size:.72rem;color:var(--metal);width:min(1200px,100% - 32px);margin-inline:auto}

/* modal */
.modal{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;padding:16px}
.modal[hidden]{display:none}
.modal-box{background:var(--bg2);border:2px solid var(--ink);box-shadow:8px 8px 0 var(--accent);width:min(720px,100%);max-height:92vh;overflow:auto;padding:28px;position:relative;animation:rise .25s both}
.modal-x{position:absolute;top:12px;right:12px;z-index:4}
.modal-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding-top:34px}
.modal .art{aspect-ratio:1;border:2px solid var(--accent)}
.modal .art svg{width:70%;height:70%}
.meta{display:flex;gap:10px;align-items:center;font-size:.68rem;text-transform:uppercase;font-weight:700;color:var(--metal)}
.code{background:var(--accent);color:#080808;padding:2px 8px}
.modal h3{font-family:var(--display);font-weight:400;font-size:2rem;text-transform:uppercase;line-height:1;margin:10px 0}
.price{font-family:var(--display);font-size:2.4rem;color:var(--accent);line-height:1}
.desc{font-size:.8rem;color:#b5b5b5;margin:12px 0}
.specs{border-block:1px solid var(--line);padding:12px 0;margin-bottom:14px;font-size:.74rem;display:grid;gap:6px}
.specs li::before{content:"■ ";color:var(--accent)}
.modal label{display:block;font-size:.68rem;font-weight:700;text-transform:uppercase;color:var(--metal);margin-bottom:6px}
.modal select{width:100%;min-height:46px;padding:8px 10px;background:var(--bg);color:var(--ink);border:2px solid var(--ink);font:700 .78rem var(--mono);text-transform:uppercase;margin-bottom:16px}
.modal .btn-wa{background:var(--accent);color:#080808;border-color:var(--accent);box-shadow:5px 5px 0 var(--ink)}
.modal .btn-wa:hover{background:var(--ink);border-color:var(--ink);color:#080808}

/* ===== carrinho ===== */
.cart-btn{position:relative;width:46px;height:46px;border:2px solid var(--accent);display:grid;place-items:center;box-shadow:3px 3px 0 var(--accent);transition:transform .15s,background .15s,color .15s}
.cart-btn:hover{background:var(--accent);color:#080808;transform:translate(-1px,-1px)}
.cart-count{position:absolute;top:-10px;right:-10px;min-width:22px;height:22px;padding:0 5px;display:grid;place-items:center;background:var(--ink);color:#080808;font:700 .7rem var(--mono);border:2px solid #080808;transform:rotate(6deg) scale(.8);opacity:.5}
.cart-count.on{background:var(--accent);opacity:1;transform:rotate(6deg) scale(1)}
.bump{animation:bump .4s cubic-bezier(.3,1.7,.5,1)}
@keyframes bump{40%{transform:scale(1.3) rotate(-4deg)}}
.card-foot{flex-wrap:wrap}.card-btns{display:flex;gap:8px;flex-wrap:wrap}
.btn-ghost{background:transparent;border-color:var(--metal);color:var(--ink);box-shadow:none}
.btn-ghost:hover{background:var(--ink);color:#080808;border-color:var(--ink);box-shadow:none}
.btn-full{width:100%;min-height:52px;margin-bottom:12px}
.btn.added{background:var(--ink)!important;border-color:var(--ink)!important;color:#080808!important}
.btn:disabled{opacity:.4;pointer-events:none}
.overlay{position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.8);backdrop-filter:blur(2px);animation:fade .25s}
.overlay[hidden]{display:none}
@keyframes fade{from{opacity:0}}
.drawer{position:fixed;z-index:75;top:0;right:0;bottom:0;width:min(480px,100%);background:var(--concrete) center/cover,var(--bg);border-left:4px solid var(--accent);box-shadow:-8px 0 0 var(--deep);display:flex;flex-direction:column;transform:translateX(108%);visibility:hidden;transition:transform .35s cubic-bezier(.2,.8,.2,1),visibility 0s .35s;padding-bottom:env(safe-area-inset-bottom,0)}
.drawer.open{transform:none;visibility:visible;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.drawer-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;border-bottom:3px solid var(--accent);background:var(--bg2);padding-top:max(16px,env(safe-area-inset-top,0))}
.drawer-head h2{text-shadow:3px 3px 0 var(--deep);font-family:var(--display);font-weight:400;font-size:2rem;line-height:1;letter-spacing:.04em}
.drawer-head span{color:var(--accent)}
.drawer-body{flex:1;overflow-y:auto;padding:16px 18px;overscroll-behavior:contain}
.cart-empty{text-align:center;padding:36px 8px;border:2px dashed var(--metal);transform:rotate(-1deg)}
.cart-empty b{font-family:var(--display);font-weight:400;font-size:2.4rem;display:block;-webkit-text-stroke:2px var(--ink);color:transparent}
.cart-empty p{color:var(--metal);margin:10px 0 20px;font-size:.82rem}
.cart-list{display:grid;gap:14px}
.cart-item{display:grid;grid-template-columns:78px 1fr auto;gap:12px;padding:12px;background:var(--bg2);border:2px solid var(--paper);box-shadow:4px 4px 0 var(--deep);animation:rise .3s both;transition:opacity .25s,transform .25s}
.cart-item.removing{opacity:0;transform:translateX(60px) rotate(4deg)}
.thumb{background:radial-gradient(circle,#1d1d1d,#080808);border:1px dashed var(--metal);display:grid;place-items:center;aspect-ratio:1;padding:6px}
.thumb svg{width:100%;height:100%}
.ci-main h3{font-family:var(--display);font-weight:400;font-size:1.25rem;text-transform:uppercase;line-height:1}
.ci-size{font-size:.64rem;color:var(--accent);text-transform:uppercase;margin-top:3px}
.ci-unit{font-size:.7rem;color:var(--metal);margin:4px 0 8px}
.qty{display:inline-flex;border:2px solid var(--ink)}
.qty button{width:40px;height:40px;font:700 1.2rem var(--mono);transition:background .15s,color .15s}
.qty button:hover{background:var(--accent);color:#080808}
.qty output{min-width:40px;display:grid;place-items:center;font-weight:700;border-inline:2px solid var(--ink)}
.ci-side{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end}
.ci-side strong{font-family:var(--display);font-weight:400;font-size:1.4rem;color:var(--accent);white-space:nowrap}
.rm{width:40px;height:40px;border:2px solid var(--metal);color:var(--metal);font-weight:700}
.rm:hover{background:var(--accent);border-color:var(--accent);color:#080808}
.note-box{margin-top:22px;padding:14px;border:2px dashed var(--metal);background:var(--bg2)}
.note-box[hidden],.cart-empty[hidden],.confirm[hidden]{display:none}
.note-box label{display:block;font-size:.72rem;font-weight:700;letter-spacing:.06em;margin-bottom:8px;line-height:1.35}
.note-box em{color:var(--metal);font-weight:400}
.note-box textarea{width:100%;resize:vertical;min-height:100px;background:#0d0d0d;color:var(--ink);border:2px solid var(--ink);padding:10px;font:.85rem var(--type)}
.note-box textarea:focus{border-color:var(--accent);outline:0;box-shadow:3px 3px 0 var(--accent)}
.note-meta{display:flex;justify-content:space-between;gap:12px;margin-top:6px;font-size:.64rem;color:var(--metal)}
.note-meta span:last-child{color:var(--ink);font-weight:700;white-space:nowrap}
.drawer-foot{padding:14px 18px 18px;border-top:3px solid var(--ink);background:var(--bg2)}
.total-row{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;font-weight:700;letter-spacing:.12em;font-size:.8rem}
.total-row strong{border:2px solid #080808;font-family:var(--display);font-weight:400;font-size:2.4rem;line-height:1;background:var(--accent);color:#080808;padding:2px 12px;transform:rotate(-1.5deg)}
.fine{font-size:.66rem;color:var(--metal);margin:6px 0 12px}
.status{color:var(--ink);margin:10px 0 0}
.drawer-foot .btn-wa{background:var(--accent);border-color:#080808;color:#080808;box-shadow:5px 5px 0 var(--paper);font-size:.82rem;line-height:1.2}
.drawer-foot .btn-wa:hover{background:var(--ink);border-color:var(--ink)}
.btn.sending{animation:bump .4s}
.foot-actions{display:flex;gap:10px;margin-top:14px}.foot-actions .btn{flex:1;box-shadow:none}
.confirm{margin-top:12px;border:2px solid var(--accent);padding:12px;background:#0d0d0d}
.confirm p{font-weight:700;font-size:.78rem;margin-bottom:10px;color:var(--accent)}
.confirm div{display:flex;gap:10px}.confirm .btn{flex:1}
.toast{position:fixed;z-index:95;left:50%;pointer-events:none;opacity:0;visibility:hidden;top:calc(var(--hdr) + 18px + env(safe-area-inset-top,0));transform:translate(-50%,-220%);background:var(--ink);color:#080808;border:3px solid #080808;box-shadow:5px 5px 0 var(--accent);padding:12px 18px;font:700 .75rem var(--mono);letter-spacing:.08em;max-width:calc(100% - 32px);transition:transform .3s cubic-bezier(.3,1.5,.5,1)}
.toast.show{transform:translate(-50%,0) rotate(-1deg);opacity:1;visibility:visible}
@media(max-width:520px){.drawer{width:100%;border-left:0}.cart-item{grid-template-columns:64px 1fr auto;padding:10px}.card-btns{width:100%}.card-btns .btn{flex:1}.card-price{order:-1}}


/* ===== FOTOS DOS PRODUTOS (com ilustração de reserva) ===== */
.product-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:14px;z-index:1;transition:transform .25s}
.card:hover .product-photo{transform:scale(1.07) rotate(-2deg)}
.product-placeholder{position:absolute;inset:0;place-items:center}
.product-placeholder:not([hidden]){display:grid}
.product-placeholder svg{width:58%;height:58%;max-width:220px;max-height:220px}
.modal .product-placeholder svg{width:70%;height:70%}
#modalArtwork{position:relative}
.thumb{position:relative}.thumb .product-photo{padding:4px}.thumb .soon{display:none}
.thumb .product-placeholder svg{width:100%;height:100%}

/* ===== PIXO & GRAFFITI ===== */
/* lettering pixo: wordmark vertical, alongado, desenhado com spray */
.pixo-h1{position:relative;margin:6px 0 24px;max-width:440px;font-size:0;line-height:0}
.pixo-svg{animation:write 1.4s steps(18) .2s both;display:block;width:100%;height:auto;overflow:visible;filter:url(#spray)}
.pixo-svg .px-main{fill:var(--paper);stroke:var(--paper)}
.pixo-svg .px-shadow{fill:var(--deep);stroke:var(--deep)}
radial-gradient(circle at 8% 0,var(--accent) 0 5px,transparent 6px),linear-gradient(var(--accent),var(--accent)) 8% 0/6px 100% no-repeat,
linear-gradient(var(--accent),var(--accent)) 38% 0/5px 60% no-repeat,linear-gradient(var(--accent),var(--accent)) 71% 0/5px 85% no-repeat;opacity:.85;animation:drip 2s ease-out 1.6s both;transform-origin:top}
.wall-label{display:inline-block;font-family:var(--display);font-size:1.05rem;letter-spacing:.12em;background:var(--ink);color:#080808;padding:2px 10px;transform:rotate(-1.5deg);margin:6px 0 14px}
.wall-label span{font-family:var(--type);font-size:.7rem;letter-spacing:.1em;margin-left:8px}
.pixo-title{display:inline-block;font-style:normal;transform:scaleY(1.35);transform-origin:left top;margin-bottom:.45em;letter-spacing:.02em;position:relative}
.pixo-foot{display:block;width:260px;height:auto;color:var(--paper);margin-bottom:8px;filter:drop-shadow(3px 3px 0 var(--deep))}
/* tags e elementos de rua */
.d-tag{pointer-events:none;color:var(--accent);fill:none;filter:url(#rough);translate:0 calc(var(--sy,0) * var(--k,.04) * 1px);z-index:1}
.d-tag use{pointer-events:none}
.t1{width:96px;top:112px;left:46%;transform:rotate(-12deg);color:var(--paper)}
.t2{width:120px;top:24px;right:6%;transform:rotate(8deg);color:#080808;--k:-.05;z-index:2}
.t3{width:110px;top:120px;right:3%;color:var(--deep);fill:currentColor;opacity:.9}
.t4{width:48px;bottom:140px;left:46%;color:var(--accent);animation:float 7s ease-in-out infinite}
.t5{width:150px;left:-1%;top:30%;color:var(--accent);fill:currentColor;opacity:.55;z-index:0}
.t6{width:90px;top:22px;left:44%;color:var(--deep);transform:rotate(20deg)}
.peel{position:absolute;right:-3%;bottom:-2%;width:30%;height:34%;background:var(--accent);clip-path:polygon(6% 14%,22% 0,38% 12%,58% 3%,74% 16%,96% 8%,100% 40%,92% 62%,100% 86%,70% 100%,52% 88%,30% 100%,12% 84%,0 56%,8% 34%);opacity:.5;mix-blend-mode:screen;pointer-events:none}
.sig{position:absolute;font-family:'Rock Salt',var(--marker);color:var(--accent);font-size:clamp(1rem,2.6vw,1.6rem);pointer-events:none;text-shadow:2px 2px 0 #080808;white-space:nowrap}
.sg1{left:4%;bottom:-3%;transform:rotate(-9deg);z-index:6;color:var(--paper)}
.sg2{right:6%;top:-6px;transform:rotate(-6deg);color:#080808;text-shadow:none;font-size:clamp(1.2rem,3vw,2rem)}
.contact-grid{position:relative}
.js .write:not(.in){clip-path:inset(0 100% 0 0)}
.write.in{animation:write 1.1s steps(14) both}
@keyframes write{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 -10px 0 0)}}
.sticker{position:absolute;display:grid;place-items:center;text-align:center;width:clamp(86px,15vw,118px);aspect-ratio:1;border-radius:50%;background:var(--accent);color:#080808;border:5px solid var(--paper);font-family:'Rubik Spray Paint',var(--display);font-size:clamp(.8rem,2vw,1.05rem);line-height:1;box-shadow:4px 4px 0 rgba(0,0,0,.6);z-index:7;pointer-events:none}
.st1{left:-2%;top:46%;transform:rotate(-14deg);background:var(--deep);color:#fff}
.st2{right:3%;bottom:-8%;transform:rotate(12deg)}
.stamp-w{position:absolute;display:grid;place-items:center;text-align:center;width:112px;aspect-ratio:1;border:4px double currentColor;border-radius:50%;font-family:var(--display);font-size:1rem;line-height:1.05;letter-spacing:.08em;color:var(--accent);transform:rotate(-14deg);pointer-events:none;filter:url(#rough);opacity:.92}
.sw1{right:4%;top:2%}.sw2{left:42%;bottom:6%;color:#080808;z-index:2}
.js .slap:not(.in){opacity:0}
.slap.in{animation:slap .55s cubic-bezier(.2,1.7,.4,1) both}
@keyframes slap{from{opacity:0;scale:1.8;rotate:-12deg}to{opacity:1;scale:1;rotate:0deg}}
/* spray entrando */
@property --m{syntax:'<percentage>';inherits:false;initial-value:140%}
.spray{-webkit-mask-image:radial-gradient(circle,#000 calc(var(--m) - 30%),transparent var(--m));mask-image:radial-gradient(circle,#000 calc(var(--m) - 30%),transparent var(--m))}
.js .spray:not(.in){--m:0%}
.spray.in{animation:sprayIn 1.1s ease-out both}
@keyframes sprayIn{from{--m:0%}to{--m:140%}}
/* intervenções nos cards (fora da arte e dos textos) */
.crow{display:flex;align-items:center;justify-content:space-between;gap:8px}
.ctag{width:38px;height:30px;flex:none;color:var(--accent);fill:none;transform:rotate(var(--tr,-8deg));transition:transform .25s}
.card:nth-child(3n+1) .ctag{color:var(--deep)}
.card:hover .ctag{transform:rotate(14deg) scale(1.2)}
.card-foot::before{content:"";flex-basis:100%;height:0;border-top:2px dashed currentColor;opacity:.35;margin-bottom:-2px}
.lambe{position:absolute;left:-8px;bottom:62px;z-index:4;background:var(--paper);color:#080808;font:700 .58rem var(--mono);letter-spacing:.14em;padding:2px 8px;border:1px solid #080808;transform:rotate(-90deg);transform-origin:left bottom;display:none}
.drawer-head::after{content:"";position:absolute;left:0;right:0;bottom:-12px;height:10px;background:linear-gradient(135deg,var(--bg) 25%,transparent 25%) 0 0,linear-gradient(225deg,var(--bg) 25%,transparent 25%) 0 0;background-size:16px 16px;pointer-events:none}
.drawer-head{position:relative}
@media(max-width:900px){.t1{left:auto;right:6%;top:96px}.t4,.t6,.t5{display:none}.sw2{left:auto;right:6%;bottom:2%}.sg1{bottom:-6%}.st1{left:-3%}}
@media(max-width:520px){.t2,.t3,.peel{display:none}.sw1{width:84px;font-size:.8rem}.st2{right:0}.sg2{display:none}.pixo-foot{width:200px}}

/* revelação: recortes sendo colados */
.js .reveal{opacity:0;transform:scale(1.12) rotate(calc(var(--r,0deg) + 4deg)) translateY(30px);transition:opacity .5s,transform .6s cubic-bezier(.2,1.4,.4,1)}
.js .reveal.in{opacity:1;transform:rotate(var(--r,0deg))}

/* responsivo */
@media(max-width:900px){
 .hero-grid,.order-grid,.foot-grid,.modal-grid,.contact-grid{grid-template-columns:1fr}
 .hero-grid{padding:36px 0 56px;gap:34px}.collage{max-width:420px}
 .burger{display:flex}.brand-txt small{display:none}
 .nav{position:fixed;inset:var(--hdr) 0 auto;flex-direction:column;align-items:stretch;gap:0;background:#080808;border-bottom:4px solid var(--accent);transform:translateY(-130%);transition:transform .3s;padding:8px 16px 22px;font-size:1rem;max-height:calc(100vh - var(--hdr));overflow:auto}
 .nav.open{transform:none}
 .nav>a,.dd-t{padding:15px 4px;border-bottom:1px solid var(--line);display:block}
 .dd-m{display:block;position:static;box-shadow:none;border:0;background:transparent;color:var(--ink);padding:0 0 0 14px;transform:none}
 .dd-m a{border-bottom:1px dashed var(--line);padding:12px 4px;font-size:.85rem}
 .dd-m a:hover{background:transparent}
 .nav .nav-ig{margin-top:14px;text-align:center}
 .man-grid{display:flex;flex-direction:column}.m2{margin-top:0}.about{margin-top:6px}
 .order-box{transform:none}.s2{display:none}}
@media(max-width:520px){#themeLabel{display:none}.btn-sm{padding:8px 11px}.modal-box{padding:18px}.cta .btn{flex:1 1 100%}.grid{grid-template-columns:1fr}.card-btns{width:100%}.card-btns .btn{flex:1}.card-price{order:-1}.brand-txt strong{font-size:1.25rem}.brand-logo{height:46px}.marquee{font-size:.95rem}}

/* movimento reduzido */
@media(prefers-reduced-motion:reduce){
 .toast,.drawer{transition:none!important}
 *,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
 .js .reveal{opacity:1;transform:rotate(var(--r,0deg))}
 .js .wipe,.js .pc-photo.wipe{clip-path:none}
 .js .write:not(.in),.js .slap:not(.in){clip-path:none;opacity:1}
 .js .spray:not(.in){--m:140%}
}
