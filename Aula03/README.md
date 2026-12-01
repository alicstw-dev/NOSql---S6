# Aula 03 — Prática de MongoDB e Redis

Atividade prática sobre CRUD no MongoDB, estruturas do Redis e integração Python com Cache-Aside.

## Arquivos

- `mongodb_livros.js`: exercícios 1–3, criação de livros, consultas e índice ISBN.
- `redis_comandos.txt`: exercícios 4–6, sessões, TTL, carrinho hash e inspeção.
- `cache_livros.py`: exercícios 7–8, Cache-Aside e invalidação do preço.
- `respostas_conceituais.md`: exercícios 9–10.
- `evidencias/`: pasta para prints do Compass, Redis Insight e terminal.

## Ambiente

Reutiliza os containers MongoDB e Redis da Aula 10. Suba os serviços a partir de `Aula10/codigo` na raiz do repositório: `docker compose up -d`. Em seguida, retorne à raiz.

Com o ambiente virtual Python ativado:

```bash
python -m pip install pymongo redis
# Execute o MongoDB CLI na raiz do repositório:
docker exec -i shopgrids-mongodb-avp1 mongosh --quiet < Aula03/mongodb_livros.js
# Para Redis, abra o terminal e digite os comandos de redis_comandos.txt:
docker exec -it shopgrids-redis-avp1 redis-cli
# Depois execute o Python:
python Aula03/cache_livros.py
```

## Evidências que precisam de captura manual

1. Print do MongoDB Compass na busca pelo ISBN com plano `IXSCAN`.
2. Print do Redis Insight com o `cart:aluno_10` como tipo `hash`, campos e memória em bytes.
3. Prints dos comandos de Redis e saída de `CACHE MISS` / `CACHE HIT` no terminal, se solicitados na entrega.

**Importante:** conferir no SIGAA/Classroom se a atividade ainda aceita envio; o prazo original publicado foi anterior à Aula 04.
