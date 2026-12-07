function MapExample() {

  const students = [
    { id: 1, name: "Rahul", age: 22 },
    { id: 2, name: "Suresh", age: 23 },
    { id: 3, name: "Kiran", age: 21 },
    { id: 4, name: "Arjun", age: 24 }
  ];

  return (
    <div>
      <h1>Student List</h1>

      {students.map((student) => (
        <div key={student.id}>
          <h2>{student.name}</h2>
          <p>Age: {student.age}</p>
          <hr />
        </div>
      ))}

    </div>
  );
}

export default MapExample;