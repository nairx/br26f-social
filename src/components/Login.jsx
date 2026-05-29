import React from "react";
import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../App";
export default function Login() {
  const [users, setUsers] = useState([]);
  const API = import.meta.env.VITE_API_URL;
  const { user, setUser } = useContext(AppContext);
  const Navigate = useNavigate();
  const fetchUsers = async () => {
    const url = `${API}/users`;
    const res = await fetch(url);
    const data = await res.json();
    setUsers(data);
  };
  const handleChange = (id) => {
    setUser(users.find((item) => item.id === Number(id)));
    Navigate("/home");
  };
  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    <div>
      <select onChange={(e) => handleChange(e.target.value)}>
        {users &&
          users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
      </select>
    </div>
  );
}
