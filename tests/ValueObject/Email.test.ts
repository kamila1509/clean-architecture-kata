import { Email } from "../../src/Domain/ValueObject/Email";

describe('Email', () => {
    it('should create a valid email', () => {
        const email = Email.create('test@test.com');
        expect(email.getValue()).toBe('test@test.com');
    });

    // generamos dos emails iguales y comprobamos que son iguales
    it('should create two equal emails', () => {
        const email1 = Email.create('test@test.com');
        const email2 = Email.create('test@test.com');
        expect(email1.equals(email2)).toBe(true);
    });

    // generamos dos emails diferentes y comprobamos que no son iguales
    it('should create two different emails', () => {
        const email1 = Email.create('test@test.com');
        const email2 = Email.create('test2@test.com');
        expect(email1.equals(email2)).toBe(false);
    });

    // generamos un email inválido y comprobamos que lanza un error
    it('should throw an error if the email is invalid', () => {
        expect(() => Email.create('test@test')).toThrow('Invalid email');
    });

    // generamos un email válido y comprobamos que no lanza un error
    it('should not throw an error if the email is valid', () => {
        expect(() => Email.create('test@test.com')).not.toThrow();
    });
});