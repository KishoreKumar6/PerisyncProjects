// import React, { useEffect, useState } from "react";
// import User from "./pages/User";
// import AddForm from "./pages/AddForm";

// const App = () => {
//   const classroom = {
//     class: 10,
//     id: 1,
//     students: [
//       {
//         name: "Student 1",
//         rollNo: 101,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 78 },
//           { name: "English", marks: 85 },
//           { name: "Science", marks: 69 },
//           { name: "History", marks: 74 },
//           { name: "Geography", marks: 80 },
//         ],
//       },
//       {
//         name: "Student 2",
//         rollNo: 102,
//         attendedExam: false,
//         subjects: [
//           { name: "Math", marks: 55 },
//           { name: "English", marks: 65 },
//           { name: "Science", marks: 72 },
//           { name: "History", marks: 48 },
//           { name: "Geography", marks: 60 },
//         ],
//       },
//       {
//         name: "Student 3",
//         rollNo: 103,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 92 },
//           { name: "English", marks: 88 },
//           { name: "Science", marks: 95 },
//           { name: "History", marks: 90 },
//           { name: "Geography", marks: 85 },
//         ],
//       },
//       {
//         name: "Student 4",
//         rollNo: 104,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 67 },
//           { name: "English", marks: 70 },
//           { name: "Science", marks: 75 },
//           { name: "History", marks: 64 },
//           { name: "Geography", marks: 72 },
//         ],
//       },
//       {
//         name: "Student 5",
//         rollNo: 105,
//         attendedExam: false,
//         subjects: [
//           { name: "Math", marks: 40 },
//           { name: "English", marks: 55 },
//           { name: "Science", marks: 50 },
//           { name: "History", marks: 45 },
//           { name: "Geography", marks: 52 },
//         ],
//       },
//       {
//         name: "Student 6",
//         rollNo: 106,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 82 },
//           { name: "English", marks: 77 },
//           { name: "Science", marks: 88 },
//           { name: "History", marks: 80 },
//           { name: "Geography", marks: 86 },
//         ],
//       },
//       {
//         name: "Student 7",
//         rollNo: 107,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 60 },
//           { name: "English", marks: 58 },
//           { name: "Science", marks: 63 },
//           { name: "History", marks: 55 },
//           { name: "Geography", marks: 62 },
//         ],
//       },
//       {
//         name: "Student 8",
//         rollNo: 108,
//         attendedExam: false,
//         subjects: [
//           { name: "Math", marks: 48 },
//           { name: "English", marks: 50 },
//           { name: "Science", marks: 45 },
//           { name: "History", marks: 52 },
//           { name: "Geography", marks: 40 },
//         ],
//       },
//       {
//         name: "Student 9",
//         rollNo: 109,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 88 },
//           { name: "English", marks: 91 },
//           { name: "Science", marks: 85 },
//           { name: "History", marks: 87 },
//           { name: "Geography", marks: 90 },
//         ],
//       },
//       {
//         name: "Student 10",
//         rollNo: 110,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 73 },
//           { name: "English", marks: 76 },
//           { name: "Science", marks: 70 },
//           { name: "History", marks: 78 },
//           { name: "Geography", marks: 75 },
//         ],
//       },
//     ],
//   };
//   const [students, setStudents] = useState(classroom.students);

//   return (
//     <div>
//       <div className="text-2xl p-10">
//         <h1 className="font-bold">Student Table</h1>
//         <div>
//           <AddForm setStudents={setStudents} />
//         </div>
//         <User students={students} setStudents={setStudents} />
//       </div>
//     </div>
//   );
// };

// export default App;

// import React, { useState } from "react";
// import AddForm from "./pagesList.jsx/AddForm";
// import UserrList from "./pagesList.jsx/UserrList";

// const App = () => {
//   const classroom = {
//     class: 10,
//     id: 1,
//     students: [
//       {
//         name: "Student 1",
//         rollNo: 101,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 78 },
//           { name: "English", marks: 85 },
//           { name: "Science", marks: 69 },
//           { name: "History", marks: 74 },
//           { name: "Geography", marks: 80 },
//         ],
//       },
//       {
//         name: "Student 2",
//         rollNo: 102,
//         attendedExam: false,
//         subjects: [
//           { name: "Math", marks: 55 },
//           { name: "English", marks: 65 },
//           { name: "Science", marks: 72 },
//           { name: "History", marks: 48 },
//           { name: "Geography", marks: 60 },
//         ],
//       },
//       {
//         name: "Student 3",
//         rollNo: 103,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 92 },
//           { name: "English", marks: 88 },
//           { name: "Science", marks: 95 },
//           { name: "History", marks: 90 },
//           { name: "Geography", marks: 85 },
//         ],
//       },
//       {
//         name: "Student 4",
//         rollNo: 104,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 67 },
//           { name: "English", marks: 70 },
//           { name: "Science", marks: 75 },
//           { name: "History", marks: 64 },
//           { name: "Geography", marks: 72 },
//         ],
//       },
//       {
//         name: "Student 5",
//         rollNo: 105,
//         attendedExam: false,
//         subjects: [
//           { name: "Math", marks: 40 },
//           { name: "English", marks: 55 },
//           { name: "Science", marks: 50 },
//           { name: "History", marks: 45 },
//           { name: "Geography", marks: 52 },
//         ],
//       },
//       {
//         name: "Student 6",
//         rollNo: 106,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 82 },
//           { name: "English", marks: 77 },
//           { name: "Science", marks: 88 },
//           { name: "History", marks: 80 },
//           { name: "Geography", marks: 86 },
//         ],
//       },
//       {
//         name: "Student 7",
//         rollNo: 107,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 60 },
//           { name: "English", marks: 58 },
//           { name: "Science", marks: 63 },
//           { name: "History", marks: 55 },
//           { name: "Geography", marks: 62 },
//         ],
//       },
//       {
//         name: "Student 8",
//         rollNo: 108,
//         attendedExam: false,
//         subjects: [
//           { name: "Math", marks: 48 },
//           { name: "English", marks: 50 },
//           { name: "Science", marks: 45 },
//           { name: "History", marks: 52 },
//           { name: "Geography", marks: 40 },
//         ],
//       },
//       {
//         name: "Student 9",
//         rollNo: 109,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 88 },
//           { name: "English", marks: 91 },
//           { name: "Science", marks: 85 },
//           { name: "History", marks: 87 },
//           { name: "Geography", marks: 90 },
//         ],
//       },
//       {
//         name: "Student 10",
//         rollNo: 110,
//         attendedExam: true,
//         subjects: [
//           { name: "Math", marks: 73 },
//           { name: "English", marks: 76 },
//           { name: "Science", marks: 70 },
//           { name: "History", marks: 78 },
//           { name: "Geography", marks: 75 },
//         ],
//       },
//     ],
//   };

