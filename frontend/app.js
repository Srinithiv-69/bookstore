// -----------------------------
// API Base URL
// -----------------------------
const API_BASE = "http://localhost:5000/api/books";

// Update link shown on webpage
document.getElementById("api-link").textContent = API_BASE;
document.getElementById("api-link").href = API_BASE;

// -----------------------------
// Select DOM Elements
// -----------------------------
const form = document.getElementById('book-form');
const booksList = document.getElementById('books-list');
const statusEl = document.getElementById('status');
const cancelBtn = document.getElementById('cancel-btn');

// -----------------------------
// Fetch all books
// -----------------------------
async function fetchBooks() {
  try {
    const res = await fetch(API_BASE);
    const data = await res.json();
    renderBooks(data);
  } catch (error) {
    setStatus("Error fetching books: " + error.message);
  }
}

// -----------------------------
// Render list of books
// -----------------------------
function renderBooks(books) {
  if (!Array.isArray(books) || books.length === 0) {
    booksList.innerHTML = '<p>No books found.</p>';
    return;
  }

  booksList.innerHTML = books.map(book => `
    <div class="book-card" data-id="${book._id}">
      <div class="book-info">
        <strong>${escapeHtml(book.title)}</strong> — ${escapeHtml(book.author)}<br>
        ₹${book.price?.toFixed(2) ?? '0.00'}
        ${book.publishedDate ? ` • ${new Date(book.publishedDate).toLocaleDateString()}` : ''}
        <div style="font-size:13px;color:#555;margin-top:6px">
          ${escapeHtml(book.description || '')}
        </div>
      </div>
      <div class="book-actions">
        <button onclick="onEdit('${book._id}')">Edit</button>
        <button onclick="onDelete('${book._id}')">Delete</button>
      </div>
    </div>
  `).join('');
}

// Escape HTML for safety
function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, tag => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[tag]);
}

// -----------------------------
// Save (Create or Update)
// -----------------------------
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('book-id').value;

  const payload = {
    title: document.getElementById('title').value.trim(),
    author: document.getElementById('author').value.trim(),
    price: parseFloat(document.getElementById('price').value),
    publishedDate: document.getElementById('publishedDate').value || undefined,
    description: document.getElementById('description').value.trim()
  };

  try {
    setStatus('Saving...');

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_BASE}/${id}` : API_BASE;

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const err = await res.json().catch(()=>({ message:'Unknown error' }));
      throw new Error(err.message || 'Failed to save');
    }

    form.reset();
    document.getElementById('book-id').value = '';

    setStatus('Saved!');
    fetchBooks();

  } catch (err) {
    setStatus("Error: " + err.message);
  }
});

// -----------------------------
// Cancel editing
// -----------------------------
cancelBtn.addEventListener('click', () => {
  form.reset();
  document.getElementById('book-id').value = '';
  setStatus('');
});

// -----------------------------
// Edit book
// -----------------------------
window.onEdit = async function(id) {
  try {
    const res = await fetch(`${API_BASE}/${id}`);
    const book = await res.json();

    document.getElementById('book-id').value = book._id;
    document.getElementById('title').value = book.title;
    document.getElementById('author').value = book.author;
    document.getElementById('price').value = book.price;
    document.getElementById('publishedDate').value =
      book.publishedDate ? new Date(book.publishedDate).toISOString().slice(0,10) : '';
    document.getElementById('description').value = book.description || '';

    setStatus("Editing book...");
    window.scrollTo({ top: 0, behavior:'smooth' });

  } catch (error) {
    setStatus("Error loading book: " + error.message);
  }
};

// -----------------------------
// Delete book
// -----------------------------
window.onDelete = async function(id) {
  if (!confirm('Delete this book?')) return;

  try {
    const res = await fetch(`${API_BASE}/${id}`, { method:'DELETE' });

    if (!res.ok) throw new Error('Delete failed');

    setStatus("Deleted.");
    fetchBooks();

  } catch (error) {
    setStatus("Error deleting: " + error.message);
  }
};

// -----------------------------
// Show status
// -----------------------------
function setStatus(msg) {
  statusEl.textContent = msg || '';
}

// -----------------------------
// TEST CONNECTION (shows JSON in #result)
// -----------------------------
async function loadBooks() {
  try {
    const res = await fetch(API_BASE);
    const data = await res.json();
    document.getElementById("result").innerHTML =
      "<pre>" + JSON.stringify(data, null, 2) + "</pre>";
  } catch (err) {
    document.getElementById("result").innerHTML =
      "Error connecting to backend";
  }
}

// Initial load
fetchBooks();
loadBooks();
