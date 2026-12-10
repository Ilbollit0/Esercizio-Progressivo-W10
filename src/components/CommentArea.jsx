import { TOKEN } from '../config';
import { useComments } from '../hooks/useComments';
import CommentList from './CommentList';
import AddComment from './AddComment';
import Loading from './Loading';
import ErrorAlert from './ErrorAlert';

// Componente a funzione: stato, fetch e lifecycle stanno nell'hook useComments
const CommentArea = ({ asin }) => {
	// Gli hook vanno chiamati sempre, prima di qualsiasi return
	const { comments, isLoading, fetchError, reload, deleteComment } =
		useComments(asin);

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
			<CommentList comments={comments} onDelete={deleteComment} />
			{/* key={asin}: cambiando libro AddComment riparte con il modulo vuoto */}
			<AddComment key={asin} asin={asin} onAdded={reload} />
		</div>
	);
};

export default CommentArea;
