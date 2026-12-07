// Unico punto del progetto in cui si leggono URL e token.
// Il token si inserisce nel file .env (vedi .env.example), mai nel codice.
// Vite legge .env solo all'avvio: dopo averlo modificato riavvia npm run dev.
// GET    COMMENTS_URL + asin -> recensioni di un libro
// POST   COMMENTS_URL        -> nuova recensione { comment, rate, elementId }
// DELETE COMMENTS_URL + _id  -> elimina una recensione
export const COMMENTS_URL =
	'https://striveschool-api.herokuapp.com/api/comments/';

export const TOKEN = import.meta.env.VITE_API_TOKEN;

export const authHeaders = () => ({
	Authorization: `Bearer ${TOKEN}`,
});
