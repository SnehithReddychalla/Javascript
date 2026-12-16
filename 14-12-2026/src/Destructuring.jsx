function Destructuring() {

  // Object Destructuring
  const employee = {
    name: "Rahul",
    age: 25,
    salary: 30000
  };

  const { name, age, salary } = employee;

  // Array Destructuring
  const students = [
    "Ravi",
    "Kiran",
    "Arun",
    "Priya",
    "John"
  ];

  const [first, second] = students;

  return (
    <div>
      <h2>Object Destructuring</h2>

      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Salary: {salary}</p>

      <hr />

      <h2>Array Destructuring</h2>

      <p>First Student: {first}</p>
      <p>Second Student: {second}</p>
    </div>
  );
}

export default Destructuring;