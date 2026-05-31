import React, { useState, useEffect } from "react";
import Row from "../Row/Row";
import styles from "./RowList.module.css";
import movieInstance from "../../Utility/movieInstance";
import requests from "../../Utility/requestUrls";

function RowList() {
  const [movies, setMovies] = useState({
    trending: [],
    netflixOriginals: [],
    topRated: [],
    action: [],
    comedy: [],
    horror: [],
    romance: [],
    documentaries: [],
  });

    useEffect(() => {
      fetchMovies();
    }, []);
  const fetchMovies = async () => {
    try {
      const [
        trendingResponse,
        netflixOriginalsResponse,
        topRatedResponse,
        actionResponse,
        comedyResponse,
        horrorResponse,
        romanceResponse,
        documentariesResponse,
      ] = await Promise.all([
        movieInstance.get(requests.fetchTrending),
        movieInstance.get(requests.fetchNetflixOriginals),
        movieInstance.get(requests.fetchTopRatedMovies),
        movieInstance.get(requests.fetchActionMovies),
        movieInstance.get(requests.fetchComedyMovies),
        movieInstance.get(requests.fetchHorrorMovies),
        movieInstance.get(requests.fetchRomanceMovies),
        movieInstance.get(requests.fetchDocumentaries),
      ]);

      setMovies({
        trending: trendingResponse.data.results,
        netflixOriginals: netflixOriginalsResponse.data.results,
        topRated: topRatedResponse.data.results,
        action: actionResponse.data.results,
        comedy: comedyResponse.data.results,
        horror: horrorResponse.data.results,
        romance: romanceResponse.data.results,
        documentaries: documentariesResponse.data.results,
      });
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  return (
    
    <div className={styles.rowList}>
      <Row title="Trending Now" movies={movies.trending} />
      <Row title="Top Rated" movies={movies.topRated} />
      <Row title="Action Movies" movies={movies.action} />
      <Row title="Comedy Movies" movies={movies.comedy} />
      <Row title="Horror Movies" movies={movies.horror} />
      <Row title="Romance Movies" movies={movies.romance} />
      <Row title="Documentaries" movies={movies.documentaries } />
    </div>
  );
}

export default RowList;
