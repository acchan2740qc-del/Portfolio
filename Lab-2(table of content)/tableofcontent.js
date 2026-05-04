
// Elements Data
const EL = [
  [1,'H','Hydrogen',1.008,'nonmetal',1,1],[2,'He','Helium',4.003,'noble',1,18],
  [3,'Li','Lithium',6.941,'alkali',2,1],[4,'Be','Beryllium',9.012,'alkaline',2,2],
  [5,'B','Boron',10.81,'metalloid',2,13],[6,'C','Carbon',12.011,'nonmetal',2,14],
  [7,'N','Nitrogen',14.007,'nonmetal',2,15],[8,'O','Oxygen',15.999,'nonmetal',2,16],
  [9,'F','Fluorine',18.998,'halogen',2,17],[10,'Ne','Neon',20.180,'noble',2,18],
  [11,'Na','Sodium',22.990,'alkali',3,1],[12,'Mg','Magnesium',24.305,'alkaline',3,2],
  [13,'Al','Aluminum',26.982,'post',3,13],[14,'Si','Silicon',28.086,'metalloid',3,14],
  [15,'P','Phosphorus',30.974,'nonmetal',3,15],[16,'S','Sulfur',32.06,'nonmetal',3,16],
  [17,'Cl','Chlorine',35.45,'halogen',3,17],[18,'Ar','Argon',39.948,'noble',3,18],
  [19,'K','Potassium',39.098,'alkali',4,1],[20,'Ca','Calcium',40.078,'alkaline',4,2],
  [21,'Sc','Scandium',44.956,'transition',4,3],[22,'Ti','Titanium',47.867,'transition',4,4],
  [23,'V','Vanadium',50.942,'transition',4,5],[24,'Cr','Chromium',51.996,'transition',4,6],
  [25,'Mn','Manganese',54.938,'transition',4,7],[26,'Fe','Iron',55.845,'transition',4,8],
  [27,'Co','Cobalt',58.933,'transition',4,9],[28,'Ni','Nickel',58.693,'transition',4,10],
  [29,'Cu','Copper',63.546,'transition',4,11],[30,'Zn','Zinc',65.38,'transition',4,12],
  [31,'Ga','Gallium',69.723,'post',4,13],[32,'Ge','Germanium',72.630,'metalloid',4,14],
  [33,'As','Arsenic',74.922,'metalloid',4,15],[34,'Se','Selenium',78.971,'nonmetal',4,16],
  [35,'Br','Bromine',79.904,'halogen',4,17],[36,'Kr','Krypton',83.798,'noble',4,18],
  [37,'Rb','Rubidium',85.468,'alkali',5,1],[38,'Sr','Strontium',87.62,'alkaline',5,2],
  [39,'Y','Yttrium',88.906,'transition',5,3],[40,'Zr','Zirconium',91.224,'transition',5,4],
  [41,'Nb','Niobium',92.906,'transition',5,5],[42,'Mo','Molybdenum',95.96,'transition',5,6],
  [43,'Tc','Technetium',98,'transition',5,7],[44,'Ru','Ruthenium',101.07,'transition',5,8],
  [45,'Rh','Rhodium',102.906,'transition',5,9],[46,'Pd','Palladium',106.42,'transition',5,10],
  [47,'Ag','Silver',107.868,'transition',5,11],[48,'Cd','Cadmium',112.414,'transition',5,12],
  [49,'In','Indium',114.818,'post',5,13],[50,'Sn','Tin',118.710,'post',5,14],
  [51,'Sb','Antimony',121.760,'metalloid',5,15],[52,'Te','Tellurium',127.60,'metalloid',5,16],
  [53,'I','Iodine',126.904,'halogen',5,17],[54,'Xe','Xenon',131.293,'noble',5,18],
  [55,'Cs','Cesium',132.905,'alkali',6,1],[56,'Ba','Barium',137.327,'alkaline',6,2],
  [72,'Hf','Hafnium',178.49,'transition',6,4],[73,'Ta','Tantalum',180.948,'transition',6,5],
  [74,'W','Tungsten',183.84,'transition',6,6],[75,'Re','Rhenium',186.207,'transition',6,7],
  [76,'Os','Osmium',190.23,'transition',6,8],[77,'Ir','Iridium',192.217,'transition',6,9],
  [78,'Pt','Platinum',195.084,'transition',6,10],[79,'Au','Gold',196.967,'transition',6,11],
  [80,'Hg','Mercury',200.592,'transition',6,12],[81,'Tl','Thallium',204.38,'post',6,13],
  [82,'Pb','Lead',207.2,'post',6,14],[83,'Bi','Bismuth',208.980,'post',6,15],
  [84,'Po','Polonium',209,'metalloid',6,16],[85,'At','Astatine',210,'halogen',6,17],
  [86,'Rn','Radon',222,'noble',6,18],
  [87,'Fr','Francium',223,'alkali',7,1],[88,'Ra','Radium',226,'alkaline',7,2],
  [104,'Rf','Rutherfordium',267,'transition',7,4],[105,'Db','Dubnium',268,'transition',7,5],
  [106,'Sg','Seaborgium',269,'transition',7,6],[107,'Bh','Bohrium',270,'transition',7,7],
  [108,'Hs','Hassium',277,'transition',7,8],[109,'Mt','Meitnerium',278,'transition',7,9],
  [110,'Ds','Darmstadtium',281,'transition',7,10],[111,'Rg','Roentgenium',282,'transition',7,11],
  [112,'Cn','Copernicium',285,'transition',7,12],[113,'Nh','Nihonium',286,'post',7,13],
  [114,'Fl','Flerovium',289,'post',7,14],[115,'Mc','Moscovium',290,'post',7,15],
  [116,'Lv','Livermorium',293,'post',7,16],[117,'Ts','Tennessine',294,'halogen',7,17],
  [118,'Og','Oganesson',294,'noble',7,18],
  /* Lanthanides */
  [57,'La','Lanthanum',138.905,'lanthanide',9,3],[58,'Ce','Cerium',140.116,'lanthanide',9,4],
  [59,'Pr','Praseodymium',140.908,'lanthanide',9,5],[60,'Nd','Neodymium',144.242,'lanthanide',9,6],
  [61,'Pm','Promethium',145,'lanthanide',9,7],[62,'Sm','Samarium',150.36,'lanthanide',9,8],
  [63,'Eu','Europium',151.964,'lanthanide',9,9],[64,'Gd','Gadolinium',157.25,'lanthanide',9,10],
  [65,'Tb','Terbium',158.925,'lanthanide',9,11],[66,'Dy','Dysprosium',162.500,'lanthanide',9,12],
  [67,'Ho','Holmium',164.930,'lanthanide',9,13],[68,'Er','Erbium',167.259,'lanthanide',9,14],
  [69,'Tm','Thulium',168.934,'lanthanide',9,15],[70,'Yb','Ytterbium',173.054,'lanthanide',9,16],
  [71,'Lu','Lutetium',174.967,'lanthanide',9,17],
  /* Actinides */
  [89,'Ac','Actinium',227,'actinide',10,3],[90,'Th','Thorium',232.038,'actinide',10,4],
  [91,'Pa','Protactinium',231.036,'actinide',10,5],[92,'U','Uranium',238.029,'actinide',10,6],
  [93,'Np','Neptunium',237,'actinide',10,7],[94,'Pu','Plutonium',244,'actinide',10,8],
  [95,'Am','Americium',243,'actinide',10,9],[96,'Cm','Curium',247,'actinide',10,10],
  [97,'Bk','Berkelium',247,'actinide',10,11],[98,'Cf','Californium',251,'actinide',10,12],
  [99,'Es','Einsteinium',252,'actinide',10,13],[100,'Fm','Fermium',257,'actinide',10,14],
  [101,'Md','Mendelevium',258,'actinide',10,15],[102,'No','Nobelium',259,'actinide',10,16],
  [103,'Lr','Lawrencium',266,'actinide',10,17],
];

