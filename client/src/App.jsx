import React, { useEffect, useState, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

const API = (path, opts) => fetch('http://localhost:4000' + path, opts).then(r => {
  if (!r.ok) throw new Error('API error ' + r.status);
  return r.json();
});

export default function App() {
  const [coins, setCoins] = useState([]);
  const [form, setForm] = useState({ symbol: '', name: '', amount: '' });
  const [loading, setLoading] = useState(false);
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await API('/api/coins');
      setCoins(data);
    } catch (e) {
      console.error(e);
      alert('Failed to load coins: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  useEffect(() => {
    // update chart whenever coins change
    const ctx = chartRef.current && chartRef.current.getContext('2d');
    if (!ctx) return;
    const labels = coins.map(c => c.symbol + ' (' + c.name + ')');
    const values = coins.map(c => +( (c.price || 0) * (c.amount || 0) ).toFixed(2));

    if (chartInstance.current) {
      chartInstance.current.data.labels = labels;
      chartInstance.current.data.datasets[0].data = values;
      chartInstance.current.update();
    } else {
      chartInstance.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels,
          datasets: [{
            label: 'Portfolio value (USD)',
            data: values,
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { position: 'bottom' },
            tooltip: { mode: 'index' }
          }
        }
      });
    }
  }, [coins]);

  const add = async (e) => {
    e.preventDefault();
    if (!form.symbol || !form.name) return alert('symbol and name required');
    await API('/api/coins', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ symbol: form.symbol, name: form.name, amount: Number(form.amount || 0) }) });
    setForm({ symbol: '', name: '', amount: '' });
    load();
  };

  const remove = async (id) => {
    if (!confirm('Delete?')) return;
    await API('/api/coins/' + id, { method: 'DELETE' });
    load();
  };

  return (
    <div style={{ fontFamily: 'system-ui, Arial', padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0 }}>Crypto Tracker</h1>
        <div style={{ color: '#666', fontSize: 14 }}>In-memory • Prices via CoinGecko</div>
      </header>

      <section style={{ marginTop: 18, display: 'flex', gap: 20 }}>
        <div style={{ flex: 1 }}>
          <form onSubmit={add} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
            <input placeholder="Symbol (e.g. BTC)" value={form.symbol} onChange={e => setForm({...form, symbol: e.target.value.toUpperCase()})} style={{padding:8}} />
            <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} style={{padding:8}} />
            <input placeholder="Amount" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} style={{width:100,padding:8}} />
            <button type="submit" style={{padding:'8px 12px'}}>Add</button>
          </form>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
            <button onClick={load} disabled={loading} style={{padding:'6px 10px'}}>{loading ? 'Loading...' : 'Refresh'}</button>
            <div style={{ color:'#666', fontSize:13 }}>Tip: known symbols: BTC, ETH, LTC, DOGE, ADA, SOL, DOT</div>
          </div>

          <div style={{ background: '#fff', borderRadius: 8, boxShadow: '0 6px 18px rgba(0,0,0,0.06)', padding: 12 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign:'left', color:'#333' }}><th>Symbol</th><th>Name</th><th>Amount</th><th>Price (USD)</th><th>Value (USD)</th><th>Notes</th><th></th></tr>
              </thead>
              <tbody>
                {coins.map(c => (
                  <tr key={c.id} style={{ borderTop: '1px solid #eee' }}>
                    <td style={{ padding:8 }}>{c.symbol}</td>
                    <td style={{ padding:8 }}>{c.name}</td>
                    <td style={{ padding:8 }}>{c.amount}</td>
                    <td style={{ padding:8 }}>{c.price ?? '-'}</td>
                    <td style={{ padding:8 }}>{((c.price||0)*(c.amount||0)).toFixed(2)}</td>
                    <td style={{ padding:8 }}>{c.notes || '-'}</td>
                    <td style={{ padding:8 }}><button onClick={() => remove(c.id)} style={{padding:'6px 8px'}}>Delete</button></td>
                  </tr>
                ))}
                {coins.length===0 && <tr><td colSpan="7" style={{ padding:12 }}>No coins yet</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <aside style={{ width: 360 }}>
          <div style={{ background:'#fff', borderRadius:8, boxShadow:'0 6px 18px rgba(0,0,0,0.06)', padding:12 }}>
            <h3 style={{ marginTop: 0 }}>Portfolio</h3>
            <canvas ref={chartRef} />
            <div style={{ marginTop:10, fontSize:13, color:'#666' }}>Chart shows current allocation by USD value (updated on Refresh/add/delete).</div>
          </div>
        </aside>
      </section>

      <footer style={{ marginTop: 18, color: '#666', fontSize: 13 }}>
        Note: Prices come from CoinGecko. Since storage is in-memory, server restarts clear your coins.
      </footer>
    </div>
  );
}
