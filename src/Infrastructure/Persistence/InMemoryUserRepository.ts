import { User } from "../../Domain/Entity/User";
import { UserRepository } from "../../Domain/Repository/UserRepository";

export class InMemoryUserRepository implements UserRepository {
    private readonly users: User[] = [];

    async save(user: User): Promise<void> {
        const index = this.users.findIndex((storedUser) => storedUser.getId() === user.getId());

        if (index === -1) {
            this.users.push(user);
            return;
        }

        this.users[index] = user;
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
