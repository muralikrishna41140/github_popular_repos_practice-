const DataComponent = (props) => {
    const {pdata} = props
    return(
     <div>
        <h1>{pdata.name}</h1>
     </div>
    )
}

export default DataComponent