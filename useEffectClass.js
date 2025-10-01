import React, { Component } from "react";

class CounterClass extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  // giống useEffect(..., [])
  componentDidMount() {
    console.log("Component đã mount!");
  }

  // giống useEffect([...dependencies])
  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log(`Count đã thay đổi: ${this.state.count}`);
    }
  }

  render() {
    return (
      <div>
        <h2>Class Component</h2>
        <p>Giá trị count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Tăng
        </button>
      </div>
    );
  }
}

export default CounterClass;
