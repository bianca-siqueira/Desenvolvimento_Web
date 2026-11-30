# CorretorNota1000 — Sistema de Apoio à Correção Transparente

**Dupla:** João A. e Bianca  
**Tema:** Problemas na correção de redações  
**Repositório:** https://github.com/bianca-siqueira/Desenvolvimento_Web/tree/main  
**Slides da apresentação:** https://canva.link/up1v9q2jvse7y2t

---

## Apresentação do projeto

Os sistemas digitais de correção podem apresentar dificuldades para interpretar argumentos, repertórios, organização textual e particularidades da escrita dos estudantes. Há necessidade de maior transparência nos critérios de avaliação, possibilidade de revisão e participação efetiva do professor na análise das produções.

O **CorretorNota1000** é um sistema de apoio à correção de redações, desenvolvido para professores e estudantes da educação básica. A plataforma utiliza inteligência artificial para realizar uma pré-avaliação, mas mantém o professor como responsável pela decisão final.

A IA analisa o texto, sugere pontuações para as cinco competências do ENEM, apresenta justificativas e identifica trechos relacionados à tese, aos argumentos e ao repertório sociocultural. O professor pode revisar as sugestões, alterar as notas, acrescentar comentários e liberar o resultado ao estudante. O aluno, por sua vez, pode enviar redações e consultar as devolutivas que já foram liberadas.

A proposta foi desenvolvida de forma incremental ao longo de quatro sprints. As seções seguintes registram a evolução do sistema e as decisões tomadas em cada etapa.

## Links e acesso à aplicação

- **Aplicação publicada:** https://desenvolvimento-web-frontend-cn1000.onrender.com/
- **Área do professor:** https://desenvolvimento-web-frontend-cn1000.onrender.com/professor
- **Área do aluno:** https://desenvolvimento-web-frontend-cn1000.onrender.com/aluno
- **API:** https://desenvolvimento-web-api.onrender.com/
- **Documentação da API (Swagger):** https://desenvolvimento-web-api.onrender.com/docs

### Contas para demonstração

As contas abaixo permitem testar os dois perfis da aplicação publicada:

| Perfil | E-mail | Senha |
|---|---|---|
| Professor | `htramartins@professores.escola.com` | `heitoro19` |
| Aluno | `gustvoliveira@alunos.escola.com` | `gustive18` |

Utilize essas credenciais somente para avaliação da aplicação. As contas de demonstração devem conter apenas dados fictícios e podem ser redefinidas após a apresentação. O código de convite para cadastro de novos professores não é divulgado neste documento.

---

# Sprint 1 — Definição do sistema e desenvolvimento do frontend

**Foco:** definição da dupla e da proposta do sistema, com uma interface funcional no navegador e dados mockados.

## Descrição do problema, usuários e solução

Os sistemas automatizados de correção de redação muitas vezes carecem de transparência, falhando ao interpretar repertórios socioculturais, estruturas argumentativas e especificidades do estilo de escrita dos estudantes de educação básica.

Os usuários-alvo são professores da educação básica, que buscam apoio para agilizar correções sem perder o controle pedagógico, e estudantes, que precisam de devolutivas claras e fundamentadas.

O sistema atua como um assistente de copilotagem de correção. A Inteligência Artificial realiza uma pré-avaliação detalhada da redação, identificando tese, argumentos e uso de repertório sociocultural, sugerindo pontuações com base nos critérios estabelecidos. O professor visualiza esses destaques, podendo ajustar notas, revisar justificativas e inserir comentários manuais antes de liberar o feedback final e transparente ao estudante.

## Componentes e suas responsabilidades

A primeira versão da interface foi organizada em componentes reutilizáveis, cada um com uma responsabilidade definida.

### 1. Componentes do layout geral

**Header.js**

Responsável por exibir a barra superior do sistema, contendo o nome e a identificação visual da plataforma, além das informações do professor. Também apresenta a quantidade total de redações recebidas e o número de redações pendentes de revisão.

**StatusBadge.js**

Exibe etiquetas visuais reutilizáveis para identificar a situação de cada redação, como **Pendente** (amarelo), **Em Análise** (azul) e **Revisado** (verde), facilitando a identificação do andamento das correções.

### 2. Painel esquerdo — Listagem de redações

**RedacaoList.js**

Organiza e exibe a lista de redações recebidas, apresentando o nome do estudante, sua turma, o tema da redação e o status da correção. Permite que o professor selecione uma redação para visualização. Quando disponível, também apresenta a nota em análise ou a nota final.

### 3. Painel superior direito — Visualização da redação

**LeitorRedacao.js**

Exibe as informações da redação selecionada, incluindo o tema proposto, o nome do estudante, sua turma e o status da correção. Também integra o componente de destaques, responsável por apresentar o texto com os trechos identificados pela IA destacados visualmente.

**DestaqueIA.js**

