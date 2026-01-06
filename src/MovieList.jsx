import withFetch from "./withFetch";

const MoviesList = (props) => {
    const { movies } = props ;
    console.log(movies, 'movies');
    return <>
        <h2>MoviesList</h2>
        {
            <ul>
                {movies.map((movie, index) => (
                    <li key={index}>
                        <img src={movie.poster} alt={movie.title}></img>
                        <span>{movie.title}</span>
                    </li>
                ))}
            </ul>
        }
    </>
}

const HOC = withFetch(MoviesList);

export default HOC;