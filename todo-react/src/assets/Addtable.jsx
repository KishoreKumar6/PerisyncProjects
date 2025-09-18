// app
import React, { useState } from "react";
import UserTables from "./components/userTables";
import AddForm from "./components/AddForm";
import { EditUser } from "./components/EditUser";

const App = () => {
  const usersData = [
    {
      id: 1,
      name: "kishore",
      description: "fullstack",
    },
    {
      id: 2,
      name: "jai",
      description: "frontend",
    },
    {
      id: 3,
      name: "prasanth",
      description: "backend",
    },
  ];

  const initialFormState = { id: null, name: "", description: "" };

  const [users, setUsers] = useState(usersData);
  const [editing, setEditing] = useState(false);
  const [currentUser, setCurrentUser] = useState(initialFormState);

  const editRow = (user) => {
    setEditing(true);
    setCurrentUser({
      id: user.id,
      name: user.name,
      description: user.description,
    });
  };

  const updateUser = (id, updatedUser) => {
    console.log(updatedUser)
    setEditing(false);
    setUsers(users.map((user) => (user.id === id ? updatedUser : user)));
  };

  const addUser = (user) => {
    user.id = users.length + 1;
    setUsers([...users, user]);
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
    setEditing(false)
  };

  return (
    <div>
      <div className="text-2xl font-bold p-10">Creating Table</div>

      {editing ? (
        <div>
          <h1>Edit user</h1>
          <EditUser
            currentUser={currentUser}
            updateUser={updateUser}
            setEditing={setEditing}
          />
        </div>
      ) : (
        <div>
          <h1>Add user form</h1>
          <AddForm addUser={addUser} />
        </div>
      )}

      <div>
        <UserTables
          editRow={editRow}
          usersData={users}
          deleteUser={deleteUser}
        />
      </div>
    </div>
  );
};

export default App;

// edituser

import React, { useEffect, useState } from "react";

export const EditUser = ({ currentUser, setEditing, updateUser }) => {
  const [user, setUser] = useState(currentUser);

  useEffect(() => {
    setUser(currentUser);
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!user.name || !user.description) return;
        updateUser(user.id, user);
        console.log(user);
      }}
    >
      <div>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={user.name}
          onChange={handleInputChange}
          className="border"
        ></input>
        <label>description</label>
        <input
          type="text"
          name="description"
          value={user.description}
          onChange={handleInputChange}
          className="border"
        ></input>
        <button className="border">Update user</button>
        <button
          className="border"
          onClick={() => {
            setEditing(false);
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

//add form
import React, { useState } from "react";

const AddForm = ({ addUser }) => {
  const initialUserForm = {
    id: null,
    name: "",
    description: "",
  };

  const [user, setUser] = useState(initialUserForm);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!user.name || !user.description) return;
        addUser(user);
        setUser(initialUserForm);
        console.log(user)
      }}
    >
      <div>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={user.name}
          onChange={handleInputChange}
          className="border"
        ></input>
        <label>description</label>
        <input
          type="text"
          name="description"
          value={user.description}
          onChange={handleInputChange}
          className="border"
        ></input>
        <button className="border">Add new user</button>
      </div>
    </form>
  );
};

export default AddForm;

//usertables

import React from "react";

const UserTable = ({ usersData, deleteUser, editRow }) => {
  console.log(usersData);
  return (
    <div>
      <table className="border border-gray-300 w-full">
        <thead>
          <tr className="bg-gray-200 font-bold">
            <th className="px-5">No</th>
            <th className="px-5">Name</th>
            <th className="px-5">Description</th>
          </tr>
        </thead>
        <tbody>
          {usersData.length > 0 ? (
            usersData.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.description}</td>
                <td>
                  <button className="border" onClick={() => editRow(user)}>
                    Edit
                  </button>
                  <button onClick={() => deleteUser(user.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3} className="text-center py-4">
                No Data
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
