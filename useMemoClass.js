import React, { PureComponent } from "react";

class ExpensiveComponent extends PureComponent {
  expensiveCalculation(num) {
    console.log("Đang tính toán nặng...");
    let result = 0;
    for (let i = 0; i < 1000000000; i++) {
      result += num;
    }
    return result;
  }

  render() {
    return (
      <div>
        <h2>Class Component (PureComponent)</h2>
        <p>Kết quả tính toán: {this.expensiveCalculation(this.props.count)}</p>
      </div>
    );
  }
}

export default ExpensiveComponent;
    