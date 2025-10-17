import { login } from "../../api/auth/authApi";
import { LoginInput, LoginResponse } from "../../types/auth";
import { useCommonMutation } from "../useCommonQueryMutation";

export const useLogin = () =>
  useCommonMutation<LoginResponse["signIn"], LoginInput, Error>(login);