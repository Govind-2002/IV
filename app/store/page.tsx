'use client';

import { useState, useEffect, useMemo } from 'react';
import type { Product } from '@/types';
import { mockProducts, productCategories } from '@/lib/mock-data';
import ProductCard from './components/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Filter, Search, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function StorePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<string>('default'); // e.g., 'price-asc', 'price-desc'
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    let products = mockProducts;
    if (selectedCategory !== 'All') {
      products = products.filter(product => product.category === selectedCategory);
    }
    if (searchTerm) {
      products = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (sortBy === 'price-asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      products.sort((a, b) => b.price - a.price);
    }
    setFilteredProducts(products);
  }, [selectedCategory, searchTerm, sortBy]);

  const currentProducts = useMemo(() => {
    return filteredProducts;
  }, [filteredProducts]);

  if (!isClient) {
    // Basic skeleton or loading state
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-1/4 lg:w-1/5 space-y-6">
            {/* Skeleton for filters */}
          </aside>
          <main className="flex-1">
            {/* Skeleton for product grid */}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-1/4 lg:w-1/5">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Filter size={20} /> Refine Your Search
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label htmlFor="search-product" className="block text-sm font-medium text-gray-700 mb-1">Search Products</label>
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="search-product"
                    type="text"
                    placeholder="Search items..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="category-select-store" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger id="category-select-store">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Categories</SelectItem>
                    {productCategories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label htmlFor="sort-by-select" className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger id="sort-by-select">
                    <SelectValue placeholder="Default" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    {/* Add more sorting options like 'newest', 'popularity' */}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          <div className="mt-8">
            <Button asChild className="w-full">
              <Link href="/cart" className="flex items-center justify-center gap-2">
                <ShoppingCart size={18} /> View Cart
              </Link>
            </Button>
          </div>
        </aside>

        {/* Products Grid */}
        <main className="flex-1">
          <h1 className="text-3xl font-bold mb-8">Our Cultural Collection</h1>
          {currentProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {currentProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground">No products found matching your criteria.</p>
              <Button variant="link" onClick={() => {
                setSelectedCategory('All');
                setSearchTerm('');
                setSortBy('default');
              }}>Clear Filters</Button>
            </div>
          )}
          {/* Pagination can be added here */}
        </main>
      </div>
    </div>
  );
}
