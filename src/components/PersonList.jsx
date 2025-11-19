import { useState } from "react";
import Person from "./Person";

function PersonList({people}) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [person, setPerson] = useState(people[currentIndex]);

    function updatePerson(newIndex) {
        console.log(newIndex)
        if (newIndex < 0 || newIndex > people.length - 1) return;
        setCurrentIndex(newIndex);
        setPerson(people[currentIndex]);
    }

    return <>
      <Person id={person.id} person={person}/>
      <br/>
      <button disabled={currentIndex == 0 ? 'true' : ''} onClick={() => updatePerson(currentIndex - 1)}>Previous</button> <button disabled={currentIndex == people.length - 1 ? "true" : ""} onClick={() => updatePerson(currentIndex + 1)}>Next</button>
      </>  

}

export default PersonList