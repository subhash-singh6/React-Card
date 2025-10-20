import React from "react";
import {Bookmark} from "lucide-react";
const Card = (props) => {
    console.log(props.company);
  return (
    <div className="card">
      <div className="top">
        <img
          src={props.logo}
          alt="image"
        />
        <div className="bt">
          <button>Save</button>
          <Bookmark />
        </div>
      </div>
      <div className="center">
        <h3>
          {props.company} <span>{props.datep}</span>
        </h3>
        <h2>{props.post}</h2>
        <div className="btn">
          <button>{props.tag1}</button>
          <button>{props.tag2}</button>
        </div>
      </div>
      <div className="bottom">
        <div className="lef">
          <h4>{props.pay}</h4>
          <span>{props.location}</span>
        </div>
        <button>Apply now</button>
      </div>
    </div>
  );
};

export default Card;
