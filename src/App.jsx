import React from "react";
import router from "./Router/router";
import { RouterProvider } from "react-router";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <div>
      <ToastContainer position="bottom-right" />
      <RouterProvider router={router} />;
    </div>
  );
}

export default App;
