// Documenti del dossier: tipi, riconoscimento automatico, estrazione del testo nel browser.
import { eModuloIII, leggiModuloIII } from './modulo3.js';

export const TIPI = [
  { id: 'modulo1', nome: 'Modulo I — Istanza', sezioni: ['V'], famiglie: [] },
  { id: 'modulo2', nome: 'Modulo II — Scheda di produzione', sezioni: ['A', 'B', 'V'], famiglie: ['scrittura', 'visione', 'territorio_contenuto', 'societa', 'artistica', 'tecnica'] },
  { id: 'modulo3', nome: 'Modulo III — Dati di produzione', sezioni: ['B', 'D', 'V'], famiglie: ['artistica', 'tecnica', 'ricaduta_lavoro', 'ricaduta_spesa', 'piano_finanziario', 'distribuzione', 'internazionale'] },
  { id: 'sceneggiatura', nome: 'Sceneggiatura o trattamento', sezioni: ['A'], famiglie: ['scrittura', 'visione', 'territorio_contenuto'] },
  { id: 'cv_societa', nome: 'CV della società proponente', sezioni: ['B'], famiglie: ['societa', 'bilancio'] },
  { id: 'cv_regista', nome: 'CV regista', sezioni: ['B'], famiglie: ['artistica'] },
  { id: 'cv_autori', nome: 'CV sceneggiatore / autore / consulente', sezioni: ['B'], famiglie: ['artistica'] },
  { id: 'cv_artistico', nome: 'CV componente artistica (fotografia, musiche, interpreti)', sezioni: ['B'], famiglie: ['artistica'] },
  { id: 'cv_tecnico', nome: 'CV cast tecnico', sezioni: ['B'], famiglie: ['tecnica', 'artistica'] },
  { id: 'accordi_cast', nome: 'Contratti / lettere di intento con artisti e tecnici', sezioni: ['B'], famiglie: ['artistica', 'tecnica'] },
  { id: 'coproduzione', nome: 'Coproduzione: CV, deal memo, contratti', sezioni: ['D'], famiglie: ['piano_finanziario', 'internazionale'] },
  { id: 'distribuzione', nome: 'Distribuzione: deal memo, contratti', sezioni: ['D'], famiglie: ['piano_finanziario', 'distribuzione', 'internazionale'] },
  { id: 'finanziamenti', nome: 'Altri finanziamenti pubblici (decreti, delibere)', sezioni: ['D'], famiglie: ['piano_finanziario'] },
  { id: 'referenze_bancarie', nome: 'Referenze bancarie', sezioni: ['D'], famiglie: ['piano_finanziario', 'bilancio'] },
  { id: 'finanziatori_esterni', nome: 'Finanziatori esterni (tax credit esterno, product placement)', sezioni: ['D'], famiglie: ['piano_finanziario'] },
  { id: 'produttore_esecutivo', nome: 'Produttore esecutivo: CV, accordi', sezioni: ['B', 'D'], famiglie: ['societa', 'piano_finanziario'] },
  { id: 'green_film', nome: 'Certificazione Green Film', sezioni: ['V'], famiglie: ['sostenibilita'] },
  { id: 'piano_lavorazione', nome: 'Piano di lavorazione', sezioni: ['A', 'V'], famiglie: ['territorio_contenuto', 'ricaduta_lavoro', 'ricaduta_spesa'] },
  { id: 'identita', nome: 'Documento d’identità', sezioni: [], famiglie: [] },
  { id: 'altro', nome: 'Altro', sezioni: [], famiglie: ['altro', 'sostenibilita', 'formazione'] },
];
export const tipoPerId = (id) => TIPI.find((t) => t.id === id) || TIPI[TIPI.length - 1];

