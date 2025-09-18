import React, { useState } from "react";

const AddSub = () => {
  const [fields, setFields] = useState([{ subject: "", marks: "" }]);

  const handleAddFields = () => {
    if (fields.length < 5) {
      setFields([...fields, { subject: "", marks: "" }]);
    }
  };

  const handleChange = (index, key, value) => {
    const updatedFields = [...fields];
    updatedFields[index][key] = value;
    setFields(updatedFields);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Subjects:", fields);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h1 className="font-semibold text-xl">New Subject</h1>
      {fields.map((field, index) => (
        <div key={index} className="space-y-2">
          <p>Subject</p>
          <input
            type="text"
            className="border px-2 rounded focus:outline-none focus:ring-2 ring-blue-400 border-gray-400 w-full"
            placeholder="Enter subject..."
            value={field.subject}
            onChange={(e) => handleChange(index, "subject", e.target.value)}
          />
          <p>Marks</p>
          <input
            type="text"
            className="border px-2 rounded focus:outline-none focus:ring-2 ring-blue-400 border-gray-400 w-full"
            placeholder="Enter marks..."
            value={field.marks}
            onChange={(e) => handleChange(index, "marks", e.target.value)}
          />
        </div>
      ))}
      <div className="space-x-2">
        <button
          type="button"
          className="border bg-blue-400 text-white px-4 py-1 rounded cursor-pointer"
          onClick={handleAddFields}
          disabled={fields.length >= 5}
        >
          Add
        </button>
        <button
          type="submit"
          className="border bg-green-500 text-white px-4 py-1 rounded cursor-pointer"
        >
          Submit
        </button>
      </div>
    </form>
  );
};

export default AddSub;
