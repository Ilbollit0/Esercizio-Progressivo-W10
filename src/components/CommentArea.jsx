import { Component } from 'react';
import { COMMENTS_URL, TOKEN, authHeaders } from '../config';
import CommentList from './CommentList';
import AddComment from './AddComment';
import Loading from './Loading';
import ErrorAlert from './ErrorAlert';

class CommentArea extends Component {
	state = {
		comments: [],
		isLoading: false,
		fetchError: null,
	};

	controller = null; // Per annullare la richiesta se il component viene smontato

	// GET: recensioni del libro selezionato
	getComments = async () => {
		this.controller?.abort();
		this.controller = new AbortController();
		const { signal } = this.controller;

		// comments: [] → durante il caricamento non restano quelle del libro prima
		this.setState({ comments: [], isLoading: true, fetchError: null });

		try {
			const response = await fetch(COMMENTS_URL + this.props.asin, {
				headers: authHeaders(),
				signal,
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			this.setState({ comments: await response.json() });
		} catch (err) {
			if (err.name !== 'AbortError')
				this.setState({ fetchError: err.message });
		} finally {
			if (!signal.aborted) this.setState({ isLoading: false });
		}
	};

	// Dopo una POST riuscita aggiungo la recensione senza mutare lo stato.
	// Se nel frattempo è stato selezionato un altro libro la ignoro:
	// appartiene al libro di prima e non va mostrata in questa lista.
	addComment = (newComment) => {
		if (newComment.elementId !== this.props.asin) return;
		this.setState((prevState) => ({
			comments: [...prevState.comments, newComment],
		}));
	};

	// EXTRA - DELETE: elimina una recensione
	deleteComment = async (commentId) => {
		this.setState({ fetchError: null });
		try {
			const response = await fetch(COMMENTS_URL + commentId, {
				method: 'DELETE',
				headers: authHeaders(),
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			this.setState((prevState) => ({
				comments: prevState.comments.filter((c) => c._id !== commentId),
			}));
		} catch (err) {
			this.setState({
				fetchError: `Cancellazione non riuscita: ${err.message}`,
			});
		}
	};

	// Ora CommentArea resta sempre montata: componentDidMount parte una sola
	// volta, all'avvio, quando di solito nessun libro è ancora selezionato
	componentDidMount() {
		if (this.props.asin) this.getComments();
	}

	// Parte a ogni aggiornamento (anche dopo ogni setState di questo componente).
	// La condizione su prevProps è fondamentale: senza, getComments farebbe
	// setState → nuovo componentDidUpdate → nuova fetch → ... loop infinito
	componentDidUpdate(prevProps) {
		if (prevProps.asin !== this.props.asin) {
			if (this.props.asin) {
				this.getComments(); // nuovo libro: carico le sue recensioni
			} else {
				// libro deselezionato: render mostra il messaggio iniziale,
				// basta annullare un'eventuale richiesta ancora in corso
				this.controller?.abort();
			}
		}
	}

	componentWillUnmount() {
		this.controller?.abort();
	}

	render() {
		const { comments, isLoading, fetchError } = this.state;
		const { asin } = this.props;

		if (!TOKEN) {
			return (
				<ErrorAlert message='manca VITE_API_TOKEN nel file .env (poi riavvia npm run dev)' />
			);
		}

		if (!asin) {
			return (
				<div>
					<h6>Recensioni</h6>
					<p className='small text-secondary'>
						Clicca sulla copertina di un libro per vedere e scrivere le
						recensioni.
					</p>
				</div>
			);
		}

		return (
			<div>
				<h6>Recensioni</h6>
				{isLoading && <Loading />}
				{fetchError && <ErrorAlert message={fetchError} />}
				{!isLoading && !fetchError && comments.length === 0 && (
					<p className='small text-secondary'>
						Nessuna recensione: scrivi la prima!
					</p>
				)}
				<CommentList
					comments={comments}
					onDelete={this.deleteComment}
				/>
				{/* L'asin selezionato arriva fino ad AddComment per la POST.
				    key={asin}: un modulo nuovo e vuoto per ogni libro */}
				<AddComment key={asin} asin={asin} onAdded={this.addComment} />
			</div>
		);
	}
}

export default CommentArea;
