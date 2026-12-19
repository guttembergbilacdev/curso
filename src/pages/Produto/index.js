
//importa o useParams, que lê o parâmetros da URL
import { useParams  } from "react-router-dom";

//Importa o Link, mas ele NÃO é usado aqui (é o aviso amarelo)
import { Link } from "react-router-dom";

//Cria e exporta o componente
export default function Produto(){
    //pega o "ID" da URL
    const {id} = useParams();

    //o que o componente desenha na tela
    return(
        <div>
            <h1>Grade de Produto</h1> <br/>

            <span>Produto Selecionado:{id} </span>
        </div>
    );
}
