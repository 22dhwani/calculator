import React, { useState } from "react";
import "./App.css";
import InputHolder from "./components/InputHolder";
import NumberInput from "./components/NumberInput";

function App() {
  const [userInput, setUserInput] = useState("");

  const inputObtain = (enteredInput) => {
    setUserInput(userInput + enteredInput);
    if (enteredInput === "clear") {
      setUserInput("");
    }
  };
  const outputDisplay = () => {
    if (userInput.includes("+")) {
      const [a, b] = userInput.split("+");
      if (b === " ") {
        alert("Enter a valid expression");
      } else {
        let c = Number(a) + Number(b);

        setUserInput(c);
      }
    } else if (userInput.includes("-")) {
      const [a, b] = userInput.split("-");
      if (b === " ") {
        alert("Enter a valid expression");
      } else {
        let c = Number(a) - Number(b);

        setUserInput(c);
      }
    } else if (userInput.includes("*")) {
      const [a, b] = userInput.split("*");
      if (b === " ") {
        alert("Enter a valid expression");
      } else {
        let c = Number(a) * Number(b);

        setUserInput(c);
      }
    } else if (userInput.includes("/")) {
      const [a, b] = userInput.split("/");
      if (b === " ") {
        alert("Enter a valid expression");
      } else {
        let c = Number(a) / Number(b);

        setUserInput(c);
      }
    }
  };
  return (
    <div className="App">
      <InputHolder userEnteredInput={userInput} />
      <NumberInput onSubmitClick={outputDisplay} onButtonClick={inputObtain} />
    </div>
  );
}

export default App;
