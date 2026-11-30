
const listaServicos = document.getElementById("listaServicos");
const avisoServicos = document.getElementById("aviso");

function formatarPreco(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

async function carregarServicos() {

    try {

        const resposta = await fetch("/api/servicos");

        if (!resposta.ok) {
            throw new Error("Falha ao consultar a API.");
        }

        const servicos = await resposta.json();

        listaServicos.innerHTML = "";

        if (servicos.length === 0) {

            listaServicos.innerHTML =
                '<p class="empty">Nenhum serviço disponível no momento.</p>';

            return;
        }

        servicos.forEach((servico) => {

            const card = document.createElement("article");
            card.className = "service-card";

            const titulo = document.createElement("h3");
            titulo.textContent = servico.nome;

            const descricao = document.createElement("p");
            descricao.textContent = servico.descricao;

            const preco = document.createElement("div");
            preco.className = "price";
            preco.textContent = formatarPreco(servico.preco);

            const link = document.createElement("a");
            link.className = "btn btn-outline";
            link.href = "contato.html";
            link.textContent = "Tenho interesse";

            card.append(
                titulo,
                descricao,
                preco,
                link
            );

            listaServicos.appendChild(card);

        });

    } catch (erro) {

        listaServicos.innerHTML =
            '<p class="empty">Não foi possível carregar os serviços. Verifique se o servidor está ligado e tente novamente.</p>';

        console.error(erro);

    }
}

carregarServicos();
