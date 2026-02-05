import React from "react";

function Summary({ person }) {
  return (
    <div>
      <h3>Personal Details Summary</h3>

      {person.fullName ? (
        <p>
          You are <b>{person.fullName}</b>. You were born on{" "}
          <b>{person.birthdate}</b>, which makes you{" "}
          <b>{person.age}</b> years old now. Long live and prosper human being.
        </p>
      ) : (
        <p>Enter your details...</p>
      )}
    </div>
  );
}

export default Summary;