import React, { useEffect, useState } from "react";
import axios from "axios";
import PokemonList from "./components/PokemonList";
import Pagination from "./components/Pagination";

const App = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPageUrl, setCurrentPageUrl] = useState(
    "https://pokeapi.co/api/v2/pokemon"
  );
  const [nextPageUrl, setNextPageUrl] = useState();
  const [prevPageUrl, setPrevPageUrl] = useState();

  useEffect(() => {
    let cancle;
    setLoading(true);
    axios
      .get(currentPageUrl, {
        cancelToken: new axios.CancelToken((c) => (cancle = c)),
      })
      .then((response) => {
        setPokemon(response.data.results.map((p) => p.name));
        setLoading(false);
        setNextPageUrl(response.data.next);
        setPrevPageUrl(response.data.previous);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
    return () => {
      cancle();
    };
  }, [currentPageUrl]);

  return (
    <>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <h1>Pokemon List</h1>
          <PokemonList pokemon={pokemon} />
        </div>
      )}
      {prevPageUrl && (
        <Pagination
          text="Previous"
          onClick={() => setCurrentPageUrl(prevPageUrl)}
        />
      )}
      {nextPageUrl && (
        <Pagination
          text="Next"
          onClick={() => setCurrentPageUrl(nextPageUrl)}
        />
      )}
    </>
  );
};

export default App;
