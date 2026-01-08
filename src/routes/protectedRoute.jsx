import React from "react";
import { Route, Redirect } from "react-router-dom";
import auth from "../services/authService";

// const userAuth = auth.getCurrentUser();
const ProtectedRoute = ({ path, component: Component, render, ...rest }) => {
  const isToken = auth.getToken();
  return (
    <Route
      {...rest}
      render={(props) => {
        console.log("toen protected", isToken);
        if (!isToken) {
          return (
            <Redirect
              to={{ pathname: "/loginForm", state: { from: props.location } }}
            />
          );
        } else return Component ? <Component {...props} /> : render(props);
      }}
    />
  );
};

export default ProtectedRoute;
