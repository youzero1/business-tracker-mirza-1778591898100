import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Tag, Mail, Calendar, User, ExternalLink } from 'lucide-react';
import { useListings } from '@/hooks/useListings';
import type { Listing } from '@/types';
import styles from './ListingPage.module.css';

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function ListingPage() {
  const { id } = useParams<{ id: string }>();
  const { fetchSingleListing } = useListings();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchSingleListing(id)
      .then((data) => {
        setListing(data);
        setLoading(false);
      })
      .catch((e: Error) => {
        setError(e.message);
        setLoading(false);
      });
  }, [id, fetchSingleListing]);

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.skeleton} />
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.errorBox}>
            <p>{error || 'Listing not found.'}</p>
            <Link to="/" className={styles.backLink}>
              <ArrowLeft size={16} /> Back to Browse
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Link to="/" className={styles.backLink}>
          <ArrowLeft size={16} /> Back to Browse
        </Link>

        <div className={styles.card}>
          <div className={styles.categoryBadge}>
            <Tag size={13} />
            <span>{listing.category}</span>
          </div>

          <h1 className={styles.title}>{listing.title}</h1>

          <div className={styles.metaRow}>
            {listing.sellerName && (
              <div className={styles.metaItem}>
                <User size={14} />
                <span>{listing.sellerName}</span>
              </div>
            )}
            <div className={styles.metaItem}>
              <Calendar size={14} />
              <span>Listed {formatDate(listing.createdAt)}</span>
            </div>
          </div>

          <hr className={styles.divider} />

          <div className={styles.descriptionSection}>
            <h2 className={styles.sectionTitle}>About this product</h2>
            <p className={styles.description}>{listing.description}</p>
          </div>

          <hr className={styles.divider} />

          <div className={styles.contactSection}>
            <h2 className={styles.sectionTitle}>Contact the Seller</h2>
            <p className={styles.contactText}>
              Interested in this product? Reach out to the seller directly via email.
            </p>
            <a
              href={`mailto:${listing.contactEmail}?subject=Inquiry about: ${encodeURIComponent(listing.title)}`}
              className={styles.contactBtn}
            >
              <Mail size={18} />
              Contact Seller
              <ExternalLink size={14} />
            </a>
            <p className={styles.contactEmail}>{listing.contactEmail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
