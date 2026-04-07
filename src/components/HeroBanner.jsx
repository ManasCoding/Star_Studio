import styled from "styled-components";
import { assets } from "../assets/Images/Assets";

const Section = styled.section`
  width: 100%;
  margin-top: 80px; // Height of NavBar
  position: relative;
  overflow: hidden;
`;

const BannerWrapper = styled.div`
  width: 100%;
  aspect-ratio: 16 / 7;
  background-color: ${props => props.theme.grey};
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Content = styled.div`
  position: absolute;
  top: 50%;
  left: 10%;
  transform: translateY(-50%);
  color: #fff;
  text-shadow: 2px 2px 10px rgba(0,0,0,0.5);

  h1 {
    font-size: 4rem;
    font-weight: 900;
    text-transform: uppercase;
    line-height: 1;
  }

  p {
    font-size: 1.5rem;
    margin: 1rem 0;
  }

  button {
    padding: 1rem 2rem;
    background-color: ${props => props.theme.primary};
    color: #fff;
    border: none;
    font-weight: 700;
    text-transform: uppercase;
    cursor: pointer;
    transition: transform 0.2s;

    &:hover {
      transform: scale(1.05);
    }
  }

  @media (max-width: 768px) {
    h1 { font-size: 2rem; }
    p { font-size: 1rem; }
  }
`;

const HeroBanner = () => {
  return (
    <Section>
      <BannerWrapper>
        <img src={assets.img_11} alt="Hero Banner" />
        <Content>
          <h1>Flat 50% OFF</h1>
          <p>On all premium collections</p>
          <button>Shop Now</button>
        </Content>
      </BannerWrapper>
    </Section>
  );
};

export default HeroBanner;