Exibe o texto completo da redação com destaques visuais nos trechos classificados como tese, argumentos e repertórios socioculturais. Utiliza cores diferentes para cada categoria e apresenta uma legenda para facilitar a identificação. Nesta primeira sprint, os destaques eram representados por dados fictícios (mockados).

### 4. Painel inferior direito — Formulário com feedback visual

**FormularioCorrecao.js**

Disponibiliza o formulário de correção para que o professor revise a avaliação sugerida pela IA. Apresenta os cinco critérios de avaliação do ENEM, permitindo modificar as notas e editar as justificativas. Também disponibiliza um campo para adicionar comentários ao estudante.

O componente calcula automaticamente a nota total, valida as pontuações informadas e oferece opções para restaurar as sugestões da IA, salvar um rascunho ou liberar o feedback ao aluno. Também apresenta mensagens visuais de sucesso, erro ou informação conforme as ações realizadas.

**CriterioInput.js**

Representa campos reutilizáveis para cada critério de avaliação, exibindo o nome, a descrição e a pontuação sugerida pela IA. Permite que o professor informe ou modifique a nota, apresentando indicações visuais quando o valor é diferente da sugestão original ou quando está fora do intervalo permitido.

## Proposta visual da primeira sprint

O esboço de tela apresentado no documento inicial organizava a interface em três regiões principais:

- **Cabeçalho:** faixa superior ocupando a largura da aplicação, com a identificação do sistema e informações gerais.
- **Painel lateral esquerdo:** área vertical para a listagem de redações, exibindo cards ou tabelas com os dados dos estudantes.
- **Painel principal direito:** dividido em uma área superior para leitura da redação e uma área inferior para o formulário de correção e feedback visual.

A intenção dessa organização era permitir que o professor selecionasse uma redação sem perder a visualização do texto e dos campos de avaliação. O documento original continha um desenho esquemático dessa disposição; a descrição acima registra a ideia sem reproduzir a imagem.

## Tecnologias utilizadas

- **Next.js:** utilizado como framework do frontend.
- **React:** gerenciamento de estado da interface por meio do hook `useState`.
- **Tailwind CSS:** estilização e organização visual dos componentes.

## Funcionalidades apresentadas na primeira sprint

- Listagem de redações com status e nota.
- Seleção de uma redação para leitura.
- Visualização do texto com destaques de tese, argumentos e repertório.
- Formulário de correção com os cinco critérios do ENEM.
- Validação das notas e cálculo automático da pontuação total.
- Edição de justificativas e comentários.
- Salvamento de rascunho e liberação do feedback.
- Mensagens visuais para indicar sucesso, erro ou informação.
- Contador de redações pendentes no cabeçalho.

Nesta etapa, os dados de redações, notas e destaques eram fictícios. A finalidade era validar a organização da interface e o fluxo de revisão do professor antes da integração com o backend.

## Roteiro de demonstração da sprint

A apresentação da primeira sprint previa apresentar a dupla e explicar a proposta do sistema, destacando o problema dos critérios de correção e o papel da IA como ferramenta assistiva. Na demonstração, a navegação passava pela listagem de redações mockadas, abertura de uma redação, interação com os campos de ajuste de nota e exibição do feedback visual.

Como próximo passo, foi definida a implementação de uma API em FastAPI com um endpoint real para realizar a análise das redações por IA.

---

# Sprint 2 — API hospedada e funcionalidade de inteligência artificial

**Foco:** disponibilização de uma API funcional em produção, incluindo a análise de redações por inteligência artificial.

## 1. Visão geral e papel da IA

A IA atua como copiloto, não como decisora. Ela lê a redação, sugere uma nota de 0 a 200 para cada uma das cinco competências do ENEM, escreve uma justificativa e marca no texto a tese, os argumentos e o repertório.

O professor revisa o resultado, ajusta as notas quando necessário e só então libera o feedback ao aluno. Dessa forma, a ferramenta auxilia o processo de correção sem substituir a avaliação pedagógica do professor.

## 2. Arquitetura

O projeto foi dividido em frontend e backend. O frontend utiliza Next.js/React e Tailwind CSS. O backend utiliza Python e FastAPI. A comunicação entre as aplicações é feita por HTTP, com dados no formato JSON.

O backend recebe a redação, valida a entrada, solicita a análise ao Google Gemini e valida a estrutura da resposta antes de devolvê-la.

**Fluxo de análise:**

`Professor → Frontend → POST /redacoes/corrigir → Schema Pydantic → Serviço de IA → Google Gemini → Validação da resposta → JSON para o frontend`

O schema Pydantic define o formato esperado dos dados de entrada e de saída. O serviço de IA concentra a montagem do prompt e a comunicação com o Gemini. Essa separação permite modificar a integração com o provedor de IA sem misturar essa lógica com as rotas da API.

