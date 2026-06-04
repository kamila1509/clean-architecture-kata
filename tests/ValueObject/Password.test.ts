import { Password } from "../../src/Domain/ValueObject/Password";

describe('Password', () => {
    it('should create a valid password', () => {
        const password = Password.create('Password123');
        expect(password.getValue()).toBe('Password123');
    });

    // generamos dos passwords iguales y comprobamos que son iguales
    it('should create two equal passwords', () => {
        const password1 = Password.create('Password123');
        const password2 = Password.create('Password123');
        expect(password1.equals(password2)).toBe(true);
    });

    // generamos dos passwords diferentes y comprobamos que no son iguales
    it('should create two different passwords', () => {
        const password1 = Password.create('Password123');
        const password2 = Password.create('Password1234');
        expect(password1.equals(password2)).toBe(false);
    });

    // generamos un password inválido y comprobamos que lanza un error
    it('should throw an error if the password is invalid no numbers', () => {
        expect(() => Password.create('Password')).toThrow('Invalid password');
    });

    // generamos un password válido y comprobamos que no lanza un error
    it('should not throw an error if the password is valid', () => {
        expect(() => Password.create('Password123')).not.toThrow();
    });

    it('should not throw an error if the password is not valid no 8 min length', () => {
        expect(() => Password.create('Pass2')).toThrow('Invalid password');
    });

    it('should accept a password with one letter and one number without uppercase', () => {
        const password = Password.create('password1');
        expect(password.getValue()).toBe('password1');
    });
});