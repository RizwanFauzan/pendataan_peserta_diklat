import { renderCrudFormPage } from './crud-form-page';

const data = window.__MUI_PENEMPATAN_CREATE_DATA__;

renderCrudFormPage({
    rootId: 'mui-penempatan-create-root',
    data,
    title: 'Tambah Penempatan Peserta',
    subtitle: 'Tentukan peserta, program, dan instruktur pendamping.',
    activeNav: 'placement',
    backHref: data.links.placement,
    formAction: data.links.placementStore,
    submitLabel: 'Simpan',
    submitDisabled: data.flags.noPeserta,
    warningText: data.flags.noPeserta
        ? 'Semua peserta sudah ditempatkan. Hapus salah satu penempatan terlebih dahulu jika ingin menambahkan penempatan baru.'
        : '',
    sections: [
        {
            title: 'Penempatan Peserta & Program',
            icon: '📍 ',
            fields: [
                {
                    name: 'id_peserta',
                    label: 'Peserta',
                    select: true,
                    options: data.options.pesertas,
                    disabled: data.flags.noPeserta,
                    hint: 'Pilih peserta yang akan ditempatkan',
                },
                {
                    name: 'id_diklat',
                    label: 'Program Diklat',
                    select: true,
                    options: data.options.programDiklats,
                    hint: 'Program yang akan diikuti peserta',
                },
                {
                    name: 'id_instruktur',
                    label: 'Instruktur',
                    select: true,
                    options: data.options.instrukturs,
                    hint: 'Instruktur pendamping peserta',
                },
            ],
        },
    ],
});
