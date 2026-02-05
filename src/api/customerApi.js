import axios from "axios";

export const api = axios.create({
  baseURL: "https://customercrud-1qh5.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export const addCustomer = (data) => api.post("/add", data);

export const getAllCustomers = () => api.get("/display");

export const deleteCustomer = (id) => api.delete(`/delete/${id}`);

export const updateCustomer = (id, data) =>
  api.put(`/update/${id}`, {
    name: data.name,
    mob: data.mob,
    address: data.address,
    total: Number(data.total),
  });

export const searchCustomer = (id) => api.post(`/search/${id}`);

export default api;
