// components/PrivateRoute.tsx
import { useAuthStore } from "@/store/auth.store";
import React from "react";
import { Redirect, Route } from "react-router-dom";

interface PrivateRouteProps {
  component: React.ComponentType<any>;
  path: string;
  exact?: boolean;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ component: Component, ...rest }) => {
  const { signedIn } = useAuthStore();
  
  const isLoggedIn = signedIn(); 

  return (
    <Route
      {...rest}
      render={(props) =>
        isLoggedIn ? <Component {...props} /> : <Redirect to="/login" />
      }
    />
  );
};

export default PrivateRoute;
