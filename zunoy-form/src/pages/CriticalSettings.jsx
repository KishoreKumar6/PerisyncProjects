import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";


const CriticalSettings = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState(null);

  console.log(input);

  const fetchData = async () => {
    const token =
      "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjA2ODk3NzQsImlhdCI6MTc2MDUwOTc3NH0.W8vG7TfKU-hrmXMIzrR08iQih9qGyiibRoxJ0Org4W2RA3i7thJpQz7OWmAxgGOy9pqEfn4AvFRup-2IDSpPjQ";

    try {
      const res = await axios.delete(
        `	https://dev-api.zunoy.com/api/v1/zf/project/322/form?id=${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Deleted successful!");
      navigate("/");
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 border rounded-md  border-gray-300">
      <div className="py-5">
        <p className="text-xl font-bold">Delete Form</p>
        <p className="mt-2">
          Please delete this form only if necessary... To confirm, type{" "}
          <span className="text-red-600 font-bold">"DELETE"</span>
          <span className="text-sm">(case-sensitive)</span>
        </p>
        <input
          type="text"
          placeholder="Type DELETE to confirm"
          className="text-gray-700 border border-gray-300 md:w-100 w-full py-2 rounded-md mt-5 px-4"
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="">
          <button
            className={`text-white font-semibold px-3 py-1 mt-4 rounded-md ${input === "DELETE"
              ? "bg-red-500 cursor-pointer hover:bg-red-600"
              : "bg-red-200 cursor-not-allowed"
              }`}
            disabled={input !== "DELETE"}
            onClick={fetchData}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CriticalSettings;
