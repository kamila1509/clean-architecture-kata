import { randomUUID } from "crypto";
import { IdGenerator } from "../../Application/Port/IdGenerator";

export class UuidIdGenerator implements IdGenerator {
    generate(): string {
        return randomUUID();
    }
}
