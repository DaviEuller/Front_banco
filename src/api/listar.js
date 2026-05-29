import api from "./api";
import axios from "axios";

export async function buscarCursos() {
  try {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/curso/listar`);
    return response;
  } catch (error) {
    console.error("Erro ao buscar cursos:", error);
    throw error;
  }
}

export async function buscarCursoPorNome(nome) {
  try {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/curso/listar/${nome}`);
    return response;
  } catch (error) {
    console.error("Erro ao buscar cursos:", error);
    throw error;
  }
}
      
