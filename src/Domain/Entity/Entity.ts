export class Entity {
    private readonly id: string;

    constructor(id: string) {
        this.id = id;
    }

    getId(): string {
        return this.id;
    }

    equals(other: Entity): boolean {
        return this.id === other.id;
    }
}