import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPaste, updateToPaste } from '../redux/pasteSlice';
import Paste from './Paste';




const Home = () => {
  const [title,setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setsearchParams] = useSearchParams();
  const pasteId= searchParams.get("pasteId");
  const dispatch = useDispatch();

  function createPaste(){
   
    // yaha par jitna data rahega usko yaha se hatake slice ko send kar de aur uske baad slice us data ko verify karega iska kaam abs send karna hai  
    const paste ={
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    }
   if(pasteId){


    //update aur dono he fn of create aur update slice k andar pade hue hai aur usko acess karne k liye dispatcher ki jarurat padegi


    dispatch( updateToPaste(paste) )
  
   }
   else{

    //create

    dispatch( addToPaste(paste));
   }

  //  after ceration of paste or update we want ki sab clear ho jaye text area aur title area 
setTitle('');
  setValue('');
  setsearchParams({});

  }


  return (
    <div>
       <div>
        <input 
        type="text" 
        value={title}
        placeholder='enter title here' 
        className='p-2 border-2 rounded w-92'
        onChange={(e)=>setTitle(e.target.value)}
        />
        <button
        className='rounded w-[200px] h-[43.2px] border-2 p-2  m-1.5 bg-amber-300 hover:bg-amber-400 '
        onClick={createPaste}
        > 
         {
          pasteId ? "Update My Paste" : "Create My Paste"
         }
        </button>
       </div>
       <div>
        <textarea
         value={value}
         placeholder='Enter Content Here'
         onChange={(e)=> setValue(e.target.value)}
         rows={20}
         className='min-w-xl p-8 rounded-l mt-5 rounded-[5px] border-black border-2 '
        />
       </div>
    </div>
  )
}

export default Home
