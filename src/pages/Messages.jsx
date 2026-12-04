import { useState } from 'react';
import { Mic, MicOff, Camera, CameraOff, Phone, PhoneOff, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export default function Messages() {
  const { currentUser } = useAuth();
  const { messages, setMessages, addNotification } = useApp();
  const [text, setText] = useState('');
  const [call, setCall] = useState(null);
  const [mic, setMic] = useState(true);
  const [camera, setCamera] = useState(true);

  const send = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    setMessages((items) => [...items, { id: `m-${Date.now()}`, sender: currentUser.name, text: text.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    addNotification('New demo message', 'A demo message was added to the conversation.', 'info');
    setText('');
  };

  return (
    <section className="messages-layout">
      <aside className="conversation-list"><h2>Messages</h2><article className="conversation active"><div className="avatar">TB</div><div><strong>Tewodros Bekele</strong><p>Equipment owner demo</p></div><span>Now</span></article><small>Cross-device real messaging requires a backend.</small></aside>
      <div className="chat">
        <header><div><strong>Tewodros Bekele</strong><p>Demo conversation</p></div><button type="button" onClick={() => setCall('Outgoing demo call')}><Phone /></button></header>
        <div className="chat-body">{messages.length ? messages.map((message) => <div className="chat-message" key={message.id}><strong>{message.sender}</strong><p>{message.text}</p><small>{message.time}</small></div>) : <div className="empty-state small"><p>Start the demo conversation.</p></div>}</div>
        <form className="message-input" onSubmit={send}><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a demo message" /><button type="submit"><Send /></button></form>
      </div>
      {call && <div className="call-overlay"><div className="call-window"><div className="call-avatar">TB</div><h2>{call}</h2><p>UI demonstration only — no real connection</p><div className="call-controls"><button type="button" onClick={() => setMic(!mic)}>{mic ? <Mic /> : <MicOff />}</button><button type="button" onClick={() => setCamera(!camera)}>{camera ? <Camera /> : <CameraOff />}</button><button type="button" className="end-call" onClick={() => setCall(null)}><PhoneOff /></button></div></div></div>}
    </section>
  );
}
