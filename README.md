# 🏠 Buscador Automático de Renda

> 🔎 Consulta inteligente de renda e parâmetros de financiamento habitacional

Aplicação web desenvolvida para facilitar a consulta de informações de renda relacionadas a parâmetros de financiamento habitacional, permitindo localizar registros de maneira rápida, organizada e visualmente intuitiva.

O sistema utiliza **Python** e **Flask** no backend, integrados a uma interface desenvolvida com **HTML5**, **CSS3** e **JavaScript**, proporcionando comunicação entre a aplicação e os dados disponibilizados por meio de uma API HTTP.

<kbd>Python</kbd> <kbd>Flask</kbd> <kbd>JavaScript</kbd> <kbd>HTML5</kbd> <kbd>CSS3</kbd>

✅ **Status do projeto:** Concluído.

---

## 📌 Sobre o projeto

O **Buscador Automático de Renda** foi desenvolvido com o objetivo de simplificar a localização de informações em uma tabela estruturada de renda e financiamento.

A aplicação permite informar um valor de renda e localizar o registro correspondente na base de dados, apresentando o resultado por meio de destaque visual e rolagem direta até a linha na tabela.

Atualmente, a estrutura contempla:

- **164 registros** organizados em quatro páginas lógicas.
- **13 colunas** de informações por registro.
- Pesquisa de renda com validação no backend.
- Exibição dinâmica dos dados no navegador.
- Destaque visual e posicionamento automático do resultado.

A solução foi organizada em camadas, mantendo separadas as responsabilidades de processamento, apresentação, estilização e interação.

---

## ✨ Funcionalidades

| Recurso | Descrição |
| :--- | :--- |
| 🔎 Pesquisa de renda | Localização de registros por valor informado. |
| ✅ Validação | Verificação do formato e da validade da renda. |
| 📊 Tabela dinâmica | Carregamento e apresentação dos registros. |
| 🎯 Destaque automático | Identificação visual da linha correspondente. |
| 📍 Navegação visual | Rolagem automática até o resultado. |
| 🔄 API HTTP | Comunicação entre frontend e backend. |
| 🖨️ Impressão | Impressão da tabela pelo navegador. |
| 📄 PDF | Possibilidade de salvar a tabela em PDF. |
| 📱 Responsividade | Interface adaptável a diferentes dimensões de tela. |

---

## 🛠️ Tecnologias utilizadas

### Backend
- 🐍 **Python:** linguagem utilizada na implementação das regras de processamento e pesquisa.
- ⚙️ **Flask 3.1.3:** framework responsável pela aplicação web e pelos endpoints HTTP.

### Frontend
- 🌐 **HTML5:** estruturação dos elementos da interface.
- 🎨 **CSS3:** identidade visual, responsividade e efeitos gráficos.
- ⚡ **JavaScript:** comunicação com a API, renderização da tabela e interatividade.

### Ambiente de desenvolvimento
- 💻 Visual Studio Code.
- 📦 Python Virtual Environment (`venv`).
- 🔧 Git e GitHub para versionamento e publicação do código.

---

## 🏗️ Arquitetura do projeto

A aplicação utiliza uma organização em camadas, separando as responsabilidades de cada tecnologia.

    ┌─────────────────────────────────────────────┐
    │                 FRONTEND                    │
    │                                             │
    │       HTML5  │  CSS3  │  JavaScript         │
    └──────────────────────┬──────────────────────┘
                           │
                           │ Requisições HTTP
                           ▼
    ┌─────────────────────────────────────────────┐
    │                  BACKEND                    │
    │                                             │
    │                  Python                     │
    │                   Flask                     │
    │                                             │
    │       Validação │ Pesquisa │ Endpoints      │
    └──────────────────────┬──────────────────────┘
                           │
                           ▼
    ┌─────────────────────────────────────────────┐
    │              BASE DE DADOS                  │
    │                                             │
    │       Registros estruturados em memória     │
    └─────────────────────────────────────────────┘

---

## 📂 Estrutura de diretórios

    buscador_auto_renda_financiamento/
    │
    ├── src/
    │   └── app.py
    │
    ├── static/
    │   ├── script.js
    │   └── style.css
    │
    ├── templates/
    │   └── index.html
    │
    ├── .gitignore
    ├── LICENSE
    └── README.md

### 📄 Responsabilidade dos arquivos

| Arquivo | Responsabilidade |
| :--- | :--- |
| `src/app.py` | Inicialização do Flask, estrutura dos dados, validações, processamento e pesquisa. |
| `templates/index.html` | Estrutura HTML da interface. |
| `static/script.js` | Comunicação com a API e funcionalidades interativas. |
| `static/style.css` | Estilização, responsividade e efeitos visuais. |
| `.gitignore` | Regras de exclusão de arquivos do controle de versão. |
| `LICENSE` | Licença MIT do projeto. |
| `README.md` | Documentação técnica do projeto. |

