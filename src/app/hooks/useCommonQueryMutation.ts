import { useQuery, useMutation, UseQueryOptions, UseMutationOptions } from "@tanstack/react-query";

export function useCommonQuery<TData, TError = unknown>(
    key: (string | number)[],
    queryFn: () => Promise<TData>,
    options?: Omit<UseQueryOptions<TData, TError, TData, (string | number)[]>,"queryKey" | "queryFn">) {
    return useQuery<TData, TError, TData, (string | number)[]>({
        queryKey: key,
        queryFn,
        ...options,
    });
}

export function useCommonMutation<TData, TVariables = void, TError = unknown>(
    mutationFn: (variables: TVariables) => Promise<TData>,
    options?: Omit<UseMutationOptions<TData, TError, TVariables>, "mutationFn">
) {
    return useMutation<TData, TError, TVariables>({
        mutationFn,
        ...options,
    });
}
