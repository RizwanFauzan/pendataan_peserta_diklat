<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePenempatanRequest;
use App\Http\Requests\UpdatePenempatanRequest;
use App\Models\PenempatanPeserta;
use App\Services\PenempatanService;

class PenempatanPesertaController extends Controller
{
    public function __construct(private readonly PenempatanService $penempatanService)
    {
        $this->authorizeResource(PenempatanPeserta::class, 'penempatan');
    }

    public function index()
    {
        $penempatans = $this->penempatanService->paginateWithRelations(10);

        return view('penempatan.index', compact('penempatans'));
    }

    public function create()
    {
        $data = $this->penempatanService->getCreateFormData();

        return view('penempatan.create', $data);
    }

    public function store(StorePenempatanRequest $request)
    {
        $data = $request->validated();

        $this->penempatanService->create($data);

        return redirect()->route('penempatan.index')->with('success', 'Penempatan peserta berhasil ditambahkan.');
    }

    public function edit(PenempatanPeserta $penempatan)
    {
        $data = $this->penempatanService->getEditFormData($penempatan);
        $data['penempatan'] = $penempatan;

        return view('penempatan.edit', $data);
    }

    public function update(UpdatePenempatanRequest $request, PenempatanPeserta $penempatan)
    {
        $data = $request->validated();

        $this->penempatanService->update($penempatan, $data);

        return redirect()->route('penempatan.index')->with('success', 'Penempatan peserta berhasil diperbarui.');
    }

    public function destroy(PenempatanPeserta $penempatan)
    {
        $this->penempatanService->delete($penempatan);

        return redirect()->route('penempatan.index')->with('success', 'Penempatan peserta berhasil dihapus.');
    }
}
