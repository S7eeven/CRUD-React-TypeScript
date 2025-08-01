import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

test("renderiza componente Home por defecto", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText("Lista de Tareas")).toBeInTheDocument();
});

test("redirecciona a '/' si ruta no existe", () => {
  render(
    <MemoryRouter initialEntries={["/no-existe"]}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText("Lista de Tareas")).toBeInTheDocument();
});
