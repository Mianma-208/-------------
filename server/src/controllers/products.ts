import { Request, Response} from 'express';
import { ProductsService } from '../services/products';

export class ProductsController {
    static getAll(req: Request, res: Response) {
        const data = ProductsService.getAll();
        res.send({data: data});
    }

    static getOne(req: Request, res: Response) {
        const { id } = req.params;
        const data = ProductsService.getOne(id as string);
        console.log(data)
        res.send({data: data});
    }
}