import { ValueObject } from "./ValueObject";

export type AddressProps = {
    address: string;
    postalCode: string;
    city: string;
}

export class Address extends ValueObject<AddressProps> {
    constructor(props: AddressProps) {
        super(props);
    }

    static create(props: AddressProps): Address {
        if (!this.isValidAddress(props.address)) {
            throw new Error('Invalid address');
        }
        if (!this.isValidPostalCode(props.postalCode)) {
            throw new Error('Invalid postal code');
        }
        if (!this.isValidCity(props.city)) {
            throw new Error('Invalid city');
        }
        return new Address(props);
    }

    private static isValidAddress(address: string): boolean {
        return /^[A-Za-z0-9\s]+$/.test(address);
    }

    private static isValidPostalCode(postalCode: string): boolean {
        return /^[0-9]{5}$/.test(postalCode);
    }

    private static isValidCity(city: string): boolean {
        return /^[A-Za-z\s]+$/.test(city);
    }

    equals(other: Address): boolean {
        return (
            this.value.address === other.value.address &&
            this.value.postalCode === other.value.postalCode &&
            this.value.city === other.value.city
        );
    }
}