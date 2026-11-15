// src/pages/PortfolioPage.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import SideNav from "../components/SideNav";
import Landing from "../sections/Landing";
import Featured from "../sections/Featured";
import Projects from "../sections/Projects";
import MLProjects from "../sections/MLProjects";
import Divider from "../components/Divider";

import Nav from "../components/Nav";
import Footer from "../sections/Footer";

function PortfolioPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [hash]);

  return (
    <>
        <Nav />
        <SideNav />
        <Landing />
        <Featured />
        <Divider />

        <MLProjects />
        <Divider />
        
        <Projects />
        <Divider />

        <Footer />
    </>
  );
}

export default PortfolioPage;
