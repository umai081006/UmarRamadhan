'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';

export default function AdminPanel() {
  const [tab, setTab] = useState<'previews'|'orders'|'chat'>('previews');
  const [previews, setPreviews] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [chatUserId, setChatUserId] = useState<string|null>(null);

  const [newMessage, setNewMessage] = useState('');
  const [file, setFile] = useState<File|null>(null);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [description, setDescription] = useState('');

  // Fetch data
  const fetchPreviews = async () => {
    const { data } = await supabase.from('previews').select('*').order('created_at', { ascending: false });
    if(data) setPreviews(data);
  };

  const fetchOrders = async () => {
    const { data } = await supabase.from('orders').select('*, profiles(email), previews(title,price)').order('created_at', { ascending: false });
    if(data) setOrders(data);
  };

  const fetchMessages = async () => {
    if(!chatUserId) return;
    const { data } = await supabase.from('messages')
      .select('*')
      .or(`from_id.eq.${chatUserId},to_id.eq.${chatUserId}`)
      .order('created_at', { ascending: true });
    if(data) setMessages(data);
  };

  useEffect(() => { fetchPreviews(); fetchOrders(); }, []);
  useEffect(() => { fetchMessages(); }, [chatUserId]);

  // File upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if(e.target.files) setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if(!file || !title || !price || !description) return alert('All fields are required!');
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const { error: uploadError } = await supabase.storage.from('previews').upload(fileName, file);
    if(uploadError) return alert(uploadError.message);

    const imageUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/previews/${fileName}`;
    await supabase.from('previews').insert([{ title, price, description, image_url: imageUrl }]);

    setFile(null); setTitle(''); setPrice(0); setDescription('');
    fetchPreviews();
  };

  // Delete preview
  const handleDeletePreview = async (id: string) => {
    if(!confirm('Are you sure you want to delete this preview?')) return;
    await supabase.from('previews').delete().eq('id', id);
    fetchPreviews();
  };

  // Send message
  const handleSendMessage = async () => {
    if(!newMessage || !chatUserId) return;
    const { data: userData } = await supabase.auth.getUser();
    await supabase.from('messages').insert([{
      from_id: userData.user?.id,
      to_id: chatUserId,
      content: newMessage
    }]);
    setNewMessage('');
    fetchMessages();
  };

  // Logout
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if(error) return alert(error.message);
    window.location.href = '/';
  };

  return (
    <div className="p-6 md:p-8 min-h-screen bg-background font-sans">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold text-gray-800">Admin Panel</h1>
        <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition">Logout</button>
      </div>

      {/* Tabs */}
      <nav className="mb-6 flex gap-4 overflow-x-auto">
        {['previews','orders','chat'].map(t => (
          <button key={t} onClick={()=>setTab(t as any)}
            className={`px-4 py-2 rounded-full font-medium transition whitespace-nowrap ${
              tab===t ? 'bg-primary text-white shadow-lg' : 'bg-card text-gray-700 border border-gray-300 hover:bg-gray-100'
            }`}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </nav>

      {/* PREVIEWS */}
      {tab==='previews' && (
        <div>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} className="border p-2 rounded flex-1"/>
            <input type="number" placeholder="Price" value={price} onChange={e=>setPrice(Number(e.target.value))} className="border p-2 rounded w-32"/>
            <input type="text" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} className="border p-2 rounded flex-1"/>
            <input type="file" onChange={handleFileChange} className="border p-2 rounded"/>
            <button onClick={handleUpload} className="bg-primary text-white px-4 py-2 rounded hover:bg-secondary transition">Upload</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previews.map(p => (
              <div key={p.id} className="bg-card p-4 rounded-xl shadow-card hover:shadow-card-hover transition">
                <img src={p.image_url} alt={p.title} className="w-full h-40 object-cover rounded mb-3"/>
                <h3 className="font-bold text-lg">{p.title}</h3>
                <p className="text-gray-600 mb-1">Rp {p.price}</p>
                <p className="text-gray-500 mb-2">{p.description}</p>
                <div className="flex gap-2 mt-2">
                  <button onClick={()=>{setTitle(p.title); setPrice(p.price); setDescription(p.description); setFile(null)}} className="bg-yellow-500 text-white px-2 py-1 rounded flex-1 hover:bg-yellow-600 transition">Edit</button>
                  <button onClick={()=>handleDeletePreview(p.id)} className="bg-red-600 text-white px-2 py-1 rounded flex-1 hover:bg-red-700 transition">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ORDERS */}
      {tab==='orders' && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse shadow-lg rounded-xl overflow-hidden">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2">User</th>
                <th className="p-2">Preview</th>
                <th className="p-2">Price</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} className="bg-card border-b hover:bg-gray-50">
                  <td className="p-2">{o.profiles?.email}</td>
                  <td className="p-2">{o.previews?.title}</td>
                  <td className="p-2">Rp {o.previews?.price}</td>
                  <td className="p-2">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* CHAT */}
      {tab==='chat' && (
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-1/3 bg-card p-4 rounded-xl shadow-card h-96 overflow-y-auto">
            <h3 className="font-bold mb-3">Users</h3>
            {orders.map(o => (
              <div key={o.user_id} onClick={()=>setChatUserId(o.user_id)} className={`p-2 rounded cursor-pointer hover:bg-gray-100 ${chatUserId===o.user_id?'bg-primary/20':''}`}>
                {o.profiles?.email}
              </div>
            ))}
          </div>

          <div className="flex-1 flex flex-col bg-card p-4 rounded-xl shadow-card h-96">
            <div className="flex-1 overflow-y-auto mb-2">
              {messages.map(m => (
                <div key={m.id} className={`mb-2 p-2 rounded ${m.from_id===chatUserId?'bg-primary/30 self-end':'bg-gray-200 self-start'}`}>
                  {m.content}
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" className="flex-1 border p-2 rounded" value={newMessage} onChange={e=>setNewMessage(e.target.value)} placeholder="Type message..."/>
              <button className="bg-primary text-white px-4 py-2 rounded hover:bg-secondary transition" onClick={handleSendMessage}>Send</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
