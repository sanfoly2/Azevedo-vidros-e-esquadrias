// PRODUTOS E PRECOS DA AZEVEDO. Este e o arquivo que voce mexe para mudar preco, medida ou foto.
//
// Preco: em precosBase, troque o numero ao lado da medida. Ex: '800x800': 370  (medida em milimetros, preco em reais)
// Sem preco: os valores da lista SEM_PRECO aparecem para o cliente como "Sob consulta".
// Quando 100 for um preco de verdade, troque a linha de baixo por:  const SEM_PRECO = [0];
const SEM_PRECO = [0, 100];

const WHATSAPP = '5521992396653', WHATSAPP_TEXTO = '(21) 99239-6653', MAPA = 'https://maps.app.goo.gl/uaPPgw4nmd9iH6Hp8';

// Taxas somadas ao preco. taxaCor e taxaCartao sao porcentagem: 0.05 = 5%
const ADICIONAIS = { vidroColorido: 30, puxador: 50, fechadura: 50, pelicula: 60, taxaCor: 0.05, taxaCartao: 0.07 };

// PORTAS DE LAMBRI E VENEZIANA: o preco sai da medida que o cliente digita (largura e altura em metros), ja com mao de obra.
// Quando o quilo do aluminio mudar, mexa so em REAJUSTE_ALUMINIO: subiu 5%, coloque 1.05; baixou 3%, coloque 0.97
const REAJUSTE_ALUMINIO = 1, DESLOCAMENTO = 40; // deslocamento: cobrado uma vez por pedido
// A fabrica so vende barra de 3 ou de 6 metros. COBRA_BARRA true: cobra as barras que precisam ser compradas; false: cobra so os metros que vao na porta
const COBRA_BARRA = true;
const ACRESCIMO_VENEZIANA = 0; // mao de obra a mais na veneziana. 0.10 = 10%
const SERRA = 0.003; // o que a serra come em cada corte, em metros
function barras(p) { // menor compra em pedacos de 3 metros (uma barra de 6 vale 2)
  p = p.filter(x => x > 0).sort((a, b) => b - a); const cabe = n => { // n pedacos de 3 m, juntando o maximo em barras de 6
    for (let seis = Math.floor(n / 2); seis >= 0; seis--) { const l = [...Array(seis).fill(6), ...Array(n - 2 * seis).fill(3)], poe = i => { if (i === p.length) return true; const viu = new Set(); for (let k = 0; k < l.length; k++) { const v = Math.round(l[k] * 1000); if (viu.has(v) || l[k] + 1e-9 < p[i]) continue; viu.add(v); l[k] -= p[i] + SERRA; if (poe(i + 1)) return true; l[k] += p[i] + SERRA; } return false; }; if (poe(0)) return true; } return false; };
  const igual = p.every(x => Math.abs(x - p[0]) < 1e-6); if (igual) { const q = m => Math.floor((m + SERRA + 1e-9) / (p[0] + SERRA)), a = q(6), b = q(3); let m = Infinity; for (let s = 0; s <= Math.ceil(p.length / a); s++) { const r = Math.max(0, p.length - s * a); if (!r || b) m = Math.min(m, 2 * s + (r ? Math.ceil(r / b) : 0)); } return m; }
  let n = Math.max(1, Math.ceil(p.reduce((a, b) => a + b, 0) / 3)); while (!cabe(n)) n++; return n;
}
// valores por barra de 3 m ja com a mao de obra. fechamento: [valor, quanto cada peca cobre em metros]. LB-08 cobre 15 cm e VZ-024 cobre 6,5 cm
function porta(l, a, [v, cobre]) {
  const n = Math.ceil((a - 0.13) / cobre - 1e-6), usa = p => COBRA_BARRA ? barras(p) : p.reduce((x, y) => x + y, 0) / 3, f = (x, y) => [x, x, y, y];
  return REAJUSTE_ALUMINIO * (31.2 * usa([a, a, l]) + 79.2 * usa(f(a - 0.03, l - 0.06)) + 16.8 * usa(f(a - 0.13, l - 0.16)) + v * usa(Array(n).fill(l - 0.14))) + 115.2;
}
const lambri = (l, a) => porta(l, a, [88.8, 0.15]), veneziana = (l, a) => Math.max(lambri(l, a), porta(l, a, [36, 0.065])) * (1 + ACRESCIMO_VENEZIANA); // a veneziana nunca sai mais barata que a de lambri
const FORMULAS = {
  portaLambri: { min: [600, 1800], max: [1100, 2500], conta: lambri },
  portaVeneziana: { min: [600, 1800], max: [1100, 2500], conta: veneziana }
};

