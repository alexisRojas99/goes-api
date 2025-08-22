FROM node:20.0.0-alpine

WORKDIR /usr/src/app

COPY package*.json ./

COPY tsconfig.json ./

COPY . ./

RUN ls -a

ENV APP_ENV=production

RUN npm install --frozen-lockfile

RUN npm run docs

RUN npm run build:webpack

RUN mkdir ./docs/ && cp -r src/docs/index.yaml ./docs/

RUN rm -r src

EXPOSE 8000

CMD ["npm", "run", "serve"]