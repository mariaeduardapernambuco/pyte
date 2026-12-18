# Pyte

Estante cultural em português com cadastro, perfis, listas, resenhas, amizades, recomendações e gráficos. Esta edição usa um servidor Node.js e SQLite. A aplicação cria uma base própria no primeiro início.

**O ZIP contém o esquema e as 1.431 obras do catálogo inicial.** O arquivo de banco em uso fica no servidor. A prévia HTML guardava registros no navegador. Não há migração automática da prévia, contas de demonstração ou cópia de uma base hospedada.

## Site na Vercel

[Abra o Pyte](https://pyte.vercel.app/). A página abre com uma seleção pequena e usa uma função de busca na Vercel. Não exige instalação no computador. A versão local permite criar uma conta, registrar obras, editar listas e consultar o perfil neste navegador. A senha abre a estante de novo depois de atualizar ou fechar a página.

**A estante desta versão pertence ao navegador e ao endereço do site.** Ela não sincroniza entre dispositivos. Apagar os dados do site, usar uma janela privada ou perder a senha pode causar perda de acesso. A comunidade, os perfis de outras pessoas e a atualização de dados de filmes pela API ficam na edição com servidor.

O comando `npm run build` cria a página e a função de busca em `.vercel/output` com uma lista explícita de arquivos públicos, sem carregar o banco do servidor. Para usar as contas online com vários dispositivos, hospede a edição Node com disco persistente conforme indicado abaixo.

## Busca ampliada na Vercel

Selecione Filmes, Videogames ou Livros e use **Explorar** acima das capas para percorrer páginas de 24 fichas. Na busca, digite três caracteres ou pressione Enter para títulos curtos. Experimente `TMDB:872585`, `Steam:440`, `PG:1342` ou um ISBN. A busca por autor depende de créditos disponíveis. Muitos filmes estão no idioma original e alguns registros têm apenas título e código.

A cada publicação, [o gerador](catalog/index.mjs) processa as [exportações do TMDB](https://developer.themoviedb.org/docs/daily-id-exports), o [índice de jogos Steam de Austrum-lab](https://github.com/Austrum-lab/steam-appdb) e o [catálogo do Projeto Gutenberg](https://www.gutenberg.org/ebooks/offline_catalogs.html). Dados complementares de filmes vêm de [Meilisearch](https://github.com/meilisearch/datasets). As contagens por fonte ficam em [estatísticas do índice](https://pyte.vercel.app/api/search?stats=1) e podem incluir versões ou duplicatas. Elas excluem a [Open Library](https://openlibrary.org/dev/docs/api/search), consultada sob demanda. A indisponibilidade de uma origem durante a geração pode reduzir a cobertura.

Os índices ficam na função de busca. O navegador mantém uma memória temporária de dez respostas. Para validar a geração com Node 24, execute `npm run build` e `node scripts/check-index.mjs`. A edição SQLite abaixo usa sua própria seleção do banco.

## Como executar a edição com servidor

Use uma versão corrigida do Node.js 24 LTS a partir da 24.14. O projeto usa somente módulos nativos e dispensa instalação de pacotes. Extraia o ZIP em uma pasta na qual você possa gravar. Abra um terminal nessa pasta e execute

```sh
node --version
node server.mjs --init
node server.mjs
```

Acesse [o Pyte local](http://127.0.0.1:3000) e clique em **Criar conta**. Use uma senha exclusiva de 15 a 200 caracteres. Para parar, pressione Ctrl+C. Reinicie com o último comando. O servidor abre na interface local. A página HTML avulsa depende da API.

Para validar o código e executar os testes em uma base temporária, use `npm test`. No PowerShell também é possível usar `npm.cmd test`.

## O que vem no banco

- [Esquema SQLite](db/schema.sql) com catálogo, contas, sessões, amizades, recomendações, comentários e curtidas. Os registros, listas, preferências e eventos ficam no estado JSON da conta.
- [Carga inicial](db/catalog.sql) com 39 obras e [ampliação](db/expanded.json) com 1.392 novas fichas em nove categorias. A inicialização reaplica o catálogo e preserva contas e estantes. Mantenha a ordem das obras ao editar os dados, pois há seleções por posição na interface.
- Por padrão o banco é criado em `data/pyte.sqlite`. O comando de inicialização também roda a verificação de integridade. Em uso, o SQLite pode gerar arquivos auxiliares WAL e SHM. Faça backups consistentes pela API de backup do SQLite ou após desligar o servidor e verificar o fechamento do banco.

## Filmes

Clique na capa para abrir a ficha. O botão de adição rápida abre o registro. Os 81 filmes da seleção inicial incluem sinopses, códigos e links para consultar a disponibilidade no Brasil. Cinco trazem também notas de referência salvas. [Exemplo local de Duna](http://127.0.0.1:3000/#filme/movie%3Adune2). O gráfico usa as notas compartilhadas com quem está vendo a página. O servidor só aceita notas de obras concluídas ou abandonadas.

Na edição SQLite o catálogo é local e a busca consulta título, nome alternativo, autoria e códigos de cada mídia. As grades carregam 48 itens por vez. O cadastro manual permite incluir outras obras na estante, sem preencher automaticamente as fontes de filmes desconhecidos. As capas são links externos. Imagens, fontes e atualizações podem depender de internet e da disponibilidade de cada serviço.

- Com `TMDB_TOKEN` o servidor consulta sinopse, média e opções de exibição no Brasil via [TMDB](https://developer.themoviedb.org/reference/movie-watch-providers) e JustWatch.
- Com `OMDB_KEY` consulta as notas disponíveis pelo [OMDb](https://www.omdbapi.com/).
- Sem credenciais o Pyte usa os dados iniciais com data de referência de 17/12/2026. As notas e ofertas podem mudar. O cache das consultas externas é de até seis horas. O JustWatch fornece dados de disponibilidade. Verifique as condições de uso e os créditos dos provedores antes da divulgação.

This product uses the TMDB API but is not endorsed or certified by TMDB.

## Hospedagem com dados persistentes

O GitHub distribui o código. Para manter cadastros online, use um serviço que execute Node.js continuamente e ofereça disco persistente. O GitHub Pages serve apenas arquivos estáticos.

1. Use uma única instância com Node.js 24 atualizado, pelo menos 512 MB de RAM e volume local gravável pelo usuário do processo. Reserve memória adicional para tráfego e crescimento.
2. Configure as variáveis de [.env.example](.env.example) no painel da hospedagem. Use `NODE_ENV=production`, `PUBLIC_ORIGIN` igual à origem HTTPS exata sem barra final, `HOST=0.0.0.0` na rede interna e `DATA_DIR` apontando para o volume. O serviço lê o ambiente do processo. Para carregar um arquivo privado explicitamente, use `node --env-file=.env server.mjs`.
3. Inicie com `npm start` ou use o [Dockerfile](Dockerfile). No contêiner, monte o volume em `/var/lib/pyte` e permita escrita ao usuário node.
4. Configure HTTPS no proxy, preserve o cabeçalho Host, restrinja a porta interna e limite requisições por IP na borda. Use `/health` com o Host da aplicação. Configure backups cifrados e valide uma restauração.
5. Confira cadastro, nova sessão, persistência após reinício e visibilidade entre duas contas antes de convidar pessoas. Consulte [Segurança](SECURITY.md).

Este repositório não provisiona domínio, hospedagem, volume ou chaves de terceiros.

## Origem das fichas

- Filmes com sinopses em português escritas para o Pyte e metadados de TMDB via [Meilisearch](https://github.com/meilisearch/datasets/tree/main/datasets/movies) com [licença MIT](db/MEILI-LICENSE.txt).
- Séries com nomes, códigos, canais e imagens de [TVmaze](https://www.tvmaze.com/api). A seleção derivada de TVmaze com gêneros traduzidos e metadados complementares está sob [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Livros e HQs com ISBNs da [amostra Skoob](https://github.com/vitorStein/livros-Skoob), edições de editoras brasileiras e Open Library. O ano de referência pode ser o da edição cadastrada ou da primeira publicação.
- Animes de MyAnimeList via [base de 2023](https://github.com/Adminmaks/Project-AnimeDATASET), mangás, novels e manhwas de [Kitsu](https://kitsu.app) e [MangaDex](https://mangadex.org/). Temporadas e adaptações em mídias diferentes podem ter registros próprios.
- Videogames referenciados pelo código Steam e jogos de mesa por BoardGameGeek, com referências de [Game Night Menu](https://github.com/MrrLexy/boardgame-assets).
- As capas vêm de serviços externos. Obras sem imagem disponível usam a capa tipográfica do Pyte. Totais desconhecidos são registrados como zero. Os dados da edição estática são uma seleção revisada, sem sincronização automática com todos os provedores.

O relatório opcional em `scripts/catalog-report.mjs` ajuda a revisar novas fichas sem publicar automaticamente. Os dados ativos ficam em `db`. Mantenha os IDs estáveis para preservar o vínculo com registros de leitura e exibição.
