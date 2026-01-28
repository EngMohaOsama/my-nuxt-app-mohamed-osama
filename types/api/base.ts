export interface ApiResponse<T> {
    success: boolean;
    statusCode: number;
    message: string;
    data: T;
    meta?: PaginationMeta;
    timestamp: string;
}

export interface PaginationMeta {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}

export interface ErrorResponse {
    success: boolean;
    statusCode: number;
    message: string;
    error?: ApiError;
    timestamp: string;
}

export interface ApiError {
    code: string;
    details: null | Record<string, unknown>;
    stack?: string;
}

export interface PaginationParams {
    page?: number;
    limit?: number;
    includeHidden?: boolean;
}
