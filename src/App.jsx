import { RouterProvider } from "react-router-dom";
import { appRouter } from "./router/app.router";

export const App = () => {
  return <RouterProvider router={appRouter} />;
};
