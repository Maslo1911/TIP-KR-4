import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingCart, ClipboardList, CheckCircle2, Trash2 } from 'lucide-react';
import { ShoppingItem, FilterType, FilterOption } from './types';
import { AddItemForm } from './components/AddItemForm';
import { ShoppingItem as ShoppingItemComponent } from './components/ShoppingItem';

const FILTER_OPTIONS: FilterOption[] = [
  { id: 'all', label: 'Все' },
  { id: 'active', label: 'Купить' },
  { id: 'completed', label: 'Куплено' },
];

function App() {
  // Load from local storage
  const [items, setItems] = useState<ShoppingItem[]>(() => {
    try {
      const saved = localStorage.getItem('shopping-list-v1');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to load items', e);
      return [];
    }
  });

  const [filter, setFilter] = useState<FilterType>('all');

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('shopping-list-v1', JSON.stringify(items));
  }, [items]);

  const addItem = (name: string, quantity: string) => {
    const newItem: ShoppingItem = {
      id: crypto.randomUUID(),
      name,
      quantity,
      isBought: false,
      createdAt: Date.now(),
    };
    setItems(prev => [newItem, ...prev]);
  };

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, isBought: !item.isBought } : item
    ));
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCompleted = () => {
    if (window.confirm('Вы уверены, что хотите удалить все купленные товары?')) {
      setItems(prev => prev.filter(item => !item.isBought));
    }
  };

  const filteredItems = useMemo(() => {
    switch (filter) {
      case 'active':
        return items.filter(item => !item.isBought);
      case 'completed':
        return items.filter(item => item.isBought);
      default:
        return items;
    }
  }, [items, filter]);

  const stats = useMemo(() => {
    const total = items.length;
    const completed = items.filter(i => i.isBought).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, percentage };
  }, [items]);

  return (
    <div className="min-h-screen pb-10">
      {/* Header */}
      <header className="bg-white sticky top-0 z-10 border-b border-gray-200 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-200">
                <ShoppingCart className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Мой Список</h1>
                <p className="text-xs text-gray-500 font-medium">{stats.completed} из {stats.total} куплено</p>
              </div>
            </div>
            {stats.percentage > 0 && (
              <div className="hidden sm:flex flex-col items-end">
                <div className="text-sm font-semibold text-blue-600 mb-1">{stats.percentage}%</div>
                <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${stats.percentage}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Progress Bar for Mobile */}
        {stats.total > 0 && (
          <div className="sm:hidden mb-6">
            <div className="flex justify-between text-xs font-medium text-gray-500 mb-2">
              <span>Прогресс</span>
              <span className="text-blue-600">{stats.percentage}%</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${stats.percentage}%` }}
              />
            </div>
          </div>
        )}

        <AddItemForm onAdd={addItem} />

        {/* Filters */}
        {items.length > 0 && (
          <div className="flex items-center justify-between mb-4 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
            <div className="flex bg-gray-200/50 p-1 rounded-xl">
              {FILTER_OPTIONS.map(option => (
                <button
                  key={option.id}
                  onClick={() => setFilter(option.id)}
                  className={`
                    px-4 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap
                    ${filter === option.id 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
                    }
                  `}
                >
                  {option.label}
                  <span className="ml-2 text-xs opacity-60">
                    {option.id === 'all' ? items.length : 
                     option.id === 'active' ? items.length - stats.completed : 
                     stats.completed}
                  </span>
                </button>
              ))}
            </div>
            
            {stats.completed > 0 && (
              <button 
                onClick={clearCompleted}
                className="ml-4 text-xs font-medium text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                <Trash2 size={12} />
                Очистить
              </button>
            )}
          </div>
        )}

        {/* List */}
        <div className="space-y-1">
          {filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <ShoppingItemComponent
                key={item.id}
                item={item}
                onToggle={toggleItem}
                onDelete={deleteItem}
              />
            ))
          ) : (
            <div className="text-center py-16 px-4">
              <div className="bg-white w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 shadow-sm border border-gray-100">
                {filter === 'all' ? (
                  <ClipboardList className="text-gray-300" size={32} />
                ) : filter === 'active' ? (
                  <CheckCircle2 className="text-green-300" size={32} />
                ) : (
                  <ShoppingCart className="text-blue-300" size={32} />
                )}
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                {filter === 'all' ? 'Список пуст' : 
                 filter === 'active' ? 'Все куплено!' : 
                 'Пока ничего не куплено'}
              </h3>
              <p className="text-gray-500 text-sm max-w-xs mx-auto">
                {filter === 'all' ? 'Добавьте товары, которые планируете купить в ближайшее время.' :
                 filter === 'active' ? 'Отличная работа! Вы купили все товары из списка.' :
                 'Отмечайте товары галочкой, когда положите их в корзину.'}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;