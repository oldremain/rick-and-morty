import { Fragment } from "react";
import { useFetchData } from "../../hooks/useFetchData";

export const LocationPage = () => {
  const { data, info, nextPage, prevPage } = useFetchData(
    "https://rickandmortyapi.com/api/location"
  );

  return (
    <div className="pageContainer">
      <h1 className={"pageTitle"}>LocationPage</h1>
      {data.length &&
        data.map((location) => (
          <Fragment key={location.id}>
            <ul>
              <li>
                Название локации: <b>{location.name}</b>
              </li>
              <li>
                Тип локации: <b>{location.type}</b>
              </li>
              <li>
                Измерение, в котором находится местоположение:{" "}
                <b>{location.dimension}</b>
              </li>
              <li>
                Количество персонажей, которых видели в данной локации:{" "}
                <b>{location.residents.length}</b>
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
