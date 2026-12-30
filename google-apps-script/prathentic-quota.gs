/**
 * GOOGLE APPS SCRIPT — API KUOTA REAL-TIME PRATHENTIC
 * ---------------------------------------------------------------------------
 * Cara Pasang:
 * 1. Buka Google Form Prathentic -> tab "Responses" -> klik "Link to Sheets"
 *    (buka Google Sheet hasil respon form tersebut).
 * 2. Di Google Sheet, klik menu: Extensions -> Apps Script.
 * 3. Hapus kode bawaan, lalu paste seluruh isi file ini.
 * 4. Sesuaikan `CONFIG.SHEET_NAME` dan `CONFIG.DIVISION_COLUMN_NAME` jika perlu.
 * 5. Klik tombol "Deploy" -> "New deployment":
 *    - Select type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Klik "Deploy", izinkan akses, lalu salin URL Web App (`.../exec`).
 * 7. Tempel URL tersebut ke file `.env` di project React:
 *    VITE_PRATHENTIC_QUOTA_API_URL=https://script.google.com/macros/s/XXXX/exec
 */

const CONFIG = {
  // Nama tab sheet respon Google Form (sesuai tab di bawah layar).
  SHEET_NAME: 'Form responses 1',

  // Judul kolom pilihan divisi di baris 1 (kolom G).
  DIVISION_COLUMN_NAME: 'Pilihan ke 1',

  // Opsional: jika di Google Form ada pilihan "Divisi 1 / Pilihan 1" dan "Divisi 2",
  // secara default script ini menghitung 1 kolom divisi utama saja.
  DIVISIONS: [
    { name: 'Divisi Acara', total: 7, aliases: ['acara'] },
    { name: 'Divisi Ticketing', total: 7, aliases: ['ticketing', 'tiket'] },
    { name: 'Divisi Sponsor', total: 6, aliases: ['sponsor', 'sponsorship'] },
    { name: 'Divisi EXPO', total: 7, aliases: ['expo', 'bazar'] },
    { name: 'Divisi Teknis', total: 6, aliases: ['teknis'] },
    { name: 'Perlengkapan', total: 10, aliases: ['perlengkapan', 'perkap'] },
    { name: 'Dokumentasi', total: 8, aliases: ['dokumentasi', 'pubdok'] },
    { name: 'Medkre', total: 8, aliases: ['medkre', 'media kreatif'] },
    { name: 'Keamanan', total: 7, aliases: ['keamanan'] },
    { name: 'Konsumsi', total: 5, aliases: ['konsumsi'] },
    { name: 'Dana Usaha', total: 10, aliases: ['dana usaha', 'danus'] },
    { name: 'Telenthic', total: 8, aliases: ['telenthic', 'talenthic', 'talent'] },
  ],
};

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function findDivisionColumnIndex(headers) {
  if (CONFIG.DIVISION_COLUMN_NAME) {
    const target = normalizeText(CONFIG.DIVISION_COLUMN_NAME);
    const exactIdx = headers.findIndex((h) => normalizeText(h) === target);
    if (exactIdx !== -1) return exactIdx;
  }

  return headers.findIndex((h) => {
    const text = normalizeText(h);
    return (
      text.includes('divisi') ||
      text.includes('division') ||
      text.includes('pilihan')
    );
  });
}

function matchDivision(cellValue) {
  const normalized = normalizeText(cellValue);
  if (!normalized) return null;

  for (let i = 0; i < CONFIG.DIVISIONS.length; i++) {
    const div = CONFIG.DIVISIONS[i];
    const divName = normalizeText(div.name);

    if (normalized === divName || normalized.includes(divName)) {
      return div.name;
    }

    if (Array.isArray(div.aliases)) {
      for (let j = 0; j < div.aliases.length; j++) {
        const alias = normalizeText(div.aliases[j]);
        if (alias && normalized.includes(alias)) {
          return div.name;
        }
      }
    }
  }

  return null;
}

function doGet() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = CONFIG.SHEET_NAME
      ? ss.getSheetByName(CONFIG.SHEET_NAME)
      : ss.getSheets()[0];

    if (!sheet) {
      throw new Error('Sheet tidak ditemukan. Periksa CONFIG.SHEET_NAME.');
    }

    const values = sheet.getDataRange().getValues();
    const counts = {};
    CONFIG.DIVISIONS.forEach((d) => {
      counts[d.name] = 0;
    });

    if (values.length > 1) {
      const headers = values[0];
      const divColIdx = findDivisionColumnIndex(headers);

      if (divColIdx === -1) {
        throw new Error(
          'Kolom divisi tidak ditemukan. Judul kolom yang ada di sheet: [' +
            headers.join(' | ') +
            ']. Isi salah satunya ke CONFIG.DIVISION_COLUMN_NAME.'
        );
      }

      for (let r = 1; r < values.length; r++) {
        const matchedName = matchDivision(values[r][divColIdx]);
        if (matchedName && counts.hasOwnProperty(matchedName)) {
          counts[matchedName] += 1;
        }
      }
    }

    const divisions = CONFIG.DIVISIONS.map((d) => {
      const filled = counts[d.name] || 0;
      const remaining = Math.max(0, d.total - filled);
      return {
        name: d.name,
        total: d.total,
        filled: filled,
        remaining: remaining,
      };
    });

    const payload = {
      ok: true,
      event: 'prathentic',
      totalResponses: Math.max(0, values.length - 1),
      updatedAt: new Date().toISOString(),
      divisions: divisions,
    };

    return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({
        ok: false,
        error: String(err && err.message ? err.message : err),
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
