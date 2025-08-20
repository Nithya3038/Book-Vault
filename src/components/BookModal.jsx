function BookModal({book,onClose}){
  if(!book) return null;
  return (
    <div>
      <div>
        <h2>{book.title}</h2>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Genre:</strong> {book.genre}</p>
        <p><strong>Rating:</strong> ⭐{book.rating}</p>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
export default BookModal;
