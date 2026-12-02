import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonButton,
  IonSpinner,
} from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [pesan, setPesan] = useState('');

  const handleLogin = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();
    setLoading(true);
    setPesan('');

    try {
      const response = await api.post('/login', {
        email: email.trim(),
        password,
      });

      const result = response.data;
      const data = result.data || result;

      const token =
        data.token || data.access_token;

      const user =
        data.user || result.user || {};

      const role =
        user.role || data.role || result.role;

      if (!token) {
        setPesan('Token login tidak ditemukan.');
        return;
      }

      if (!role) {
        setPesan('Role akun tidak ditemukan.');
        return;
      }

      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      localStorage.setItem(
        'user',
        JSON.stringify(user)
      );

      navigate('/home', { replace: true });

    } catch (error: any) {
      setPesan(
        error.response?.data?.message ||
        'Email atau password salah.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen>
        <div className="login-wrapper">
          <div className="login-card">
            <div className="login-flower">🌸</div>

            <h1>Beringin Smart</h1>

            <p>
              Sistem Pengaduan Sekolah
            </p>

            <form onSubmit={handleLogin}>
              <label>Email</label>

              <input
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="Masukkan email"
                required
              />

              <label>Password</label>

              <input
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="Masukkan password"
                required
              />

              {pesan && (
                <div className="login-error">
                  {pesan}
                </div>
              )}

              <IonButton
                type="submit"
                expand="block"
                disabled={loading}
                className="login-button"
              >
                {loading ? (
                  <IonSpinner name="crescent" />
                ) : (
                  'Masuk'
                )}
              </IonButton>
            </form>

            <div className="login-footer">
              PWEB XII PPLG
            </div>
          </div>
        </div>

        <style>{`
          .login-wrapper {
            min-height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            background: #fff5fb;
          }

          .login-card {
            width: 100%;
            max-width: 390px;
            padding: 30px 24px;
            border-radius: 28px;
            background: white;
            box-shadow: 0 10px 30px #e8cde0;
            text-align: center;
          }

          .login-flower {
            font-size: 48px;
          }

          .login-card h1 {
            color: #79516e;
            font-size: 28px;
            font-weight: bold;
          }

          .login-card p {
            color: #a18ba0;
            margin-bottom: 25px;
          }

          .login-card label {
            display: block;
            text-align: left;
            margin: 16px 0 8px;
            color: #79516e;
            font-weight: 600;
          }

          .login-card input {
            width: 100%;
            box-sizing: border-box;
            padding: 14px;
            border: 1px solid #e8d6e5;
            border-radius: 14px;
            background: #fffafd;
            color: #5c4658;
            font-size: 15px;
          }

          .login-button {
            margin-top: 24px;
            --background: #c99ac0;
            --border-radius: 14px;
            height: 48px;
            font-weight: bold;
          }

          .login-error {
            margin-top: 12px;
            padding: 10px;
            border-radius: 12px;
            background: #fff0f0;
            color: #b54444;
          }

          .login-footer {
            margin-top: 24px;
            color: #b4a1b0;
            font-size: 12px;
          }
        `}</style>
      </IonContent>
    </IonPage>
  );
};

export default Login;