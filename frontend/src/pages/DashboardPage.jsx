import TreePanel from '../components/TreePanel';

export default function DashboardPage() {
  return (
    <main className="page">
      <header className="header">
        <h1>شجرہ نسب ڈیش بورڈ</h1>
        <a className="btn secondary" href="/admin/login">ایڈمن</a>
      </header>
      <TreePanel />
    </main>
  );
}
