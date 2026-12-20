
import styled from "styled-components";

export const Container = styled.div`
display: flex;
flex-direction: column;
width: 100%;
height: 500px;
`;

export const Head = styled.header`
width: 100%;
height: 70px;
display: flex;
background-color: brown;
justify-content: center;
align-items: center;
`;

export const Titulo = styled.h1`
font-size: 25px;
color: #00ff00;
`;

export const BemVindo = styled.h1`
font-size: ${props => `${props.tamanho}px`};
color: ${props => `#${props.cor}`};
`;


/*
.container {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 500%;
}

.header {
    width: 100%;
    height: 70px;
    background-color: brown;
    justify-content: center;
    align-items: center;
    display: flex;
}

.titulo {
    color: white;
    font-size: 35px;
}
    */