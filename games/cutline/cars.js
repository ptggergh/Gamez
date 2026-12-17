// Game tuning profiles. Body dimensions in metres, nominal power in hp and mass in kg.
// shell: sedan, coupe, hatch, utility, exotic, pickup, van, wagon
const profiles = `
Subaru|WRX STI|16 s 4 305 1535 157 1.80 4.60 1.47 box 2 1763ef
Honda|Civic Si|20 c f 205 1310 137 1.80 4.50 1.39 hook 1 e52635
Mazda|MX-5 Miata|21 c r 181 1070 137 1.74 3.92 1.23 dot 0 bf202b
Toyota|GR86|23 c r 228 1280 140 1.78 4.26 1.31 hook 1 f9f9f6
Subaru|BRZ tS|24 c r 228 1290 140 1.78 4.26 1.31 hook 0 355591
Volkswagen|Golf GTI|22 h f 241 1425 155 1.79 4.29 1.46 slash 1 d7dedc
Ford|Fiesta ST|19 h f 197 1235 139 1.72 4.07 1.47 tall 1 f26b2f
Ford|Focus RS|18 h 4 350 1550 165 1.82 4.39 1.47 hook 1 32aef1
Hyundai|Elantra N|24 s f 276 1460 155 1.83 4.67 1.42 bar 1 93c8ed
Hyundai|Veloster N|22 h f 275 1420 155 1.80 4.27 1.40 box 1 8fd0ed
Toyota|GR Corolla|23 h 4 300 1475 143 1.85 4.41 1.45 slash 1 f2f3f0
Toyota|GR Yaris|21 h 4 257 1280 143 1.81 4.00 1.46 hook 1 f1f1ed
Honda|Civic Type R|21 h f 306 1415 169 1.88 4.56 1.43 hook 2 e7e8de
Honda|S2000 CR|09 c r 237 1275 150 1.75 4.13 1.27 twin 2 f6d733
Acura|Integra Type S|24 h f 320 1465 167 1.90 4.72 1.41 slash 1 fd7749
Volkswagen|Golf R|24 h 4 315 1550 155 1.79 4.29 1.46 slash 1 2148b7
Mini|John Cooper Works|21 h f 228 1325 153 1.73 3.87 1.41 vert 1 285145
Nissan|Silvia Spec-R|02 c r 247 1240 151 1.70 4.45 1.29 slim 2 c5c8ca
Nissan|350Z|07 c r 306 1500 155 1.82 4.32 1.32 tall 0 f98324
Nissan|370Z Nismo|19 c r 350 1570 155 1.87 4.33 1.32 hook 1 e2e4e3
Nissan|Z Performance|23 c r 400 1600 155 1.85 4.38 1.32 slim 1 fbd838
Nissan|Skyline GT-R R32|94 c 4 276 1430 156 1.76 4.55 1.34 twin 1 4b5159
Nissan|Skyline GT-R R33|97 c 4 276 1540 157 1.78 4.68 1.36 twin 2 4b305d
Nissan|Skyline GT-R R34|02 c 4 280 1560 165 1.79 4.60 1.36 twin 2 1558da
Toyota|Supra RZ|98 c r 320 1560 158 1.81 4.52 1.27 quad 2 fd5336
Toyota|GR Supra 3.0|23 c r 382 1540 155 1.85 4.38 1.29 slim 1 f9d433
Mazda|RX-7 Spirit R|02 c r 276 1280 158 1.76 4.28 1.23 twin 2 d92f28
Mazda|RX-8 R3|11 c r 232 1390 145 1.77 4.46 1.34 dot 1 5b676e
Mitsubishi|Lancer Evo IX|06 s 4 286 1485 155 1.77 4.49 1.45 box 2 e9ecf0
Mitsubishi|Lancer Evo X|15 s 4 303 1600 157 1.81 4.50 1.48 slash 2 d61828
Subaru|Impreza 22B|98 c 4 276 1270 155 1.77 4.37 1.39 box 2 204cbb
Subaru|WRX|23 s 4 271 1510 145 1.83 4.67 1.47 hook 1 f67231
Lexus|IS 500|22 s r 472 1765 165 1.84 4.71 1.44 bar 1 576374
Lexus|RC F|20 c r 472 1760 168 1.85 4.71 1.39 slash 1 224eed
Infiniti|Q50 Red Sport|21 s 4 400 1810 155 1.82 4.81 1.45 box 0 a32a35
BMW|M240i xDrive|23 c 4 382 1755 155 1.84 4.55 1.40 box 1 774f9a
BMW|M2 Competition|20 c r 405 1610 174 1.85 4.46 1.41 hook 1 8fa9bd
BMW|M3 E46|04 c r 333 1550 163 1.78 4.49 1.37 box 1 c9c139
BMW|M3 E92|12 c r 414 1655 174 1.80 4.62 1.42 box 1 f1efe6
BMW|M3 Competition|24 s 4 503 1780 180 1.90 4.79 1.44 slim 1 09835f
BMW|M4 CSL|23 c r 543 1645 191 1.92 4.79 1.39 slim 1 94989b
BMW|M5 CS|22 s 4 627 1865 190 1.90 4.98 1.47 hook 1 384944
BMW|M8 Competition|24 c 4 617 1950 190 1.91 4.87 1.36 slim 1 335eb4
Audi|RS 3|24 s 4 401 1650 180 1.85 4.54 1.41 slash 1 a7db33
Audi|RS 5|21 c 4 444 1800 174 1.86 4.72 1.37 slash 1 7e8794
Audi|RS 6 Avant|24 w 4 621 2090 190 1.95 5.00 1.46 slash 1 666877
Audi|RS 7|22 s 4 591 2140 190 1.95 5.01 1.42 bar 1 373944
Audi|TT RS|20 c 4 394 1450 174 1.83 4.19 1.34 box 2 bd303e
Mercedes-AMG|A 45 S|23 h 4 416 1570 168 1.85 4.44 1.41 slim 1 f5c62a
Mercedes-AMG|C 63 S|20 c r 503 1810 180 1.88 4.75 1.40 slash 1 f6f8f5
Mercedes-AMG|E 63 S|21 s 4 603 2020 186 1.91 4.99 1.46 slash 1 62707e
Mercedes-AMG|GT R|19 c r 577 1650 198 2.01 4.55 1.28 slim 2 76ba26
Alfa Romeo|Giulia Quadrifoglio|22 s r 505 1700 191 1.87 4.64 1.43 slash 1 ab1c28
Cadillac|CT5-V Blackwing|23 s r 668 1870 200 1.88 4.92 1.43 tall 1 217fca
Ford|Mustang GT|19 c r 460 1680 163 1.91 4.79 1.38 tri 1 e23925
Ford|Mustang Dark Horse|24 c r 500 1790 166 1.92 4.82 1.41 tri 2 485374
Ford|Shelby GT500|20 c r 760 1915 180 1.93 4.81 1.38 tri 2 244baa
Chevrolet|Camaro SS|20 c r 455 1700 165 1.90 4.78 1.35 quad 1 f1c523
Chevrolet|Camaro ZL1|22 c r 650 1770 198 1.91 4.78 1.35 quad 2 282d34
Dodge|Charger SRT Hellcat|21 s r 717 2080 196 1.99 5.10 1.46 ring 1 7d53ad
Dodge|Challenger Demon|18 c r 840 1940 168 1.99 5.03 1.46 ring 1 ee5619
Dodge|Viper ACR|16 c r 645 1530 177 1.94 4.46 1.25 slash 2 de252f
Jeep|Grand Cherokee Trackhawk|20 u 4 707 2430 180 1.95 4.82 1.72 box 1 343b47
Lamborghini|Urus Performante|23 u 4 657 2150 190 2.02 5.14 1.62 y 1 f3bc31
Porsche|Cayenne Turbo GT|24 u 4 650 2220 189 2.00 4.94 1.64 bar 1 9ba7b7
BMW|X5 M Competition|23 u 4 617 2400 177 2.02 4.94 1.75 hook 1 34749e
Tesla|Model 3 Performance|24 s 4 510 1850 163 1.85 4.72 1.43 hook 1 bf1b27
Tesla|Model S Plaid|23 s 4 1020 2160 200 1.99 5.02 1.44 box 1 ebebec
Porsche|Taycan Turbo S|22 s 4 750 2300 161 1.97 4.96 1.38 bar 1 a1ceed
Porsche|718 Cayman GT4|22 c r 414 1450 188 1.80 4.46 1.27 slim 2 ffce28
Porsche|911 Carrera S|23 c r 443 1530 191 1.85 4.52 1.30 bar 0 b4bcc0
Porsche|911 Turbo S|23 c 4 640 1650 205 1.90 4.54 1.30 bar 1 546574
Porsche|911 GT3 RS|24 c r 518 1450 184 1.90 4.57 1.32 bar 2 faf9ef
Porsche|918 Spyder|15 e 4 887 1675 214 1.94 4.64 1.17 slim 1 bcc4bd
Nissan|GT-R Nismo|24 c 4 600 1750 196 1.90 4.69 1.37 twin 2 e5e4e1
Honda|NSX Type R|02 e r 290 1270 174 1.81 4.43 1.16 ring 2 faf8f2
Acura|NSX Type S|22 e 4 600 1770 191 1.94 4.54 1.21 bar 1 e54434
Lexus|LFA|12 e r 552 1615 202 1.90 4.51 1.22 dot 1 e4e9ed
Chevrolet|Corvette Z06 C7|19 c r 650 1610 196 1.97 4.52 1.23 quad 1 f2cd27
Chevrolet|Corvette Z06 C8|23 e r 670 1620 195 2.02 4.69 1.23 quad 2 ee5738
Audi|R8 V10 Performance|22 e 4 602 1660 205 1.94 4.43 1.24 slash 1 5ba5e5
Ford|GT|17 e r 647 1520 216 2.00 4.76 1.11 dot 1 1658a8
Aston Martin|Vantage|21 c r 503 1640 195 1.94 4.47 1.27 ring 1 26997d
Lotus|Emira|23 c r 400 1450 180 1.90 4.41 1.22 slim 1 c4dd32
Ferrari|458 Italia|14 e r 562 1485 202 1.94 4.53 1.21 dot 0 d41d23
Ferrari|488 Pista|19 e r 710 1440 211 1.98 4.61 1.21 dot 1 e52525
Ferrari|F8 Tributo|21 e r 710 1435 211 1.98 4.61 1.21 twin 1 f6c725
Ferrari|SF90 Stradale|22 e 4 986 1680 211 1.97 4.71 1.19 quad 1 e22323
Ferrari|LaFerrari|15 e r 949 1585 217 1.99 4.70 1.12 dot 1 ba1225
Lamborghini|Huracán STO|22 e r 631 1450 193 1.95 4.55 1.22 y 2 21a6cc
Lamborghini|Aventador SVJ|20 e 4 759 1640 217 2.10 4.94 1.14 y 2 77cf2b
Lamborghini|Revuelto|24 e 4 1001 1840 217 2.03 4.95 1.16 y 1 ff6e1d
McLaren|600LT|19 e r 592 1356 204 1.93 4.60 1.19 slim 2 f76c1c
McLaren|720S|21 e r 710 1420 212 1.93 4.54 1.20 slim 1 fb8d2d
McLaren|P1|15 e r 903 1490 217 1.95 4.59 1.19 ring 2 eda322
Bugatti|Chiron Super Sport|22 e 4 1578 1995 273 2.04 4.86 1.21 bar 1 348fe9
Koenigsegg|Jesko Absolut|23 e r 1600 1420 282 2.03 4.85 1.21 slim 1 b1c0c4
Pagani|Huayra BC|17 e r 789 1320 230 2.04 4.61 1.17 tri 2 98a1ab
Rimac|Nevera|23 e 4 1914 2150 258 1.99 4.75 1.21 slash 1 3264aa
Koenigsegg|Agera RS|17 e r 1160 1395 267 2.05 4.29 1.12 box 2 b02a26`
const parseCar=(line,id)=>{
 const [make,model,fields]=line.split('|'), [yy,body,drive,hp,weight,top,w,l,h,light,wing,color]=fields.split(' ');
 const power=+hp,kg=+weight,year=+yy+(+yy>70?1900:2000),electric=/Tesla|Rimac|Taycan/.test(make+model)
 const rating=power/kg*1000+ +top*.9+(drive=='4'?26:0)
 const tier=rating>810?'X':rating>590?'S':rating>440?'A':rating>330?'B':'C'
 const price=Math.round((Math.pow(rating/348,2.7)*6800+Math.max(id-70,0)*500)/250)*250
 return {id,make,model,year,body,drive:({f:'FWD',r:'RWD',4:'AWD'})[drive],hp:power,kg,top:+top,w:+w,l:+l,h:+h,light,wing:+wing,color:'#'+color,electric,tier,price}
}
const cars=profiles.trim().split('\n').map(parseCar)
const commuter=`
Toyota|Camry|21 s f 203 1510 132 1.84 4.88 1.44 slash 0 c7c9cc
Honda|Accord|19 s f 192 1480 130 1.86 4.88 1.45 hook 0 526072
Toyota|Corolla|21 s f 139 1350 120 1.78 4.63 1.44 box 0 cbcac4
Honda|CR-V|22 u 4 190 1620 125 1.86 4.63 1.68 tall 0 2d4056
Toyota|RAV4|22 u 4 203 1670 122 1.86 4.60 1.69 slash 1 d7e1ea
Volkswagen|Golf|18 h f 170 1370 125 1.79 4.26 1.46 box 1 973739
Nissan|Altima|21 s f 188 1470 128 1.85 4.90 1.44 hook 0 7b8185
Mazda|CX-5|20 u 4 187 1640 126 1.84 4.55 1.68 dot 1 ac2838
Ford|F-150|21 p 4 400 2280 112 2.03 5.89 1.94 vert 0 313d51
Toyota|HiAce|20 v r 160 2260 102 1.88 5.26 2.10 vert 0 f2f2ec
Subaru|Outback|21 w 4 182 1670 125 1.86 4.86 1.66 box 1 335752
Mazda|3|22 h f 186 1420 126 1.80 4.46 1.44 dot 1 655453
Honda|Fit|18 h f 130 1180 115 1.70 4.10 1.53 tall 0 4971a8
Lexus|ES 350|22 s f 302 1675 132 1.86 4.98 1.45 slash 0 d1cabc
Hyundai|Tucson|23 u f 187 1670 120 1.87 4.63 1.66 bar 1 454c52`.trim().split('\n').map((x,i)=>parseCar(x,100+i))

