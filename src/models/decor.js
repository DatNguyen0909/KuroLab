// ========================================================
// MODEL: Background SVG Art & Living Scene Decor Config
// (Bespoke 3D-Shaded Thematic Illustrations + Multi-Layer Depth)
// ========================================================

function svgUri(svg) {
    return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")';
}

const SVG = {
    // 1. Jade Dragon: 3D glowing emerald dragon + celestial jade orb
    dragon: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 220' fill='none' stroke-linecap='round'><defs><linearGradient id='drg' x1='0' y1='1' x2='1' y2='0'><stop offset='0%' stop-color='#047857'/><stop offset='50%' stop-color='" + c + "'/><stop offset='100%' stop-color='#a7f3d0'/></linearGradient><radialGradient id='orb' cx='35%' cy='35%'><stop offset='0%' stop-color='#ecfdf5'/><stop offset='55%' stop-color='" + c + "'/><stop offset='100%' stop-color='#064e3b'/></radialGradient></defs><path d='M24 166 C 72 72, 134 198, 192 118 S 282 32, 336 96 S 386 112, 396 66' stroke='url(#drg)' stroke-width='11'/><path d='M24 166 C 72 72, 134 198, 192 118 S 282 32, 336 96 S 386 112, 396 66' stroke='#a7f3d0' stroke-width='20' stroke-dasharray='2 13' stroke-opacity='0.55'/><circle cx='396' cy='62' r='12' fill='url(#orb)'/><circle cx='348' cy='40' r='14' fill='url(#orb)' opacity='0.88'/><circle cx='343' cy='35' r='4' fill='#ffffff' opacity='0.75'/><path d='M398 52 l15 -17 M390 52 l5 -21' stroke='#a7f3d0' stroke-width='3.2'/><path d='M78 114 q12 -24 28 -8 M245 64 q14 -24 30 -6' stroke='#6ee7b7' stroke-width='3.2'/></svg>",

    // 2. Fire Phoenix: 3D luminous solar wings + bespoke blazing phoenix feather
    phoenixWings: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 220' fill='none' stroke-linecap='round'><defs><radialGradient id='phsun' cx='45%' cy='40%'><stop offset='0%' stop-color='#fef08a'/><stop offset='55%' stop-color='#fb923c'/><stop offset='100%' stop-color='#be185d' stop-opacity='0'/></radialGradient><linearGradient id='phw' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#fde047'/><stop offset='50%' stop-color='" + c + "'/><stop offset='100%' stop-color='#ea580c'/></linearGradient></defs><circle cx='200' cy='112' r='56' fill='url(#phsun)' opacity='0.55'/><path d='M200 135 C140 76, 62 48, 16 86 C64 106, 114 126, 176 148' fill='url(#phw)' fill-opacity='0.34' stroke='url(#phw)' stroke-width='5'/><path d='M200 135 C260 76, 338 48, 384 86 C336 106, 286 126, 224 148' fill='url(#phw)' fill-opacity='0.34' stroke='url(#phw)' stroke-width='5'/><path d='M200 148 C150 108, 82 100, 36 130' stroke='#fda4af' stroke-width='3.5' stroke-opacity='0.82'/><path d='M200 148 C250 108, 318 100, 364 130' stroke='#fda4af' stroke-width='3.5' stroke-opacity='0.82'/><path d='M200 116 L200 198 M186 156 L166 206 M214 156 L234 206' stroke='#fde047' stroke-width='3.2'/></svg>",

    phoenixFeather: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 220' fill='none'><defs><linearGradient id='pf' x1='0.2' y1='0' x2='0.8' y2='1'><stop offset='0%' stop-color='#fef08a'/><stop offset='45%' stop-color='#f472b6'/><stop offset='100%' stop-color='#ea580c'/></linearGradient></defs><path d='M124 22 C74 44, 46 94, 52 152 C78 136, 116 112, 134 62 C138 48, 134 32, 124 22 Z' fill='url(#pf)' fill-opacity='0.78' stroke='#fef08a' stroke-width='2.2'/><path d='M122 26 Q86 92 40 194' stroke='#fef9c3' stroke-width='3.2' stroke-linecap='round'/><path d='M92 78 L66 72 M78 108 L54 104 M104 64 L126 70 M90 96 L112 104' stroke='#fde047' stroke-width='2' stroke-linecap='round' stroke-opacity='0.7'/><circle cx='138' cy='38' r='5' fill='#fef08a' opacity='0.85'/><circle cx='44' cy='70' r='3.5' fill='#fb923c' opacity='0.8'/></svg>",

    // Soft volumetric cloud (used ONLY for sky/mountain/oriental themes, NEVER Christmas!)
    clouds: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 120' fill='none'><defs><linearGradient id='clg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#ffffff' stop-opacity='0.42'/><stop offset='100%' stop-color='" + c + "' stop-opacity='0.06'/></linearGradient></defs><path d='M24 92 q0 -30 30 -30 q6 -30 42 -25 q22 -24 52 0 q34 -4 34 30 q28 0 28 25 Z' fill='url(#clg)' stroke='" + c + "' stroke-width='2' stroke-opacity='0.45'/><path d='M202 98 q10 -18 28 -12 q10 -16 30 -7 q18 0 18 19 Z' fill='url(#clg)' stroke='" + c + "' stroke-width='1.6' stroke-opacity='0.35'/></svg>",

    // 3D Crescent Moon
    moon: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><defs><mask id='m'><rect width='120' height='120' fill='white'/><circle cx='78' cy='44' r='36' fill='black'/></mask><radialGradient id='g' cx='35%' cy='55%'><stop offset='0%' stop-color='#ffffff'/><stop offset='55%' stop-color='" + c + "'/><stop offset='100%' stop-color='#312e81'/></radialGradient></defs><circle cx='60' cy='60' r='44' fill='url(#g)' mask='url(#m)'/></svg>",

    // Black Cat: 3D shaded silhouette perched gracefully
    cat: (c, eye) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 140 160'><defs><linearGradient id='catg' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#2c2620'/><stop offset='100%' stop-color='" + c + "'/></linearGradient></defs><ellipse cx='65' cy='106' rx='32' ry='38' fill='url(#catg)' stroke='#f59e0b' stroke-opacity='0.35' stroke-width='1.5'/><circle cx='65' cy='52' r='22' fill='url(#catg)' stroke='#f59e0b' stroke-opacity='0.4' stroke-width='1.5'/><polygon points='46,42 48,16 61,34' fill='url(#catg)'/><polygon points='69,34 82,16 84,42' fill='url(#catg)'/><path d='M92 134 Q128 122 120 86 Q116 74 108 80 Q114 100 88 118 Z' fill='url(#catg)'/><ellipse cx='56' cy='51' rx='3.6' ry='5' fill='" + eye + "'/><ellipse cx='74' cy='51' rx='3.6' ry='5' fill='" + eye + "'/><circle cx='55' cy='49' r='1.2' fill='#fff'/><circle cx='73' cy='49' r='1.2' fill='#fff'/></svg>",

    // Space Astronaut: 3D Saturn + Cratered Crescent Moon & Star Constellation
    planet: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 150'><defs><radialGradient id='p' cx='34%' cy='32%'><stop offset='0%' stop-color='#e0f2fe'/><stop offset='45%' stop-color='" + c + "'/><stop offset='100%' stop-color='#0b1330'/></radialGradient><linearGradient id='ring' x1='0' y1='0' x2='1' y2='0'><stop offset='0%' stop-color='#7dd3fc' stop-opacity='0.25'/><stop offset='50%' stop-color='#e0f2fe' stop-opacity='0.95'/><stop offset='100%' stop-color='#38bdf8' stop-opacity='0.3'/></linearGradient></defs><ellipse cx='110' cy='76' rx='96' ry='20' fill='none' stroke='url(#ring)' stroke-width='5' transform='rotate(-14 110 76)'/><circle cx='110' cy='74' r='44' fill='url(#p)'/><path d='M22 95 A96 20 -14 0 0 198 57' fill='none' stroke='url(#ring)' stroke-width='5.5'/></svg>",

    craterMoon: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 160' fill='none'><defs><radialGradient id='cm' cx='32%' cy='30%'><stop offset='0%' stop-color='#f5f3ff'/><stop offset='55%' stop-color='#a78bfa'/><stop offset='100%' stop-color='#1e1b4b'/></radialGradient></defs><circle cx='78' cy='78' r='42' fill='url(#cm)'/><circle cx='64' cy='66' r='9' fill='#4c1d95' opacity='0.32'/><circle cx='92' cy='84' r='6.5' fill='#312e81' opacity='0.35'/><circle cx='74' cy='98' r='4.5' fill='#312e81' opacity='0.3'/><path d='M24 128 L66 118 L128 134 L158 92' stroke='#93c5fd' stroke-width='1.4' stroke-dasharray='4 4' stroke-opacity='0.6'/><circle cx='158' cy='92' r='4' fill='#e0f2fe'/><circle cx='128' cy='134' r='3' fill='#c4b5fd'/></svg>",

    // Wise Owl: Layered 3D Misty Ink Mountains + Hanging Ancient Scroll
    mountains: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 180' fill='none'><defs><linearGradient id='mt1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='" + c + "' stop-opacity='0.52'/><stop offset='100%' stop-color='" + c + "' stop-opacity='0.03'/></linearGradient><linearGradient id='mt2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fde68a' stop-opacity='0.35'/><stop offset='100%' stop-color='#78350f' stop-opacity='0.04'/></linearGradient></defs><path d='M0 165 L85 52 L162 128 L252 30 L344 134 L392 78 L420 120 L420 180 L0 180 Z' fill='url(#mt1)' stroke='" + c + "' stroke-width='1.8' stroke-opacity='0.55'/><path d='M36 170 L132 76 L212 146 L304 62 L405 170 Z' fill='url(#mt2)'/></svg>",

    ancientScroll: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 220' fill='none'><defs><linearGradient id='sc' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#fef3c7'/><stop offset='60%' stop-color='#d9a050'/><stop offset='100%' stop-color='#78350f'/></linearGradient></defs><line x1='90' y1='0' x2='90' y2='28' stroke='#f59e0b' stroke-width='2'/><rect x='34' y='26' width='112' height='12' rx='6' fill='#78350f' stroke='#fbbf24' stroke-width='1.6'/><rect x='46' y='38' width='88' height='136' rx='3' fill='url(#sc)' fill-opacity='0.72' stroke='#fde68a' stroke-width='1.8'/><rect x='34' y='174' width='112' height='12' rx='6' fill='#78350f' stroke='#fbbf24' stroke-width='1.6'/><line x1='66' y1='64' x2='114' y2='64' stroke='#451a03' stroke-width='3' stroke-linecap='round' stroke-opacity='0.55'/><line x1='66' y1='86' x2='106' y2='86' stroke='#451a03' stroke-width='3' stroke-linecap='round' stroke-opacity='0.5'/><line x1='66' y1='108' x2='112' y2='108' stroke='#451a03' stroke-width='3' stroke-linecap='round' stroke-opacity='0.45'/><rect x='96' y='132' width='22' height='22' rx='3' fill='#dc2626' fill-opacity='0.8' stroke='#fef08a' stroke-width='1.4'/></svg>",

    // Fox Chibi: 3D Vermilion Torii Gate + Japanese Kitsune Fox Mask
    torii: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 210' fill='none' stroke-linecap='round'><defs><linearGradient id='tg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fdba74'/><stop offset='45%' stop-color='" + c + "'/><stop offset='100%' stop-color='#9a3412'/></linearGradient><radialGradient id='foxglow' cx='50%' cy='45%'><stop offset='0%' stop-color='#fed7aa' stop-opacity='0.45'/><stop offset='100%' stop-color='#ea580c' stop-opacity='0'/></radialGradient></defs><circle cx='120' cy='96' r='74' fill='url(#foxglow)'/><path d='M22 44 Q120 66 218 44' stroke='url(#tg)' stroke-width='11'/><path d='M36 41 Q120 60 204 41' stroke='#fff7ed' stroke-width='2' stroke-opacity='0.6'/><line x1='42' y1='76' x2='198' y2='76' stroke='url(#tg)' stroke-width='7'/><line x1='66' y1='52' x2='60' y2='192' stroke='url(#tg)' stroke-width='9'/><line x1='174' y1='52' x2='180' y2='192' stroke='url(#tg)' stroke-width='9'/><line x1='120' y1='52' x2='120' y2='76' stroke='url(#tg)' stroke-width='6'/></svg>",

    kitsuneMask: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 180' fill='none'><defs><linearGradient id='km' x1='0.2' y1='0' x2='0.8' y2='1'><stop offset='0%' stop-color='#fff7ed'/><stop offset='65%' stop-color='#fed7aa'/><stop offset='100%' stop-color='#c2410c'/></linearGradient></defs><path d='M42 74 L52 24 L80 56 Q90 54 100 56 L128 24 L138 74 C146 108, 122 142, 90 154 C58 142, 34 108, 42 74 Z' fill='url(#km)' stroke='#fb923c' stroke-width='2.5' stroke-linejoin='round'/><polygon points='54,36 72,56 50,64' fill='#ea580c' opacity='0.8'/><polygon points='126,36 108,56 130,64' fill='#ea580c' opacity='0.8'/><path d='M60 92 Q72 82 82 94 Q70 98 60 92 Z' fill='#7c2d12'/><path d='M120 92 Q108 82 98 94 Q110 98 120 92 Z' fill='#7c2d12'/><path d='M84 68 L90 78 L96 68 L90 60 Z' fill='#ef4444'/><path d='M52 108 Q64 114 72 110 M128 108 Q116 114 108 110' stroke='#ef4444' stroke-width='3' stroke-linecap='round'/><polygon points='85,126 95,126 90,134' fill='#7c2d12'/></svg>",

    // Sakura Bunny: Volumetric Sakura Branch + Hanging Glass Wind Chime (Furin)
    sakuraBranch: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180' fill='none'><defs><radialGradient id='sk' cx='35%' cy='35%'><stop offset='0%' stop-color='#fff1f2'/><stop offset='60%' stop-color='" + c + "'/><stop offset='100%' stop-color='#be123c'/></radialGradient></defs><path d='M320 22 Q210 52 128 34 Q64 22 18 72 M190 42 Q146 88 88 106' stroke='#881337' stroke-width='5.5' stroke-linecap='round'/><circle cx='128' cy='34' r='14' fill='url(#sk)'/><circle cx='186' cy='44' r='16' fill='url(#sk)'/><circle cx='88' cy='106' r='13' fill='url(#sk)'/><circle cx='48' cy='52' r='15' fill='url(#sk)'/><circle cx='242' cy='34' r='14' fill='url(#sk)'/><circle cx='152' cy='76' r='10' fill='url(#sk)' opacity='0.88'/></svg>",

    sakuraFurin: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 240' fill='none'><defs><radialGradient id='fur' cx='34%' cy='30%'><stop offset='0%' stop-color='#fff1f2' stop-opacity='0.9'/><stop offset='55%' stop-color='#fda4af' stop-opacity='0.58'/><stop offset='100%' stop-color='#be123c' stop-opacity='0.35'/></radialGradient><linearGradient id='tanz' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#ffe4e6'/><stop offset='100%' stop-color='#fb7185'/></linearGradient></defs><line x1='80' y1='0' x2='80' y2='36' stroke='#fda4af' stroke-width='2'/><path d='M42 82 C42 46, 118 46, 118 82 C118 98, 108 110, 98 114 L62 114 C52 110, 42 98, 42 82 Z' fill='url(#fur)' stroke='#fecdd3' stroke-width='2.2'/><ellipse cx='66' cy='68' rx='9' ry='5' transform='rotate(-28 66 68)' fill='#ffffff' opacity='0.55'/><circle cx='88' cy='88' r='8' fill='#fb7185' opacity='0.7'/><line x1='80' y1='114' x2='80' y2='142' stroke='#fecdd3' stroke-width='1.8'/><rect x='64' y='142' width='32' height='74' rx='4' fill='url(#tanz)' fill-opacity='0.82' stroke='#fff1f2' stroke-width='1.5'/><circle cx='80' cy='168' r='5' fill='#fff1f2' opacity='0.75'/></svg>",

    // Ocean Shark: 3D shaded underwater sharks
    sharkSilhouette: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 110'><defs><linearGradient id='shk' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#ecfeff' stop-opacity='0.7'/><stop offset='50%' stop-color='" + c + "' stop-opacity='0.52'/><stop offset='100%' stop-color='#083344' stop-opacity='0.25'/></linearGradient></defs><path d='M198 58 C162 34, 126 35, 105 38 L92 10 C90 24, 88 35, 85 40 C60 44, 38 50, 22 56 L6 34 C10 48, 10 64, 6 78 L22 62 C45 68, 80 74, 115 72 L104 94 C118 82, 128 74, 135 71 C165 69, 186 64, 198 58 Z' fill='url(#shk)'/></svg>",

    // Gangster Pawn: 3D Metallic Chess Crown + Knight Piece
    chessCrown: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 260 220' fill='none'><defs><linearGradient id='cg' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#ffffff'/><stop offset='50%' stop-color='" + c + "'/><stop offset='100%' stop-color='#374151'/></linearGradient></defs><path d='M56 142 L44 74 L92 106 L130 52 L168 106 L216 74 L204 142 Z' fill='url(#cg)' fill-opacity='0.42' stroke='url(#cg)' stroke-width='3.5' stroke-linejoin='round'/><rect x='54' y='148' width='152' height='18' rx='7' fill='url(#cg)' fill-opacity='0.52' stroke='url(#cg)' stroke-width='2.5'/><circle cx='130' cy='46' r='8' fill='#facc15'/><circle cx='44' cy='68' r='6' fill='#ffffff'/><circle cx='216' cy='68' r='6' fill='#ffffff'/></svg>",

    chessKnight: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 200' fill='none'><defs><linearGradient id='ck' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#f9fafb'/><stop offset='55%' stop-color='#9ca3af'/><stop offset='100%' stop-color='#1f2937'/></linearGradient></defs><path d='M52 162 L116 162 L110 120 C114 96, 124 72, 108 48 L96 28 L86 42 C68 46, 52 60, 44 82 L60 92 L76 82 C70 98, 60 112, 56 132 Z' fill='url(#ck)' fill-opacity='0.55' stroke='#e5e7eb' stroke-width='2.5' stroke-linejoin='round'/><rect x='42' y='162' width='84' height='16' rx='6' fill='url(#ck)' fill-opacity='0.65' stroke='#e5e7eb' stroke-width='2'/></svg>",

    // Ice Penguin: Luminous 3D Aurora Curtain + Crystal Iceberg
    aurora: (c1, c2) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 190'><defs><linearGradient id='au' x1='0' y1='0' x2='1' y2='0'><stop offset='0%' stop-color='" + c1 + "' stop-opacity='0'/><stop offset='28%' stop-color='" + c1 + "' stop-opacity='0.65'/><stop offset='68%' stop-color='" + c2 + "' stop-opacity='0.65'/><stop offset='100%' stop-color='" + c2 + "' stop-opacity='0'/></linearGradient></defs><path d='M0 116 Q125 22 250 96 T500 66 L500 176 Q375 112 250 156 T0 166 Z' fill='url(#au)'/></svg>",

    iceCrystal: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 220' fill='none'><defs><linearGradient id='icg' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#f0f9ff'/><stop offset='50%' stop-color='" + c + "'/><stop offset='100%' stop-color='#0369a1'/></linearGradient></defs><polygon points='110,18 168,78 144,186 76,186 52,78' fill='url(#icg)' fill-opacity='0.34' stroke='url(#icg)' stroke-width='2.8'/><polygon points='110,18 168,78 110,104 52,78' fill='#e0f2fe' fill-opacity='0.38'/><line x1='110' y1='18' x2='110' y2='186' stroke='#bae6fd' stroke-width='1.8' stroke-opacity='0.65'/></svg>",

    // AI Robot: 3D Hologram Core Sphere + HUD Radar Hex
    cyberCore: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 260 220' fill='none'><defs><radialGradient id='ccg' cx='35%' cy='32%'><stop offset='0%' stop-color='#e0f2fe'/><stop offset='45%' stop-color='" + c + "'/><stop offset='100%' stop-color='#0c4a6e' stop-opacity='0.2'/></radialGradient></defs><ellipse cx='130' cy='110' rx='104' ry='32' transform='rotate(-22 130 110)' stroke='" + c + "' stroke-width='2.5' stroke-opacity='0.65'/><ellipse cx='130' cy='110' rx='86' ry='26' transform='rotate(24 130 110)' stroke='#a5f3fc' stroke-width='1.8' stroke-opacity='0.5'/><circle cx='130' cy='110' r='44' fill='url(#ccg)'/><circle cx='116' cy='96' r='12' fill='#ffffff' opacity='0.32'/></svg>",

    hudRadar: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 180' fill='none'><polygon points='90,18 152,54 152,126 90,162 28,126 28,54' stroke='" + c + "' stroke-width='2.2' stroke-opacity='0.6' fill='" + c + "' fill-opacity='0.08'/><polygon points='90,42 132,66 132,114 90,138 48,114 48,66' stroke='#bae6fd' stroke-width='1.6' stroke-dasharray='6 5' stroke-opacity='0.65'/><line x1='90' y1='18' x2='90' y2='162' stroke='" + c + "' stroke-width='1.2' stroke-opacity='0.35'/><line x1='28' y1='90' x2='152' y2='90' stroke='" + c + "' stroke-width='1.2' stroke-opacity='0.35'/><circle cx='90' cy='90' r='12' fill='" + c + "' fill-opacity='0.45' stroke='#e0f2fe' stroke-width='1.8'/></svg>",

    // Christmas (noel-snowman): 3D Glowing Christmas Tree + Hanging 3D Ornaments (NO clouds!)
    christmasTree: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 260 300' fill='none'><defs><radialGradient id='xhalo' cx='50%' cy='48%'><stop offset='0%' stop-color='#34d399' stop-opacity='0.32'/><stop offset='60%' stop-color='#facc15' stop-opacity='0.12'/><stop offset='100%' stop-color='#000000' stop-opacity='0'/></radialGradient><linearGradient id='xt1' x1='0.2' y1='0' x2='0.8' y2='1'><stop offset='0%' stop-color='#6ee7b7'/><stop offset='45%' stop-color='" + c + "'/><stop offset='100%' stop-color='#065f46'/></linearGradient><linearGradient id='xt2' x1='0.2' y1='0' x2='0.8' y2='1'><stop offset='0%' stop-color='#34d399'/><stop offset='50%' stop-color='#059669'/><stop offset='100%' stop-color='#064e3b'/></linearGradient><radialGradient id='xstar' cx='40%' cy='35%'><stop offset='0%' stop-color='#fef9c3'/><stop offset='55%' stop-color='#facc15'/><stop offset='100%' stop-color='#ca8a04'/></radialGradient><radialGradient id='bred' cx='32%' cy='30%'><stop offset='0%' stop-color='#fecaca'/><stop offset='45%' stop-color='#ef4444'/><stop offset='100%' stop-color='#7f1d1d'/></radialGradient><radialGradient id='bgold' cx='32%' cy='30%'><stop offset='0%' stop-color='#fef9c3'/><stop offset='50%' stop-color='#f59e0b'/><stop offset='100%' stop-color='#78350f'/></radialGradient><radialGradient id='bblue' cx='32%' cy='30%'><stop offset='0%' stop-color='#e0f2fe'/><stop offset='50%' stop-color='#38bdf8'/><stop offset='100%' stop-color='#0c4a6e'/></radialGradient></defs><circle cx='130' cy='150' r='118' fill='url(#xhalo)'/><rect x='114' y='234' width='32' height='42' rx='5' fill='#78350f' stroke='#b45309' stroke-width='2'/><polygon points='130,126 36,240 224,240' fill='url(#xt2)' stroke='#6ee7b7' stroke-width='2' stroke-linejoin='round'/><polygon points='130,82 54,180 206,180' fill='url(#xt1)' stroke='#a7f3d0' stroke-width='2' stroke-linejoin='round'/><polygon points='130,42 74,120 186,120' fill='url(#xt1)' stroke='#d1fae5' stroke-width='2' stroke-linejoin='round'/><path d='M86 112 Q130 130 174 108 M68 168 Q130 192 192 162 M50 226 Q130 250 210 220' stroke='#fde047' stroke-width='3' stroke-linecap='round' stroke-opacity='0.78'/><polygon points='130,12 137,28 154,29 141,40 145,56 130,47 115,56 119,40 106,29 123,28' fill='url(#xstar)' stroke='#fef9c3' stroke-width='1.5'/><circle cx='106' cy='104' r='7.5' fill='url(#bred)'/><circle cx='152' cy='110' r='6.5' fill='url(#bgold)'/><circle cx='92' cy='162' r='8' fill='url(#bblue)'/><circle cx='162' cy='156' r='8.5' fill='url(#bred)'/><circle cx='126' cy='172' r='7' fill='url(#bgold)'/><circle cx='82' cy='218' r='9' fill='url(#bgold)'/><circle cx='178' cy='214' r='9' fill='url(#bred)'/><circle cx='132' cy='224' r='8' fill='url(#bblue)'/></svg>",

    christmasOrnaments: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 260 190' fill='none'><defs><radialGradient id='or1' cx='32%' cy='28%'><stop offset='0%' stop-color='#fecdd3'/><stop offset='45%' stop-color='#e11d48'/><stop offset='100%' stop-color='#4c0519'/></radialGradient><radialGradient id='or2' cx='32%' cy='28%'><stop offset='0%' stop-color='#fef9c3'/><stop offset='48%' stop-color='#eab308'/><stop offset='100%' stop-color='#713f12'/></radialGradient><radialGradient id='or3' cx='32%' cy='28%'><stop offset='0%' stop-color='#d1fae5'/><stop offset='48%' stop-color='#10b981'/><stop offset='100%' stop-color='#064e3b'/></radialGradient></defs><line x1='58' y1='0' x2='58' y2='62' stroke='#fde68a' stroke-width='2' stroke-opacity='0.75'/><rect x='50' y='58' width='16' height='8' rx='2' fill='#facc15'/><circle cx='58' cy='96' r='32' fill='url(#or1)'/><ellipse cx='46' cy='83' rx='8' ry='5' transform='rotate(-28 46 83)' fill='#ffffff' opacity='0.48'/><line x1='138' y1='0' x2='138' y2='96' stroke='#fde68a' stroke-width='2' stroke-opacity='0.75'/><rect x='131' y='92' width='14' height='7' rx='2' fill='#facc15'/><circle cx='138' cy='124' r='26' fill='url(#or2)'/><ellipse cx='128' cy='113' rx='7' ry='4' transform='rotate(-28 128 113)' fill='#ffffff' opacity='0.52'/><line x1='208' y1='0' x2='208' y2='46' stroke='#fde68a' stroke-width='1.8' stroke-opacity='0.7'/><rect x='202' y='42' width='12' height='6' rx='2' fill='#facc15'/><circle cx='208' cy='70' r='22' fill='url(#or3)'/><ellipse cx='200' cy='61' rx='6' ry='3.5' transform='rotate(-28 200 61)' fill='#ffffff' opacity='0.48'/></svg>",

    // Code Cat: 3D Floating Glass IDE Window + Glowing Git Terminal Badge
    codeWindow: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 210' fill='none'><defs><linearGradient id='cwbg' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#1f2937' stop-opacity='0.72'/><stop offset='100%' stop-color='#090d16' stop-opacity='0.45'/></linearGradient></defs><rect x='8' y='8' width='304' height='194' rx='14' fill='url(#cwbg)' stroke='" + c + "' stroke-width='2.6'/><line x1='8' y1='38' x2='312' y2='38' stroke='" + c + "' stroke-width='1.8' stroke-opacity='0.65'/><circle cx='28' cy='23' r='5.5' fill='#ef4444'/><circle cx='46' cy='23' r='5.5' fill='#facc15'/><circle cx='64' cy='23' r='5.5' fill='#22c55e'/><rect x='28' y='58' width='76' height='9' rx='4.5' fill='#c084fc'/><rect x='112' y='58' width='96' height='9' rx='4.5' fill='#38bdf8'/><rect x='48' y='84' width='132' height='9' rx='4.5' fill='" + c + "'/><rect x='48' y='110' width='86' height='9' rx='4.5' fill='#facc15'/><rect x='142' y='110' width='106' height='9' rx='4.5' fill='#38bdf8'/><rect x='48' y='136' width='152' height='9' rx='4.5' fill='#f87171'/><rect x='28' y='162' width='42' height='9' rx='4.5' fill='#c084fc'/></svg>",

    gitTerminal: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 160' fill='none'><rect x='16' y='24' width='148' height='112' rx='14' fill='#0d1117' fill-opacity='0.65' stroke='" + c + "' stroke-width='2.2'/><path d='M42 66 L64 82 L42 98' stroke='" + c + "' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/><line x1='74' y1='98' x2='106' y2='98' stroke='#c084fc' stroke-width='5' stroke-linecap='round'/><circle cx='134' cy='58' r='6' fill='#38bdf8'/><circle cx='134' cy='102' r='6' fill='" + c + "'/><line x1='134' y1='64' x2='134' y2='96' stroke='#94a3b8' stroke-width='2.5'/></svg>",

    // Tet Lion: 3D Apricot Blossom Branch + Vietnamese Red-Gold Lucky Envelope (Bao Li Xi)
    tetBranch: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 340 220' fill='none'><defs><radialGradient id='tlant' cx='36%' cy='35%'><stop offset='0%' stop-color='#fca5a5'/><stop offset='45%' stop-color='#ef4444'/><stop offset='100%' stop-color='#7f1d1d'/></radialGradient><radialGradient id='tmai' cx='35%' cy='35%'><stop offset='0%' stop-color='#fef9c3'/><stop offset='60%' stop-color='" + c + "'/><stop offset='100%' stop-color='#ca8a04'/></radialGradient></defs><path d='M340 24 Q225 56 142 36 Q74 22 18 76 M206 46 Q156 96 96 116' stroke='#92400e' stroke-width='5.5' stroke-linecap='round'/><line x1='254' y1='42' x2='254' y2='82' stroke='#facc15' stroke-width='2.5'/><ellipse cx='254' cy='106' rx='24' ry='20' fill='url(#tlant)' stroke='#facc15' stroke-width='2.5'/><rect x='244' y='82' width='20' height='6' rx='2' fill='#facc15'/><rect x='244' y='124' width='20' height='6' rx='2' fill='#facc15'/><line x1='254' y1='130' x2='254' y2='156' stroke='#facc15' stroke-width='3'/><circle cx='142' cy='36' r='13' fill='url(#tmai)'/><circle cx='142' cy='36' r='4.5' fill='#dc2626'/><circle cx='196' cy='48' r='14' fill='url(#tmai)'/><circle cx='196' cy='48' r='5' fill='#dc2626'/><circle cx='96' cy='116' r='12' fill='url(#tmai)'/><circle cx='96' cy='116' r='4' fill='#dc2626'/><circle cx='54' cy='56' r='13' fill='url(#tmai)'/><circle cx='54' cy='56' r='4.5' fill='#dc2626'/></svg>",

    luckyEnvelope: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 220' fill='none'><defs><linearGradient id='lx' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#ef4444'/><stop offset='60%' stop-color='#dc2626'/><stop offset='100%' stop-color='#7f1d1d'/></linearGradient></defs><line x1='90' y1='0' x2='90' y2='30' stroke='#facc15' stroke-width='2.5'/><rect x='42' y='30' width='96' height='142' rx='10' fill='url(#lx)' stroke='#facc15' stroke-width='3'/><path d='M42 54 Q90 88 138 54' stroke='#facc15' stroke-width='2.6' fill='none'/><polygon points='90,82 116,108 90,134 64,108' fill='#facc15' fill-opacity='0.92' stroke='#fef9c3' stroke-width='1.5'/><rect x='84' y='102' width='12' height='12' fill='#dc2626'/><line x1='90' y1='172' x2='90' y2='208' stroke='#facc15' stroke-width='3.5' stroke-linecap='round'/><circle cx='90' cy='178' r='5' fill='#facc15'/></svg>",

    // Pixel Knight: 8-bit Floating Question Blocks & Warp Pipe + 8-bit Pixel Sword
    pixelBlocks: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180' shape-rendering='crispEdges'><rect x='36' y='34' width='40' height='40' fill='#c2410c' stroke='#7c2d12' stroke-width='4'/><rect x='40' y='38' width='32' height='6' fill='#fb923c' opacity='0.5'/><rect x='76' y='34' width='40' height='40' fill='" + c + "' stroke='#92400e' stroke-width='4'/><rect x='80' y='38' width='32' height='6' fill='#fef9c3' opacity='0.75'/><text x='96' y='63' font-family='Consolas,monospace' font-size='24' font-weight='900' fill='#78350f' text-anchor='middle'>?</text><rect x='116' y='34' width='40' height='40' fill='#c2410c' stroke='#7c2d12' stroke-width='4'/><rect x='210' y='96' width='56' height='74' fill='#16a34a' stroke='#14532d' stroke-width='4'/><rect x='218' y='100' width='10' height='66' fill='#86efac' opacity='0.45'/><rect x='202' y='78' width='72' height='20' fill='#22c55e' stroke='#14532d' stroke-width='4'/></svg>",

    pixelSword: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 160' shape-rendering='crispEdges'><rect x='108' y='20' width='20' height='20' fill='#e0f2fe'/><rect x='94' y='34' width='20' height='20' fill='#bae6fd'/><rect x='80' y='48' width='20' height='20' fill='#7dd3fc'/><rect x='66' y='62' width='20' height='20' fill='#38bdf8'/><rect x='52' y='76' width='20' height='20' fill='#38bdf8'/><rect x='38' y='72' width='16' height='16' fill='#facc15'/><rect x='64' y='98' width='16' height='16' fill='#facc15'/><rect x='50' y='88' width='18' height='18' fill='#eab308'/><rect x='36' y='102' width='18' height='18' fill='#92400e'/><rect x='24' y='114' width='18' height='18' fill='#facc15'/></svg>",

    // Cloud Whale: 3D Floating Sunset Sky Island with Waterfall
    skyIsland: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 210' fill='none'><defs><linearGradient id='skrock' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#b45309'/><stop offset='100%' stop-color='#451a03'/></linearGradient><radialGradient id='sktree' cx='35%' cy='30%'><stop offset='0%' stop-color='#fbcfe8'/><stop offset='55%' stop-color='" + c + "'/><stop offset='100%' stop-color='#9d174d'/></radialGradient></defs><polygon points='72,96 248,96 192,178 128,178' fill='url(#skrock)' fill-opacity='0.75' stroke='#fb923c' stroke-width='2'/><ellipse cx='160' cy='94' rx='96' ry='19' fill='#34d399' fill-opacity='0.58' stroke='#a7f3d0' stroke-width='2'/><rect x='131' y='72' width='8' height='22' fill='#78350f'/><circle cx='135' cy='54' r='28' fill='url(#sktree)'/><path d='M186 100 Q194 148 184 202' stroke='#bae6fd' stroke-width='6' stroke-linecap='round' stroke-opacity='0.72'/></svg>",

    // Halloween Pumpkin: 3D Blood Moon + Haunted Spire Silhouette
    hauntedHill: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 340 230' fill='none'><defs><radialGradient id='hmoon' cx='36%' cy='32%'><stop offset='0%' stop-color='#fef08a'/><stop offset='50%' stop-color='" + c + "'/><stop offset='100%' stop-color='#9a3412'/></radialGradient><linearGradient id='htower' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#581c87'/><stop offset='100%' stop-color='#1e1b4b'/></linearGradient></defs><circle cx='248' cy='68' r='48' fill='url(#hmoon)'/><path d='M22 204 Q102 146 192 178 T328 170 L328 216 L22 216 Z' fill='#2e1065' fill-opacity='0.72' stroke='#c084fc' stroke-width='2'/><polygon points='78,174 78,96 100,54 122,96 122,174' fill='url(#htower)' stroke='#c084fc' stroke-width='2'/><polygon points='66,102 100,46 134,102' fill='#4c1d95' stroke='#c084fc' stroke-width='1.8'/><rect x='94' y='112' width='12' height='18' rx='6' fill='#fde047'/></svg>",

    // Mid-Autumn Carp: 3D Glowing Star Lantern + Harvest Full Moon with Jade Rabbit & Clouds
    starLanternArt: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 260 250' fill='none'><defs><radialGradient id='slg' cx='42%' cy='38%'><stop offset='0%' stop-color='#fef08a'/><stop offset='50%' stop-color='#ef4444'/><stop offset='100%' stop-color='#991b1b'/></radialGradient></defs><circle cx='130' cy='106' r='64' stroke='" + c + "' stroke-width='3' stroke-opacity='0.7'/><polygon points='130,30 148,80 202,80 158,112 175,164 130,134 85,164 102,112 58,80 112,80' fill='url(#slg)' fill-opacity='0.72' stroke='" + c + "' stroke-width='3.5' stroke-linejoin='round'/><path d='M122 168 Q116 202 110 228 M138 168 Q144 202 150 228' stroke='#facc15' stroke-width='3.2' stroke-linecap='round'/></svg>",

    harvestMoon: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 190' fill='none'><defs><radialGradient id='hm' cx='38%' cy='34%'><stop offset='0%' stop-color='#fefce8'/><stop offset='58%' stop-color='#fde047'/><stop offset='100%' stop-color='#d97706'/></radialGradient><linearGradient id='hmc' x1='0' y1='0' x2='1' y2='0'><stop offset='0%' stop-color='#fef3c7' stop-opacity='0.15'/><stop offset='50%' stop-color='#fde68a' stop-opacity='0.65'/><stop offset='100%' stop-color='#f59e0b' stop-opacity='0.1'/></linearGradient></defs><circle cx='106' cy='86' r='58' fill='url(#hm)'/><circle cx='88' cy='70' r='10' fill='#b45309' opacity='0.16'/><circle cx='126' cy='62' r='7' fill='#b45309' opacity='0.14'/><ellipse cx='106' cy='112' rx='12' ry='15' fill='#78350f' opacity='0.42'/><circle cx='100' cy='94' r='8' fill='#78350f' opacity='0.42'/><ellipse cx='96' cy='80' rx='3' ry='10' transform='rotate(-12 96 80)' fill='#78350f' opacity='0.42'/><ellipse cx='105' cy='80' rx='3' ry='10' transform='rotate(10 105 80)' fill='#78350f' opacity='0.42'/><path d='M22 138 Q56 122 92 134 Q124 120 156 134 Q182 128 202 142 Z' fill='url(#hmc)'/></svg>",

    // Valentine Cupid: 3D Glossy Heart & Golden Cupid Arrow
    loveArch: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 220' fill='none'><defs><radialGradient id='lhg' cx='36%' cy='32%'><stop offset='0%' stop-color='#ffe4e6'/><stop offset='48%' stop-color='" + c + "'/><stop offset='100%' stop-color='#881337'/></radialGradient></defs><path d='M150 176 C88 126, 68 62, 112 62 C132 62, 144 74, 150 90 C156 74, 168 62, 188 62 C232 62, 212 126, 150 176 Z' fill='url(#lhg)' fill-opacity='0.72' stroke='#fda4af' stroke-width='3'/><ellipse cx='116' cy='86' rx='14' ry='8' transform='rotate(-26 116 86)' fill='#ffffff' opacity='0.36'/><path d='M42 142 L258 82' stroke='#fde047' stroke-width='3.5' stroke-linecap='round'/><polygon points='266,80 248,75 253,91' fill='#fde047'/></svg>",

    // Summer Corgi: 3D Tropical Sun & Lush Palm Silhouette
    palmBeach: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 220' fill='none'><defs><radialGradient id='ssun' cx='36%' cy='34%'><stop offset='0%' stop-color='#fef9c3'/><stop offset='50%' stop-color='#facc15'/><stop offset='100%' stop-color='#ea580c'/></radialGradient><linearGradient id='sleaf' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#4ade80'/><stop offset='100%' stop-color='#15803d'/></linearGradient></defs><circle cx='236' cy='64' r='40' fill='url(#ssun)'/><path d='M28 198 Q120 148 232 198 Z' fill='#fde68a' fill-opacity='0.48' stroke='" + c + "' stroke-width='2.5'/><path d='M108 176 Q94 116 120 66' stroke='#b45309' stroke-width='8' stroke-linecap='round'/><path d='M120 66 Q72 52 54 84 M120 66 Q98 30 138 38 M120 66 Q168 48 180 82 M120 66 Q152 84 158 108' stroke='url(#sleaf)' stroke-width='6.5' stroke-linecap='round'/></svg>",

    // Onsen Capybara: 3D Warm Hinoki Onsen Lantern + Bamboo Water Spout (Shishi-odoshi)
    onsenLantern: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 250' fill='none'><defs><radialGradient id='olglow' cx='50%' cy='48%'><stop offset='0%' stop-color='#fde68a' stop-opacity='0.55'/><stop offset='55%' stop-color='" + c + "' stop-opacity='0.22'/><stop offset='100%' stop-color='#000000' stop-opacity='0'/></radialGradient><linearGradient id='olbody' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#fffbeb'/><stop offset='55%' stop-color='#fed7aa'/><stop offset='100%' stop-color='#ea580c'/></linearGradient><radialGradient id='yuzu' cx='32%' cy='30%'><stop offset='0%' stop-color='#fef08a'/><stop offset='55%' stop-color='#f59e0b'/><stop offset='100%' stop-color='#b45309'/></radialGradient></defs><circle cx='146' cy='116' r='96' fill='url(#olglow)'/><line x1='146' y1='0' x2='146' y2='42' stroke='#d97706' stroke-width='3'/><rect x='114' y='40' width='64' height='10' rx='4' fill='#78350f' stroke='#fb923c' stroke-width='1.5'/><rect x='102' y='50' width='88' height='116' rx='30' fill='url(#olbody)' stroke='#fb923c' stroke-width='2.5'/><line x1='106' y1='86' x2='186' y2='86' stroke='#b45309' stroke-width='1.8' stroke-opacity='0.45'/><line x1='106' y1='130' x2='186' y2='130' stroke='#b45309' stroke-width='1.8' stroke-opacity='0.45'/><rect x='114' y='166' width='64' height='10' rx='4' fill='#78350f' stroke='#fb923c' stroke-width='1.5'/><circle cx='78' cy='182' r='22' fill='url(#yuzu)'/><ellipse cx='82' cy='158' rx='9' ry='4.5' transform='rotate(-22 82 158)' fill='#22c55e'/><path d='M196 196 Q188 172 200 152 M218 190 Q210 166 222 146' stroke='#fef3c7' stroke-width='3' stroke-linecap='round' stroke-opacity='0.65'/></svg>",

    onsenSpout: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 210 190' fill='none'><defs><linearGradient id='osb' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#86efac'/><stop offset='50%' stop-color='#22c55e'/><stop offset='100%' stop-color='#14532d'/></linearGradient></defs><rect x='42' y='28' width='16' height='132' rx='8' fill='url(#osb)'/><rect x='26' y='64' width='118' height='18' rx='9' transform='rotate(16 85 73)' fill='url(#osb)' stroke='#dcfce7' stroke-width='1.6'/><path d='M138 92 Q154 114 150 154' stroke='#7dd3fc' stroke-width='6' stroke-linecap='round' stroke-opacity='0.78'/><ellipse cx='148' cy='160' rx='36' ry='10' stroke='#bae6fd' stroke-width='2.4' fill='#38bdf8' fill-opacity='0.22'/><path d='M118 134 Q112 114 122 98 M172 132 Q166 112 176 96' stroke='#fef3c7' stroke-width='2.6' stroke-linecap='round' stroke-opacity='0.6'/></svg>",

    // Matcha Panda: 3D Bamboo Grove + Matcha Latte Bowl + Hanami Dango Mochi Skewer
    matchaScene: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 260' fill='none'><defs><radialGradient id='mglow' cx='50%' cy='50%'><stop offset='0%' stop-color='#bef264' stop-opacity='0.35'/><stop offset='65%' stop-color='" + c + "' stop-opacity='0.12'/><stop offset='100%' stop-color='#000000' stop-opacity='0'/></radialGradient><linearGradient id='mbam' x1='0' y1='0' x2='1' y2='0'><stop offset='0%' stop-color='#d9f99d'/><stop offset='45%' stop-color='" + c + "'/><stop offset='100%' stop-color='#365314'/></linearGradient><linearGradient id='mcup' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#ecfccb'/><stop offset='50%' stop-color='#84cc16'/><stop offset='100%' stop-color='#3f6212'/></linearGradient></defs><circle cx='168' cy='130' r='112' fill='url(#mglow)'/><rect x='228' y='10' width='14' height='235' rx='7' fill='url(#mbam)'/><rect x='262' y='26' width='12' height='215' rx='6' fill='url(#mbam)' opacity='0.85'/><line x1='228' y1='78' x2='242' y2='78' stroke='#ecfccb' stroke-width='2.5'/><line x1='228' y1='148' x2='242' y2='148' stroke='#ecfccb' stroke-width='2.5'/><line x1='262' y1='112' x2='274' y2='112' stroke='#ecfccb' stroke-width='2.2'/><ellipse cx='198' cy='76' rx='26' ry='8.5' transform='rotate(-26 198 76)' fill='url(#mbam)'/><ellipse cx='292' cy='102' rx='22' ry='7.5' transform='rotate(20 292 102)' fill='url(#mbam)'/><path d='M78 134 L182 134 L168 206 Q130 220 92 206 Z' fill='url(#mcup)' stroke='#d9f99d' stroke-width='2.5'/><ellipse cx='130' cy='134' rx='52' ry='13' fill='#ecfccb' stroke='#84cc16' stroke-width='2.5'/><ellipse cx='130' cy='134' rx='40' ry='8' fill='#65a30d' opacity='0.72'/><path d='M110 112 Q102 90 114 70 M136 108 Q128 84 142 64 M156 114 Q150 94 160 76' stroke='#ecfccb' stroke-width='3' stroke-linecap='round' stroke-opacity='0.7'/></svg>",

    matchaDango: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 200' fill='none'><defs><radialGradient id='dp1' cx='32%' cy='28%'><stop offset='0%' stop-color='#ffe4e6'/><stop offset='55%' stop-color='#fda4af'/><stop offset='100%' stop-color='#be123c'/></radialGradient><radialGradient id='dp2' cx='32%' cy='28%'><stop offset='0%' stop-color='#ffffff'/><stop offset='60%' stop-color='#fef3c7'/><stop offset='100%' stop-color='#a16207'/></radialGradient><radialGradient id='dp3' cx='32%' cy='28%'><stop offset='0%' stop-color='#ecfccb'/><stop offset='55%' stop-color='#84cc16'/><stop offset='100%' stop-color='#365314'/></radialGradient></defs><line x1='42' y1='174' x2='142' y2='24' stroke='#d97706' stroke-width='5' stroke-linecap='round'/><circle cx='122' cy='54' r='22' fill='url(#dp1)'/><ellipse cx='114' cy='46' rx='6' ry='3.5' transform='rotate(-26 114 46)' fill='#ffffff' opacity='0.55'/><circle cx='96' cy='93' r='22' fill='url(#dp2)'/><ellipse cx='88' cy='85' rx='6' ry='3.5' transform='rotate(-26 88 85)' fill='#ffffff' opacity='0.55'/><circle cx='70' cy='132' r='22' fill='url(#dp3)'/><ellipse cx='62' cy='124' rx='6' ry='3.5' transform='rotate(-26 62 124)' fill='#ffffff' opacity='0.55'/></svg>",

    // Saigon Coffee: 3D Vietnamese Phin Coffee Glass + Authentic Nón Lá & Phố Cổ Lantern
    saigonPhin: (c) => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 260' fill='none'><defs><radialGradient id='sglow' cx='50%' cy='50%'><stop offset='0%' stop-color='#fde68a' stop-opacity='0.42'/><stop offset='60%' stop-color='#fb7185' stop-opacity='0.14'/><stop offset='100%' stop-color='#000000' stop-opacity='0'/></radialGradient><linearGradient id='smetal' x1='0' y1='0' x2='1' y2='0'><stop offset='0%' stop-color='#fef3c7'/><stop offset='45%' stop-color='" + c + "'/><stop offset='100%' stop-color='#78350f'/></linearGradient><linearGradient id='scoffee' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#92400e'/><stop offset='68%' stop-color='#451a03'/><stop offset='74%' stop-color='#fef3c7'/><stop offset='100%' stop-color='#fde68a'/></linearGradient></defs><circle cx='140' cy='134' r='106' fill='url(#sglow)'/><path d='M92 118 L188 118 L174 218 Q140 232 106 218 Z' fill='url(#scoffee)' stroke='#fde68a' stroke-width='2.5'/><rect x='84' y='106' width='112' height='12' rx='6' fill='url(#smetal)'/><rect x='104' y='62' width='72' height='44' rx='6' fill='url(#smetal)' stroke='#fef3c7' stroke-width='2'/><rect x='98' y='54' width='84' height='9' rx='4.5' fill='url(#smetal)'/><circle cx='140' cy='48' r='5.5' fill='#fef3c7'/><path d='M120 40 Q112 22 124 8 M158 38 Q166 20 154 6' stroke='#fde68a' stroke-width='3' stroke-linecap='round' stroke-opacity='0.78'/></svg>",

    nonLaLantern: () => "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 200' fill='none'><defs><linearGradient id='nl' x1='0.3' y1='0' x2='0.8' y2='1'><stop offset='0%' stop-color='#fef9c3'/><stop offset='52%' stop-color='#f59e0b'/><stop offset='100%' stop-color='#92400e'/></linearGradient><radialGradient id='hlan' cx='40%' cy='35%'><stop offset='0%' stop-color='#fecdd3'/><stop offset='50%' stop-color='#fb7185'/><stop offset='100%' stop-color='#9f1239'/></radialGradient></defs><path d='M104 28 L24 106 Q104 126 184 106 Z' fill='url(#nl)' stroke='#fef3c7' stroke-width='2.4' stroke-linejoin='round'/><path d='M52 80 Q104 94 156 80 M72 60 Q104 70 136 60' stroke='#92400e' stroke-width='1.5' stroke-opacity='0.45'/><path d='M74 112 Q104 148 134 112' stroke='#fb7185' stroke-width='3.5' stroke-linecap='round'/><line x1='164' y1='112' x2='164' y2='132' stroke='#fde68a' stroke-width='2'/><ellipse cx='164' cy='152' rx='20' ry='18' fill='url(#hlan)' stroke='#fde68a' stroke-width='2'/><line x1='164' y1='170' x2='164' y2='190' stroke='#fde68a' stroke-width='2.5'/></svg>"
};

// All hero & secondary art positioned in UNOBSTRUCTED upper/mid zones (well above the chat input box!)
// Each art piece has a `depth` ('far' | 'mid' | 'near') for unmistakable multi-layer 3D parallax!
const DECOR = {
    'jade-dragon': {
        art: [
            { depth: 'far', svg: SVG.clouds('#6ee7b7'), css: 'left:18%;top:10%;width:280px;height:115px;--o:0.30;opacity:0.30;animation:agArtFloat 11s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.dragon('#34d399'), css: 'right:2%;top:8%;width:460px;height:245px;--o:0.62;opacity:0.62;filter:drop-shadow(0 0 18px rgba(16,185,129,0.55));animation:agDragonSoar 11s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'dot', color: '#6ee7b7', glow: '#10b981', count: 20, anim: 'rise', size: [3, 6], dur: [9, 18], o: 0.8 },
            { type: 'char', chars: ['🍃', '❖'], color: '#34d399', count: 8, anim: 'fall', size: [12, 18], dur: [13, 22], o: 0.55 }
        ]
    },
    'fire-phoenix': {
        art: [
            { depth: 'near', svg: SVG.phoenixFeather(), css: 'left:20%;top:9%;width:165px;height:200px;--o:0.62;opacity:0.62;filter:drop-shadow(0 0 22px rgba(251,146,60,0.45));animation:agArtFloat 8s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.phoenixWings('#f472b6'), css: 'right:3%;top:10%;width:420px;height:235px;--o:0.62;opacity:0.62;filter:drop-shadow(0 0 18px rgba(236,72,153,0.55));animation:agPhoenixSoar 6s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'flame', color: '#fb7185', glow: '#ec4899', count: 10, anim: 'rise', size: [8, 16], dur: [7, 14], o: 0.75 },
            { type: 'char', chars: ['🪶', '✦', '🔥'], color: '#fda4af', glow: '#f59e0b', count: 12, anim: 'rise', size: [11, 18], dur: [10, 18], o: 0.7 }
        ]
    },
    'space-astronaut': {
        art: [
            { depth: 'far', svg: SVG.craterMoon(), css: 'left:20%;top:9%;width:165px;height:148px;--o:0.58;opacity:0.58;filter:drop-shadow(0 0 18px rgba(168,85,247,0.45));animation:agArtFloat 11s ease-in-out infinite;' },
            { depth: 'near', svg: SVG.planet('#38bdf8'), css: 'right:5%;top:7%;width:265px;height:185px;--o:0.78;opacity:0.78;filter:drop-shadow(0 0 22px rgba(56,189,248,0.45));animation:agArtFloat 8s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'dot', color: '#ffffff', glow: '#9fd2ff', count: 40, anim: 'twinkle', size: [1.5, 3.5], dur: [2, 5], o: 1 },
            { type: 'shoot', count: 4, anim: 'shoot', size: [100, 160], dur: [5, 11] }
        ]
    },
    'wise-owl': {
        art: [
            { depth: 'near', svg: SVG.ancientScroll(), css: 'left:20%;top:0;width:160px;height:195px;--o:0.58;opacity:0.58;filter:drop-shadow(0 8px 20px rgba(245,158,11,0.35));animation:agArtFloat 9s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.mountains('#d9a050'), css: 'right:2%;top:20%;width:440px;height:185px;--o:0.52;opacity:0.52;' },
            { depth: 'far', svg: SVG.clouds('#fde68a'), css: 'right:8%;top:9%;width:240px;height:95px;--o:0.26;opacity:0.26;animation:agArtFloat 11s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['龍', '風', '月', '書', '道', '靈', '福', '雲', '心', '智'], color: '#e8b868', count: 14, anim: 'rise', size: [15, 28], dur: [16, 28], o: 0.34, font: "'KaiTi','STKaiti','SimSun',serif" },
            { type: 'dot', color: '#ffcf80', glow: '#d9a050', count: 12, anim: 'twinkle', size: [2, 4], dur: [3, 6], o: 0.65 }
        ]
    },
    'moon-witch': {
        art: [
            { depth: 'mid', svg: SVG.moon('#c4b5fd'), css: 'right:7%;top:7%;width:168px;height:168px;--o:0.84;opacity:0.84;filter:drop-shadow(0 0 32px rgba(196,181,253,0.8));animation:agArtGlow 6s ease-in-out infinite;' },
            { depth: 'near', svg: SVG.clouds('#a855f7'), css: 'right:3%;top:16%;width:250px;height:105px;--o:0.32;opacity:0.32;animation:agArtFloat 10s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['✦', '✧', '⭐'], color: '#e9d5ff', glow: '#a855f7', count: 22, anim: 'twinkle', size: [8, 15], dur: [2, 5], o: 0.9 },
            { type: 'char', chars: ['🦇'], count: 5, anim: 'drift', size: [14, 22], dur: [18, 28], o: 0.65, filter: 'drop-shadow(0 0 4px #a855f7)' }
        ]
    },
    'fox-chibi': {
        art: [
            { depth: 'near', svg: SVG.kitsuneMask(), css: 'left:20%;top:10%;width:155px;height:155px;--o:0.64;opacity:0.64;filter:drop-shadow(0 8px 22px rgba(251,146,60,0.42));animation:agArtFloat 8s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.torii('#ff8a3a'), css: 'right:4%;top:10%;width:255px;height:225px;--o:0.56;opacity:0.56;filter:drop-shadow(0 0 18px rgba(224,96,48,0.5));animation:agArtFloat 9s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'dot', color: '#ffb060', glow: '#ff7a30', count: 20, anim: 'rise', size: [2.5, 5.5], dur: [8, 16], o: 0.85 },
            { type: 'char', chars: ['🍁'], count: 9, anim: 'fall', size: [13, 21], dur: [12, 22], o: 0.6 },
            { type: 'flame', color: '#ff8a3a', glow: '#ff5a1a', count: 7, anim: 'bob', size: [12, 20], dur: [3, 6], o: 0.68 }
        ]
    },
    'sakura-bunny': {
        art: [
            { depth: 'mid', svg: SVG.sakuraFurin(), css: 'left:21%;top:0;width:138px;height:208px;--o:0.64;opacity:0.64;filter:drop-shadow(0 8px 20px rgba(251,113,133,0.42));animation:agArtFloat 7s ease-in-out infinite;' },
            { depth: 'near', svg: SVG.sakuraBranch('#fda4af'), css: 'right:0;top:5%;width:360px;height:195px;--o:0.62;opacity:0.62;filter:drop-shadow(0 0 14px rgba(251,113,133,0.45));animation:agArtFloat 8s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['🌸', '💮'], count: 15, anim: 'fall', size: [12, 20], dur: [10, 20], o: 0.72 },
            { type: 'dot', color: '#fda4af', glow: '#fb7185', count: 16, anim: 'twinkle', size: [2, 4], dur: [2, 5], o: 0.85 }
        ]
    },
    'ocean-shark': {
        art: [
            { depth: 'mid', svg: SVG.sharkSilhouette('#22d3ee'), css: 'left:0;top:18%;width:260px;height:120px;--o:0.52;opacity:0.52;filter:drop-shadow(0 0 14px rgba(34,211,238,0.4));animation:agDrift 28s linear infinite;' },
            { depth: 'far', svg: SVG.sharkSilhouette('#38bdf8'), css: 'left:0;top:40%;width:195px;height:92px;--o:0.36;opacity:0.36;animation:agDrift 36s linear -14s infinite;' }
        ],
        particles: [
            { type: 'bubble', color: '#a5f3fc', glow: '#22d3ee', count: 22, anim: 'rise', size: [6, 16], dur: [8, 16], o: 0.75 },
            { type: 'dot', color: '#67e8f9', glow: '#06b6d4', count: 14, anim: 'twinkle', size: [2, 4], dur: [2, 5], o: 0.85 }
        ]
    },
    'gangster-pawn': {
        art: [
            { depth: 'far', svg: SVG.chessKnight(), css: 'left:21%;top:10%;width:142px;height:178px;--o:0.50;opacity:0.50;filter:drop-shadow(0 8px 18px rgba(255,255,255,0.2));animation:agArtFloat 9s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.chessCrown('#e5e7eb'), css: 'right:5%;top:10%;width:260px;height:220px;--o:0.56;opacity:0.56;filter:drop-shadow(0 0 18px rgba(255,255,255,0.35));animation:agArtFloat 8s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['♔', '♕', '♘', '♗', '♖', '♙', '♚', '♛', '♞', '♟'], color: '#f3f4f6', glow: 'rgba(255,255,255,0.6)', count: 16, anim: 'rise', size: [14, 24], dur: [12, 22], o: 0.45 },
            { type: 'dot', color: '#ffffff', glow: '#d1d5db', count: 18, anim: 'twinkle', size: [2, 4], dur: [2, 5], o: 0.8 }
        ]
    },
    'ice-penguin': {
        art: [
            { depth: 'far', svg: SVG.aurora('#38bdf8', '#34d399'), css: 'left:0;top:2%;width:100vw;height:230px;animation:agAuroraWave 9s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.iceCrystal('#38bdf8'), css: 'right:5%;top:14%;width:210px;height:210px;--o:0.56;opacity:0.56;filter:drop-shadow(0 0 20px rgba(56,189,248,0.45));animation:agArtFloat 9s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['❄️', '❅', '❆'], color: '#e0f2fe', glow: '#60a5fa', count: 18, anim: 'fall', size: [11, 20], dur: [10, 20], o: 0.75 },
            { type: 'dot', color: '#ffffff', glow: '#93c5fd', count: 16, anim: 'twinkle', size: [2, 4], dur: [2, 5], o: 0.85 }
        ]
    },
    'ai-robot': {
        art: [
            { depth: 'far', svg: SVG.hudRadar('#38bdf8'), css: 'left:20%;top:11%;width:162px;height:162px;--o:0.52;opacity:0.52;filter:drop-shadow(0 0 18px rgba(56,189,248,0.35));animation:agArtFloat 10s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.cyberCore('#38bdf8'), css: 'right:5%;top:10%;width:260px;height:220px;--o:0.62;opacity:0.62;filter:drop-shadow(0 0 22px rgba(56,189,248,0.48));animation:agArtFloat 8s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'bokeh', color: 'rgba(56,189,248,0.22)', count: 6, anim: 'bokeh', size: [80, 160], dur: [12, 22], o: 1 },
            { type: 'dot', color: '#e0f2fe', glow: '#38bdf8', count: 14, anim: 'rise', size: [2, 4], dur: [10, 18], o: 0.7 }
        ]
    },
    'black-cat': {
        art: [
            { depth: 'far', svg: SVG.moon('#f5c060'), css: 'right:6%;top:7%;width:142px;height:142px;--o:0.72;opacity:0.72;filter:drop-shadow(0 0 28px rgba(245,190,90,0.65));animation:agArtGlow 6s ease-in-out infinite;' },
            { depth: 'near', svg: SVG.cat('#0b0a09', '#f5b030'), css: 'right:5%;top:28%;width:150px;height:175px;--o:0.86;opacity:0.86;filter:drop-shadow(0 8px 18px rgba(0,0,0,0.6));animation:agArtFloat 9s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['🐾'], count: 6, anim: 'rise', size: [12, 18], dur: [16, 26], o: 0.35, filter: 'sepia(1) saturate(3) brightness(1.1)' },
            { type: 'dot', color: '#ffd27a', glow: '#f5a623', count: 20, anim: 'bob', size: [3, 6], dur: [3, 6], o: 0.9 }
        ]
    },
    'noel-snowman': {
        art: [
            { depth: 'near', svg: SVG.christmasOrnaments(), css: 'left:20%;top:0;width:255px;height:185px;--o:0.72;opacity:0.72;filter:drop-shadow(0 8px 18px rgba(239,68,68,0.35));animation:agArtFloat 7s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.christmasTree('#10b981'), css: 'right:4%;top:9%;width:250px;height:290px;--o:0.72;opacity:0.72;filter:drop-shadow(0 0 24px rgba(16,185,129,0.48));animation:agArtGlow 6s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['❄️', '❅', '🎄', '🎁', '🔔'], color: '#ffffff', glow: '#f87171', count: 20, anim: 'fall', size: [12, 20], dur: [10, 20], o: 0.78 },
            { type: 'dot', color: '#fef08a', glow: '#ef4444', count: 18, anim: 'twinkle', size: [2.5, 5], dur: [2, 5], o: 0.9 }
        ]
    },
    'tet-lion': {
        art: [
            { depth: 'near', svg: SVG.luckyEnvelope(), css: 'left:21%;top:0;width:150px;height:185px;--o:0.68;opacity:0.68;filter:drop-shadow(0 10px 22px rgba(250,204,21,0.4));animation:agArtFloat 7s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.tetBranch('#facc15'), css: 'right:0;top:4%;width:350px;height:225px;--o:0.72;opacity:0.72;filter:drop-shadow(0 0 18px rgba(250,204,21,0.5));animation:agArtFloat 8s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['🧧', '🌼', '🏮', '🪙', '✨'], color: '#fef08a', glow: '#ef4444', count: 18, anim: 'fall', size: [13, 20], dur: [11, 21], o: 0.82 },
            { type: 'dot', color: '#facc15', glow: '#dc2626', count: 20, anim: 'twinkle', size: [2.5, 5.5], dur: [2, 5], o: 0.92 }
        ]
    },
    'code-cat': {
        art: [
            { depth: 'far', svg: SVG.gitTerminal('#22c55e'), css: 'left:20%;top:11%;width:168px;height:150px;--o:0.54;opacity:0.54;filter:drop-shadow(0 8px 20px rgba(34,197,94,0.32));animation:agArtFloat 9s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.codeWindow('#22c55e'), css: 'right:4%;top:10%;width:310px;height:205px;--o:0.56;opacity:0.56;filter:drop-shadow(0 12px 24px rgba(34,197,94,0.35));animation:agArtFloat 8s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['{ }', '</>', '01', ';', '=>', '()'], color: '#4ade80', glow: '#22c55e', font: 'monospace', count: 18, anim: 'rise', size: [11, 17], dur: [12, 22], o: 0.6 },
            { type: 'char', chars: ['🐛', '☕'], count: 5, anim: 'drift', size: [13, 17], dur: [24, 36], o: 0.55 },
            { type: 'dot', color: '#4ade80', glow: '#22c55e', count: 14, anim: 'twinkle', size: [2, 4], dur: [2, 5], o: 0.85 }
        ]
    },
    'pixel-knight': {
        art: [
            { depth: 'near', svg: SVG.pixelSword(), css: 'left:21%;top:11%;width:142px;height:142px;--o:0.60;opacity:0.60;filter:drop-shadow(0 8px 16px rgba(56,189,248,0.35));animation:agArtFloat 7s steps(6) infinite;' },
            { depth: 'mid', svg: SVG.pixelBlocks('#facc15'), css: 'right:4%;top:11%;width:310px;height:175px;--o:0.62;opacity:0.62;filter:drop-shadow(0 8px 16px rgba(0,0,0,0.45));animation:agArtFloat 7s steps(6) infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['🪙', '+1', '★', '⚔️', '❤️'], color: '#facc15', glow: '#eab308', font: 'monospace', count: 16, anim: 'rise', size: [11, 17], dur: [10, 20], o: 0.7 },
            { type: 'dot', color: '#fde047', glow: '#facc15', count: 16, anim: 'twinkle', size: [3, 5], dur: [2, 4], o: 0.9 }
        ]
    },
    'cloud-whale': {
        art: [
            { depth: 'far', svg: SVG.clouds('#fbcfe8'), css: 'left:19%;top:12%;width:280px;height:115px;--o:0.34;opacity:0.34;animation:agArtFloat 11s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.skyIsland('#f472b6'), css: 'right:4%;top:8%;width:320px;height:210px;--o:0.68;opacity:0.68;filter:drop-shadow(0 12px 24px rgba(244,114,182,0.4));animation:agArtFloat 9s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'bubble', color: '#fbcfe8', glow: '#f472b6', count: 18, anim: 'rise', size: [7, 16], dur: [9, 18], o: 0.72 },
            { type: 'char', chars: ['☁️', '✨', '🌈'], count: 9, anim: 'drift', size: [12, 18], dur: [22, 36], o: 0.65 },
            { type: 'dot', color: '#fef08a', glow: '#f472b6', count: 18, anim: 'twinkle', size: [2, 4.5], dur: [2, 5], o: 0.9 }
        ]
    },
    'halloween-pumpkin': {
        art: [
            { depth: 'far', svg: SVG.clouds('#a855f7'), css: 'left:19%;top:11%;width:270px;height:110px;--o:0.28;opacity:0.28;animation:agArtFloat 10s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.hauntedHill('#f97316'), css: 'right:3%;top:10%;width:340px;height:230px;--o:0.66;opacity:0.66;filter:drop-shadow(0 0 22px rgba(249,115,22,0.45));animation:agArtFloat 9s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['🎃', '👻', '🍬', '🍭'], color: '#fdba74', glow: '#f97316', count: 14, anim: 'fall', size: [12, 19], dur: [11, 21], o: 0.78 },
            { type: 'char', chars: ['🦇'], count: 6, anim: 'drift', size: [14, 21], dur: [18, 30], o: 0.7 },
            { type: 'flame', color: '#a855f7', glow: '#f97316', count: 10, anim: 'bob', size: [10, 18], dur: [3, 6], o: 0.7 }
        ]
    },
    'midautumn-carp': {
        art: [
            { depth: 'far', svg: SVG.harvestMoon(), css: 'left:19%;top:8%;width:210px;height:182px;--o:0.72;opacity:0.72;filter:drop-shadow(0 0 28px rgba(250,204,21,0.5));animation:agArtGlow 6s ease-in-out infinite;' },
            { depth: 'near', svg: SVG.starLanternArt('#facc15'), css: 'right:4%;top:7%;width:248px;height:238px;--o:0.72;opacity:0.72;filter:drop-shadow(0 0 20px rgba(250,204,21,0.55));animation:agArtFloat 7s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['🏮', '🥮', '⭐', '🌕'], color: '#fef08a', glow: '#f59e0b', count: 15, anim: 'rise', size: [12, 19], dur: [11, 21], o: 0.78 },
            { type: 'dot', color: '#fde047', glow: '#ef4444', count: 18, anim: 'twinkle', size: [2.5, 5], dur: [2, 5], o: 0.9 }
        ]
    },
    'valentine-cupid': {
        art: [
            { depth: 'far', svg: SVG.clouds('#fbcfe8'), css: 'left:19%;top:12%;width:265px;height:110px;--o:0.30;opacity:0.30;animation:agArtFloat 10s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.loveArch('#f43f5e'), css: 'right:4%;top:9%;width:295px;height:218px;--o:0.68;opacity:0.68;filter:drop-shadow(0 0 22px rgba(244,63,94,0.48));animation:agArtGlow 6s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['💘', '💕', '💌', '🌹'], color: '#fda4af', glow: '#f43f5e', count: 15, anim: 'rise', size: [12, 19], dur: [10, 20], o: 0.78 },
            { type: 'dot', color: '#fecdd3', glow: '#f43f5e', count: 18, anim: 'twinkle', size: [2.5, 5], dur: [2, 5], o: 0.9 }
        ]
    },
    'summer-corgi': {
        art: [
            { depth: 'far', svg: SVG.clouds('#bae6fd'), css: 'left:19%;top:11%;width:265px;height:105px;--o:0.32;opacity:0.32;animation:agArtFloat 10s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.palmBeach('#22d3ee'), css: 'right:3%;top:10%;width:320px;height:220px;--o:0.68;opacity:0.68;filter:drop-shadow(0 10px 22px rgba(6,182,212,0.4));animation:agArtFloat 8s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'bubble', color: '#a5f3fc', glow: '#06b6d4', count: 16, anim: 'rise', size: [6, 15], dur: [9, 17], o: 0.75 },
            { type: 'char', chars: ['🏖️', '🥥', '🐚', '🌺', '🦀'], count: 12, anim: 'fall', size: [12, 18], dur: [12, 22], o: 0.75 },
            { type: 'dot', color: '#fef08a', glow: '#06b6d4', count: 16, anim: 'twinkle', size: [2.5, 5], dur: [2, 5], o: 0.88 }
        ]
    },
    'onsen-capybara': {
        art: [
            { depth: 'far', svg: SVG.onsenSpout(), css: 'left:20%;top:10%;width:195px;height:175px;--o:0.62;opacity:0.62;filter:drop-shadow(0 8px 20px rgba(34,197,94,0.32));animation:agArtFloat 9s ease-in-out infinite;' },
            { depth: 'near', svg: SVG.onsenLantern('#fb923c'), css: 'right:4%;top:0;width:275px;height:245px;--o:0.74;opacity:0.74;filter:drop-shadow(0 10px 24px rgba(251,146,60,0.42));animation:agArtFloat 8s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'bokeh', color: '#fed7aa', glow: '#fb923c', count: 8, anim: 'bokeh', size: [34, 64], dur: [14, 24], o: 0.16 },
            { type: 'char', chars: ['🍊', '♨️', '🎋'], count: 10, anim: 'rise', size: [12, 18], dur: [12, 22], o: 0.65 },
            { type: 'dot', color: '#fde68a', glow: '#fb923c', count: 16, anim: 'rise', size: [2.5, 5], dur: [9, 17], o: 0.75 }
        ]
    },
    'matcha-panda': {
        art: [
            { depth: 'near', svg: SVG.matchaDango(), css: 'left:20%;top:10%;width:160px;height:178px;--o:0.68;opacity:0.68;filter:drop-shadow(0 10px 22px rgba(132,204,22,0.38));animation:agArtFloat 7s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.matchaScene('#84cc16'), css: 'right:3%;top:8%;width:315px;height:255px;--o:0.74;opacity:0.74;filter:drop-shadow(0 10px 24px rgba(132,204,22,0.42));animation:agArtFloat 8s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'char', chars: ['🍃', '🍵', '🎋'], count: 12, anim: 'fall', size: [12, 19], dur: [12, 22], o: 0.68 },
            { type: 'bubble', color: '#d9f99d', glow: '#84cc16', count: 14, anim: 'rise', size: [6, 13], dur: [10, 18], o: 0.65 },
            { type: 'dot', color: '#bef264', glow: '#65a30d', count: 16, anim: 'twinkle', size: [2.5, 4.5], dur: [2, 5], o: 0.82 }
        ]
    },
    'saigon-coffee': {
        art: [
            { depth: 'near', svg: SVG.nonLaLantern(), css: 'left:19%;top:9%;width:205px;height:186px;--o:0.70;opacity:0.70;filter:drop-shadow(0 10px 22px rgba(245,158,11,0.42));animation:agArtFloat 8s ease-in-out infinite;' },
            { depth: 'mid', svg: SVG.saigonPhin('#f59e0b'), css: 'right:4%;top:9%;width:275px;height:255px;--o:0.74;opacity:0.74;filter:drop-shadow(0 10px 24px rgba(251,113,133,0.38));animation:agArtFloat 8s ease-in-out infinite;' }
        ],
        particles: [
            { type: 'bokeh', color: '#fb7185', glow: '#f59e0b', count: 9, anim: 'bokeh', size: [30, 58], dur: [14, 24], o: 0.18 },
            { type: 'char', chars: ['☕', '☀️', '💨'], color: '#fde68a', glow: '#fb7185', count: 11, anim: 'rise', size: [12, 18], dur: [12, 22], o: 0.68 },
            { type: 'dot', color: '#fef08a', glow: '#fb7185', count: 18, anim: 'twinkle', size: [2, 4.5], dur: [2, 5], o: 0.85 }
        ]
    }
};

// ========================================================
// BESPOKE HANDCRAFTED BUBBLE FRAME ORNAMENTS (24 UNIQUE THEMES)
// Rich, cohesive multi-piece vector skins tailored to each theme!
// ========================================================
const BUBBLE_FRAME = {
    // 1. Jade Dragon: Emerald cloud-scrolls tilted organically on corners + glowing jade pearl
    'jade-dragon': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 84 30' fill='none'><defs><radialGradient id='jdp' cx='35%' cy='35%'><stop offset='0%' stop-color='#ecfdf5'/><stop offset='55%' stop-color='#34d399'/><stop offset='100%' stop-color='#065f46'/></radialGradient></defs><path d='M4 26 Q8 10 26 10 Q32 2 46 6 Q56 9 52 17 Q44 22 34 18 M16 24 Q26 28 42 24' stroke='#34d399' stroke-width='2' stroke-linecap='round'/><circle cx='66' cy='14' r='7.5' fill='url(#jdp)' stroke='#a7f3d0' stroke-width='1.2'/><circle cx='63' cy='11' r='2' fill='#ffffff' opacity='0.8'/></svg>", css: 'top:-19px;left:-2px;width:78px;height:28px;--r:-12deg;animation:agOrnBreathe 5s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 56 18' fill='none' stroke='#34d399' stroke-width='1.6' stroke-linecap='round'><path d='M52 2 Q46 14 28 14 Q20 16 10 14' opacity='0.82'/></svg>", css: 'bottom:-11px;right:4px;width:52px;height:16px;--r:-10deg;' }
        ],
        motes: [
            { css: 'top:-4px;left:46%;width:3.5px;height:3.5px;background:#a7f3d0;box-shadow:0 0 8px #10b981;animation:agMoteRise 3.6s ease-out infinite;' }
        ]
    },
    // 2. Fire Phoenix: Sculpted flame-wing crest angled across top-left + tilted ember feather bottom-left
    'fire-phoenix': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 84 34' fill='none'><defs><linearGradient id='bfp' x1='0' y1='1' x2='1' y2='0'><stop offset='0%' stop-color='#ec4899'/><stop offset='50%' stop-color='#fb923c'/><stop offset='100%' stop-color='#fef08a'/></linearGradient></defs><path d='M4 32 C10 14, 28 4, 62 2 C46 12, 38 20, 32 30 C22 26, 14 26, 4 32 Z' fill='url(#bfp)' fill-opacity='0.72' stroke='#fef08a' stroke-width='1.4'/><path d='M26 29 C36 16, 54 10, 78 10 C64 17, 54 24, 48 31 Z' fill='url(#bfp)' fill-opacity='0.48' stroke='#fb923c' stroke-width='1.2'/><path d='M10 28 Q30 12 56 6' stroke='#fef9c3' stroke-width='1.4' stroke-linecap='round'/></svg>", css: 'top:-22px;left:-4px;width:76px;height:31px;--r:-14deg;animation:agOrnBreathe 3.8s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 20' fill='none'><path d='M4 2 Q18 16 44 12 Q30 4 14 2 Z' fill='#fb923c' fill-opacity='0.68' stroke='#fef08a' stroke-width='1.2'/></svg>", css: 'bottom:-13px;left:10px;width:44px;height:18px;--r:14deg;animation:agOrnSway 4.2s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:36%;width:3px;height:3px;background:#fef08a;box-shadow:0 0 8px #fb923c;animation:agMoteRise 2.6s ease-out infinite;' }
        ]
    },
    // 3. Space Astronaut: Ringed planet tilted on top-left + angled shooting star bottom-left
    'space-astronaut': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 32' fill='none'><defs><radialGradient id='bsp' cx='35%' cy='32%'><stop offset='0%' stop-color='#e0f2fe'/><stop offset='55%' stop-color='#38bdf8'/><stop offset='100%' stop-color='#1e3a8a'/></radialGradient></defs><ellipse cx='24' cy='18' rx='19' ry='5' transform='rotate(-14 24 18)' stroke='#7dd3fc' stroke-width='1.6'/><circle cx='24' cy='18' r='9' fill='url(#bsp)'/><path d='M46 15 L64 7 L86 13' stroke='#7dd3fc' stroke-width='1.1' stroke-dasharray='2 2' stroke-opacity='0.75'/><circle cx='64' cy='7' r='2.5' fill='#ffffff'/><path d='M86 7 L87.5 11.5 L92 13 L87.5 14.5 L86 19 L84.5 14.5 L80 13 L84.5 11.5 Z' fill='#e0f2fe'/></svg>", css: 'top:-20px;left:-2px;width:88px;height:29px;--r:-10deg;animation:agOrnBreathe 5s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 14' fill='none'><line x1='4' y1='6' x2='52' y2='6' stroke='#7dd3fc' stroke-width='1.6' stroke-linecap='round' stroke-opacity='0.82'/><circle cx='54' cy='6' r='3' fill='#ffffff'/></svg>", css: 'bottom:-8px;left:16px;width:58px;height:12px;--r:-9deg;animation:agOrnBreathe 3.8s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'bottom:-4px;right:24%;width:2.5px;height:2.5px;background:#ffffff;box-shadow:0 0 7px #38bdf8;animation:agMoteTwinkle 2.5s ease-in-out infinite;' }
        ]
    },
    // 4. Wise Owl: Calligraphy feather quill angled diagonally + tilted vermilion ink seal
    'wise-owl': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 74 28' fill='none'><path d='M8 24 C18 9, 42 2, 68 4 C54 13, 40 20, 18 24 Z' fill='#fef3c7' fill-opacity='0.88' stroke='#b45309' stroke-width='1.4'/><path d='M4 26 Q28 15 64 6' stroke='#78350f' stroke-width='1.8' stroke-linecap='round'/></svg>", css: 'top:-18px;left:2px;width:66px;height:25px;--r:-16deg;animation:agOrnSway 5.5s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36' fill='none'><rect x='3' y='3' width='30' height='30' rx='3' fill='#b91c1c' stroke='#fca5a5' stroke-width='1.4'/><rect x='7' y='7' width='22' height='22' rx='1.5' stroke='#fef3c7' stroke-width='1.1'/><path d='M13 14 H23 M18 11 V25 M13 21 H23' stroke='#fef3c7' stroke-width='1.6' stroke-linecap='round'/></svg>", css: 'bottom:-15px;left:12px;width:24px;height:24px;--r:-8deg;' }
        ],
        motes: [
            { css: 'top:-4px;left:42%;width:2.5px;height:2.5px;background:#fde68a;box-shadow:0 0 6px #d97706;animation:agMoteTwinkle 4s ease-in-out infinite;' }
        ]
    },
    // 5. Moon Witch: Tilted star cluster on top-left + Crescent moon & star HANGING from bottom border
    'moon-witch': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 58 20' fill='none'><path d='M14 2 L16 8 L22 10 L16 12 L14 18 L12 12 L6 10 L12 8 Z' fill='#e9d5ff'/><circle cx='34' cy='11' r='2.5' fill='#fde047'/><path d='M48 5 L49.5 9 L53.5 10.5 L49.5 12 L48 16 L46.5 12 L42.5 10.5 L46.5 9 Z' fill='#c084fc'/></svg>", css: 'top:-11px;left:4px;width:54px;height:18px;--r:-12deg;animation:agOrnBreathe 3.6s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 52 44' fill='none'><line x1='22' y1='0' x2='22' y2='9' stroke='#fde047' stroke-width='1.4'/><path d='M20 8 A12 12 0 1 0 26 29 A9 9 0 1 1 20 8 Z' fill='#e9d5ff' stroke='#c084fc' stroke-width='1.2'/><line x1='22' y1='29' x2='22' y2='34' stroke='#fde047' stroke-width='1.2'/><polygon points='22,32 24,36 28,37 25,39.5 26,43 22,41 18,43 19,39.5 16,37 20,36' fill='#fde047'/></svg>", css: 'bottom:-35px;left:14px;width:44px;height:37px;transform-origin:42% 0%;animation:agOrnHang 3.6s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:52%;width:2.5px;height:2.5px;background:#f5d0fe;box-shadow:0 0 7px #a855f7;animation:agMoteRise 3.6s ease-out infinite;' }
        ]
    },
    // 6. Fox Chibi: Diagonal autumn maple leaves hugging top-left + Shrine Bell (Suzu) HANGING from bottom
    'fox-chibi': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 54 24' fill='none'><path d='M18 2 L20.5 9 L28 7 L23 13 L29 16 L21 17 L22.5 23 L18 19 L13.5 23 L15 17 L7 16 L13 13 L8 7 L15.5 9 Z' fill='#f97316' stroke='#fed7aa' stroke-width='1'/><path d='M40 7 L42 12 L47 11 L43.5 15 L48 17.5 L42 18 L40 22.5 L38 18 L33 17.5 L36.5 15 L34 11 L38 12 Z' fill='#ef4444' opacity='0.9'/></svg>", css: 'top:-14px;left:-2px;width:50px;height:22px;--r:-18deg;animation:agOrnBreathe 4.6s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 44' fill='none'><defs><radialGradient id='suz' cx='35%' cy='32%'><stop offset='0%' stop-color='#fef9c3'/><stop offset='55%' stop-color='#f59e0b'/><stop offset='100%' stop-color='#9a3412'/></radialGradient></defs><line x1='20' y1='0' x2='20' y2='9' stroke='#ef4444' stroke-width='2.4'/><circle cx='20' cy='18' r='9' fill='url(#suz)' stroke='#fef08a' stroke-width='1.2'/><line x1='13' y1='21' x2='27' y2='21' stroke='#7c2d12' stroke-width='1.8'/><path d='M20 27 L16 40 M20 27 L24 40' stroke='#ef4444' stroke-width='2' stroke-linecap='round'/></svg>", css: 'bottom:-35px;left:14px;width:34px;height:37px;transform-origin:50% 0%;animation:agOrnHang 3.8s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:38%;width:3px;height:3px;background:#ffedd5;box-shadow:0 0 8px #f97316;animation:agMoteRise 3s ease-out infinite;' }
        ]
    },
    // 7. Sakura Bunny: Diagonally draped sakura twig hugging top-left corner + Furin Wind Chime HANGING bottom
    'sakura-bunny': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 116 30' fill='none'><path d='M4 26 Q36 12 74 10 Q94 8 110 4' stroke='#9f1239' stroke-width='2.4' stroke-linecap='round'/><g transform='translate(28,15)' fill='#fda4af' stroke='#fff1f2' stroke-width='0.9'><ellipse cx='0' cy='-6' rx='3.6' ry='5.5'/><ellipse cx='5.5' cy='-1.8' rx='3.6' ry='5.5' transform='rotate(72 5.5 -1.8)'/><ellipse cx='3.5' cy='4.8' rx='3.6' ry='5.5' transform='rotate(144 3.5 4.8)'/><ellipse cx='-3.5' cy='4.8' rx='3.6' ry='5.5' transform='rotate(216 -3.5 4.8)'/><ellipse cx='-5.5' cy='-1.8' rx='3.6' ry='5.5' transform='rotate(288 -5.5 -1.8)'/><circle cx='0' cy='0' r='2.2' fill='#fef08a' stroke='none'/></g><g transform='translate(68,11) scale(0.82)' fill='#fecdd3' stroke='#fff1f2' stroke-width='0.9'><ellipse cx='0' cy='-6' rx='3.6' ry='5.5'/><ellipse cx='5.5' cy='-1.8' rx='3.6' ry='5.5' transform='rotate(72 5.5 -1.8)'/><ellipse cx='3.5' cy='4.8' rx='3.6' ry='5.5' transform='rotate(144 3.5 4.8)'/><ellipse cx='-3.5' cy='4.8' rx='3.6' ry='5.5' transform='rotate(216 -3.5 4.8)'/><ellipse cx='-5.5' cy='-1.8' rx='3.6' ry='5.5' transform='rotate(288 -5.5 -1.8)'/><circle cx='0' cy='0' r='2.2' fill='#fef08a' stroke='none'/></g><circle cx='96' cy='8' r='4' fill='#fb7185'/></svg>", css: 'top:-18px;left:-6px;width:110px;height:28px;--r:-14deg;animation:agOrnSway 5.5s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 46' fill='none'><line x1='16' y1='0' x2='16' y2='7' stroke='#fda4af' stroke-width='1.5'/><path d='M6 17 C6 8, 26 8, 26 17 C26 22, 22 25, 16 25 C10 25, 6 22, 6 17 Z' fill='#fda4af' fill-opacity='0.65' stroke='#fff1f2' stroke-width='1.2'/><line x1='16' y1='25' x2='16' y2='30' stroke='#fecdd3' stroke-width='1.2'/><rect x='11' y='30' width='10' height='14' rx='2' fill='#fb7185' stroke='#fff1f2' stroke-width='1'/></svg>", css: 'bottom:-37px;left:16px;width:27px;height:39px;transform-origin:50% 0%;animation:agOrnHang 3.6s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:56%;width:4px;height:2.5px;background:#fecdd3;box-shadow:0 0 5px #fb7185;animation:agMoteDrift 4.4s ease-in-out infinite;' }
        ]
    },
    // 8. Ocean Shark: Angled shark fin on top-left + smooth-faded full-width aqua wave along bottom border
    'ocean-shark': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 34 20' fill='none'><path d='M4 18 C8 6, 18 2, 24 2 C21 9, 23 13, 28 18 Z' fill='#38bdf8' stroke='#e0f2fe' stroke-width='1.3'/></svg>", css: 'top:-14px;left:12px;width:30px;height:18px;--r:-10deg;animation:agOrnBreathe 4s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 18' fill='none'><path d='M0 7 Q15 15 30 7 Q45 1 60 7 Q75 15 90 7 Q105 1 120 7 L120 0 L0 0 Z' fill='#22d3ee' fill-opacity='0.28'/><path d='M0 7 Q15 15 30 7 Q45 1 60 7 Q75 15 90 7 Q105 1 120 7' stroke='#67e8f9' stroke-width='1.8' stroke-linecap='round'/></svg>", css: 'bottom:-14px;left:10px;right:10px;height:16px;background-repeat:repeat-x;background-size:120px 16px;background-position:left top;-webkit-mask-image:linear-gradient(90deg,transparent,black 6%,black 94%,transparent);mask-image:linear-gradient(90deg,transparent,black 6%,black 94%,transparent);' }
        ],
        motes: [
            { css: 'top:-4px;left:28%;width:5px;height:5px;background:transparent;border:1.2px solid #a5f3fc;animation:agMoteRise 3.5s ease-out infinite;' },
            { css: 'top:-4px;left:58%;width:3.5px;height:3.5px;background:transparent;border:1.2px solid #67e8f9;animation:agMoteRise 4.3s ease-out 1.4s infinite;' }
        ]
    },
    // 9. Gangster Pawn: Jaunty tilted golden crown on top-left corner + Art Deco corner bottom-right
    'gangster-pawn': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 54 22' fill='none'><path d='M10 19 L7 5 L18 12 L27 2 L36 12 L47 5 L44 19 Z' fill='#facc15' stroke='#fef9c3' stroke-width='1.3' stroke-linejoin='round'/><line x1='4' y1='20' x2='50' y2='20' stroke='#e5e7eb' stroke-width='1.5'/></svg>", css: 'top:-16px;left:0px;width:48px;height:20px;--r:-18deg;animation:agOrnBreathe 4.8s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 42 14' fill='none' stroke='#e5e7eb' stroke-width='1.5'><path d='M4 10 H34 L40 4' opacity='0.78'/></svg>", css: 'bottom:-9px;right:6px;width:38px;height:12px;' }
        ],
        motes: [
            { css: 'bottom:-4px;left:24%;width:2.5px;height:2.5px;background:#facc15;box-shadow:0 0 6px #ffffff;animation:agMoteTwinkle 3.4s ease-in-out infinite;' }
        ]
    },
    // 10. Ice Penguin: Tilted snowflake on top-left + smooth-faded full-width ICICLES HANGING from bottom border
    'ice-penguin': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36' fill='none' stroke='#e0f2fe' stroke-width='1.6' stroke-linecap='round'><line x1='18' y1='4' x2='18' y2='32'/><line x1='6' y1='11' x2='30' y2='25'/><line x1='30' y1='11' x2='6' y2='25'/><circle cx='18' cy='18' r='3' fill='#38bdf8'/></svg>", css: 'top:-15px;left:2px;width:24px;height:24px;--r:-15deg;animation:agOrnBreathe 4.2s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 140 22' fill='none'><defs><linearGradient id='icl' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#f0f9ff'/><stop offset='55%' stop-color='#7dd3fc'/><stop offset='100%' stop-color='#0284c7' stop-opacity='0.55'/></linearGradient></defs><path d='M0 0 H140 L132 10 L125 2 L114 18 L106 2 L92 12 L84 2 L70 21 L60 2 L46 13 L38 2 L24 19 L14 2 L6 10 Z' fill='url(#icl)' fill-opacity='0.88' stroke='#e0f2fe' stroke-width='0.9'/></svg>", css: 'bottom:-19px;left:10px;right:10px;height:20px;background-repeat:repeat-x;background-size:140px 20px;background-position:left top;-webkit-mask-image:linear-gradient(90deg,transparent,black 6%,black 94%,transparent);mask-image:linear-gradient(90deg,transparent,black 6%,black 94%,transparent);' }
        ],
        motes: [
            { css: 'top:-4px;left:56%;width:3px;height:3px;background:#f0f9ff;box-shadow:0 0 7px #38bdf8;animation:agMoteDrift 4.2s ease-in-out infinite;' }
        ]
    },
    // 11. AI Robot: Sci-Fi HUD telemetry pill sitting cleanly on top border + hex node on bottom border
    'ai-robot': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 18' fill='none'><rect x='2' y='2' width='58' height='14' rx='7' fill='#0c4a6e' fill-opacity='0.9' stroke='#38bdf8' stroke-width='1.2'/><circle cx='11' cy='9' r='3' fill='#38bdf8'/><path d='M20 9 H26 L29 4 L33 14 L37 7 L40 9 H52' stroke='#bae6fd' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/><line x1='64' y1='9' x2='90' y2='9' stroke='#38bdf8' stroke-width='1.2' stroke-dasharray='4 3'/></svg>", css: 'top:-11px;left:12px;width:88px;height:16px;animation:agOrnBreathe 3.6s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 20' fill='none'><polygon points='14,2 24,6 24,14 14,18 4,14 4,6' fill='#0284c7' fill-opacity='0.45' stroke='#38bdf8' stroke-width='1.4'/><circle cx='14' cy='10' r='3' fill='#e0f2fe'/></svg>", css: 'bottom:-12px;left:14px;width:22px;height:16px;--r:12deg;' }
        ],
        motes: []
    },
    // 12. Black Cat: Playfully tilted cat ears on top-left corner + swaying curled cat tail HANGING bottom
    'black-cat': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 68 24' fill='none'><polygon points='8,23 14,2 28,22' fill='#1c1917' stroke='#f5c060' stroke-width='1.5' stroke-linejoin='round'/><polygon points='13,20 16,9 23,19' fill='#fb7185' opacity='0.6'/><polygon points='40,22 54,2 60,23' fill='#1c1917' stroke='#f5c060' stroke-width='1.5' stroke-linejoin='round'/><polygon points='45,19 52,9 55,20' fill='#fb7185' opacity='0.6'/></svg>", css: 'top:-16px;left:2px;width:58px;height:21px;--r:-12deg;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 58 32' fill='none'><path d='M16 0 C12 16, 20 26, 30 24 C36 22, 36 15, 31 15' stroke='#1c1917' stroke-width='7' stroke-linecap='round'/><path d='M16 0 C12 16, 20 26, 30 24 C36 22, 36 15, 31 15' stroke='#f5c060' stroke-width='1.4' stroke-linecap='round'/><ellipse cx='46' cy='14' rx='4.2' ry='3.2' fill='#fbbf24' opacity='0.82'/><circle cx='41' cy='9' r='1.7' fill='#fbbf24' opacity='0.82'/><circle cx='46' cy='7' r='1.8' fill='#fbbf24' opacity='0.82'/><circle cx='51' cy='9' r='1.7' fill='#fbbf24' opacity='0.82'/></svg>", css: 'bottom:-25px;left:12px;width:50px;height:27px;transform-origin:28% 0%;animation:agOrnHang 3.6s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:42%;width:2.5px;height:2.5px;background:#fde68a;box-shadow:0 0 7px #f59e0b;animation:agMoteTwinkle 3.2s ease-in-out infinite;' }
        ]
    },
    // 13. Noel Snowman: Outer-corner tilted holly sprig + flat snow drift with mini pine tree + unbroken fairy lights!
    'noel-snowman': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 42 26' fill='none'><ellipse cx='12' cy='13' rx='10' ry='4.5' transform='rotate(-22 12 13)' fill='#16a34a' stroke='#86efac' stroke-width='1'/><ellipse cx='30' cy='14' rx='10' ry='4.5' transform='rotate(20 30 14)' fill='#15803d' stroke='#86efac' stroke-width='1'/><circle cx='21' cy='11' r='3.6' fill='#ef4444' stroke='#fecaca' stroke-width='0.8'/><circle cx='17' cy='16' r='3.2' fill='#dc2626'/><circle cx='25' cy='16' r='3.2' fill='#ef4444'/></svg>", css: 'top:-9px;left:-14px;width:38px;height:24px;--r:-38deg;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 110 38' fill='none'><rect x='64' y='24' width='5' height='6' rx='1' fill='#78350f'/><polygon points='66.5,14 55,26 78,26' fill='#059669' stroke='#6ee7b7' stroke-width='0.9' stroke-linejoin='round'/><polygon points='66.5,7 58,18 75,18' fill='#10b981' stroke='#a7f3d0' stroke-width='0.9' stroke-linejoin='round'/><polygon points='66.5,2 68,5.5 71.5,5.8 68.8,8 69.5,11 66.5,9.2 63.5,11 64.2,8 61.5,5.8 65,5.5' fill='#facc15'/><circle cx='62' cy='22' r='1.6' fill='#ef4444'/><circle cx='70' cy='21' r='1.6' fill='#facc15'/><circle cx='66' cy='15' r='1.5' fill='#38bdf8'/><path d='M4 32 C16 21, 34 21, 46 27 C58 19, 84 20, 104 31 C88 35, 72 33, 56 35 C40 32, 20 36, 4 32 Z' fill='#f8fafc' stroke='#bae6fd' stroke-width='1.1'/></svg>", css: 'top:-29px;left:16px;width:104px;height:36px;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 22' fill='none'><path d='M0 2 Q20 13 40 2 Q60 13 80 2 Q100 13 120 2 Q140 13 160 2' stroke='#34d399' stroke-width='1.6' stroke-opacity='0.92'/><circle cx='20' cy='11.5' r='4.2' fill='#ef4444' stroke='#fecaca' stroke-width='1'/><circle cx='60' cy='11.5' r='4.2' fill='#facc15' stroke='#fef9c3' stroke-width='1'/><circle cx='100' cy='11.5' r='4.2' fill='#38bdf8' stroke='#e0f2fe' stroke-width='1'/><circle cx='140' cy='11.5' r='4.2' fill='#34d399' stroke='#d1fae5' stroke-width='1'/></svg>", css: 'bottom:-18px;left:10px;right:10px;height:20px;background-repeat:repeat-x;background-size:160px 20px;background-position:left top;-webkit-mask-image:linear-gradient(90deg,transparent,black 7%,black 93%,transparent);mask-image:linear-gradient(90deg,transparent,black 7%,black 93%,transparent);animation:agOrnBreathe 2.8s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:54%;width:3px;height:3px;background:#ffffff;box-shadow:0 0 6px #bae6fd;animation:agMoteDrift 4s ease-in-out infinite;' }
        ]
    },
    // 14. Tet Lion: Diagonally draped apricot blossom branch on top-left corner + Swaying Red-Gold Lantern bottom
    'tet-lion': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 88 24' fill='none'><path d='M4 21 Q34 8 82 12' stroke='#facc15' stroke-width='2' stroke-linecap='round'/><circle cx='26' cy='12' r='6' fill='#facc15' stroke='#fef9c3' stroke-width='1'/><circle cx='26' cy='12' r='2' fill='#dc2626'/><circle cx='52' cy='10' r='5' fill='#fde047' stroke='#fef9c3' stroke-width='1'/><circle cx='52' cy='10' r='1.7' fill='#dc2626'/><circle cx='72' cy='13' r='4.2' fill='#facc15'/></svg>", css: 'top:-15px;left:-4px;width:82px;height:22px;--r:-16deg;animation:agOrnSway 4.8s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 38 50' fill='none'><defs><radialGradient id='btl' cx='38%' cy='35%'><stop offset='0%' stop-color='#fca5a5'/><stop offset='50%' stop-color='#ef4444'/><stop offset='100%' stop-color='#991b1b'/></radialGradient></defs><line x1='19' y1='0' x2='19' y2='7' stroke='#facc15' stroke-width='1.8'/><rect x='13' y='6' width='12' height='4' rx='1' fill='#facc15'/><ellipse cx='19' cy='20' rx='12' ry='10' fill='url(#btl)' stroke='#facc15' stroke-width='1.6'/><rect x='13' y='29' width='12' height='4' rx='1' fill='#facc15'/><line x1='19' y1='33' x2='19' y2='48' stroke='#facc15' stroke-width='2.2' stroke-linecap='round'/></svg>", css: 'bottom:-39px;left:14px;width:30px;height:40px;transform-origin:50% 0%;animation:agOrnHang 3.6s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:42%;width:3px;height:3px;background:#fef08a;box-shadow:0 0 7px #facc15;animation:agMoteTwinkle 2.8s ease-in-out infinite;' }
        ]
    },
    // 15. Code Cat: Real IDE Titlebar Header (sits cleanly inside padding-top: 28px header bar!)
    'code-cat': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 150 20' fill='none'><circle cx='10' cy='10' r='3.5' fill='#ef4444'/><circle cx='22' cy='10' r='3.5' fill='#facc15'/><circle cx='34' cy='10' r='3.5' fill='#22c55e'/><rect x='46' y='3' width='68' height='14' rx='4' fill='#0d1117' fill-opacity='0.75' stroke='#38bdf8' stroke-width='0.9' stroke-opacity='0.5'/><text x='80' y='13' font-family='Consolas,monospace' font-size='8.5' fill='#93c5fd' text-anchor='middle'>prompt.ts</text></svg>", css: 'top:2px;left:10px;width:136px;height:18px;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 14' fill='none'><rect x='2' y='10' width='8' height='2.2' fill='#4ade80'/></svg>", css: 'top:4px;left:148px;width:10px;height:14px;animation:agOrnBlink 1.1s steps(2) infinite;' }
        ],
        motes: []
    },
    // 16. Pixel Knight: Authentic 8-bit RPG dialogue box (KEPT EXACTLY AS USER APPROVED!)
    'pixel-knight': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 24' shape-rendering='crispEdges'><rect x='4' y='4' width='6' height='4' fill='#ef4444'/><rect x='18' y='4' width='6' height='4' fill='#ef4444'/><rect x='2' y='8' width='24' height='6' fill='#ef4444'/><rect x='6' y='14' width='16' height='4' fill='#ef4444'/><rect x='10' y='18' width='8' height='4' fill='#ef4444'/><rect x='6' y='6' width='3' height='3' fill='#fecaca'/></svg>", css: 'top:-12px;left:10px;width:20px;height:17px;animation:agOrnBreathe 2.4s steps(2) infinite;' }
        ],
        motes: [
            { css: 'bottom:-4px;left:22%;width:3px;height:3px;border-radius:0!important;background:#facc15;animation:agMoteTwinkle 2s steps(2) infinite;' }
        ]
    },
    // 17. Cloud Whale: Tilted pastel rainbow arc hugging top-left corner + tilted cloud bank cradling bottom
    'cloud-whale': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 26' fill='none' stroke-linecap='round'><path d='M10 25 A26 20 0 0 1 62 25' stroke='#f472b6' stroke-width='3' stroke-opacity='0.82'/><path d='M15 25 A21 15 0 0 1 57 25' stroke='#fde047' stroke-width='3' stroke-opacity='0.82'/><path d='M20 25 A16 10 0 0 1 52 25' stroke='#7dd3fc' stroke-width='3' stroke-opacity='0.82'/></svg>", css: 'top:-18px;left:0px;width:64px;height:23px;--r:-15deg;animation:agOrnBreathe 5s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 94 24' fill='none'><path d='M6 4 Q6 14 20 14 Q26 22 40 19 Q52 24 64 16 Q78 18 84 8 Q88 8 88 4 Z' fill='#fbcfe8' fill-opacity='0.82' stroke='#fff1f2' stroke-width='1.1'/></svg>", css: 'bottom:-17px;left:8px;width:84px;height:21px;--r:6deg;animation:agOrnBreathe 5.4s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:48%;width:3px;height:3px;background:#fef08a;box-shadow:0 0 6px #f472b6;animation:agMoteTwinkle 3.2s ease-in-out infinite;' }
        ]
    },
    // 18. Halloween Pumpkin: Angled bat perched on top-left corner + Spider & mini pumpkin HANGING bottom
    'halloween-pumpkin': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 74 26' fill='none'><path d='M8 20 C14 8, 22 12, 28 16 C32 8, 36 8, 40 16 C46 12, 54 8, 60 20 C52 17, 46 18, 40 22 C36 19, 32 19, 28 22 C22 18, 16 17, 8 20 Z' fill='#1e1b4b' stroke='#c084fc' stroke-width='1.3'/><circle cx='32' cy='16' r='1.5' fill='#facc15'/><circle cx='36' cy='16' r='1.5' fill='#facc15'/></svg>", css: 'top:-17px;left:0px;width:66px;height:23px;--r:-14deg;animation:agOrnBreathe 3.8s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 62 38' fill='none'><rect x='15' y='4' width='4' height='5' rx='1' fill='#22c55e'/><ellipse cx='17' cy='17' rx='12' ry='9' fill='#f97316' stroke='#fed7aa' stroke-width='1.2'/><polygon points='11,14 15,14 13,11' fill='#fef08a'/><polygon points='19,14 23,14 21,11' fill='#fef08a'/><path d='M11 20 Q17 24 23 20' stroke='#fef08a' stroke-width='1.5' stroke-linecap='round'/><line x1='46' y1='0' x2='46' y2='24' stroke='#e9d5ff' stroke-width='1.1'/><circle cx='46' cy='28' r='4.5' fill='#1e1b4b' stroke='#c084fc' stroke-width='1.1'/><path d='M41 26 L36 24 M41 29 L36 31 M51 26 L56 24 M51 29 L56 31' stroke='#c084fc' stroke-width='1.1'/></svg>", css: 'bottom:-31px;left:14px;width:54px;height:33px;transform-origin:74% 0%;animation:agOrnHang 3.6s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:44%;width:3px;height:3px;background:#fdba74;box-shadow:0 0 7px #f97316;animation:agMoteRise 3.4s ease-out infinite;' }
        ]
    },
    // 19. Mid-Autumn Carp: Tilted golden cloud-scroll on top-left + Glowing Star Lantern HANGING bottom
    'midautumn-carp': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 76 24' fill='none' stroke='#fde047' stroke-width='1.6' stroke-linecap='round'><path d='M6 19 Q14 6 28 12 Q38 2 50 10 Q62 8 68 17'/><circle cx='20' cy='8' r='2.5' fill='#fef08a' stroke='none'/></svg>", css: 'top:-16px;left:0px;width:68px;height:21px;--r:-12deg;animation:agOrnBreathe 5s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 46 50' fill='none'><line x1='23' y1='0' x2='23' y2='7' stroke='#facc15' stroke-width='1.6'/><circle cx='23' cy='23' r='15' stroke='#facc15' stroke-width='1.6'/><polygon points='23,9 27,18 37,18 29,24 32,34 23,28 14,34 17,24 9,18 19,18' fill='#ef4444' stroke='#fde047' stroke-width='1.4' stroke-linejoin='round'/><line x1='23' y1='38' x2='23' y2='48' stroke='#facc15' stroke-width='2'/></svg>", css: 'bottom:-39px;left:12px;width:36px;height:40px;transform-origin:50% 0%;animation:agOrnHang 3.8s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:46%;width:3px;height:3px;background:#fef08a;box-shadow:0 0 7px #f59e0b;animation:agMoteTwinkle 2.8s ease-in-out infinite;' }
        ]
    },
    // 20. Valentine Cupid: Diagonally tilted heart & ribbon bow on top-left + Dangling heart charm HANGING bottom
    'valentine-cupid': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 74 26' fill='none'><path d='M12 18 C4 8, 16 2, 26 12 C36 2, 48 8, 40 18' stroke='#fda4af' stroke-width='2' stroke-linecap='round'/><path d='M26 23 C16 15, 14 7, 20 7 C23 7, 25 9, 26 11 C27 9, 29 7, 32 7 C38 7, 36 15, 26 23 Z' fill='#f43f5e' stroke='#fecdd3' stroke-width='1.4'/></svg>", css: 'top:-17px;left:-2px;width:62px;height:23px;--r:-16deg;animation:agOrnBreathe 4.2s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 54 32' fill='none'><line x1='18' y1='0' x2='18' y2='10' stroke='#fda4af' stroke-width='1.4'/><path d='M18 26 C11 20, 10 12, 14 12 C16 12, 17.5 13.5, 18 15 C18.5 13.5, 20 12, 22 12 C26 12, 25 20, 18 26 Z' fill='#fb7185' stroke='#ffe4e6' stroke-width='1.2'/><path d='M28 14 C34 6, 44 6, 50 10 C44 14, 38 17, 32 18 Z' fill='#ffe4e6' fill-opacity='0.82' stroke='#fda4af' stroke-width='1'/></svg>", css: 'bottom:-26px;left:14px;width:46px;height:28px;transform-origin:33% 0%;animation:agOrnHang 3.8s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:46%;width:3px;height:3px;background:#fecdd3;box-shadow:0 0 6px #f43f5e;animation:agMoteRise 3.6s ease-out infinite;' }
        ]
    },
    // 21. Summer Corgi: Angled hibiscus & palm frond on top-left + smooth-faded wave & starfish along bottom
    'summer-corgi': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 68 30' fill='none'><path d='M34 18 Q48 5 64 9 M34 18 Q52 13 62 22' stroke='#22c55e' stroke-width='3' stroke-linecap='round'/><g transform='translate(24,17)' fill='#fb7185' stroke='#ffe4e6' stroke-width='1'><circle cx='0' cy='-6' r='5.5'/><circle cx='6' cy='-2' r='5.5'/><circle cx='3.8' cy='5.5' r='5.5'/><circle cx='-3.8' cy='5.5' r='5.5'/><circle cx='-6' cy='-2' r='5.5'/><circle cx='0' cy='0' r='3.2' fill='#facc15' stroke='none'/></g></svg>", css: 'top:-19px;left:-4px;width:60px;height:27px;--r:-16deg;animation:agOrnSway 4.8s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 140 18' fill='none'><path d='M0 7 Q17.5 14 35 7 Q52.5 1 70 7 Q87.5 14 105 7 Q122.5 1 140 7' stroke='#22d3ee' stroke-width='2' stroke-linecap='round'/><polygon points='116,2 118,8 124,8 119,12 121,17 116,14 111,17 113,12 108,8 114,8' fill='#fb923c' stroke='#fef08a' stroke-width='0.9'/></svg>", css: 'bottom:-14px;left:10px;right:10px;height:16px;background-repeat:repeat-x;background-size:140px 16px;background-position:left top;-webkit-mask-image:linear-gradient(90deg,transparent,black 6%,black 94%,transparent);mask-image:linear-gradient(90deg,transparent,black 6%,black 94%,transparent);' }
        ],
        motes: [
            { css: 'top:-4px;left:44%;width:3px;height:3px;background:#fef08a;box-shadow:0 0 6px #22d3ee;animation:agMoteTwinkle 3.2s ease-in-out infinite;' }
        ]
    },
    // 22. Onsen Capybara: Warm steam rising off top rim + tilted Yuzu citrus nestled on bottom-left
    'onsen-capybara': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 84 28' fill='none' stroke='#fef3c7' stroke-width='2' stroke-linecap='round'><path d='M16 26 Q8 17 18 9 Q24 4 18 1' stroke-opacity='0.75'/><path d='M42 27 Q34 17 44 9 Q50 4 44 1' stroke-opacity='0.88'/><path d='M68 26 Q61 18 69 10' stroke-opacity='0.65'/></svg>", css: 'top:-24px;left:14px;width:74px;height:25px;animation:agOrnSteam 4s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 42 26' fill='none'><defs><radialGradient id='byz' cx='32%' cy='30%'><stop offset='0%' stop-color='#fef08a'/><stop offset='55%' stop-color='#f59e0b'/><stop offset='100%' stop-color='#b45309'/></radialGradient></defs><circle cx='18' cy='15' r='9.5' fill='url(#byz)' stroke='#fef3c7' stroke-width='1.1'/><ellipse cx='26' cy='7' rx='7.5' ry='3.2' transform='rotate(-22 26 7)' fill='#22c55e' stroke='#bbf7d0' stroke-width='0.9'/></svg>", css: 'bottom:-17px;left:10px;width:36px;height:23px;--r:10deg;animation:agOrnBreathe 4.6s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:52%;width:3px;height:3px;background:#fed7aa;box-shadow:0 0 6px #fb923c;animation:agMoteRise 3.8s ease-out infinite;' }
        ]
    },
    // 23. Matcha Panda: Diagonally draped bamboo leaf arch on top-left + angled 3-color Dango skewer bottom-left
    'matcha-panda': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 88 28' fill='none'><path d='M4 24 Q32 10 74 8' stroke='#84cc16' stroke-width='2.2' stroke-linecap='round'/><ellipse cx='26' cy='13' rx='11' ry='3.8' transform='rotate(-24 26 13)' fill='#a3e635' stroke='#ecfccb' stroke-width='0.9'/><ellipse cx='48' cy='8' rx='10' ry='3.5' transform='rotate(-12 48 8)' fill='#84cc16' stroke='#ecfccb' stroke-width='0.9'/><ellipse cx='66' cy='13' rx='9' ry='3.2' transform='rotate(22 66 13)' fill='#bef264'/><ellipse cx='38' cy='19' rx='8.5' ry='2.8' transform='rotate(20 38 19)' fill='#65a30d'/></svg>", css: 'top:-18px;left:-4px;width:82px;height:26px;--r:-16deg;animation:agOrnSway 5s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 58 20' fill='none'><line x1='4' y1='10' x2='54' y2='10' stroke='#d97706' stroke-width='2.4' stroke-linecap='round'/><circle cx='18' cy='10' r='6.5' fill='#fda4af' stroke='#fff1f2' stroke-width='1'/><circle cx='31' cy='10' r='6.5' fill='#fef9c3' stroke='#ffffff' stroke-width='1'/><circle cx='44' cy='10' r='6.5' fill='#84cc16' stroke='#ecfccb' stroke-width='1'/></svg>", css: 'bottom:-13px;left:10px;width:54px;height:18px;--r:-12deg;animation:agOrnBreathe 4.6s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'top:-4px;left:48%;width:3px;height:3px;background:#d9f99d;box-shadow:0 0 6px #84cc16;animation:agMoteDrift 4.2s ease-in-out infinite;' }
        ]
    },
    // 24. Saigon Coffee: Golden coffee steam rising off top rim + Hội An Silk Lantern HANGING bottom
    'saigon-coffee': {
        ornaments: [
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 68 28' fill='none' stroke='#fde68a' stroke-width='1.8' stroke-linecap='round'><path d='M16 26 Q9 17 18 9 Q22 4 18 1' stroke-opacity='0.78'/><path d='M36 27 Q29 18 38 9 Q42 4 38 1' stroke-opacity='0.88'/><circle cx='54' cy='15' r='5' stroke='#fb7185' stroke-width='1.4' fill='none'/><circle cx='54' cy='15' r='1.8' fill='#fde68a' stroke='none'/></svg>", css: 'top:-23px;left:14px;width:62px;height:25px;animation:agOrnSteam 3.8s ease-in-out infinite;' },
            { svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 46' fill='none'><defs><radialGradient id='bhl' cx='38%' cy='35%'><stop offset='0%' stop-color='#fecdd3'/><stop offset='52%' stop-color='#fb7185'/><stop offset='100%' stop-color='#9f1239'/></radialGradient></defs><line x1='18' y1='0' x2='18' y2='7' stroke='#fde68a' stroke-width='1.6'/><ellipse cx='18' cy='19' rx='11' ry='10' fill='url(#bhl)' stroke='#fde68a' stroke-width='1.5'/><line x1='18' y1='29' x2='18' y2='44' stroke='#fde68a' stroke-width='2' stroke-linecap='round'/></svg>", css: 'bottom:-38px;left:14px;width:28px;height:39px;transform-origin:50% 0%;animation:agOrnHang 3.8s ease-in-out infinite;' }
        ],
        motes: [
            { css: 'bottom:-4px;left:44%;width:3px;height:3px;background:#fde68a;box-shadow:0 0 6px #f59e0b;animation:agMoteRise 3.6s ease-out infinite;' }
        ]
    }
};
