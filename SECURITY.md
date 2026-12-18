# Segurança e privacidade

## Edição para navegador na Vercel

O cadastro desta edição é local. Antes de salvar os dados da conta no IndexedDB, o Pyte cifra os registros com AES-GCM. A derivação usa PBKDF2 com SHA-256, sal aleatório e 600 mil iterações. A chave fica na memória da aba. Use uma senha exclusiva e encerre a sessão em computadores compartilhados. Quem tiver acesso ao dispositivo pode apagar os dados locais. Códigos maliciosos no próprio domínio ou no navegador podem ler dados de uma sessão aberta. Não existe recuperação remota de senha ou backup automático desta edição.

## Controles implementados no servidor

- A API exige sessão para alterações de dados pessoais. Cadastro, entrada e saída também verificam a origem, o tipo JSON e o cabeçalho da aplicação. Sessões aleatórias expiram em 12 horas. O banco guarda o resumo do token. O cookie usa HttpOnly, SameSite=Lax e, sob HTTPS, Secure e o prefixo __Host-. Alterar credenciais revoga as sessões anteriores.
- Senhas usam scrypt com sal aleatório, N de 131072, r de 8 e p de 1. Há limites de requisições e de derivações simultâneas. O corpo JSON é limitado a 128 KiB e o estado da conta a 5 MB.
- O servidor verifica os campos, restringe as rotas públicas, usa parâmetros SQL para entradas e envia uma política de conteúdo. O diretório de dados fica fora dos arquivos servidos. As consultas de filmes usam identificadores do catálogo e chaves do servidor.
- Perfis começam privados. Convites por nome de usuário começam habilitados e podem ser desativados. Receber indicações e mostrar notas do histórico dependem de escolha. Uma resenha compartilhada inclui a nota. A agregação de notas na ficha usa dados visíveis à pessoa que fez a consulta.
- O .gitignore e a lista de arquivos permitidos na imagem Docker ajudam a manter dados privados fora da distribuição. Antes de cada publicação, revise os arquivos já rastreados e o conteúdo do commit. Se uma chave for divulgada, revogue-a e rotacione-a.

## Escopo e pontos pendentes

A revisão cobre o código da aplicação e os cenários documentados em [testes](test/pyte.test.mjs). Ela não certifica um ambiente de produção. O ZIP não inclui configurações reais de DNS, firewall, proxy, permissões de volume ou backup. Valide esses controles no provedor e mantenha o Node.js e a imagem base atualizados. O servidor precisa de HTTPS na borda em produção.

O SQLite contém e-mails, registros e mensagens legíveis para quem tem acesso ao arquivo. Restrinja permissões, cifre disco e backups, defina retenção e teste a restauração. Não registre cookies, senhas, corpos de requisições ou URLs com chaves. Nunca envie arquivos de dados, capturas com senhas ou arquivos .env a uma issue pública.

A aplicação foi projetada para uma instância pequena. Os limites em memória reiniciam com o processo e conexões via proxy podem compartilhar o mesmo limite. A consulta de comunidade pode crescer com a base. Teste carga e configure limites adicionais na borda. Antes de abrir inscrições amplamente, avalie verificação de e-mail, recuperação de senha, moderação, exclusão integral de conta e autenticação multifator. Essas funções não estão implementadas. Apagar atividades preserva a conta.

Os serviços externos de imagens, fontes e episódios podem receber IP e dados técnicos do navegador. As credenciais de filmes são opcionais. Confira as políticas dos provedores e os requisitos de privacidade do projeto.

Em caso de incidente use um canal privado com a responsável pelo projeto. Relate o comportamento, a versão e o impacto sem incluir dados de terceiros.

## Referências técnicas

- [OWASP sobre armazenamento de senhas](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [OWASP sobre sessões](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)


## Busca na Vercel

A página consulta `/api/search` por GET sem anexar credenciais ou o perfil. O termo pode aparecer em registros técnicos da hospedagem. Consultas por livros, autoria, ISBN, obras sem correspondência ou buscas adicionais podem enviar o termo à Open Library. As páginas carregam capas diretamente de seus provedores. A estante da versão Vercel permanece no navegador.

As fontes são fixas. A função limita o tamanho das consultas, valida filtros, retorna até 24 fichas por página e guarda temporariamente respostas da Open Library em memória. O intervalo entre chamadas é por instância e não garante um limite global. Monitore tráfego e cotas antes de ampliar o uso.
