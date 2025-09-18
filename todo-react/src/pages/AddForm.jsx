// import { useState } from "react";

// const AddForm = ({ setStudents }) => {

//   const [studentForm, setStudentForm] = useState({
//     name: "",
//     rollNo: "",
//     attendedExam: true,
//     subjects: [
//       { name: "Math", marks: 88 },
//       { name: "English", marks: 91 },
//       { name: "Science", marks: 85 },
//       { name: "History", marks: 87 },
//       { name: "Geography", marks: 90 },
//     ],
//   });

//   function handleStudentForm(key, value) {
//     setStudentForm((prev) => {
//       return { ...prev, [key]: value };
//     });
//   }
//   return (
//     <form
//       onSubmit={(e) => {
//         e.preventDefault();
//       }}
//     >
//       <div className="m-5">
//         <h1>Add Students</h1>
//         <div className="flex justify-between mt-4 w-[60%]">
//           <div>
//             <div>
//               <label className="text-lg mr-2">Name</label>
//               <input
//                 className="border mb-3 w-[70%] ml-2 rounded-md border-gray-400"
//                 type="text"
//                 onChange={(e) => {
//                   handleStudentForm("name", e.target.value);
//                 }}
//                 name="name"
//                 value={studentForm.name}
//               ></input>
//             </div>
//             <div>
//               <label className="text-lg">RollNo</label>
//               <input
//                 className="border mb-3 rounded-md w-[70%] ml-2 border-gray-400"
//                 type="number"
//                 onChange={(e) => handleStudentForm("rollNo", e.target.value)}
//               ></input>
//             </div>
//           </div>
//           <div>
//             <div>
//               <label className="text-lg">Subjects</label>
//               <input
//                 className="border mb-3 rounded-md w-[70%] ml-2 border-gray-400"
//                 type="text"
//               ></input>
//             </div>
//             <div>
//               <label className="text-lg mr-4">Marks</label>
//               <input
//                 className="border mb-3 w-[70%] ml-2 rounded-md border-gray-400"
//                 type="text"
//               ></input>
//             </div>

//             <div>
//               <button
//                 onClick={() => {
//                   setStudents((prev) => {
//                     console.log("prev", prev);
//                     return [...prev, studentForm];
//                   });
//                 }}
//                 className="px-4 py-2 text-base bg-blue-400"
//               >
//                 Submit
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default AddForm;

import React, { useState } from "react";

const AddForm = ({ setStudents }) => {
  const [studentForm, setStudentForm] = useState({
    name: "",
    rollNo: "",
    subjects: [
      { name: "Math", marks: 78 },
      { name: "English", marks: 85 },
      { name: "Science", marks: 69 },
      { name: "History", marks: 74 },
      { name: "Geography", marks: 80 },
    ],
  });

  const handleStudentForm = (key, value) => {
    setStudentForm((prev) => {
      return { ...prev, [key]: value };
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
        <div className="flex justify-between mt-4 w-[60%]">
          <div>
            <div>
              <label className="text-lg mr-2">Name</label>
              <input
                className="border mb-3 w-[70%] ml-2 rounded-md border-gray-400"
                type="text"
                onChange={(e) => {
                  handleStudentForm("name", e.target.value);
                }}
                name="name"
                value={studentForm.name}
              ></input>
            </div>
            <div>
              <label className="text-lg">RollNo</label>
              <input
                className="border mb-3 rounded-md w-[7
                0%] ml-2 border-gray-400"
                type="number"
                onChange={(e) => {
                  handleStudentForm("rollNo", e.target.value);
                }}
                value={studentForm.rollNo}
              ></input>
            </div>
          </div>
          <div>
            {/* <div>
              <label className="text-lg">Subjects</label>
              <input
                className="border mb-3 rounded-md w-[70%] ml-2 border-gray-400"
                type="text"
              ></input>
            </div> */}
            {/* <div>
              <label className="text-lg mr-4">Marks</label>
              <input
                className="border mb-3 w-[70%] ml-2 rounded-md border-gray-400"
                type="text"
              ></input>
            </div> */}

            <div>
              <button
                className="px-4 py-2 text-base bg-blue-400"
                onClick={() => {
                  setStudents((prev) => [...prev, studentForm]);
                  setStudentForm({
                    name: "",
                    rollNo: "",
                  });
                }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default AddForm;
