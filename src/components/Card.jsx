import { useState } from "react";
import { MdDelete } from "react-icons/md";
import Loader from "./Loader";

const Card = ({title,handleDelete,id}) => {
  const [deleteStatus,setDeleteStatus] = useState(false);

  function handleDeleteClick(){
    setDeleteStatus(true);
    handleDelete(id);
  }

  return (
    <>
       <div className="w-[500px] my-5 py-2 px-4 rounded-lg border-2 border-neutral-300 flex justify-between">
            <p>{title}</p>
            <div onClick={handleDeleteClick} className="text-2xl text-red-800 cursor-pointer">{deleteStatus ? <Loader/> : <MdDelete />}</div>
       </div>
    </>
  )
}

export default Card;