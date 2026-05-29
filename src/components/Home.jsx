import React, { useEffect, useState } from "react";
import { AppContext } from "../App";
import { useContext } from "react";
export default function Home() {
  const { user } = useContext(AppContext);
  const [posts, setPosts] = useState([]);
  const API = import.meta.env.VITE_API_URL;
  const fetchPosts = async () => {
    const url = `${API}/posts/?userId=${user.id}`;
    // console.log(url)
    const res = await fetch(url);
    const data = await res.json();
    setPosts(data);
  };
  useEffect(() => {
    fetchPosts();
  }, []);
  return (
    <div>
        <h3>Posts by {user.name}</h3>
        <ol>
      {posts && posts.map((post) => <li key={post.id}>{post.title}</li>)}
      </ol>
    </div>
  );
}
