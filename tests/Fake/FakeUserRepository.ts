import { User } from "../../src/Domain/Entity/User";
import { UserRepository } from "../../src/Domain/Repository/UserRepository";

export class FakeUserRepository implements UserRepository {
    private readonly users: User[] = [];

    async save(user: User): Promise<void> {
        this.users.push(user);
    }

    async findAll(): Promise<User[]> {
        return [...this.users];
    }

    async existsByEmail(email: string): Promise<boolean> {
        const normalizedEmail = email.toLowerCase();

        return this.users.some(
            (user) => user.getEmail().getValue().toLowerCase() === normalizedEmail
        );
    }

    async existsByEmailDomain(domain: string): Promise<boolean> {
        const normalizedDomain = domain.toLowerCase();

        return this.users.some(
            (user) => user.getEmail().getDomain() === normalizedDomain
        );
    }
}
