'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import Card from '../../components/Card';
import Link from 'next/link';

export default function Dashboard() {
  const [userPreviews, setUserPreviews] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  // Fetch user previews
  const fetchPreviews = async () => {
    const { data } = await supabase.from('previews').select('*').order('created_at', { ascending: false });
    if (data) setUserPreviews(data);
  };

  // Fetch orders
  const fetchOrders = async () => {
    const { data } = await supabase.from('orders').select('*, previews(title,price)').order('created_at', { ascending: false });
    if (data) setOrders(data);
  };

  useEffect(() => {
    fetchPreviews();
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <Link href="/" className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition">Logout</Link>
      </header>

      {/* Previews Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Your Previews</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {userPreviews.map(p => (
            <Card key={p.id} title={p.title} description={`Price: Rp ${p.price}`} />
          ))}
        </div>
      </section>

      {/* Orders Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Your Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse shadow-lg rounded-xl overflow-hidden bg-white">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2">Preview</th>
                <th className="p-2">Price</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{o.previews?.title}</td>
                  <td className="p-2">Rp {o.previews?.price}</td>
                  <td className="p-2">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
