import * as XLSX from 'xlsx';

function normalizeKey(key) {
    return String(key)
        .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
        .toLowerCase();
}

function getValueByPath(row, path) {
    if (!row || !path) {
        return '';
    }

    return String(path)
        .split('.')
        .reduce((value, segment) => (value != null ? value[segment] : undefined), row) ?? '';
}

function getExportValue(row, col) {
    if (!row) {
        return '';
    }

    if (col in row && row[col] != null) {
        return row[col];
    }

    const normalizedCol = normalizeKey(col);

    if (normalizedCol in row && row[normalizedCol] != null) {
        return row[normalizedCol];
    }

    const camelCol = normalizedCol.replace(/_([a-z0-9])/g, (_, char) => char.toUpperCase());
    if (camelCol in row && row[camelCol] != null) {
        return row[camelCol];
    }

    const nestedCandidates = [
        col,
        normalizedCol,
        camelCol,
        `peserta.${normalizedCol}`,
        `peserta.${camelCol}`,
        `programDiklat.${normalizedCol}`,
        `programDiklat.${camelCol}`,
        `program_diklat.${normalizedCol}`,
        `program_diklat.${camelCol}`,
        `instruktur.${normalizedCol}`,
        `instruktur.${camelCol}`,
    ];

    for (const candidate of nestedCandidates) {
        const value = getValueByPath(row, candidate);
        if (value !== '') {
            return value;
        }
    }

    return '';
}

/**
 * Export data to CSV file
 * @param {Array} data - Array of objects to export
 * @param {string} filename - Output filename without extension
 * @param {Array} headers - Optional custom headers (property names)
 */
export function exportToCSV(data, filename = 'data', headers = null) {
    if (!data || data.length === 0) {
        alert('Tidak ada data untuk diexport');
        return;
    }

    // Get headers from first object if not provided
    const cols = headers || Object.keys(data[0]);
    
    // Create CSV content
    const csvContent = [
        cols.join(','),
        ...data.map(row => cols.map(col => {
            const value = getExportValue(row, col);
            // Escape quotes and wrap in quotes if contains comma
            const escaped = String(value).replace(/"/g, '""');
            return escaped.includes(',') ? `"${escaped}"` : escaped;
        }).join(','))
    ].join('\n');

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

/**
 * Export data to Excel file
 * @param {Array} data - Array of objects to export
 * @param {string} filename - Output filename without extension
 * @param {string} sheetName - Name of the Excel sheet
 * @param {Array} headers - Optional custom headers (property names)
 */
export function exportToExcel(data, filename = 'data', sheetName = 'Sheet1', headers = null) {
    if (!data || data.length === 0) {
        alert('Tidak ada data untuk diexport');
        return;
    }

    // Get headers from first object if not provided
    const cols = headers || Object.keys(data[0]);
    
    // Transform data
    const transformedData = [
        cols, // Header row
        ...data.map(row => cols.map(col => getExportValue(row, col)))
    ];

    // Create worksheet
    const ws = XLSX.utils.aoa_to_sheet(transformedData);
    
    // Auto-size columns
    const colWidths = cols.map((col, idx) => {
        const maxLength = Math.max(
            col.length,
            ...data.map(row => String(getExportValue(row, col)).length)
        );
        return { wch: Math.min(maxLength + 2, 50) };
    });
    ws['!cols'] = colWidths;

    // Create workbook
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, sheetName);

    // Generate Excel file
    XLSX.writeFile(wb, `${filename}-${new Date().toISOString().split('T')[0]}.xlsx`);
}

/**
 * Export table data from DOM elements
 * @param {HTMLElement} tableElement - The table element
 * @param {string} filename - Output filename
 * @return {Object} {rows, headers}
 */
export function extractTableData(tableElement) {
    const headers = [];
    const rows = [];

    // Extract headers
    const headerCells = tableElement.querySelectorAll('thead th');
    headerCells.forEach(cell => {
        const text = cell.textContent?.trim();
        if (text && text !== 'Aksi') { // Skip action column
            headers.push(text);
        }
    });

    // Extract rows
    const bodyRows = tableElement.querySelectorAll('tbody tr');
    bodyRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const rowData = {};
        
        let headerIdx = 0;
        for (let i = 0; i < cells.length; i++) {
            const cell = cells[i];
            // Skip action column (last column)
            if (!cell.nextElementSibling || cell.nextElementSibling.querySelector('button')) {
                continue;
            }
            if (headerIdx < headers.length) {
                rowData[headers[headerIdx]] = cell.textContent?.trim() || '';
                headerIdx++;
            }
        }
        
        if (Object.keys(rowData).length > 0) {
            rows.push(rowData);
        }
    });

    return { headers, rows };
}

/**
 * Format header name for display
 * @param {string} header - Raw header text
 * @return {string} Formatted header
 */
export function formatHeaderName(header) {
    return header
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, str => str.toUpperCase())
        .trim();
}
