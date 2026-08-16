import express from 'express';
import cors from "cors";
import { prisma } from './lib/prisma.js';
const app = express();
const PORT = 8080;
app.use(express.json());
app.use(cors());
app.get('/', (req, res) => {
    res.send('home');
});
app.get('/users', async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json({ users });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});
app.post('/users', async (req, res) => {
    try {
        const body = req.body;
        if (body?.name && body?.email && body.name != null && body.email != null) {
            const user = await prisma.user.create({
                data: {
                    name: body.name,
                    email: body.email
                }
            });
            res.json({ user });
        }
        else {
            res.status(401).json({ message: 'invalid credentials' });
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});
app.listen(PORT, () => console.log(`Listening on port : ${PORT}`));
//# sourceMappingURL=index.js.map