import React, { useState } from "react";
import PersonalDetails from "./PersonalDetails";
import Summary from "./Summary";

function App() {
  const [person, setPerson] = useState({
    fullName: "",
    birthdate: "",
    age: ""
  });

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <PersonalDetails person={person} setPerson={setPerson} />
      <Summary person={person} />
    </div>
  );
}

export default App;
