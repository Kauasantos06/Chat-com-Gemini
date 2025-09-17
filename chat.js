const GEMINI_KEY = ""; // Aqui vai a Chave API do Gemini que voce pode encontar no Google AI Studio
// Modelo que vamos usar. O gemini-1.5-pro-latest é um dos mais recentes.
const MODEL_NAME = "gemini-1.5-pro-latest"; 

// --- FUNÇÃO PRINCIPAL PARA CONSULTAR O CHAT ---
const consultaChat = async () => {
    // 1. Obter referências aos elementos do HTML
    const botao = document.getElementById('enviarBtn');
    const questionInput = document.getElementById('question');
    const chatHistory = document.getElementById('chat-history');
    
    const question = questionInput.value;

    // 2. Validar se a pergunta não está vazia
    if (!question.trim()) {
        alert("Por favor, digite uma pergunta.");
        return;
    }

    // 3. Preparar a UI para a requisição
    botao.disabled = true;
    
    // Adiciona a mensagem do usuário ao histórico
    addMessageToHistory(question, 'user-message');
    
    // Limpa o campo de input
    questionInput.value = '';

    // Adiciona um balão de "pensando..."
    const thinkingEl = addMessageToHistory("Pensando...", 'gemini-message');


    // 4. Montar a requisição para a API do Gemini
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${GEMINI_KEY}`;

    const requestBody = {
        contents: [
            {
                parts: [
                    {
                        text: question
                    }
                ]
            }
        ]
    };

    // 5. Executar a chamada da API e tratar a resposta
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates.length > 0) {
            const respostaTexto = data.candidates[0].content.parts[0].text;
            // Atualiza o balão de "pensando" com a resposta real
            thinkingEl.innerHTML = respostaTexto;
        } else {
            thinkingEl.innerHTML = "Não foi possível obter uma resposta do modelo.";
        }
        
    } catch (error) {
        console.error("Erro na requisição:", error);
        thinkingEl.innerHTML = "Desculpe, ocorreu um erro na comunicação com a API.";
    } finally {
        // 6. Reabilitar o botão no final
        botao.disabled = false;
    }
};

// --- FUNÇÃO AUXILIAR PARA ADICIONAR MENSAGENS AO HISTÓRICO ---
function addMessageToHistory(text, className) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${className}`;
    messageDiv.innerHTML = text; // Usamos innerHTML para renderizar possíveis formatações
    
    const chatHistory = document.getElementById('chat-history');
    chatHistory.appendChild(messageDiv);

    // Rola para a mensagem mais recente
    chatHistory.scrollTop = chatHistory.scrollHeight;
    
    return messageDiv; // Retorna o elemento para que possa ser atualizado (ex: "Pensando...")
}


// --- INICIALIZAÇÃO DO EVENTO ---
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formQuestion');
    if (form) {
        // Aciona a função tanto no clique do botão quanto no Enter do input
        form.addEventListener('submit', consultaChat);
    } else {
        console.error("Formulário com id 'formQuestion' não foi encontrado.");
    }
});
