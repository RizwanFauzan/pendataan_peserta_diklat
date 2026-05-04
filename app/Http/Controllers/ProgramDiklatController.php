<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProgramDiklatRequest;
use App\Http\Requests\UpdateProgramDiklatRequest;
use App\Models\ProgramDiklat;

class ProgramDiklatController extends Controller
{
    public function __construct()
    {
        $this->authorizeResource(ProgramDiklat::class, 'program_diklat');
    }

    public function index()
    {
        $programDiklats = ProgramDiklat::latest('id_diklat')->paginate(10);

        return view('program_diklat.index', compact('programDiklats'));
    }

    public function create()
    {
        return view('program_diklat.create');
    }

    public function store(StoreProgramDiklatRequest $request)
    {
        $data = $request->validated();

        ProgramDiklat::create($data);

        return redirect()->route('program-diklat.index')->with('success', 'Program diklat berhasil ditambahkan.');
    }

    public function edit(ProgramDiklat $program_diklat)
    {
        return view('program_diklat.edit', ['programDiklat' => $program_diklat]);
    }

    public function update(UpdateProgramDiklatRequest $request, ProgramDiklat $program_diklat)
    {
        $data = $request->validated();

        $program_diklat->update($data);

        return redirect()->route('program-diklat.index')->with('success', 'Program diklat berhasil diperbarui.');
    }

    public function destroy(ProgramDiklat $program_diklat)
    {
        $program_diklat->delete();

        return redirect()->route('program-diklat.index')->with('success', 'Program diklat berhasil dihapus.');
    }
}
