import React, { useContext } from "react";
import "./Listing.css";
import { dataContext } from "../Context/Usercontext";

const Listing = () => {
  let {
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
  } = useContext(dataContext);

  return (
    <div
      className="listing"
      onSubmit={(e) => {
        e.preventDefault();
        alert("Listing Succesfull...");
        setListing(true);
      }}
    >
      <form action="">
        <span className="listing-title">Create a New Listing</span>

        <div className="list">
          <label htmlFor="Title">Title</label>
          <input
            type="text"
            className="email"
            required
            placeholder="_plats,Room-----Location"
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            value={title}
          />
        </div>

        <div className="list">
          <label htmlFor="About">Description.</label>
          <textarea name="" id="" placeholder="About Listing"></textarea>
        </div>

        <div className="list">
          <label htmlFor="img1">Image URL 1</label>
          <input
            type="file"
            accept="image"
            required
            onChange={(e) => {
              setaddImage1(e.target.files[0]);
            }}
          />
        </div>

        <div className="list">
          <label htmlFor="img2">Image URL 2</label>
          <input
            type="file"
            accept="image"
            required
            onChange={(e) => {
              setaddImage2(e.target.files[0]);
            }}
          />
        </div>

        <div className="list">
          <label htmlFor="img3">Image URL 3</label>
          <input
            type="file"
            accept="image"
            required
            onChange={(e) => {
              setaddImage3(e.target.files[0]);
            }}
          />
        </div>

        <div className="list">
          <label htmlFor="price">Price.</label>
          <input
            type="text"
            placeholder="00,000/Month"
            required
            onChange={(e) => {
              setprice(e.target.value);
            }}
            value={price}
          />
        </div>

        <div className="list">
          <label htmlFor="Location">Location</label>
          <input type="location" placeholder="City/Country" />
        </div>

        <button className="login-btn">Signup</button>
      </form>
    </div>
  );
};

export default Listing;
