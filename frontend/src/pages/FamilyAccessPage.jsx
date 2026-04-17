import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function FamilyAccessPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await api.post('/auth/verify-family-code', { code });
    if (res.data.access) {
      navigate('/dashboard');
    } else {
      setError('غلط کوڈ، دوبارہ کوشش کریں۔');
    }
  };

  return (
    <main className="page center">
      <form className="card form" onSubmit={submit}>
        <h1>گوندل جٹ خاندان شجرہ نسب</h1>
        <p>خاندانی شجرہ دیکھنے کے لیے ایکسیس کوڈ درج کریں۔</p>
        <input value={code} onChange={(e) => setCode(e.target.value)} required />
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">داخل ہوں</button>
        <a href="/admin/login">ایڈمن لاگ اِن</a>
      </form>
    </main>
  );
}
