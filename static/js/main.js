document.addEventListener('DOMContentLoaded', function () {
    // Chatbot Logic
    const chatWidget = document.getElementById('chat-widget');
    const chatToggleBtn = document.getElementById('chat-toggle-btn');
    const chatCloseBtn = document.getElementById('chat-close-btn');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatBody = document.getElementById('chat-body');

    if (chatToggleBtn) {
        chatToggleBtn.addEventListener('click', () => {
            chatWidget.style.display = 'flex';
            chatToggleBtn.style.display = 'none';
            chatInput.focus();
        });
    }

    if (chatCloseBtn) {
        chatCloseBtn.addEventListener('click', () => {
            chatWidget.style.display = 'none';
            chatToggleBtn.style.display = 'flex';
        });
    }

    function addMessage(message, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-message', sender);

        // Allow HTML for bot messages (links), text only for user
        if (sender === 'bot') {
            msgDiv.innerHTML = message;
        } else {
            msgDiv.textContent = message;
        }

        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.classList.add('chat-message', 'bot');
        typingDiv.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
        chatBody.appendChild(typingDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function removeTyping() {
        const typingDiv = document.getElementById('typing-indicator');
        if (typingDiv) {
            typingDiv.remove();
        }
    }

    async function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        addMessage(message, 'user');
        chatInput.value = '';

        showTyping();

        try {
            const response = await fetch('/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message: message })
            });
            const data = await response.json();

            // Simulate thinking time
            setTimeout(() => {
                removeTyping();
                addMessage(data.response, 'bot');
            }, 600);

        } catch (error) {
            console.error('Error:', error);
            removeTyping();
            addMessage('Sorry, something went wrong.', 'bot');
        }
    }

    if (chatSend) {
        chatSend.addEventListener('click', sendMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});
