import axios from "axios";
import { getTasks, createTask, updateTask, deleteTask } from "./api";

import { vi } from "vitest";
vi.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("API", () => {
  test("getTasks hace una solicitud GET", async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: [] });
    const response = await getTasks();
    expect(mockedAxios.get).toHaveBeenCalled();
    expect(response.data).toEqual([]);
  });

  test("createTask hace una solicitud POST", async () => {
    mockedAxios.post.mockResolvedValueOnce({ data: [{ id: 1 }] });
    const result = await createTask({ name: "Test", status: "Por hacer", priority: "Alta", due_date: "2025-12-31", description: "desc" });
    expect(mockedAxios.post).toHaveBeenCalled();
    expect(result.data[0].id).toBe(1);
  });

  test("updateTask hace PATCH", async () => {
    mockedAxios.patch.mockResolvedValueOnce({ data: {} });
    await updateTask(1, { name: "Actualizado" });
    expect(mockedAxios.patch).toHaveBeenCalled();
  });

  test("deleteTask hace DELETE", async () => {
    mockedAxios.delete.mockResolvedValueOnce({ data: {} });
    await deleteTask(1);
    expect(mockedAxios.delete).toHaveBeenCalled();
  });
});
