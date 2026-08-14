// src/pages/CheckIn.tsx
import { useEffect } from 'react';

export default function CheckIn() {
  useEffect(() => {
    window.location.href =
      'https://script.google.com/macros/s/AKfycbyJAmsvv5hOdqKnDhkQuJNTR46a8FKHRLJUzi5HZnncgjQQ_G2qi2E-kVAGGIX2nYep/exec';
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <p className="text-sm text-gray-600">Redirecting to check-in...</p>
    </div>
  );
}