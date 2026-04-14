import { useState, useEffect } from "react";
import { getMovies } from "../services/fakeMovieService";
import { getGenres } from "../services/fakeGenreService";
import Like from "../components/atoms/heart";
import ListGroup from "../components/atoms/listGroup";
import Pagination from "../components/atoms/pagination";
import './styles.scss';

const Movie = () => {

  

    const movies = getMovies();
    const genres = [{_id:'', name: "All Genres"}, ...getGenres()];
    const [allMovies, setAllMovies] = useState(movies);
    const [pageSize, setPageSize] = useState(3);
    const count = movies.length;


  useEffect(() => { 
        console.log("I am like componentDidMunt", movies);
    }, []
    )

    const onDelete = (movie) => {
        const updatedMovies = allMovies.filter(m => m._id !== movie._id);
        setAllMovies(updatedMovies);
    }
    const onHandleLike = (movie) => {
        const movies = [...allMovies];
        const index = movies.indexOf(movie);
        movies[index] = { ...movies[index] };
        movies[index].isLiked = !movies[index].isLiked;
        setAllMovies(movies);
    }
    const handlePageChange = () => {
        console.log("Page is Changes...")
    }
    const handleGenreSelect = () => {
        console.log("Genre is Selected...")
    }


    return (
        <div className="movies">

            {/* <ul>{allMovies.map(_id => <li key={_id}>{_id.title}</li>)}</ul>
            {allMovies.length === 0 ? (
                <p>No movies available</p>
            ) : (
                <p>
                    <span style={{ color: "red", fontWeight: "bold" }}>
                        {allMovies.length}
                    </span>{" "}
                    Movies available
                </p>
            )} */}
            <div className="movies-left"><ListGroup 
            items= {genres} 
            onItemSelect={handleGenreSelect} 
            textProperty ="name"
            valueProperty = "_id"
            />

            </div>
            <div className="movies-right">

                <hr></hr>
                <h1>Movies</h1>
                <hr></hr>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Rental Rate</th>
                            <th>Genre</th>
                            <th>In Stock</th>
                            <th>Favorite</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {allMovies.map((mov) => (
                            <tr key={mov._id}>
                                <td>{mov.title}</td>
                                <td>{mov.dailyRentalRate}</td>
                                <td>{mov.genre.name}</td>
                                <td>{mov.numberInStock}</td>
                                <td><Like liked={mov.isLiked} onClick={() => onHandleLike(mov)} /></td>
                                <td><button className='dlt-btn' onClick={() => onDelete(mov)}>Delete</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Pagination itemsCount={count} pageSize={pageSize} onPaageChange={handlePageChange} />
            </div>

        </div>
    );
}

export default Movie;
