import { useEffect, useState } from "react";
import Card from "../../components/static/card";
import api from "../../Utils/api";

type Product = {
  _id: string;
  name: string;
  category: string;
  basePrice: number;
  colors: string[];
  sizes: string[];
  images: string[];
  comingSoon: boolean;
  badge: string | null;
  active: boolean;
  description?: string;
};

type ProductsResponse = {
  success: boolean;
  count: number;
  products: Product[];
};

const Gallery = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get<ProductsResponse>(
          "/api/products/list-products"
        );
        if (!cancelled) {
          // guard: never set undefined
          setProducts(res.data?.products ?? []);
        }
      } catch (e) {
        if (!cancelled) {
          setProducts([]); // guard: reset to empty, not undefined
          setError(e instanceof Error ? e.message : "Failed to load designs");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className="min-h-screen w-full bg-slate-50 px-4 py-12"
      id="gallery"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h2 className="animate-[slideUp_0.5s_ease] text-3xl font-extrabold text-[#0D234F] sm:text-5xl">
            Our Christian Designs
          </h2>
          <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-[#f81121]" />
          <p className="mx-auto mt-4 max-w-md text-sm text-slate-500 sm:text-base">
            Pick a design to start customizing your own T-shirt.
          </p>
        </div>

        {loading && (
          <div className="flex justify-center py-20">
            <span className="h-8 w-8 animate-spin rounded-full border-4 border-[#0D234F] border-t-transparent" />
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center gap-3 py-20">
            <p className="text-sm text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="rounded-lg bg-[#0D234F] px-4 py-2 text-sm font-semibold text-white"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (products?.length ?? 0) === 0 && (
          <p className="py-20 text-center text-sm text-slate-500">
            No designs available yet.
          </p>
        )}

        {!loading && !error && (products?.length ?? 0) > 0 && (
          <div className="grid grid-cols-2 justify-items-center gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p, i) => (
              <div
                key={p._id}
                className="w-full animate-[slideUp_0.5s_ease_both]"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <Card
                  id={p._id}
                  image={p.images?.[0] ?? ""}
                  name={p.name}
                  category={p.category}
                  price={p.basePrice?.toLocaleString() ?? "0"}
                  color={p.colors?.[0] ?? ""}
                  size={p.sizes?.[0] ?? ""}
                  description={p.badge ?? ""}
                  comingSoon={p.comingSoon}
                  button="Shop Design"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Gallery;