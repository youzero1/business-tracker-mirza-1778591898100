import { useState, useCallback } from 'react';
import type { Listing, ListingFormData } from '@/types';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

function authHeaders(token: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export function useListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchListings = useCallback(async (search?: string): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const url = search
        ? `${API_BASE}/api/listings?search=${encodeURIComponent(search)}`
        : `${API_BASE}/api/listings`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch listings');
      const data = await res.json();
      setListings(data);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Unknown error';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMyListings = useCallback(async (token: string): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/listings/my`, {
        headers: authHeaders(token),
      });
      if (!res.ok) throw new Error('Failed to fetch your listings');
      const data = await res.json();
      setListings(data);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Unknown error';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const createListing = useCallback(
    async (formData: ListingFormData, token: string): Promise<Listing> => {
      const res = await fetch(`${API_BASE}/api/listings`, {
        method: 'POST',
        headers: authHeaders(token),
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Failed to create listing');
      }
      return res.json();
    },
    []
  );

  const updateListing = useCallback(
    async (id: string, formData: ListingFormData, token: string): Promise<Listing> => {
      const res = await fetch(`${API_BASE}/api/listings/${id}`, {
        method: 'PUT',
        headers: authHeaders(token),
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Failed to update listing');
      }
      return res.json();
    },
    []
  );

  const deleteListing = useCallback(async (id: string, token: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/api/listings/${id}`, {
      method: 'DELETE',
      headers: authHeaders(token),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to delete listing');
    }
  }, []);

  const fetchSingleListing = useCallback(async (id: string): Promise<Listing> => {
    const res = await fetch(`${API_BASE}/api/listings/${id}`);
    if (!res.ok) throw new Error('Listing not found');
    return res.json();
  }, []);

  return {
    listings,
    loading,
    error,
    fetchListings,
    fetchMyListings,
    createListing,
    updateListing,
    deleteListing,
    fetchSingleListing,
  };
}
