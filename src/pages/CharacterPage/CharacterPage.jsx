import { useState } from "react";
import { Link } from "react-router";
import { useFetchData } from "../../hooks/useFetchData";
import s from "./CharacterPage.module.css";

export const CharacterPage = () => {
  const [url, setUrl] = useState("https://rickandmortyapi.com/api/character");

  const { data, info, error, nextPage, prevPage } = useFetchData(url);

  const searchHandler = (event) => {
    const value = event.currentTarget.value.trim();

    setUrl(
      `https://rickandmortyapi.com/api/character${
        value ? "?name=" + value : ""
      } `
    );
  };

  return (
    <div className="pageContainer">
      <h1 className="pageTitle">CharacterPage</h1>
      <input
        type="search"
        className={s.search}
        onChange={searchHandler}
        placeholder="Search..."
      />
      {error && <div className="errorMessage">{error}</div>}
      {!error && data.length && (
        <>
          {
            <div className={s.characters}>
              {data.map((character) => {
                return (
                  <div key={character.id} className={s.character}>
                    <Link
                      to={`/characters/${character.id}`}
                      className={s.characterLink}
                    >
                      {character.name}
                    </Link>
                    <img
                      src={character.image}
                      alt={`${character.name} avatar`}
                    />
                  </div>
                );
              })}
            </div>
          }
          <div className="buttonContainer">
            <button
              className="linkButton"
              disabled={info.prev === null}
              onClick={prevPage}
            >
              Назад
            </button>
            <button
              className="linkButton"
              disabled={info.next === null}
              onClick={nextPage}
            >
              Вперед
            </button>
          </div>
        </>
      )}
    </div>
  );
};
