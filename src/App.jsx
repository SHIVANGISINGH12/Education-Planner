import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [inputSubject, setInputSubject] = useState("");
    const [inputHours, setInputHours] = useState("");
    const [listOfTasks, setListofTasks] = useState(
        JSON.parse(localStorage.getItem("list")) || []
    );

    useEffect(() => {
        localStorage.setItem("list", JSON.stringify(listOfTasks));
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
            setListofTasks((prevList) => [
                ...prevList,
                { id, inputSubject, inputHours },
            ]);
            setInputSubject("");
            setInputHours("");
        }
    }

    function clearList() {
        localStorage.clear();
        setListofTasks([]);
    }

    function increment(id) {
        setListofTasks((prevList) =>
            prevList.map((task) =>
                task.id === id
                    ? { ...task, inputHours: task.inputHours + 1 }
                    : task
            )
        );
    }

    function decrement(id) {
        setListofTasks((prevList) =>
            prevList.map((task) =>
                task.id === id && task.inputHours > 0
                    ? { ...task, inputHours: task.inputHours - 1 }
                    : task
            )
        );
    }

    const listTorender = listOfTasks.map((task) => (
        <div className="row" key={task.id}>
            <p>{task.inputSubject}</p>
            <p>{task.inputHours}</p>
            <div className="btnRows">
                <button className="plus" onClick={() => increment(task.id)}>
                    +
                </button>
                <button className="minus" onClick={() => decrement(task.id)}>
                    -
                </button>
            </div>
        </div>
    ));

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
                <button className="clear" onClick={clearList}>
                    Clear
                </button>
            </div>
            <div className="outputContainer">{listTorender}</div>
        </div>
    );
}

export default App;
