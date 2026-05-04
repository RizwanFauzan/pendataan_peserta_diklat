import { renderCrudFormPage } from './crud-form-page';

const data = window.__MUI_PROGRAM_EDIT_DATA__;

renderCrudFormPage({
    rootId: 'mui-program-edit-root',
    data,
    title: 'Edit Program Diklat',
    subtitle: 'Perbarui informasi program sesuai jadwal terbaru.',
    activeNav: 'programDiklat',
    backHref: data.links.programDiklat,
    formAction: data.links.programUpdate,
    formMethod: 'PUT',
    submitLabel: 'Update',
    fields: [
        { name: 'nama_diklat', label: 'Nama Diklat' },
        [
            { name: 'tanggal_mulai', label: 'Tanggal Mulai', type: 'date' },
            { name: 'tanggal_selesai', label: 'Tanggal Selesai', type: 'date' },
        ],
    ],
});
