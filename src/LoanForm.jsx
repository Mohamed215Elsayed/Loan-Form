import "./FormStyles.css";
import Modal from "./Modal.jsx";
import { useState, useEffect } from "react";
import MyComponent from "./MyComponent.jsx";
import { LoanFormInput } from "./contexts/LoanFormInput.js";
// import { UserContext } from "./contexts/UserContext.js";
// import { useContext } from "react";

export default function LoanForm() {
  // Consume UserContext
  // const { name, username, email } = useContext(UserContext);
  const [loanInputs, setLoanInputs] = useState({
    // name: name,
    name: "",
    phoneNumber: "",
    age: "",
    isEmployee: false,
    salaryRange: "",
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const btnIsDisabled =
    loanInputs.name.trim() === "" ||
    loanInputs.age === "" ||
    loanInputs.phoneNumber.trim() === "" ||
    Object.keys(errors).length > 0;

  // Handle input changes in one function
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;
    setLoanInputs((prev) => ({ ...prev, [name]: fieldValue }));
    validateField(name, fieldValue);
  };

  // Validation logic
  const validateField = (name, value) => {
    let message = null;
    if (name === "age" && (value < 18 || value > 100)) {
      message = "Age must be between 18 and 100";
    }
    if (
      name === "phoneNumber" &&
      (value.length < 10 || value.length > 12 || !/^\d+$/.test(value))
    ) {
      message = "Phone number must be 10–12 digits and numeric";
    }

    setErrors((prev) => {
      const updated = { ...prev };
      if (message) {
        updated[name] = message;
      } else {
        delete updated[name];
      }
      return updated;
    });
  };

  // Handle form submit
  const handleFormSubmit = (event) => {
    event.preventDefault();
    // Stop if errors exist
    if (Object.keys(errors).length > 0) return;
    setErrorMessage(null);
    setShowModal(true);
  };

  // Auto-close modal after 3 seconds
  useEffect(() => {
    if (showModal) {
      const timer = setTimeout(() => setShowModal(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showModal]);
  // // ✅ Function only updates phone number
  // const updatePhoneNumber = (value) => {
  //   setLoanInputs({ ...loanInputs, phoneNumber: value });
  // };
  // const updatePhoneNumber = (e) => {
  //   setLoanInputs({ ...loanInputs, phoneNumber: e.target.value });
  // };

  return (
    <div className="flex center-screen">
      {/* <h1>Hello, {name}!</h1> */}
      <form id="loan-form" className="flex" onSubmit={handleFormSubmit}>
        <h1>Requesting a Loan</h1>
        <hr />
        {/* <label htmlFor="name">Name:</label>
        <input
          id="name"
          name="name"
          value={loanInputs.name}
          onChange={handleChange}
        /> */}
        <LoanFormInput.Provider
          value={{
            fieldTitle: "name",
            variableinput: loanInputs.name,
            handleChange: handleChange,
            error: errors.name,
          }}
        >
          <MyComponent />
        </LoanFormInput.Provider>
        {/* <MyComponent
          fieldTitle="name"
          variableinput={loanInputs.name}
          handleclick={handleChange}
          error={errors.name}
        /> */}
        <LoanFormInput.Provider
          value={{
            fieldTitle: "phoneNumber",
            variableinput: loanInputs.phoneNumber,
            handleChange: handleChange,
            error: errors.name,
          }}
        >
          <MyComponent />
        </LoanFormInput.Provider>
        <label htmlFor="age">Age:</label>
        <input
          id="age"
          name="age"
          type="number"
          value={loanInputs.age}
          onChange={handleChange}
        />
        {errors.age && <span className="error">{errors.age}</span>}
        <label htmlFor="isEmployee" style={{ marginTop: "30px" }}>
          Are you an employee?
        </label>
        <input
          id="isEmployee"
          name="isEmployee"
          type="checkbox"
          checked={loanInputs.isEmployee}
          onChange={handleChange}
        />{" "}
        <label htmlFor="salaryRange">Salary:</label>
        <select
          id="salaryRange"
          name="salaryRange"
          value={loanInputs.salaryRange}
          onChange={handleChange}
        >
          <option value="">Select salary range</option>
          <option value="less than 500$">Less than $500</option>
          <option value="between 500$ and 2000$">Between $500 and $2000</option>
          <option value="above 2000$">Above $2000</option>
        </select>
        <button
          id="submit-loan-btn"
          disabled={btnIsDisabled}
          className={btnIsDisabled ? "disabled" : ""}
        >
          Submit
        </button>
      </form>

      <Modal errorMessage={errorMessage} isVisible={showModal} />
    </div>
  );
}