---

## ⚙️ Requisitos para execução

Antes de executar a aplicação, verifique se possui:

- Python 3.9 ou superior.
- `pip` (gerenciador de pacotes Python).
- Navegador atualizado.
- Git instalado (para clonar o repositório).

---

## 🚀 Instalação e configuração

### 1. Clonar o repositório

    git clone https://github.com/vanusagomes-dev/buscador_auto_renda_financiamento.git
    cd buscador_auto_renda_financiamento

> Substitua a URL caso o repositório seja publicado com outro nome ou slug no GitHub ([vanusagomes-dev](https://github.com/vanusagomes-dev)).

### 2. Criar o ambiente virtual

**Windows — PowerShell**

    python -m venv .venv
    .\.venv\Scripts\Activate.ps1

**Linux / macOS**

    python3 -m venv .venv
    source .venv/bin/activate

### 3. Instalar a dependência

    python -m pip install Flask==3.1.3

---

## ▶️ Executando a aplicação

Com o ambiente virtual ativado, execute o seguinte comando na raiz do projeto:

    python src/app.py

Acesse a aplicação pelo navegador:

🌐 `http://127.0.0.1:5000/`

Para encerrar a execução do servidor, utilize:

`CTRL + C`

---

## 🔌 API HTTP

O backend disponibiliza endpoints para renderização da página, carregamento dos dados e pesquisa de renda.

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| `GET` | `/` | Página principal da aplicação. |
| `GET` | `/api/dados` | Retorna as colunas, os registros e os metadados. |
| `GET` | `/api/buscar?renda=VALOR` | Pesquisa um registro pela renda informada. |

### 📥 Consulta dos dados

- **Endpoint:** `GET /api/dados`
- Retorna os registros organizados em páginas, os nomes das colunas e os metadados utilizados na apresentação visual.

### 🔎 Pesquisa de renda

- **Endpoint:** `GET /api/buscar?renda=VALOR`
- A requisição recebe o valor da renda pela *query string*.

Quando existe correspondência, a API retorna:

- `encontrado`: identificação do resultado.
- `pagina`: página lógica do registro.
- `indice`: posição do registro.
- `dados`: informações completas do registro.

#### Tratamento de respostas

| Código HTTP | Significado |
| :--- | :--- |
| `200` | Pesquisa processada. |
| `400` | Parâmetro ausente ou renda inválida. |

---

## 📊 Organização dos dados

Cada registro possui **13 campos** de informação:

1. Faixas de renda.
2. Renda.
3. Primeira parcela.
4. Taxa de juros nominal sem redutor.
5. Taxa de juros efetiva sem redutor.
6. Valor de financiamento sem redutor.
7. Taxa de juros nominal com redutor.
8. Taxa de juros efetiva com redutor.
9. Valor de financiamento com redutor.
10. Subsídio com dependente.
11. Subsídio sem dependente.
12. Valor de avaliação para 25 anos.
13. Faixas de renda *(repetição na estrutura da tabela)*.

📌 **Base atual:** 164 registros, distribuídos em quatro páginas lógicas. Os dados estão declarados no código Python e são mantidos em memória durante a execução da aplicação.

---

## 🖨️ Impressão e exportação

A aplicação disponibiliza a funcionalidade de impressão por meio do navegador. O recurso utiliza:

    window.print();

A partir da janela de impressão, é possível selecionar uma impressora ou utilizar a opção de salvar como PDF, conforme os recursos disponíveis no navegador.

---

## 🔐 Segurança e considerações técnicas

- O ambiente virtual deve permanecer fora do versionamento.
- Arquivos temporários e configurações locais devem ser tratados pelo `.gitignore`.
- Os dados são carregados a partir do código-fonte.
- A aplicação não possui persistência em banco de dados no estado analisado.
- Não foi identificado mecanismo de autenticação.
- A execução atual utiliza o servidor de desenvolvimento do Flask.
- Os dados de financiamento devem ser conferidos junto às instituições responsáveis antes de qualquer utilização comercial ou financeira.

---

## 📜 Licença

Este projeto está licenciado sob a **MIT License** (`Copyright (c) 2026 Vanusa Pereira Gomes`). Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👩‍💻 Desenvolvimento

Desenvolvido por **vanusagomes-dev-full-stack** com foco na aplicação prática de conhecimentos em Python, organização de dados, integração entre frontend e backend e construção de soluções digitais.

- GitHub: [https://github.com/vanusagomes-dev](https://github.com/vanusagomes-dev)
- **Buscador Automático de Renda** — Tecnologia aplicada à organização e consulta de informações.

⭐ Se este projeto for útil para seus estudos ou consulta, deixe uma estrela no repositório no GitHub.

