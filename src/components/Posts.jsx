import React, { useEffect, useState } from "react";

import { getPost } from "../api/PostApi";
import Post from "./Post";
import Input from "./Input";

const Posts = () => {
  const [data, setData] = useState([]);
  const [editingPost, setEditingPost] = useState(null);

  const getPostData = async () => {
    const res = await getPost();
    setData(res.data);
  };
  useEffect(() => {
    getPostData();
  }, []);

  return (
    <div className="h-auto w-full flex flex-col justify-center items-center gap-5 bg-gray-950 pt-5">
      <Input data={data} setData = {setData} editingPost={editingPost} setEditingPost={setEditingPost}/>
      <ol className=" h-full w-full bg-gray-950 flex flex-wrap gap-8 justify-center items-center">
        {data.map((curElem) => {
          return <Post key={curElem.id} curElem = {curElem} data = {data} setData = {setData} setEditingPost={setEditingPost}/>
        })}
      </ol>
      </div>
    
  );
};

export default Posts;
