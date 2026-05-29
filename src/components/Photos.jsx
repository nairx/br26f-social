import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
export default function Photos() {
  const API = import.meta.env.VITE_API_URL;
  const [photos,setPhotos] = useState([])
  const { id } = useParams();
  const fetchPhotos = async () => {
    const url = `${API}/photos/?albumId=${id}`;
    const res = await fetch(url)
    const data = await res.json()
    setPhotos(data)
  };
  useEffect(()=>{
    fetchPhotos()
  },[])
  return <div>
    <h3>Photos of Album Id {id}</h3>
    {photos && photos.map(photo=>(
        <div id={photo.id}>
            <img src={photo.thumbnailUrl} alt={photo.thumbnailUrl} />
            <h3>{photo.title}</h3>
        </div>
    ))}
  </div>;
}
