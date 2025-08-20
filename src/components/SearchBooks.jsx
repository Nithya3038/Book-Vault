function SearchBooks({search,setSearch,sortby,setSortby}){
    return(
        <div>

        <input
        type="text"
        placeholder="Search by title or author..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}/>

        <select
        value={sortby}
        onChange={(e)=>setSortby(e.target.value)}>
          <option value="">Sort</option>
          <option value="title">Sort by Title</option>
          <option value="author">Sort by Author</option>
          <option value="rating">Sort by Rating</option>
        </select>

        </div>
    )
}
export default SearchBooks;