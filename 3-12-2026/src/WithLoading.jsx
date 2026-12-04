function withLoading(Component) {
  return function NewComponent({ isLoading, ...props }) {

    if (isLoading) {
      return <h2>Loading, please wait...</h2>;
    }

    return <Component {...props} />;
  };
}

export default withLoading;