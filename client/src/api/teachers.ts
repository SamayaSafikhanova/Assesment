import axios from "axios";
import { Teacher } from "../types";
export async function fetchTeachers() {
  const response = await axios.get("http://localhost:3000/teachers");
  return response.data;
}


export async function updateTeacher(id: string, data: Teacher) {
  const response = await axios.patch(
    `http://localhost:3000/teachers/${id}`,
    data
  );
  return response.data;
}
 
 
export async function getTeacher(id:string) {
  return axios.get(`http://localhost:3000/teachers/${id}`).then((res) => res.data);
}
 