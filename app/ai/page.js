'use client';

import { useState } from 'react';
import ChatMessage from '@/app/_components/ChatMessage';
import OpenAI from 'openai';
import LoadingIndicator from '@/app/_components/LoadingIndicator';
const ChatPage = () => {
 const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com',
  apiKey: 'sk-7846052b0c4b4f8288f181fec420a707',
  dangerouslyAllowBrowser: true,
 });

 const [messages, setMessages] = useState([]);
 const [input, setInput] = useState('');
 const [isLoading, setIsLoading] = useState(false);

 const handleSend = async function () {
  if (input.trim()) {
   const completion = await openai.chat.completions.create({
    messages: [{ role: 'system', content: input }],
    model: 'deepseek-chat',
   });
   setMessages([...messages, { text: input, isUser: true }]);
   setInput('');
   setIsLoading(true);

   console.log(completion.choices[0].message.content);

   // Simulate AI response delay
   setTimeout(() => {
    setMessages((prev) => [
     ...prev,
     { text: 'This is a response from the AI.', isUser: false },
    ]);
    setIsLoading(false);
   }, 1000);
  }
 };

 return (
  <div className='flex flex-col h-screen bg-gray-50 p-4'>
   <div className='flex-grow overflow-y-auto mb-4'>
    {messages.map((msg, index) => (
     <ChatMessage key={index} message={msg.text} isUser={msg.isUser} />
    ))}
    {isLoading && <LoadingIndicator />}
   </div>
   <div className='fixed flex-grow'>
    <input
     type='text'
     placeholder='Type your message...'
     value={input}
     onChange={(e) => setInput(e.target.value)}
     className='flex-grow bottom-28 p-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
    />
    <button
     onClick={handleSend}
     className='bg-blue-500 text-white p-2 rounded-r-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500'
    >
     Send
    </button>
   </div>
  </div>
 );
};

export default ChatPage;
