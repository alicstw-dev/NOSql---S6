// Aula 03 — Bloco A: livros no MongoDB
// Executar: docker exec -i shopgrids-mongodb-avp1 mongosh --quiet < Aula03/mongodb_livros.js
// Este roteiro não apaga dados preexistentes: usa upsert pelos ISBNs de teste.
const dbLivros = db.getSiblingDB('biblioteca_taua');
const livros = [
  {isbn:'9780000000002',titulo:'Introdução ao NoSQL',autor:'Autoria didática',ano:2024,preco:89.90,tags:['tecnologia','banco de dados'],dimensoes:{paginas:310,altura_cm:23}},
  {isbn:'9780000000019',titulo:'Fundamentos de Python',autor:'Autoria didática',ano:2023,preco:79.90,tags:['tecnologia','programação'],dimensoes:{paginas:220,altura_cm:21}},
  {isbn:'9780000000026',titulo:'Redes e Sistemas Distribuídos',autor:'Autoria didática',ano:2025,preco:119.90,tags:['tecnologia','redes'],dimensoes:{paginas:420,altura_cm:24}},
  {isbn:'9780000000033',titulo:'Leitura e Sociedade',autor:'Autoria didática',ano:2022,preco:49.90,tags:['educação','cultura'],dimensoes:{paginas:180,altura_cm:20}}
];
for (const livro of livros) {
  dbLivros.livros.replaceOne({isbn:livro.isbn},livro,{upsert:true});
}
print('Total de livros de exemplo: ' + dbLivros.livros.countDocuments({isbn:{$in:livros.map(l=>l.isbn)}}));
print('a) Livros com mais de 250 páginas:');
printjson(dbLivros.livros.find({'dimensoes.paginas':{$gt:250}}).toArray());
print('b) Livros com a tag tecnologia:');
printjson(dbLivros.livros.find({tags:'tecnologia'}).toArray());
print('c) Somente título e preço sem _id:');
printjson(dbLivros.livros.find({}, {_id:0,titulo:1,preco:1}).toArray());
// Também criar no Compass, para documentar o processo visual com print.
print('Índice isbn criado: ' + dbLivros.livros.createIndex({isbn:1},{name:'idx_livros_isbn'}));
print('Plano de execução da busca por ISBN (procurar IXSCAN):');
printjson(dbLivros.livros.find({isbn:'9780000000002'}).explain('executionStats').queryPlanner.winningPlan);
