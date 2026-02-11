import express, { Application} from 'express';
import { ProductsController } from './controllers/products';
import { ProductsDatabase } from './db/products';

const app: Application  = express();
const PORT = 3000;
console.log(ProductsDatabase)

app.get('/api/products', ProductsController.getAll);
app.get('/api/products/:id', ProductsController.getOne);

app.listen(PORT, () => {
    console.log('запущено')
})
