import React, { useState } from "react";

const SubjectTab = ({ students, setStudents }) => {
  console.log(students);

  const [editSub, setEditSub] = useState(null);
  const [currSub, setCurrSub] = useState([]);
  console.log("editsub", editSub);

  const [currStud, setCurrStud] = useState("");
  console.log("currStud", currStud);

  const handleStudChange = (key, value) => {
    setCurrStud((prev) => {
      return { ...prev, [key]: value };
    });
  };

  const handleEdit = (subInd) => {
    setEditSub(subInd);
    setCurrStud(students.name);
    console.log("currStud", setCurrStud);
    setCurrSub(
      students[subInd].subjects.map((sub) => ({
        name: sub.name,
        marks: sub.marks,
      }))
    );
  };

  const handleSave = () => {
    setStudents((prev) =>
      prev.map((s, idx) =>
        idx === editSub
          ? {
              ...s,
              subjects: currSub,
            }
          : s
      )
    );
    setEditSub(null);
    setCurrSub([]);
  };

  const handleChange = (e, key, idx) => {
    setCurrSub((prev) => {
      const newArr = [...prev];
      newArr[idx][key] = e.target.value;
      console.log("newarr", newArr);
      return newArr;
    });
  };
  return (
    <div>
      <div>
        <h1 className="text-xl font-bold mb-4">Subject Table</h1>
        {students.length > 0 ? (
          <div className="space-y-4">
            {students.map((student, index) => (
              <div key={index} className="border p-4 rounded">
                {editSub !== index && (
                  <p className="text-lg font-medium">Student: {student.name}</p>
                )}
                {editSub === index && (
                  <input
                    className="border"
                    type="text"
                    value={currStud.name}
                    onChange={(e) => handleStudChange("name", e.target.value)}
                  ></input>
                )}
                {editSub !== index && (
                  <p className="text-lg font-medium">
                    RollNo: {student.rollNo}
                  </p>
                )}
                {editSub === index && (
                  <input
                    className="border"
                    type="number"
                    value={currStud.marks}
                    onChange={(e) => handleStudChange("marks", e.target.value)}
                  ></input>
                )}

                <div className="grid grid-cols-2 gap-2">
                  {student.subjects.map((subject, subInd) => (
                    <div key={subInd} className="p-2">
                      <p className="font-medium">{subject.name}</p>
                      {editSub !== index && <p>Marks: {subject.marks}</p>}
                      {editSub === index && (
                        <input
                          type="text"
                          className="border w-[60%]"
                          value={currSub[subInd]?.marks}
                          onChange={(e) => handleChange(e, "marks", subInd)}
                        ></input>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  className="border px-2 rounded bg-blue-400 text-white"
                  onClick={() => {
                    editSub === index ? handleSave(index) : handleEdit(index);
                  }}
                >
                  {editSub === index ? "Save" : "Edit"}
                </button>
                <button className="border px-2 rounded bg-red-600 text-white">
                  Delete
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div>No data found</div>
        )}
      </div>
    </div>
  );
};

export default SubjectTab;
