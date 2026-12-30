import { Link } from "react-router-dom";
import FlowingMenu from "../components/FlowingMenu";
import Navbar from "../components/NavBar";
import transition from "../components/Transition";
import "./Home.css";

const menuItems = [
  {
    link: "/about",
    text: "SUTHA",
    image: "https://picsum.photos/600/400?random=1",
  },
  {
    link: "/projects",
    text: "PROJECTS",
    image: "https://picsum.photos/600/400?random=2",
  },
  {
    link: "/skills",
    text: "SKILLS",
    image: "https://picsum.photos/600/400?random=3",
  },
  {
    link: "/contact",
    text: "CONTACT",
    image: "https://picsum.photos/600/400?random=4",
  },
];

const Home = () => {
  return (
    <div className="page">
      <Navbar showHome={false} />
      <FlowingMenu items={menuItems} />
      <Link to="/card" className="home-card-link">
        Business card →
      </Link>
    </div>
  );
};

export default transition(Home);
