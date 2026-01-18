import React, { useEffect, useState } from 'react'
import { getDatabase, push, ref, set, onValue, remove, update } from "firebase/database";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { FaDeleteLeft } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";

const ToDoForm = () => {

    const [Task, SetTask] = useState("")
    const [list, SetList] = useState([])
    const [edit, SetEdit] = useState(false)
    const [udtValue, SetUdtValue] = useState("")
    const [udtId, SetUdtId] = useState("")

    const handleChange = (e) => {
        SetTask(e.target.value)

    }

    const notify = () => {
        Task == "" ?
            toast.error('please Enter your Task', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            }) :
            toast.success('your task is added', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
    }

    const handleClick = (e) => {
        e.preventDefault()
        if (Task == "") {
            notify()
        } else {
            const db = getDatabase();
            const TodoRef = push(ref(db, 'todos/'));
            set(TodoRef, {
                TodoName: Task
            }).then(() => {

                notify(),
                    SetTask("")
            }
            )

        }
    }

    useEffect(
        () => {
            const db = getDatabase();
            const ReadRef = ref(db, 'todos/');
            onValue(ReadRef, (snapshot) => {
                const Arr = []
                // const data = snapshot.val();
                snapshot.forEach((item) => {
                    Arr.push(
                        {
                            value: item.val(),
                            id: item.key
                        }
                        // item.val()
                    )
                }
                )
                SetList(Arr)
            });
        }, []
    )
    // console.log(list)

    // forEach ekhane object er data ke ekta ekta kore dhore thik jmn map method e map array er prottekta data ke dhore.


    const handleDlt = (TodoName) => {
        const db = getDatabase();
        const ReadRef = ref(db, 'todos/' + TodoName);
        remove(ReadRef).then(()=>{
            toast.success('your task is Deleted', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
        })
    }

    // ekahne object er key er maddhome data delete kora hocche.and se key ta amra forEach er maddhome peye jachi.
    // object akare je item.id ta pass korsi handledlt e sheta must lagbe remove er reference e.and shetai delete korbe oi specific data ...sheta variable er moddhe value call koreo dlt kora jabe abr id key keu call kore o kora jabe.
    // like : const handleDlt = (id) => {
    // const db = getDatabase();
    // const ReadRef = ref(db, 'todos/' + id);
    // remove(ReadRef)

    const handleEdit = (value,id) => {
        SetEdit(!edit)
        SetUdtId(id)
        SetUdtValue(value)
        
    }
    const handleUpdate = () => {
        const db = getDatabase();
        const TodoRef = ref(db, 'todos/' + udtId);
        update(TodoRef, {
            TodoName: udtValue
        }).then(() => {
            toast.success('task updated', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
            SetEdit(!edit);
            SetUdtValue("");
            SetUdtId("");
        })
    }




    return (
        <div>
            <div className='bg-red-800 w-full py-5 '>
                <h1 className='text-5xl text-amber-200 text-center animate__animated animate__backInDown'>Here your ToDo List</h1>
            </div>

            <form className="max-w-sm mx-auto mt-10 bg-red-800 py-12.5 px-7.5 rounded-2xl 
            shadow-xl/30 black animate__animated animate__zoomIn">
                <div className="mb-5">
                   {
                    edit ?
                    <label className="block mb-2.5 text-sm font-medium 
                    text-amber-200 text-heading">Update Your Task</label>
                    :
                    <label className="block mb-2.5 text-sm font-medium 
                    text-amber-200 text-heading">Enter Your Task</label>}
                   { 
                    edit ?
                    <input type="text" 
                    value={udtValue}  
                    className="bg-neutral-secondary-medium text-amber-200 border-purple-950 border-2 text-heading text-sm rounded-4xl block w-full px-3 py-2.5 shadow-xs placeholder:text-gray-300 outline-none "
                     placeholder="Update the Task " 
                     onChange={(e)=> SetUdtValue(e.target.value)}
                     />
                    :
                    <input 
                    type="text" 
                    value={Task} 
                    className="bg-neutral-secondary-medium text-amber-200 border-black border-2 text-heading text-sm rounded-4xl block w-full px-3 py-2.5 shadow-xs placeholder:text-gray-300 outline-none" 
                    placeholder="Enter the Task " 
                    onChange={handleChange} />
                    }
                </div>
                {
               edit ? 
                <button type='button'
                className="text-amber-200 block mx-auto bg-purple-950 box-border border border-transparent hover:bg-brand-strong focus:ring-2 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-3xl text-sm px-4 py-2.5 focus:outline-none" onClick={handleUpdate}>Update</button>
                :
                <button type='submit' className="text-amber-200 block mx-auto bg-black box-border border border-transparent hover:bg-brand-strong focus:ring-2 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-3xl text-sm px-4 py-2.5 focus:outline-none" onClick={handleClick}>Submit</button>

                }

                <ul class="w-full text-amber-200 text-sm font-medium text-heading bg-gray-800  rounded-xl mx-auto my-4">
                    {
                        list.map((item) => {
                            return (
                                <li class="w-full px-4 py-2 border-red-800 border-2 flex justify-between items-center ">
                                    {item.value.TodoName}

                             <div className='flex gap-3'>

                                    <button
                                        onClick={()=>handleEdit(item.value.TodoName,item.id)}
                                        type='button'
                                    >
                                        <FaEdit  className='text-green-300 text-2xl ' />
                                    </button>
                                    <button
                                        onClick={() => handleDlt(item.id)}
                                        type='button'
                                    >
                                        <FaDeleteLeft className='text-red-500 text-2xl ' />
                                    </button>
                             </div>
                                </li>
                            )
                        })
                    }
                </ul>

            </form>


        </div>
    )
}

export default ToDoForm
