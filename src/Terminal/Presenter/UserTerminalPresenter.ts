import { CreateUserUseCase } from "../../Application/CreateUser/CreateUserUseCase";
import { ListUsersUseCase } from "../../Application/ListUsers/ListUsersUseCase";
import { UserTerminalView } from "../View/UserTerminalView";

export class UserTerminalPresenter {
    constructor(
        private readonly view: UserTerminalView,
        private readonly createUserUseCase: CreateUserUseCase,
        private readonly listUsersUseCase: ListUsersUseCase
    ) {}

    async run(): Promise<void> {
        this.view.showWelcome();
        await this.onListUsers();

        let running = true;

        while (running) {
            this.view.showMenu();
            const option = await this.view.askMenuOption();

            switch (option.trim()) {
                case "1":
                    await this.onAddUser();
                    await this.onListUsers();
                    break;
                case "2":
                    await this.onListUsers();
                    break;
                case "3":
                    running = false;
                    break;
                default:
                    this.view.showInvalidOption();
            }
        }

        this.view.close();
        this.view.showGoodbye();
    }

    private async onAddUser(): Promise<void> {
        try {
            const dto = await this.view.askCreateUserForm();
            const user = await this.createUserUseCase.execute(dto);

            this.view.showUserCreated(user.getName(), user.getEmail().getValue());
        } catch (error) {
            const message = error instanceof Error ? error.message : "Error desconocido";
            this.view.showError(message);
        }
    }

    private async onListUsers(): Promise<void> {
        const users = await this.listUsersUseCase.execute();
        this.view.showUsers(users);
    }
}
