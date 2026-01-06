import React from "react";
import Left from "./Left";
import Center from "./Center";
import Right from "./Right";
function Content(){
    return(
        <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        <Left />
        <Center />
        <Right />
        </div>
    )
}
export default Content;