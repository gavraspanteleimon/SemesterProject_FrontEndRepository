// book-form.js

const params = new URLSearchParams(location.search);
const editId = params.get('id');

// Αν είμαστε σε edit mode, φόρτωσε τα δεδομένα
if (editId) {
  document.getElementById('form-title').textContent    = 'Επεξεργασία Βιβλίου';
  document.getElementById('form-subtitle').textContent = 'Άλλαξε τα στοιχεία';

  Books.getById(editId).then(res => {
    const b = res.data;
    document.getElementById('title').value  = b.title  || '';
    document.getElementById('isbn').value   = b.isbn   || '';
    document.getElementById('year').value   = b.year   || '';
    document.getElementById('author').value = b.author || '';
  }).catch(() => {
    showToast('Σφάλμα φόρτωσης βιβλίου', 'error');
  });
}

async function saveBook() {
  const title  = document.getElementById('title').value.trim();
  const isbn   = document.getElementById('isbn').value.trim();
  const year   = parseInt(document.getElementById('year').value) || 0;
  const author = document.getElementById('author').value.trim();

  if (!title) {
    showToast('Ο τίτλος είναι υποχρεωτικός!', 'error');
    document.getElementById('title').focus();
    return;
  }

  const dto = { title, isbn, year, author };

  try {
    if (editId) {
      await Books.update(editId, dto);
      showToast('Το βιβλίο ενημερώθηκε!');
    } else {
      await Books.create(dto);
      showToast('Το βιβλίο δημιουργήθηκε!');
    }
    setTimeout(() => location.href = 'books.html', 1200);
  } catch (err) {
    const msg = err.response?.data?.message || 'Σφάλμα αποθήκευσης';
    showToast(msg, 'error');
  }
}
