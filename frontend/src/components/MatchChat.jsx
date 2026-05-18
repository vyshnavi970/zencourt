import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { Send, MessageSquare } from 'lucide-react';

const socket = io('/', { path: '/socket.io' }); // Use relative path for production/tunnel

const MatchChat = ({ matchId, user }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const scrollRef = useRef();

  useEffect(() => {
    socket.emit('join_match', matchId);

    socket.on('receive_message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => socket.off('receive_message');
  }, [matchId]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const msgData = {
      matchId,
      user: user.name,
      text: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    socket.emit('send_message', msgData);
    setMessages((prev) => [...prev, msgData]);
    setMessage('');
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 flex flex-col h-[500px] overflow-hidden shadow-2xl">
      <div className="bg-brand-dark p-6 text-white flex items-center gap-3">
        <MessageSquare size={20} className="text-brand-primary" />
        <div>
          <h3 className="font-black tracking-tight">Match Coordination</h3>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Live Chat Room</p>
        </div>
      </div>

      <div className="grow p-6 overflow-y-auto space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex flex-col ${msg.user === user.name ? 'items-end' : 'items-start'}`}>
            <span className="text-[10px] font-black text-gray-400 uppercase mb-1">{msg.user}</span>
            <div className={`px-4 py-2 rounded-2xl max-w-[80%] ${
              msg.user === user.name ? 'bg-brand-primary text-brand-dark rounded-tr-none' : 'bg-gray-100 dark:bg-gray-800 text-brand-dark dark:text-white rounded-tl-none'
            }`}>
              <p className="text-sm font-medium">{msg.text}</p>
              <span className="text-[8px] opacity-50 block text-right mt-1">{msg.time}</span>
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      <form onSubmit={sendMessage} className="p-4 bg-gray-50 dark:bg-gray-800/50 flex gap-2">
        <input 
          type="text" 
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type coordination message..."
          className="grow bg-white dark:bg-gray-900 border-none rounded-xl px-4 py-3 outline-none text-sm font-medium focus:ring-2 ring-brand-primary dark:text-white"
        />
        <button type="submit" className="bg-brand-primary text-brand-dark p-3 rounded-xl hover:scale-105 transition-all">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default MatchChat;
