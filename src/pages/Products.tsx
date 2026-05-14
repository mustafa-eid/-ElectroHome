import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link, useParams } from 'react-router';
import { Search, SlidersHorizontal, X, ArrowLeft, Star, ChevronDown, Check } from 'lucide-react';
import { products, categories, brands } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

export default function Products() {
  const { category: urlCategory } = useParams<{ category?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync search with URL
  useEffect(() => {
    const s = searchParams.get('search');
    if (s !== null) {
      setSearchQuery(s);
    }
  }, [searchParams]);

  // Sync category with URL
  useEffect(() => {
    if (urlCategory) {
      const cat = categories.find(c => c.slug === urlCategory);
      if (cat) setSelectedCategories([cat.name]);
    } else {
      setSelectedCategories([]);
    }
  }, [urlCategory]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchParams.get('deals') === 'true') {
      result = result.filter(p => p.salePrice !== null);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }

    if (minPrice) {
      result = result.filter(p => (p.salePrice ?? p.price) >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter(p => (p.salePrice ?? p.price) <= Number(maxPrice));
    }

    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    if (inStockOnly) {
      result = result.filter(p => p.inStock);
    }

    if (sort === 'price-low') result.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
    if (sort === 'price-high') result.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
    if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [searchQuery, selectedCategories, selectedBrands, minPrice, maxPrice, minRating, inStockOnly, sort, searchParams]);

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMinPrice('');
    setMaxPrice('');
    setMinRating(0);
    setInStockOnly(false);
    setSearchQuery('');
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('search');
    setSearchParams(newParams);
  };

  const hasActiveFilters = selectedCategories.length > 0 || selectedBrands.length > 0 || minPrice || maxPrice || minRating > 0 || inStockOnly || searchQuery;

  const FilterSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="py-6 border-b border-white/5 last:border-0">
      <h3 className="text-xs uppercase tracking-[0.2em] font-black text-[#48484A] mb-4">{title}</h3>
      {children}
    </div>
  );

  const filterSidebar = (
    <div className="space-y-2">
      {/* Search */}
      <FilterSection title="Search">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#48484A]" />
          <input 
            type="text" 
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-[#B87333] transition-colors"
          />
        </div>
      </FilterSection>

      {/* Categories */}
      <FilterSection title="Categories">
        <div className="space-y-1">
          {categories.map(cat => (
            <button 
              key={cat.slug}
              onClick={() => setSelectedCategories(prev => prev.includes(cat.name) ? prev.filter(c => c !== cat.name) : [...prev, cat.name])}
              className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm transition-all ${selectedCategories.includes(cat.name) ? 'bg-[#B87333]/10 text-[#B87333] font-bold' : 'text-[#8E8E93] hover:bg-white/5'}`}
            >
              <span>{cat.name}</span>
              <span className="text-[10px] opacity-40">{cat.productCount}</span>
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Brands */}
      <FilterSection title="Brands">
        <div className="grid grid-cols-1 gap-2">
          {brands.map(brand => (
            <button 
              key={brand}
              onClick={() => setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand])}
              className="flex items-center gap-3 group text-left"
            >
              <div className={`w-5 h-5 rounded-md border transition-all flex items-center justify-center ${selectedBrands.includes(brand) ? 'bg-[#B87333] border-[#B87333]' : 'border-white/10 group-hover:border-white/30'}`}>
                {selectedBrands.includes(brand) && <Check size={12} className="text-white" />}
              </div>
              <span className={`text-sm transition-colors ${selectedBrands.includes(brand) ? 'text-white' : 'text-[#8E8E93] group-hover:text-white'}`}>{brand}</span>
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="flex items-center gap-2">
          <input 
            type="number" 
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
          />
          <span className="text-[#48484A]">—</span>
          <input 
            type="number" 
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
          />
        </div>
      </FilterSection>

      {/* Rating */}
      <FilterSection title="Minimum Rating">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              onClick={() => setMinRating(star)}
              className={`w-9 h-9 rounded-lg border transition-all flex items-center justify-center ${minRating >= star ? 'bg-[#B87333] border-[#B87333] text-white' : 'border-white/10 text-[#48484A] hover:border-white/30'}`}
            >
              <Star size={14} fill={minRating >= star ? "currentColor" : "none"} />
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Availability */}
      <FilterSection title="Availability">
        <button 
          onClick={() => setInStockOnly(!inStockOnly)}
          className="flex items-center gap-3 group w-full"
        >
          <div className={`w-10 h-5 rounded-full border border-white/10 relative transition-all ${inStockOnly ? 'bg-[#30D158]' : 'bg-black/40'}`}>
            <motion.div 
              animate={{ x: inStockOnly ? 22 : 4 }}
              className="absolute top-1 w-3 h-3 bg-white rounded-full" 
            />
          </div>
          <span className="text-sm text-[#8E8E93]">In Stock Only</span>
        </button>
      </FilterSection>

      {hasActiveFilters && (
        <button 
          onClick={clearFilters}
          className="w-full mt-6 py-3 bg-[#FF453A]/10 text-[#FF453A] rounded-xl text-xs font-black uppercase tracking-widest hover:bg-[#FF453A] hover:text-white transition-all"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <main className="pt-32 pb-20 bg-[#0A0A0B] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Breadcrumb & Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-[#48484A] mb-4">
              <Link to="/" className="hover:text-[#B87333] transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#8E8E93]">Explore Products</span>
            </div>
            <h1 className="text-[clamp(32px,5vw,72px)] font-bold text-white tracking-tighter leading-none" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {urlCategory ? urlCategory.replace('-', ' ') : 'All Products'}
            </h1>
            <p className="text-[#8E8E93] mt-4 font-medium">{filteredProducts.length} items curated for you</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative group">
              <select 
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="appearance-none bg-[#151516] border border-white/10 rounded-2xl pl-6 pr-12 py-4 text-sm font-bold text-white focus:border-[#B87333] outline-none cursor-pointer hover:bg-[#1C1C1F] transition-all min-w-[200px]"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <ChevronDown size={16} className="absolute right-6 top-1/2 -translate-y-1/2 text-[#48484A] pointer-events-none group-hover:text-[#B87333] transition-colors" />
            </div>
            
            <button 
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-[#B87333] text-white px-6 py-4 rounded-2xl font-bold shadow-lg shadow-[#B87333]/20"
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-[300px] shrink-0">
            <div className="sticky top-32 bg-[#151516] p-8 rounded-[32px] border border-white/5 shadow-2xl">
              {filterSidebar}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <AnimatePresence mode="popLayout">
              {filteredProducts.length > 0 ? (
                <motion.div 
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8"
                >
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-32 bg-[#151516] rounded-[40px] border border-white/5"
                >
                  <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search size={32} className="text-[#48484A]" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">No results found</h2>
                  <p className="text-[#8E8E93] mb-8">Try adjusting your filters or search terms.</p>
                  <button onClick={clearFilters} className="btn-primary">Clear All Filters</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] lg:hidden"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[400px] bg-[#0A0A0B] z-[101] flex flex-col border-l border-white/10 lg:hidden"
            >
              <div className="p-8 flex items-center justify-between border-b border-white/5">
                <h2 className="text-2xl font-bold text-white">Filters</h2>
                <button onClick={() => setMobileFiltersOpen(false)} className="p-3 bg-white/5 rounded-full">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-8">
                {filterSidebar}
              </div>
              <div className="p-8 border-t border-white/5 bg-[#151516]">
                <button 
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full py-4 bg-[#B87333] text-white rounded-2xl font-bold"
                >
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
