import {useSelector} from "react-redux";
function Data()
{
    let { count }=useSelector((state) => state)
    return(
        <>
        <h1>Data is calling store management:{count}</h1>
        </>

    )
}
export default Data;