import { Address } from "../../src/Domain/ValueObject/Address";

describe('Address', () => {
    it('should create a valid address', () => {
        const address = Address.create({ address: '123 Main St', postalCode: '12345', city: 'Anytown' });
        expect(address.getValue().address).toBe('123 Main St');
        expect(address.getValue().postalCode).toBe('12345');
        expect(address.getValue().city).toBe('Anytown');
    });

    it('should throw an error if the address is invalid', () => {
        expect(() => Address.create({ address: '', postalCode: '12345', city: 'Anytown' })).toThrow('Invalid address');
    });

    it('should throw an error if the postal code is invalid', () => {
        expect(() => Address.create({ address: '123 Main St', postalCode: 'ABC', city: 'Anytown' })).toThrow('Invalid postal code');
    });
    
    it('should throw an error if the city is invalid', () => {
        expect(() => Address.create({ address: '123 Main St', postalCode: '12345', city: '' })).toThrow('Invalid city');
    });

    it('should create two equal addresses', () => {
        const address1 = Address.create({ address: '123 Main St', postalCode: '12345', city: 'Anytown' });
        const address2 = Address.create({ address: '123 Main St', postalCode: '12345', city: 'Anytown' });
        expect(address1.equals(address2)).toBe(true);
    });

    it('should create two different addresses', () => {
        const address1 = Address.create({ address: '123 Main St', postalCode: '12345', city: 'Anytown' });
        const address2 = Address.create({ address: '123 Main St', postalCode: '54321', city: 'Anytown' });
        expect(address1.equals(address2)).toBe(false);
    });
});