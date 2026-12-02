import { useEffect, useState } from "react";

function ApiCardsDemo() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users"),
      fetch("https://jsonplaceholder.typicode.com/posts")
    ])
      .then(async ([userResponse, postResponse]) => {
        if (!userResponse.ok || !postResponse.ok) {
          throw new Error("API request failed");
        }

        const userData = await userResponse.json();
        const postData = await postResponse.json();

        setUsers(userData);
        setPosts(postData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading API data...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>API Data Cards</h1>

      {/* Users Cards */}
      <h2>Users</h2>

      <div style={gridStyle}>
        {users.map((user) => (
          <div key={user.id} style={cardStyle}>
            <h3>{user.name}</h3>
            <p>Username: {user.username}</p>
            <p>Email: {user.email}</p>
            <p>City: {user.address.city}</p>
            <p>Company: {user.company.name}</p>
          </div>
        ))}
      </div>

      {/* Posts Cards */}
      <h2>Posts</h2>

      <div style={gridStyle}>
        {posts.map((post) => (
          <div key={post.id} style={cardStyle}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <p>Post ID: {post.id}</p>
            <p>User ID: {post.userId}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px",
};

const cardStyle = {
  border: "1px solid gray",
  borderRadius: "10px",
  padding: "15px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
};

export default ApiCardsDemo;