FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Expose Metro Bundler port
EXPOSE 8081

CMD ["npx", "react-native", "start"]
