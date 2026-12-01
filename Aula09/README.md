
# Aula 09 — Laboratório de Revisão e Simulado N1

## Identificação

- **Discente:** Alice Maria de Lima Melo
- **Matrícula:** 20241173010031
- **Disciplina:** Banco de Dados Não-Relacionais
- **Professor:** Reginaldo Pereira Fernandes
- **Instituição:** IFCE — Campus Tauá

## Objetivo

Revisar os conteúdos de MongoDB e Redis por meio de cinco desafios práticos, aplicando conceitos de cache, atualizações atômicas, estruturas de dados, índices e agregações.

## Tecnologias utilizadas

- Python
- MongoDB
- Redis
- PyMongo
- redis-py
- Docker e Docker Compose

## Desafios realizados

### Desafio 1 — Cache-Aside com Redis

Implementação de consulta de produtos utilizando Redis como cache e MongoDB como fonte principal. Foram utilizados Cache Hit, Cache Miss e TTL de 60 segundos.

### Desafio 2 — Atualização de estoque

Atualização atômica do estoque no MongoDB utilizando `$inc`, seguida da invalidação da chave no Redis para evitar consultas com informações desatualizadas.

### Desafio 3 — Carrinho de compras

Criação de um carrinho de compras utilizando Hashes do Redis, com incremento de quantidade por `HINCRBY` e expiração de 1.200 segundos (20 minutos).

### Desafio 4 — Índice composto ESR

Criação de um índice na coleção `pedidos`, seguindo a regra ESR:

- Equality: `status`
- Sort: `data_pedido`
- Range: `valor_total`

### Desafio 5 — Aggregation Pipeline

Desenvolvimento de um relatório de vendas por categoria, considerando pedidos entregues e utilizando os operadores `$match`, `$unwind`, `$group` e `$sort`.

## Execução

O ambiente utiliza os containers MongoDB e Redis configurados na Aula 10.

Para iniciar os serviços, execute na raiz do repositório:

    docker compose -f Aula10/codigo/docker-compose.yml up -d

Para executar o simulado:

    python Aula09/simulado_n1_desafios.py

## Resultados obtidos

Os cinco desafios foram executados e aprovados na suíte de testes automatizados.

| Desafio | Resultado |
|---|---|
| Cache-Aside | Aprovado |
| Invalidação de cache | Aprovado |
| Carrinho Redis | Aprovado |
| Índice ESR | Aprovado |
| Aggregation Pipeline | Aprovado |

O relatório de vendas identificou a categoria Eletrodomésticos como a de maior faturamento, com R$ 68.497,53 nos dados utilizados.

**Resultado final:** todos os testes do Simulado N1 foram concluídos com êxito.

## Material de referência

Material didático e script original disponibilizados pelo professor Reginaldo Pereira Fernandes.

[Consultar a Aula 09](https://reginaldo-pf.github.io/Cursos/Tecnologia%20em%20An%C3%A1lise%20e%20Desenvolvimento%20de%20Sistemas/Disciplinas/Banco%20de%20Dados%20N%C3%A3o-Relacionais/Aulas/Aula_09/index.html)

---

**IFCE — Campus Tauá | ADS | 2026.2**
