import { useDispatch, useSelector } from "react-redux"

function Add()
{
    let{count} = useSelector((state)=>state)
    let dispatch = useDispatch()
    return(
        <>
        <h1>Data from Add Component:{count}</h1>
        <button onClick={() =>{ dispatch({ type:"inc"})}}>Plus</button>
         <button onClick={() =>{ dispatch({ type:"reset"})}}>Reset</button>
        </>
    )
}
export default Add;