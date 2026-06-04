import { CreateUserUseCase } from "./Application/CreateUser/CreateUserUseCase";
import { ListUsersUseCase } from "./Application/ListUsers/ListUsersUseCase";
import { configureDependencies, DependencyLocator } from "./Infrastructure/DependencyLocator";
import { UserTerminalPresenter } from "./Terminal/Presenter/UserTerminalPresenter";
import { UserTerminalView } from "./Terminal/View/UserTerminalView";

async function main(): Promise<void> {
    configureDependencies();

    const locator = DependencyLocator.getInstance();
    const view = new UserTerminalView();
    const presenter = new UserTerminalPresenter(
        view,
        locator.resolve<CreateUserUseCase>("CreateUserUseCase"),
        locator.resolve<ListUsersUseCase>("ListUsersUseCase")
    );

    await presenter.run();
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
