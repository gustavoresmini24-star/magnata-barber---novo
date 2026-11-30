
const express = require("express");

const router = express.Router();

const { supabase } = require("../config/database");


// POST: RECEBER E SALVAR MENSAGEM

router.post("/", async (req, res) => {

    const {
        nome,
        email,
        telefone,
        mensagem
    } = req.body;


    if (
        !nome?.trim() ||
        !email?.trim() ||
        !telefone?.trim() ||
        !mensagem?.trim()
    ) {

        return res.status(400).json({
            mensagem: "Preencha todos os campos do formulário."
        });

    }


    if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {

        return res.status(400).json({
            mensagem: "Informe um e-mail válido."
        });

    }


    try {

        const { error } = await supabase
            .from("mensagens_contato")
            .insert({

                nome: nome.trim(),
                email: email.trim(),
                telefone: telefone.trim(),
                mensagem: mensagem.trim()

            });


        if (error) throw error;


        res.status(201).json({

            mensagem:
                "Mensagem enviada com sucesso! Em breve entraremos em contato."

        });


    } catch (erro) {

        console.error(
            "Erro ao salvar contato:",
            erro
        );

        res.status(500).json({

            mensagem:
                "Não foi possível enviar sua mensagem. Tente novamente."

        });

    }

});


module.exports = router;
