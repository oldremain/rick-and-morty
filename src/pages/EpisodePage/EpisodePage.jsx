import { Fragment } from "react";
import { useFetchData } from "../../hooks/useFetchData";

export const EpisodePage = () => {
  const { data, info, nextPage, prevPage } = useFetchData(
    "https://rickandmortyapi.com/api/episode"
  );

  return (
    <div className="pageContainer">
      <h1 className={"pageTitle"}>EpisodePage</h1>
      {data.length &&
        data.map((episode) => (
          <Fragment key={episode.id}>
            <ul>
              <li>
                Эпизод: <b>{episode.episode}</b>
              </li>
              <li>
                Название эпизода: <b>{episode.name}</b>
              </li>
              <li>
                Дата выхода эпизода в эфир: <b>{episode.air_date}</b>
              </li>
              <li>
                Список персонажей, которые были замечены в эпизоде:{" "}
                <b>{episode.characters.length}</b>
              </li>
            </ul>
            <hr />
          </Fragment>
        ))}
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
    </div>
  );
};
