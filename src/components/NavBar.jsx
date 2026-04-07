import { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { useLocomotiveScroll } from "react-locomotive-scroll";
import { Link } from "react-router-dom";

const NavContainer = styled(motion.div)`
  width: 100%;
  height: 80px;
  background-color: ${props => props.theme.body};
  color: ${props => props.theme.text};
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 4%;
  box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.05);

  @media (max-width: 1024px) {
    padding: 0 2%;
  }
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 1024px) {
    gap: 1rem;
  }
`;

const LogoContainer = styled(Link)`
  display: flex;
  align-items: center;
  cursor: pointer;
  
  svg {
    width: 40px;
    height: 40px;
    fill: ${props => props.theme.primary};
  }

  span {
    font-size: 1.2rem;
    font-weight: 700;
    margin-left: 0.5rem;
    color: ${props => props.theme.text};
    letter-spacing: 1px;
    text-transform: uppercase;
  }
`;

const NavLinks = styled.ul`
  display: flex;
  list-style: none;
  gap: 1.5rem;

  @media (max-width: 850px) {
    display: none;
  }
`;

const NavLink = styled.li`
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
  padding: 28px 0;
  border-bottom: 4px solid transparent;
  transition: border-bottom 0.2s ease;

  &:hover {
    border-bottom: 4px solid ${props => props.theme.primary};
  }
`;

const Center = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  max-width: 500px;
  margin: 0 2rem;

  @media (max-width: 640px) {
    display: none;
  }
`;

const SearchBar = styled.div`
  width: 100%;
  position: relative;
  
  input {
    width: 100%;
    padding: 10px 15px 10px 45px;
    background-color: ${props => props.theme.grey};
    border: 1px solid transparent;
    border-radius: 4px;
    font-size: 0.9rem;
    outline: none;

    &:focus {
      border: 1px solid #d4d5d9;
      background-color: #fff;
    }
  }

  &::before {
    content: "🔍";
    position: absolute;
    left: 15px;
    top: 50%;
    transform: translateY(-50%);
    opacity: 0.5;
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const IconItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  
  span {
    font-size: 0.7rem;
    font-weight: 700;
    margin-top: 4px;
  }

  svg {
    width: 20px;
    height: 20px;
    opacity: 0.8;
  }
`;

function NavBar() {
  const { scroll } = useLocomotiveScroll();

  const handleScroll = (id) => {
    let elem = document.querySelector(id);
    if (scroll) {
      scroll.scrollTo(elem, {
        offset: "0",
        duration: "1000",
      });
    }
  };

  return (
    <NavContainer
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Left>
        <LogoContainer to="/">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2Z" />
          </svg>
          <span>Star</span>
        </LogoContainer>
        <NavLinks>
          <NavLink onClick={() => handleScroll("#home")}>Men</NavLink>
          <NavLink onClick={() => handleScroll("#home")}>Women</NavLink>
          <NavLink onClick={() => handleScroll("#home")}>Kids</NavLink>
          <NavLink onClick={() => handleScroll("#shop")}>Home & Living</NavLink>
          <NavLink onClick={() => handleScroll("#shop")}>Beauty</NavLink>
        </NavLinks>
      </Left>

      <Center>
        <SearchBar>
          <input type="text" placeholder="Search for products, brands and more" />
        </SearchBar>
      </Center>

      <Right>
        <IconItem>
           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
           <span>Profile</span>
        </IconItem>
        <IconItem>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
          <span>Wishlist</span>
        </IconItem>
        <IconItem>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <span>Bag</span>
        </IconItem>
      </Right>
    </NavContainer>
  );
}

export default NavBar;
