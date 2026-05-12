import { Link } from 'react-router-dom';
import { Tag, Mail, Calendar } from 'lucide-react';
import type { Listing } from '@/types';
import styles from './ListingCard.module.css';

type ListingCardProps = {
  listing: Listing;
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link to={`/listings/${listing.id}`} className={styles.card}>
      <div className={styles.categoryBadge}>
        <Tag size={12} />
        <span>{listing.category}</span>
      </div>
      <h3 className={styles.title}>{listing.title}</h3>
      <p className={styles.description}>
        {listing.description.length > 120
          ? listing.description.slice(0, 120) + '…'
          : listing.description}
      </p>
      <div className={styles.footer}>
        <div className={styles.meta}>
          <Mail size={13} />
          <span>{listing.contactEmail}</span>
        </div>
        <div className={styles.meta}>
          <Calendar size={13} />
          <span>{formatDate(listing.createdAt)}</span>
        </div>
      </div>
    </Link>
  );
}
