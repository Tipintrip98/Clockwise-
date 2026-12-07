---
name: valutazione-lazio-next-generation
description: Valuta un dossier per l'avviso Regione Lazio «Lazio Next Generation» (opere a basso costo, fase A automatica e fase B a giudizio) e calcola contributo, premialità e cumulo. Da usare quando si chiede di valutare o simulare una domanda Lazio Next Generation o un bando Lazio low budget.
---

# Valutare un dossier su Lazio Next Generation

La griglia è in `bandi/dati/lazio-next-generation-2026.json` (fonti: Allegato A dell'avviso, D.D. G13701 del 7 ottobre 2026, e chiarimenti G13879). Leggila dal file.

## Metodo

1. **Fase A (max 50, minimo 20): si calcola dai moduli.** Giornate di lavorazione nel Lazio e fuori Roma, scene ambientate nel Lazio, spesa territoriale: i numeri sono nel piano di lavorazione (Allegato E) e nel piano finanziario (Allegato D), nei campi compilati del modulo.
2. **Fase B (max 50, minimo 30; A 20 · B 14 · C 8 · D 8): a giudizio.** Idonei con almeno 60 punti totali.
3. **Contributo.** 20% dei costi ammissibili territoriali per la finzione (25% opere prime e seconde, documentari, animazione, corti) più 7% forfettario; premialità +3% (almeno 40% delle giornate fuori Roma), +3% (almeno 50% della spesa presso imprese del Lazio), +2% sostenibilità; massimo 30%; massimali per fascia di costo. Ricalcola e confronta con l'importo chiesto nell'Allegato A e D.
4. **Cumulo (art. 8) e intensità di aiuto:** somma tax credit, selettivi MiC e contributo regionale sul costo dell'opera.
5. **Requisiti:** una sola domanda per impresa unica; non sono ammissibili spese verso parti correlate, ma un legame tra imprese va affermato solo se un documento lo prova (vedi `lettura-dossier-bando`).
6. **Coerenza tra moduli:** titolo, date di riprese e di consegna, costi e contributo devono coincidere tra Allegati A, D, E e piano dei costi; le date incoerenti sono errori materiali da correggere, non cause di esclusione.

## Esito reale noto

Primo esito noto della finestra 2026: un lungometraggio di finzione stimato intorno a 70 ha avuto meno di 60 (non idoneo). La Fase A era vicina al massimo territoriale, quindi la Fase B è stata giudicata intorno a metà del massimo. La prassi del catalogo e un caso incorporato in `app/js/core/apprendimento.js` portano questo metro nelle simulazioni. Se di un esito si conosce solo il totale, ricostruisci la Fase A dalla Tabella A (è automatica) e attribuisci il resto alla Fase B; nel programma: Report › «Prova con un punteggio reale» › «Conosci solo il totale?».

## Che cosa consegnare

Punteggio di fase A calcolato, fase B stimata con forbice, esito rispetto ai minimi e ai 60 punti, contributo ricalcolato con le premialità, cumulo, incoerenze da correggere prima dell'invio.
