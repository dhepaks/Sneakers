import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { ProductImage } from '../data/product';

interface ProductGalleryProps {
  images: ProductImage[];
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onOpenLightbox: (index: number) => void;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  selectedIndex,
  onSelectIndex,
  onOpenLightbox,
}) => {
  const [isZooming, setIsZooming] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement>(null);

  const activeImage = images[selectedIndex] ?? images[0];

  // Match studio canvas gently to each uploaded photograph's natural background
  const getStudioBg = (id: string) => {
    if (id === 'hero-pair' || id === 'side-profile') {
      return 'bg-white';
    }
    if (id === 'lifestyle-sidewalk' || id === 'material-detail') {
      return 'bg-[#EFECE5]';
    }
    return 'bg-[#F8F6F2]';
  };

  const usesCover = (id: string) =>
    id === 'lifestyle-sidewalk' || id === 'material-detail';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  const handlePrev = () => {
    onSelectIndex((selectedIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onSelectIndex((selectedIndex + 1) % images.length);
  };

  const handleImageError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Main Product Stage */}
      <div
        ref={stageRef}
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
        onMouseMove={handleMouseMove}
        className={`group relative aspect-[3/2] w-full overflow-hidden border border-[#DCD6CA] ${getStudioBg(
          activeImage.id
        )}`}
      >
        <button
          type="button"
          onClick={() => onOpenLightbox(selectedIndex)}
          aria-label={`Enlarge ${activeImage.label} photograph`}
          className="block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E4631]"
        >
          {imgErrors[activeImage.id] ? (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#EFECE5] p-6 text-center">
              <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#585B54]">
                NORTHLINE
              </span>
              <span className="mt-1 text-[16px] font-semibold text-[#1F2421]">
                {activeImage.label}
              </span>
            </div>
          ) : (
            <img
              key={activeImage.id}
              src={activeImage.src}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              referrerPolicy="no-referrer"
              onError={() => handleImageError(activeImage.id)}
              style={{
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
              }}
              className={`h-full w-full transition-transform duration-200 ease-out ${
                usesCover(activeImage.id) ? 'object-cover' : 'object-contain p-2 sm:p-4'
              } ${isZooming ? 'md:scale-[1.7]' : 'scale-100'}`}
            />
          )}
        </button>

        {/* Subtle Prev / Next Controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous product image"
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#DCD6CA] bg-[#F7F5F0]/90 text-[#1F2421] opacity-90 transition-opacity hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1E4631] md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next product image"
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-[#DCD6CA] bg-[#F7F5F0]/90 text-[#1F2421] opacity-90 transition-opacity hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1E4631] md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
        </button>

        {/* Enlarge affordance */}
        <button
          type="button"
          onClick={() => onOpenLightbox(selectedIndex)}
          aria-label="Open full-screen view"
          className="absolute bottom-3 right-3 flex h-9 items-center gap-1.5 border border-[#DCD6CA] bg-[#F7F5F0]/92 px-3 text-[12px] font-medium text-[#1F2421] transition-colors hover:border-[#1F2421] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1E4631]"
        >
          <Expand className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span className="hidden sm:inline">View Larger</span>
        </button>
      </div>

      {/* Caption & Index Bar */}
      <div className="flex items-center justify-between gap-4 px-0.5 text-[12px] text-[#585B54]">
        <p className="truncate">
          <span className="font-medium text-[#1F2421]">{activeImage.label}</span>
          <span className="mx-2 text-[#B8B1A4]" aria-hidden="true">
            ·
          </span>
          <span>{activeImage.caption}</span>
        </p>
        <span className="shrink-0 tabular-nums text-[12px]">
          {selectedIndex + 1} / {images.length}
        </span>
      </div>

      {/* Thumbnail Strip — All 6 Uploaded Images */}
      <div
        role="tablist"
        aria-label="Product photographs"
        className="grid grid-cols-6 gap-2 sm:gap-2.5"
      >
        {images.map((image, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={image.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={`View ${image.label}`}
              onClick={() => onSelectIndex(idx)}
              className={`relative aspect-[4/3] overflow-hidden border transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631] ${getStudioBg(
                image.id
              )} ${
                isSelected
                  ? 'border-[#1E4631] ring-1 ring-[#1E4631]'
                  : 'border-[#DCD6CA] opacity-80 hover:border-[#8C877C] hover:opacity-100'
              }`}
            >
              {imgErrors[image.id] ? (
                <div className="flex h-full w-full items-center justify-center bg-[#EFECE5] text-[10px] text-[#585B54]">
                  {idx + 1}
                </div>
              ) : (
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(image.id)}
                  className={`h-full w-full ${
                    usesCover(image.id) ? 'object-cover' : 'object-contain p-1'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
