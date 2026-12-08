import useFetch from "./useFetch";
function EmployeeList() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) return <h3>Loading Employees...</h3>;

  if (error) return <h3>{error}</h3>;

  return (
    <>
      <h2>Employee List</h2>

      {data.map((employee) => (
        <p key={employee.id}>
          {employee.name} - {employee.email}
        </p>
      ))}
    </>
  );
}

export default EmployeeList;