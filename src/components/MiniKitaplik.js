import React, { useState, useMemo } from 'react';
import './MiniKitaplik.css';

const MiniKitaplik = () => {
  const [books] = useState([
    {
      id: 1,
      title: "React'e Giriş",
      author: 'D. Usta',
      category: 'Web',
      isFavorite: false
    },
    {
      id: 2,
      title: 'İleri JavaScript',
      author: 'S. Kılıç',
      category: 'Web',
      isFavorite: false
    },
    {
      id: 3,
      title: 'Veri Yapıları',
      author: 'A. Demir',
      category: 'CS',
      isFavorite: false
    },
    {
      id: 4,
      title: 'Algoritmalar',
      author: 'E. Kaya',
      category: 'CS',
      isFavorite: false
    },
    {
      id: 5,
      title: 'UI/UX Temelleri',
      author: 'N. Akın',
      category: 'Tasarım',
      isFavorite: false
    },
    {
      id: 6,
      title: 'Web Tasarım 101',
      author: 'M. Yıldız',
      category: 'Tasarım',
      isFavorite: false
    }
  ]);

  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [favorites, setFavorites] = useState({});
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const categories = ['Tümü', 'Web', 'CS', 'Tasarım'];

  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchText.toLowerCase()) ||
                           book.author.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory = selectedCategory === 'Tümü' || book.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [books, searchText, selectedCategory]);

  const favoriteBooks = useMemo(() => {
    return Object.entries(favorites)
      .filter(([_, isFav]) => isFav)
      .map(([bookId]) => {
        const book = books.find(b => b.id === parseInt(bookId));
        return book;
      })
      .filter(Boolean);
  }, [favorites, books]);

  const toggleFavorite = (bookId) => {
    setFavorites(prev => ({
      ...prev,
      [bookId]: !prev[bookId]
    }));
  };

  return (
    <div className="mini-kitaplik-container">
      <div className="content-wrapper">
        <div className="left-panel">
          <h2>Mini Kitaplık</h2>

          <div className="search-header">
            <div className="search-box">
              <input
                type="text"
                placeholder="Başlık veya yazar ara..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
            <div className="category-dropdown">
              <button
                className="dropdown-btn"
                onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
              >
                {selectedCategory}
              </button>
              {showCategoryDropdown && (
                <div className="dropdown-menu">
                  {categories.map(cat => (
                    <div
                      key={cat}
                      className={`dropdown-item ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setShowCategoryDropdown(false);
                      }}
                    >
                      {cat}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="books-list">
            {filteredBooks.map(book => (
              <div key={book.id} className="book-card">
                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p className="book-author">{book.author}</p>
                  <p className="book-category">{book.category}</p>
                </div>
                <button
                  className={`favorite-btn ${favorites[book.id] ? 'is-favorite' : ''}`}
                  onClick={() => toggleFavorite(book.id)}
                  title={favorites[book.id] ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                >
                  {favorites[book.id] ? '★ Favoride' : '☆ Favori Ekle'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="right-panel">
          <h3>Favoriler ({favoriteBooks.length})</h3>
          <div className="favorites-list">
            {favoriteBooks.length > 0 ? (
              favoriteBooks.map(book => (
                <div key={book.id} className="favorite-item">
                  <span className="favorite-title">• {book.title}</span>
                  <button
                    className="remove-favorite-btn"
                    onClick={() => toggleFavorite(book.id)}
                  >
                    Kaldır
                  </button>
                </div>
              ))
            ) : (
              <p className="no-favorites">Henüz favori eklenmedi</p>
            )}
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>Doç. Dr. Asım Sinan Yüksel / Web Teknolojileri ve Programlama.</p>
      </footer>
    </div>
  );
};

export default MiniKitaplik;
