import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [inputSubject, setInputSubject] = useState("");
  const [inputHours, setInputHours] = useState("");
  const [listOfTasks, setListofTasks] = useState([]);

  useEffect(() => {
    console.log("updated array: ", listOfTasks);
  }, [listOfTasks]);

  function handleSubjectInput(e) {
    setInputSubject(e.target.value);
  }

  function handleHoursInput(e) {
    const value = e.target.value;
    setInputHours(Number(value));
  }

  function addToList() {
    if (inputHours != "" && inputSubject != "") {
      let id = Date.now();
      setListofTasks((listOfTasks) => [
        ...listOfTasks,
        { id, inputSubject, inputHours },
      ]);
      setInputSubject("");
      setInputHours("");
    }
  }

  function increment(id) {
    setListofTasks((listOfTasks) =>
      listOfTasks.map((task) =>
        task.id === id ? { ...task, inputHours: task.inputHours + 1 } : task
      )
    );
  }

  function decrement(id) {
    setListofTasks((listOfTasks) =>
      listOfTasks.map((task) =>
        task.id === id && task.inputHours > 0
          ? { ...task, inputHours: task.inputHours - 1 }
          : task
      )
    );
  }

  return (
    <div className="container">
      <h1>EDUCATION PLANNER</h1>
      <div className="inputContainer">
        <input
          type="text"
          placeholder="Subject"
          className="subjectInput"
          onChange={handleSubjectInput}
          value={inputSubject}
        ></input>
        <input
          type="number"
          min="0"
          placeholder="Hours"
          className="hoursInput"
          onChange={handleHoursInput}
          value={inputHours}
        ></input>
        <button className="add" onClick={addToList}>
          Add
        </button>
      </div>
      <div className="outputContainer">
        {listOfTasks.map((task) => (
          <div className="row" key={task.id}>
            <p key={task.id}>{task.inputSubject}</p>
            <p key={task.id}>{task.inputHours}</p>
            <div className="btnRows" key={task.id}>
              <button className="plus" onClick={() => increment(task.id)}>
                +
              </button>
              <button className="minus" onClick={() => decrement(task.id)}>
                -
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