const REGOLE = [
  ['modulo3', /modulo[\s_\-]*(iii|3)\b|dati[\s_\-]*di[\s_\-]*produzione/],
  ['modulo2', /modulo[\s_\-]*(ii|2)\b|scheda[\s_\-]*di[\s_\-]*produzione/],
  ['modulo1', /modulo[\s_\-]*(i|1)\b|istanza/],
  ['identita', /carta[\s_\-]*(d.?[\s_\-]*)?identit|documento[\s_\-]*(d.?[\s_\-]*)?identit|\bc\.?i\.?[\s_\-]+legale|passaporto|patente/],
  ['green_film', /green[\s_\-]*film|certificazione[\s_\-]*ambientale|abilitazione[\s_\-]*all.?uso[\s_\-]*del[\s_\-]*marchio|scelta[\s_\-]*dei[\s_\-]*criteri|piano[\s_\-]*di[\s_\-]*sostenibilit|edenred|eco[\s_\-]*muvi/],
  ['referenze_bancarie', /referenz\w*[\s_\-]*bancari|lettera[\s_\-]*(della[\s_\-]*)?banca/],
  ['piano_lavorazione', /piano[\s_\-]*di[\s_\-]*lavorazione|\bpdl\b|calendario[\s_\-]*riprese/],
  ['sceneggiatura', /sceneggiatura|screenplay|\bscript\b|trattamento|treatment|soggetto/],
  ['distribuzione', /distribuzion|distribution|sales[\s_\-]*agent|minimo[\s_\-]*garantito/],
  ['coproduzione', /co[\s_\-]*produ[zc]|produzione[\s_\-]*associata/],
  ['finanziatori_esterni', /tax[\s_\-]*credit[\s_\-]*estern|product[\s_\-]*placement|sponsor/],
  ['produttore_esecutivo', /produ\w+[\s_\-]*esecutiv/],
  ['finanziamenti', /decreto|delibera|concessione|contributo[\s_\-]*selettivo|\bmic\b|dgca|eurimages|media[\s_\-]*creative/],
  ['accordi_cast', /lettera[\s_\-]*d.?(i[\s_\-]*)?intent|\bloi\b|deal[\s_\-]*memo|contratto|scrittura/],
];
const REGOLE_CV = [
  ['cv_regista', /regist|regia|director/],
  ['cv_autori', /sceneggiat|autor|consulente|writer/],
  ['cv_societa', /societ|produzione|company|s\.?r\.?l|profilo[\s_\-]*aziendale/],
  ['cv_artistico', /fotografia|\bdop\b|compositor|musich|colonna|attor|attric|interpret|cast[\s_\-]*artistic/],
  ['cv_tecnico', /montat|scenograf|costum|fonico|truccat|parrucch|operator|location|tecnic|crew|troupe/],
];

/**
 * Il testo è quello di un documento d'identità? Solo se è breve e ha la forma di un documento (tipo di documento, nome,
 * nascita). Un modulo di domanda o una lettera che CITANO la carta d'identità del firmatario non lo sono: prima del 2.0.9
 * venivano scambiati per documenti d'identità e il loro testo veniva scartato.
 */
