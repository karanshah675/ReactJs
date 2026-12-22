import { useState } from "react";
import "./TodoApp.css";

export default function TodoApp() {
    const [todos, setTodos] = useState(["Meditation", "Running"]);
    const [newTodo, setNewTodo] = useState("");

    function updateTodo(e) {
        setNewTodo(e.target.value);
    }

    function addTodo() {
        setTodos([...todos, newTodo]);
    }
    function deleteTodo(index) {
        // 
        setTodos((tod)=>{
            return tod.filter((e, i) => i !== index)
        })
    }

    return (
        <div className="todo-container">
            <h1>My Tasks</h1>
            <p className="subtitle">
                A little progress every day.
            </p>

            <div className="addTask">
                <input
                    type="text"
                    name="task"
                    placeholder="What do you need to do?"
                    value={newTodo}
                    onChange={updateTodo}
                />
                <button onClick={addTodo}>+ Add Task</button>
            </div>

            <ul className="tasks">

                {todos.map((e, index) => (
                    <li key={index}>{e}   <button onClick={() => deleteTodo(index)}>
                    Delete
                </button></li>
                ))}
              
            </ul>

            <p className="task-count">
                {todos.length} tasks remaining
            </p>
        </div>
    );
}