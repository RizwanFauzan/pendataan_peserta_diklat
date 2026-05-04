import { renderCrudFormPage } from './crud-form-page';

const data = window.__MUI_INSTRUKTUR_EDIT_DATA__;

renderCrudFormPage({
    rootId: 'mui-instruktur-edit-root',
    data,
    title: 'Edit Instruktur',
    subtitle: 'Perbarui detail instruktur dan akun terhubung.',
    activeNav: 'trainer',
    backHref: data.links.trainer,
    formAction: data.links.trainerUpdate,
    formMethod: 'PUT',
    submitLabel: 'Update',
    fields: [
        {
            name: 'id_user',
            label: 'User Instruktur',
            select: true,
            options: data.options.users,
        },
        { name: 'nama_instruktur', label: 'Nama Instruktur' },
        [
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'no_hp', label: 'No HP' },
        ],
        { name: 'alamat', label: 'Alamat' },
    ],
});