export function sembraDocumentoIdentita(testo = '') {
  const t = testo.replace(/\[pagina \d+\]|\[Nota di lettura:[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!t || t.length > 1500) return false;
  return /carta\s*d.?\s*identit|passaporto|passport|patente\s*di\s*guida|identity\s*card|carte\s*d.?identit/i.test(t)
    && /cognome|surname|\bnome\b|\bname\b/i.test(t) && /nascita|birth|nat[oa]\b|n[ée]\(?e?\)?\s+le/i.test(t);
}

// Riconoscimento dal nome del file, con l'inizio del testo come secondo indizio.
export function riconosciTipo(nomeFile, testo = '') {
  const nome = nomeFile.toLowerCase().replace(/\.[a-z0-9]+$/, '');
  const inizio = testo.slice(0, 2500).toLowerCase();
  if (/\b(cv|c\.v\.)\b|curricul|filmograf|biograf/.test(nome)) {
    for (const [tipo, re] of REGOLE_CV) if (re.test(nome)) return tipo;
    for (const [tipo, re] of REGOLE_CV) if (re.test(inizio)) return tipo;
    return 'cv_artistico';
  }
  for (const [tipo, re] of REGOLE) if (re.test(nome)) return tipo;
  if (/modulo iii\b|dati di produzione/.test(inizio)) return 'modulo3';
  if (/modulo ii\b|scheda di produzione/.test(inizio)) return 'modulo2';
  if (/modulo i\b[\s\S]{0,200}istanza/.test(inizio)) return 'modulo1';
  if (/curriculum|filmografia/.test(inizio)) {
    for (const [tipo, re] of REGOLE_CV) if (re.test(inizio)) return tipo;
  }
  if (/\b(int\.|est\.)\s|scena\s+\d+|dissolvenza|fade in/.test(inizio)) return 'sceneggiatura';
  // dal testo, il documento d'identità si riconosce dalla forma, non dalle parole: un modulo che lo cita non lo è
  if (sembraDocumentoIdentita(testo)) return 'identita';
  for (const [tipo, re] of REGOLE.slice(3)) if (tipo !== 'identita' && re.test(inizio)) return tipo;
  return 'altro';
}

// Le librerie di lettura (PDF, Word, Excel) si caricano solo quando serve il primo file di quel tipo.
const inCaricamento = {};
function caricaScript(url) {
  inCaricamento[url] = inCaricamento[url] || new Promise((ok, ko) => {
    const el = document.createElement('script');
    el.src = url; el.onload = ok;
    el.onerror = () => { delete inCaricamento[url]; ko(new Error('Lettore non caricato: controlla la connessione e riprova.')); };
    document.head.append(el);
  });
  return inCaricamento[url];
}
export async function assicura(globale) {
  if (globalThis[globale]) return;
  for (const url of globalThis.CLOCKWISE_LIBS?.[globale] || []) await caricaScript(url);
}

const estensione = (n) => (/\.([a-z0-9]+)$/i.exec(n)?.[1] || '').toLowerCase();

/**
 * Note sulle immagini delle pagine di un PDF con testo. Le immagini presenti su ogni pagina (logo, carta intestata) non
 * contano; quelle in più su una pagina che contiene parole di firma sono segnalate, perché firme autografe, timbri e sigle
 * inserite come immagini non compaiono nel testo estratto e Claude non deve concludere che il documento non è firmato.
 */
export function noteImmagini(conteggi, testi = []) {
  if (!conteggi.length) return [];
  const base = conteggi.length > 1 ? Math.min(...conteggi) : 0;
  return conteggi.map((c, i) => {
    const extra = c - base;
    if (extra <= 0) return '';
    const firma = /firm|sottoscritt|legale rappresentante|il produttore|per la societ|per lo sponsor|timbro|letto,? confermato/i.test(testi[i] || '');
    return firma
      ? `[Nota di lettura: su questa pagina ci sono ${extra === 1 ? 'un’immagine' : `${extra} immagini`} oltre alla carta intestata, nello stesso foglio delle firme. Firme autografe, timbri e sigle inseriti come immagini non compaiono nel testo: la firma va verificata a vista e non si deve concludere che il documento non è firmato.]`
      : `[Nota di lettura: su questa pagina ci sono ${extra === 1 ? 'un’immagine' : `${extra} immagini`} che il testo non mostra.]`;
  });
}

/**
 * I campi compilati di un modulo PDF (AcroForm): i valori scritti nei riquadri e le caselle spuntate non fanno parte
 * del testo della pagina, quindi senza questa lettura un modulo compilato sembra in bianco.
 * @param campi  [{ tipo: 'testo'|'casella'|'scelta', valore, rect: [x1, y1, x2, y2], nome }]
 * @param testi  [{ x, y, str }] le parole della pagina con la loro posizione, per dare a ogni campo la sua etichetta
 * @returns le righe da aggiungere al testo della pagina (vuoto se il modulo non ha campi compilati)
 */
export function righeCampi(campi = [], testi = []) {
  const pulisci = (t) => String(t || '').replace(/\s+/g, ' ').trim();
  const parole = testi.filter((t) => pulisci(t.str));
  const etichetta = (c) => {
    const [x1, y1, x2, y2] = c.rect || [0, 0, 0, 0];
    const yc = (y1 + y2) / 2;
    const stessaRiga = parole.filter((t) => Math.abs(t.y - yc) <= Math.max(6, (y2 - y1) / 2 + 2));
    let scelte = c.tipo === 'casella'
      ? stessaRiga.filter((t) => t.x >= x2 - 1).sort((a, b) => a.x - b.x)
      : stessaRiga.filter((t) => t.x <= x1 + 1).sort((a, b) => a.x - b.x);
    if (!scelte.length) { // l'etichetta sta nella riga sopra il riquadro
      const sopra = parole.filter((t) => t.y > yc && t.y - yc <= 24 && t.x <= x2).sort((a, b) => a.y - b.y || a.x - b.x);
      const y = sopra[0]?.y; scelte = sopra.filter((t) => Math.abs(t.y - y) <= 2).sort((a, b) => a.x - b.x);
    }
    let e = pulisci(scelte.map((t) => t.str).join(' ').replace(/_{2,}/g, ' ')).replace(/[\s:(]+$/, '');
    if (c.tipo !== 'casella' && e.length > 70) e = '…' + e.slice(-70);
    if (c.tipo === 'casella' && e.length > 90) e = e.slice(0, 90) + '…';
    return e || pulisci(c.nome) || 'campo';
  };
  // intestazione di colonna: la riga di testo più vicina sopra il riquadro che ne copre l'ampiezza
  const colonna = (c) => {
    const [x1, , x2, y2] = c.rect;
    const sopra = parole.filter((t) => t.y > y2 - 1 && t.y - y2 <= 260 && t.x >= x1 - 8 && t.x <= x2 + 2).sort((a, b) => a.y - b.y);
    if (!sopra.length) return '';
    const y = sopra[0].y;
    return pulisci(sopra.filter((t) => Math.abs(t.y - y) <= 2).sort((a, b) => a.x - b.x).map((t) => t.str).join(' ')).slice(0, 40);
  };
  const centro = (c) => (c.rect[1] + c.rect[3]) / 2;
  const ordinati = campi.filter((c) => c && c.rect).filter((c) => c.tipo === 'casella' ? c.valore === true : pulisci(c.valore))
    .sort((a, b) => centro(b) - centro(a) || a.rect[0] - b.rect[0]);
  if (!ordinati.length) return [];
  // i riquadri sulla stessa riga (righe di una tabella) si scrivono insieme, con l'intestazione della loro colonna
  const righe = [];
  for (const c of ordinati) {
    const r = righe[righe.length - 1];
    if (r && Math.abs(centro(r[0]) - centro(c)) <= 3) r.push(c); else righe.push([c]);
  }
  const fuori = [];
  for (const r of righe) {
    const testiR = r.filter((c) => c.tipo !== 'casella').sort((a, b) => a.rect[0] - b.rect[0]);
    if (testiR.length >= 3) {
      fuori.push(`- riga: ${testiR.map((c) => { const h = colonna(c); return h ? `${h} = ${pulisci(c.valore)}` : pulisci(c.valore); }).join(' | ')}`);
      for (const c of r.filter((x) => x.tipo === 'casella')) fuori.push(`- [X] ${etichetta(c)}`);
    } else {
      for (const c of r) fuori.push(c.tipo === 'casella' ? `- [X] ${etichetta(c)}` : `- ${etichetta(c)}: ${pulisci(c.valore)}`);
    }
  }
  return ['[Campi compilati del modulo: valori scritti nei riquadri e caselle spuntate, che il testo stampato della pagina non mostra]', ...fuori];
}

async function campiPagina(pagina) {
  let annotazioni = [];
  try { annotazioni = await pagina.getAnnotations({ intent: 'display' }); } catch { return []; }
  return annotazioni.filter((a) => a.subtype === 'Widget' && a.fieldType).map((a) => {
    if (a.fieldType === 'Btn') {
      if (a.pushButton) return null;
      const v = a.fieldValue, esporta = a.exportValue ?? a.buttonValue;
      const spuntata = a.radioButton ? v != null && v !== 'Off' && String(v) === String(esporta) : v != null && v !== 'Off' && v !== false && v !== '';
      return { tipo: 'casella', valore: spuntata, rect: a.rect, nome: a.fieldName };
    }
    const v = Array.isArray(a.fieldValue) ? a.fieldValue.join(', ') : a.fieldValue;
    return { tipo: a.fieldType === 'Ch' ? 'scelta' : 'testo', valore: v, rect: a.rect, nome: a.fieldName };
  }).filter(Boolean);
}

async function testoPdf(buffer) {
  const lib = globalThis.pdfjsLib;
  if (!lib) throw new Error('Lettore PDF non disponibile.');
  const pdf = await lib.getDocument({ data: new Uint8Array(buffer), isEvalSupported: false }).promise;
  const pagine = [], immagini = [];
  const DIPINGE = lib.OPS ? [lib.OPS.paintImageXObject, lib.OPS.paintInlineImageXObject, lib.OPS.paintJpegXObject, lib.OPS.paintImageXObjectRepeat].filter((x) => x != null) : [];
  for (let n = 1; n <= pdf.numPages; n++) {
    const pagina = await pdf.getPage(n);
    // quante immagini ci sono sulla pagina: firme autografe, timbri e sigle sono immagini e il testo non li mostra
    try { const ops = DIPINGE.length ? await pagina.getOperatorList() : null; immagini.push(ops ? ops.fnArray.filter((f) => DIPINGE.includes(f)).length : 0); } catch { immagini.push(0); }
    const contenuto = await pagina.getTextContent();
    let riga = '', ultimaY = null; const righe = [], posizioni = [];
    for (const it of contenuto.items) {
      if (!('str' in it)) continue;
      if (it.transform) posizioni.push({ x: it.transform[4], y: it.transform[5], str: it.str });
      const y = it.transform ? Math.round(it.transform[5]) : null;
      if (ultimaY != null && y != null && Math.abs(y - ultimaY) > 2) { righe.push(riga.trimEnd()); riga = ''; }
      riga += it.str;
      if (it.hasEOL) { righe.push(riga.trimEnd()); riga = ''; ultimaY = null; } else { ultimaY = y; }
    }
    if (riga.trim()) righe.push(riga.trimEnd());
    righe.push(...righeCampi(await campiPagina(pagina), posizioni));
    pagine.push(righe.join('\n'));
  }
  const numPagine = pdf.numPages;
  try { await pdf.destroy(); } catch { /* niente da liberare */ }
  const note = noteImmagini(immagini, pagine);
  return { testo: pagine.map((p, i) => `[pagina ${i + 1}]\n${p}${note[i] ? `\n${note[i]}` : ''}`).join('\n\n'), pagine: numPagine };
}

function testoFoglio(wb) {
  const XLSX = globalThis.XLSX;
  return wb.SheetNames.map((n) => {
    const csv = XLSX.utils.sheet_to_csv(wb.Sheets[n], { FS: ' | ', blankrows: false })
      .split('\n').map((r) => r.replace(/(\s\|\s)+$/g, '').replace(/(\s\|\s){2,}/g, ' | ')).filter((r) => r.replace(/[\s|]/g, '')).join('\n');
    return `--- Foglio: ${n} ---\n${csv}`;
  }).join('\n\n');
}

/**
 * Estrae il testo da un file caricato.
 * Restituisce { testo, pagine, avvisi, modulo3, scansione } — modulo3 è presente se il file è il Modulo III ufficiale;
 * scansione è vero per i PDF senza testo e per le fotografie, che Claude può leggere come immagini.
 */
export async function estraiTesto(file) {
  const est = estensione(file.name);
  const avvisi = [];
  let testo = '', pagine = null, modulo3 = null, scansione = false;
  const buffer = await file.arrayBuffer();
  if (est === 'pdf') {
    await assicura('pdfjsLib');
    const r = await testoPdf(buffer);
    testo = r.testo; pagine = r.pagine;
    // le note di lettura sulle immagini non sono testo del documento: non devono nascondere una scansione
    const utile = testo.replace(/\[pagina \d+\]/g, '').replace(/\[Nota di lettura:[^\]]*\]/g, '').replace(/\s/g, '').length;
    if (utile < 40 * pagine) { scansione = true; testo = ''; avvisi.push('PDF senza testo selezionabile (scansione): per leggerlo usa “Leggi la scansione con Claude”, oppure carica la versione esportata da Word o Final Draft.'); }
  } else if (est === 'docx') {
    await assicura('mammoth');
    if (!globalThis.mammoth) throw new Error('Lettore DOCX non disponibile.');
    testo = (await globalThis.mammoth.extractRawText({ arrayBuffer: buffer })).value;
  } else if (est === 'xls' || est === 'xlsx' || est === 'ods' || est === 'csv') {
    await assicura('XLSX');
    if (!globalThis.XLSX) throw new Error('Lettore Excel non disponibile.');
    const wb = globalThis.XLSX.read(new Uint8Array(buffer), { type: 'array' });
    testo = testoFoglio(wb);
    if (eModuloIII(wb)) modulo3 = leggiModuloIII(wb);
  } else if (['txt', 'md', 'fountain', 'rtf', 'fdx', 'html', 'htm'].includes(est)) {
    testo = new TextDecoder('utf-8').decode(buffer);
    if (est === 'fdx' || est === 'html' || est === 'htm') testo = testo.replace(/<\/(Paragraph|p|div)>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    if (est === 'rtf') testo = testo.replace(/\\par[d]?/g, '\n').replace(/\{\\\*[^}]*\}/g, '').replace(/\\'[0-9a-f]{2}/gi, '?').replace(/\\[a-z]+-?\d* ?/gi, '').replace(/[{}]/g, '');
  } else if (est === 'doc') {
    avvisi.push('Il vecchio formato .doc non è leggibile: salva il file come PDF o DOCX e ricaricalo.');
  } else if (['jpg', 'jpeg', 'png', 'heic', 'tif', 'tiff'].includes(est)) {
    if (ESTENSIONI_IMMAGINE.includes(est)) scansione = true;
    avvisi.push(scansione ? 'Immagine: per leggerne il contenuto usa “Leggi la scansione con Claude”.' : 'Immagine: conta come allegato presente, ma il contenuto non viene letto.');
  } else {
    avvisi.push(`Formato .${est || '?'} non leggibile: conta solo come allegato presente.`);
  }
  testo = testo.replace(/\u0000/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{4,}/g, '\n\n\n').trim();
  return { testo, pagine, avvisi, modulo3, scansione };
}

export const ESTENSIONI_IMMAGINE = ['jpg', 'jpeg', 'png'];
const LATO_MASSIMO = 1568; // oltre questa misura Claude riduce comunque l'immagine

const inBase64 = (tela, qualita = 0.72) => tela.toDataURL('image/jpeg', qualita).split(',')[1];

/**
 * Pagine di un documento scansionato come immagini JPEG ({ tipo, dati in base64 }), pronte per essere lette da Claude.
 * Accetta PDF (una immagine per pagina) e fotografie JPG/PNG. Restituisce { immagini, pagine, troncato }.
 */
export async function immaginiScansione(file, { massimo = 30 } = {}) {
  const est = estensione(file.name);
  const tela = document.createElement('canvas');
  const immagini = [];
  if (est === 'pdf') {
    await assicura('pdfjsLib');
    const lib = globalThis.pdfjsLib;
    if (!lib) throw new Error('Lettore PDF non disponibile.');
    const pdf = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise;
    const quante = Math.min(pdf.numPages, massimo);
    for (let n = 1; n <= quante; n++) {
      const pagina = await pdf.getPage(n);
      const base = pagina.getViewport({ scale: 1 });
      const vista = pagina.getViewport({ scale: LATO_MASSIMO / Math.max(base.width, base.height) });
      tela.width = Math.round(vista.width); tela.height = Math.round(vista.height);
      const ctx = tela.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, tela.width, tela.height);
      await pagina.render({ canvasContext: ctx, viewport: vista }).promise;
      immagini.push({ tipo: 'image/jpeg', dati: inBase64(tela) });
    }
    const pagine = pdf.numPages;
    try { await pdf.destroy(); } catch { /* niente da liberare */ }
    return { immagini, pagine, troncato: pagine > quante };
  }
  if (ESTENSIONI_IMMAGINE.includes(est)) {
    const bitmap = await createImageBitmap(file);
    const scala = Math.min(1, LATO_MASSIMO / Math.max(bitmap.width, bitmap.height));
    tela.width = Math.round(bitmap.width * scala); tela.height = Math.round(bitmap.height * scala);
    tela.getContext('2d').drawImage(bitmap, 0, 0, tela.width, tela.height);
    return { immagini: [{ tipo: 'image/jpeg', dati: inBase64(tela, 0.8) }], pagine: 1, troncato: false };
  }
  throw new Error('Si possono leggere come scansione solo i PDF e le immagini JPG o PNG.');
}

// Apre un file Excel come workbook SheetJS (per gli importatori: preventivo, Master Budget).
export async function apriFoglio(file) {
  await assicura('XLSX');
  if (!globalThis.XLSX) throw new Error('Lettore Excel non disponibile.');
  return globalThis.XLSX.read(new Uint8Array(await file.arrayBuffer()), { type: 'array' });
}

export const byteLen = (s) => new TextEncoder().encode(s).length;

// Famiglie di criteri presenti in una sezione della griglia (vedi core/bandi/schema.js).
export const famiglieSezione = (sezione) => [...new Set((sezione?.criteri || []).filter((c) => c.tipo !== 'fasce' || c.giudizio).map((c) => c.famiglia).filter(Boolean))];

// Documenti che una sezione di valutazione deve leggere, nell'ordine dei tipi.
// «sezione» è la sezione della griglia (oggetto): i documenti si scelgono dalle famiglie dei suoi criteri, così la regola
// vale per qualunque bando. Con una stringa ('V' = verifica formale, oppure la lettera di una sezione) vale l'elenco fisso.
// Famiglie di criteri per cui la domanda serve anche ai commissari: nei bandi a modulo unico (FINDOM, piattaforme
// regionali) la domanda contiene bilanci, spese sul territorio, personale e struttura dell'impresa.
export const FAMIGLIE_DOMANDA = ['societa', 'bilancio', 'piano_finanziario', 'ricaduta_spesa', 'ricaduta_lavoro'];

/** I documenti che servono a una sezione. opzioni.domanda: la domanda (modulo1) va anche ai criteri di FAMIGLIE_DOMANDA. */
export function documentiPerSezione(documenti, sezione, opzioni = {}) {
  const ordine = TIPI.map((t) => t.id);
  const famiglie = typeof sezione === 'object' ? famiglieSezione(sezione) : [];
  const id = typeof sezione === 'object' ? sezione?.id : sezione;
  const famiglieTipo = (tipo) => (opzioni.domanda && tipo.id === 'modulo1' ? [...tipo.famiglie, ...FAMIGLIE_DOMANDA] : tipo.famiglie);
  const serve = (tipo) => (famiglie.length ? famiglieTipo(tipo).some((f) => famiglie.includes(f)) : tipo.sezioni.includes(id));
  return documenti
    .filter((d) => d.testo && serve(tipoPerId(d.tipo)))
    .sort((a, b) => ordine.indexOf(a.tipo) - ordine.indexOf(b.tipo));
}

export function blocchiDocumenti(documenti) {
  return documenti.map((d, i) => {
    const tipo = tipoPerId(d.tipo).nome;
    const nota = d.condensato ? ' — SCHEDA DI LETTURA: il testo integrale superava il limite, questa è una sintesi analitica con estratti' : '';
    return `=== DOCUMENTO ${i + 1} — ${tipo} — file «${d.nome}»${d.pagine ? ` — ${d.pagine} pagine` : ''}${nota} ===\n${d.condensato || d.testo}\n=== FINE DOCUMENTO ${i + 1} ===`;
  }).join('\n\n');
}
