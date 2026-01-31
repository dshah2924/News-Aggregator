import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "./NewsSlider.css";
import NewsCard from "./Newscard";
import { Article } from "./SampleData";

interface Props {
  articles: Article[];
}

const NewsSlider: React.FC<Props> = ({ articles }) => {
  return (
    <div className="slider-wrapper">
      <Swiper spaceBetween={20} slidesPerView={"auto"}>
        {articles.map((a, i) => (
          <SwiperSlide key={i} style={{ width: "640px" }}>
            <NewsCard article={a} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
export default NewsSlider;