Na etapa inicial da Sprint 2, a interface ainda utilizava os dados mockados da Sprint 1. A integração efetiva entre o frontend e a API foi realizada posteriormente, na Sprint 3.

## 3. Estrutura do projeto nesta etapa

A estrutura abaixo representa a organização do backend e do frontend durante o desenvolvimento da API. Os nomes e a organização foram evoluídos nas etapas seguintes.

```text
.
├── backend/
│   ├── main.py              # Cria o app FastAPI, configura CORS e registra rotas
│   ├── config.py            # Configurações e variáveis de ambiente
│   ├── routers/
│   │   └── redacoes.py      # Endpoint POST /redacoes/corrigir
│   ├── schemas/
│   │   └── redacao.py       # Modelos Pydantic de entrada e saída
│   ├── services/
│   │   └── ia_service.py    # Prompt e chamada ao Gemini
│   ├── requirements.txt
│   └── .env                 # Variáveis locais; não deve ser enviado ao Git
│
├── front/                   # Inicialmente chamada frontend
│   └── src/
│       ├── app/
│       │   ├── layout.js
│       │   ├── page.js
│       │   └── estilo.css
│       ├── components/
│       ├── mock/
│       │   └── redacoesMock.js
│       └── utils/
│           └── notas.js
│
└── README.md
```

O backend foi organizado em módulos com responsabilidades específicas:

- `main.py` cria a aplicação, configura o CORS e registra as rotas.
- `routers/` recebe as requisições e devolve respostas ou erros.
- `schemas/` define e valida o formato dos dados.
- `services/` contém a lógica de integração com a IA, incluindo o prompt e a chamada ao Gemini.
- `config.py` concentra as configurações da aplicação.

## 4. Backend em detalhes

### 4.1 Pré-requisitos

Para executar o backend localmente em Ubuntu/Linux, são necessários:

- Python 3.10 ou superior.
- Git.
- Uma chave de acesso à API do Google Gemini.

### 4.2 Instalação e execução local

Na raiz do repositório, entre na pasta do backend:

```bash
cd backend
```

Crie o ambiente virtual, caso ainda não exista:

```bash
python3 -m venv venv
```

Ative o ambiente virtual:

```bash
source venv/bin/activate
```

Instale as dependências:

```bash
pip install -r requirements.txt
```

Crie o arquivo `backend/.env` com as variáveis necessárias:

```env
GEMINI_API_KEY=sua_chave_aqui
GEMINI_MODEL=identificador_do_modelo_gemini
```

A variável `GEMINI_API_KEY` contém a chave de acesso à API do Google Gemini. A variável `GEMINI_MODEL` define o modelo utilizado para realizar a correção das redações.

O arquivo `.env` deve permanecer local e não deve ser enviado ao GitHub, pois contém credenciais privadas.

Inicie o servidor:

```bash
uvicorn main:app --reload
```

A documentação automática da API fica disponível em:

```text
http://localhost:8000/docs
```

Para permitir o acesso por outros dispositivos da mesma rede local, o servidor pode ser iniciado com `--host 0.0.0.0`. Nesse caso, a documentação pode ser acessada por `http://IP_DA_MAQUINA:8000/docs`, substituindo o endereço pelo IP local do computador que está executando o backend.

Para uma demonstração pela internet, deve ser utilizada a versão hospedada, evitando expor diretamente o servidor de desenvolvimento.

### 4.3 Hospedagem da API no Render

O backend foi publicado no Render para permitir o acesso público à API sem a necessidade de executar o servidor localmente.

Configuração utilizada na etapa de hospedagem:

| Configuração | Valor |
|---|---|
| Root Directory | `backend` |
| Build Command | `pip install -r requirements.txt` |
| Start Command da configuração inicial | `uvicorn main:app --reload` |

As variáveis da integração com o Gemini devem ser configuradas na seção **Environment Variables** do serviço no Render:

| Variável | Finalidade |
|---|---|
| `GEMINI_API_KEY` | Chave da API do Google Gemini |
| `GEMINI_MODEL` | Identificador do modelo Gemini utilizado |

As variáveis devem ser configuradas diretamente no painel do Render. Não é necessário enviar um arquivo `.env` para a hospedagem.

**Endereços da API:**

- API: https://desenvolvimento-web-api.onrender.com/
- Swagger: https://desenvolvimento-web-api.onrender.com/docs
- Endpoint de correção: `POST https://desenvolvimento-web-api.onrender.com/redacoes/corrigir`

> A configuração de inicialização foi evoluída na Sprint 4 para executar as migrações do banco antes de iniciar a API. A configuração atual está documentada na seção da Sprint 4.

## 5. Endpoint de correção

**Método:** `POST`  
**Rota:** `/redacoes/corrigir`

O endpoint recebe uma redação em formato JSON e retorna uma avaliação sugerida pela IA.

