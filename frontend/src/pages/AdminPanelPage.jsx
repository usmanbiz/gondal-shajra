import { useState } from 'react';
import api, { getAuthHeader } from '../services/api';

export default function AdminPanelPage() {
  const [form, setForm] = useState({ name: '', gender: 'male' });
  const [status, setStatus] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setStatus('');
    await api.post('/person', form, { headers: getAuthHeader() });
    setStatus('فرد شامل ہوگیا۔');
    setForm({ name: '', gender: 'male' });
  };

  return (
    <main className="page center">
      <form className="card form" onSubmit={submit}>
        <h2>ایڈمن پینل</h2>
        <label>نام</label>
        <input value={form.name} onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))} required />
        <label>جنس</label>
        <select value={form.gender} onChange={(e) => setForm((s) => ({ ...s, gender: e.target.value }))}>
          <option value="male">مرد</option>
          <option value="female">عورت</option>
          <option value="other">دیگر</option>
        </select>
        {status && <p>{status}</p>}
        <button className="btn" type="submit">فرد شامل کریں</button>
      </form>
    </main>
  );
}
