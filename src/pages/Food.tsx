// src/pages/Food.tsx
import { useEffect } from 'react';

export default function Food() {
  useEffect(() => {
    window.location.href =
      'https://script.google.com/macros/s/AKfycbwX3T8GgddX1HiboqPYakZ7jtDNB3VOkvMR68MN_gIVTrRVC5CnCuSHRMlcXE5FdiUy/exec';
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <p className="text-sm text-gray-600">Redirecting to the food menu...</p>
    </div>
  );
}