A entrada é validada utilizando Pydantic. O texto deve possuir no mínimo 50 e no máximo 15.000 caracteres. A resposta contém as notas sugeridas para as cinco competências do ENEM, uma justificativa e os destaques identificados no texto.

Cada competência recebe uma pontuação entre 0 e 200, seguindo os intervalos de 40 pontos utilizados na avaliação do ENEM. A resposta da IA também é validada antes de ser enviada ao frontend, garantindo que as notas, a justificativa e os destaques estejam no formato esperado.

### 5.1 Endpoints disponíveis nesta etapa

| Método | Rota | Função | Respostas esperadas |
|---|---|---|---|
| `GET` | `/` | Health check simples | `200` |
| `POST` | `/redacoes/corrigir` | Recebe uma redação e devolve a correção sugerida pela IA | `200`, `422`, `502`, `503` |
| `GET` | `/docs` | Documentação Swagger gerada automaticamente | `200` |

### 5.2 Códigos de erro

| Código | Quando acontece |
|---|---|
| `422` | O corpo da requisição não respeita o schema, por exemplo, texto com menos de 50 ou mais de 15.000 caracteres. |
| `503` | A chave da API Gemini não está configurada no servidor. |
| `502` | Ocorre uma falha na comunicação com o Gemini, como timeout, modelo inválido ou resposta inadequada. O problema está no serviço externo, não necessariamente na API do projeto. |

---

# Sprint 3 — Integração entre frontend e backend, hospedagem e autenticação

**Foco:** disponibilização do site integrado à API hospedada, com login, autenticação e utilização do fluxo de análise por IA.

## 1. Visão geral

Nesta sprint, foi realizada a integração entre o frontend e o backend, permitindo que o sistema fosse acessado por uma URL pública e consumisse a API hospedada no Render.

Também foi implementado o sistema de autenticação utilizando login e JWT (JSON Web Token), com separação dos acessos entre professores e alunos.

O professor pode solicitar novas análises utilizando o Google Gemini, revisar as notas sugeridas pela IA, alterar a avaliação, adicionar comentários e liberar o feedback para o estudante. O aluno possui uma área própria para acompanhar suas redações e consultar as correções disponibilizadas pelo professor.

## 2. Hospedagem

O projeto está hospedado na plataforma Render, com frontend e backend publicados separadamente.

### 2.1 Frontend

O frontend pode ser acessado pelos seguintes endereços:

- Página inicial e login: https://desenvolvimento-web-frontend-cn1000.onrender.com/
- Área do professor: https://desenvolvimento-web-frontend-cn1000.onrender.com/professor
- Área do aluno: https://desenvolvimento-web-frontend-cn1000.onrender.com/aluno

A página inicial permite realizar o login, direcionando o usuário para a interface correspondente ao seu perfil. Na área do professor, é possível visualizar as redações, solicitar análises com IA, revisar as notas e liberar o feedback. Na área do aluno, é possível enviar redações e consultar as correções disponibilizadas pelo professor.

### 2.2 Backend

O backend continua hospedado no Render, sendo responsável pelo processamento das requisições, autenticação dos usuários e integração com o Google Gemini.

- API: https://desenvolvimento-web-api.onrender.com/
- Documentação Swagger: https://desenvolvimento-web-api.onrender.com/docs

A documentação Swagger permite visualizar e testar os endpoints disponibilizados pelo backend.

## 3. Integração entre frontend e backend

O frontend, desenvolvido com Next.js e React, realiza requisições HTTP para o backend utilizando dados no formato JSON.

A comunicação entre as aplicações é centralizada no serviço de API do frontend (`src/services/api.js` na estrutura da integração), responsável por realizar as requisições e incluir o token de autenticação quando necessário.

A URL do backend é definida por meio da variável de ambiente `NEXT_PUBLIC_API_URL`, permitindo alterar o endereço da API sem modificar diretamente o código-fonte.

Exemplo de configuração:

```env
NEXT_PUBLIC_API_URL=https://desenvolvimento-web-api.onrender.com
```

### 3.1 Correção de redações com IA

O professor pode solicitar uma nova análise por meio do botão **Gerar nova análise com IA**.

O frontend envia o tema e o texto da redação ao backend. O backend recebe os dados, realiza as validações necessárias e encaminha o conteúdo para o serviço de inteligência artificial Google Gemini.

A resposta contém:

- Notas sugeridas para as cinco competências do ENEM.
- Justificativa da avaliação.
- Destaques de trechos relacionados à tese.
- Destaques de argumentos.
- Destaques de repertório sociocultural.

Após receber a resposta, o frontend atualiza os campos da avaliação. O professor pode revisar as sugestões, alterar as notas e escrever comentários antes de liberar o feedback ao aluno.

## 4. Autenticação e JWT

Foi implementado um sistema de login utilizando autenticação por JSON Web Token (JWT).

Após validar as credenciais, o backend retorna um token JWT e as informações do usuário. O token é armazenado no navegador para ser utilizado nas próximas requisições protegidas.

