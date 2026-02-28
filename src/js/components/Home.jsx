import React, { useState, useEffect } from "react";

const Home = () => {
	const [task, setTask] = useState("");
	const [list, setList] = useState([]);
	const user = "raymon_burgos";

	
	const getTasks = async () => {
		try {
			const resp = await fetch(`https://playground.4geeks.com/todo/users/${user}`);
			if (resp.ok) {
				const data = await resp.json();
				setList(data.todos);
				console.log("--- [GET] Lista cargada con éxito ---");
			} else {
				console.error("Error al cargar lista:", resp.status);
			}
		} catch (error) {
			console.error("Error de conexión en GET:", error);
		}
	};

	
	const addTask = async (e) => {
		if (e.key === "Enter" && task.trim() !== "") {
			try {
				const resp = await fetch(`https://playground.4geeks.com/todo/todos/${user}`, {
					method: "POST",
					body: JSON.stringify({ label: task, is_done: false }),
					headers: { "Content-Type": "application/json" }
				});
				if (resp.ok) {
					setTask(""); // Limpiamos el input
					await getTasks(); // Refrescamos la lista
					console.log("--- [POST] Tarea añadida ---");
				}
			} catch (error) {
				console.error("Error al añadir tarea:", error);
			}
		}
	};

	
	const deleteTask = async (id) => {
		try {
			const resp = await fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
				method: "DELETE"
			});
			if (resp.ok) {
				await getTasks(); // Refrescamos la lista
				console.log("--- [DELETE] Tarea eliminada ---");
			}
		} catch (error) {
			console.error("Error al borrar tarea:", error);
		}
	};

	
	const clearAllTasks = async () => {
		try {
			console.warn("--- [LIMPIEZA] Reiniciando lista... ---");
			
			
			const respDelete = await fetch(`https://playground.4geeks.com/todo/users/${user}`, {
				method: "DELETE"
			});

			if (respDelete.ok) {
				console.log("Usuario borrado. Recreando usuario vacío...");
				
				
				const respCreate = await fetch(`https://playground.4geeks.com/todo/users/${user}`, {
					method: "POST"
				});

				if (respCreate.ok) {
					setList([]); // Vaciamos la lista en pantalla
					console.log("Usuario recreado con éxito.");
				}
			}
		} catch (error) {
			console.error("Error en la limpieza total:", error);
		}
	};

	useEffect(() => {
		getTasks();
	}, []);

	return (
		<div className="container mt-5">
			<h1 className="text-center display-1 text-danger opacity-25">todos</h1>
			<div className="card shadow">
				<input
					type="text"
					className="form-control form-control-lg border-0"
					placeholder="What needs to be done?"
					value={task}
					onChange={(e) => setTask(e.target.value)}
					onKeyDown={addTask}
				/>
				<ul className="list-group list-group-flush">
					{list.length === 0 ? (
						<li className="list-group-item text-muted text-center">No tasks, add a new one</li>
					) : (
						list.map((item) => (
							<li key={item.id} className="list-group-item d-flex justify-content-between align-items-center task-item">
								{item.label}
								<button 
									className="btn btn-outline-danger btn-sm border-0" 
									onClick={() => deleteTask(item.id)}
								>X</button>
							</li>
						))
					)}
				</ul>
				<div className="card-footer d-flex justify-content-between align-items-center text-muted small">
					<span>{list.length} items left</span>
					<button className="btn btn-link btn-sm text-danger text-decoration-none" onClick={clearAllTasks}>
						Clear All
					</button>
				</div>
			</div>
		</div>
	);
};

export default Home;