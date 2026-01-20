import React from "react";
import UserForm from "./UserForm";

function App() {
  const handleSubmit = (data) => {
    console.log("Submitted Data:", data);
  };

  return (
    <div>
      <h2>React User Form</h2>

      <UserForm
        initialData={{ name: "Ranjith", email: "ranjith@gmail.com" }}
        onSubmit={handleSubmit}
        submitLabel="Update"
      />
    </div>
  );
}

export default App;
