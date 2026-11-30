# CorretorNota1000 - Sistema de Apoio à Correção Transparente

**Dupla:** João A. e Bianca

**Tema:** Problemas na correção de redações.

Os sistemas digitais de correção podem apresentar dificuldades para interpretar argumentos, repertórios, organização textual e particularidades da escrita dos estudantes. Há necessidade de maior transparência nos critérios de avaliação, possibilidade de revisão e participação efetiva do professor na análise das produções.

**Link dos slides:** https://canva.link/up1v9q2jvse7y2t  
**Link do documento do projeto:** https://docs.google.com/document/d/1g5bD9cQtRPpquHvug_lLa0pcdJJckEZ8Ccmr4Rn90k0/edit?usp=sharing  
**Link do GitHub:** https://github.com/bianca-siqueira/Desenvolvimento_Web/tree/main

---

# Descrição do sistema

**Problema:** os sistemas automatizados de correção de redação muitas vezes carecem de transparência e falham ao interpretar repertórios socioculturais, estruturas argumentativas e particularidades da escrita dos estudantes da educação básica.

**Usuários-alvo:** professores da educação básica, que precisam agilizar as correções sem perder o controle pedagógico, e estudantes, que precisam de devolutivas claras e fundamentadas.

**Papel da IA:** o sistema funciona como um assistente de copilotagem. A IA faz uma pré-avaliação da redação, identificando tese, argumentos e repertório sociocultural, e sugere notas para cada critério. O professor visualiza os destaques, ajusta as notas, revisa as justificativas e escreve comentários antes de liberar o feedback final ao estudante.

---

# Sprint 1

Nesta primeira sprint, foi desenvolvido o frontend da aplicação, com foco na organização visual, apresentação das redações e formulário de revisão pelo professor.

## Tecnologias

- Next.js (frontend)
- React (`useState` para gerenciamento de estado)
- Tailwind CSS

---

# Sprint 2

Nesta segunda sprint, foi desenvolvido o backend da aplicação, utilizando FastAPI e integração com a inteligência artificial Google Gemini.

A IA recebe a redação, realiza a análise e sugere uma nota de 0 a 200 para cada uma das cinco competências do ENEM, além de elaborar uma justificativa e identificar trechos correspondentes à tese, aos argumentos e ao repertório sociocultural. O professor continua responsável pela avaliação final.

---

# Sprint 3 - Persistência, autenticação e envio de redações

Nesta etapa, os dados fictícios de usuários e redações foram removidos. As informações passam a ser consultadas e persistidas na API por meio de SQLModel, com PostgreSQL em produção.

## Tecnologias

- **Frontend:** Next.js, React e Tailwind CSS.
- **Backend:** Python, FastAPI e Pydantic.
- **Banco de dados:** PostgreSQL, acessado pelo SQLModel.
- **Migrações:** Alembic.
- **Autenticação:** JWT e senhas protegidas com Argon2.
- **IA:** Google Gemini.

## Funcionalidades implementadas

- Cadastro e login de alunos e professores.
- Consulta dos dados do usuário autenticado pela API.
- Cadastro de professor protegido por código de convite configurado no servidor.
- Envio de múltiplas redações pelo mesmo aluno.
- Consulta das redações do aluno autenticado.
- Listagem das redações recebidas na área do professor.
- Análise com IA vinculada à redação e persistida no banco.
- Salvamento do rascunho ou da correção final do professor no banco.
- Liberação do feedback ao aluno somente quando o professor marca a redação como revisada.

## Estrutura do projeto

```text
.
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── deps.py
│   │   │   └── routes/
│   │   │       ├── auth.py
│   │   │       └── redacoes.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── security.py
│   │   ├── db/
│   │   │   └── session.py
│   │   ├── models/
│   │   │   ├── usuario.py
│   │   │   └── redacao.py
│   │   ├── schemas/
│   │   │   ├── auth.py
│   │   │   └── redacao.py
│   │   ├── services/
│   │   │   └── ia_service.py
│   │   └── main.py
│   ├── alembic/
│   │   ├── versions/
│   │   └── env.py
│   ├── .env.example
│   ├── alembic.ini
│   ├── main.py
│   └── requirements.txt
│
└── front/
    ├── src/
    │   ├── app/
    │   │   ├── aluno/page.js
    │   │   ├── professor/page.js
    │   │   ├── page.js
    │   │   ├── layout.js
    │   │   └── estilo.css
    │   ├── components/
    │   ├── constants/
    │   │   └── criterios.js
    │   ├── services/
    │   │   └── api.js
    │   └── utils/
    │       └── notas.js
    ├── .env.example
    └── package.json
```

