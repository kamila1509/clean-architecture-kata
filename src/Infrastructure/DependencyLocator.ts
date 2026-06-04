import { CreateUserUseCase } from "../Application/CreateUser/CreateUserUseCase";
import { ListUsersUseCase } from "../Application/ListUsers/ListUsersUseCase";
import { IdGenerator } from "../Application/Port/IdGenerator";
import { UserRepository } from "../Domain/Repository/UserRepository";
import { UuidIdGenerator } from "./IdGenerator/UuidIdGenerator";
import { InMemoryUserRepository } from "./Persistence/InMemoryUserRepository";

export class DependencyLocator {
    private static instance: DependencyLocator;
    private readonly dependencies = new Map<string, unknown>();

    static getInstance(): DependencyLocator {
        if (!DependencyLocator.instance) {
            DependencyLocator.instance = new DependencyLocator();
        }

        return DependencyLocator.instance;
    }

    register<T>(key: string, dependency: T): void {
        this.dependencies.set(key, dependency);
    }

    resolve<T>(key: string): T {
        const dependency = this.dependencies.get(key);

        if (!dependency) {
            throw new Error(`Dependency not found: ${key}`);
        }

        return dependency as T;
    }
}

export function configureDependencies(): void {
    const locator = DependencyLocator.getInstance();
    const userRepository: UserRepository = new InMemoryUserRepository();
    const idGenerator: IdGenerator = new UuidIdGenerator();

    locator.register("UserRepository", userRepository);
    locator.register("IdGenerator", idGenerator);
    locator.register("CreateUserUseCase", new CreateUserUseCase(userRepository, idGenerator));
    locator.register("ListUsersUseCase", new ListUsersUseCase(userRepository));
}
