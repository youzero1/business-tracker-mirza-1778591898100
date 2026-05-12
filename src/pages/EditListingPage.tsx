import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useListings } from '@/hooks/useListings';
import ListingForm from '@/components/listings/ListingForm';
import type { Listing, ListingFormData } from '@/types';
import styles from './FormPage.module.css';

export default function EditListingPage() {
  const { id } = useParams<{ id: string }>();
  const { token } = useAuth();
  const { fetchSingleListing, updateListing } = useListings();
  const navigate = useNavigate();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setFetchLoading(true);
    fetchSingleListing(id)
      .then((data) => {
        setListing(data);
        setFetchLoading(false);
      })
      .catch((e: Error) => {
        setApiError(e.message);
        setFetchLoading(false);
      });
  }, [id, fetchSingleListing]);

  const handleSubmit = async (data: ListingFormData): Promise<void> => {
    if (!token || !id) return;
    setLoading(true);
    setApiError(null);
    try {
      await updateListing(id, data, token);
      navigate('/my-listings');
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Failed to update listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Link to="/my-listings" className={styles.backLink}>
          <ArrowLeft size={16} /> Back to My Listings
        </Link>
        <div className={styles.header}>
          <h1 className={styles.title}>Edit Listing</h1>
          <p className={styles.subtitle}>Update your listing details below.</p>
        </div>
        {apiError && <div className={styles.apiError}>{apiError}</div>}
        {fetchLoading ? (
          <div className={styles.skeleton} />
        ) : listing ? (
          <div className={styles.card}>
            <ListingForm
              initialData={listing}
              onSubmit={handleSubmit}
              submitLabel="Save Changes"
              loading={loading}
            />
          </div>
        ) : (
          <div className={styles.apiError}>Listing not found.</div>
        )}
      </div>
    </div>
  );
}
