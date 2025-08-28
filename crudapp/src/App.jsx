import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import HomePage from "./pages/HomePage";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import { Toaster, toast } from "react-hot-toast";

const initialEmployees = [
  {
    id: 1,
    firstName: "Susan",
    lastName: "Jordon",
    email: "susan@example.com",
    salary: 95000,
    date: "2019-04-11",
  },
  {
    id: 2,
    firstName: "Adrienne",
    lastName: "Doak",
    email: "adrienne@example.com",
    salary: 80000,
    date: "2019-04-17",
  },
  {
    id: 3,
    firstName: "Rolf",
    lastName: "Hegdal",
    email: "rolf@example.com",
    salary: 79000,
    date: "2019-05-01",
  },
  {
    id: 4,
    firstName: "Kent",
    lastName: "Rosner",
    email: "kent@example.com",
    salary: 56000,
    date: "2019-05-03",
  },
  {
    id: 5,
    firstName: "Arsenio",
    lastName: "Grant",
    email: "arsenio@example.com",
    salary: 65000,
    date: "2019-06-13",
  },
];

export default function App() {
  const [employees, setEmployees] = useState(initialEmployees);

  const addEmployee = (emp) => {
    setEmployees((prev) => [...prev, { id: Date.now(), ...emp }]);
  };

  const updateEmployee = (id, emp) => {
    setEmployees((prev) => prev.map((e) => (e.id === id ? { id, ...emp } : e)));
  };

  const deleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <BrowserRouter>
      {/* Global Toaster */}
      <Toaster position="top-right" />
      <Routes>
        <Route
          path="/"
          element={<HomePage employees={employees} onDelete={deleteEmployee} />}
        />
        <Route path="/add" element={<AddEmployee onAdd={addEmployee} />} />
        <Route
          path="/edit/:id"
          element={
            <EditEmployee employees={employees} onUpdate={updateEmployee} />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
