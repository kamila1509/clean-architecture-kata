import { CreateUserUseCase } from "../../src/Application/CreateUser/CreateUserUseCase";
import { User } from "../../src/Domain/Entity/User";

const validAddress = { address: '123 Main St', postalCode: '12345', city: 'Anytown' };

class FixedIdGenerator {
    constructor(private readonly id: string) {}

    generate(): string {
        return this.id;
    }
}

type MockUserRepository = {
    save: jest.Mock<Promise<void>, [user: User]>;
    findAll: jest.Mock<Promise<User[]>, []>;
    existsByEmail: jest.Mock<Promise<boolean>, [email: string]>;
    existsByEmailDomain: jest.Mock<Promise<boolean>, [domain: string]>;
};

function createMockUserRepository(overrides: Partial<MockUserRepository> = {}): MockUserRepository {
    return {
        save: jest.fn().mockResolvedValue(undefined),
        findAll: jest.fn().mockResolvedValue([]),
        existsByEmail: jest.fn().mockResolvedValue(false),
        existsByEmailDomain: jest.fn().mockResolvedValue(false),
        ...overrides,
    };
}

describe('CreateUserUseCase', () => {
    it('should create and save a new user', async () => {
        const repository = createMockUserRepository();
        const useCase = new CreateUserUseCase(repository, new FixedIdGenerator('user-1'));

        const user = await useCase.execute({
            name: 'John Doe',
            email: 'john.doe@example.com',
            password: 'password1',
            address: validAddress,
        });

        expect(user.getId()).toBe('user-1');
        expect(user.getName()).toBe('John Doe');
        expect(repository.existsByEmail).toHaveBeenCalledWith('john.doe@example.com');
        expect(repository.existsByEmailDomain).toHaveBeenCalledWith('example.com');
        expect(repository.save).toHaveBeenCalledTimes(1);
        expect(repository.save).toHaveBeenCalledWith(user);
    });

    it('should throw an error when user data is invalid', async () => {
        const repository = createMockUserRepository();
        const useCase = new CreateUserUseCase(repository, new FixedIdGenerator('user-1'));

        await expect(useCase.execute({
            name: '',
            email: 'john.doe@example.com',
            password: 'password1',
            address: validAddress,
        })).rejects.toThrow('Invalid name');

        expect(repository.save).not.toHaveBeenCalled();
    });

    it('should throw an error when email already exists', async () => {
        const repository = createMockUserRepository({
            existsByEmail: jest.fn()
                .mockResolvedValueOnce(false)
                .mockResolvedValueOnce(true),
        });
        const useCase = new CreateUserUseCase(repository, new FixedIdGenerator('user-1'));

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

        expect(repository.save).toHaveBeenCalledTimes(1);
    });

    it('should throw an error when email already exists regardless of case', async () => {
        const repository = createMockUserRepository({
            existsByEmail: jest.fn()
                .mockResolvedValueOnce(false)
                .mockResolvedValueOnce(true),
        });
        const useCase = new CreateUserUseCase(repository, new FixedIdGenerator('user-1'));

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

        expect(repository.save).toHaveBeenCalledTimes(1);
    });

    it('should throw an error when email domain already in use', async () => {
        const repository = createMockUserRepository({
            existsByEmailDomain: jest.fn().mockResolvedValue(true),
        });
        const useCase = new CreateUserUseCase(repository, new FixedIdGenerator('user-1'));

        await expect(useCase.execute({
            name: 'John Doe',
            email: 'john@gmail.com',
            password: 'password1',
            address: validAddress,
        })).rejects.toThrow('Email domain already in use');

        expect(repository.save).not.toHaveBeenCalled();
    });

    it('should allow users with different email domains', async () => {
        const repository = createMockUserRepository();
        const idGenerator = new (class {
            private counter = 0;

            generate(): string {
                this.counter += 1;
                return String(this.counter);
            }
        })();
        const useCase = new CreateUserUseCase(repository, idGenerator);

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

        expect(repository.save).toHaveBeenCalledTimes(2);
    });
});
