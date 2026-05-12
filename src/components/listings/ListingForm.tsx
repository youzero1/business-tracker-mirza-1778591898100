import { useState } from 'react';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import type { ListingFormData } from '@/types';
import styles from './ListingForm.module.css';

const CATEGORIES = [
  { value: 'ebooks', label: 'E-Books' },
  { value: 'courses', label: 'Online Courses' },
  { value: 'templates', label: 'Templates' },
  { value: 'software', label: 'Software & Tools' },
  { value: 'graphics', label: 'Graphics & Design' },
  { value: 'music', label: 'Music & Audio' },
  { value: 'video', label: 'Video & Animations' },
  { value: 'other', label: 'Other' },
];

type ListingFormProps = {
  initialData?: Partial<ListingFormData>;
  onSubmit: (data: ListingFormData) => Promise<void>;
  submitLabel: string;
  loading?: boolean;
};

type FormErrors = Partial<Record<keyof ListingFormData, string>>;

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ListingForm({ initialData, onSubmit, submitLabel, loading }: ListingFormProps) {
  const [form, setForm] = useState<ListingFormData>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    category: initialData?.category || '',
    contactEmail: initialData?.contactEmail || '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    else if (form.title.trim().length < 5) newErrors.title = 'Title must be at least 5 characters';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    else if (form.description.trim().length < 20) newErrors.description = 'Description must be at least 20 characters';
    if (!form.category) newErrors.category = 'Category is required';
    if (!form.contactEmail.trim()) newErrors.contactEmail = 'Contact email is required';
    else if (!validateEmail(form.contactEmail)) newErrors.contactEmail = 'Enter a valid email address';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(form);
  };

  const handleChange = (field: keyof ListingFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ): void => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <Input
        label="Title"
        type="text"
        value={form.title}
        onChange={handleChange('title')}
        error={errors.title}
        placeholder="e.g. Complete React Course 2024"
      />
      <Textarea
        label="Description"
        value={form.description}
        onChange={handleChange('description')}
        error={errors.description}
        placeholder="Describe your digital product in detail..."
        rows={5}
      />
      <Select
        label="Category"
        value={form.category}
        onChange={handleChange('category')}
        error={errors.category}
        options={CATEGORIES}
        placeholder="Select a category"
      />
      <Input
        label="Contact Email"
        type="email"
        value={form.contactEmail}
        onChange={handleChange('contactEmail')}
        error={errors.contactEmail}
        placeholder="buyers@example.com"
        hint="This email will be shown to interested buyers"
      />
      <Button type="submit" size="lg" loading={loading} style={{ marginTop: 8 }}>
        {submitLabel}
      </Button>
    </form>
  );
}
