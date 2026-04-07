import "locomotive-scroll/dist/locomotive-scroll.min.css";

import { LocomotiveScrollProvider } from "react-locomotive-scroll";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "styled-components";
import { useEffect, useRef, useState } from "react";
import GlobalStyles from "./styles/GlobalStyles";
import Home from "./sections/Home";
import About from "./sections/About";
import Shop from "./sections/Shop";
import ScrollTriggerProxy from "./components/ScrollTriggerProxy";
import { light } from "./styles/Themes";
import Banner from "./sections/Banner";
import NewArrival from "./sections/NewArrival";
import Footer from "./sections/Footer";
import Loader from "./components/Loader";

function App() {
  const containerRef = useRef(null);
  const [containerMounted, setContainerMounted] = useState(false);
  const [loaded, setLoaded] = useState(true);

  // Mark container as ready after first paint so LocomotiveScrollProvider
  // always receives a valid DOM ref on its first useEffect run.
  useEffect(() => {
    if (containerRef.current) {
      setContainerMounted(true);
    }
  }, []);

  useEffect(() => {
    const handleLoading = () => setLoaded(false);
    window.addEventListener("load", handleLoading);
    return () => window.removeEventListener("load", handleLoading);
  }, []);

  return (
    <>
      <ThemeProvider theme={light}>
        <GlobalStyles />
        {/* Render the scroll container first so containerRef is populated */}
        <main className="app" data-scroll-container ref={containerRef}>
          {containerMounted && (
            <LocomotiveScrollProvider
              options={{
                smooth: true,
                smartphone: { smooth: true },
                tablet: { smooth: true },
              }}
              watch={[]}
              containerRef={containerRef}
            >
              <AnimatePresence>{!loaded ? null : <Loader />}</AnimatePresence>
              <ScrollTriggerProxy />
              <Home />
              <About />
              <Shop />
              <Banner />
              <NewArrival />
              <Footer />
            </LocomotiveScrollProvider>
          )}
        </main>
      </ThemeProvider>
    </>
  );
}

export default App;
