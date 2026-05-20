import React, { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('eve.holt@reqres.in');
  const [password, setPassword] = useState('cityslicka');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'reqres-free-v1',
        },
        body: JSON.stringify({ 
          email, 
          password
        }),
      });

      const data = await response.json();

      if (response.ok && data.token) {

        localStorage.setItem('token', data.token);
        setToken(data.token);
        setMessage('✅ Вход успешен! Токен сохранен.'); 
      } else {
        setMessage('❌ Ошибка входа: ' + (data.error || 'Неизвестная ошибка'));
      }
    } catch (error) {
      setMessage('❌ Ошибка сети: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
    setMessage('');
  };

  return (
    <div className="App">
      <div className="login-container">
        <h1>Форма входа</h1>

        {token ? (
          <div className="token-display">
            <h2>✅ Вы вошли</h2>
            <p>
              <strong>Токен:</strong>
            </p>
            <p className="token-value">{token}</p>
            <button onClick={handleLogout} className="logout-btn">
              Выход
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Пароль:</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Загрузка...' : 'Войти'}
            </button>
          </form>
        )}

        {message && <p className={`message ${message.includes('✅') ? 'success' : 'error'}`}>{message}</p>}
      </div>
    </div>
  );
}

export default App;
