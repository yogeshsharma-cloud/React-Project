import { useState } from "react";
import './styles.scss';
const Counter = (props) => {
    const [count, setCount] = useState(props.counter.value);

    // const handleIncrement = () => {
    //     setCount(prevCount => prevCount + 1);
    // }

    return (
        <div className="counter-container">

            <h3>Easy Cart</h3>
            {props.children}
            <button>{props.counter.value}</button>
            <button className="btn" onClick= {() => props.onHandleIncrement(props.counter)}> +</button>
            <button className="btn" disabled={props.counter.value === 0 } onClick= {() => props.onHandleDecrement(props.counter)}> -</button>

            <button className="btn-dlt" onClick={() => props.onHandleDelete(props.counter.id)}>X</button>

        </div>
    );
}
export default Counter;
