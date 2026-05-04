@props([
    'action',
    'message' => 'Apakah Anda yakin ingin menghapus data ini?',
    'buttonClass' => 'btn btn-outline-danger btn-sm',
    'label' => 'Hapus',
])

<form action="{{ $action }}" method="POST" data-delete-confirm data-confirm-message="{{ $message }}" {{ $attributes }}>
    @csrf
    @method('DELETE')
    <button type="submit" class="{{ $buttonClass }}">{{ $label }}</button>
</form>
