import { renderCrudFormPage } from './crud-form-page';

const data = window.__MUI_PESERTA_CREATE_DATA__;

renderCrudFormPage({
    rootId: 'mui-peserta-create-root',
    data,
    title: 'Tambah Peserta',
    subtitle: 'Lengkapi data peserta untuk kebutuhan penempatan program.',
    activeNav: 'peserta',
    backHref: data.links.peserta,
    formAction: data.links.pesertaStore,
    submitLabel: 'Simpan',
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