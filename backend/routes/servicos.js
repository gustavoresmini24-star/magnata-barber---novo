
const express = require("express");

const router = express.Router();

const { supabase } = require("../config/database");


// GET: LISTAR SERVIÇOS

router.get("/", async (req, res) => {

    try {

        const { data, error } = await supabase
            .from("servicos")
            .select("id, nome, descricao, preco, duracao_minutos")
            .order("id", { ascending: true });

        if (error) throw error;

        res.json(data);

    } catch (erro) {

        console.error("Erro ao listar serviços:", erro);

        res.status(500).json({
            mensagem: "Não foi possível carregar os serviços."
        });

    }

});


// POST: CADASTRAR SERVIÇO

router.post("/", async (req, res) => {

    const { nome, descricao, preco, duracao_minutos } = req.body;

    const valor = Number(preco);

    if (
        !nome?.trim() ||
        !descricao?.trim() ||
        !Number.isFinite(valor) ||
        valor <= 0
    ) {

        return res.status(400).json({
            mensagem: "Informe nome, descrição e um preço válido."
        });

    }

    try {

        const { data, error } = await supabase
            .from("servicos")
            .insert({
                nome: nome.trim(),
                descricao: descricao.trim(),
                preco: valor,
                ...(duracao_minutos !== undefined
                    ? { duracao_minutos: Number(duracao_minutos) }
                    : {})
            })
            .select()
            .single();

        if (error) throw error;

        res.status(201).json({
            mensagem: "Serviço cadastrado com sucesso!",
            servico: data
        });

    } catch (erro) {

        console.error("Erro ao cadastrar serviço:", erro);

        res.status(500).json({
            mensagem: "Não foi possível cadastrar o serviço."
        });

    }

});


// PUT: ALTERAR SERVIÇO

router.put("/:id", async (req, res) => {

    const id = Number(req.params.id);

    const { nome, descricao, preco, duracao_minutos } = req.body;

    const valor = Number(preco);

    if (
        !Number.isInteger(id) ||
        id <= 0 ||
        !nome?.trim() ||
        !descricao?.trim() ||
        !Number.isFinite(valor) ||
        valor <= 0
    ) {

        return res.status(400).json({
            mensagem: "Dados inválidos para atualização."
        });

    }

    try {

        const atualizacao = {
            nome: nome.trim(),
            descricao: descricao.trim(),
            preco: valor
        };

        if (duracao_minutos !== undefined) {
            atualizacao.duracao_minutos = Number(duracao_minutos);
        }

        const { data, error } = await supabase
            .from("servicos")
            .update(atualizacao)
            .eq("id", id)
            .select()
            .maybeSingle();

        if (error) throw error;

        if (!data) {

            return res.status(404).json({
                mensagem: "Serviço não encontrado."
            });

        }

        res.json({
            mensagem: "Serviço atualizado com sucesso!",
            servico: data
        });

    } catch (erro) {

        console.error("Erro ao atualizar serviço:", erro);

        res.status(500).json({
            mensagem: "Não foi possível atualizar o serviço."
        });

    }

});


// DELETE: REMOVER SERVIÇO

router.delete("/:id", async (req, res) => {

    const id = Number(req.params.id);

    if (
        !Number.isInteger(id) ||
        id <= 0
    ) {

        return res.status(400).json({
            mensagem: "Identificador inválido."
        });

    }

    try {

        const { data, error } = await supabase
            .from("servicos")
            .delete()
            .eq("id", id)
            .select("id")
            .maybeSingle();

        if (error) throw error;

        if (!data) {

            return res.status(404).json({
                mensagem: "Serviço não encontrado."
            });

        }

        res.json({
            mensagem: "Serviço removido do catálogo com sucesso!"
        });

    } catch (erro) {

        console.error("Erro ao remover serviço:", erro);

        res.status(500).json({
            mensagem: "Não foi possível remover o serviço."
        });

    }

});


module.exports = router;