const CATS = {
  alkali:      { cls:'cat-alkali',      bg:'#5c1a1a', label:'Alkali metal' },
  alkaline:    { cls:'cat-alkaline',    bg:'#4a2d00', label:'Alkaline earth metal' },
  transition: { cls:'cat-transition', bg:'#0f2d50', label:'Transition metal' },
  post:        { cls:'cat-post',        bg:'#1e1e3a', label:'Post-transition metal' },
  metalloid:   { cls:'cat-metalloid',  bg:'#0f3020', label:'Metalloid' },
  nonmetal:    { cls:'cat-nonmetal',    bg:'#002e30', label:'Nonmetal' },
  halogen:     { cls:'cat-halogen',     bg:'#2e1040', label:'Halogen' },
  noble:       { cls:'cat-noble',       bg:'#3a0828', label:'Noble gas' },
  lanthanide: { cls:'cat-lanthanide', bg:'#0a2e30', label:'Lanthanide' },
  actinide:    { cls:'cat-actinide',    bg:'#2e1208', label:'Actinide' },
};

const grid = document.getElementById('pt-grid');
const detail = document.getElementById('pt-detail');
const byPos = {};
for (const e of EL) byPos[`${e[5]}-${e[6]}`] = e;

// Grid Rendering Logic
for (let row = 1; row <= 10; row++) {
  if (row === 8) continue;

  for (let col = 1; col <= 18; col++) {
    // Labels for f-block
    if (row >= 9) {
      if (col === 1) {
        const lbl = document.createElement('div');
        lbl.className = 'f-label';
        lbl.style.cssText = `grid-row:${row};grid-column:1/3`;
        lbl.textContent = row === 9 ? 'Lanthanides' : 'Actinides';
        grid.appendChild(lbl);
        continue;
      }
      if (col === 2 || col === 18) continue;
    }

    // Placeholders
    if (row === 6 && col === 3) {
      const ph = document.createElement('div');
      ph.className = 'el-ph cat-lanthanide';
      ph.style.cssText = `grid-row:${row};grid-column:${col}`;
      ph.innerHTML = '<span class="ph-range">57–71</span><span class="ph-name">La – Lu</span>';
      grid.appendChild(ph);
      continue;
    }
    if (row === 7 && col === 3) {
      const ph = document.createElement('div');
      ph.className = 'el-ph cat-actinide';
      ph.style.cssText = `grid-row:${row};grid-column:${col}`;
      ph.innerHTML = '<span class="ph-range">89–103</span><span class="ph-name">Ac – Lr</span>';
      grid.appendChild(ph);
      continue;
    }

    const e = byPos[`${row}-${col}`];
    if (!e) continue;
    const [num, sym, name, mass, cat] = e;
    const c = CATS[cat] || { cls:'', bg:'#1e1e1e', label:'Unknown' };
    const div = document.createElement('div');
    div.className = `el ${c.cls}`;
    div.style.cssText = `grid-row:${row};grid-column:${col}`;
    div.dataset.num = num;
    div.innerHTML =
      `<span class="el-num">${num}</span>` +
      `<span class="el-sym">${sym}</span>` +
      `<span class="el-mass">${mass}</span>`;
    div.addEventListener('click', () => showDetail(e, c));
    grid.appendChild(div);
  }
}

