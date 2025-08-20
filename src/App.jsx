import {useState} from 'react';
import {toast,Toaster} from 'react-hot-toast';
import BookForm from './components/BookForm';
import SearchBooks from './components/SearchBooks';
import BookItem from './components/BookItem';
import BookModal from './components/BookModal';

function App(){
  const [books,setbooks]=useState([]);
  const [form,setForm]=useState({
    title:"", author:"", genre:"Fiction", rating:""
  })
  const [editId, setEditId] = useState(null);
  const [search, setSearch]= useState("");
  const[sortby, setSortby]= useState("");

  const [selectedBook, setSelectedBook]=useState('');

  const handleSubmit=(e)=>{
    e.preventDefault();
    if(!form.title || !form.author){
      toast.error("Title & Author is required");
      return;
    }
    if (form.rating &&(form.rating < 1 || form.rating > 5)) {
      toast.error("Rating must be between 1 and 5");
      return;
    }
     const duplicate = books.some(
      (book, index) =>
        book.title.toLowerCase()=== form.title.toLowerCase() &&
        book.author.toLowerCase() ===form.author.toLowerCase() &&
        index !== editId 
    );
    if (duplicate) {
      toast.error("This book already exists!");
      return;
    }

    if (editId !== null){
      const updated=[...books];
      updated[editId]=form;
      setbooks(updated);
      setEditId(null);
    }else{
      setbooks([...books,form]);
    }
    setForm({title:"", author:"", genre:"Fiction", rating:""});
  }

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  }

  const handleEdit=(index)=>{
    setForm(books[index]);
    setEditId(index);
  };

  const handleDelete=(index)=>{
    if(window.confirm("Do you want to Delete this books?")){
    setbooks(books.filter((__,i)=>i!==index));
    toast.success("Book Deleted");
    }
  }

  const filteredBooks=books.filter((b)=>
    b.title.toLowerCase().includes(search.toLowerCase())|| b.author.toLowerCase().includes(search.toLowerCase()))
  .sort((a,b)=>{
    if (sortby === "title") return a.title.localeCompare(b.title);
    if (sortby === "author") return a.author.localeCompare(b.author);
    if (sortby === "rating") return b.rating - a.rating;
    return 0;
    });

    return(
      <div className="bg-purple-100 min-h-screen p-6">
        <h1 className="text-4xl font-bold text-purple-800 text-center tracking-wide mb-6">BookVault</h1>
        <div className="max-w-3xl mx-auto space-y-6">
        <BookForm
        form={form}
        editId={editId}
        handleChange={handleChange}
        handleSubmit={handleSubmit}/>

        <SearchBooks
        search={search}
        setSearch={setSearch}
        sortby={sortby}
        setSortby={setSortby}/>

        <ul>
          {filteredBooks.map((book,index)=>(
            <BookItem
            key={index}
            book={book}
            index={index}
            onView={setSelectedBook}
            onEdit={handleEdit}
            onDelete={handleDelete}/>
          ))}
        </ul>
        </div>
        <BookModal book={selectedBook} onClose={()=> setSelectedBook(null)} />
        <Toaster position="top-right" reverseOrder={false} />
      </div>
    )  
}
export default App;