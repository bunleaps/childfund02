import Image from 'next/image';
import type { Photo } from '../../lib/siteContent';

type PictureProps = {
  image: Photo;
  className?: string;
  priority?: boolean;
};

export default function Picture({
  image,
  className = '',
  priority = false,
}: PictureProps) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      className={className}
      priority={priority}
    />
  );
}