### 4.1 Envio e validação do token

As requisições protegidas utilizam o cabeçalho HTTP `Authorization`, no seguinte formato:

```http
Authorization: Bearer <token>
```

A função responsável pelas chamadas à API adiciona automaticamente esse cabeçalho às requisições que necessitam de autenticação.

No backend, a lógica de segurança é responsável pela criação e validação dos tokens. O JWT é assinado com um segredo configurado por variável de ambiente e possui validade limitada. Tokens inválidos ou expirados devem ser rejeitados com resposta HTTP `401 (Unauthorized)`.

### 4.2 Separação dos perfis

Após o login, o sistema identifica o perfil do usuário e direciona o acesso para a área correspondente:

- **Professor:** acesso à listagem de redações, análise da IA, revisão das notas e liberação do feedback.
- **Aluno:** acesso à área de envio de redações e visualização das correções liberadas.

A separação de telas não é a única proteção: o backend também deve validar o token e o perfil do usuário nas operações protegidas.

## 5. Estados de carregamento e tratamento de erros

Foram implementados estados visuais para informar ao usuário o andamento das operações e apresentar mensagens quando ocorrem falhas.

Durante a solicitação de correção pela IA, a interface apresenta um indicador de carregamento, evitando novas solicitações enquanto a análise está sendo processada.

Também são tratadas situações como:

- Falha na comunicação com a API.
- Credenciais inválidas durante o login.
- Falha na solicitação de uma nova análise.
- Erros retornados durante o processamento da correção.

Quando ocorre uma falha na comunicação com a IA, o professor recebe uma mensagem de erro e pode tentar realizar uma nova solicitação.

## 6. Configuração por variáveis de ambiente

A URL da API e as origens permitidas pelo CORS são configuradas por variáveis de ambiente.

No frontend, `NEXT_PUBLIC_API_URL` define o endereço do backend utilizado nas requisições.

No backend, `FRONTEND_URL` define a origem autorizada pelo middleware CORS do FastAPI, permitindo a comunicação entre as aplicações hospedadas em domínios diferentes.

Exemplo:

```env
FRONTEND_URL=https://desenvolvimento-web-frontend-cn1000.onrender.com
```

As credenciais e chaves utilizadas pelo backend, incluindo a chave da API Gemini e o segredo utilizado na geração dos tokens JWT, são configuradas por variáveis de ambiente, evitando sua exposição diretamente no código-fonte.

## 7. Proposta visual da tela de login

A ideia era oferecer uma página inicial simples, com a identificação do CorretorNota1000, uma seleção do perfil de acesso (professor ou aluno), campos de e-mail institucional e senha e um botão para entrar na plataforma.

A tela também previa uma opção de recuperação de senha. A imagem original representa a proposta de organização visual e não é reproduzida neste README.

---

# Sprint 4 — Persistência em banco de dados e finalização do sistema

**Foco:** persistência real dos dados, sistema completo em produção e documentação de uso.

A quarta sprint teve como objetivo retirar a dependência de dados armazenados apenas no navegador ou em memória e manter usuários, redações e correções em um banco de dados relacional. Essa etapa também consolidou o fluxo de utilização dos dois perfis e a preparação do manual do usuário.

## 1. Persistência com SQLModel

O backend passou a utilizar SQLModel para mapear as entidades do sistema e realizar as operações no banco de dados.

As informações de login, redações, análises da IA e correções do professor passam a ser consultadas e persistidas pelo backend. Dessa forma, o funcionamento do sistema não depende de manter os dados no `localStorage` do navegador.

### 1.1 Entidades do banco

O sistema utiliza duas entidades principais:

**Usuario**

Armazena os dados da conta, incluindo:

- Nome.
- E-mail.
- Hash da senha.
- Perfil (`aluno` ou `professor`).
- Turma do aluno, quando aplicável.
- Data de criação.

A senha original não deve ser armazenada em texto puro. O backend armazena uma representação protegida da senha.

**Redacao**

Armazena os dados de cada redação, incluindo:

- Aluno responsável.
- Professor responsável pela última correção, quando aplicável.
- Turma.
- Tema.
- Texto.
- Status da correção.
- Destaques identificados pela IA.
- Avaliação sugerida pela IA.
- Correção final do professor.
- Data de envio.

### 1.2 Relacionamentos

Um aluno pode possuir várias redações. Cada redação está associada ao aluno responsável por seu envio por meio de uma chave estrangeira. A redação também pode armazenar a identificação do professor responsável pela correção.

As avaliações e os destaques são armazenados em campos JSON para preservar a estrutura de notas, justificativas, trechos destacados e comentários utilizada pelo frontend.

### 1.3 Persistência dos dados

O endereço do banco é definido pela variável `DATABASE_URL`.

