"""Aula 03: Cache-Aside para livros (MongoDB como fonte e Redis como cache)."""
import json
from pymongo import MongoClient
from redis import Redis

MONGO_URI = "mongodb://localhost:27017"
REDIS_HOST = "localhost"
TTL = 30

mongo = MongoClient(MONGO_URI, serverSelectionTimeoutMS=3000)
livros = mongo["biblioteca_taua"]["livros"]
redis_cli = Redis(host=REDIS_HOST, port=6379, decode_responses=True)


def consultar_livro(isbn: str):
    """Busca primeiro no Redis; em caso de MISS, consulta o MongoDB e guarda por 30 s."""
    chave = f"cache:livro:{isbn}"
    dado = redis_cli.get(chave)
    if dado is not None:
        print(f"CACHE HIT: {isbn}")
        return json.loads(dado)

    livro = livros.find_one({"isbn": isbn}, {"_id": 0})
    if livro is None:
        print(f"NÃO ENCONTRADO: {isbn}")
        return None

    redis_cli.set(chave, json.dumps(livro, ensure_ascii=False), ex=TTL)
    print(f"CACHE MISS: {isbn} — obtido do MongoDB e armazenado por {TTL}s")
    return livro


def atualizar_preco_livro(isbn: str, novo_preco: float) -> bool:
    """Atualiza MongoDB e invalida imediatamente a entrada em cache."""
    resultado = livros.update_one({"isbn": isbn}, {"$set": {"preco": novo_preco}})
    if resultado.matched_count == 0:
        print(f"Livro não encontrado: {isbn}")
        return False
    redis_cli.delete(f"cache:livro:{isbn}")
    print(f"Preço atualizado no MongoDB e cache invalidado: {isbn}")
    return True


if __name__ == "__main__":
    mongo.admin.command("ping")
    redis_cli.ping()
    isbn_teste = "9780000000002"  # ISBN didático do arquivo mongodb_livros.js
    print("1ª consulta:", consultar_livro(isbn_teste))
    print("2ª consulta:", consultar_livro(isbn_teste))
    atualizar_preco_livro(isbn_teste, 99.90)
    print("3ª consulta (deve ser MISS):", consultar_livro(isbn_teste))
    mongo.close()
