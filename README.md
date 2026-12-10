# EpiBooks

Esercizio progressivo EPICODE FS0326 · React (W9 → W10): catalogo di libri fantasy con ricerca, filtro per prezzo, ordinamenti e recensioni.

Le recensioni si possono leggere (GET), aggiungere (POST) ed eliminare (DELETE) tramite le API di striveschool-api.

## W10-D1 · Miglioriamo EpiBooks

- **Recensioni sempre visibili:** la modale non c'è più. La griglia dei libri occupa 8 colonne, la sezione recensioni le altre 4 e da tablet in su resta ferma (`position: sticky`) mentre si scorre.
- **Elevazione dello stato:** `AllTheBooks` e `CommentArea` sono fratelli, quindi l'`asin` del libro selezionato sta nello stato di `App`. `App` passa `onSelect` alla griglia (`SingleBook` la chiama al click sulla copertina) e `asin` a `CommentArea`. Il libro selezionato ha il bordo rosso; un secondo click lo deseleziona.
- **`componentDidUpdate`:** `CommentArea` ora resta sempre montata, quindi `componentDidMount` non basta più. In `componentDidUpdate(prevProps)` le recensioni si ricaricano solo se `prevProps.asin !== this.props.asin`. Senza questa condizione ogni `setState` della fetch provocherebbe un nuovo aggiornamento e quindi un loop infinito.
- **Salvataggio sul libro giusto:** `AddComment` riceve l'`asin` selezionato e lo usa come `elementId` della POST. Con `key={asin}` React crea un modulo nuovo e vuoto per ogni libro.
- **Cambio di libro a metà richiesta:** la GET precedente viene annullata con `AbortController`, e una recensione salvata per il libro di prima non viene aggiunta alla lista del nuovo.

## W10-D2 · React Hooks

Tutti i componenti a classe (`App`, `AllTheBooks`, `CommentArea`, `AddComment`) sono diventati componenti a funzione, con le stesse funzionalità.

- **`useState`** per libro selezionato, tema, filtri, ordinamento e modulo della recensione. Gli aggiornamenti che dipendono dal valore precedente sono in forma funzionale (`setFilters((prev) => ...)`).
- **`useEffect`** nell'hook personalizzato `hooks/useComments.js`: sostituisce `componentDidMount`, `componentDidUpdate` e `componentWillUnmount`. Le dipendenze `[asin, version]` fanno il confronto con il valore precedente al posto di `prevProps`. La cleanup annulla la richiesta con `AbortController`, e in sviluppo StrictMode esegue l'effetto due volte (la prima richiesta viene annullata).
- **`reload()`**: dopo una POST incrementa `version`, che è tra le dipendenze, e le recensioni si ricaricano.
- **`useContext`**: `ThemeContext` porta tema chiaro/scuro (Bootstrap 5.3 `data-bs-theme`) alla navbar senza passarlo di props in props.

## Avvio

```bash
npm install
npm run dev
```

## Variabili d'ambiente

Copia `.env.example` in `.env` e inserisci il token, poi **riavvia** `npm run dev` (Vite legge `.env` solo all'avvio):

- `VITE_API_TOKEN`: il tuo token personale di striveschool-api (https://striveschool-api.herokuapp.com/)

Il file `.env` è nel `.gitignore`: non va mai caricato su Git.

## Script

- `npm run dev`: server di sviluppo su http://localhost:5173
- `npm run build`: build di produzione in `dist/`
- `npm run preview`: anteprima della build
- `npm run lint`: controllo del codice con oxlint
