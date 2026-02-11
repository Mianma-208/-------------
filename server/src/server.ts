import express, { Application, Request, Response} from 'express';

const app: Application  = express();
const PORT = 3000;

app.get('/api/products', (req: Request, res: Response) => {
    const data = [1, 2, 1, 4];
    const sortedData = data.sort((a, b)=> a - b); //сервис
    res.send({data: data}) //контроллер
});

app.listen(PORT, () => {
    console.log('запущено')
})
