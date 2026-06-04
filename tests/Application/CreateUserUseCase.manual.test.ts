import { CreateUserUseCase } from "../../src/Application/CreateUser/CreateUserUseCase";
import { User } from "../../src/Domain/Entity/User";
import { UserRepository } from "../../src/Domain/Repository/UserRepository";
import { IdGenerator } from "../../src/Application/Port/IdGenerator";

const validAddress = { address: '123 Main St', postalCode: '12345', city: 'Anytown' };

class FixedIdGenerator implements IdGenerator {
    constructor(private readonly id: string) {}

    generate(): string {
        return this.id;
    }
}

class SequentialIdGenerator implements IdGenerator {
    private counter = 0;

    generate(): string {
        this.counter += 1;
        return String(this.counter);
    }
}

describe('CreateUserUseCase (manual stub)', () => {
    it('should create and save a new user', async () => {
        const savedUsers: User[] = [];

        const userRepository: UserRepository = {
            save: (user) => {
                savedUsers.push(user);
                return Promise.resolve();
            },
            findAll: () => Promise.resolve([...savedUsers]),
            existsByEmail: () => Promise.resolve(false),
            existsByEmailDomain: () => Promise.resolve(false),
        };

        const useCase = new CreateUserUseCase(userRepository, new FixedIdGenerator('user-1'));

        const user = await useCase.execute({
            name: 'John Doe',
            email: 'john.doe@example.com',
            password: 'password1',
            address: validAddress,
        });

        expect(user.getId()).toBe('user-1');
        expect(user.getName()).toBe('John Doe');
        expect(savedUsers).toHaveLength(1);
        expect(savedUsers[0]).toBe(user);
    });

    it('should throw an error when user data is invalid', async () => {
        const savedUsers: User[] = [];

        const userRepository: UserRepository = {
            save: (user) => {
                savedUsers.push(user);
                return Promise.resolve();
            },
            findAll: () => Promise.resolve([...savedUsers]),
            existsByEmail: () => Promise.resolve(false),
            existsByEmailDomain: () => Promise.resolve(false),
        };

        const useCase = new CreateUserUseCase(userRepository, new FixedIdGenerator('user-1'));

        await expect(useCase.execute({
            name: '',
            email: 'john.doe@example.com',
            password: 'password1',
            address: validAddress,
        })).rejects.toThrow('Invalid name');

        expect(savedUsers).toHaveLength(0);
    });

    it('should throw an error when email already exists', async () => {
        const savedUsers: User[] = [];

        const userRepository: UserRepository = {
            save: (user) => {
                savedUsers.push(user);
                return Promise.resolve();
            },
            findAll: () => Promise.resolve([...savedUsers]),
            existsByEmail: (email) => Promise.resolve(
                savedUsers.some(
                    (user) => user.getEmail().getValue().toLowerCase() === email.toLowerCase()
                )
            ),
            existsByEmailDomain: () => Promise.resolve(false),
        };

        const useCase = new CreateUserUseCase(userRepository, new FixedIdGenerator('user-1'));

        await useCase.execute({
            name: 'John Doe',
            email: 'john.doe@example.com',
            password: 'password1',
            address: validAddress,
        });

        await expect(useCase.execute({
            name: 'Jane Doe',
            email: 'john.doe@example.com',
            password: 'password2',
            address: validAddress,
        })).rejects.toThrow('Email already exists');

        expect(savedUsers).toHaveLength(1);
    });

    it('should throw an error when email already exists regardless of case', async () => {
        const savedUsers: User[] = [];

        const userRepository: UserRepository = {
            save: (user) => {
                savedUsers.push(user);
                return Promise.resolve();
            },
            findAll: () => Promise.resolve([...savedUsers]),
            existsByEmail: (email) => Promise.resolve(
                savedUsers.some(
                    (user) => user.getEmail().getValue().toLowerCase() === email.toLowerCase()
                )
            ),
            existsByEmailDomain: () => Promise.resolve(false),
        };

        const useCase = new CreateUserUseCase(userRepository, new FixedIdGenerator('user-1'));

        await useCase.execute({
            name: 'John Doe',
            email: 'John@Example.com',
            password: 'password1',
            address: validAddress,
        });

        await expect(useCase.execute({
            name: 'Jane Doe',
            email: 'john@example.com',
            password: 'password2',
            address: validAddress,
        })).rejects.toThrow('Email already exists');

        expect(savedUsers).toHaveLength(1);
    });

    it('should throw an error when email domain already in use', async () => {
        const savedUsers: User[] = [];

        const userRepository: UserRepository = {
            save: (user) => {
                savedUsers.push(user);
                return Promise.resolve();
            },
            findAll: () => Promise.resolve([...savedUsers]),
            existsByEmail: () => Promise.resolve(false),
            existsByEmailDomain: () => Promise.resolve(true),
        };

        const useCase = new CreateUserUseCase(userRepository, new FixedIdGenerator('user-1'));

        await expect(useCase.execute({
            name: 'John Doe',
            email: 'john@gmail.com',
            password: 'password1',
            address: validAddress,
        })).rejects.toThrow('Email domain already in use');

        expect(savedUsers).toHaveLength(0);
    });

    it('should allow users with different email domains', async () => {
        const savedUsers: User[] = [];

        const userRepository: UserRepository = {
            save: (user) => {
                savedUsers.push(user);
                return Promise.resolve();
            },
            findAll: () => Promise.resolve([...savedUsers]),
            existsByEmail: (email) => Promise.resolve(
                savedUsers.some(
                    (user) => user.getEmail().getValue().toLowerCase() === email.toLowerCase()
                )
            ),
            existsByEmailDomain: (domain) => Promise.resolve(
                savedUsers.some(
                    (user) => user.getEmail().getDomain() === domain.toLowerCase()
                )
            ),
        };

        const useCase = new CreateUserUseCase(userRepository, new SequentialIdGenerator());

        await useCase.execute({
            name: 'John Doe',
            email: 'john@gmail.com',
            password: 'password1',
            address: validAddress,
        });

        await useCase.execute({
            name: 'Jane Doe',
            email: 'jane@yahoo.com',
            password: 'password2',
            address: validAddress,
        });

        expect(savedUsers).toHaveLength(2);
    });

    it('should propagate an error when save fails', async () => {
        const userRepository: UserRepository = {
            save: () => Promise.reject(new Error('Failed to save user')),
            findAll: () => Promise.resolve([]),
            existsByEmail: () => Promise.resolve(false),
            existsByEmailDomain: () => Promise.resolve(false),
        };

        const useCase = new CreateUserUseCase(userRepository, new FixedIdGenerator('user-1'));

        await expect(useCase.execute({
            name: 'John Doe',
            email: 'john.doe@example.com',
            password: 'password1',
            address: validAddress,
        })).rejects.toThrow('Failed to save user');
    });
});
