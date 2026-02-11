import data from './products.json';

export class ProductsDatabase {
    static getAll() {
        return data;
    }
}