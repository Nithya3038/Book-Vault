import {FaEye,FaEdit, FaTrash} from 'react-icons/fa';

function BookItem({book,index, onView, onEdit, onDelete}){
    return(
           <li className="bg-white p-4 rounded-xl shadow flex justify-between items-center hover:shadow-lg transition">
          <span>
            <span className="font-bold text-lg">{book.title}</span> by{" "}
            <span className="italic">{book.author}</span> <br/>
            <span className="text-sm text-gray-500">{book.genre} ⭐ {book.rating}
              </span>
            </span>

          <div className="space-x-2 flex">
            <button onClick={()=>onView(book)}><FaEye/></button>
            <button onClick={()=>onEdit(index)}><FaEdit/></button>
            <button onClick={()=>onDelete(index)}><FaTrash/></button>
          </div>
          </li> 
    )
}
export default BookItem;