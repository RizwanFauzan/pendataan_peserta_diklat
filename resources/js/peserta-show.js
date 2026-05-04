import { renderDetailPage } from './detail-page';

const data = window.__MUI_PESERTA_SHOW_DATA__;

renderDetailPage({
    rootId: 'mui-peserta-show-root',
    data,
    title: 'Detail Peserta',
    subtitle: 'Informasi lengkap data peserta yang tersimpan di sistem.',
    activeNav: 'peserta',
    backHref: data.links.peserta,
    badgeLabel: 'Peserta',
    badgeColor: 'primary',
    extraActions: data.user.role === 'admin' ? [{ href: `${data.links.peserta}/${data.record.id_peserta}/edit`, label: 'Edit Data' }] : [],
    sections: [
        {
            title: 'Data Peserta',
            items: [
                { label: 'Nama Peserta', value: data.record.nama_peserta },
                { label: 'Email', value: data.record.email },
                { label: 'No HP', value: data.record.no_hp },
                { label: 'Instansi', value: data.record.instansi },
                { label: 'Alamat', value: data.record.alamat },
            ],
        },
    ],
});
