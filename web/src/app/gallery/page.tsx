import { Badge } from "@/components/ui/badge";

export default function GalleryPage() {
    const photos = [
        { id: 1, category: "Food Drive", src: "https://placehold.co/600x400/e2e8f0/1e293b?text=Food+Distribution+1" },
        { id: 2, category: "Education", src: "https://placehold.co/600x400/e2e8f0/1e293b?text=School+Visit" },
        { id: 3, category: "Events", src: "https://placehold.co/600x400/e2e8f0/1e293b?text=Birthday+Celebration" },
        { id: 4, category: "Animals", src: "https://placehold.co/600x400/e2e8f0/1e293b?text=Feeding+Dogs" },
        { id: 5, category: "Health", src: "https://placehold.co/600x400/e2e8f0/1e293b?text=Medical+Camp" },
        { id: 6, category: "Food Drive", src: "https://placehold.co/600x400/e2e8f0/1e293b?text=Daily+Annadanam" },
    ];

    return (
        <div className="min-h-screen bg-background pb-20">
            <section className="bg-primary text-primary-foreground py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Impact Gallery</h1>
                    <p className="text-xl max-w-2xl mx-auto opacity-90">
                        A glimpse into the lives we've touched and the smiles we've created.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12">
                {/* Filters (Mock) */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {['All', 'Food', 'Education', 'Animals', 'Events'].map((filter) => (
                        <Badge
                            key={filter}
                            variant={filter === 'All' ? 'secondary' : 'outline'}
                            className="px-6 py-2 text-sm cursor-pointer hover:bg-secondary hover:text-white transition-colors"
                        >
                            {filter}
                        </Badge>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {photos.map((photo) => (
                        <div key={photo.id} className="relative group overflow-hidden rounded-xl shadow-sm aspect-[4/3]">
                            <img
                                src={photo.src}
                                alt={photo.category}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Badge className="bg-secondary text-white">{photo.category}</Badge>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
