export type ApiResponse<T> = {
    status: "success" | "error";
    message: string;
    access_token?: null | string;
    refresh_token?: null | string;
    data?: T;
    error?: string;
};


export interface TokenPayload {
    userId?: bigint;
    uuid?: string;
    email?: string;
    type?: string;
    iat?: number;
    exp?: number;
}