// VIDRO SOB MEDIDA (o que o cliente desenha): preco do metro quadrado. Enquanto for 0, aparece "Sob consulta"
const VIDROS = { temperado: 0, comum: 0, laminado: 0 };
const ACRESCIMO_FORMATO = 0;          // a mais quando nao e retangulo. 0.40 = 40%
const VIDRO_COBRA_RETANGULO = true;   // true: cobra o retangulo onde a peca cabe; false: cobra so a area da peca
const VIDRO_MINIMO_M2 = 0;            // cobranca minima por peca, em metro quadrado

const CATEGORIAS = [
  { id: 'janela', nome: 'Janelas' }, { id: 'porta', nome: 'Portas' }, { id: 'box', nome: 'Box de banheiro' },
  { id: 'bascula', nome: 'Básculas e capelinhas' }, { id: 'sacada', nome: 'Sacadas e corrimãos' }, { id: 'pia', nome: 'Fechamento de pia' }
];

const PRODUTOS = [

  {
    id: 'janela-blindex',
    nome: 'Janela Blindex',
    categoria: 'janela',
    etiqueta: { texto: 'MAIS VENDIDO', fogo: true },
    folhas: ['4', '2'],
    cores: ['branco', 'brilho', 'preto', 'Champanhe'],
    coresSemTaxa: ['branco', 'brilho'],
    vidros: ['incolor', 'fumê', 'verde'],
    vidrosSemTaxa: ['incolor'],
    temPuxador: false,
    puxadorPadrao: null,
    temFechadura: false,
    fechaduraPadrao: null,
    peliculas: null,
    precosBase: {
      '2': { '800x800': 370, '1000x1000': 430, '1200x1000': 480, '1200x1200': 400, '1500x1200': 600 },
      '4': {
        '1000x1000': 450, '1200x1000': 540, '1200x1200': 400, '1000x1500': 710,
        '1500x1200': 730, '1500x1500': 790, '1200x2000': 820
      }
    },
    imagens: {
      '4_branco': ['janela-blindex.jpg'],
      '4_brilho': ['janela-blindex2.png'],
      '4_preto':  ['janela-blindex1.png'],
      '4_Champanhe': ['janela-blindex3.png'],
      '2_branco': ['janela-blindex4.jpg'],
      '2_brilho': ['janela-blindex6.jpg'],
      '2_preto':  ['janela-blindex5.jpg'],
      '2_Champanhe': ['janela-blindex7.jpg']
    }
  },

  {
    id: 'porta-blindex',
    nome: 'Porta Blindex de Correr',
    categoria: 'porta',
    etiqueta: null,
    folhas: ['4', '2', '1'],
    cores: ['branco', 'brilho', 'preto', 'Champanhe'],
    coresSemTaxa: ['branco', 'brilho'],
    vidros: ['incolor', 'fumê', 'verde'],
    vidrosSemTaxa: ['incolor'],
    temPuxador: true,
    puxadorPadrao: 'sim',
    temFechadura: false,
    fechaduraPadrao: null,
    peliculas: ['nenhuma', 'preta', 'branca', 'fosca'],
    peliculaSoFolha: '1',
    precosBase: {
      '1': { '2100x800': 100, '2100x900': 100, '2100x1000': 100 },
      '2': { '2100x1600': 100, '2100x2000': 100, '2100x2500': 100, '2100x3000': 100 },
      '4': { '2100x1600': 100, '2100x2000': 100, '2100x2500': 100, '2100x3000': 100 }
    },
    imagens: {
      '4_branco': ['porta-blindex1.jpeg'],
      '4_brilho': ['porta-blindex3.jpeg'],
      '4_preto':  ['porta-blindex2.jpg'],
      '4_Champanhe': ['porta-blindex4.jpg'],
      '2_branco': ['IIporta-blindex1.jpeg'],
      '2_brilho': ['IIporta-blindex3.jpg'],
      '2_preto':  ['IIporta-blindex2.jpeg'],
      '2_Champanhe': ['IIporta-blindex4.jpg'],
      '1_branco': ['Iporta-blindex1.jpeg'],
      '1_brilho': ['Iporta-blindex3.jpg'],
      '1_preto':  ['Iporta-blindex2.jpeg'],
      '1_Champanhe': ['Iporta-blindex4.jpg']
    }
  },

  {
    id: 'bascula-blindex',
    nome: 'Báscula de Blindex',
    categoria: 'bascula',
    etiqueta: null,
    labelCor: 'Cor do Kit',
    peliculaImagens: {
      'branca': 'bc-branca.jpeg',
      'preta': 'bc-preta.jpeg',
      'fosca': 'bc-fosca.jpeg'
    },
    folhas: null,
    cores: ['branco', 'brilho', 'preto', 'Champanhe'],
    coresSemTaxa: ['branco', 'brilho'],
    vidros: ['incolor', 'fumê', 'verde'],
    vidrosSemTaxa: ['incolor'],
    temPuxador: false,
    puxadorPadrao: null,
    temFechadura: false,
    fechaduraPadrao: null,
    peliculas: ['nenhuma', 'preta', 'branca', 'fosca'],
    precosBase: {
      '500x500': 100,
      '600x600': 100,
      '700x700': 100,
      '800x800': 100
    },
    imagens: {
      'branco': ['bascula-blindex1.jpg'],
      'brilho': ['bascula-blindex3.jpeg'],
      'preto':  ['bascula-blindex2.jpg'],
      'Champanhe': ['bascula-blindex4.png']
    }
  },
  {
  id: 'bascula-maxim-ar',
  nome: 'Báscula de Alumínio Maxim-ar',
  categoria: 'bascula',
  etiqueta: null,
  peliculaImagens: {
    'branca': 'maxim-branca.png',
    'preta': 'maxim-preta.png',
    'fosca': 'maxim-fosca.png'
  },
  folhas: null,
  cores: ['branco', 'brilho', 'preto', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: ['incolor', 'fumê', 'verde'],
  vidrosSemTaxa: ['incolor'],
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: ['nenhuma', 'preta', 'branca', 'fosca'],
  precosBase: {
    '600x600': 0,
    '700x700': 0
  },
  imagens: {
    'branco': ['maxim-ar1.png'],
    'preto':  ['maxim-ar2.png'],
    'brilho': ['maxim-ar3.png'],
    'Champanhe': ['maxim-ar4.png']
  }
},
    {
  id: 'bascula-maxim-ar-blindex',
  nome: 'Báscula Blindex Maxim-ar',
  categoria: 'bascula',
  etiqueta: null,
  labelCor: 'Cor do Kit',
  folhas: null,
  cores: ['branco', 'brilho', 'preto', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: ['incolor', 'fumê', 'verde'],
  vidrosSemTaxa: ['incolor'],
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  precosBase: {
    '600x600': 0,
    '700x700': 0,
    '800x800': 0
  },
  imagens: {
    'branco': ['maxblindex1.png'],
    'preto':  ['maxblindex2.png'],
    'brilho': ['maxblindex3.png'],
    'Champanhe': ['maxblindex4.png']
  }
},
  {
  id: 'porta-pivotante',
  nome: 'Porta Blindex Pivotante',
  categoria: 'porta',
  etiqueta: null,
  labelCor: 'Cor do Kit',
  folhas: null,
  cores: ['branco', 'brilho', 'preto', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: ['incolor', 'fumê', 'verde'],
  vidrosSemTaxa: ['incolor'],
  temPuxador: true,
  puxadorPadrao: null,
  puxadorGratis: true,
  temFechadura: true,
  fechaduraPadrao: null,
  fechaduraObrigatoria: true,
  peliculas: ['nenhuma', 'preta', 'branca', 'fosca'],
  precosBase: {
    '600x2100': 100,
    '700x2100': 100,
    '800x2100': 100,
    '900x2100': 100,
    '1000x2100': 100
  },
  imagens: {
    'branco': ['pv-branca.png'],
    'preto':  ['pv-preta.png'],
    'brilho': ['pv-brilho.png'],
    'Champanhe': ['pv-bronze.png']
  }
},
 {
    id: 'capelinha-aluminio',
    nome: 'Capelinha de Alumínio',
    categoria: 'bascula',
    etiqueta: null,
    folhas: null,
    cores: ['branco', 'preto', 'brilho', 'Champanhe'],
    coresSemTaxa: ['branco', 'brilho'],
    vidros: ['incolor', 'fumê', 'verde'],
    vidrosSemTaxa: ['incolor'],
    temPuxador: false,
    puxadorPadrao: null,
    temFechadura: false,
    fechaduraPadrao: null,
    peliculas: null,
    precosBase: {
      '600x600': 0,
      '700x700': 0
    },
    imagens: {
      'branco': ['capelinha-A1.png'],
      'preto':  ['capelinha-A2.png'],
      'brilho': ['capelinha-A3.png'],
      'Champanhe': ['capelinha-A4.png']
    }
  },
  {
  id: 'capelinha-blindex',
  nome: 'Capelinha de Blindex',
  categoria: 'bascula',
  etiqueta: null,
  folhas: null,
  cores: ['branco', 'preto', 'brilho', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: ['incolor', 'fumê', 'verde'],
  vidrosSemTaxa: ['incolor'],
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  precosBase: {
    '600x600': 0,
    '700x700': 0
  },
  imagens: {
    'branco': ['capelinha-B1.png'],
    'preto':  ['capelinha-B2.png'],
    'brilho': ['capelinha-B3.png'],
    'Champanhe': ['capelinha-B4.png']
  }
},
{
  id: 'box-banheiro',
  nome: 'Box Blindex de Banheiro',
  categoria: 'box',
  etiqueta: null,
  folhas: ['3', '2'],
  alturas: ['1800', '1900'],
  cores: ['branco', 'brilho', 'preto', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: ['incolor', 'fumê', 'verde'],
  vidrosSemTaxa: ['incolor'],
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  precosBase: {
    '2': {
      '1800': { '1200': 100, '1300': 100, '1400': 100, '1500': 100, '1600': 100, '1700': 100, '1800': 100 },
      '1900': { '1200': 100, '1300': 100, '1400': 100, '1500': 100, '1600': 100, '1700': 100, '1800': 100 }
    },
    '3': {
      '1800': { '1900': 100, '2100': 100, '2200': 100, '2300': 100, '2400': 100, '2500': 100 },
      '1900': { '1900': 100, '2100': 100, '2200': 100, '2300': 100, '2400': 100, '2500': 100 }
    }
  },
  imagens: {
    '2_branco': ['box2-branco.png'],
    '2_preto':  ['box2-preto.png'],
    '2_brilho': ['box2-brilho.png'],
    '2_Champanhe': ['box2-bronze.png'],
    '3_branco': ['box3-branco.png'],
    '3_preto':  ['box3-preto.png'],
    '3_brilho': ['box3-brilho.png'],
    '3_Champanhe': ['box3-bronze.png']
  }
},

{
  id: 'box-em-l',
  nome: 'Box Blindex em L',
  categoria: 'box',
  etiqueta: null,
  folhas: null,
  alturas: ['1800', '1900'],
  cores: ['branco', 'brilho', 'preto', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: ['incolor', 'fumê', 'verde'],
  vidrosSemTaxa: ['incolor'],
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  precosBase: {
    '1800': {
      '1000x1000': 100, '1200x1200': 100, '1300x1300': 100, '1400x1400': 100,
      '1500x1500': 100, '1600x1600': 100, '1700x1700': 100, '1800x1800': 100
    },
    '1900': {
      '1000x1000': 100, '1200x1200': 100, '1300x1300': 100, '1400x1400': 100,
      '1500x1500': 100, '1600x1600': 100, '1700x1700': 100, '1800x1800': 100
    }
  },
  imagens: {
    'branco': ['boxL1.jpg'],
    'preto':  ['boxL2.jpg'],
    'brilho': ['boxL3.jpg'],
    'Champanhe': ['boxL4.jpg']
  }
},
  {
  id: 'box-open',
  nome: 'Box Blindex Open',
  categoria: 'box',
  etiqueta: null,
  labelMedida: 'Largura',
  folhas: null,
  alturas: ['1800', '1900'],
  cores: ['branco', 'brilho', 'preto', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: ['incolor', 'fumê', 'verde'],
  vidrosSemTaxa: ['incolor'],
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  precosBase: {
    '1800': {
      '700': 100,
      '800': 350,
      '900': 100,
      '1000': 420
    },
    '1900': {
      '700': 100,
      '800': 350,
      '900': 100,
      '1000': 420
    }
  },
  imagens: {
    'branco': ['box-open1.jpeg'],
    'preto':  ['box-open2.jpeg'],
    'brilho': ['box-open3.png'],
    'Champanhe': ['box-open4.jpeg']
  }
},

{
  id: 'porta-palito',
  nome: 'Porta Palito (Lambri / Veneziana)',
  categoria: 'porta',
  etiqueta: null,
  folhas: null,
  cores: ['branco', 'preto', 'brilho', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: null,
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  labelVersao: 'Modelo',
  versoes: [
    { id: 'lambri',   nome: 'Lambri' },
    { id: 'veneziana', nome: 'Veneziana' }
  ],
  versaoPadrao: 'lambri',
  formula: { lambri: 'portaLambri', veneziana: 'portaVeneziana' },
  coresPorVersao: {
    'lambri':    ['branco', 'preto', 'Champanhe'],
    'veneziana': ['branco', 'preto', 'brilho']
  },
  imagens: {
    'branco': {
      'lambri':    ['porta-lambri1.png'],
      'veneziana': ['porta-veneziana1.png']
    },
    'preto': {
      'lambri':    ['porta-lambri2.png'],
      'veneziana': ['porta-veneziana2.png']
    },
    'brilho': {
      'veneziana': ['porta-veneziana3.png']
    },
    'Champanhe': {
      'lambri': ['porta-lambri3.png']
    }
  },
  precosBase: {
    '600x2100': 0,
    '700x2100': 0,
    '800x2100': 0,
    '900x2100': 0
  }
},

{
  id: 'porta-lux-puxador',
  nome: 'Porta Lux + Puxador + Vidro',
  categoria: 'porta',
  etiqueta: null,
  folhas: null,
  cores: ['branco', 'preto'],
  coresSemTaxa: ['branco'],
  vidros: ['incolor', 'fumê'],
  vidrosSemTaxa: ['incolor', 'fumê'],
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  labelVersao: 'Versão',
  versoes: [
    { id: 'com-fita', nome: 'Com Fita' },
    { id: 'sem-fita', nome: 'Sem Fita' }
  ],
  versaoPadrao: 'com-fita',
  labelLambri: 'Tipo de Lambri',
  tiposLambri: [
    { id: 'liso',  nome: 'Lambri Liso' },
    { id: 'duplo', nome: 'Lambri Duplo' }
  ],
  lambriPadrao: 'liso',
  avisoLambri: {
    'duplo': 'Lambri Duplo é a versão mais reforçada.'
  },
  imagens: {
    'branco': {
      'com-fita': ['porta-puxador-fita-vidro1.jpg'],
      'sem-fita': ['portalux-sem-f1.png']
    },
    'preto': {
      'com-fita': ['porta-puxador-fita-vidro2.jpg'],
      'sem-fita': ['portalux-sem-f2.png']
    }
  },
  precosBase: {
    '600x2100': 0,
    '700x2100': 0,
    '800x2100': 0,
    '900x2100': 0
  }
},
    {
    id: 'porta-pivotante-fita',
    nome: 'Porta Pivotante + Vidro + Fita',
    categoria: 'porta',
    etiqueta: null,
    folhas: null,
    alturas: null,
    cores: ['branco', 'preto'],
    coresSemTaxa: ['branco'],
    vidros: null,
    temPuxador: false,
    puxadorPadrao: null,
    temFechadura: false,
    fechaduraPadrao: null,
    peliculas: null,
    labelVersao: 'Versão',
    versoes: [
      { id: 'fita-vidro', nome: 'Com Fita + Vidro' },
      { id: 'so-vidro',   nome: 'Só Vidro' },
      { id: 'lisa',       nome: 'Lisa' }
    ],
    versaoPadrao: 'fita-vidro',
    labelLambri: 'Tipo de Lambri',
    tiposLambri: [
      { id: 'liso',  nome: 'Lambri Liso' },
      { id: 'duplo', nome: 'Lambri Duplo' }
    ],
    lambriPadrao: 'liso',
    avisoLambri: {
      'duplo': 'Recomendado'
    },
    observacao: 'Essa porta não leva dobradiças!',
    imagens: {
      'branco': {
        'fita-vidro': ['pva-com-fv1.jpg'],
        'so-vidro':   ['pva-sem-f1.png'],
        'lisa':       ['pva-sem-fv1.png']
      },
      'preto': {
        'fita-vidro': ['pva-com-fv2.png'],
        'so-vidro':   ['pva-sem-f2.png'],
        'lisa':       ['pva-sem-fv2.png']
      }
    },
    precosBase: {
      '800x2100':  0,
      '900x2100':  0,
      '1000x2100': 0,
      '1100x2100': 0,
      '1200x2100': 0,
      '1300x2100': 0
    }
  },
  
{
  id: 'guarda-corpo-blindex',
  nome: 'Guarda-corpo (Blindex)',
  categoria: 'sacada',
  etiqueta: null,
  folhas: null,
  cores: ['branco', 'brilho', 'preto', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: ['verde', 'incolor', 'fumê'],
  vidrosSemTaxa: ['verde'],
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  precosBase: {
    '800x800': 350,
    '1000x1000': 420
  },
  imagens: {
    'branco': ['g-blindex1.jpg'],
    'preto': ['g-blindex2.jpg'],
    'brilho':  ['g-blindex3.jpg'],
    'Champanhe': ['g-blindex4.jpg']
  }
},

{
  id: 'guarda-corpo-aluminio',
  nome: 'Guarda-corpo (Alumínio)',
  categoria: 'sacada',
  etiqueta: null,
  folhas: null,
  cores: ['branco', 'preto', 'brilho', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: null,
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  precosBase: {
    '800x800': 350,
    '1000x1000': 420
  },
  imagens: {
    'branco': ['g-aluminio1.png'],
    'preto':  ['g-aluminio2.jpg'],
    'brilho': ['g-aluminio3.jpg'],
    'Champanhe': ['g-aluminio-3.jpg']
  }
},
  
{
  id: 'corrimao-blindex',
  nome: 'Corrimão (Blindex)',
  categoria: 'sacada',
  etiqueta: null,
  folhas: null,
  cores: ['branco', 'preto', 'brilho', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: ['incolor', 'fumê', 'verde'],
  vidrosSemTaxa: ['incolor'],
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  imagens: {
    'branco': ['corrimao1.png'],
    'preto':  ['corrimao2.png'],
    'brilho': ['corrimao3.png'],
    'Champanhe': ['corrimao4.png']
  },
  precosBase: {
    '2000': 0,
    '3000': 0
  }
},
{
  id: 'corrimao-aluminio',
  nome: 'Corrimão (Alumínio)',
  categoria: 'sacada',
  etiqueta: null,
  folhas: null,
  cores: ['branco', 'preto', 'brilho', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: null,
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  imagens: {
    'branco': ['corrimaoA1.png'],
    'preto':  ['corrimaoA2.png'],
    'brilho': ['corrimaoA3.png'],
    'Champanhe': ['corrimaoA4.png']
  },
  precosBase: {
    '2000': 0,
    '3000': 0
  }
},

  /* ============================================================
     FECHAMENTO DE PIA (ALUMÍNIO)
     ============================================================ */
  {
    id: 'fechamento-pia-aluminio',
    nome: 'Fechamento de Pia (Alumínio)',
    categoria: 'pia',
    etiqueta: null,
    folhas: null,
    cores: ['branco', 'preto', 'brilho', 'Champanhe'],
    coresSemTaxa: ['branco', 'brilho'],
    vidros: null,
    temPuxador: false,
    puxadorPadrao: null,
    temFechadura: false,
    fechaduraPadrao: null,
    peliculas: null,
    labelVersao: 'Acabamento',
    versoes: [
      { id: 'lambri',    nome: 'Lambri' },
      { id: 'veneziana', nome: 'Veneziana' }
    ],
    versaoPadrao: 'lambri',
    imagens: {
      'branco': ['armario-A1.png'],
      'preto':  ['armario-A2.png'],
      'brilho': ['armario-A3.png'],
      'Champanhe': ['armario-4.png']
    },
    precosBase: {
      '600x600': 0,
      '700x700': 0
    }
  },
  /* ============================================================
     FECHAMENTO DE PIA (BLINDEX)
     ============================================================ */
  {
    id: 'fechamento-pia-blindex',
    nome: 'Fechamento de Pia (Blindex)',
    categoria: 'pia',
    etiqueta: null,
    folhas: null,
    cores: ['branco', 'preto', 'brilho', 'Champanhe'],
    coresSemTaxa: ['branco', 'brilho'],
    vidros: null,
    temPuxador: false,
    puxadorPadrao: null,
    temFechadura: false,
    fechaduraPadrao: null,
    peliculas: ['nenhuma', 'preta', 'branca', 'fosca'],
    peliculaImagens: {
      'preta':  'armario-B1-preto.png',
      'branca': 'armario-B1-branco.png',
      'fosca':  'armario-B1-fosco.png'
    },
    imagens: {
      'branco': ['armario-B1-preto.png'],
      'preto':  ['armario-B2.jpg'],
      'brilho': ['armario-B3.jpg'],
      'Champanhe': ['armario-B4.jpg']
    },
    precosBase: {
      '600x600': 0,
      '700x700': 0
    }
  },
  /* ============================================================
   JANELA DE ALUMÍNIO
   ============================================================ */
{
  id: 'janela-aluminio',
  nome: 'Janela de Alumínio',
  categoria: 'janela',
  etiqueta: null,
  folhas: ['4', '2'],
  temArch: true,
  archPadrao: 'nao',
  archSoFolha: '4',
  cores: ['branco', 'preto', 'brilho', 'Champanhe'],
  coresSemTaxa: ['branco', 'brilho'],
  vidros: ['incolor', 'verde', 'fumê', 'canelado'],
  vidrosSemTaxa: ['incolor'],
  temPuxador: false,
  puxadorPadrao: null,
  temFechadura: false,
  fechaduraPadrao: null,
  peliculas: null,
  precosBase: {
    '4': { '600x600': 0, '700x700': 0 },
    '2': { '600x600': 0, '700x700': 0 }
  },
  imagens: {
    '4_branco': ['j-aluminio-4f-branca.jpg'],
    '4_preto':  ['j-aluminio-4f-preta.jpg'],
    '4_brilho': ['j-aluminio-4f-brilho.jpg'],
    '4_Champanhe': ['j-aluminio-4f-bronze.jpg'],
    '2_branco': ['j-aluminio-2f-branco.jpg'],
    '2_preto':  ['j-aluminio-2f-preta.jpg'],
    '2_brilho': ['j-aluminio-2f-brilho.jpg'],
    '2_Champanhe': ['j-aluminio-2f-bronze.jpg'],
    '4arch_branco': ['j-aluminio-arch4f-branca.jpg'],
    '4arch_preto':  ['j-aluminio-arch4f-preta.jpg'],
    '4arch_brilho': ['j-aluminio-arch4f-brilho.jpg'],
    '4arch_Champanhe': ['j-aluminio-arch4f-bronze.jpg']
  }
},
];
