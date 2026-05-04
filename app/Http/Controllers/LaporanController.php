<?php

namespace App\Http\Controllers;

use App\Models\Instruktur;
use App\Models\Peserta;
use App\Models\PenempatanPeserta;
use App\Models\ProgramDiklat;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

class LaporanController extends Controller
{
    public function index(Request $request)
    {
        $filters = [
            'id_diklat' => $request->query('id_diklat'),
            'id_instruktur' => $request->query('id_instruktur'),
            'q' => $request->query('q'),
        ];

        $query = $this->buildFilteredQuery($request);

        // Untuk admin, hitung total peserta global. Untuk instruktur, gunakan peserta dari query filtered
        $user = $request->user();
        $isInstruktur = $user && $user->role === 'instruktur';
        
        $totalPesertaDitempatkan = (clone $query)->distinct('id_peserta')->count('id_peserta');
        $totalPesertaBelumDitempatkan = $isInstruktur ? 0 : Peserta::count() - PenempatanPeserta::distinct('id_peserta')->count('id_peserta');

        $summary = [
            'total_penempatan' => (clone $query)->count(),
            'total_peserta_ditempatkan' => $totalPesertaDitempatkan,
            'total_peserta_belum_ditempatkan' => $totalPesertaBelumDitempatkan,
            'total_instruktur_aktif' => (clone $query)->distinct('id_instruktur')->count('id_instruktur'),
            'total_program_aktif' => (clone $query)->distinct('id_diklat')->count('id_diklat'),
        ];

        $byProgram = (clone $query)
            ->get()
            ->groupBy('id_diklat')
            ->map(function ($rows) {
                return [
                    'label' => $rows->first()?->programDiklat?->nama_diklat ?? 'Tanpa Program',
                    'total' => $rows->count(),
                ];
            })
            ->sortByDesc('total')
            ->values();

        $byInstruktur = (clone $query)
            ->get()
            ->groupBy('id_instruktur')
            ->map(function ($rows) {
                return [
                    'label' => $rows->first()?->instruktur?->nama_instruktur ?? 'Tanpa Instruktur',
                    'total' => $rows->count(),
                ];
            })
            ->sortByDesc('total')
            ->values();

        $penempatans = $query->latest('id_penempatan')->paginate(10)->withQueryString();

        $programDiklats = ProgramDiklat::orderBy('nama_diklat')->get();
        $instrukturs = $this->allowedInstrukturs($request);

        return view('laporan.index', compact('penempatans', 'programDiklats', 'instrukturs', 'filters', 'summary', 'byProgram', 'byInstruktur'));
    }

    public function exportCsv(Request $request): StreamedResponse
    {
        $query = $this->buildFilteredQuery($request);

        $filename = 'laporan-penempatan-'.date('Ymd-His').'.csv';

        return response()->streamDownload(function () use ($query) {
            $handle = fopen('php://output', 'w');

            fputcsv($handle, ['Nama Peserta', 'Email Peserta', 'Program Diklat', 'Instruktur']);

            $query->orderBy('id_penempatan')->chunk(200, function ($rows) use ($handle) {
                foreach ($rows as $item) {
                    fputcsv($handle, [
                        $item->peserta?->nama_peserta,
                        $item->peserta?->email,
                        $item->programDiklat?->nama_diklat,
                        $item->instruktur?->nama_instruktur,
                    ]);
                }
            });

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }

    private function applyRoleScope($query, Request $request): void
    {
        $user = $request->user();

        if ($user && $user->role === 'instruktur') {
            $instruktur = Instruktur::where('id_user', $user->id)->first();
            $instrukturId = $instruktur?->id_instruktur ?? 0;
            $query->where('id_instruktur', $instrukturId);
        }
    }

    private function buildFilteredQuery(Request $request): Builder
    {
        $query = PenempatanPeserta::query()->with(['peserta', 'programDiklat', 'instruktur']);

        $this->applyRoleScope($query, $request);

        if ($request->filled('id_diklat')) {
            $query->where('id_diklat', $request->query('id_diklat'));
        }

        if ($request->filled('id_instruktur')) {
            $query->where('id_instruktur', $request->query('id_instruktur'));
        }

        if ($request->filled('q')) {
            $q = (string) $request->query('q');
            $query->whereHas('peserta', function ($inner) use ($q) {
                $inner->where('nama_peserta', 'like', '%'.$q.'%');
            });
        }

        return $query;
    }

    private function allowedInstrukturs(Request $request)
    {
        $user = $request->user();

        if ($user && $user->role === 'instruktur') {
            return Instruktur::where('id_user', $user->id)->orderBy('nama_instruktur')->get();
        }

        return Instruktur::orderBy('nama_instruktur')->get();
    }
}
