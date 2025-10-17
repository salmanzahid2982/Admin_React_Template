import { gql } from "graphql-request";

// Login mutation
export const LOGIN_MUTATION = gql`
  mutation SignIn($email: String!, $password: String!) {
    signIn(input: { email: $email, password: $password }) {
      userId
      accessToken
    }
  }
`;
// Register mutation
export const REGISTER_MUTATION = gql`
  mutation Register($name: String!, $email: String!, $password: String!) {
    register(input: { name: $name, email: $email, password: $password }) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;

// Fetch profile query
export const ME_QUERY = gql`
  query Me {
    me {
      id
      name
      email
    }
  }
`;

// Send OTP
export const SEND_OTP_MUTATION = gql`
  mutation SendOtp($email: String!) {
    sendOtp(email: $email)
  }
`;

// Verify OTP and change password
export const VERIFY_OTP_MUTATION = gql`
  mutation VerifyOtp($email: String!, $otp: String!, $password: String!) {
    verifyOtp(input: { email: $email, otp: $otp, password: $password })
  }
`;
