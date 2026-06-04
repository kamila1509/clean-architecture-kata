import { User } from "../../src/Domain/Entity/User";
import { ListUsersUseCase } from "../../src/Application/ListUsers/ListUsersUseCase";
import { FakeUserRepository } from "../Fake/FakeUserRepository";

const validAddress = { address: '123 Main St', postalCode: '12345', city: 'Anytown' };

describe('ListUsersUseCase', () => {
    it('should return an empty list when there are no users', async () => {
        const repository = new FakeUserRepository();
        const useCase = new ListUsersUseCase(repository);

        expect(await useCase.execute()).toEqual([]);
    });

    it('should return all users without exposing the password', async () => {
        const repository = new FakeUserRepository();

        await repository.save(User.create('1', 'John Doe', 'john.doe@example.com', 'password1', validAddress));
        await repository.save(User.create('2', 'Jane Doe', 'jane.doe@another.com', 'password2', validAddress));

        const useCase = new ListUsersUseCase(repository);

        expect(await useCase.execute()).toEqual([
            {
                id: '1',
                name: 'John Doe',
                email: 'john.doe@example.com',
                address: '123 Main St',
                postalCode: '12345',
                city: 'Anytown',
            },
            {
                id: '2',
                name: 'Jane Doe',
                email: 'jane.doe@another.com',
                address: '123 Main St',
                postalCode: '12345',
                city: 'Anytown',
            },
        ]);
    });
});
