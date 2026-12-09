import { RegisterAddress } from "./register-address.model";
export interface Register {
    fullName: string;
    email: string;
    phoneNumber: string;
    password: string;
    confirmPassword: string;
    address: RegisterAddress;
}
