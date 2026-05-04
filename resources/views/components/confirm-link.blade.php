@props([
    'href' => '#',
    'title' => 'Konfirmasi Aksi',
    'message' => 'Apakah Anda yakin ingin melanjutkan aksi ini?',
    'buttonText' => 'Lanjutkan',
    'buttonClass' => 'btn-primary',
])

<a
    href="{{ $href }}"
    data-confirm-link
    data-confirm-title="{{ $title }}"
    data-confirm-message="{{ $message }}"
    data-confirm-button-text="{{ $buttonText }}"
    data-confirm-button-class="{{ $buttonClass }}"
    {{ $attributes }}
>
    {{ $slot }}
</a>
