import { useState } from "react";
export default function LikeButton() {
    let [likeCount, setLikeCount] = useState(true)
    function likeCliked() {
        setLikeCount(!likeCount)
    }
    let styles = {color : "red"}
    return (
        <p onClick={likeCliked}>

       { likeCount ? <i className="fa-regular fa-heart"></i> : <i className="fa-solid fa-heart" style={styles}></i>}
        
        </p>
    )
}