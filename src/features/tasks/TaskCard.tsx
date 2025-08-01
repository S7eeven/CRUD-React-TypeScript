import type { Task } from "./store";

type Props = {
  task: Task;
  viewType: "estado" | "prioridad" | "fecha";
};

export const TaskCard = ({ task, viewType }: Props) => {
  return (
    <div className="bg-white shadow rounded-xl p-4">
          {task.image_url ? (
              <img
                  src={task.image_url}
                  alt="Imagen de la tarea"
                  className="h-32 w-full object-cover rounded"
              />
          ) : (
              <div className="h-32 w-full flex items-center justify-center bg-gray-100 text-gray-500 italic rounded">
                  No se cargó imagen
              </div>
          )}
      <h3 className="mt-2 text-lg font-semibold">{task.name}</h3>
          <p className="text-sm">
              {viewType === "estado" && (
                  <span>
                      Prioridad:{" "}
                      <span className={
                          task.priority === "Alta" ? "text-red-500 font-semibold" :
                              task.priority === "Media" ? "text-orange-500 font-semibold" :
                                  "text-green-500 font-semibold"
                      }>
                          {task.priority}
                      </span>
                  </span>
              )}
              {viewType === "prioridad" && `Estado: ${task.status}`}
              {viewType === "fecha" && `Fecha: ${task.due_date}`}
          </p>
    </div>
  );
};
