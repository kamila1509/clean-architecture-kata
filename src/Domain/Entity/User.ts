import { Entity } from "./Entity";
import { Email } from "../ValueObject/Email";
import { Password } from "../ValueObject/Password";
import { Address, AddressProps } from "../ValueObject/Address";

export class User extends Entity {  
    private readonly name: string;
    private readonly email: Email;
    private readonly password: Password;
    private readonly address: Address;

    static create(id: string, name: string, email: string, password: string, address: AddressProps) {
        if (name.trim().length === 0) {
            throw new Error('Invalid name');
        }
        return new User(id, name, Email.create(email), Password.create(password), Address.create(address));
    }

    constructor(id: string, name: string, email: Email, password: Password, address: Address) {
        super(id);
        this.name = name;
        this.email = email;
        this.password = password;
        this.address = address;
    }

    getName(): string {
        return this.name;
    }

    getEmail(): Email {
        return this.email;
    }

    getPassword(): Password {
        return this.password;
    }

    getAddress(): Address {
        return this.address;
    }
}
