import "./Botoncito.css"
import axios from 'axios';
import React, { useState, useEffect } from 'react';

const Botoncito = ({text = "Botoncito"}) => {
    
    return <button children = "Botoncito">{text}</button>;
};




function ShowCharacter() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const response = await axios.get('https://rickandmortyapi.com/api/character');
        setCharacters(response.data.results); 
      } catch (error) {
        console.error('Error al obtener los personajes:', error);
      }
    };

    fetchCharacters();
  }, []); 

  return (
    <div>
      <h1>Personajes de Rick y Morty</h1>
      <div>
        {characters.map((character) => (
          <div key={character.id} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
            <img src={character.image} alt={character.name} style={{ width: '150px' }} />
            <p><strong>Nombre:</strong> {character.name}</p>
            <p><strong>Especie:</strong> {character.species}</p>
            <p><strong>Estado:</strong> {character.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShowCharacter;

export {Botoncito};