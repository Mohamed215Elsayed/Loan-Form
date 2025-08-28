import React from "react";
import { useContext } from "react";
import { LoanFormInput } from "./contexts/LoanFormInput.js";

function MyInput() {
  const { variableinput, fieldTitle, handleChange, error } =
    useContext(LoanFormInput);
  return (
    <>
      <label htmlFor={fieldTitle}>{fieldTitle}</label>
      <input
        id={fieldTitle}
        name={fieldTitle}
        value={variableinput}
        onChange={handleChange}
      />
      {error && <span className="error">{error}</span>}
    </>
  );
}

export default MyInput;
