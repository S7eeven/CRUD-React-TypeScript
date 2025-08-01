import axios from "axios";

const BASE_URL = "https://zctpzslxpvkuuxxsogco.supabase.co/rest/v1/tasks";
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjdHB6c2x4cHZrdXV4eHNvZ2NvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM5NzEzNDAsImV4cCI6MjA2OTU0NzM0MH0.hWttk7qTfmGabO2_YaCWljodRyhi-5jbRV9q2Y_XnKI'

const headers = {
  apikey: API_KEY,
  Authorization: `Bearer ${API_KEY}`,
  "Content-Type": "application/json",
  Prefer: "return=representation",
};

export const getTasks = () =>
  axios.get(BASE_URL + "?select=*", { headers });

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createTask = async (data: any) => {
  try {
    const cleanData = {
      ...data,
      image_url: data.image_url?.trim() || null,
      description: data.description?.trim() || null,
    };

    const response = await axios.post(BASE_URL, cleanData, { headers });
    return response;
  } catch (error) {
    console.error("Error  creating task:", error );
    throw error;
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const updateTask = (id: number, data: any) =>
  axios.patch(`${BASE_URL}?id=eq.${id}`, data, { headers });

export const deleteTask = (id: number) =>
  axios.delete(`${BASE_URL}?id=eq.${id}`, { headers });

