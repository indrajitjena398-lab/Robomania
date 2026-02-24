import { useEffect, useState } from 'react';
import MainHeader from '@/components/MainHeader';

const Gallery = () => {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadImages = async () => {
      try {
        const imageModules = import.meta.glob(
          '/src/assets/robomania2k25/*.{png,jpg,jpeg}',
          { eager: false, query: '?url', import: 'default' }
        );
        
        const imagePaths = await Promise.all(
          Object.keys(imageModules).map(async (path) => {
            const mod = await imageModules[path]();
            return mod as string;
          })
        );
        
        setImages(imagePaths.sort());
        setLoading(false);
      } catch (error) {
        console.error('Error loading images:', error);
        setLoading(false);
      }
    };

    loadImages();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <MainHeader />
      <main className="max-w-7xl mx-auto px-4 pt-32 pb-20">
        <h1 className="text-3xl md:text-5xl font-western text-accent text-glow mb-12">Robomania Moments</h1>
        
        {loading ? (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground">Loading gallery...</p>
          </div>
        ) : images.length > 0 ? (
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="rounded-lg overflow-hidden glass border border-border/50 hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 break-inside-avoid"
              >
                <img
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className="w-full h-auto"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="wood-texture rounded-xl p-8 md:p-12 text-center">
            <p className="text-lg md:text-xl text-card-foreground/85">
              No images found in gallery.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Gallery;