// Rear trim variants with matching diffuse materials.
const fasciaIds=[0,23,74,24,39,43,49,54,72,84,89,93,100,1,104,5]
const colors=['#1047be','#899099','#e6e8eb','#f5b81e','#a1a6ae','#495058','#171927','#c50c1b','#fbb91e','#cf1017','#60ad14','#f97314','#c1c4d1','#b9c5db','#adb4be','#414856']
fasciaIds.forEach((id,i)=>{
 const c=id>=100?commuter[id-100]:cars[id]
 c.panel=i;c.color=colors[i]
})
const detailGroups=[
 [2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,25,26,27,28,29],
 [30,31,32,33,34,35,36,37,38,40,41,42,44,45,46,47,48,50,51,52,53,55,56,57,58],
 [59,60,61,62,63,64,65,66,67,68,69,70,71,73,75,76,77,78,79,80,81,82,83,85,86],
 [87,88,90,91,92,94,95,96,97,98,99,101,102,103,106,107,108,109,110,111,112,113,114,105]
]
detailGroups.forEach((ids,j)=>ids.forEach((id,i)=>{
 const c=id>=100?commuter[id-100]:cars[id]
 c.panel=i;c.atlas=j+1
}))
for(const [id,color] of [[2,'#85182c'],[7,'#4095ea'],[9,'#1948bb'],[12,'#f4f4f4'],[15,'#1b3169'],[37,'#d7b628'],[42,'#123f9b'],[47,'#be2231'],[65,'#103db0']])cars[id].color=color
commuter[5].color='#f6f6ef';commuter[11].color='#872630'
