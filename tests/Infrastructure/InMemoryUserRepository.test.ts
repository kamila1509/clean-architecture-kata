import { User } from "../../src/Domain/Entity/User";
import { InMemoryUserRepository } from "../../src/Infrastructure/Persistence/InMemoryUserRepository";

const validAddress = { address: '123 Main St', postalCode: '12345', city: 'Anytown' };

describe('InMemoryUserRepository', () => {
    it('should save and retrieve users', async () => {
        const repository = new InMemoryUserRepository();
        const user = User.create('1', 'John Doe', 'john.doe@example.com', 'password1', validAddress);

        await repository.save(user);

        const users = await repository.findAll();
        expect(users).toHaveLength(1);
        expect(users[0].getName()).toBe('John Doe');
    });

    it('should update a user when saving with the same id', async () => {
        const repository = new InMemoryUserRepository();
        const user = User.create('1', 'John Doe', 'john.doe@example.com', 'password1', validAddress);
        const updatedUser = User.create('1', 'John Updated', 'john.updated@example.com', 'password2', validAddress);

        await repository.save(user);
        await repository.save(updatedUser);

        const users = await repository.findAll();
        expect(users).toHaveLength(1);
        expect(users[0].getName()).toBe('John Updated');
    });

    it('should detect existing email', async () => {
        const repository = new InMemoryUserRepository();
        const user = User.create('1', 'John Doe', 'john.doe@example.com', 'password1', validAddress);

        await repository.save(user);

        expect(await repository.existsByEmail('john.doe@example.com')).toBe(true);
        expect(await repository.existsByEmail('John.Doe@Example.com')).toBe(true);
        expect(await repository.existsByEmail('jane.doe@example.com')).toBe(false);
    });

    it('should detect existing email domain', async () => {
        const repository = new InMemoryUserRepository();
        const user = User.create('1', 'John Doe', 'john@gmail.com', 'password1', validAddress);

        await repository.save(user);

        expect(await repository.existsByEmailDomain('gmail.com')).toBe(true);
        expect(await repository.existsByEmailDomain('Gmail.com')).toBe(true);
        expect(await repository.existsByEmailDomain('yahoo.com')).toBe(false);
    });
});
