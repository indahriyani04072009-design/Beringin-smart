import React, { useContext, useState } from 'react';
import {
  IonPage,
  IonContent,
  IonButton,
  IonSpinner,
} from '@ionic/react';

import { useNavigate, useParams } from 'react-router-dom';
import { LaporanContext } from '../context/LaporanContext';

const Detail: React.FC = () => {
  const navigate = useNavigate();
  const params = useParams();
  const id = params.id ?? '';

  const {
    getLaporanById,
    ubahStatusLaporan,
    refreshLaporan,
  } = useContext(LaporanContext);

  const laporan = getLaporanById(id);

  const role = localStorage.getItem('role');
  const isPetugas = role === 'petugas';

  const [loading, setLoading] = useState(false);
  const [pesan, setPesan] = useState('');

  const tandaiSelesai = async () => {
    if (!id) return;

    setLoading(true);
    setPesan('');

    const berhasil = await ubahStatusLaporan(id, 'Selesai');

    setLoading(false);

    if (berhasil) {
      await refreshLaporan();
      setPesan('Laporan berhasil diselesaikan.');
    } else {
      setPesan('Gagal mengubah status laporan.');
    }
  };

  if (!laporan) {
    return (
      <IonPage>
        <IonContent fullscreen>
          <div style={{ padding: 20 }}>
            <h2>Laporan belum ditemukan</h2>
            <IonButton onClick={() => navigate('/home')}>
              Kembali
            </IonButton>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonContent fullscreen>
        <div style={{
          padding: 20,
          minHeight: '100%',
          background: '#fff7fc',
        }}>
          <IonButton
            fill="clear"
            onClick={() => navigate('/home')}
          >
            ← Kembali
          </IonButton>

          <div style={{
            background: 'white',
            padding: 22,
            borderRadius: 20,
            marginTop: 12,
          }}>
            <h1 style={{ color: '#79516e' }}>
              Detail Pengaduan
            </h1>

            <p><strong>Nama Pelapor:</strong> {laporan.nama}</p>
            <p><strong>Lokasi:</strong> {laporan.lokasi}</p>
            <p><strong>Kategori:</strong> {laporan.kategori}</p>
            <p><strong>Deskripsi:</strong> {laporan.deskripsi}</p>
            <p><strong>Tanggal:</strong> {laporan.tanggal}</p>
            <p><strong>Status:</strong> {laporan.status}</p>

            {isPetugas && (
              <IonButton
                expand="block"
                disabled={loading || laporan.status === 'Selesai'}
                onClick={tandaiSelesai}
              >
                {loading ? (
                  <IonSpinner name="crescent" />
                ) : laporan.status === 'Selesai' ? (
                  'Laporan Sudah Selesai'
                ) : (
                  'Tandai Laporan Selesai'
                )}
              </IonButton>
            )}

            {pesan && <p>{pesan}</p>}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Detail;