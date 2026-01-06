function ListRendering2(){
    const products=[
        {
            name:'shannu',
            price:20
        },{
            name:'shannu',
            price:20
        },{
            name:'shannu',
            price:20
        },{
            name:'shannu',
            price:20
        }
    ]
    return(
        <>
        <div>{
           products.map((product)=>(
             <h1 style={{backgroundColor:'black',color:'white',textAlign:'center'}}>{product.name} : {product.price}</h1>
           )) }
        </div>
        
        </>
    )
}
export default ListRendering2;