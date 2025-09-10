import React, { useState } from 'react';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';

export default function App(){
  const [longUrl, setLongUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`${API_BASE}/api/shorten`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ longUrl })
      });
      const data = await res.json();
      if (res.ok) setResult(data);
      else setResult({ error: data.error || 'Error' });
    } catch (err) {
      setResult({ error: 'Network error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{fontFamily:'sans-serif', maxWidth:800, margin:'40px auto', padding:20}}>
      <h1>URL Shortener</h1>
      <form onSubmit={submit} style={{display:'flex', gap:10, marginBottom:20}}>
        <input
          placeholder="https://www.example.com/very/long/url"
          value={longUrl}
          onChange={(e)=>setLongUrl(e.target.value)}
          style={{flex:1, padding:10}}
        />
        <button type="submit" disabled={loading} style={{padding:'10px 16px'}}>Shorten</button>
      </form>

      {loading && <div>Working…</div>}

      {result && result.shortUrl && (
        <div>
          <strong>Short URL:</strong>
          <div style={{marginTop:8}}>
            <a href={result.shortUrl} target="_blank" rel="noreferrer">{result.shortUrl}</a>
          </div>
        </div>
      )}

      {result && result.error && <div style={{color:'red'}}>{result.error}</div>}

      <hr style={{margin:'24px 0'}} />

      <h2>Admin</h2>
      <Admin />
    </div>
  );
}

function Admin(){
  const [adminKey, setAdminKey] = useState('');
  const [list, setList] = useState(null);
  const [err, setErr] = useState(null);

  const load = async () => {
    setErr(null);
    setList(null);
    try {
      const res = await fetch(`${process.env.REACT_APP_API_BASE || 'http://localhost:5000'}/api/list`, {
        headers: { 'x-admin-key': adminKey }
      });
      const data = await res.json();
      if (res.ok) setList(data);
      else setErr(data.error || 'Unauthorized');
    } catch (e){
      setErr('Network error');
    }
  };

  return (
    <div>
      <div style={{display:'flex', gap:8}}>
        <input placeholder="Admin key" value={adminKey} onChange={(e)=>setAdminKey(e.target.value)} />
        <button onClick={load}>Load</button>
      </div>
      {err && <div style={{color:'red'}}>{err}</div>}
      {list && (
        <table style={{width:'100%', marginTop:12, borderCollapse:'collapse'}}>
          <thead>
            <tr><th style={{textAlign:'left'}}>Short</th><th>Long URL</th><th>Visits</th><th>Last Visited</th></tr>
          </thead>
          <tbody>
            {list.map(item => (
              <tr key={item._id}>
                <td>{(process.env.REACT_APP_API_BASE || 'http://localhost:5000') + '/' + item.shortCode}</td>
                <td style={{maxWidth:400, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{item.longUrl}</td>
                <td style={{textAlign:'center'}}>{item.visits}</td>
                <td style={{textAlign:'center'}}>{item.lastVisitedAt ? new Date(item.lastVisitedAt).toLocaleString() : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