- **Desenvolvimento local:** pode utilizar SQLite, com o arquivo `corretoredu.db`.
- **Produção:** utiliza PostgreSQL hospedado, evitando a perda de dados quando o serviço da API é reiniciado ou tem seu disco temporário recriado.

Exemplo de configuração local:

```env
DATABASE_URL=sqlite:///./corretoredu.db
```

Em produção, a variável deve receber a URL de conexão fornecida pelo serviço PostgreSQL utilizado pelo projeto. Essa URL contém credenciais e não deve ser publicada no repositório.

## 2. Migrações com Alembic

O projeto utiliza Alembic para controlar a evolução da estrutura do banco de dados.

As migrações permitem registrar alterações no esquema, como criação ou modificação de tabelas e colunas, de maneira versionada.

Para aplicar as migrações pendentes:

```bash
alembic upgrade head
```

Quando houver alterações nos modelos, pode ser criada uma nova migração com:

```bash
alembic revision --autogenerate -m "descricao_da_alteracao"
```

Depois de revisar o arquivo gerado, aplique a migração:

```bash
alembic upgrade head
```

As migrações devem ser aplicadas tanto no ambiente local quanto na hospedagem. No Render, o comando de inicialização da API deve executar as migrações antes de iniciar o servidor.

## 3. Funcionalidades consolidadas

Com a integração da persistência, o sistema passou a contemplar os seguintes fluxos:

- Cadastro e login de alunos e professores.
- Consulta dos dados do usuário autenticado.
- Cadastro de professor protegido por código de convite configurado no servidor.
- Envio de múltiplas redações pelo mesmo aluno.
- Consulta das redações do aluno autenticado.
- Listagem das redações recebidas na área do professor.
- Solicitação de análise com IA vinculada à redação.
- Persistência da análise gerada pela IA.
- Salvamento do rascunho ou da correção final do professor.
- Liberação do feedback ao aluno somente quando a redação é marcada como revisada.

A correção final só fica visível ao aluno quando o status da redação é **Revisado**. Dessa forma, a sugestão gerada pela IA não é apresentada como uma nota definitiva sem a revisão do professor.

## 4. Dados de demonstração

Os registros utilizados para demonstrar a aplicação são inseridos no banco quando ele está vazio, conforme a configuração de inicialização do projeto.

Os registros de demonstração permitem testar a listagem, a seleção de redações, a análise por IA e o fluxo de correção sem precisar cadastrar todos os dados manualmente.

Dados antigos que tenham sido armazenados somente no `localStorage` do navegador não são importados automaticamente para o banco de dados. A persistência passa a ocorrer pelo backend.

As contas apresentadas na seção **Contas para demonstração** deste README são destinadas à avaliação da versão publicada. Não utilize essas contas para armazenar informações reais ou sensíveis.

## 5. Endpoints da aplicação integrada

A API possui rotas para autenticação, consulta do usuário, envio e listagem de redações, análise por IA e revisão da correção.

| Método | Rota | Perfil/acesso | Finalidade |
|---|---|---|---|
| `POST` | `/api/auth/register` | Público | Cadastrar uma conta de aluno ou professor, conforme as regras de cadastro |
| `POST` | `/api/auth/login` | Público | Autenticar o usuário e retornar o token |
| `GET` | `/api/auth/me` | Autenticado | Consultar os dados do usuário autenticado |
| `POST` | `/api/redacoes` | Aluno | Enviar uma nova redação |
| `GET` | `/api/redacoes/minhas` | Aluno | Listar as redações do aluno autenticado |
| `GET` | `/api/redacoes` | Professor | Listar as redações recebidas |
| `POST` | `/api/redacoes/{id}/analisar` | Professor | Solicitar análise com IA e salvar o resultado |
| `PATCH` | `/api/redacoes/{id}/correcao` | Professor | Salvar rascunho ou liberar a correção final |
| `GET` | `/health` | Público | Verificar se a API está ativa |

A documentação interativa e a definição efetiva das rotas podem ser consultadas no Swagger da API publicada:

https://desenvolvimento-web-api.onrender.com/docs

## 6. Estrutura atual do projeto

A estrutura abaixo representa a organização adotada após a evolução para autenticação, persistência e migrações:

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
├── front/
│   ├── src/
│   │   ├── app/
│   │   │   ├── aluno/
│   │   │   │   └── page.js
│   │   │   ├── professor/
│   │   │   │   └── page.js
│   │   │   ├── page.js
│   │   │   ├── layout.js
│   │   │   └── estilo.css
│   │   ├── components/
│   │   ├── constants/
│   │   │   └── criterios.js
│   │   ├── services/
│   │   │   └── api.js
│   │   └── utils/
│   │       └── notas.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

### Responsabilidades das principais pastas

**Backend**

