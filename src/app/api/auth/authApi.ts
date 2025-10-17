import { graphqlClient, setAuthToken } from "../graphqlClient";
import {
  LOGIN_MUTATION,
} from "./authQueries";
import { LoginInput, LoginResponse } from "../../types/auth";

export const login = async (credentials: LoginInput): Promise<LoginResponse["signIn"]> => {
    const data = await graphqlClient.request<LoginResponse>(LOGIN_MUTATION, credentials);
    const { accessToken } = data.signIn;
    localStorage.setItem("token", accessToken);
    setAuthToken(accessToken);
    return { accessToken, userId: data.signIn.userId };
  };