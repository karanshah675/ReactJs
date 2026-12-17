function MsgBox({msg,colormsg}) {
    let styles = {color: colormsg}
    return (
        <>
            <h3 style={styles}>{msg}</h3>
        </>
    )
}

export default MsgBox