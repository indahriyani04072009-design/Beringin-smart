import React, {
  useContext,
  useState,
} from 'react';

import {
  IonPage,
  IonContent,
  IonButton,
  IonSpinner,
} from '@ionic/react';

import { useNavigate } from 'react-router-dom';

import {
  LaporanContext,
} from '../context/LaporanContext';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const {
    laporanList,
    tambahLaporan,
    refreshLaporan,
  } = useContext(LaporanContext);

  const role = localStorage.getItem('role');
  const isPetugas = role === 'petugas';

  const [lokasi, setLokasi] = useState('');
  const [kategori, setKategori] = useState('');
  const [deskripsi, setDeskripsi] = useState('');

  const [loading, setLoading] = useState(false);
  const [pesan, setPesan] = useState('');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');

    navigate('/login', { replace: true });
  };

  const kirimLaporan = async (
    event: React.FormEvent
  ) => {
    event.preventDefault();

    setLoading(true);
    setPesan('');

    const berhasil = await tambahLaporan({
      lokasi,
      kategori,
      deskripsi,
    });

    setLoading(false);

    if (berhasil) {
      setPesan('Pengaduan berhasil dikirim!');
      setLokasi('');
      setKategori('');
      setDeskripsi('');
    } else {
      setPesan('Pengaduan gagal dikirim.');
    }
  };

  const muatLaporan = () => {
    refreshLaporan();
  };

  return (
    <IonPage>
      <IonContent fullscreen>
        <div className="home-wrapper">

          <header className="home-header">
            <div>
              <h1>Beringin Smart 🌸</h1>
              <p>
                {isPetugas
                  ? 'Dashboard Petugas'
                  : 'Dashboard Siswa'}
              </p>
            </div>

            <IonButton
              size="small"
              fill="outline"
              onClick={logout}
            >
              Logout
            </IonButton>
          </header>

          {!isPetugas && (
            <section className="home-card">
              <h2>Tambah Pengaduan</h2>

              <form onSubmit={kirimLaporan}>
                <label>Lokasi</label>

                <input
                  value={lokasi}
                  onChange={(event) =>
                    setLokasi(event.target.value)
                  }
                  placeholder="Contoh: Ruang kelas"
                  required
                />

                <label>Kategori</label>

                <select
                  value={kategori}
                  onChange={(event) =>
                    setKategori(event.target.value)
                  }
                  required
                >
                  <option value="">
                    Pilih kategori
                  </option>
                  <option value="Fasilitas">
                    Fasilitas
                  </option>
                  <option value="Kebersihan">
                    Kebersihan
                  </option>
                  <option value="Keamanan">
                    Keamanan
                  </option>
                  <option value="Lainnya">
                    Lainnya
                  </option>
                </select>

                <label>Deskripsi</label>

                <textarea
                  value={deskripsi}
                  onChange={(event) =>
                    setDeskripsi(event.target.value)
                  }
                  placeholder="Jelaskan pengaduan..."
                  rows={4}
                  required
                />

                <IonButton
                  type="submit"
                  expand="block"
                  disabled={loading}
                >
                  {loading ? (
                    <IonSpinner name="crescent" />
                  ) : (
                    'Kirim Pengaduan'
                  )}
                </IonButton>
              </form>

              {pesan && (
                <p className="home-message">
                  {pesan}
                </p>
              )}
            </section>
          )}

          <section className="home-card">
            <div className="list-heading">
              <h2>
                {isPetugas
                  ? 'Daftar Semua Laporan'
                  : 'Laporan Saya'}
              </h2>

              <IonButton
                size="small"
                fill="clear"
                onClick={muatLaporan}
              >
                Refresh
              </IonButton>
            </div>

            {laporanList.length === 0 ? (
              <p>Belum ada laporan.</p>
            ) : (
              laporanList.map((laporan) => (
                <div
                  className="laporan-item"
                  key={laporan.id}
                  onClick={() =>
                    navigate(`/detail/${laporan.id}`)
                  }
                >
                  <h3>{laporan.kategori}</h3>

                  <p>{laporan.lokasi}</p>

                  <span>
                    Status: {laporan.status}
                  </span>
                </div>
              ))
            )}
          </section>

        </div>

        <style>{`
          .home-wrapper {
            min-height: 100%;
            padding: 20px;
            background: #fff7fc;
          }

          .home-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-bottom: 20px;
          }

          .home-header h1 {
            color: #79516e;
            font-size: 23px;
            font-weight: bold;
            margin-bottom: 5px;
          }

          .home-header p {
            color: #a18ba0;
            margin-top: 0;
          }

          .home-card {
            background: white;
            padding: 20px;
            border-radius: 22px;
            margin-bottom: 20px;
            box-shadow: 0 6px 20px #eeddea;
          }

          .home-card h2 {
            color: #79516e;
            font-size: 19px;
          }

          .home-card label {
            display: block;
            margin: 14px 0 7px;
            color: #79516e;
            font-weight: 600;
          }

          .home-card input,
          .home-card select,
          .home-card textarea {
            width: 100%;
            box-sizing: border-box;
            padding: 12px;
            border: 1px solid #ead9e7;
            border-radius: 12px;
            background: #fffafd;
            color: #5c4658;
            font-size: 15px;
          }

          .home-card textarea {
            resize: vertical;
          }

          .home-card ion-button {
            --background: #c99ac0;
            --border-radius: 12px;
            margin-top: 16px;
          }

          .home-message {
            color: #79516e;
            text-align: center;
          }

          .list-heading {
            display: flex;
            align-items: center;
            justify-content: space-between;
          }

          .laporan-item {
            padding: 14px;
            margin-top: 12px;
            border-radius: 15px;
            background: #fff7fc;
            border: 1px solid #f0dfed;
            cursor: pointer;
          }

          .laporan-item h3 {
            color: #79516e;
            margin: 0 0 8px;
          }

          .laporan-item p {
            color: #8c7889;
            margin: 5px 0;
          }

          .laporan-item span {
            color: #a17b9a;
            font-size: 13px;
          }
        `}</style>
      </IonContent>
    </IonPage>
  );
};

export default Home;