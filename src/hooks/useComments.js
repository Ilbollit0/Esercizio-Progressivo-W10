import { useEffect, useState } from 'react';
import { COMMENTS_URL, authHeaders } from '../config';

// Hook personalizzato: stato + effetto per le recensioni di un libro.
// Prende il posto di componentDidMount + componentDidUpdate + componentWillUnmount
// della vecchia CommentArea a classe.
export const useComments = (asin) => {
	const [comments, setComments] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);
	const [version, setVersion] = useState(0); // reload() la incrementa

	// Parte al primo render e ogni volta che cambia una dipendenza:
	// è il confronto "prevProps.asin !== this.props.asin" fatto da React
	useEffect(() => {
		if (!asin) return; // nessun libro selezionato: niente fetch

		const controller = new AbortController();

		const getComments = async () => {
			setComments([]); // non mostrare le recensioni del libro prima
			setIsLoading(true);
			setFetchError(null);
			try {
				const response = await fetch(COMMENTS_URL + asin, {
					headers: authHeaders(),
					signal: controller.signal,
				});
				if (!response.ok) throw new Error(`HTTP ${response.status}`);
				setComments(await response.json());
			} catch (err) {
				if (err.name !== 'AbortError') setFetchError(err.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};
		getComments();

		// Cleanup: parte prima del prossimo effetto (cambio libro) o allo smontaggio.
		// Annulla la richiesta vecchia, così una risposta in ritardo non
		// sovrascrive le recensioni del libro nuovo. In sviluppo StrictMode
		// esegue l'effetto due volte: la prima richiesta viene annullata qui.
		return () => controller.abort();
	}, [asin, version]);

	// Dopo una POST: ricarica le recensioni del libro selezionato adesso
	const reload = () => setVersion((v) => v + 1);

	// EXTRA - DELETE: elimina una recensione senza ricaricare tutto
	const deleteComment = async (commentId) => {
		setFetchError(null);
		try {
			const response = await fetch(COMMENTS_URL + commentId, {
				method: 'DELETE',
				headers: authHeaders(),
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			setComments((prev) => prev.filter((c) => c._id !== commentId));
		} catch (err) {
			setFetchError(`Cancellazione non riuscita: ${err.message}`);
		}
	};

	return { comments, isLoading, fetchError, reload, deleteComment };
};
