import react, {useState}  from "react";

export default function ExempleFunctional() {

    const [count, setCount] = useState(0);
    const [user, setUser] = useState({
        name: 'Test',
        age: 21,
    });
    //array 1.count 2.setcount
    const handleClick = () => {
        setCount((prevState) => {
            return prevState +1;
        });
            setCount((prevState) => {
            return prevState +1;
        });
        setUser({ name: 'updated'});
    };

    return (
        <div>
        <pre>Functional Component</pre>
        <p>You clicked {count} times</p>
        <button onClick={handleClick}>Click me</button>
        <p>{JSON.stringify(user)}</p>
        </div>
    );
}