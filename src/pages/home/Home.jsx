import Blogs from "../blogs/Blogs";
import Banner from "./Banner";
import Categories from "./Categories";
import DealsSactions from "./DealsSactions";
import Features from "./Features";
import TrendingProducts from "./TrendingProducts";
import Trends from "./Trends";

const Home = () => {
  return (
    <>
      <Banner />
      <Categories />
      <Trends />
      <TrendingProducts />
      <DealsSactions />
      <Features />
      <Blogs />
    </>
  );
};

export default Home;
