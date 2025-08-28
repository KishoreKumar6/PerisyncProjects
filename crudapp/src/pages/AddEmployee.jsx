import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function AddEmployee({ onAdd }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    salary: "",
    date: "",
  });
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const confirmAdd = () => {
    onAdd({ ...form, salary: Number(form.salary) });
    setShowModal(false);
    toast.success("Employee added successfully!");
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-semibold">Employee Management Software</h1>
      <h2 className="text-xl font-semibold mb-6">Add Employee</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <input
            required
            placeholder="First Name"
            className="border rounded p-2"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          />
          <input
            required
            placeholder="Last Name"
            className="border rounded p-2"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          />
        </div>
        <input
          required
          type="email"
          placeholder="Email"
          className="border rounded p-2 w-full"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          required
          type="number"
          placeholder="Salary"
          className="border rounded p-2 w-full"
          value={form.salary}
          onChange={(e) => setForm({ ...form, salary: e.target.value })}
        />
        <input
          required
          type="date"
          className="border rounded p-2 w-full"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="border px-4 py-2 rounded cursor-pointer hover:bg-gray-100"
          >
            Cancel
          </button>
        </div>
      </form>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">
              Confirm Employee Addition
            </h3>
            <p className="mb-6">
              Are you sure you want to add{" "}
              <span className="font-bold">
                {form.firstName} {form.lastName}
              </span>
              ?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="border px-4 py-2 rounded cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmAdd}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
              >
                Yes, Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
