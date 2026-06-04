import { ValueObject } from "./ValueObject";

export class Email extends ValueObject<string> {
    constructor(value: string) {
        super(value);
    }

    static create(value: string): Email {
        if (!this.isValid(value)) {
            throw new Error('Invalid email');
        }
        return new Email(value);
    }

    private static isValid(value: string): boolean {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    getDomain(): string {
        return this.getValue().split('@')[1].toLowerCase();
    }
}