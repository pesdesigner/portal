# Portal de Games 🎮

Plataforma web dinâmica sobre o universo dos jogos eletrônicos, cobrindo desde lançamentos modernos até o cenário retrô. O sistema consolida notícias, reviews, conteúdos audiovisuais integrados ao YouTube e minigames.

## 🛠️ Stack Tecnológica

* **Front-end:** React (Single Page Application)
* **Back-end:** Java 17 + Spring Boot 3
* **Banco de Dados:** PostgreSQL (Rodando em container Docker)
* **Autenticação:** Spring Security + JWT *(Em breve)*

---

## 📌 Histórico de Versões

### 🟡 v0.3.0 (Estrutura do Front-end, Rotas e Integração com API)
Esta versão inicializa o ecossistema do React com TypeScript e implementa o consumo dinâmico do feed de notícias.Inicialização: Configuração do boilerplate do projeto via Vite e mapeamento manual das diretivas do Tailwind CSS para suporte a fontes e estilos personalizados.
Sistema de Rotas: Implementação do react-router-dom para navegação SPA entre as páginas de Home, Arcade de Minigames e Painel Administrativo.
Componentes Globais: Criação de uma Navbar responsiva com indicador de página ativa (useLocation) e um Footer estruturado com ícones utilitários da biblioteca lucide-react.Identidade Visual Dinâmica: Desenvolvimento do componente GameCard com renderização condicional dupla (estilo moderno New Game com efeitos translúcidos vs. estilo nostálgico Retro Game com estética pixel e alto contraste).
Consumo de API: Centralização do cliente HTTP com Axios em src/config/api.ts e refatoração da Home para renderizar um layout de grid assimétrico com post em destaque (Hero), consumindo dados em tempo real do Spring Boot.

### 🟢 v0.2.0 (Persistência com Docker, JPA e Endpoints Iniciais) 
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