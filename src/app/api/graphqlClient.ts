import { GraphQLClient } from "graphql-request";

const GRAPHQL_ENDPOINT = process.env.REACT_APP_GRAPHQL_URL || "";

console.log("GraphQL Endpoint:", GRAPHQL_ENDPOINT);
export const graphqlClient = new GraphQLClient(GRAPHQL_ENDPOINT, {
  headers: {
    "Content-Type": "application/json",
  },
});

export const setAuthToken = (token: string | null) => {
  graphqlClient.setHeader("Authorization", token ? `Bearer ${token}` : "");
};
