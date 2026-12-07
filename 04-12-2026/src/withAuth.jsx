function withAuth(OriginalComponent) {
  return function EnhancedComponent(props) {
    const isLoggedIn = true;

    if (!isLoggedIn) {
      return <h2>Please login to continue!</h2>;
    }

    return <OriginalComponent {...props} />;
  };
}

export default withAuth;