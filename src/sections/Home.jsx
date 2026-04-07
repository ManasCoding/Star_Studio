import styled from "styled-components";
import NavBar from "../components/NavBar";
import HeroBanner from "../components/HeroBanner";
import CategoryTiles from "../components/CategoryTiles";

const Section = styled.section`
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  background-color: ${props => props.theme.body};
`;

function Home() {
  return (
    <Section id="home">
      <NavBar />
      <HeroBanner />
      <CategoryTiles />
      {/* Additional category grids could go here */}
      <CategoryTiles /> 
    </Section>
  );
}

export default Home;
