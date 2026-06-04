import { User } from "../Entity/User";

export interface UserRepository {
    save(user: User): Promise<void>;
    findAll(): Promise<User[]>;
    existsByEmail(email: string): Promise<boolean>;
    existsByEmailDomain(domain: string): Promise<boolean>;
}
