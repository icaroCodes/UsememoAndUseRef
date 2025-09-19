import {useState, useRef} from 'react'


function Clicador() {

    const [cliquesVisiveis, setCliquesVisiveis] = useState(0)
    const contadorOculto = useRef(0)


    function handClique() {
        contadorOculto.current += 1

        setCliquesVisiveis(c => c + 1)

        console.log(`Total de cliques (oculto): ${contadorOculto.current}`)
    }


    return(
        <div>
            <h2>Comparando UseState x UseRef</h2>

            <button onClick={handClique}>Não clique</button>

            <div>
                <p>UseState: ${cliquesVisiveis}</p>
                <p>UseRef: ${contadorOculto.current}</p>
            </div>
        </div>
    )
}

export default Clicador