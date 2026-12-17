import { useState } from "react";

export default function CountVar() {
    let [count,setCount] = useState(0)
    function incCount() {
        setCount(count+1)
    }
    return (
        <> 
            <h4>{count}</h4>
            <button onClick={incCount}>Increse</button>
        </>
    )
}