- `app/api/routes/`: concentra as rotas de autenticação e redações.
- `app/api/deps.py`: disponibiliza dependências utilizadas pelas rotas, incluindo verificações de autenticação.
- `app/core/`: concentra configurações e funções de segurança.
- `app/db/`: configura a conexão e as sessões com o banco.
- `app/models/`: define as entidades persistidas pelo SQLModel.
- `app/schemas/`: define os formatos de entrada e saída da API.
- `app/services/`: concentra a integração com a inteligência artificial.
- `alembic/`: mantém o histórico de migrações do banco.
- `main.py`: inicializa a aplicação FastAPI.

**Frontend**

- `src/app/`: contém as páginas e o layout da aplicação.
- `src/app/page.js`: página inicial e acesso ao sistema.
- `src/app/professor/`: interface destinada ao professor.
- `src/app/aluno/`: interface destinada ao aluno.
- `src/components/`: componentes reutilizáveis da interface.
- `src/constants/`: constantes utilizadas pela aplicação, incluindo os critérios.
- `src/services/api.js`: centraliza a comunicação com o backend.
- `src/utils/`: funções auxiliares, como o cálculo das notas.

---

# Como executar o projeto completo localmente

Esta seção reúne os procedimentos necessários para executar o sistema final em ambiente local. Os comandos consideram Ubuntu/Linux e devem ser executados a partir da raiz do repositório.

## 1. Pré-requisitos

- Git.
- Python 3.10 ou superior.
- Node.js e npm.
- Chave de API do Google Gemini.
- Banco de dados SQLite local ou uma URL de conexão PostgreSQL.

## 2. Obter o projeto

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/bianca-siqueira/Desenvolvimento_Web.git
cd Desenvolvimento_Web
```

## 3. Configurar e iniciar o backend

Entre na pasta do backend:

```bash
cd backend
```

Crie e ative o ambiente virtual:

```bash
python3 -m venv venv
source venv/bin/activate
```

Instale as dependências:

```bash
pip install -r requirements.txt
```

Crie o arquivo de configuração local:

```bash
cp .env.example .env
```

Abra `backend/.env` e configure os valores necessários. Exemplo:

```env
APP_ENV=development
DATABASE_URL=sqlite:///./corretoredu.db
JWT_SECRETO=gere_uma_chave_aleatoria_longa
JWT_HORAS_EXPIRACAO=8
CODIGO_CONVITE_PROFESSOR=defina_um_codigo_privado
GEMINI_API_KEY=sua_chave_gemini
GEMINI_MODEL=gemini-3.5-flash-lite
FRONTEND_URL=http://localhost:3000
```

Os nomes das variáveis devem corresponder ao arquivo `backend/.env.example` do repositório. Caso o exemplo tenha sido atualizado, utilize-o como referência principal.

Gere um segredo aleatório para o JWT com:

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Substitua o valor de `JWT_SECRETO` pelo resultado do comando. Defina também um código privado para o cadastro de professores. Não utilize o código de convite de demonstração em produção.

Aplique as migrações do banco:

```bash
alembic upgrade head
```

Inicie a API:

```bash
uvicorn main:app --reload
```

A API ficará disponível em:

```text
http://localhost:8000
```

A documentação Swagger ficará disponível em:

```text
http://localhost:8000/docs
```

Mantenha esse terminal aberto enquanto utilizar o sistema.

## 4. Configurar e iniciar o frontend

Abra outro terminal na raiz do repositório e entre na pasta `front`:

```bash
cd front
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo de variáveis de ambiente:

```bash
cp .env.example .env.local
```

