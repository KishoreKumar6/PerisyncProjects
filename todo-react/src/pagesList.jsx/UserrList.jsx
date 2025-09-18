import React, { useState } from "react";

const UserrList = ({ students, setStudents }) => {
  const [editIndex, setEditIndex] = useState(-1);
  const [editValue, setEditValue] = useState("");
  const [editRollNo, setEditRollNo] = useState("");
  const [editSubject, setEditSubject] = useState([]);
  console.log(editSubject);

  const handleDelete = (Ind) => {
    setStudents((prev) => prev.filter((s, i) => i !== Ind));
  };

  return (
    <div>
      <h1>User List</h1>
      <div>
        {students.length > 0 ? (
          students.map((student, stInd) => (
            <div key={student.rollNo} className="border p-2 mb-4">
              <div>
                <label>Name</label>
                {editIndex !== stInd ? (
                  <p>{student.name}</p>
                ) : (
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="border"
                  />
                )}
              </div>

              <div>
                <label>Roll No</label>
                {editIndex !== stInd ? (
                  <p>{student.rollNo}</p>
                ) : (
                  <input
                    className="border"
                    value={editRollNo}
                    onChange={(e) => setEditRollNo(e.target.value)}
                  />
                )}
              </div>

              <div>
                <label>Subjects</label>
                {student.subjects.map((subject, subjInd) => (
                  <div key={subject.name} className="flex gap-4 items-center">
                    <p>{subject.name}</p>
                    {editIndex !== stInd ? (
                      <p>{subject.marks}</p>
                    ) : (
                      <input
                        className="border"
                        type="number"
                        value={editSubject[subjInd]?.marks}
                        onChange={(e) => {
                          const updatedSubjects = [...editSubject];
                          updatedSubjects[subjInd] = {
                            ...updatedSubjects[subjInd],
                            marks: e.target.value,
                          };
                          setEditSubject(updatedSubjects);
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-2">
                {editIndex !== stInd ? (
                  <button
                    className="border px-2"
                    onClick={() => {
                      setEditIndex(stInd);
                      setEditValue(student.name);
                      setEditRollNo(student.rollNo);
                      setEditSubject(
                        student.subjects.map((sub) => ({
                          name: sub.name,
                          marks: sub.marks,
                        }))
                      );
                    }}
                  >
                    Edit
                  </button>
                ) : (
                  <button
                    className="border px-2"
                    onClick={() => {
                      setStudents((prev) =>
                        prev.map((s, idx) =>
                          idx === editIndex
                            ? {
                                ...s,
                                name: editValue,
                                rollNo: editRollNo,
                                subjects: editSubject,
                              }
                            : s
                        )
                      );
                      setEditIndex(-1);
                      setEditValue("");
                      setEditRollNo("");
                      setEditSubject([]);
                    }}
                  >
                    Save
                  </button>
                )}
                <button
                  className="border px-2 ml-2"
                  onClick={() => handleDelete(stInd)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div>No Data found</div>
        )}
      </div>
    </div>
  );
};

export default UserrList;
