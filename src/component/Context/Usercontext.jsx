import React, { createContext, useState } from "react";

export let dataContext = createContext();

const Usercontext = ({ children }) => {
  let [title, setTitle] = useState("");
  let [addListing, setListing] = useState(false);
  let [addImage1, setaddImage1] = useState(null);
  let [addImage2, setaddImage2] = useState(null);
  let [addImage3, setaddImage3] = useState(null);
  let [price, setprice] = useState("");

  let value = {
    title,
    setTitle,
    addListing,
    setListing,
    addImage1,
    setaddImage1,
    addImage2,
    setaddImage2,
    addImage3,
    setaddImage3,
    price,
    setprice,
  };

  return <dataContext.Provider value={value}>{children}</dataContext.Provider>;
};

export default Usercontext;
