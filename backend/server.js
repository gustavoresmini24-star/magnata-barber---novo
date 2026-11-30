
require("dotenv").config();

const express = require("express");
const path = require("path");

const { supabase } = require("./config/database");

const rotasServicos = require("./routes/servicos");
const rotasContato = require("./routes/contato");

const app = express();

const PORTA = process.env.PORT || 3000;


// Permite receber dados JSON
app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// Arquivos públicos do front-end
app.use(express.static(
    path.join(__dirname, "..", "frontend")
));


// Rotas da API
app.use("/api/servicos", rotasServicos);
app.use("/api/contato", rotasContato);


// Verificar funcionamento da API
app.get("/api/status", (req, res) => {

    res.json({
        status: "online",
        aplicacao: "Magnata Barber API"
    });

});


// Verificar conexão com Supabase
async function iniciarServidor() {

    try {

        const { error } = await supabase
            .from("servicos")
            .select("id")
            .limit(1);

        if (error) {
            throw error;
        }

        console.log(
            "Conexão com Supabase estabelecida."
        );

        app.listen(PORTA, () => {

            console.log(
                `Magnata Barber disponível em http://localhost:${PORTA}`
            );

        });

    } catch (erro) {

        console.error(
            "Não foi possível conectar ao Supabase."
        );

        console.error(erro.message);

        process.exit(1);

    }

}

iniciarServidor();
