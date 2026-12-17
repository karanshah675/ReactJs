import Product from "./Product";
function ProductTab() {
    let styles = {
        display: "flex",
        justifyContent: "center"
        
    }
    return (
        <div style={styles}>
            <Product title="mouse" idx={0} />
            <Product title="apple pencil" idx={1} />
            <Product title="keyboard" idx={2} />
        </div>
    )
}
export default ProductTab