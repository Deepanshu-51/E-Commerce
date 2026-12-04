import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "../redux/counterSlice";

export function Counter() {
    const count = useSelector((store)=>store.counterStore.count);
    const dispatch = useDispatch();
    return(<>
        <button onClick={()=>{dispatch(increment())}}>Increment</button>
        <span>{count}</span>
        <button onClick={()=>{dispatch(decrement())}}>Decrement</button>
        <button onClick={()=>{dispatch(reset())}}>Reset</button>
    </>);
}