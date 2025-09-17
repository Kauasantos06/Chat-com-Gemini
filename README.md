# Chat Simples com a API do Google Gemini

Uma aplicação web simples e elegante, construída com **HTML, CSS e JavaScript puro**, que permite interagir diretamente com a API do Google Gemini. O projeto apresenta uma interface de chat moderna, onde as perguntas e respostas são exibidas em balões de conversa.

<img width="811" height="222" alt="Gemini" src="https://github.com/user-attachments/assets/80a20473-6c43-4102-bc0b-e709bccf1aa6" />


## ✨ Funcionalidades

* **Interface de Chat Limpa:** Visual moderno e responsivo, focado na conversa.
* **Comunicação com a API Gemini:** Envia as perguntas do usuário para o modelo `gemini-1.5-pro-latest` e exibe a resposta.
* **Feedback Visual:** O botão de envio é desabilitado e uma mensagem "Pensando..." é exibida enquanto a API processa a resposta.
* **Vanilla JS:** Construído sem o uso de frameworks ou bibliotecas, ideal para fins de aprendizado.
* **Estilo Dinâmico:** As mensagens do usuário e da IA são estilizadas de forma diferente e adicionadas dinamicamente ao histórico.

## 🛠️ Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript (ES6+ com Async/Await e Fetch API)
* [Google Gemini API](https://ai.google.dev/)

## 🚀 Como Usar

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/SEU_USUARIO/NOME_DO_SEU_REPOSITORIO.git](https://github.com/SEU_USUARIO/NOME_DO_SEU_REPOSITORIO.git)
    ```

2.  **Obtenha uma Chave de API:**
    * Acesse o [Google AI Studio](https://aistudio.google.com/).
    * Crie e copie sua chave de API.

3.  **Configure a Chave no Código:**
    * Abra o arquivo `chatgpt.js`.
    * Encontre a linha: `const GEMINI_KEY = "SUA_CHAVE_DE_API_AQUI";`
    * Substitua `"SUA_CHAVE_DE_API_AQUI"` pela sua chave.

4.  **Execute o Projeto:**
    * Abra o arquivo `chat.html` diretamente no seu navegador de preferência.

## ⚠️ Aviso de Segurança

Este projeto expõe a **chave da API do Google Gemini diretamente no código do cliente** (frontend). Isso representa um risco de segurança, pois qualquer pessoa que inspecionar o código da página poderá roubar sua chave e usá-la, gerando custos em sua conta.

**Use este projeto apenas para fins de estudo e desenvolvimento local.** Para uma aplicação em produção, a lógica de chamada da API e o gerenciamento da chave devem ser movidos para um **backend seguro** (como Node.js, Python, etc.).

## ✍️ Autor 
Kauã Santos - [https://www.linkedin.com/in/kau%C3%A3-santos06/]
