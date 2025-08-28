import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function HomePage({ employees, onDelete }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const confirmDelete = () => {
    onDelete(selectedId);
    setShowModal(false);
    setSelectedId(null);
    toast.success("Employee deleted successfully!");
  };

  const cancelDelete = () => {
    setShowModal(false);
    setSelectedId(null);
  };

  const filteredEmployees = employees.filter((emp) =>
    `${emp.firstName} ${emp.lastName} ${emp.email}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 ">
      <h1 className="text-2xl font-semibold">Employee Management Software</h1>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          to="/add"
          className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Add Employee
        </Link>
        <button
          className="rounded-md bg-white px-3 py-2 text-sm border text-gray-700 hover:bg-gray-50 cursor-pointer"
          onClick={() => {
            localStorage.removeItem("employees");
            toast.success("Logged out and data cleared!");
          }}
        >
          Logout
        </button>
        <input
          type="text"
          placeholder="Search employees..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="ml-auto border rounded-md px-3 py-2 text-sm w-64"
        />
      </div>

      <div className="mt-6 overflow-hidden rounded-lg bg-white shadow-sm">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                No.
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                First Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Last Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Salary
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Date
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp, idx) => (
              <tr key={emp.id} className="border-t border-gray-300">
                <td className="px-6 py-4 text-sm">{idx + 1}</td>
                <td className="px-6 py-4 text-sm">{emp.firstName}</td>
                <td className="px-6 py-4 text-sm">{emp.lastName}</td>
                <td className="px-6 py-4 text-sm text-blue-600">{emp.email}</td>
                <td className="px-6 py-4 text-sm">
                  {currency.format(emp.salary)}
                </td>
                <td className="px-6 py-4 text-sm">{emp.date}</td>
                <td className="px-6 py-4 text-right bg-gray-50">
                  <div className="inline-flex gap-2">
                    <Link
                      to={`/edit/${emp.id}`}
                      className="rounded-md border px-3 py-1.5 text-sm hover:bg-gray-100 text-gray-600 border-gray-600"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDeleteClick(emp.id)}
                      className="rounded-md border border-gray-600 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredEmployees.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-10 text-center text-sm text-gray-500"
                >
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
            <h2 className="text-lg font-semibold mb-4">Confirm Deletion</h2>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete this employee?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={cancelDelete}
                className="px-4 py-2 text-sm rounded-md border text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm rounded-md bg-red-600 text-white hover:bg-red-700 cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
