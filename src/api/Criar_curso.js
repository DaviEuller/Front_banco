import api from "./api";
import axios from "axios";

export async function criarCurso(nome_curso, periodo) {
  try {
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/curso/criar`, {
      Nome_Curso: nome_curso,
      periodo: periodo,
    });

    return response;
  } catch (error) {
    console.error("Erro ao criar curso:", error);
    throw error;
  }
}
       