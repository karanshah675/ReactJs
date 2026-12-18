import { useState } from "react"
import './App.css'
export default function LudoGame() {
    let [moves, setMoves] = useState({ blue: 0, green: 0, red: 0, yellow: 0 })

    function updateValue(color) {
        setMoves((newMove) => {
            return { ...newMove, [color]: newMove[color] + 1 }
        })
    }
 
    return (
        <>
            <p>Ludo Game</p>
            <div className="">
                <p>count : {moves.blue}</p>
                <button className="counter" onClick={() => updateValue("blue")} style={{backgroundColor:"blue",color:"white"}}>+1</button>
            </div>
            <div className="">
                <p>count :  {moves.red}</p>
                <button onClick={() => updateValue("red")} className="counter" style={{backgroundColor:"red",color:"black"}}>+1</button>
            </div>
            <div className="">
                <p>count :  {moves.yellow}</p>
                <button onClick={() => updateValue("yellow")} style={{backgroundColor:"yellow",color:"black"}} className="counter">+1</button>
            </div>
            <div className="">
                <p>count :  {moves.green}</p>
                <button onClick={() => updateValue("green")} style={{backgroundColor:"green",color:"black"}} className="counter">+1</button>
            </div>
        </>
    )
}