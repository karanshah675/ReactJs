import "./Product.css"
import Discript from "./Discript"
function Product({ title, idx }) {
    let dis = [["nice mouse with 800dpi", "5 programable buttons"], ["nice mouse with 800dpi", "5 programable buttons"], ["nice mouse with 800dpi", "5 programable buttons"]]
    return (
        <div className="Product">
            <p>{title}</p>
            <p>
                {dis[idx].map((e) => <li>{e}</li>)}
            </p>
        </div>
    )
}

export default Product