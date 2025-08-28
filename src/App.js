import "./App.css";
import LoanForm from "./LoanForm";
import "./FormStyles.css";
// import { UserContext } from "./contexts/UserContext.js";
function App() {
  return (
    <div style={{ marginTop: "250px" }}>
      {/* <UserContext.Provider
        value={{
          name: "John Doe",
          username: "johndoe",
          email: "XrK0Z@example.com",
        }}
      > */}
      <LoanForm />
      {/* </UserContext.Provider> */}
    </div>
  );
}

export default App;