Configure a URL local da API em `front/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Inicie o frontend:

```bash
npm run dev
```

A aplicação ficará disponível em:

```text
http://localhost:3000
```

Para utilizar o sistema localmente, mantenha os dois serviços em execução: o backend na porta `8000` e o frontend na porta `3000`.

## 5. Encerrar os serviços

Para interromper cada servidor, volte ao terminal correspondente e pressione:

```text
Ctrl + C
```

Para sair do ambiente virtual Python:

```bash
deactivate
```

---

# Configuração de produção e hospedagem

## 1. Backend no Render

O backend está publicado em:

https://desenvolvimento-web-api.onrender.com/

Na configuração do serviço, a raiz do projeto deve apontar para `backend`. As dependências são instaladas pelo arquivo `requirements.txt`.

Como a aplicação utiliza migrações, o comando de inicialização deve aplicar as alterações do banco antes de iniciar o servidor. A configuração de produção deve utilizar o comando de inicialização definido para o serviço, com o host e a porta fornecidos pelo Render. Um formato de referência é:

```bash
alembic upgrade head && uvicorn main:app --host 0.0.0.0 --port $PORT
```

As variáveis privadas devem ser configuradas no painel do Render, na seção **Environment**. Não envie arquivos `.env` para a hospedagem nem para o GitHub.

Entre as configurações utilizadas pelo backend estão:

| Variável | Finalidade |
|---|---|
| `APP_ENV` | Identifica o ambiente de execução |
| `DATABASE_URL` | URL de conexão com o banco |
| `JWT_SECRETO` | Segredo utilizado na assinatura dos tokens |
| `JWT_HORAS_EXPIRACAO` | Tempo de validade do token |
| `CODIGO_CONVITE_PROFESSOR` | Código privado para cadastro de professores |
| `GEMINI_API_KEY` | Chave de acesso à API Gemini |
| `GEMINI_MODEL` | Modelo Gemini utilizado |
| `FRONTEND_URL` | Origem autorizada pelo CORS |

Os valores devem ser preenchidos com as configurações reais do ambiente. Não copie valores de exemplo para produção sem substituí-los.

## 2. Frontend no Render

O frontend publicado está disponível em:

https://desenvolvimento-web-frontend-cn1000.onrender.com/

A variável de ambiente utilizada para apontar para o backend é:

```env
NEXT_PUBLIC_API_URL=https://desenvolvimento-web-api.onrender.com
```

O valor deve corresponder ao endereço público da API. Após alterar variáveis de ambiente do frontend, é necessário realizar um novo deploy para que a aplicação utilize a configuração atualizada.

## 3. Banco PostgreSQL em produção

Em produção, o banco deve ser hospedado separadamente da instância gratuita da API. Isso evita depender do disco local do serviço, que pode ser temporário e perder arquivos em reinicializações ou novos deploys.

O projeto utiliza `DATABASE_URL` para receber a conexão do banco. Configure nessa variável a URL PostgreSQL fornecida pelo provedor escolhido, mantendo usuário e senha privados.

Para conferir os registros, utilize o painel do provedor PostgreSQL ou um cliente compatível com PostgreSQL. No desenvolvimento local com SQLite, é possível inspecionar o arquivo `corretoredu.db`.

---

# Verificação da persistência e dos fluxos principais

Após configurar o banco e iniciar a aplicação, é possível verificar se os dados permanecem armazenados:

1. Faça login como professor.
2. Selecione uma redação e salve um rascunho ou libere uma correção.
3. Reinicie o backend.
4. Faça login novamente e confirme que a redação e a correção continuam na listagem.
5. Faça login como aluno e confirme que o feedback aparece somente depois de liberado pelo professor.
6. Envie uma nova redação pela área do aluno.
7. Reinicie a API e confirme que a nova redação continua cadastrado

---

# Manual rápido de utilização

O manual completo do usuário esta em PDF. Esta seção apresenta um resumo dos principais fluxos da aplicação.

## Acesso ao sistema

1. Abra https://desenvolvimento-web-frontend-cn1000.onrender.com/.
2. Selecione o perfil correspondente: **Professor** ou **Aluno**.
3. Informe o e-mail institucional e a senha.
4. Clique em **Entrar na plataforma**.
5. Após a autenticação, o sistema direciona o usuário para a área correspondente ao perfil.

## Fluxo do aluno

1. Entre na plataforma utilizando uma conta de aluno.
2. Acesse a área do aluno.
3. Envie uma nova redação, informando o tema e o texto solicitado pelo formulário.
4. Consulte a listagem das redações enviadas.
5. Acompanhe o status de cada redação.
6. Quando o professor liberar a correção, abra a redação para consultar as notas, justificativas e comentários disponibilizados.

O aluno não recebe a sugestão da IA como avaliação final antes da revisão do professor. O feedback final fica disponível quando a redação é marcada como revisada.

## Fluxo do professor

1. Entre na plataforma utilizando uma conta de professor.
2. Acesse a área do professor.
3. Consulte a listagem de redações recebidas.
4. Selecione a redação que deseja avaliar.
5. Utilize **Gerar nova análise com IA** para solicitar uma avaliação.
6. Aguarde o processamento e confira as notas sugeridas para as cinco competências, as justificativas e os destaques no texto.
7. Revise as sugestões e ajuste as notas quando necessário.
8. Escreva comentários para o estudante.
9. Salve um rascunho caso ainda não queira liberar a correção.
10. Quando a revisão estiver concluída, libere o feedback para o aluno.

A IA fornece sugestões e apoio à leitura. A decisão final sobre a correção é do professor.

---

# Segurança e cuidados com o repositório

- Não envie `backend/.env` ou `front/.env.local` para o GitHub.
- Não publique a chave `GEMINI_API_KEY`.
- Não publique a URL privada do banco (`DATABASE_URL`), pois ela pode conter usuário e senha.
- Não compartilhe o segredo `JWT_SECRETO`.
- Mantenha privado o código configurado em `CODIGO_CONVITE_PROFESSOR`.
- Utilize contas de demonstração somente com dados fictícios.
- Não utilize as credenciais de demonstração para informações reais.
- Em caso de exposição de uma credencial, gere uma nova e atualize a configuração no serviço de hospedagem.

**Projeto desenvolvido para a disciplina de Desenvolvimento de Aplicações Web.**