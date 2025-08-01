import { render, screen } from "@testing-library/react";
import { TaskCard } from "./TaskCard";
import type  { Task } from "./store";

const mockTask: Task = {
  id: 1,
  name: "Tarea de prueba",
  status: "Por hacer",
  priority: "Alta",
  due_date: "2025-12-31",
};

test("muestra nombre de la tarea", () => {
  render(<TaskCard task={mockTask} viewType="estado" />);
  expect(screen.getByText("Tarea de prueba")).toBeInTheDocument();
});

test("muestra mensaje si no hay imagen", () => {
  render(<TaskCard task={mockTask} viewType="estado" />);
  expect(screen.getByText("No se cargó imagen")).toBeInTheDocument();
});

test("muestra prioridad cuando viewType es estado", () => {
  render(<TaskCard task={mockTask} viewType="estado" />);
  expect(screen.getByText(/Prioridad:/)).toBeInTheDocument();
});

test("muestra estado cuando viewType es prioridad", () => {
  render(<TaskCard task={mockTask} viewType="prioridad" />);
  expect(screen.getByText("Estado: Por hacer")).toBeInTheDocument();
});