// Legend Rendering
const legend = document.getElementById('pt-legend');
for (const [key, c] of Object.entries(CATS)) {
  const item = document.createElement('div');
  item.className = 'leg-item';
  item.innerHTML = `<div class="leg-swatch" style="background:${c.bg}"></div>${c.label}`;
  legend.appendChild(item);
}

// Show Detail Panel
function showDetail(e, c) {
  const [num, sym, name, mass, cat] = e;
  document.querySelectorAll('.el.selected').forEach(x => x.classList.remove('selected'));
  const node = document.querySelector(`.el[data-num="${num}"]`);
  if (node) node.classList.add('selected');
  detail.className = 'show';
  detail.innerHTML = `
    <div class="d-badge ${c.cls}">
      <span class="d-num">${num}</span>
      <span class="d-sym">${sym}</span>
      <span class="d-mass">${mass} u</span>
    </div>
    <div>
      <div class="d-name">${name}</div>
      <div class="d-props">
        <div class="d-prop">Category<span>${(CATS[cat]||{}).label||cat}</span></div>
        <div class="d-prop">Atomic number<span>${num}</span></div>
        <div class="d-prop">Atomic mass<span>${mass} u</span></div>
        <div class="d-prop">Symbol<span>${sym}</span></div>
        <div class="d-prop">Period<span>${getPeriod(num)}</span></div>
        <div class="d-prop">Group<span>${getGroup(e)}</span></div>
      </div>
    </div>`;
}

function getPeriod(n) {
  if(n<=2)return 1;if(n<=10)return 2;if(n<=18)return 3;
  if(n<=36)return 4;if(n<=54)return 5;if(n<=86)return 6;return 7;
}

function getGroup(e) {
  const col=e[6],row=e[5];
  if(row>=9)return 'f-block';
  if(col===1)return 1;if(col===2)return 2;return col;
}