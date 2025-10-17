export type LoginInput = {
  email: string;
  password: string;
};

export type LoginResponse = {
  signIn: {
    userId: number;
    accessToken: string;
  };
};
