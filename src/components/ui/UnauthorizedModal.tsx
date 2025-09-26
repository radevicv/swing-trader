'use client';

import { useRouter } from 'next/navigation';

interface UnauthorizedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UnauthorizedModal({ isOpen, onClose }: UnauthorizedModalProps) {
  const router = useRouter();

  const handleGoToLogin = () => {
    router.push('/login');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-200 bg-opacity-20 flex items-center justify-center z-[9999]">
      <div className="bg-white p-8 max-w-md mx-4 rounded-lg shadow-2xl border border-gray-200">
        {/* Warning Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <svg 
              className="w-8 h-8 text-red-600" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path 
                fillRule="evenodd" 
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" 
                clipRule="evenodd" 
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-black text-center mb-4">
          Neovlašćen pristup
        </h2>

        {/* Message */}
        <p className="text-gray-600 text-center mb-6 text-sm">
          Morate biti prijavljeni da biste pristupili ovoj stranici.
        </p>

        {/* Button */}
        <div className="flex justify-center">
          <button
            onClick={handleGoToLogin}
            className="bg-[#07617D] hover:bg-[#054a5f] text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            Idi na prijavu
          </button>
        </div>
      </div>
    </div>
  );
}
