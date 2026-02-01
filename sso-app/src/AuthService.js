// AuthService.js
import axios from "axios";

const API_URL = "https://your-auth-server.com";

class AuthService {
  login(username, password) {
    return axios
      .post(`${API_URL}/login`, { username, password })
      .then((response) => {
        if (response.data?.accessToken) {
          localStorage.setItem("user", JSON.stringify(response.data));
        }
        return response.data;
      });
  }

  logout() {
    localStorage.removeItem("user");
  }

  getCurrentUser() {
    return JSON.parse(localStorage.getItem("user"));
  }
}

// ✅ assign instance to a variable
const authService = new AuthService();

// ✅ named instance export
export default authService;
