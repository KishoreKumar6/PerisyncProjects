import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

export default function EditEmployee({ employees, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const emp = employees.find((e) => e.id === Number(id));

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    salary: "",
    date: "",
  });

  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (emp) {
      setForm({
        firstName: emp.firstName,
        lastName: emp.lastName,
        email: emp.email,
        salary: emp.salary,
        date: emp.date,
      });
    }
  }, [emp]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowConfirm(true); // open modal instead of direct update
  };

  const confirmUpdate = () => {
    onUpdate(Number(id), { ...form, salary: Number(form.salary) });
    toast.success("Employee updated successfully!");
    setShowConfirm(false);
    navigate("/");
  };

  if (!emp) return <div className="p-6">Employee not found</div>;

  return (
    <div className="max-w-2xl mx-auto py-10 px-4 relative">
      <h1 className="text-2xl font-semibold">Employee Management Software</h1>
      <h2 className="text-xl font-semibold mb-6">Edit Employee</h2>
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
            Update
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
      {showConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-96">
            <h2 className="text-lg font-semibold mb-4">Confirm Update</h2>
            <p className="mb-6 text-gray-600">
              Are you sure you want to update this employee?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="border px-4 py-2 rounded cursor-pointer hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={confirmUpdate}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
              >
                Yes, Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
