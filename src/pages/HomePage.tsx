import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Inbox } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useListings } from '@/hooks/useListings';
import ListingCard from '@/components/listings/ListingCard';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  const { listings, loading, error, fetchListings } = useListings();
  const [searchValue, setSearchValue] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchValue);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchValue]);

  const load = useCallback(() => {
    fetchListings(debouncedSearch || undefined);
  }, [fetchListings, debouncedSearch]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>
            Discover &amp; Sell <span className={styles.heroAccent}>Digital Products</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Browse thousands of digital products from creators worldwide. Find the perfect e-book,
            course, template, or tool — then contact the seller directly.
          </p>
          {isAuthenticated ? (
            <Link to="/create" className={styles.heroCta}>
              <Plus size={18} />
              Create a Listing
            </Link>
          ) : (
            <div className={styles.heroCtaGroup}>
              <Link to="/register" className={styles.heroCta}>
                Get Started Free
              </Link>
              <Link to="/login" className={styles.heroCtaSecondary}>
                Sign In
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Search + Grid */}
      <section className={styles.content}>
        <div className={styles.searchRow}>
          <div className={styles.searchWrap}>
            <Search size={18} className={styles.searchIcon} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search listings by title or description…"
              value={searchValue}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchValue(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <div className={styles.apiNotice}>
            <strong>Note:</strong> Could not connect to the backend API. Please configure{' '}
            <code>VITE_API_BASE_URL</code> or start the backend server.
          </div>
        )}

        {loading ? (
          <div className={styles.loadingGrid}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={styles.skeleton} />
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className={styles.empty}>
            <Inbox size={48} className={styles.emptyIcon} />
            <p className={styles.emptyTitle}>
              {debouncedSearch ? 'No listings found' : 'No listings yet'}
            </p>
            <p className={styles.emptyText}>
              {debouncedSearch
                ? `No results for "${debouncedSearch}". Try a different search.`
                : 'Be the first to create a listing!'}
            </p>
            {isAuthenticated && !debouncedSearch && (
              <Link to="/create" className={styles.heroCta} style={{ marginTop: 16 }}>
                <Plus size={16} /> Create Listing
              </Link>
            )}
          </div>
        ) : (
          <>
            <p className={styles.resultsCount}>
              {listings.length} listing{listings.length !== 1 ? 's' : ''}
              {debouncedSearch ? ` for "${debouncedSearch}"` : ''}
            </p>
            <div className={styles.grid}>
              {listings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
