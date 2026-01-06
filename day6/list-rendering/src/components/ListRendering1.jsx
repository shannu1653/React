function ListRendering1(){
    const movies=['hi nana','salaar','bahubali','varanasi']
    return(
        <>
        <div>
            <ul type="none">{
            movies.map((name,index)=>(
                <li key={index}>{name}</li>
            ) )   
            }
            </ul>
        </div>
        </>
    )
}
export default ListRendering1