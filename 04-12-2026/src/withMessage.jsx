function withMessage(OriginalComponent) {
  return function EnhancedComponent() {
    return (
      <div>
        <h2>Welcome to React!</h2>
        <OriginalComponent />
      </div>
    );
  };
}

export default withMessage;