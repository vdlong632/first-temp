// import Header from "../../layout/header/Header";
import Banner from "./sections/Banner";
import Brands from "./sections/Brands";
import Features from "./sections/Features";
import Rewards from "./sections/Rewards";
import Cta from "./sections/Cta";
import Slider from "./sections/Slider";
import Invitation from "./sections/Invitation";
import Blog from "./sections/Blog";
import Download from "./sections/Download";


const Home = () => {
    return (
        <>
            <Banner />
            <Brands />
            <Features />
            <Rewards />
            <Cta />
            <Slider />
            <Invitation />
            <Blog />
            <Download />
        </>
    )
}
export default Home;