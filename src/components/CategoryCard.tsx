import { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <div className="bg-gray-100 rounded-lg p-6 hover:shadow-md transition-shadow">
      <h3 
        className="text-lg font-bold text-gray-900 mb-1"
        data-testid="category-title"
      >
        {category.title}
      </h3>
      <p 
        className="text-sm text-gray-600 mb-4"
        data-testid="category-subtitle"
      >
        {category.subtitle}
      </p>
      <a
        href={category.href}
        className="btn-secondary inline-flex"
        data-testid="category-cta"
      >
        Cek detail
      </a>
    </div>
  );
}
