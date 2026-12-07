# EpiBooks

Esercizio EPICODE FS0326 · React (W9): catalogo di libri fantasy con ricerca, filtro per prezzo, ordinamenti e recensioni.

Cliccando la copertina di un libro si apre una finestra modale (`Modal` di React Bootstrap) con le recensioni: si possono leggere (GET), aggiungere (POST) ed eliminare (DELETE) tramite le API di striveschool-api.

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
