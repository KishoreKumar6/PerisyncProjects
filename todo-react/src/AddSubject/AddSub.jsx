import React, { useState } from "react";

const AddSub = ({ setStudents }) => {
  const [fields, setFields] = useState([
    {
      name: "",
      marks: "",
    },
  ]);

  const handleAddFields = () => {
    console.log("fieldLength", fields.length);

    if (fields.length < 5) {
      setFields([...fields, { subject: "", marks: "" }]);
    }
  };
  console.log(fields);

  const [studentForm, setStudentForm] = useState({
    name: "",
    rollNo: "",
    attendedExam: true,
    subjects: [],
  });

  function resetForm() {
    setStudentForm({
      name: "",
      rollNo: "",
      attendedExam: true,
      subjects: [],
    });

    setFields([
      {
        name: "",
        marks: "",
      },
    ]);
  }

  const handleInputChange = (key, value) => {
    setStudentForm((prev) => {
      return { ...prev, [key]: value };
    });
  };

  const handleChange = (e, key, idx) => {
    setFields((prev) => {
      const newArr = [...prev];
      newArr[idx][key] = e.target.value;
      console.log("newarr", newArr);
      return newArr;
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <div className="m-5">
        <h1>Add Students</h1>
        <div className="flex justify-between mt-4 ">
          <div>
            <div className="flex">
              <div>
                <label className="text-lg mr-2">Name</label>
                <input
                  className="border mb-3 w-[70%] ml-2 rounded-md border-gray-400"
                  type="text"
                  onChange={(e) => {
                    handleInputChange("name", e.target.value);
                  }}
                  name="name"
                  value={studentForm.name}
                ></input>
              </div>
              <div>
                <label className="text-lg">RollNo</label>
                <input
                  className="border mb-3 rounded-md w-[70%] ml-2 border-gray-400"
                  type="number"
                  onChange={(e) => {
                    handleInputChange("rollNo", e.target.value);
                  }}
                  name="rollNo"
                  value={studentForm.rollNo}
                ></input>
              </div>
            </div>
          </div>
          <div></div>
        </div>
      </div>
      <h1 className="font-semibold text-xl">New Subject</h1>
      <div>
        {fields.map((field, idx) => {
          console.log("field", field);
          return (
            <div key={idx} className="flex gap-5">
              <div>
                <p>Subject</p>
                <input
                  type="text"
                  className="border px-2 rounded focus:outline-none focus:ring-2 ring-blue-400 border-gray-400"
                  placeholder="Enter subject... "
                  onChange={(e) => handleChange(e, "name", idx)}
                  value={field.name}
                ></input>
              </div>
              <div>
                <p>Marks</p>
                <input
                  type="text"
                  className="border px-2 rounded focus:outline-none focus:ring-2 ring-blue-400 border-gray-400"
                  placeholder="Enter marks..."
                  onChange={(e) => handleChange(e, "marks", idx)}
                  value={field.marks}
                ></input>
              </div>
            </div>
          );
        })}{" "}
        <div className="mt-5">
          <button
            className="border bg-blue-400 text-white px-2 cursor-pointer"
            onClick={handleAddFields}
          >
            Add
          </button>
          <button
            onClick={() => {
              console.log("submit", fields);
              setStudents((prev) => {
                prev = [...prev, { ...studentForm, subjects: [...fields] }];
                return prev;
              });

              resetForm();
            }}
            className="border bg-blue-400 text-white px-2 cursor-pointer"
          >
            Submit
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddSub;
