import { useState } from "react"

export default function LudoGame() {
    let [moves, setMoves] = useState({ blue: 0, green: 0, red: 0, yellow: 0 })

    function updateValue(v) {

        
        setMoves((newMove) => {
            return { ...newMove, v: newMove.blue + 1 }
        })
    }
    return (
        <>
            <p>Ludo Game</p>
            <div className="">
                <p>count : {moves.blue}</p>
                <button className="blue" onClick={updateValue}>+1</button>
            </div>
            <div className="">
                <p>count : 0</p>
                <button>+1</button>
            </div>
            <div className="">
                <p>count : 0</p>
                <button>+1</button>
            </div>
            <div className="">
                <p>count : 0</p>
                <button>+1</button>
            </div>
        </>
    )
}