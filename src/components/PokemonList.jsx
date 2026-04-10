import React from "react";

const PokemonList = ({ pokemon }) => {
  return (
    <div>
      {pokemon.map((p, index) => (
        <div key={index}>
          <h3>{p}</h3>
        </div>
      ))}
    </div>
  );
};

export default PokemonList;
