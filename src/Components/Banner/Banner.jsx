import React, { useState, useEffect } from "react";
import { Play, Info } from "lucide-react";
import styles from "./Banner.module.css";
import NetflixBannerLogo from "../../assets/image/logo.png";
import movieInstance from "../../Utility/movieInstance";
import requests from "../../Utility/requestUrls";


const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
function Banner() {
  const [bannerImage, setBannerImage] = useState({});

  useEffect(() => {
    async function fetchBannerImage(params) {
      const request = await movieInstance.get(requests.fetchNetflixOriginals);
      console.log(request.data.results[0]);
      setBannerImage(
        request.data.results[
          Math.floor(Math.random() * request.data.results.length - 1)
        ],
      );
    }
    fetchBannerImage();
  }, []);
 
  function truncateString(str, num) {
    if (str?.length > num) {
      return str.slice(0, num) + "...";
    } else {
      return str;
    }
  }




  return (
    <div className={styles.Banner}
      style={{
        backgroundSize: "cover",
        backgroundImage: `url("https://image.tmdb.org/t/p/original/${bannerImage?.backdrop_path}")`,
        backgroundPosition: "center center",
      }}
    >
      <div className={styles.contents}>
        {/* netflix image */}
        <img
          className={styles.logoImg}
          src={NetflixBannerLogo}
          alt="Netflix logo"
        />
        {/* title */}
        <h1 className={styles.title} >{bannerImage?.name || bannerImage?.title}</h1>
        {/* description */}
        <h1 className={styles.description}>
          {truncateString(bannerImage?.overview, 150)}
        </h1>
        {/* buttons */}

        <div className={styles.banner_buttons}>
          <button className={styles.button}>
            <Play size={20} />
            Play
          </button>
          <button className={styles.button}>
            <Info size={20} />
            My List
          </button>
        </div>
      </div>
      {/* fading */}
      <div className={styles.bannerFadeBottom}></div>
    </div>
  );
}

export default Banner;
