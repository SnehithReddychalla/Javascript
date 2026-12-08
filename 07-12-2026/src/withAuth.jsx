function withAuth(Component) {
  return function ProtectedComponent(props) {

    const isLoggedIn = true;

    if (!isLoggedIn) {
      return <h2>Please Login First!</h2>;
    }

    return <Component {...props} />;
  };
}

export default withAuth;