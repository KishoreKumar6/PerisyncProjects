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
  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  // Validation function
  const validateForm = () => {
    let newErrors = {};

    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.salary) {
      newErrors.salary = "Salary is required";
    } else if (isNaN(form.salary) || Number(form.salary) <= 0) {
      newErrors.salary = "Salary must be a positive number";
    }

    if (!form.date) {
      newErrors.date = "Date is required";
    } else if (new Date(form.date) > new Date()) {
      newErrors.date = "Joining date cannot be in the future";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setShowModal(true); // show confirmation modal
    } else {
      toast.error("Please fix the errors before submitting.");
    }
  };

  // Confirm add employee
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

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* First + Last Name */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <input
              placeholder="First Name"
              className="border rounded p-2 w-full"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
            )}
          </div>
          <div>
            <input
              placeholder="Last Name"
              className="border rounded p-2 w-full"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <input
            type="email"
            placeholder="Email"
            className="border rounded p-2 w-full"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Salary */}
        <div>
          <input
            type="number"
            placeholder="Salary"
            className="border rounded p-2 w-full"
            value={form.salary}
            onChange={(e) => setForm({ ...form, salary: e.target.value })}
          />
          {errors.salary && (
            <p className="text-red-500 text-sm mt-1">{errors.salary}</p>
          )}
        </div>

        {/* Date */}
        <div>
          <input
            type="date"
            className="border rounded p-2 w-full"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          {errors.date && (
            <p className="text-red-500 text-sm mt-1">{errors.date}</p>
          )}
        </div>

        {/* Buttons */}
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

      {/* Confirmation Modal */}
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
