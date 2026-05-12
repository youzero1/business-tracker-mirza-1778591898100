import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useListings } from '@/hooks/useListings';
import ListingForm from '@/components/listings/ListingForm';
import type { ListingFormData } from '@/types';
import styles from './FormPage.module.css';

export default function CreateListingPage() {
  const { token } = useAuth();
  const { createListing } = useListings();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleSubmit = async (data: ListingFormData): Promise<void> => {
    if (!token) return;
    setLoading(true);
    setApiError(null);
    try {
      const listing = await createListing(data, token);
      navigate(`/listings/${listing.id}`);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Create a Listing</h1>
          <p className={styles.subtitle}>
            Fill in the details below to list your digital product on the marketplace.
          </p>
        </div>
        {apiError && <div className={styles.apiError}>{apiError}</div>}
        <div className={styles.card}>
          <ListingForm
            onSubmit={handleSubmit}
            submitLabel="Publish Listing"
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}
