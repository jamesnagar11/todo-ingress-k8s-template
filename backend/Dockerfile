FROM node:22-alpine

WORKDIR /usr/src/app

ARG DATABASE_URL
COPY package*.json .

RUN npm install

COPY . .

RUN DATABASE_URL=${DATABASE_URL} npx prisma generate
RUN npm run build

CMD ["npm","run","start:backend"]