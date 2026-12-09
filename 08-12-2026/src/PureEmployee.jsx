import React, { PureComponent } from "react";

class PureEmployee extends PureComponent {

  render() {
    console.log("Employee Component Rendered");

    return (
      <div>
        <h2>Employee Details</h2>
        <p>Name: {this.props.name}</p>
        <p>Department: {this.props.department}</p>
      </div>
    );
  }
}

export default PureEmployee;