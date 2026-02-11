// import { ProductsDatabase } from "../db/products"; должно работать но wtf
import data from '../db/products.json';
import { ICar } from '../types/car';

export class ProductsService {
    static getAll(): ICar[] {
       return data.products;
    }

    static getOne(id: number | string): ICar | undefined {
        console.log(id, ProductsService.getAll().find((car: ICar) => car.id === id))
        return ProductsService.getAll().find((car: ICar) => car.id === id);
    }
}