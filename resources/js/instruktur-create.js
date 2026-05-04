import { renderCrudFormPage } from './crud-form-page';

const data = window.__MUI_INSTRUKTUR_CREATE_DATA__;

renderCrudFormPage({
    rootId: 'mui-instruktur-create-root',
    data,
    title: 'Tambah Instruktur',
    subtitle: 'Hubungkan instruktur dengan akun pengguna yang tersedia.',
    activeNav: 'trainer',
    backHref: data.links.trainer,
    formAction: data.links.trainerStore,
    submitLabel: 'Simpan',
    sections: [
        {
            title: 'Akun Pengguna',
            icon: '👤 ',
            fields: [
                {
                    name: 'id_user',
                    label: 'User Instruktur',
                    select: true,
                    options: data.options.users,
                    hint: 'Pilih akun pengguna yang akan dijadikan instruktur',
                },
            ],
        },
        {
            title: 'Data Pribadi',
            icon: '📋 ',
            fields: [
                { name: 'nama_instruktur', label: 'Nama Lengkap', hint: 'Nama instruktur sesuai identitas' },
                [
                    { name: 'email', label: 'Email', type: 'email', hint: 'Email kontak untuk komunikasi' },
                    { name: 'no_hp', label: 'No HP', hint: 'Nomor telepon instruktur' },
                ],
                { name: 'alamat', label: 'Alamat', hint: 'Alamat tempat tinggal' },
            ],
        },
    ],
});
