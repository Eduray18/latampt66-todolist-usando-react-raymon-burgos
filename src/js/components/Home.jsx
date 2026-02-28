import React, { useState, useEffect } from "react";

const Home = () => {
    const [inputValue, setInputValue] = useState("");
    const [todos, setTodos] = useState([]);
    const user = "raymon_burgos"; 

    
    const getTasks = () => {
        console.log(`--- [GET] Pidiendo tareas al servidor para: ${user} ---`);
        fetch(`https://playground.4geeks.com/todo/users/${user}`)
            .then(resp => {
                console.log("Respuesta GET (Status):", resp.status);
                if (!resp.ok) throw new Error("No se pudo obtener la lista");
                return resp.json();
            })
            .then(data => {
                console.log("Tareas recibidas:", data.todos);
                setTodos(data.todos);
            })
            .catch(error => console.error("Error en el GET:", error));
    };

    
    useEffect(() => {
        getTasks();
    }, []);

    
    const addTask = (text) => {
        const newTask = { label: text, is_done: false };
        console.log("--- [POST] Enviando nueva tarea ---", newTask);

        fetch(`https://playground.4geeks.com/todo/todos/${user}`, {
            method: "POST",
            body: JSON.stringify(newTask),
            headers: { "Content-Type": "application/json" }
        })
        .then(resp => {
            console.log("Respuesta POST (Status):", resp.status);
            if (resp.ok) {
                console.log("¡Tarea guardada exitosamente!");
                getTasks(); // Sincronizamos con el servidor
            }
        })
        .catch(error => console.error("Error en el POST:", error));
    };

    
    const deleteTask = (id) => {
        console.log(`--- [DELETE] Eliminando tarea con ID: ${id} ---`);
        fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
            method: "DELETE"
        })
        .then(resp => {
            console.log("Respuesta DELETE (Status):", resp.status);
            if (resp.ok) {
                console.log("Tarea eliminada del servidor.");
                getTasks(); // Sincronizamos
            }
        })
        .catch(error => console.error("Error en el DELETE:", error));
    };

    
    const clearAllTasks = () => {
        console.warn("--- [LIMPIEZA] Reiniciando lista... ---");
        fetch(`https://playground.4geeks.com/todo/users/${user}`, {
            method: "DELETE"
        })
        .then(resp => {
            if (resp.ok) {
                console.log("Usuario borrado. Recreando usuario vacío...");
                return fetch(`https://playground.4geeks.com/todo/users/${user}`, { method: "POST" });
            }
        })
        .then(() => {
            setTodos([]);
            console.log("Lista limpia y usuario recreado.");
        })
        .catch(error => console.error("Error en la limpieza:", error));
    };

    return (
        <div className="container mt-5" style={{ width: "500px" }}>
            <h1 className="text-center display-1 opacity-25" style={{ color: "red" }}>todos</h1>
            <div className="card shadow">
                <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                        <input
                            type="text"
                            className="form-control border-0 fs-4"
                            placeholder="What needs to be done?"
                            onChange={(e) => setInputValue(e.target.value)}
                            value={inputValue}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && inputValue.trim() !== "") {
                                    addTask(inputValue.trim());
                                    setInputValue(""); 
                                }
                            }}
                        />
                    </li>
                    {todos.length === 0 ? (
                        <li className="list-group-item text-center text-muted py-4">No hay tareas, añade una nueva</li>
                    ) : (
                        todos.map((task) => (
                            <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center task-item py-3">
                                {task.label}
                                <span 
                                    className="text-danger delete-icon" 
                                    onClick={() => deleteTask(task.id)}
                                    style={{ cursor: "pointer" }}
                                >
                                    <i className="fa-solid fa-xmark">X</i>
                                </span>
                            </li>
                        ))
                    )}
                </ul>
                <div className="card-footer text-muted bg-white d-flex justify-content-between align-items-center" style={{ fontSize: "14px" }}>
                    <span>{todos.length} items left</span>
                    <button className="btn btn-sm btn-outline-danger border-0" onClick={clearAllTasks}>
                        Clear All
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;