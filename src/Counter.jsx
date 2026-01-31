import './Counter.css';
function MyComponent() {
    return (
        <div>
            {/* <h1>Hello counter</h1> */}
            <div class="Counter">
                <h2>Счетчик</h2>
                <h1>0</h1>
                <button class="minus">Минус -</button>
                <button class="plus">Плюс +</button>
                <div></div>
            </div>
        </div>
    )
}
export default MyComponent;