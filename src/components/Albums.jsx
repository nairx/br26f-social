import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../App";
import { useContext } from "react";
export default function Albums() {
  const { user } = useContext(AppContext);
  const [albums, setAlbums] = useState([]);
  const API = import.meta.env.VITE_API_URL;
  const fetchAlbums = async () => {
    const url = `${API}/albums/?userId=${user.id}`;
    // console.log(url)
    const res = await fetch(url);
    const data = await res.json();
    setAlbums(data);
  };
  useEffect(() => {
    fetchAlbums();
  }, []);
  return (
    <div>
        <h3>Albums of {user.name}</h3>
        <ol>
      {albums && albums.map((album) => <li key={album.id}>
     <Link to={`/photos/${album.id}`}>{album.title}</Link>   
        
        </li>)}
      </ol>
    </div>
  );
}
