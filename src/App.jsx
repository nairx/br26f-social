import React, { useState } from "react";
import Login from "./components/Login";
import Home from "./components/Home";
import Albums from "./components/Albums";
import Todos from "./components/Todos";
import Photos from "./components/Photos";
import Logout from "./components/Logout";
import RootLayout from "./components/RootLayout";
import { createContext } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
export const AppContext = createContext();
export default function App() {
  const [user, setUser] = useState({});
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        { index: true, element: <Login /> },
        { path: "home", element: <Home /> },
         { path: "albums", element: <Albums /> },
          { path: "photos/:id", element: <Photos /> },
          { path: "todos", element: <Todos /> },
        { path: "logout", element: <Logout /> },
      ],
    },
  ]);
  return (
    <AppContext.Provider value={{ user, setUser }}>
      <RouterProvider router={router} />
    </AppContext.Provider>
  );
}
