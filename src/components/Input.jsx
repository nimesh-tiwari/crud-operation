import React, { useState, useEffect } from "react";
import { addPost, updatePost } from "../api/PostApi";


const Input = ({ data, setData, editingPost, setEditingPost }) => {
  const [input, setInput] = useState({
    title: "",
    body: "",
  });

  useEffect(() => {
    if (editingPost) {
      setInput({
        title: editingPost.title,
        body: editingPost.body,
      });
    }
  }, [editingPost]);

  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setInput((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const addPostData = async()=>{
     const res = await addPost(input)
    try {
      if(res.status===201){
        setData([...data,res.data])
        setInput({title:"",body:"",})
      }
      
    } catch (error) {
      
    }
     
  }

  const editPostData = async()=>{
    const res = await updatePost(editingPost.id, input)
    try {
      if(res.status===200){
        const updatedData = data.map((curPost) => {
          return curPost.id === editingPost.id ? res.data : curPost;
        });
        setData(updatedData);
        setInput({title:"",body:"",});
        setEditingPost(null);
      }
      
    } catch (error) {
      console.log(error)
    }
  }

  const handleForm = async (e) => {
    e.preventDefault();
    if(editingPost){
      editPostData();
    } else {
      addPostData();
    }
  };

  return (
    <form
      className=" p-3 h-auto w-auto bg-gray-800 flex justify-center items-center gap-5 flex-col md:flex-row"
      onSubmit={handleForm}
    >
      <input
        type="text"
        placeholder="TITLE"
        className="py-2 px-5 bg-white rounded-xs "
        value={input.title}
        onChange={handleInput}
        name="title"
      />
      <input
        type="text"
        placeholder="BODY"
        className="py-2 px-5 bg-white rounded-xs "
        value={input.body}
        name="body"
        onChange={handleInput}
      />
      <button className=" text-sm px-6 rounded-xs py-2 bg-green-500 ">
        {editingPost ? "EDIT" : "ADD"}
      </button>
    </form>
  );
};

export default Input;
