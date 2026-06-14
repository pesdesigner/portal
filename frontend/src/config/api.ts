import axios from 'axios';

// Instância centralizada do Axios conectando na porta padrão do Spring Boot
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000, // 10 segundos de limite para evitar requisições presas
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export default api;