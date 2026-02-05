import React from "react";

function PersonalDetails({ person, setPerson }) {

  const handleChange = (e) => {
    setPerson({
      ...person,
      [e.target.name]: e.target.value
    });
  };

  const handleReset = () => {
    setPerson({
      fullName: "",
      birthdate: "",
      age: ""
    });
  };

  return (
    <div>
      <h3>Personal Details</h3>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={person.fullName}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="date"
        name="birthdate"
        value={person.birthdate}
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={person.age}
        onChange={handleChange}
      />
      <br /><br />

      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default PersonalDetails;
