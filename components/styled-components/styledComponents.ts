import styled from "styled-components";


export const StyledMain = styled.main`
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
`;

export const Card = styled.section`
    width: 360px;
    padding: 32px;
    background-color: white;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    text-align: center;
`;

export const Button = styled.a`
    background-color: #24292f;
    color: white;
    padding: 10px 18px;
    border-radius: 8px;
    text-decoration: none;
`;
