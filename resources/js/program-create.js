import { renderCrudFormPage } from './crud-form-page';

const data = window.__MUI_PROGRAM_CREATE_DATA__;

renderCrudFormPage({
    rootId: 'mui-program-create-root',
    data,
    title: 'Tambah Program Diklat',
    subtitle: 'Isi detail periode pelatihan dengan tanggal yang valid.',
    activeNav: 'programDiklat',
    backHref: data.links.programDiklat,
    formAction: data.links.programStore,
    submitLabel: 'Simpan',
    sections: [
        {
            title: 'Informasi Program',
            icon: '📖 ',
            fields: [
                { name: 'nama_diklat', label: 'Nama Diklat', hint: 'Masukkan nama program pelatihan' },
            ],
        },
        {
            title: 'Jadwal Pelatihan',
            icon: '📅 ',
            fields: [
                [
                    { name: 'tanggal_mulai', label: 'Tanggal Mulai', type: 'date' },
                    { name: 'tanggal_selesai', label: 'Tanggal Selesai', type: 'date' },
                ],
            ],
        },
    ],
});
