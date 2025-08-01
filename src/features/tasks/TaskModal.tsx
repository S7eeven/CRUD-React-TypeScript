import { useEffect, useState } from "react";
import { createTask, updateTask, deleteTask as apiDelete } from "./api";
import { useTaskStore } from "./store";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function TaskModal({ task, onClose }: { task: any; onClose: () => void }) {
    const [errors, setErrors] = useState({
        name: "",
        due_date: "",
        priority: "",
        status: "",
        description: "",
    });

    const [form, setForm] = useState({
        name: "",
        status: "Por hacer",
        priority: "Baja",
        due_date: "",
        description: "",
        image_url: "",
    });
    const { addTask, updateTask: updateStore, deleteTask: deleteFromStore } = useTaskStore();

    useEffect(() => {
        if (task) setForm(task);
    }, [task]);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        const newErrors = {
            name:
                !form.name.trim()
                    ? "El nombre de la tarea es obligatorio."
                    : form.name.trim().length < 3
                        ? "El nombre debe tener al menos 3 caracteres."
                        : form.name.trim().length > 50
                            ? "El nombre no puede superar los 50 caracteres."
                            : /^[ _]|[ _]$/.test(form.name)
                                ? "El nombre no puede comenzar o terminar con espacios o guiones bajos."
                                : "",
            due_date: form.due_date ? "" : "Debes seleccionar una fecha.",
            priority: form.priority ? "" : "Selecciona una prioridad.",
            status: form.status ? "" : "Selecciona un estado.",
            description:
                !form.description.trim()
                    ? "La descripción es obligatoria."
                    : form.description.trim().length < 5
                        ? "La descripción debe tener al menos 5 caracteres."
                        : form.description.trim().length > 120
                            ? `La descripción no puede superar los 120 caracteres. Tienes en total ${form.description.trim().length} caracteres.`
                            : "",
        };

        setErrors(newErrors);

        const hasErrors = Object.values(newErrors).some((msg) => msg !== "");
        if (hasErrors) return;

        if (task) {
            await updateTask(task.id, form);
            updateStore(task.id, form);
        } else {
            const res = await createTask(form);
            if (Array.isArray(res.data) && res.data.length > 0) {
                addTask(res.data[0]);
            }
        }

        onClose();
    };


    const handleDelete = async () => {
        if (task) {
            await apiDelete(task.id);
            deleteFromStore(task.id);
        }
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="bg-white p-6 rounded shadow w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">{task ? "Editar Tarea" : "Nueva Tarea"}</h2>
                <input name="name" value={form.name} onChange={handleChange} className="w-full border p-2 mb-2" placeholder="Nombre" maxLength={50} />
                {errors.name && <p className="text-red-500 text-sm mb-2">{errors.name}</p>}
                <select name="status" value={form.status} onChange={handleChange} className="w-full border p-2 mb-2">
                    <option>Por hacer</option>
                    <option>En progreso</option>
                    <option>Completada</option>
                </select>
                {errors.status && <p className="text-red-500 text-sm mb-2">{errors.status}</p>}
                <select name="priority" value={form.priority} onChange={handleChange} className="w-full border p-2 mb-2">
                    <option>Baja</option>
                    <option>Media</option>
                    <option>Alta</option>
                </select>
                {errors.priority && <p className="text-red-500 text-sm mb-2">{errors.priority}</p>}
                <input type="date" name="due_date" value={form.due_date} onChange={handleChange} className="w-full border p-2 mb-2" />
                <input name="image_url" value={form.image_url} onChange={handleChange} className="w-full border p-2 mb-2" placeholder="URL imagen" />
                <textarea name="description" value={form.description} onChange={handleChange} className="w-full border p-2 mb-2" placeholder="Descripción" />
                {errors.description && (<p className="text-red-500 text-sm mb-2">{errors.description}</p>)}
                <div className="flex justify-between mt-4">
                    {task && <button onClick={handleDelete} className="text-red-500">Eliminar</button>}
                    <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Cancelar</button>
                    <button onClick={handleSave} className="px-4 py-2 bg-blue-500 text-white rounded">Guardar / Actualizar</button>
                </div>
            </div>
        </div>
    );
}
