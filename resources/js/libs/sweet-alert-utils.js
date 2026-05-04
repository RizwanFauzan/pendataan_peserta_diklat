import Swal from 'sweetalert2';

/**
 * Show logout confirmation dialog using Sweet Alert
 * @returns {Promise<void>}
 */
export async function showLogoutConfirmation() {
    const result = await Swal.fire({
        title: 'Konfirmasi Logout',
        text: 'Apakah Anda yakin ingin keluar?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d32f2f',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Ya, Logout',
        cancelButtonText: 'Batal',
        allowOutsideClick: false,
        allowEscapeKey: false,
    });

    if (result.isConfirmed) {
        const form = document.getElementById('logout-form');
        if (form) {
            form.submit();
        }
    }
}

/**
 * Show delete confirmation dialog using Sweet Alert
 * @param {string} url - The delete endpoint URL
 * @param {string} message - The confirmation message
 * @returns {Promise<void>}
 */
export async function showDeleteConfirmation(url, message) {
    const result = await Swal.fire({
        title: 'Konfirmasi Hapus',
        text: message,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d32f2f',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Ya, Hapus',
        cancelButtonText: 'Batal',
        allowOutsideClick: false,
        allowEscapeKey: false,
    });

    if (result.isConfirmed) {
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = url;
        form.innerHTML = `<input type="hidden" name="_token" value="${document.querySelector('meta[name="csrf-token"]').content}"><input type="hidden" name="_method" value="DELETE">`;
        document.body.appendChild(form);
        form.submit();
    }
}

/**
 * Show success message using Sweet Alert
 * @param {string} title - The title message
 * @param {string} message - The success message
 * @returns {Promise<void>}
 */
export async function showSuccessAlert(title, message) {
    await Swal.fire({
        title: title,
        text: message,
        icon: 'success',
        confirmButtonColor: '#1976d2',
        confirmButtonText: 'OK',
    });
}

/**
 * Show error message using Sweet Alert
 * @param {string} title - The title message
 * @param {string} message - The error message
 * @returns {Promise<void>}
 */
export async function showErrorAlert(title, message) {
    await Swal.fire({
        title: title,
        text: message,
        icon: 'error',
        confirmButtonColor: '#d32f2f',
        confirmButtonText: 'OK',
    });
}
