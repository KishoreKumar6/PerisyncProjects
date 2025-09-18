import React, { useState } from "react";

const AddForm = ({ addUser }) => {
  const initialUserForm = {
    id: null,
    name: "",
    username: "",
  };

  const [user, setUser] = useState(initialUserForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!user.name || !user.username) return;
        addUser(user);
        setUser(initialUserForm);
        
      }}
    >
      <div>
        <label>Name</label>
        <input
          type="text"
          className="border ml-3"
          name="name"
          value={user.name}
          onChange={handleChange}
        ></input>
        <label>UserName</label>
        <input
          type="text"
          className="border mt-3"
          onChange={handleChange}
          value={user.username}
          name="username"
        ></input>
        <button className="border px-2 mt-3">Add User</button>
      </div>
    </form>
  );
};

export default AddForm;
