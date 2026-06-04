import { AddressProps } from "../../Domain/ValueObject/Address";

export type CreateUserDTO = {
    name: string;
    email: string;
    password: string;
    address: AddressProps;
};
