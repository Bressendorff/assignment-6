import { useState } from "react";
import Person from "./Person";
import KnownForList from "./KnownForList";
import ImagesFor from "./ImagesFor";

function PersonList({people}) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const person = people[currentIndex];

    function updatePerson(newIndex) {
        if (newIndex < 0 || newIndex > people.length - 1) return;
        setCurrentIndex(newIndex);
    }

    return <>
      <Person id={person.id} person={person}/>
      <br/>
      <KnownForList person={person}/>
      <br/>
      <ImagesFor personId={person.id}/>
      <br/>
      <button disabled={currentIndex == 0 ? 'true' : ''} onClick={() => updatePerson(currentIndex - 1)}>Previous</button> <button disabled={currentIndex == people.length - 1 ? "true" : ""} onClick={() => updatePerson(currentIndex + 1)}>Next</button>
      </>  

}

export default PersonList