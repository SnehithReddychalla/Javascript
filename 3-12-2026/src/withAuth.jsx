import React from "react";

function withAuth(Component) {

  return function ProtectedComponent() {

    const isLoggedIn = true;

    if (!isLoggedIn) {
      return <h2>Please Login First!</h2>;
    }

    return <Component />;
  };
}

export default withAuth;