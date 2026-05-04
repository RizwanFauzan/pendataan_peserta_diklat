import { renderCrudFormPage } from './crud-form-page';

const data = window.__MUI_PESERTA_EDIT_DATA__;

renderCrudFormPage({
    rootId: 'mui-peserta-edit-root',
    data,
    title: 'Edit Peserta',
    subtitle: 'Perbarui informasi peserta agar data tetap akurat.',
    activeNav: 'peserta',
    backHref: data.links.peserta,
    formAction: data.links.pesertaUpdate,
    formMethod: 'PUT',
    submitLabel: 'Update',
    sections: [
        {
            title: 'Data Peserta',
            icon: '👥 ',
            fields: [
                { name: 'nama_peserta', label: 'Nama Peserta', hint: 'Nama lengkap peserta' },
                [
                    { name: 'email', label: 'Email', type: 'email', hint: 'Email aktif peserta' },
                    { name: 'no_hp', label: 'No HP', hint: 'Nomor kontak peserta' },
                ],
                { name: 'alamat', label: 'Alamat', hint: 'Alamat tempat tinggal peserta' },
                { name: 'instansi', label: 'Instansi', hint: 'Asal instansi atau organisasi peserta' },
            ],
        },
    ],
});