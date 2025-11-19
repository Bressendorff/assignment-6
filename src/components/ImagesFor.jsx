import { useState, useEffect } from "react";

function ImagesFor({personId}) {
    const [images, setImages] = useState(null);
      const [loading, setLoading] = useState(true);
    
      useEffect(() => {
        const url = 'https://api.themoviedb.org/3/person/'+ personId +'/images';    
        const options = {
          method: "GET",
          headers: {
            accept: "application/json",
            Authorization: "Bearer " + import.meta.env.VITE_AUTH_TOKEN,
          },
        };
    
        fetch(url, options)
          .then((res) => res.json())
          .then((json) => {
            setImages(json.profiles);
            setLoading(false);
          })
          .catch((err) => {
            console.error(err);
            setLoading(false);
          });
      }, [personId]);
    
      if (loading) return <>Loading images...</>;
    
      if (!images || images.length == 0) return <>No images</>;

    return images.map(p => <img style={{marginRight: 10}} src={'https://image.tmdb.org/t/p/w45' + p.file_path}></img>)
}

export default ImagesFor