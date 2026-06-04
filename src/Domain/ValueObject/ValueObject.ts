export class ValueObject<T> {
    value: T;

    constructor(value: T) {
        this.value = value;
    }

    getValue(): T {
        return this.value;
    }

    equals(other: ValueObject<T>): boolean {
        return this.value === other.value;
    }    
}