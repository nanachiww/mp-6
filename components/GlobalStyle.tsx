import { createGlobalStyle } from "styled-components";


const GlobalStyle = createGlobalStyle`
    * {
        margin: 0;
        box-sizing: border-box;
    }

    body {
        font-family: sans-serif;
        background-color: #f6f8fa;
    }
`;

export default GlobalStyle;