//   const [students, setStudents] = useState(classroom.students);
//   const [editIndex, setEditIndex] = useState(-1);

//   return (
//     <div>
//       <div className="text-2xl p-10">
//         <h1 className="font-bold">Student Table</h1>
//         <div>
//           <AddForm setStudents={setStudents} editIndex={editIndex}/>
//         </div>
//         <div>
//           <UserrList students={students} setStudents={setStudents} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;

import React, { useState } from "react";
import AddSub from "./AddSubject/AddSub";
import SubjectTab from "./AddSubject/SubjectTab";

const App = () => {
  const classroom = {
    class: 10,
    id: 1,
    students: [
      {
        name: "Student 1",
        rollNo: 101,
        attendedExam: true,
        subjects: [
          { name: "Math", marks: 78 },
          { name: "English", marks: 85 },
          { name: "Science", marks: 69 },
          { name: "History", marks: 74 },
          { name: "Geography", marks: 80 },
        ],
      },
      {
        name: "Student 2",
        rollNo: 102,
        attendedExam: false,
        subjects: [
          { name: "Math", marks: 55 },
          { name: "English", marks: 65 },
          { name: "Science", marks: 72 },
          { name: "History", marks: 48 },
          { name: "Geography", marks: 60 },
        ],
      },
      {
        name: "Student 3",
        rollNo: 103,
        attendedExam: true,
        subjects: [
          { name: "Math", marks: 92 },
          { name: "English", marks: 88 },
          { name: "Science", marks: 95 },
          { name: "History", marks: 90 },
          { name: "Geography", marks: 85 },
        ],
      },
      {
        name: "Student 4",
        rollNo: 104,
        attendedExam: true,
        subjects: [
          { name: "Math", marks: 67 },
          { name: "English", marks: 70 },
          { name: "Science", marks: 75 },
          { name: "History", marks: 64 },
          { name: "Geography", marks: 72 },
        ],
      },
      {
        name: "Student 5",
        rollNo: 105,
        attendedExam: false,
        subjects: [
          { name: "Math", marks: 40 },
          { name: "English", marks: 55 },
          { name: "Science", marks: 50 },
          { name: "History", marks: 45 },
          { name: "Geography", marks: 52 },
        ],
      },
      {
        name: "Student 6",
        rollNo: 106,
        attendedExam: true,
        subjects: [
          { name: "Math", marks: 82 },
          { name: "English", marks: 77 },
          { name: "Science", marks: 88 },
          { name: "History", marks: 80 },
          { name: "Geography", marks: 86 },
        ],
      },
      {
        name: "Student 7",
        rollNo: 107,
        attendedExam: true,
        subjects: [
          { name: "Math", marks: 60 },
          { name: "English", marks: 58 },
          { name: "Science", marks: 63 },
          { name: "History", marks: 55 },
          { name: "Geography", marks: 62 },
        ],
      },
      {
        name: "Student 8",
        rollNo: 108,
        attendedExam: false,
        subjects: [
          { name: "Math", marks: 48 },
          { name: "English", marks: 50 },
          { name: "Science", marks: 45 },
          { name: "History", marks: 52 },
          { name: "Geography", marks: 40 },
        ],
      },
      {
        name: "Student 9",
        rollNo: 109,
        attendedExam: true,
        subjects: [
          { name: "Math", marks: 88 },
          { name: "English", marks: 91 },
          { name: "Science", marks: 85 },
          { name: "History", marks: 87 },
          { name: "Geography", marks: 90 },
        ],
      },
      {
        name: "Student 10",
        rollNo: 110,
        attendedExam: true,
        subjects: [
          { name: "Math", marks: 73 },
          { name: "English", marks: 76 },
          { name: "Science", marks: 70 },
          { name: "History", marks: 78 },
          { name: "Geography", marks: 75 },
        ],
      },
    ],
  };
  const [students, setStudents] = useState(classroom.students);
  return (
    <div className="p-10">
      <div className="text-2xl font-semibold">Add Subjects</div>
      <div>
        <AddSub setStudents={setStudents}/>
      </div>
      <div>
        <SubjectTab students={students} setStudents={setStudents} />
      </div>
    </div>
  );
};

export default App;
