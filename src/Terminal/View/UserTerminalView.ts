import * as readline from "readline/promises";
import { stdin as input, stdout as output } from "process";
import { CreateUserDTO } from "../../Application/DTO/CreateUserDTO";
import { UserListItem } from "../../Application/DTO/UserListItem";

export class UserTerminalView {
    private readonly rl = readline.createInterface({ input, output });

    showWelcome(): void {
        console.log("\n=== Kata Users ===\n");
    }

    showMenu(): void {
        console.log("\nOpciones:");
        console.log("  1. Añadir usuario");
        console.log("  2. Listar usuarios");
        console.log("  3. Salir");
    }

    async askMenuOption(): Promise<string> {
        return this.ask("Elige una opción: ");
    }

    async askCreateUserForm(): Promise<CreateUserDTO> {
        const name = await this.ask("Nombre: ");
        const email = await this.ask("Email: ");
        const password = await this.ask("Contraseña (mín. 8 caracteres, letra y número): ");
        const address = await this.ask("Dirección: ");
        const postalCode = await this.ask("Código postal: ");
        const city = await this.ask("Ciudad: ");

        return {
            name,
            email,
            password,
            address: { address, postalCode, city },
        };
    }

    showUsers(users: UserListItem[]): void {
        if (users.length === 0) {
            console.log("No hay usuarios registrados.");
            return;
        }

        console.log("\nUsuarios disponibles:");
        users.forEach((user, index) => {
            console.log(this.formatUser(index + 1, user));
        });
    }

    showUserCreated(name: string, email: string): void {
        console.log(`\nUsuario creado: ${name} (${email})`);
    }

    showError(message: string): void {
        console.log(`\nNo se pudo crear el usuario: ${message}`);
    }

    showInvalidOption(): void {
        console.log("Opción no válida.");
    }

    showGoodbye(): void {
        console.log("\nHasta luego.\n");
    }

    close(): void {
        this.rl.close();
    }

    private formatUser(index: number, user: UserListItem): string {
        return [
            `${index}. ${user.name}`,
            `   Email: ${user.email}`,
            `   Dirección: ${user.address}, ${user.postalCode} ${user.city}`,
        ].join("\n");
    }

    private ask(question: string): Promise<string> {
        return this.rl.question(question);
    }
}
