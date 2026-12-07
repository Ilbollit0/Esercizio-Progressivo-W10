import { ListGroup } from 'react-bootstrap';
import SingleComment from './SingleComment';

// Componente a funzione: riceve le recensioni e la funzione per eliminarle
const CommentList = ({ comments, onDelete }) => {
	return (
		<ListGroup as='ul' className='mb-3'>
			{comments.map((comment) => (
				<SingleComment
					key={comment._id}
					comment={comment}
					onDelete={onDelete}
				/>
			))}
		</ListGroup>
	);
};

export default CommentList;
