import axios from "axios";
import { useState, useEffect } from "react";

export function useFetchData(url) {
  const [data, setData] = useState([]);

  const [info, setInfo] = useState({
    count: 0,
    pages: 0,
    next: null,
    prev: null,
  });

  const [error, setError] = useState(null);

  const fetchData = (url) => {
    axios
      .get(url)
      .then((res) => {
        setData(res.data.results);
        setInfo(res.data.info);
        setError(null);
      })
      .catch((e) => {
        setError(e.response.data.error);
      });
  };

  const nextPage = () => {
    fetchData(info.next);
  };

  const prevPage = () => {
    fetchData(info.prev);
  };

  useEffect(() => {
    fetchData(url);
  }, [url]);

  return { data, info, error, nextPage, prevPage };
}
