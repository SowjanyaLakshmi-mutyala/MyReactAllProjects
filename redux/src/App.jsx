import { useDispatch, useSelector } from "react-redux";
import Data from "./Data";
import Add from "./Add";

function App() {
  let { count } = useSelector((state) => state);
  let dispatch = useDispatch()

  return (
    <>
      <h1>Redux Topic in React JS</h1>
      <h1>Counter : {count}</h1>
      <button onClick={() => { dispatch({ type: "inc" }) }}>Plus</button>
      <button onClick={() => { dispatch({ type: "dec" }) }}>Minus</button>
      <button onClick={() => { dispatch({ type: "reset" }) }}>Reset</button>
      <hr />
      <Data />
      <hr />
      <Add />
    </>
  )
}

export default App;