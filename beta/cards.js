window.labArt = function labDrawing(i,k){
 const path=s=>`<path d="${s}"/>`,circle=(x,y,r,fill='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
 const ink='#194c50',aqua='#addad0',rot=(a,s)=>`<g transform="rotate(${a} 50 50)">${s}</g>`
 const repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
 const shapes=[
 ['M15 46L84 31L86 40L57 50L86 60L84 69L15 54L23 50Z M16 50H37','M21 43H79L72 76H28Z M33 43L31 19Q50 8 69 19L67 43 M39 43L38 24H62L61 43 M21 48H79','M34 67L77 15L68 39L50 50M66 67L23 15L32 39L50 50','M40 62V30Q40 7 59 13Q70 16 70 31V65Q70 89 50 89Q30 89 30 65V31Q30 23 35 22M40 62Q40 74 50 74Q60 74 60 62V29'],
 ['M39 39Q21 37 29 54C6 77 34 93 50 89C66 93 94 77 71 54Q79 37 61 39L55 32V10H45V32Z M40 79H60 M44 17H56','M46 11H54V35Q77 29 69 48Q57 56 73 63Q82 89 50 89Q18 89 27 63Q43 56 31 48Q23 29 46 35Z M39 68H61 M38 51L35 59M62 51L65 59','M16 19Q42 4 59 22Q69 33 83 22L68 85H53Z M26 84H77 M26 22L55 78 M66 78L78 30','M45 11H55L57 68L70 86H30L43 68Z M42 27H58M42 66H58M46 13L55 7'],
 ['M56 58L81 83L87 77L62 52Z M24 40Q24 25 39 25','M14 67L26 25H42L46 55M54 55L58 25H74L86 67 M43 39H57M26 29H42M58 29H74','M19 14H81V86H19Z M25 20H75V80H25Z M34 50L54 30 M46 66L66 46','M36 16L47 10L65 43L54 49Z M40 41Q9 71 43 79H73L78 87H21L26 79H43 M41 62H79M54 49L57 55M53 19Q85 32 64 62'],
 ['M50 31V50L65 58','M50 24V13M44 13H56M69 30L76 23M50 55L64 42','M25 12H75M25 88H75M30 12Q28 36 48 50Q28 64 30 88M70 12Q72 36 52 50Q72 64 70 88M35 32H65L50 45ZM32 83L50 69L68 83Z','M65 22L57 57L35 78L43 43ZM43 43L57 57'],
 ['M21 68L71 18L82 29L32 79L15 85ZM21 68L32 79M64 25L75 36M27 73L69 31','M39 56Q24 52 22 70Q22 79 13 85Q50 89 46 63L85 20Q87 12 79 16ZM46 49L53 56M39 56L46 63','M16 85L27 56L53 45L82 14L87 19L56 51L45 76ZM16 85L34 67M48 49L53 54','M32 39H68L72 83H28ZM35 39V29H65V39M42 29V12H58V29M32 52H68M30 70H70']
 ]
 let s=''
 if(i<5){
 s=path(shapes[i][k])
 if(i===0)s+=[circle(45,50,7,aqua),'',circle(28,73,11)+circle(72,73,11)+circle(50,50,2,ink),''][k]
 if(i===1)s+=[circle(50,62,10)+path('M48 20V79M52 20V79'),path('M48 11V78M52 11V78'),repeat(6,j=>path(`M${32+j*6} ${19+j*2}V${40+j*8}`)),repeat(4,j=>circle(50,34+j*8,1,ink))][k]
 if(i===2)s+=[circle(40,40,26),'', '',circle(42,42,5,aqua)][k]+(k===1?circle(30,66,16)+circle(70,66,16)+circle(30,66,10)+circle(70,66,10):'')
 if(i===3&&k!==2)s+=circle(50,k===1?55:50,k===1?31:37)+repeat(12,j=>rot(j*30,path('M50 14V18'))).replace(/^.*$/,x=>k===1?'':x)
 }else if(i===5){
 s=circle(50,50,31)+circle(50,50,7,aqua)+repeat(6,j=>rot(j*60,path('M50 20V43')))
 s+=[repeat(12,j=>rot(30*j,path('M45 19V12H55V19'))),circle(50,50,38)+circle(50,50,35),repeat(14,j=>rot(j*360/14,path('M45 19L50 11L55 19'))),`<circle cx="50" cy="50" r="36" stroke-width="9"/>`][k]
 }else if(i===6){
 s=path(['M24 24H76V76H24Z','M19 50L50 17L81 50L50 83L27 59','M17 74L50 16L83 74Z','M32 18H68L86 50L68 82H32L14 50Z'][k])
 }else if(i===7){
 s=rot(k*45,k===2?circle(50,50,36)+circle(57,50,18):circle(36,50,24)+circle(64,50,24))
 }else if(i===8){
 s=rot(90*k,circle(50,50,33)+circle(50,17,6,ink)+circle(k===0?17:83,50,6,'white'))
 }else if(i===9){
 s=repeat(9,j=>`<rect x="${17+j%3*22}" y="${17+Math.floor(j/3)*22}" width="22" height="22" fill="${[[1,4,5],[3,6,7],[0,1,2],[2,4,6]][k].includes(j)?ink:'white'}" stroke-width="1.5"/>`)
 }else if(i===10){
 s=[[0,1,2],[1,0,2],[1,2,0],[2,0,1]][k].map((v,j)=>`<g transform="translate(${j*29} 0)">`+[circle(21,50,10,aqua),path('M11 40H31V60H11Z'),path('M10 60L21 39L32 60Z')][v]+'</g>').join('')
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`
};
