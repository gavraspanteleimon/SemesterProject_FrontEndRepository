// authors.js

async function loadAuthors() {
  const content = document.getElementById('content');
  try {
    const [authRes, bookRes] = await Promise.all([Authors.getAll(), Books.getAll()]);
    const authors = authRes.data;
    const books   = bookRes.data;

    if (!authors.length) {
      content.innerHTML = `
        <div class="empty">
          <div class="empty-icon">✍️</div>
          <p>Δεν υπάρχουν συγγραφείς ακόμα.</p>
        </div>`;
      return;
    }

    // Φτιάχνουμε map: author name → βιβλία του
    const booksByAuthor = {};
    books.forEach(b => {
      if (b.author) {
        if (!booksByAuthor[b.author]) booksByAuthor[b.author] = [];
        booksByAuthor[b.author].push(b.title);
      }
    });

    content.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Όνομα</th>
            <th>Εθνικότητα</th>
            <th>Έτος Γέννησης</th>
            <th>Βιβλία</th>
            <th>Ενέργειες</th>
          </tr>
        </thead>
        <tbody>
          ${authors.map(a => {
            const authorBooks = booksByAuthor[a.name] || [];
            const tagsHtml = authorBooks.length
              ? `<div class="book-tags">${authorBooks.map(t => `<span class="tag">${t}</span>`).join('')}</div>`
              : '<span style="color:var(--muted)">—</span>';
            return `
              <tr>
                <td>${a.id}</td>
                <td><strong>${a.name}</strong></td>
                <td>${a.nationality || '—'}</td>
                <td>${a.dateofbirth || '—'}</td>
                <td>${tagsHtml}</td>
                <td class="actions">
                  <a href="author-form.html?id=${a.id}" class="btn btn-ghost">✏️ Επεξεργασία</a>
                  <button class="btn btn-danger" onclick="deleteAuthor(${a.id})">🗑️ Διαγραφή</button>
                </td>
              </tr>`;
          }).join('')}
        </tbody>
      </table>`;
  } catch (err) {
    content.innerHTML = `<div class="empty"><p>Σφάλμα φόρτωσης συγγραφέων.</p></div>`;
    showToast('Σφάλμα σύνδεσης με το API', 'error');
  }
}

async function deleteAuthor(id) {
  if (!confirm('Θέλεις σίγουρα να διαγράψεις αυτόν τον συγγραφέα;')) return;
  try {
    await Authors.remove(id);
    showToast('Ο συγγραφέας διαγράφηκε!');
    loadAuthors();
  } catch (err) {
    showToast('Σφάλμα κατά τη διαγραφή', 'error');
  }
}

loadAuthors();
