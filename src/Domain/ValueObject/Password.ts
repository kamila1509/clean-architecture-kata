import { ValueObject } from "./ValueObject";

export class Password extends ValueObject<string> {
    constructor(value: string) {
        super(value);
    }       
 
    static create(value: string): Password {
        if (!this.isValid(value)) {
            throw new Error('Invalid password');
        }
        return new Password(value);
    }

    private static isValid(value: string): boolean {
        // almenos una letra y un número, minimo 8 caracteres
        return value.length >= 8 && /[a-zA-Z]/.test(value) && /[0-9]/.test(value);
    }
}