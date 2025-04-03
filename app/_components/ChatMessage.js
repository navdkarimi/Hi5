const ChatMessage = ({ message, isUser }) => (
 <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
  <div
   className={`max-w-xs p-3 rounded-lg transition-all duration-300 ${
    isUser ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'
   }`}
  >
   <p>{message}</p>
  </div>
 </div>
);
