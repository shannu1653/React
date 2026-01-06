import './jscode.css'
//thi is an example for js in ouside the component
// var name='shannu'
// var age=23
// var DOB='05/07/2002'
function Jscode(){
    //this is an example for inside the component
//   var name='shannu'
//   var age=23
//   var DOB='05/07/2002'

    var persion={
          name:"shanmukha",
          age:23,
          DOB:'05/07/2002'
   }
   var styling={
    color:'white',
    backgroundColor:'gold',
    padding:'30px'
   }
    return(
        <div>
        <h1 className="header1">Hello, Welcome to React</h1>
        <h2 className="para1"> Hi, good morning friends. My name is {persion.name}, I am {persion.age} years old, and my date of birth is {persion.DOB}</h2>

        <h3>This is an example of External css</h3>
        <div>
            <h1 style={{backgroundColor:'purple',color:'white'}}>hello this is an example of internal css</h1>
            <h3 style={styling}>Welocome to internal css</h3>
        </div>
        </div>
            )
}
export default Jscode