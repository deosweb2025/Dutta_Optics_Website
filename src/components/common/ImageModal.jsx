import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useCallback } from "react";

const ImageModal = ({ image, images, currentIndex, onChangeIndex, onClose }) => {
  const hasGallery = Array.isArray(images) && images.length > 1 && typeof currentIndex === "number";
  const activeImage = hasGallery ? images[currentIndex] : image;

  const handlePrev = useCallback((e) => {
    if (e) e.stopPropagation();
    if (!hasGallery || !onChangeIndex) return;
    onChangeIndex((currentIndex - 1 + images.length) % images.length);
  }, [hasGallery, onChangeIndex, currentIndex, images]);

  const handleNext = useCallback((e) => {
    if (e) e.stopPropagation();
    if (!hasGallery || !onChangeIndex) return;
    onChangeIndex((currentIndex + 1) % images.length);
  }, [hasGallery, onChangeIndex, currentIndex, images]);

  useEffect(() => {
    if (activeImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    
    const handleKeyDown = (e) => {
      if (!activeImage) return;
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && hasGallery) handlePrev();
      else if (e.key === "ArrowRight" && hasGallery) handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage, hasGallery, handlePrev, handleNext, onClose]);

  if (!activeImage) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 md:top-8 md:right-8 z-20 text-white hover:text-primary transition-colors bg-black/50 hover:bg-black/80 p-2 rounded-full border border-white/15"
        aria-label="Close modal"
      >
        <X size={28} />
      </button>

      {hasGallery && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-20 text-white hover:text-primary transition-all bg-black/50 hover:bg-black/80 p-2.5 md:p-3 rounded-full border border-white/15 backdrop-blur-sm"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-20 text-white hover:text-primary transition-all bg-black/50 hover:bg-black/80 p-2.5 md:p-3 rounded-full border border-white/15 backdrop-blur-sm"
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>
        </>
      )}
      
      <div 
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <img 
          src={activeImage} 
          alt={hasGallery ? `Enlarged view ${currentIndex + 1} of ${images.length}` : "Enlarged view"} 
          className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/10"
        />

        {hasGallery && (
          <div className="mt-3 px-4 py-1 rounded-full bg-black/60 border border-white/15 text-white/90 text-xs md:text-sm font-medium tracking-wider">
            {currentIndex + 1} / {images.length}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageModal;
