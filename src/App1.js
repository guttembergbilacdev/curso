
import React from 'react';
import { BemVindo, Container, Head, Titulo } from './Styled';


function App1() {
    return (
         <Container>
            <Head>
                 <Titulo>Projeto Styled</Titulo>            
            </Head>

            <BemVindo cor= "0000ff" tamanho= "35px">
               Bem Vindo ao Sistema
            </BemVindo>
         </Container>
         
      );
}
export default App1;

/*
<div className='container'>

            <header className='header'>
               
               <h1 className='titulo' Projeto Styled>Bem Vindo ao Sistema</h1>
            </header>
         </div>
         */