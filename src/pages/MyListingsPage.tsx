import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, LayoutDashboard, Inbox } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useListings } from '@/hooks/useListings';
import type { Listing } from '@/types';
import styles from './MyListingsPage.module.css';

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function MyListingsPage() {
  const { token, user } = useAuth();
  const { listings, loading, error, fetchMyListings, deleteListing } = useListings();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      fetchMyListings(token);
    }
  }, [token, fetchMyListings]);

  const handleDelete = async (id: string): Promise<void> => {
    if (!token) return;
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    setDeleteId(id);
    setDeleteError(null);
    try {
      await deleteListing(id, token);
      if (token) fetchMyListings(token);
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete');
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.pageHeader}>
          <div className={styles.pageHeaderLeft}>
            <LayoutDashboard size={24} className={styles.pageHeaderIcon} />
            <div>
              <h1 className={styles.title}>My Listings</h1>
              <p className={styles.subtitle}>Welcome back, {user?.name}</p>
            </div>
          </div>
          <Link to="/create" className={styles.createBtn}>
            <Plus size={16} />
            New Listing
          </Link>
        </div>

        {deleteError && (
          <div className={styles.errorBox}>{deleteError}</div>
        )}

        {error && (
          <div className={styles.errorBox}>
            Could not load listings. Is the backend running?
          </div>
        )}

        {loading ? (
          <div className={styles.loadingList}>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={styles.skeleton} />
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className={styles.empty}>
            <Inbox size={48} className={styles.emptyIcon} />
            <p className={styles.emptyTitle}>No listings yet</p>
            <p className={styles.emptyText}>
              You haven&apos;t created any listings. Create your first one!
            </p>
            <Link to="/create" className={styles.createBtn} style={{ marginTop: 16 }}>
              <Plus size={16} /> Create Listing
            </Link>
          </div>
        ) : (
          <div className={styles.list}>
            {(listings as Listing[]).map((listing) => (
              <div key={listing.id} className={styles.listItem}>
                <div className={styles.listItemContent}>
                  <span className={styles.categoryBadge}>{listing.category}</span>
                  <h3 className={styles.listItemTitle}>
                    <Link to={`/listings/${listing.id}`}>{listing.title}</Link>
                  </h3>
                  <p className={styles.listItemDesc}>
                    {listing.description.length > 100
                      ? listing.description.slice(0, 100) + '…'
                      : listing.description}
                  </p>
                  <p className={styles.listItemDate}>Listed {formatDate(listing.createdAt)}</p>
                </div>
                <div className={styles.listItemActions}>
                  <Link to={`/edit/${listing.id}`} className={styles.editBtn}>
                    <Pencil size={15} />
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(listing.id)}
                    className={styles.deleteBtn}
                    disabled={deleteId === listing.id}
                  >
                    <Trash2 size={15} />
                    {deleteId === listing.id ? 'Deleting…' : 'Delete'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
