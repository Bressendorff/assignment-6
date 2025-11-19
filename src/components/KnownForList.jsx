import KnownForMovieDetails from "./KnownForMovieDetails"

function KnownForList ({person}) {
    return <>{person.known_for.filter(m => m.media_type == "movie").map(m => <div><KnownForMovieDetails key={m.id} movie={m}/><br/></div>)}</>
}

export default KnownForList