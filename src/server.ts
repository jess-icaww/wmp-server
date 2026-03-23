import app from "./app";

function appListen(port: number) {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

appListen(8888);
