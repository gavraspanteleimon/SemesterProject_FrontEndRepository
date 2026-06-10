// author-form.js

const params = new URLSearchParams(location.search);
const editId = params.get('id');

if (editId) {
  document.getElementById('form-title').textContent    = 'Επεξεργασία Συγγραφέα';
  document.getElementById('form-subtitle').textContent = 'Άλλαξε τα στοιχεία';

  Authors.getById(editId).then(res => {
    const a = res.data;
    document.getElementById('name').value        = a.name        || '';
    document.getElementById('nationality').value = a.nationality || '';
    document.getElementById('dateofbirth').value = a.dateofbirth || '';
  }).catch(() => {
    showToast('Σφάλμα φόρτωσης συγγραφέα', 'error');
  });
}

async function saveAuthor() {
  const name        = document.getElementById('name').value.trim();
  const nationality = document.getElementById('nationality').value.trim();
  const dateofbirth = parseInt(document.getElementById('dateofbirth').value) || 0;

  if (!name) {
    showToast('Το όνομα είναι υποχρεωτικό!', 'error');
    document.getElementById('name').focus();
    return;
  }

  const dto = { name, nationality, dateofbirth };

  try {
    if (editId) {
      await Authors.update(editId, dto);
      showToast('Ο συγγραφέας ενημερώθηκε!');
    } else {
      await Authors.create(dto);
      showToast('Ο συγγραφέας δημιουργήθηκε!');
    }
    setTimeout(() => location.href = 'authors.html', 1200);
  } catch (err) {
    const msg = err.response?.data?.message || 'Σφάλμα αποθήκευσης';
    showToast(msg, 'error');
  }
}
