import { useState } from "react";

const User = ({ students, setStudents }) => {
  // students.students.map((student) => {
  //   student.subjects.map((subject) => {
  //     console.log(subject.name);
  //   });
  // });

  function handleDelete(studentIdx) {
    setStudents((prev) => prev.filter((_, idx) => idx !== studentIdx));
  }

  const [editIndex, setEditIndex] = useState(-1);
  const [editValue, setEditValue] = useState("");
  console.log(editIndex);
  return (
    <div>
      <div>
        {students.length > 0 ? (
          students.map((student, stIdx) => (
            <div key={student.rollNo}>
              <div className="border rounded-xl px-10 py-3 flex justify-between mb-4">
                <div>
                  <div>
                    {/* {stIdx} */}
                    <label className="text-lg font-semibold mr-3">
                      Roll No:
                    </label>
                  </div>
                  <div>
                    <label className="text-lg font-semibold mr-3">Name:</label>
                    {editIndex !== stIdx && (
                      <div>
                        <span className="text-lg">{student.name}</span>
                        <span className="text-lg">{student.rollNo}</span>
                      </div>
                    )}
                    {editIndex === stIdx && (
                      <input
                        className="border"
                        type="text"
                        value={editValue}
                        onChange={(e) => {
                          setEditValue(e.target.value);
                        }}
                      />
                    )}
                  </div>
                  <div>
                    <label className="text-lg font-semibold  mr-3">
                      Class:
                    </label>
                    <span className="text-lg">{students.class}</span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between gap-5">
                    <div>
                      <label className="text-lg font-semibold">Subject</label>
                      <div>
                        {student.subjects.length > 0 ? (
                          <div>
                            {student.subjects.map((subject) => (
                              <div key={subject.name}>
                                <div className="flex justify-between gap-3">
                                  <div className="text-lg">{subject.name}</div>
                                  <div className="text-lg relative left-12">
                                    {subject.marks}
                                  </div>
                                </div>
                              </div>
                            ))}
                            {editIndex !== stIdx && (
                              <button
                                onClick={() => {
                                  setEditValue(student.name);
                                  setEditIndex(stIdx);
                                  console.log(stIdx);
                                }}
                              >
                                Edit
                              </button>
                            )}
                            {editIndex === stIdx && (
                              <button
                                onClick={() => {
                                  setStudents((prev) => {
                                    const newArr = [...prev];
                                    newArr.forEach((s, idx) => {
                                      if (idx === editIndex) {
                                        s.name = editValue;
                                      }
                                    });
                                    return newArr;
                                  });

                                  setEditIndex(-1);
                                }}
                              >
                                Save
                              </button>
                            )}
                            <button
                              className="border"
                              onClick={() => {
                                handleDelete(stIdx);
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        ) : (
                          <div>No subjects</div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="text-lg font-semibold">Marks</label>
                      <span className="text-lg"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div>No data found</div>
        )}
      </div>
    </div>
  );
};

export default User;
