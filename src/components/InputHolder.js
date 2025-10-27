import React from "react";
import "./InputHolder.css";

const InputHolder = (props) => {

  return (
    <div>
      <input
        value={props.userEnteredInput}
        className="input_holder"
        readOnly="readonly"
      />
    </div>
  );
};

export default InputHolder;
