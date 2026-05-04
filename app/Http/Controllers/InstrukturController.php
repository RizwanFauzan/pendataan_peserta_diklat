<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreInstrukturRequest;
use App\Http\Requests\UpdateInstrukturRequest;
use App\Models\Instruktur;
use App\Models\User;

class InstrukturController extends Controller
{
    public function __construct()
    {
        $this->authorizeResource(Instruktur::class, 'instruktur');
    }

    public function index()
    {
        $instrukturs = Instruktur::with('user')->latest('id_instruktur')->paginate(10);

        return view('instruktur.index', compact('instrukturs'));
    }

    public function create()
    {
        $users = User::where('role', 'instruktur')->orderBy('username')->get();

        return view('instruktur.create', compact('users'));
    }

    public function store(StoreInstrukturRequest $request)
    {
        $data = $request->validated();

        Instruktur::create($data);

        return redirect()->route('instruktur.index')->with('success', 'Data instruktur berhasil ditambahkan.');
    }

    public function edit(Instruktur $instruktur)
    {
        $users = User::where('role', 'instruktur')->orderBy('username')->get();

        return view('instruktur.edit', compact('instruktur', 'users'));
    }

    public function show(Instruktur $instruktur)
    {
        $instruktur->load('user');

        return view('instruktur.show', compact('instruktur'));
    }

    public function update(UpdateInstrukturRequest $request, Instruktur $instruktur)
    {
        $data = $request->validated();

        $instruktur->update($data);

        return redirect()->route('instruktur.index')->with('success', 'Data instruktur berhasil diperbarui.');
    }

    public function destroy(Instruktur $instruktur)
    {
        $instruktur->delete();

        return redirect()->route('instruktur.index')->with('success', 'Data instruktur berhasil dihapus.');
    }
}
