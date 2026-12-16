function Employee({ name, age, role, salary }) {
  return (
    <div>
      <h2>Employee Details</h2>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Role: {role}</p>
      <p>Salary: {salary}</p>
    </div>
  );
}

function FunctionDestructuring() {
  return (
    <div>
      <Employee
        name="Rahul"
        age={25}
        role="Developer"
        salary={30000}
      />

      <Employee
        name="Ravi"
        age={28}
        role="Tester"
        salary={35000}
      />
    </div>
  );
}

export default FunctionDestructuring;