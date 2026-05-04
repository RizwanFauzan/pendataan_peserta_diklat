import { renderCrudFormPage } from './crud-form-page';

const data = window.__MUI_PENEMPATAN_EDIT_DATA__;

renderCrudFormPage({
    rootId: 'mui-penempatan-edit-root',
    data,
    title: 'Edit Penempatan Peserta',
    subtitle: 'Sesuaikan hubungan peserta dengan program dan instruktur.',
    activeNav: 'placement',
    backHref: data.links.placement,
    formAction: data.links.placementUpdate,
    formMethod: 'PUT',
    submitLabel: 'Update',
    fields: [
        {
            name: 'id_peserta',
            label: 'Peserta',
            select: true,
            options: data.options.pesertas,
        },
        {
            name: 'id_diklat',
            label: 'Program Diklat',
            select: true,
            options: data.options.programDiklats,
        },
        {
            name: 'id_instruktur',
            label: 'Instruktur',
            select: true,
            options: data.options.instrukturs,
        },
    ],
});
