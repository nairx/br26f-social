import React, { useEffect, useState } from "react";
import { AppContext } from "../App";
import { useContext } from "react";
export default function Todos() {
  const { user } = useContext(AppContext);
  const [todos, setTodos] = useState([]);
  const API = import.meta.env.VITE_API_URL;
  const fetchTodos = async () => {
    const url = `${API}/albums/?userId=${user.id}`;
    // console.log(url)
    const res = await fetch(url);
    const data = await res.json();
    setTodos(data);
  };
  useEffect(() => {
    fetchTodos();
  }, []);
  return (
    <div>
        <h3>Todos of {user.name}</h3>
        <ol>
      {todos && todos.map((todo) => <li key={todo.id}>{todo.title}</li>)}
      </ol>
    </div>
  );
}
