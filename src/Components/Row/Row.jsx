import React from "react";
import Card from "../Card/Card";
import styles from "./Row.module.css";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

function Row({ title, movies }) {
  return (
    <div className={styles.row}>
      <h2 className={styles.rowTitle}>{title}</h2>

      <div className={styles.rowContainer}>
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={5.8}
        >
          {movies?.map((movie) => (
            <SwiperSlide key={movie?.id}>
              <Card movie={movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default Row;
