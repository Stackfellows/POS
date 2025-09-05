import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const AIChatAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      content: "Hello! I'm your POS AI assistant. I can help you with sales analysis, inventory management, customer insights, and business recommendations. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      const aiMessage: Message = {
        id: Date.now() + 1,
        type: 'ai',
        content: aiResponse,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const generateAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('sales') || lowerInput.includes('revenue')) {
      return "Based on your current sales data, I can see you've had $115.97 in sales today with 2 transactions. Your top-selling category is beverages, particularly coffee products. Would you like me to analyze trends or suggest ways to increase sales?";
    }
    
    if (lowerInput.includes('stock') || lowerInput.includes('inventory')) {
      return "I've detected 2 products with critically low stock: Wireless Bluetooth Headphones (5 units) and Smartphone Case (2 units). I recommend reordering immediately. Your coffee beans are performing well with 150 units remaining. Shall I prepare automatic reorder suggestions?";
    }
    
    if (lowerInput.includes('customer') || lowerInput.includes('loyalty')) {
      return "Your customer base shows great potential! You have 1 Gold tier customer (John Smith) and 1 Silver tier customer (Sarah Johnson). I suggest creating targeted promotions for Bronze tier customers to encourage upgrades. Would you like specific promotion recommendations?";
    }
    
    if (lowerInput.includes('predict') || lowerInput.includes('forecast')) {
      return "Based on historical patterns, I predict a 15% increase in electronics sales next month, particularly headphones and accessories. Coffee products will remain steady. I recommend increasing electronics inventory by 30% and creating bundle offers. Want detailed forecasts?";
    }
    
    return "I understand you're asking about your business operations. I can analyze sales trends, inventory levels, customer behavior, and provide actionable insights. Could you be more specific about what you'd like to know? For example: 'Show me today's best sellers' or 'What products should I reorder?'";
  };

  const quickQuestions = [
    "What are today's best sellers?",
    "Which products need reordering?",
    "Show me customer insights",
    "Predict next month's sales",
    "Suggest promotions"
  ];

  return (
    <div className="animation-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h3 mb-0">
          <MessageSquare size={24} className="me-2 text-info" />
          AI Chat Assistant
        </h2>
        <div className="badge bg-success">
          <Bot size={14} className="me-1" />
          AI Online
        </div>
      </div>

      <div className="row">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">
                <Bot size={20} className="me-2 text-primary" />
                Business Intelligence Assistant
              </h5>
            </div>
            <div className="card-body p-0">
              {/* Messages */}
              <div className="p-3" style={{ height: '400px', overflowY: 'auto' }}>
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`d-flex mb-3 ${message.type === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
                  >
                    <div className={`d-flex ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div 
                        className={`rounded-circle d-flex align-items-center justify-content-center me-2 ${message.type === 'user' ? 'ms-2 me-0 bg-primary' : 'bg-info'}`}
                        style={{ width: '40px', height: '40px' }}
                      >
                        {message.type === 'user' ? (
                          <User size={20} className="text-white" />
                        ) : (
                          <Bot size={20} className="text-white" />
                        )}
                      </div>
                      <div className={`card border-0 ${message.type === 'user' ? 'bg-primary text-white' : 'bg-light'}`}>
                        <div className="card-body p-3">
                          <p className="mb-1">{message.content}</p>
                          <small className={message.type === 'user' ? 'text-white-50' : 'text-muted'}>
                            {message.timestamp.toLocaleTimeString()}
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="d-flex justify-content-start">
                    <div className="d-flex">
                      <div className="rounded-circle d-flex align-items-center justify-content-center me-2 bg-info"
                           style={{ width: '40px', height: '40px' }}>
                        <Bot size={20} className="text-white" />
                      </div>
                      <div className="card border-0 bg-light">
                        <div className="card-body p-3">
                          <div className="typing-indicator">
                            <span></span>
                            <span></span>
                            <span></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="border-top p-3">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ask me about your business..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button
                    className="btn btn-primary"
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isTyping}
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">Quick Questions</h5>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    className="btn btn-outline-primary text-start"
                    onClick={() => setInputMessage(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* AI Capabilities */}
          <div className="card border-0 shadow-sm mt-4">
            <div className="card-header bg-transparent">
              <h5 className="card-title mb-0">AI Capabilities</h5>
            </div>
            <div className="card-body">
              <div className="list-group list-group-flush">
                <div className="list-group-item border-0 px-0">
                  <div className="d-flex align-items-center">
                    <div className="bg-success bg-opacity-20 rounded-circle p-2 me-3">
                      <TrendingUp size={16} className="text-success" />
                    </div>
                    <div>
                      <h6 className="mb-0">Sales Analysis</h6>
                      <small className="text-muted">Real-time insights</small>
                    </div>
                  </div>
                </div>
                <div className="list-group-item border-0 px-0">
                  <div className="d-flex align-items-center">
                    <div className="bg-warning bg-opacity-20 rounded-circle p-2 me-3">
                      <Target size={16} className="text-warning" />
                    </div>
                    <div>
                      <h6 className="mb-0">Smart Recommendations</h6>
                      <small className="text-muted">Upsell & cross-sell</small>
                    </div>
                  </div>
                </div>
                <div className="list-group-item border-0 px-0">
                  <div className="d-flex align-items-center">
                    <div className="bg-info bg-opacity-20 rounded-circle p-2 me-3">
                      <BarChart3 size={16} className="text-info" />
                    </div>
                    <div>
                      <h6 className="mb-0">Demand Forecasting</h6>
                      <small className="text-muted">Future predictions</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChatAssistant;