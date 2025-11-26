import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface AddItemFormProps {
  onAdd: (name: string, quantity: string) => void;
}

export const AddItemForm: React.FC<AddItemFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim(), quantity.trim());
      setName('');
      setQuantity('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 transition-all hover:shadow-md">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-grow">
          <label htmlFor="item-name" className="sr-only">Название товара</label>
          <input
            id="item-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Что нужно купить? (напр. Молоко)"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all placeholder:text-gray-400 bg-gray-50/50 focus:bg-white"
            autoComplete="off"
          />
        </div>
        <div className="w-full sm:w-32">
          <label htmlFor="item-quantity" className="sr-only">Количество</label>
          <input
            id="item-quantity"
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Кол-во"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all placeholder:text-gray-400 bg-gray-50/50 focus:bg-white"
            autoComplete="off"
          />
        </div>
        <button
          type="submit"
          disabled={!name.trim()}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-medium transition-all sm:w-auto w-full active:scale-95 duration-200 shadow-blue-200 shadow-lg disabled:shadow-none"
        >
          <Plus size={20} />
          <span className="sm:hidden md:inline">Добавить</span>
        </button>
      </div>
    </form>
  );
};