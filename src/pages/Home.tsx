import { useEffect, useState } from "react";
import { useTaskStore } from "../features/tasks/store";
import { getTasks } from "../features/tasks/api";
import { TaskCard } from "../features/tasks/TaskCard";
import { TaskModal } from "../features/tasks/TaskModal";
import type { Task } from "../features/tasks/store";

export function Home() {
    const { tasks, setTasks } = useTaskStore();
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState({ status: "", priority: "" });
    const [groupBy, setGroupBy] = useState<"estado" | "prioridad" | "fecha">("estado");
    const [showModal, setShowModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    useEffect(() => {
        getTasks().then((res) => {
            const validTasks = res.data.filter((t: any) => t && t.name);
            setTasks(validTasks);
        });
    }, [setTasks]);

    const filteredTasks = tasks.filter((task) => {
        if (!task || !task.name) return false;
        const matchesSearch = task.name.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = filter.status ? task.status === filter.status : true;
        const matchesPriority = filter.priority ? task.priority === filter.priority : true;
        return matchesSearch && matchesStatus && matchesPriority;
    });

    const grouped = groupBy === "estado"
        ? ["Por hacer", "En progreso", "Completada"]
        : groupBy === "prioridad"
            ? ["Baja", "Media", "Alta"]
            : Array.from(new Set(filteredTasks.map((t) => t.due_date)));

    return (
        <div className="p-4">
            <header className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h1 className="text-2xl font-bold">Lista de Tareas</h1>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Buscar..."
                        className="border p-2 rounded"
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select onChange={(e) => setFilter({ ...filter, status: e.target.value })}>
                        <option value="">Estado</option>
                        <option value="Por hacer">Por hacer</option>
                        <option value="En progreso">En progreso</option>
                        <option value="Completada">Completada</option>
                    </select>
                    <select onChange={(e) => setFilter({ ...filter, priority: e.target.value })}>
                        <option value="">Prioridad</option>
                        <option value="Baja">Baja</option>
                        <option value="Media">Media</option>
                        <option value="Alta">Alta</option>
                    </select>
                    <select onChange={(e) => setGroupBy(e.target.value as "estado" | "prioridad" | "fecha")}>
                        <option value="estado">estado</option>
                        <option value="prioridad">prioridad</option>
                        <option value="fecha">entrega</option>
                    </select>
                    <button onClick={() => setShowModal(true)} className="bg-blue-500 text-white px-4 py-2 rounded">
                        + Add Task
                    </button>
                </div>
            </header>

            <section className="grid md:grid-cols-3 gap-4 mt-6">
                {grouped.map((group) => (
                    <div key={group}>
                        <h2 className="text-lg font-semibold mb-2">{group}</h2>
                        <div className="space-y-4">
                            {filteredTasks
                                .filter((t) => t[groupBy === "fecha" ? "due_date" : groupBy === "estado" ? "status" : "priority"] === group)
                                .map((task) => (
                                    <div key={task.id} onClick={() => { setSelectedTask(task); setShowModal(true); }}>
                                        <TaskCard task={task} viewType={groupBy} />
                                    </div>
                                ))}
                        </div>
                    </div>
                ))}
            </section>

            {showModal && (
                <TaskModal
                    task={selectedTask}
                    onClose={() => { setShowModal(false); setSelectedTask(null); }}
                />
            )}
        </div>
    );
}