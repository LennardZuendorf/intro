import { notFound } from 'next/navigation';

/** Any unknown URL lands here so the 404 renders inside the locale layout. */
export default function CatchAll() {
  notFound();
}
