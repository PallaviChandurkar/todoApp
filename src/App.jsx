import { useEffect, useRef, useState } from "react";
import Card from "./components/Card";
import axios from "axios";
import Loader from "./components/Loader";
import { SignedIn, SignedOut, SignInButton, UserButton, useUser, useAuth } from '@clerk/clerk-react';
import Intro from "./components/Intro";
const firebaseurl = 'https://todo-react-b4e03-default-rtdb.asia-southeast1.firebasedatabase.app/'

function App() {
  const userTask = useRef(null);
  const [todos,setTodos] = useState([]);
  const [formstatus,setFormStatus] = useState(false);
  let { user } = useUser();
  let { isSignedIn } = useAuth();

  const handleSubmit = () => {
    setFormStatus(true);
    let task = userTask.current.value;
    axios.post(`${firebaseurl}todos.json`,{
      title: task,
      createdBy: user.fullName
    }).then(()=>{
        setFormStatus(false);
        fetchTodos();
    })
    userTask.current.value = "";
  }

  const fetchTodos = () => {
    axios.get(`${firebaseurl}todos.json`).then(todos=>{
      let tempTodos = [];
      for(let key in todos.data){
        let todo = {
          id:key,
          ...todos.data[key]
        }
        tempTodos.push(todo);
      }
      setTodos(tempTodos);
    })
  }

  function handleDelete(id){
    axios.delete(`${firebaseurl}todos/${id}.json`).then(()=>{
      fetchTodos();
    })
  }

  useEffect(()=>{
    fetchTodos();
  },[]);

  return (
    <>
    <div className="border-b-2 border-b-neutral-300">
      <div className="w-[900px] my-5 mx-auto flex justify-between">
         <div className="">
            <h1 className="text-lg">todo-list</h1>
         </div>
          <div className="">
                <header>
                 <SignedIn>
                    <UserButton />
                 </SignedIn>
                 <SignedOut>
                    <SignInButton />
                 </SignedOut> 
                </header>
          </div>
      </div>
      </div>
      <SignedIn>
      <div className='w-[500px] mx-auto my-10'>
        <p className='my-2 text-xl'>Manage your tasks <span className='text-neutral-500'>@{isSignedIn ? user?.fullName : ""}</span></p>
        <input ref={userTask} className='py-2 px-4 border-2 w-full border-neutral-300 rounded-lg focus:outline-none' type="text" placeholder='Enter the task' />
        <button onClick={handleSubmit} className='py-2 px-4 bg-neutral-200 text-neutral-700 rounded-lg mt-2 cursor-pointer flex justify-center items-center gap-3'>Add task {formstatus ? <Loader/> : ""}</button>
        <div className="my-10">
          {todos.filter(todo => isSignedIn ? todo.createdBy == user.fullName : true).map((todo)=> <Card handleDelete={handleDelete} key={todo.id} id={todo.id} title={todo.title} />)}
        </div>
      </div>
      </SignedIn> 
      <SignedOut>
        <Intro />
      </SignedOut>
    </>
  )
}

export default App;
