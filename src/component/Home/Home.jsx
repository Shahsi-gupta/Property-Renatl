import React from "react";
import "./Home.css";
import { dataContext } from "../Context/Usercontext";
import { useContext } from "react";
import Card from "../Card/Card";
import house from "../../assets/house.jpg";
import house2 from "../../assets/housekichen.jpg";
import house3 from "../../assets/houseliving.jpg";
import farmhouse1 from "../../assets/farmhouse1.jpg";
import farmhouse2 from "../../assets/farmhouse2.jpg";
import farmhouse3 from "../../assets/farmhouse3.jpg";
import manali1 from "../../assets/manali1.png";
import manali2 from "../../assets/manali2.png";
import manali3 from "../../assets/manali3.png";
import modern1 from "../../assets/modern1.png";
import modern2 from "../../assets/modern2.png";
import modern3 from "../../assets/modern3.png";
import villa1 from "../../assets/villa1.jpg";
import villa2 from "../../assets/villa2.jpg";
import villa3 from "../../assets/villa3.jpg";
import home1 from "../../assets/home1.png";
import home2 from "../../assets/home2.png";
import home3 from "../../assets/home3.png";
import jhansi1 from "../../assets/jhansi1.png";
import jhansi2 from "../../assets/jhansi2.png";
import jhansi3 from "../../assets/jhansi3.png";
import shimla1 from "../../assets/shimla1.png";
import shimla2 from "../../assets/shimla2.png";
import shimla3 from "../../assets/shimla3.png";
import patna1 from "../../assets/patna1.avif";
import patna2 from "../../assets/patna2.avif";
import patna3 from "../../assets/patna3.avif";
import mumbai1 from "../../assets/mumbai1.jpg";
import mumbai2 from "../../assets/mumbai2.jpg";
import mumbai3 from "../../assets/mumbai3.jpg";
import goa1 from "../../assets/goa1.avif";
import goa2 from "../../assets/goa2.avif";
import goa3 from "../../assets/goa3.avif";
import hut1 from "../../assets/hut1.jpg";
import hut2 from "../../assets/hut2.jpg";
import hut3 from "../../assets/hut3.jpg";
import Listing from "../ListingInfo/Listing";

function Home() {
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
    <div id="home">
      <Card
        image1={house}
        image2={house2}
        image3={house3}
        title={"3BHK villa in Delhi"}
        price={"20000"}
      />

      <Card
        image1={farmhouse1}
        image2={farmhouse2}
        image3={farmhouse3}
        title={"1BHK Farm house in Lucknow"}
        price={"24000"}
      />

      <Card
        image1={manali1}
        image2={manali2}
        image3={manali3}
        title={"1BHK flat in Manali"}
        price={"17000"}
      />

      <Card
        image1={modern1}
        image2={modern2}
        image3={modern3}
        title={"1BHK flats in Noida"}
        price={"15000"}
      />

      <Card
        image1={villa1}
        image2={villa2}
        image3={villa3}
        title={"3BHK modern villa in Kashmir"}
        price={"60000"}
      />

      <Card
        image1={home1}
        image2={home2}
        image3={home3}
        title={"1BHK Hotel in Dehradun"}
        price={"18000"}
      />

      <Card
        image1={jhansi1}
        image2={jhansi2}
        image3={jhansi3}
        title={"2BHK house in Jhansi"}
        price={"21000"}
      />

      <Card
        image1={shimla1}
        image2={shimla2}
        image3={shimla3}
        title={"2BHK house in Shimla"}
        price={"27000"}
      />

      <Card
        image1={patna1}
        image2={patna2}
        image3={patna3}
        title={"1BHK 2ndfloor in Jhansi"}
        price={"12000"}
      />

      <Card
        image1={mumbai1}
        image2={mumbai2}
        image3={mumbai3}
        title={"1BHK  in Mumbai"}
        price={"10000"}
      />

      <Card
        image1={goa1}
        image2={goa2}
        image3={goa3}
        title={"2BHK house in Goa"}
        price={"10000"}
      />

      <Card
        image1={hut1}
        image2={hut2}
        image3={hut3}
        title={"1BHK hut  in jamu"}
        price={"10000"}
      />
      {addListing ? (
        <Card
          image1={URL.createObjectURL(addImage1)}
          image2={URL.createObjectURL(addImage2)}
          image3={URL.createObjectURL(addImage3)}
          title={title}
          price={price}
        />
      ) : (
        ""
      )}
    </div>
  );
}

export default Home;
