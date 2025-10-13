import { z } from 'zod';
import { Context, MiddlewareHandler } from 'hono';
import type { UseQueryOptions, UseMutationOptions, QueryKey } from '@tanstack/react-query';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

type ValidatedContext<
    TParams extends z.ZodSchema = z.ZodSchema,
    TQuery extends z.ZodSchema = z.ZodSchema,
    TBody extends z.ZodSchema = z.ZodSchema,
    TForm extends z.ZodSchema = z.ZodSchema,
    TVariables extends Record<string, unknown> = Record<string, unknown>,
> = Context<{
    Variables: TVariables;
    Bindings: Record<string, unknown>;
}> & {
    req: Context['req'] & {
        valid(target: 'param'): z.infer<TParams>;
        valid(target: 'query'): z.infer<TQuery>;
        valid(target: 'json'): z.infer<TBody>;
        valid(target: 'form'): z.infer<TForm>;
    };
};

// Generic response type for API endpoints
export type ApiResponse<TData = unknown> = {
    data: TData;
    success: boolean;
    message?: string;
};

export interface RouteConfig<
    TVariables extends Record<string, unknown> = Record<string, unknown>,
    TParams extends z.ZodSchema = z.ZodSchema,
    TQuery extends z.ZodSchema = z.ZodSchema,
    TBody extends z.ZodSchema = z.ZodSchema,
    TForm extends z.ZodSchema = z.ZodSchema,
    TResponseData = unknown,
> {
    path: string;
    method: HttpMethod;
    queryHookName?: string;
    middlewares?: MiddlewareHandler<{ Variables: TVariables }>[];
    validators: {
        params?: TParams;
        query?: TQuery;
        json?: TBody;
        form?: TForm;
    };
    handler: (c: ValidatedContext<TParams, TQuery, TBody, TForm, TVariables>) => Promise<Response> | Response;
    queryKey?: string[];
    // TanStack Query options
    queryOptions?: Omit<
        UseQueryOptions<ApiResponse<TResponseData>, Error, ApiResponse<TResponseData>, QueryKey>,
        'queryFn' | 'queryKey'
    >;

    mutationOptions?: Omit<
        UseMutationOptions<ApiResponse<TResponseData>, Error, z.infer<TBody> | z.infer<TForm>, unknown>,
        'mutationFn'
    >;

    includeOnSuccess?: () => void;
    includeOnError?: () => void;
}
