import './Counter.css';
import React, {useState} from "react"
function MyComponent() {
    const [count, setCount] = useState(0);
    const toggle = () => {
        setCount(!count)
    }
    function onClick() {
        setCount(count+1)
    }
    function noClick() {
        setCount(count-1)
    }
    console.log('count', count)
    return (
        <div>
            {/* <h1>Hello counter</h1> */}
            <div class="Counter">
                <div>
                    <h2>Счетчик</h2>
                    <h1>{count}</h1>
                    <button class="minus"onClick={noClick}>Минус -</button>
                    <button class="plus" onClick={onClick}>Плюс +</button>
                </div>
            </div>
        </div>

    )
}
export default MyComponent;