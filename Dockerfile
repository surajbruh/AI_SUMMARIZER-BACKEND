FROM node

ENV MONGO_DB_USERNAME=root MONGO_DB_PASSWORD=example 

RUN mkdir -p BACKEND

COPY . /BACKEND

CMD ["node", "/BACKEND/src/index.js"]
