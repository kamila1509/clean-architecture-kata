import { User } from "../../src/Domain/Entity/User";

const validAddress = { address: '123 Main St', postalCode: '12345', city: 'Anytown' };

describe('User', () => {
    it('should create a valid user with all fields accessible', () => {
        const user = User.create('1', 'John Doe', 'john.doe@example.com', 'password1', validAddress);
        expect(user.getName()).toBe('John Doe');
        expect(user.getEmail().getValue()).toBe('john.doe@example.com');
        expect(user.getPassword().getValue()).toBe('password1');
        expect(user.getAddress().getValue().city).toBe('Anytown');
    });

    it('should create users with different ids as not equal', () => {
        const user = User.create('1', 'John Doe', 'john.doe@example.com', 'password1', validAddress);
        const user2 = User.create('2', 'John Doe 2', 'john.doe2@example.com', 'password12', validAddress);
        expect(user.equals(user2)).toBe(false);
    });

    it('should create two equal users', () => {
        const user1 = User.create('1', 'John Doe', 'john.doe@example.com', 'password1', validAddress);
        const user2 = User.create('1', 'John Doe', 'john.doe@example.com', 'password1', validAddress);
        expect(user1.equals(user2)).toBe(true);
    });

    it('should throw an error if the name is empty', () => {
        expect(() => User.create('1', '', 'john.doe@example.com', 'password1', validAddress)).toThrow('Invalid name');
    });

    it('should throw an error if the name is only whitespace', () => {
        expect(() => User.create('1', '   ', 'john.doe@example.com', 'password1', validAddress)).toThrow('Invalid name');
    });

    it('should throw an error if the email is invalid', () => {
        expect(() => User.create('1', 'John Doe', 'invalid-email', 'password1', validAddress)).toThrow('Invalid email');
    });

    it('should throw an error if the password is invalid', () => {
        expect(() => User.create('1', 'John Doe', 'john.doe@example.com', 'short', validAddress)).toThrow('Invalid password');
    });

    it('should throw an error if the address is invalid', () => {
        expect(() => User.create('1', 'John Doe', 'john.doe@example.com', 'password1', { address: '', postalCode: '12345', city: 'Anytown' })).toThrow('Invalid address');
    });
});
