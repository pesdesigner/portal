# Portal de Games 🎮

Plataforma web dinâmica sobre o universo dos jogos eletrônicos, cobrindo desde lançamentos modernos até o cenário retrô. O sistema consolida notícias, reviews, conteúdos audiovisuais integrados ao YouTube e minigames.

## 🛠️ Stack Tecnológica

* **Front-end:** React (Single Page Application)
* **Back-end:** Java 17 + Spring Boot 3
* **Banco de Dados:** PostgreSQL (Rodando em container Docker)
* **Autenticação:** Spring Security + JWT *(Em breve)*

---

## 📌 Histórico de Versões

### 🟢 v0.2.0 (Persistência com Docker, JPA e Endpoints Iniciais) - *Atual*
Esta versão integra o ecossistema do Back-end ao banco de dados relacional e expõe as primeiras APIs.
* **Infraestrutura:** Configuração do ambiente isolado de banco de dados com Docker e Docker Compose na porta `5440`.
* **Modelo de Dados:** Criação do mapeamento objeto-relacional (JPA) para as tabelas de posts (`tb_posts`) e categorias (`tb_categories`) no pacote `com.portal.backend.domain.entity`.
* **Carga de Dados (Seeding):** Script automático via `CommandLineRunner` para popular o banco de dados com dados de teste na primeira inicialização.
* **Camada Web:** Disponibilização dos endpoints REST (`/api/posts` e `/api/categories`) com suporte a Cross-Origin (`@CrossOrigin`) para integração com o React.
* **Segurança de Código:** Criação do `application.properties.example` e inclusão do arquivo original no `.gitignore` para proteção de credenciais locais.

### 🔵 v0.1.0 (Estrutura Inicial)
* Configuração inicial do projeto Spring Boot e setup do repositório.

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
* Docker e Docker Compose instalados.
* Java 17+ configurado.

### 1. Subir o Banco de Dados (Docker)
Na raiz do projeto, execute o comando para iniciar o container do PostgreSQL:
```bash
docker compose up -d
```

### 2. Configurar o arquivo de propriedades
1. Vá até a pasta `src/main/resources/`.
2. Duplique o arquivo `application.properties.example` e renomeie a cópia para `application.properties`.
3. Preencha as propriedades de URL, usuário e senha com as credenciais do seu banco local configurado no Docker.

### 3. Executar o Back-end
Utilize o Maven Wrapper contido na raiz do projeto para compilar e rodar a aplicação:
```bash
# Se usar PowerShell
./mvnw spring-boot:run

# Se usar CMD do Windows
mvnw spring-boot:run
```

A API estará disponível em: `http://localhost:8080`

### 🔗 Endpoints Disponíveis
* `GET /api/categories` - Lista as categorias cadastradas (Retro Game, New Game, eSports).
* `GET /api/posts` - Retorna as notícias e reviews do portal.