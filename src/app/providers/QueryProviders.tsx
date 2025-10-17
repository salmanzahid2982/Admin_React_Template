import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";

type Props = {
  children: ReactNode
  client?: QueryClient
}

const defaultClient = new QueryClient()

export const QueryProvider = ({ children, client }: Props) => {
  return (
    <QueryClientProvider client={client ?? defaultClient}>
      {children}
    </QueryClientProvider>
  );
};
