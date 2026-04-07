import styled from "styled-components";
import { assets } from "../assets/Images/Assets";
import { motion } from "framer-motion";

const Section = styled.section`
  width: 100%;
  padding: 4rem 2%;
  background-color: ${props => props.theme.body};
`;

const Title = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #3e4152;
  margin-bottom: 2rem;
  padding-left: 2%;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const Tile = styled(motion.div)`
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;

  img {
    width: 100%;
    aspect-ratio: 1 / 1.3;
    object-fit: cover;
    border-radius: 4px;
    transition: transform 0.3s ease;
  }

  h3 {
    margin-top: 1rem;
    font-size: 0.9rem;
    font-weight: 700;
    text-align: center;
    color: ${props => props.theme.text};
  }

  span {
    font-size: 0.8rem;
    color: ${props => props.theme.primary};
    font-weight: 700;
  }

  &:hover {
    img {
      transform: scale(1.02);
    }
  }
`;

const defaultCategories = [
  { img: assets.img_1, title: "Casual Wear", discount: "40-70% OFF" },
  { img: assets.img_2, title: "Ethnic Style", discount: "50-80% OFF" },
  { img: assets.img_3, title: "Active Wear", discount: "UP TO 60% OFF" },
  { img: assets.img_4, title: "Western Wear", discount: "MIN. 50% OFF" },
  { img: assets.img_5, title: "Accessories", discount: "FLAT 40% OFF" },
  { img: assets.img_6, title: "Footwear", discount: "40-70% OFF" },
];

const CategoryTiles = ({ categories = defaultCategories, title = "Deals of the Day" }) => {
  return (
    <Section>
      <Title>{title}</Title>
      <Grid>
        {categories.map((cat, index) => (
          <Tile
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <img src={cat.img} alt={cat.title} />
            <h3>{cat.title}</h3>
            <span>{cat.discount}</span>
          </Tile>
        ))}
      </Grid>
    </Section>
  );
};

export default CategoryTiles;
