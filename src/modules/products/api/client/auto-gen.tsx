import { useQuery, useMutation } from '@tanstack/react-query';
import { InferRequestType, InferResponseType } from 'hono';

import { client } from '@/lib/rpc';

export const useGetProducts = () => {
    return useQuery({
        queryKey: ['products', 'all'],
        queryFn: async () => {
            const response = await client.api.v1['products']['all'].$get();

            if (!response.ok) {
                const error = await response.json();
                if (error) {
                    throw new Error(`${error}`);
                } else {
                    throw new Error('Failed to fetch products');
                }
            }

            return await response.json();
        },
        staleTime: 0,
    });
};

type GetProductByIdParams = {
    id: string;
};

export const useGetProductById = ({ params }: { params: GetProductByIdParams }) => {
    return useQuery({
        queryKey: ['products', JSON.stringify({ params })],
        queryFn: async () => {
            const response = await client.api.v1['products'][':id'].$get({
                param: params,
            });

            if (!response.ok) {
                const error = await response.json();
                if (error) {
                    throw new Error(`${error}`);
                } else {
                    throw new Error('Failed to fetch products');
                }
            }

            return await response.json();
        },
    });
};

type ProductsByIdsRequest = InferRequestType<(typeof client.api.v1)['products']['by-ids']['$post']>;
type ProductsByIdsResponse = InferResponseType<(typeof client.api.v1)['products']['by-ids']['$post'], 200>;

export const useProductsByIds = ({
    onSuccess,
    onError,
}: {
    onSuccess?: (data: ProductsByIdsResponse, variables: ProductsByIdsRequest, context: unknown) => void;
    onError?: (error: Error, variables: ProductsByIdsRequest, context: unknown) => void;
}) => {
    return useMutation<ProductsByIdsResponse, Error, ProductsByIdsRequest>({
        mutationFn: async (props) => {
            const response = await client.api.v1['products']['by-ids'].$post(props);

            if (!response.ok) {
                const error = await response.json();
                if (error) {
                    throw new Error(`${error}`);
                } else {
                    throw new Error('Failed to post products');
                }
            }

            return await response.json();
        },
        onSuccess: (data, variables, context) => {
            onSuccess?.(data, variables, context);
        },
        onError: (error, variables, context) => {
            onError?.(error, variables, context);
        },
    });
};

type ProductsByImageRequest = InferRequestType<(typeof client.api.v1)['products']['by-image']['$post']>;
type ProductsByImageResponse = InferResponseType<(typeof client.api.v1)['products']['by-image']['$post'], 200>;

export const useProductsByImage = ({
    onSuccess,
    onError,
}: {
    onSuccess?: (data: ProductsByImageResponse, variables: ProductsByImageRequest, context: unknown) => void;
    onError?: (error: Error, variables: ProductsByImageRequest, context: unknown) => void;
}) => {
    return useMutation<ProductsByImageResponse, Error, ProductsByImageRequest>({
        mutationFn: async (props) => {
            const response = await client.api.v1['products']['by-image'].$post(props);

            if (!response.ok) {
                const error = await response.json();
                if (error) {
                    throw new Error(`${error}`);
                } else {
                    throw new Error('Failed to post products');
                }
            }

            return await response.json();
        },
        onSuccess: (data, variables, context) => {
            onSuccess?.(data, variables, context);
        },
        onError: (error, variables, context) => {
            onError?.(error, variables, context);
        },
    });
};
