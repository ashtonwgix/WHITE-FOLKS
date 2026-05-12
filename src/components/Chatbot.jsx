import React, { useState } from 'react';
import { MdChatBubble, MdClose } from 'react-icons/md';
import './Chatbot.css'; // We'll create this for styling

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: 'Hello! How can I help you today?', sender: 'bot' }
  ]);
  const [input, setInput] = useState('');

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSend = () => {
    if (input.trim() === '') return;

    const userMessage = { text: input, sender: 'user' };
    setMessages([...messages, userMessage]);

    // Simple bot response logic
    const botResponse = getBotResponse(input);
    setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);

    setInput('');
  };

  const getBotResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
      return 'Hi there! Welcome to White Folks. How can I assist you?';
    } else if (lowerInput.includes('product') || lowerInput.includes('buy')) {
      return 'You can browse our products on the main page. Let me know if you need help finding something specific!';
    } else if (lowerInput.includes('payment') || lowerInput.includes('pay')) {
      return 'We accept M-Pesa payments. Check out our payment page for more details.';
    } else if (lowerInput.includes('contact') || lowerInput.includes('help')) {
      return 'Feel free to ask me anything about our products or services!';
    } else {
      return 'I\'m here to help with any questions about our products. What would you like to know?';
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {!isOpen && (
        <div className="chatbot-icon" onClick={toggleChat}>
          <MdChatBubble size={30} />
        </div>
      )}
      {isOpen && (
        <div className="chatbot-container">
          <div className="chatbot-header">
            <h4>Chat Support</h4>
            <button className="close-btn" onClick={toggleChat}>
              <MdClose size={20} />
            </button>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;