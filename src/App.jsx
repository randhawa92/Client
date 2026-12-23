
import axios from "axios";
import "./App.css";
import { useState } from "react";

function App() {
  const [name, sname] = useState("");
  const [age, sage] = useState("");
  const [s, ss] = useState([]);

  const add = async () => {
    await axios.post("https://student-bxlg.onrender.com/add", {
      name: name,
      age: age
    });

    alert("Students added");
  };

  const get = async () => {
    const r = await axios.get("https://student-bxlg.onrender.com/students");

    ss(r.data);
    console.log(r.data);
  };

  return (
    <>
      <h2>ADD STUDENTS</h2>

      <input
        placeholder="Enter your Name"
        onChange={(e) => sname(e.target.value)}
      />

      <input
        placeholder="Enter your age"
        onChange={(e) => sage(e.target.value)}
      />

      <button onClick={add}>ADD STUDENT</button>

      <h2>FIND STUDENTS</h2>

      <button onClick={get}>FIND STUDENTS</button>

      {s.map((st) => (
        <p key={st._id}>
          {st.name} and {st.age}
        </p>
      ))}
    </>
  );
}

export default App;