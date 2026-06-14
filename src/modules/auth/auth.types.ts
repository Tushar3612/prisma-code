export type UserStatus = "active" | "pending" | "suspended";
export type createUserInput = {
    uuid: string;
    name: string;
    email: string;
    password: string;
    status : UserStatus;
    avatar?: string;
};


export type updateUserInput = {
    password?: string;
    status?: UserStatus;
    avatar?: string;
}

export type deleteUserInput = {
    uuid: string;
};

export type loginUserInput = {
    email: string;
    password: string;
};


export type EmailVerificationInput = {
  token: string;
};

export type MobileVerificationInput = {
  mobile: string;
  otp: string;
};

export type UserResponse = {
        id: bigint;
        uuid: string;
        email: string | null;
        name: string |null;
        status: UserStatus;
        avatar?: string | null;
        createdAt?: Date;
        updatedAt?: Date;
};