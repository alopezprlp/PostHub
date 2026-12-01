import type { User } from "./users.types";
import { apiRequest } from "@/lib/api-client";

export const getUsers = () => apiRequest<User[]>("/users");
