<?php

namespace App\Http\Controllers;

use App\Models\Laporan;
use Illuminate\Http\Request;

class LaporanController extends Controller
{
    public function index()
    {
        return response()->json([
            'data' => Laporan::latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'nullable|string',
            'nama_pelapor' => 'nullable|string',
            'lokasi' => 'required|string',
            'kategori' => 'required|string',
            'deskripsi' => 'required|string',
        ]);

        $laporan = Laporan::create([
            'user_id' => auth()->id() ?? \App\Models\User::where('email', 'siswa@beringin.com')->value('id'),
            'nama' => $request->nama_pelapor
                ?? $request->nama
                ?? 'Anonim',
            'lokasi' => $request->lokasi,
            'kategori' => $request->kategori,
            'deskripsi' => $request->deskripsi,
            'status' => 'Menunggu',
        ]);

        return response()->json([
            'message' => 'Laporan berhasil dibuat',
            'data' => $laporan
        ], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        if (!$request->user()) {
            return response()->json([
                'message' => 'Silakan login'
            ], 401);
        }

        if ($request->user()->role !== 'petugas') {
            return response()->json([
                'message' => 'Hanya petugas yang boleh mengubah status'
            ], 403);
        }

        $request->validate([
            'status' => 'required|in:Menunggu,Sedang Diproses,Selesai'
        ]);

        $laporan = Laporan::findOrFail($id);
        $laporan->status = $request->status;
        $laporan->save();

        return response()->json([
            'message' => 'Status laporan berhasil diubah',
            'data' => $laporan
        ]);
    }
}