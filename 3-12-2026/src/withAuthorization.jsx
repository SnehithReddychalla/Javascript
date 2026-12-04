import React from "react";

function withAuthorization(Component) {

  return function AuthorizedComponent() {

    const role = "user";

    if (role !== "admin") {
      return <h2>Access Denied! Admin Only.</h2>;
    }

    return <Component />;
  };
}

export default withAuthorization;