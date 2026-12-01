# Aula 03 — Bloco D: questões conceituais

**Exercício 9 — Por que não utilizar Redis como banco principal permanente de um grande catálogo?**

O Redis costuma manter os dados em RAM, o que pode ficar caro para catálogos muito grandes. Ele tem mecanismos de persistência, como RDB e AOF, mas o uso como banco principal exige avaliar riscos de perda de dados, custos e requisitos de recuperação. Para esse caso, é comum manter o catálogo em um banco persistente, como MongoDB, e usar Redis para acelerar consultas frequentes.

**Exercício 10 — Para que serve TTL e o que acontece sem expiração nem política de eviction?**

O TTL define por quanto tempo uma chave permanece válida no cache. Ele ajuda a eliminar dados antigos e a liberar memória. Sem TTL nem política de remoção, o cache pode crescer até consumir a memória disponível, causando falhas ou impedindo novas gravações, dependendo da configuração do Redis.
