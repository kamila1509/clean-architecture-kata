import { User } from "../../Domain/Entity/User";
import { Email } from "../../Domain/ValueObject/Email";
import { UserRepository } from "../../Domain/Repository/UserRepository";
import { IdGenerator } from "../Port/IdGenerator";
import { CreateUserDTO } from "../DTO/CreateUserDTO";

export class CreateUserUseCase {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly idGenerator: IdGenerator
    ) {}

    async execute(dto: CreateUserDTO): Promise<User> {
        if (await this.userRepository.existsByEmail(dto.email)) {
            throw new Error('Email already exists');
        }

        const email = Email.create(dto.email);

        if (await this.userRepository.existsByEmailDomain(email.getDomain())) {
            throw new Error('Email domain already in use');
        }

        const user = User.create(
            this.idGenerator.generate(),
            dto.name,
            dto.email,
            dto.password,
            dto.address
        );

        await this.userRepository.save(user);

        return user;
    }
}
