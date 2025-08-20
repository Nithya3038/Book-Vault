function BookForm({form,editId,handleChange, handleSubmit}){
    return(
        <form onSubmit={handleSubmit}
        className="bg-white p-4 rounded-lg shadow space-y-4">
            <div>
                <label>Book-Title</label>
                <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}/>
            </div>

            <div>
                <label>Book-Author</label>
                <input type="text"
                name="author"
                value={form.author}
                onChange={handleChange}/>
            </div>

            <div>
                <label>Book-Genre</label>
                <select
                 value={form.genre}
                 onChange={(e)=>setForm({...form, genre: e.target.value })}>
                    <option>Fiction</option>
                    <option>Non-Fiction</option>
                    <option>Sci-Fi</option>
                </select>
            </div>

            <div>
                <label>Rating</label>
                <input type="number"
                name="rating"
                value={form.rating}
                onChange={handleChange}/>
            </div>

            <button type="submit">{editId!==null? "Update Book" : "Add Book"}</button>
        </form>
    )
}
export default BookForm;