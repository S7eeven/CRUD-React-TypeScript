import { useTaskStore } from "./store";

describe("Task Store", () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [] });
  });

  test("agrega una tarea", () => {
    const task = {
      id: 1,
      name: "Nueva tarea",
      status: "Por hacer",
      priority: "Alta",
      due_date: "2025-12-31",
    };
    useTaskStore.getState().addTask(task);
    const tasks = useTaskStore.getState().tasks;
    expect(tasks).toHaveLength(1);
    expect(tasks[0].name).toBe("Nueva tarea");
  });

  test("actualiza una tarea", () => {
    useTaskStore.setState({
      tasks: [{ id: 1, name: "Viejo", status: "Por hacer", priority: "Alta", due_date: "2025-12-31" }],
    });

    useTaskStore.getState().updateTask(1, { name: "Actualizado" });
    const updated = useTaskStore.getState().tasks[0];
    expect(updated.name).toBe("Actualizado");
  });

  test("elimina una tarea", () => {
    useTaskStore.setState({
      tasks: [{ id: 1, name: "Eliminar", status: "Por hacer", priority: "Alta", due_date: "2025-12-31" }],
    });

    useTaskStore.getState().deleteTask(1);
    expect(useTaskStore.getState().tasks).toHaveLength(0);
  });
});
