function withAuth(Component) {
  return function ProtectedComponent(props) {
    const isAuthenticated = true;

    if (!isAuthenticated) {
      return <h2>Please Login First</h2>;
    }

    return <Component {...props} />;
  };
}

export default withAuth;