import React from "react";
import { AppContext } from "../App";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
export default function Logout() {
  const { user, setUser } = useContext(AppContext);
  const Navigate = useNavigate();
  setUser({});
  Navigate("/");
  return <div>Logout</div>;
}
