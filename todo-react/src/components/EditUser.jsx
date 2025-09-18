import React, { useEffect, useState } from "react";

const EditUser = ({ updateUser, currentUser, setEditing }) => {
  const [user, setUser] = useState(currentUser);

  useEffect(() => {
    setUser(currentUser);
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  return (
    <div>
      <div>
        
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!user.name || !user.username) return;
            updateUser(user.id, user);
            setEditing(false);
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
            <button className="border px-2 mt-3">Edit User</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUser;
