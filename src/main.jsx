import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Home from "./component/Home/Home.jsx";
import Login from "./component/Login/Login.jsx";
import Signup from "./component/Signup/Signup.jsx";
import Listing from "./component/ListingInfo/Listing.jsx";
import Help from "./component/Help/Help.jsx";
import Houses from "./component/Houses/Houses.jsx";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Usercontext from "./component/Context/Usercontext.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="" element={<Home />} />
      <Route path="Login" element={<Login />} />
      <Route path="Signup" element={<Signup />} />
      <Route path="/Listing" element={<Listing />} />
      <Route path="/Help" element={<Help />} />
      <Route path="/Houses" element={<Houses />} />
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Usercontext>
      <RouterProvider router={router} />
    </Usercontext>
  </StrictMode>
);
