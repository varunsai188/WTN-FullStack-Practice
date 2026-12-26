import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

export const getStudents = () => API.get("/students");

export const getStudentById = (id) =>
  API.get(`/students/${id}`);