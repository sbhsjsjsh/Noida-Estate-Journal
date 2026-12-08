'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Building2 } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  aspectClass?: string;
  sizes?: string;
}

export default function EditorialImage({
  src,
  alt,
  priority = false,
  aspectClass = 'aspect-[16/9]',
  sizes = '(max-width: 768px) 100vw, 1200px',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-lg bg-[#F2F2EE] border border-[#E5E5E2] flex flex-col items-center justify-center p-6 text-center`}
      >
        <Building2 className="w-7 h-7 text-[#525860] mb-2" aria-hidden="true" />
        <p className="text-sm font-medium text-[#111315] max-w-sm">{alt}</p>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden rounded-lg bg-[#F2F2EE]`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="object-cover"
      />
    </div>
  );
}
