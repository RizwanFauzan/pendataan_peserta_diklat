import { renderDetailPage } from './detail-page';

const data = window.__MUI_INSTRUKTUR_SHOW_DATA__;

renderDetailPage({
    rootId: 'mui-instruktur-show-root',
    data,
    title: 'Detail Instruktur',
    subtitle: 'Informasi lengkap instruktur beserta akun pengguna terkait.',
    activeNav: 'trainer',
    backHref: data.links.trainer,
    badgeLabel: 'Instruktur',
    badgeColor: 'warning',
    extraActions: data.user.role === 'admin' ? [{ href: `${data.links.trainer}/${data.record.id_instruktur}/edit`, label: 'Edit Data' }] : [],
    sections: [
        {
            title: 'Akun Pengguna',
            items: [
                { label: 'Username User', value: data.record.user_username },
                { label: 'Email User', value: data.record.user_email },
            ],
        },
        {
            title: 'Data Instruktur',
            items: [
                { label: 'Nama Instruktur', value: data.record.nama_instruktur },
                { label: 'Email', value: data.record.email },
                { label: 'No HP', value: data.record.no_hp },
                { label: 'Alamat', value: data.record.alamat },
            ],
        },
    ],
});
