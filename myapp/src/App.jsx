// import Student from "./Student";

// const Stud={
//     "name":"Rahini",
//     "Regno": 212223230165,
//     "mark": 10
// }

// function calculategrade(mark){
//   if(mark>90) return "A";
//   else if(mark>80) return "B";
//   else if(mark>70) return "C";     
//   else if(mark>60) return "D";
//   else return "E";
// }

// function App(){
//   return(
//     <div>
//       <Student data = {Stud} total ={calculategrade} ></Student>
//     </div>
// )
// }

// export default App;


import React from "react";
import ExamPage from "./ExamPage";

function App() {
  return (
    <div>
      <ExamPage />
    </div>
  );
}

export default App;