
/*
    MAGNATA BARBER

    Script para recriar o banco de dados
    do projeto.
*/


IF DB_ID('MagnataBarber') IS NOT NULL
BEGIN

    ALTER DATABASE MagnataBarber
    SET SINGLE_USER WITH ROLLBACK IMMEDIATE;

    DROP DATABASE MagnataBarber;

END;

GO


CREATE DATABASE MagnataBarber;

GO


USE MagnataBarber;

GO


-- TABELA DE SERVIÇOS

CREATE TABLE Servicos (

    Id INT IDENTITY(1,1) PRIMARY KEY,

    Nome NVARCHAR(100) NOT NULL,

    Descricao NVARCHAR(500) NOT NULL,

    Preco DECIMAL(10,2) NOT NULL
        CHECK (Preco > 0),

    Ativo BIT NOT NULL DEFAULT 1,

    DataCadastro DATETIME2 NOT NULL
        DEFAULT SYSDATETIME()

);

GO


-- TABELA DE MENSAGENS DE CONTATO

CREATE TABLE MensagensContato (

    Id INT IDENTITY(1,1) PRIMARY KEY,

    Nome NVARCHAR(120) NOT NULL,

    Email NVARCHAR(150) NOT NULL,

    Telefone NVARCHAR(25) NOT NULL,

    Mensagem NVARCHAR(1000) NOT NULL,

    DataEnvio DATETIME2 NOT NULL
        DEFAULT SYSDATETIME()

);

GO


-- SERVIÇOS INICIAIS

INSERT INTO Servicos (
    Nome,
    Descricao,
    Preco
)

VALUES

(
    N'Corte de cabelo',
    N'Cortes modernos e tradicionais, com acabamento personalizado.',
    35.00
),

(
    N'Barba',
    N'Modelagem, alinhamento e acabamento da barba.',
    25.00
),

(
    N'Corte + Barba',
    N'Combinação de corte de cabelo e barba completa.',
    55.00
),

(
    N'Sobrancelha',
    N'Limpeza e alinhamento para valorizar sua expressão.',
    15.00
),

(
    N'Pigmentação',
    N'Pigmentação para cabelo ou barba, com resultado natural.',
    30.00
),

(
    N'Hidratação',
    N'Tratamento e hidratação capilar para recuperar os fios.',
    40.00
);

GO


-- CONSULTAR SERVIÇOS

SELECT * FROM Servicos;

GO


-- CONSULTAR MENSAGENS

SELECT * FROM MensagensContato;

GO
