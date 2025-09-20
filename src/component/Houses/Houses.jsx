import React from "react";
import Card from "../Card/Card";
import house from "../../assets/house.jpg";
import house2 from "../../assets/housekichen.jpg";
import house3 from "../../assets/houseliving.jpg";
import modern1 from "../../assets/modern1.png";
import modern2 from "../../assets/modern2.png";
import modern3 from "../../assets/modern3.png";
import villa1 from "../../assets/villa1.jpg";
import villa2 from "../../assets/villa2.jpg";
import villa3 from "../../assets/villa3.jpg";
import jhansi1 from "../../assets/jhansi1.png";
import jhansi2 from "../../assets/jhansi2.png";
import jhansi3 from "../../assets/jhansi3.png";
import "./Houses.css";

const Houses = () => {
  return (
    <div className="houses">
      <Card
        image1={house}
        image2={house2}
        image3={house3}
        title={"3BHK villa in Delhi"}
        price={"20000"}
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
        image1={jhansi1}
        image2={jhansi2}
        image3={jhansi3}
        title={"2BHK house in Jhansi"}
        price={"21000"}
      />
    </div>
  );
};

export default Houses;
