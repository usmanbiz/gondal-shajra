import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('admin_token', res.data.token);
      localStorage.setItem('admin_user', JSON.stringify(res.data.user));
      navigate('/admin');
    } catch {
      setError('لاگ اِن ناکام، دوبارہ کوشش کریں۔');
    }
  };

  return (
    <main className="page center">
      <form className="card form" onSubmit={submit}>
        <h2>ایڈمن لاگ اِن</h2>
        <label>ای میل</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label>پاس ورڈ</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">لاگ اِن</button>
      </form>
    </main>
  );
}
