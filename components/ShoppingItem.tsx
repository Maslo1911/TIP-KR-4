import React from 'react';
import { Trash2, Check } from 'lucide-react';
import { ShoppingItem as ShoppingItemType } from '../types';

interface ShoppingItemProps {
  item: ShoppingItemType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ShoppingItem: React.FC<ShoppingItemProps> = ({ item, onToggle, onDelete }) => {
  return (
    <div 
      className={`group flex items-center justify-between p-4 mb-3 rounded-xl border transition-all duration-300 ${
        item.isBought 
          ? 'bg-gray-50 border-gray-100' 
          : 'bg-white border-gray-100 shadow-sm hover:shadow-md hover:border-blue-100'
      }`}
    >
      <div className="flex items-center gap-4 flex-grow cursor-pointer select-none" onClick={() => onToggle(item.id)}>
        <div className={`
          flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
          ${item.isBought 
            ? 'bg-green-500 border-green-500 scale-110' 
            : 'border-gray-300 group-hover:border-blue-400'
          }
        `}>
          {item.isBought && <Check size={14} className="text-white" strokeWidth={3} />}
        </div>
        
        <div className="flex-grow min-w-0">
          <h3 className={`font-medium truncate transition-all duration-300 ${item.isBought ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
            {item.name}
          </h3>
          {item.quantity && (
            <p className={`text-xs mt-0.5 ${item.isBought ? 'text-gray-300' : 'text-blue-500 font-medium'}`}>
              {item.quantity}
            </p>
          )}
        </div>
      </div>

      <button
        onClick={() => onDelete(item.id)}
        className={`
          p-2 rounded-lg ml-2 transition-all duration-200
          ${item.isBought 
            ? 'text-gray-300 hover:text-red-500 hover:bg-red-50' 
            : 'text-gray-300 lg:opacity-0 lg:group-hover:opacity-100 hover:text-red-500 hover:bg-red-50'
          }
        `}
        aria-label="Удалить товар"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};