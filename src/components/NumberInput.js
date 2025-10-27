import React from "react";

import "./NumberInput.css";

const NumberInput = (props) => {
  const inputHandler = (event) => {
    props.onButtonClick(event.target.value);
  };
  const clearHandler = (event) => {
    props.onButtonClick(event.target.value);
  };

  const signHandler = (event) => {
    props.onButtonClick(event.target.value);
  };
  const submitHandler=(event)=>{
    event.preventDefault();
    props.onSubmitClick();
  }

  return (
    <div className="number_style">
      <div className="row">
        <button
          onClick={clearHandler}
          className="col-4 clear_btn"
          style={{ backgroundColor: "red" }}
          value="clear"
        >
          {" "}
          C
        </button>
        <button onClick={inputHandler} className="col-4" value="9">
          {" "}
          9
        </button>
        <button onClick={inputHandler} className="col-4" value="8">
          {" "}
          8
        </button>
        <button onClick={signHandler} className="col-4" value="+">
          {" "}
          +
        </button>
      </div>
      <div className="row">
        <button onClick={inputHandler} className="col-4" value="7">
          {" "}
          7
        </button>
        <button onClick={inputHandler} className="col-4" value="6">
          {" "}
          6
        </button>
        <button onClick={inputHandler} className="col-4" value="5">
          {" "}
          5
        </button>
        <button onClick={signHandler} className="col-4" value="-">
          {" "}
          -
        </button>
      </div>
      <div className="row">
        <button onClick={inputHandler} className="col-4" value="4">
          {" "}
          4
        </button>
        <button onClick={inputHandler} className="col-4" value="3">
          {" "}
          3
        </button>
        <button onClick={inputHandler} className="col-4" value="2">
          {" "}
          2
        </button>
        <button onClick={signHandler} className="col-4" value="*">
          {" "}
          *
        </button>
      </div>
      <div className="row">
        <button onClick={inputHandler} className="col-4" value="1">
          {" "}
          1
        </button>
        <button onClick={inputHandler} className="col-4" value="0">
          {" "}
          0
        </button>
        <button onClick={signHandler} className="col-4" value="/">
          {" "}
          &#xF7; 
        </button>
        <button onClick={inputHandler} className="col-4" value=".">
          {" "}
          .
        </button>
      </div>
      <div className="row">
      <button  style={{backgroundColor:"yellow",width:'27vw'}} onClick={submitHandler} type="submit" className="col-4" value="=">
          {" "}
          =
        </button>
      
      
      </div>
    </div>
  );
};

export default NumberInput;
