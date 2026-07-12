import React from 'react'
import { deletePost } from '../api/PostApi'



const Post = ({curElem,data,setData,setEditingPost}) => {
    const {id,title,body} = curElem
    const handleDeletePost = async(id) =>{
      try {
        const res = await deletePost(id)
        console.log(id)
        if(res.status===200){
        const updatedData = data.filter((curPost)=>{

          return curPost.id !== id;

        })
        setData(updatedData)
        }
      } catch (error) {
        console.log(error)
      }
        
        
        
        
        
    }

    const handleEdit = (post) => {
      setEditingPost(post);
      
    }
   
    

  return (
    <li className='h-70 w-120 text-white bg-gray-900
    text-md flex flex-col p-3 justify-evenly gap-2 border-l-2 border-white font-semibold'>
        <p>{id}</p>
        <h1>Title: {title}</h1>
        <h1>News: {body}</h1>
        <div className='flex gap-2'>
        <button className='py-0.5 px-4 bg-green-500  text-gray-900 rounded-xs cursor-pointer' onClick={()=>handleEdit(curElem)}>EDIT</button>
        <button className='py-0.5 px-4 bg-red-600 rounded-xs text-gray-900 cursor-pointer' onClick={()=>{handleDeletePost(id)}}>DELETE</button>
        </div>
    </li>
  )
}

export default Post
