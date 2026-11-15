// src/components/ProjectBasePage.jsx
import { useEffect } from "react";
import Nav from "./Nav";
import ProjectIntro from "./ProjectIntro";
import BackButton from "./BackButton";
import Footer from "../sections/Footer";
import Divider from "./Divider";

function ProjectBasePage({ title, image, tools, cinematic=true, children }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
        <Nav />
        <BackButton />
        <ProjectIntro image={image} title={title} tools={tools} cinematic={cinematic} />
        {children}
        <Divider />
        <Footer />
    </>
  );
}

export default ProjectBasePage;
