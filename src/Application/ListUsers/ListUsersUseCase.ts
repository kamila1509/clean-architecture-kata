import { UserRepository } from "../../Domain/Repository/UserRepository";
import { UserListItem } from "../DTO/UserListItem";

export class ListUsersUseCase {
    constructor(private readonly userRepository: UserRepository) {}

    async execute(): Promise<UserListItem[]> {
        const users = await this.userRepository.findAll();

        return users.map((user) => ({
            id: user.getId(),
            name: user.getName(),
            email: user.getEmail().getValue(),
            address: user.getAddress().getValue().address,
            postalCode: user.getAddress().getValue().postalCode,
            city: user.getAddress().getValue().city,
        }));
    }
}
