"use client"

import { PRODUCT_CATEGORIES } from "@/domain/constants/products"

interface CategoryFilterProps {
  selectedCategory: string | null
  onCategoryChange: (category: string | null) => void
}

export default function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div id="category-filter" className="flex flex-wrap gap-3 justify-center py-6 px-4">
      <button
        onClick={() => onCategoryChange(null)}
        className={`px-6 py-2 rounded-full font-medium transition-all ${
          selectedCategory === null
            ? "bg-red-900 text-white shadow-lg"
            : "bg-white text-gray-800 border-2 border-red-300 hover:border-red-500"
        }`}
        id="filter-all"
      >
        Todos
      </button>
      {Object.entries(PRODUCT_CATEGORIES).map(([key, value]) => (
        <button
          key={key}
          onClick={() => onCategoryChange(key)}
          className={`px-6 py-2 rounded-full font-medium transition-all ${
            selectedCategory === key ? "text-white shadow-lg" : "bg-white border-2 hover:shadow-md hover:bg-red-700 hover:text-white"
          }`}
          style={{
            backgroundColor: selectedCategory === key ? value.color : "white",
            borderColor: value.color,
            color: selectedCategory === key ? "white" : value.color,
          }}
          id={`filter-${key}`}
        >
          {value.label}
        </button>
      ))}
    </div>
  )
}
