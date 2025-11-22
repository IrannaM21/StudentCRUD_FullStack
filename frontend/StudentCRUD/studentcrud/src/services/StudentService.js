import axios from "axios";
import { data } from "react-router-dom";

const API_URL = "https://localhost:7203/api/Student";

const studentServices = {

    getAll: () => axios.get(API_URL),
    getById: (id) => axios.get(`${API_URL}/${id}`),
    create: (student) => axios.post(API_URL, student),
    update: (id, student) => axios.put(`${API_URL}/${id}`, student),
    remove: (id) => axios.delete(`${API_URL}/${id}`)
};

export default studentServices;

