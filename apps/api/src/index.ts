import { createServer } from "./server";

const port = process.env.BACKEND_PORT || 3001;
const server = createServer();

server.listen(port, () => {
  console.log(`api running on ${port}`);
});
