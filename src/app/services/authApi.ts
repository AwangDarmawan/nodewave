import { api } from "./api";
import { RegisterForm } from "@/app/schema/registerSchema";

interface RegisterResponse {
  content: {
    user: {
      id: string;
      fullName: string;
      email: string;
      role: string;
    };
    token: string;
  };
  message: string;
  errors: string;
}

export const registerUser = async (data: RegisterForm): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>("/register", data);
  return response.data;
};
