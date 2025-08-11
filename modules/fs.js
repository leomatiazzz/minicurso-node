const fs = require("fs");
const path = require("path");

/*
// Criar uma pasta
fs.mkdir(path.join(__dirname, "/test"), (error) => {
  if (error && error.code !== "EEXIST") {
    // Ignora erro se a pasta já existir
    return console.log("Erro: ", error);
  }
  console.log("Pasta criada com sucesso!");
});

// Criar um arquivo
fs.writeFile(
  path.join(__dirname, "/test", "test.txt"),
  "Hello World!",
  (error) => {
    if (error) {
      return console.log("Erro: ", error);
    }
    console.log("Arquivo criado com sucesso!");

    // Adicionar conteúdo a um arquivo (após o writeFile terminar)
    fs.appendFile(
      path.join(__dirname, "/test", "test.txt"),
      "\nHello node!",
      (error) => {
        if (error) {
          return console.log("Erro: ", error);
        }
        console.log("Arquivo modificado com sucesso!");

        // Ler um arquivo (após modificar)
        fs.readFile(
          path.join(__dirname, "/test", "test.txt"),
          "utf8",
          (error, data) => {
            if (error) {
              return console.log("Erro: ", error);
            }
            console.log("Conteúdo do arquivo:");
            console.log(data);
          }
        );
      }
    );
  }
);
*/
