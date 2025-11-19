import { useState, useEffect } from "react";
import Person from "./components/Person";

function App() {
  const [people, setPeople] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const url =
      "https://api.themoviedb.org/3/search/person?query=spielberg&include_adult=false&language=en-US&page=1";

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
        setPeople(json.results);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <>Loading...</>;

  if (!people) return <>No results</>;

  return (
    <>
      {people.map((p) => (
        <Person key={p.id} person={p} />
      ))}
    </>
  );
}

export default App