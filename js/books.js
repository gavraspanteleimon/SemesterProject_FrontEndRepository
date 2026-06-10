// books.js

async function loadBooks() {
  const content = document.getElementById('content');
  try {
    const res = await Books.getAll();
    const books = res.data;

    if (!books.length) {
      content.innerHTML = `
        <div class="empty">
          <div class="empty-icon">📖</div>
          <p>Δεν υπάρχουν βιβλία ακόμα.</p>
        </div>`;
      return;
    }

    content.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Τίτλος</th>
            <th>ISBN</th>
            <th>Έτος</th>
            <th>Συγγραφέας</th>
            <th>Ενέργειες</th>
          </tr>
        </thead>
        <tbody>
          ${books.map(b => `
            <tr>
              <td>${b.id}</td>
              <td><strong>${b.title}</strong></td>
              <td>${b.isbn || '—'}</td>
              <td>${b.year || '—'}</td>
              <td>${b.author || '—'}</td>
              <td class="actions">
                <a href="book-form.html?id=${b.id}" class="btn btn-ghost">✏️ Επεξεργασία</a>
                <button class="btn btn-danger" onclick="deleteBook(${b.id})">🗑️ Διαγραφή</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>`;
  } catch (err) {
    content.innerHTML = `<div class="empty"><p>Σφάλμα φόρτωσης βιβλίων.</p></div>`;
    showToast('Σφάλμα σύνδεσης με το API', 'error');
  }
}

async function deleteBook(id) {
  if (!confirm('Θέλεις σίγουρα να διαγράψεις αυτό το βιβλίο;')) return;
  try {
    await Books.remove(id);
    showToast('Το βιβλίο διαγράφηκε!');
    loadBooks();
  } catch (err) {
    showToast('Σφάλμα κατά τη διαγραφή', 'error');
  }
}

loadBooks();
