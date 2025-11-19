import KnownForMovieDetails from "./KnownForMovieDetails"

function KnownForList ({person}) {
    return <>{person.known_for.map(m => <div><KnownForMovieDetails key={m.id} movie={m}/><br/></div>)}</>
}

export default KnownForList