## 1. Banco de dados hospedado - Neon PostgreSQL

O projeto está preparado para PostgreSQL. Recomendo utilizar o **Neon** como banco hospedado e manter a API no Render e o frontend no Vercel. Assim, os dados ficam fora do disco temporário do serviço de hospedagem.

### 1.1 Criar o banco no Neon

1. Acesse [https://neon.com](https://neon.com/) e crie uma conta.
2. No painel, crie um projeto PostgreSQL. Dê um nome como `corretoredu` e escolha uma região próxima da hospedagem da API.
3. Após a criação, abra o projeto e clique em **Connect**.
4. Selecione a branch, o banco e o usuário disponibilizados pelo projeto.
5. Copie a connection string PostgreSQL. Ela terá um formato semelhante a este:

```text
postgresql://usuario:SENHA@host-do-neon/nome-do-banco?sslmode=require
```

Use a URL real fornecida pelo Neon. Para este projeto, copie a conexão direta (sem o sufixo `-pooler` no host), porque o mesmo `DATABASE_URL` também será utilizado pelo Alembic para aplicar as migrações. A documentação do Neon recomenda a conexão direta para migrações e a conexão pooled quando a aplicação passa a abrir muitas conexões simultâneas. Não publique essa URL no GitHub, pois ela contém a senha do banco. O driver `psycopg` já está incluído em `requirements.txt`.

### 1.2 Configurar o banco localmente

Entre na pasta do backend:

```bash
cd backend
```

Crie seu arquivo de ambiente a partir do exemplo:

```bash
cp .env.example .env
```

Abra `backend/.env` e ajuste as variáveis:

```env
APP_ENV=development
DATABASE_URL=postgresql://USUARIO:SENHA@HOST/NOME_DO_BANCO?sslmode=require
JWT_SECRETO=uma_chave_aleatoria_longa_com_pelo_menos_32_caracteres
JWT_HORAS_EXPIRACAO=8
CODIGO_CONVITE_PROFESSOR=um_codigo_privado_para_cadastro_de_professores
GEMINI_API_KEY=sua_chave_gemini
GEMINI_MODEL=gemini-3.5-flash-lite
FRONTEND_URL=http://localhost:3000
```

Gere uma chave JWT com este comando:

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

A variável `CODIGO_CONVITE_PROFESSOR` define o código exigido no cadastro de uma conta de professor. Alunos podem criar suas contas normalmente. Não compartilhe esse código publicamente.

### 1.3 Criar as tabelas

Ainda dentro da pasta `backend`, crie e ative o ambiente virtual:

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Execute a migração inicial:

```bash
alembic upgrade head
```

Esse comando cria as tabelas `usuarios` e `redacoes` no PostgreSQL configurado em `DATABASE_URL`. Não é necessário criar as tabelas manualmente pelo painel do Neon.

### 1.4 Executar a API localmente

```bash
uvicorn main:app --reload
```

A documentação da API fica em:

```text
http://127.0.0.1:8000/docs
```

Para desenvolvimento sem criar um projeto no Neon, o `.env.example` usa SQLite local como padrão. Quando `DATABASE_URL` recebe a URL do Neon, o backend passa a utilizar PostgreSQL. Em produção, a configuração exige PostgreSQL e uma chave JWT válida.

## 2. Hospedar a API no Render

1. Envie o projeto para o GitHub.
2. No Render, crie um **New Web Service** e conecte o repositório.
3. Configure **Root Directory** como `backend`.
4. Configure o **Build Command**:

```bash
pip install -r requirements.txt
```

5. Configure o **Start Command**:

```bash
alembic upgrade head && uvicorn main:app --host 0.0.0.0 --port $PORT
```

6. Na área **Environment** do serviço, adicione as variáveis abaixo com os valores reais:

```env
APP_ENV=production
DATABASE_URL=URL_DO_NEON
JWT_SECRETO=CHAVE_GERADA_COM_PELO_MENOS_32_CARACTERES
JWT_HORAS_EXPIRACAO=8
CODIGO_CONVITE_PROFESSOR=CODIGO_PRIVADO
GEMINI_API_KEY=CHAVE_DO_GEMINI
GEMINI_MODEL=gemini-3.5-flash-lite
FRONTEND_URL=https://SEU_FRONTEND.vercel.app
```

`DATABASE_URL` deve ser a connection string copiada do Neon. `FRONTEND_URL` deve conter o domínio exato do frontend publicado. Se houver mais de uma origem legítima, separe-as por vírgula.

O comando de inicialização executa as migrações antes de iniciar o servidor. A migração do Alembic é versionada e pode ser executada novamente sem recriar tabelas já migradas.

## 3. Configurar o frontend no Vercel

1. Crie um projeto no Vercel conectado ao repositório.
2. Configure **Root Directory** como `front`.
3. Adicione a variável de ambiente:

```env
NEXT_PUBLIC_API_URL=https://URL_DA_SUA_API.onrender.com
```

4. Faça o deploy do frontend.
5. Copie o domínio publicado no Vercel e atualize `FRONTEND_URL` nas variáveis do serviço da API no Render. Depois, faça um novo deploy da API.

Para executar o frontend localmente, crie `front/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Depois execute:

```bash
cd front
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## 4. Endpoints principais

| Método | Rota | Acesso | Função |
|---|---|---|---|
| POST | `/api/auth/register` | Público | Cadastrar aluno ou professor com código de convite |
| POST | `/api/auth/login` | Público | Autenticar uma conta existente |
| GET | `/api/auth/me` | Autenticado | Consultar os dados da conta logada |
| POST | `/api/redacoes` | Aluno | Enviar uma nova redação |
| GET | `/api/redacoes/minhas` | Aluno | Listar todas as redações do aluno logado |
| GET | `/api/redacoes` | Professor | Listar redações enviadas pelos alunos |
| POST | `/api/redacoes/{id}/analisar` | Professor | Analisar a redação com IA e salvar o resultado |
| PATCH | `/api/redacoes/{id}/correcao` | Professor | Salvar rascunho ou liberar a correção final |
| GET | `/health` | Público | Verificar se a API está ativa |

## 5. Banco de dados

### Tabela `usuarios`

Armazena nome, e-mail, hash da senha, perfil (`aluno` ou `professor`), turma e data de criação. A senha original nunca é armazenada.

### Tabela `redacoes`

Cada redação pertence a um aluno por meio de `aluno_id`. O registro armazena tema, texto, status, análise da IA, destaques, correção do professor e data de envio. Um aluno pode possuir diversos registros na tabela.

Os dados da IA e da correção são armazenados em colunas JSON para preservar a estrutura de notas, justificativa, destaques e comentário.

## 6. Alterações futuras no banco

Quando os modelos SQLModel forem alterados, crie uma nova migração dentro de `backend/`:

```bash
alembic revision --autogenerate -m "descricao_da_alteracao"
alembic upgrade head
```

Revise o arquivo de migração gerado antes de aplicar em produção. Não apague manualmente a tabela `alembic_version`, pois ela registra quais migrações já foram executadas.

## 7. Observações de segurança e produção

- Nunca envie `backend/.env`, `front/.env.local`, senhas, chaves Gemini, `JWT_SECRETO` ou `DATABASE_URL` para o GitHub.
- O navegador armazena somente o token de autenticação; os usuários e as redações são consultados na API e ficam no PostgreSQL.
- As senhas são protegidas com Argon2 antes de serem armazenadas.
- As rotas verificam o perfil: aluno acessa suas redações; professor lista e corrige as redações recebidas.
- O cadastro de professor exige o código privado `CODIGO_CONVITE_PROFESSOR`.
- A primeira execução do projeto não cria usuários nem redações fictícias. Faça o cadastro na tela inicial e envie as redações pelo perfil de aluno.
- O plano gratuito do Neon tem limites de uso e armazenamento. Consulte os limites vigentes no painel e mantenha cópias de segurança dos dados importantes.
