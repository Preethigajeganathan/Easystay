import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const botResponses: Record<string, string[]> = {
  "hello": [
    "Hello! I'm Leo, your hotel assistant. How can I help you today?",
    "Hi there! I'm Leo, ready to assist with your hotel booking needs.",
  ],
  "hi": [
    "Hi! I'm Leo, your hotel assistant. How may I assist you?",
    "Hello there! I'm Leo. What can I help you with today?",
  ],
  "book": [
    "To book a hotel, simply browse our listings, select your preferred hotel, choose your dates, and click 'Book Now'. You'll need to be logged in to complete the booking.",
    "Booking is easy! Select your hotel, dates, and number of guests, then click 'Book Now'. Make sure you're logged in first.",
  ],
  "login": [
    "You can login by clicking the 'Login' button in the top right corner of the page.",
    "To login, use the 'Login' option in the navigation menu. If you don't have an account, you can sign up easily.",
  ],
  "signup": [
    "You can create a new account by clicking 'Sign Up' in the navigation menu. It only takes a minute!",
    "To create an account, click on 'Sign Up' and fill in your details. It's quick and easy!",
  ],
  "price": [
    "Our hotel prices vary based on location, amenities, and season. You can use filters to find options in your budget range.",
    "We offer hotels across different price points. You can sort by price or use our filters to find the best match for your budget.",
  ],
  "cancel": [
    "To cancel a booking, visit your user dashboard and click the 'Cancel Booking' button next to an upcoming booking.",
    "You can cancel your booking from your dashboard. Refunds are processed according to our policies. Would you like to know more about the cancellation policy?",
    "After cancelling, you'll see full details of our refund & cancellation policy."
  ],
  "refund": [
    "Our refund policy: Free cancellation up to 24 hours before check-in. Within 24 hours, a one night's charge applies. Refunds are processed within 5-7 business days.",
    "Refunds depend on our cancellation policy. Cancel up to 24 hours before check-in for a full refund. Need more information?",
  ],
  "cancellation": [
    "Cancellation details: Free up to 24hrs before check-in, then one night's charge applies. Refunds take 5-7 business days.",
    "For cancellation, please ensure you cancel at least 24 hours before your check-in to avoid charges. Can I help you with something else?",
  ],
  "help": [
    "I'm here to help! You can ask me about booking hotels, finding deals, account information, or specific amenities you're looking for.",
    "How can I assist you today? I can help with bookings, hotel amenities, or account questions.",
  ],
  "deals": [
    "Check out our 'Special Deals' section for the latest discounts and promotional offers on hotels.",
    "We regularly update our 'Special Deals' page with seasonal discounts and exclusive offers.",
  ],
  "payment": [
    "We accept various payment methods including credit/debit cards and online payment services. All transactions are secure.",
    "You can pay using major credit cards, debit cards, or online payment services. Your payment information is always secure.",
  ],
  "location": [
    "We have hotels in various locations across India. You can search for specific cities or regions using our search feature.",
    "Our hotels are available in major cities and tourist destinations throughout India. Use the search bar to find hotels in your desired location.",
  ],
};

const defaultResponses = [
  "I'm not sure I understand. Could you rephrase your question?",
  "That's an interesting question. Let me help you find what you're looking for. Could you be more specific?",
  "I'd be happy to help with that. Could you provide more details?",
  "I don't have information on that specific topic. Can I help you with booking, hotel amenities, or account questions instead?",
];

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi there! I'm Leo, your hotel assistant. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (text: string): string => {
    const lowerText = text.toLowerCase();
    
    for (const [keyword, responses] of Object.entries(botResponses)) {
      if (lowerText.includes(keyword)) {
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputValue.trim()) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: generateResponse(inputValue),
        sender: "bot",
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={toggleChat}
        className={cn(
          "h-14 w-14 rounded-full shadow-lg",
          isOpen ? "bg-gray-200 text-gray-800" : "bg-brand-purple text-white"
        )}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>

      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 md:w-96 bg-white rounded-lg shadow-xl flex flex-col border overflow-hidden">
          <div className="bg-brand-purple text-white p-4 flex items-center">
            <Bot className="h-6 w-6 mr-2" />
            <div>
              <h3 className="font-medium">Leo</h3>
              <p className="text-xs opacity-90">Hotel Assistant</p>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto max-h-96">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex",
                    message.sender === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[80%] rounded-lg px-4 py-2 text-sm",
                      message.sender === "user"
                        ? "bg-brand-purple text-white"
                        : "bg-gray-100 text-gray-800"
                    )}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <form onSubmit={handleSendMessage} className="p-3 border-t">
            <div className="flex">
              <Input
                type="text"
                placeholder="Type your message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 mr-2"
              />
              <Button type="submit" size="icon" className="bg-brand-purple text-white">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
