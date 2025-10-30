
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Chat } from '@google/genai';
import { Theme, Message, Sender } from './types';
import { initializeChat } from './services/geminiService';
import { Header } from './components/Header';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { WelcomeMessage } from './components/WelcomeMessage';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('theme') as Theme) || 'light';
  });
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const chatRef = useRef<Chat | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const init = useCallback(() => {
    try {
      setError(null);
      chatRef.current = initializeChat();
      if (!chatRef.current) {
         setError("Could not initialize the chatbot. Is your API key set?");
         return;
      }
    } catch (e) {
      console.error(e);
      setError("An error occurred while starting the chat. Please check the console and your API key.");
    }
  }, []);

  useEffect(() => {
    init();
    setTimeout(() => inputRef.current?.focus(), 0);
  }, [init]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  useEffect(() => {
    if (messages.length > 0) {
        chatContainerRef.current?.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
        });
    }
  }, [messages]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  const handleClearChat = () => {
    setMessages([]);
    init();
    setTimeout(() => inputRef.current?.focus(), 0);
  }

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || !chatRef.current) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: Sender.User,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await chatRef.current.sendMessage({ message: text });
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: Sender.Bot,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (e) {
      console.error(e);
      setError('I am too grumpy to talk right now. Try again later.');
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  };
  
  const handleCheerUp = async () => {
    if (!chatRef.current || isLoading) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await chatRef.current.sendMessage({ message: "__CHEER_UP__" });
      const botMessage: Message = {
        id: Date.now().toString(),
        text: response.text,
        sender: Sender.Bot,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (e) {
      console.error(e);
      setError('I am too grumpy to be cheered up right now. Try again later.');
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  };


  return (
    <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Header 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onCheerUp={handleCheerUp} 
        isLoading={isLoading} 
      />
      
      <main ref={chatContainerRef} className={`flex-grow overflow-y-auto p-4 md:p-6 ${messages.length === 0 ? 'flex items-center justify-center' : ''}`}>
        <div className="max-w-4xl mx-auto w-full">
            {/* Empty State: Welcome or Init Error */}
            {messages.length === 0 && !isLoading && (
                error ? (
                    <div className="text-center p-6 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg shadow-md">
                        <p className="font-bold text-lg">Oh, great. It broke.</p>
                        <p>{error}</p>
                    </div>
                ) : (
                    <WelcomeMessage />
                )
            )}

            {/* Chat messages */}
            {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
            ))}
          
            {/* Loading indicator */}
            {isLoading && (
                <div className="flex items-start gap-3 my-4 justify-start">
                    <div className="w-10 h-10 rounded-full bg-gray-600 dark:bg-gray-700 flex items-center justify-center flex-shrink-0 text-xl">😠</div>
                    <div className="flex items-center gap-2 bg-gray-200 dark:bg-gray-700 px-4 py-3 rounded-2xl rounded-bl-lg shadow-md">
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
                    </div>
                </div>
            )}
            
            {/* Error during conversation */}
            {messages.length > 0 && error && (
                <div className="text-center p-4 my-4 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg">
                    <p><strong>Oh, great. It broke.</strong></p>
                    <p>{error}</p>
                </div>
            )}
        </div>
      </main>

       <div className="flex-shrink-0 sticky bottom-0">
          <div className="max-w-4xl mx-auto flex justify-end px-4 pb-2">
            <button
                onClick={handleClearChat}
                className="px-4 py-2 text-sm bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                Clear Chat (if you must)
            </button>
          </div>
          <ChatInput ref={inputRef} onSendMessage={handleSendMessage} isLoading={isLoading} />
       </div>
    </div>
  );
};

export default App;
