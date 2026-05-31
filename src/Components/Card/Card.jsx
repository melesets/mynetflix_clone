import React from "react";
import styles from "./Card.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircle } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
function Card({ movie }) {
  let genres = ["Adventure", "Action", "Thriller"];

  return (
    <div className={styles.cardWrapper}>
      {/* poster image */}
      <img
        className={styles.poster}
        src={movie?.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : ""}
        alt="poster image"
      />

      {/* hover card */}
      <div className={styles.hoverCard}>
        {/* img */}
        <img
          className={styles.hoverImage}
          src={
            movie?.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : ""
          }
          alt="hover image"
        />
        {/* badge */}
        <div className={styles.badge}>Recently added</div>
        {/* button row */}
        <div className={styles.buttonsRow}>
          <FaCirclePlay
            className={styles.circleButtonPlay}
            color="white"
            size={36}
          />
          <BsPlusCircle
            className={styles.circleButton}
            color="white"
            size={36}
          />
          <GoCheckCircle
            className={styles.circleButton}
            color="white"
            size={36}
          />
          <div className={styles.circleButtonSmall}>
            <IoIosArrowDropdownCircle size={36} color="white" />
          </div>
        </div>
        {/* metadata row */}
        <div className={styles.metaRow}>
          <span className={styles.textHighlight}>
            {movie?.matureRating || "U/A 16+"}
          </span>
          <span className={styles.textHighlight}>
            {movie?.category || "Movie"}
          </span>
          <span className={styles.tag}>{movie?.quality || "HD"}</span>
        </div>

        {/* genres */}
        <div className={styles.genres}>
          {(movie?.genres || genres).map((g, index) => (
            <span key={index} className={styles.genreItem}>
              {g}
              {index < (movie?.genres || genres).length - 1 && (
                <span className={styles.dot}>•</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Card;
