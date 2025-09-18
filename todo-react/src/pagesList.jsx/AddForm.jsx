import React, { useState } from "react";

const AddForm = ({ setStudents }) => {
  const [studentForm, setStudentForm] = useState({
    name: "",
    rollNo: "",
    attendedExam: true,
    subjects: [
      { name: "Math", marks: "" },
      { name: "English", marks: "" },
      { name: "Science", marks: "" },
      { name: "History", marks: "" },
      { name: "Geography", marks: "" },
    ],
  });

  function resetForm() {
    setStudentForm({
      name: "",
      rollNo: "",
      attendedExam: true,
      subjects: [
        { name: "Math", marks: "" },
        { name: "English", marks: "" },
        { name: "Science", marks: "" },
        { name: "History", marks: "" },
        { name: "Geography", marks: "" },
      ],
    });
  }
  const handleInputChange = (key, value) => {
    setStudentForm((prev) => {
      return { ...prev, [key]: value };
    });
  };
  return (
    <div>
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
              <div>
                <p>Subjects</p>
                <div className="mt-3 ">
                  {studentForm.subjects.map((sub, subIdx) => {
                    return (
                      <div className="mt-3" key={sub.name}>
                        <label className="text-lg">{sub.name}</label>
                        <input
                          className="border w-[70%] border-gray-400 ml-7"
                          value={sub.marks}
                          type="number"
                          onChange={(e) => {
                            setStudentForm((prev) => {
                              const newObj = { ...prev };
                              newObj.subjects[subIdx].marks = e.target.value;
                              return newObj;
                            });
                          }}
                        ></input>
                      </div>
                    );
                  })}
                </div>
                {/* <div className="mt-3">
                  <label className="text-lg">Science</label>
                  <input className="border w-[70%] border-gray-400 ml-7"></input>
                </div>
                <div className="mt-3">
                  <label className="text-lg">History</label>
                  <input className="border w-[70%] border-gray-400 ml-7"></input>
                </div>
                <div className="mt-3">
                  <label className="text-lg">Geography</label>
                  <input className="border w-[70%] border-gray-400"></input>
                </div> */}
              </div>
            </div>
            <div>
              <div>
                <button
                  className="px-4 py-2 text-base bg-blue-400"
                  onClick={() => {
                    setStudents((prev) => {
                      console.log("add previous ", prev);
                      prev = [...prev, studentForm];
                      console.log("add now ", prev);

                      return prev;
                    });
                    resetForm();
                  }}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddForm;
