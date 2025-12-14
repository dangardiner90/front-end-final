// This is the API data fetch component
// It fetches data from a public API, in this case is SWAPI, a Star Wars API
// It displays the names of characters available in the API in the form of a simple list
// Error handling is implemented in case the data cannot be fetched for whatever reason, and displays a message for the user
// It also utilizes usestate in order to display a loading message as a placeholder while the data is being fetched 
import { useEffect, useState } from "react";

const SwapiCharacters = () => {
  const [characters, setCharacters] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://swapi.dev/api/people/")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error fetching data from API");
        }
        return res.json();
      })
      .then((data) => {
        setCharacters(data.results);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h1 className="text-2xl text-black font-bold mb-4">
        Star Wars Characters (SWAPI)
      </h1>

      {loading && <p className="text-black">Loading characters...</p>}

      {error && <p className="text-red-600">Error: {error}</p>}

      {!loading && !error && (
        <ul className="list-disc text-black ml-6 space-y-1">
          {characters.map((character, index) => (
            <li key={index}>{character.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SwapiCharacters;
