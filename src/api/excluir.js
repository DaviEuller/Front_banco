import api from "./api";
import axios from "axios";

export async function excluirCursoApi(id) {
    try {
    const response = await axios.delete(`${import.meta.env.VITE_API_URL}/curso/deletar/${id}`)
        return response;
    } catch (error) {
        console.error("Erro ao excluir curso:", error);
        throw error;
    }
}   