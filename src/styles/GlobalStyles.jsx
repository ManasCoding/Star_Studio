import { createGlobalStyle } from "styled-components";
import "@fontsource/kaushan-script";
import "@fontsource/sirin-stencil";
import "@fontsource/inter"; // Added Inter font support

const GlobalStyles = createGlobalStyle`

*,*::before, *::after {
    margin: 0;
    padding: 0;
}

body{
    font-family: "Inter", sans-serif; // Switched to Inter for Myntra aesthetic
    overflow-x: hidden;
    background-color: ${props => props.theme.body};
    color: ${props => props.theme.text};
}

h1,h2,h3,h4,h5,h6 {
    margin: 0;
    padding: 0;
}

a {
    color: inherit;
    text-decoration: none;
}

`;
export default GlobalStyles;
