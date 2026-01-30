import { useState } from "react";
import { useSelector } from "react-redux";

function Test(props){

    const hobbyList = useSelector(state => state.hobby.qty)
    console.log(hobbyList)
}
export default Test;