
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Search } from './components/Search';
import { Pills } from './components/Pills';
import { TasteCarousel } from './components/TasteCarousel';
import { BentoGrid } from './components/BentoGrid';
import { MenuPage } from './components/MenuPage';
import { TabBar } from './components/TabBar';
import { Onboarding } from './components/Onboarding';
import { ProductDeconstructor } from './components/ProductDeconstructor';
import { ProductDetails } from './components/ProductDetails';
import { CartDrawer } from './components/Cart/CartDrawer';
import { KDS } from './components/KDS/index';
import { AdminPanel } from './components/admin/AdminPanel';
import { FoodItem, StockItem, WasteLog, Account, JournalEntry, JournalLine, User, OrderTicket, OrderItem, CartItem, Address, PaymentMethod } from './types';
import { ChefHat, Settings } from 'lucide-react';

// Mock Inventory Data
const INITIAL_STOCK: StockItem[] = [
  { id: 's1', name: 'Angus Beef Patty (Raw)', unit: 'pcs', costPerUnit: 1.80, currentStock: 150, minStockLevel: 50 },
  { id: 's2', name: 'Brioche Bun', unit: 'pcs', costPerUnit: 0.45, currentStock: 200, minStockLevel: 100 },
  { id: 's3', name: 'Cheddar Slice', unit: 'pcs', costPerUnit: 0.15, currentStock: 500, minStockLevel: 100 },
  { id: 's4', name: 'Pickles', unit: 'g', costPerUnit: 0.02, currentStock: 2000, minStockLevel: 500 },
  { id: 's5', name: 'Special Sauce', unit: 'ml', costPerUnit: 0.05, currentStock: 1000, minStockLevel: 200 },
  { id: 's6', name: 'Pepperoni', unit: 'g', costPerUnit: 0.03, currentStock: 3000, minStockLevel: 500 },
  { id: 's7', name: 'Mozzarella', unit: 'g', costPerUnit: 0.015, currentStock: 5000, minStockLevel: 1000 },
  { id: 's8', name: 'Pizza Dough Ball', unit: 'pcs', costPerUnit: 0.80, currentStock: 50, minStockLevel: 20 },
  { id: 's9', name: 'Chicken Wings (Raw)', unit: 'pcs', costPerUnit: 0.50, currentStock: 300, minStockLevel: 100 },
  { id: 's10', name: 'Chicken Breast Fillet', unit: 'pcs', costPerUnit: 1.20, currentStock: 100, minStockLevel: 30 },
  { id: 's11', name: 'Bacon Slices', unit: 'pcs', costPerUnit: 0.30, currentStock: 400, minStockLevel: 100 },
  { id: 's12', name: 'Potato Strips (Frozen)', unit: 'g', costPerUnit: 0.005, currentStock: 10000, minStockLevel: 2000 },
  { id: 's13', name: 'Ice Cream Mix', unit: 'ml', costPerUnit: 0.01, currentStock: 5000, minStockLevel: 1000 },
  { id: 's14', name: 'Onion Rings (Frozen)', unit: 'pcs', costPerUnit: 0.10, currentStock: 500, minStockLevel: 100 },
  { id: 's15', name: 'Lettuce', unit: 'leaf', costPerUnit: 0.05, currentStock: 200, minStockLevel: 50 },
  { id: 's16', name: 'Tomato Slice', unit: 'slice', costPerUnit: 0.08, currentStock: 200, minStockLevel: 50 },
  { id: 's17', name: 'Tortilla', unit: 'pcs', costPerUnit: 0.20, currentStock: 200, minStockLevel: 50 },
  { id: 's18', name: 'Beef (Slow Cooked)', unit: 'g', costPerUnit: 0.025, currentStock: 2000, minStockLevel: 500 },
];

// Initial Chart of Accounts
const INITIAL_ACCOUNTS: Account[] = [
  // Assets
  { id: 'a1', code: '1000', name: 'Cash / Stripe', type: 'ASSET', balance: 15000 },
  { id: 'a2', code: '1200', name: 'Inventory Asset', type: 'ASSET', balance: 2500 }, 
  
  // Liabilities
  { id: 'l1', code: '2000', name: 'Accounts Payable', type: 'LIABILITY', balance: -500 },
  { id: 'l2', code: '2100', name: 'Sales Tax Payable', type: 'LIABILITY', balance: 0 },
  
  // Revenue
  { id: 'r1', code: '4000', name: 'Sales Revenue', type: 'REVENUE', balance: 0 },
  
  // Expenses (COGS)
  { id: 'e1', code: '5000', name: 'Cost of Goods Sold', type: 'EXPENSE', balance: 0 },
  
  // Operating Expenses (OpEx)
  { id: 'e2', code: '5100', name: 'Waste / Spoilage', type: 'EXPENSE', balance: 0 },
  { id: 'e3', code: '5200', name: 'Delivery Wages', type: 'EXPENSE', balance: 0 },
  { id: 'e4', code: '5300', name: 'Merchant Fees (Stripe)', type: 'EXPENSE', balance: 0 },
];

const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Alex Director', email: 'alex@nexus.com', role: 'super_admin', status: 'active', avatar: 'https://i.pravatar.cc/150?u=1', lastActive: 'Online' },
  { id: 'u2', name: 'Sarah Manager', email: 'sarah@nexus.com', role: 'manager', status: 'active', avatar: 'https://i.pravatar.cc/150?u=2', lastActive: '5 min ago' },
  { id: 'u3', name: 'Mike Numbers', email: 'mike@nexus.com', role: 'accountant', status: 'active', avatar: 'https://i.pravatar.cc/150?u=3', lastActive: '1 hr ago' },
  { id: 'u4', name: 'Dave Dash', email: 'dave@nexus.com', role: 'courier', status: 'active', avatar: 'https://i.pravatar.cc/150?u=4', lastActive: 'On Delivery' },
  { id: 'u5', name: 'Jenny Swift', email: 'jenny@nexus.com', role: 'courier', status: 'suspended', avatar: 'https://i.pravatar.cc/150?u=5', lastActive: '2 days ago' },
];

const INITIAL_ORDERS: OrderTicket[] = [
  {
    id: '101',
    orderNumber: '#4291',
    timestamp: Date.now() - 1000 * 60 * 4, // 4 mins ago
    status: 'new',
    items: [
      { id: '1', name: 'Double Angus', modifiers: ['NO ONION'], station: 'grill', status: 'pending' },
      { id: '2', name: 'Fries', modifiers: [], station: 'fryer', status: 'pending' }
    ]
  },
  {
    id: '102',
    orderNumber: '#4292',
    timestamp: Date.now() - 1000 * 60 * 12, // 12 mins ago (LATE)
    status: 'late',
    items: [
      { id: '3', name: 'Spicy Chicken', modifiers: ['EXTRA SAUCE'], station: 'grill', status: 'pending' },
      { id: '4', name: 'Cola', modifiers: [], station: 'drinks', status: 'done' }
    ]
  }
];

const INITIAL_PRODUCTS: FoodItem[] = [
  { 
    id: '1', 
    name: 'Double Angus Smash', 
    description: 'Two smashed beef patties, gooey cheddar, pickles, house sauce.', 
    basePrice: 12.99, 
    rating: 4.9, 
    time: '12 min', 
    calories: 950,
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80', 
    size: 'large',
    tags: ['Best Seller', 'Juicy', 'HighProtein'],
    category: 'burger',
    station: 'grill',
    ingredients: [
        { id: 'b1', name: 'Brioche Bun Top', priceModifier: 0, isRemovable: false, isAdded: true, layer: 7 },
        { id: 'pi1', name: 'Pickles', priceModifier: 0, isRemovable: true, isAdded: true, layer: 6 },
        { id: 'c1', name: 'Cheddar', priceModifier: 1, isRemovable: true, isAdded: true, layer: 5 },
        { id: 'p1', name: 'Angus Patty', priceModifier: 3, isRemovable: true, isAdded: true, layer: 4 },
        { id: 'c2', name: 'Cheddar', priceModifier: 1, isRemovable: true, isAdded: true, layer: 3 },
        { id: 'p2', name: 'Angus Patty', priceModifier: 3, isRemovable: true, isAdded: true, layer: 2 },
        { id: 'b2', name: 'Brioche Bun Bottom', priceModifier: 0, isRemovable: false, isAdded: true, layer: 1 },
    ],
    recipe: [
        { stockItemId: 's1', quantity: 2 }, 
        { stockItemId: 's2', quantity: 1 }, 
        { stockItemId: 's3', quantity: 2 }, 
        { stockItemId: 's4', quantity: 20 },
        { stockItemId: 's5', quantity: 30 },
    ]
  },
  {
    id: '8',
    name: 'Classic Cheeseburger',
    description: 'A timeless classic. 1/4lb beef patty, cheddar, lettuce, tomato, onion.',
    basePrice: 8.99,
    rating: 4.5,
    time: '8 min',
    calories: 550,
    imageUrl: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=800&q=80',
    size: 'medium',
    tags: ['Classic', 'Beef'],
    category: 'burger',
    station: 'grill',
    ingredients: [
        { id: 'b1', name: 'Brioche Bun Top', priceModifier: 0, isRemovable: false, isAdded: true, layer: 6 },
        { id: 'l1', name: 'Lettuce', priceModifier: 0, isRemovable: true, isAdded: true, layer: 5 },
        { id: 't1', name: 'Tomato', priceModifier: 0, isRemovable: true, isAdded: true, layer: 4 },
        { id: 'c1', name: 'Cheddar', priceModifier: 1, isRemovable: true, isAdded: true, layer: 3 },
        { id: 'p1', name: 'Angus Patty', priceModifier: 3, isRemovable: true, isAdded: true, layer: 2 },
        { id: 'b2', name: 'Brioche Bun Bottom', priceModifier: 0, isRemovable: false, isAdded: true, layer: 1 },
    ],
    recipe: [
        { stockItemId: 's1', quantity: 1 },
        { stockItemId: 's2', quantity: 1 },
        { stockItemId: 's3', quantity: 1 },
        { stockItemId: 's15', quantity: 1 },
        { stockItemId: 's16', quantity: 2 },
    ]
  },
  {
    id: '9',
    name: 'Spicy Chicken Deluxe',
    description: 'Crispy fried chicken breast, spicy mayo, pickles, toasted bun.',
    basePrice: 9.50,
    rating: 4.8,
    time: '10 min',
    calories: 680,
    imageUrl: 'https://images.unsplash.com/photo-1615557960916-5f4791effe9d?auto=format&fit=crop&w=800&q=80',
    size: 'medium',
    tags: ['Spicy', 'Chicken', 'Crispy'],
    category: 'chicken',
    station: 'fryer',
    ingredients: [
        { id: 'b1', name: 'Brioche Bun Top', priceModifier: 0, isRemovable: false, isAdded: true, layer: 5 },
        { id: 'm1', name: 'Spicy Mayo', priceModifier: 0, isRemovable: true, isAdded: true, layer: 4 },
        { id: 'pi1', name: 'Pickles', priceModifier: 0, isRemovable: true, isAdded: true, layer: 3 },
        { id: 'c1', name: 'Chicken Fillet', priceModifier: 0, isRemovable: true, isAdded: true, layer: 2 },
        { id: 'b2', name: 'Brioche Bun Bottom', priceModifier: 0, isRemovable: false, isAdded: true, layer: 1 },
    ],
    recipe: [
        { stockItemId: 's10', quantity: 1 },
        { stockItemId: 's2', quantity: 1 },
        { stockItemId: 's4', quantity: 15 },
        { stockItemId: 's5', quantity: 20 },
    ]
  },
  {
    id: '10',
    name: 'Bacon King Stack',
    description: 'Two flame-grilled patties topped with thick-cut smoked bacon and melted cheese.',
    basePrice: 14.50,
    rating: 4.9,
    time: '14 min',
    calories: 1150,
    imageUrl: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    size: 'large',
    tags: ['Meat Lover', 'Bacon', 'HighProtein'],
    category: 'burger',
    station: 'grill',
    ingredients: [
        { id: 'b1', name: 'Brioche Bun Top', priceModifier: 0, isRemovable: false, isAdded: true, layer: 7 },
        { id: 'ba1', name: 'Bacon', priceModifier: 2, isRemovable: true, isAdded: true, layer: 6 },
        { id: 'c1', name: 'Cheddar', priceModifier: 1, isRemovable: true, isAdded: true, layer: 5 },
        { id: 'p1', name: 'Angus Patty', priceModifier: 3, isRemovable: true, isAdded: true, layer: 4 },
        { id: 'c2', name: 'Cheddar', priceModifier: 1, isRemovable: true, isAdded: true, layer: 3 },
        { id: 'p2', name: 'Angus Patty', priceModifier: 3, isRemovable: true, isAdded: true, layer: 2 },
        { id: 'b2', name: 'Brioche Bun Bottom', priceModifier: 0, isRemovable: false, isAdded: true, layer: 1 },
    ],
    recipe: [
        { stockItemId: 's1', quantity: 2 },
        { stockItemId: 's2', quantity: 1 },
        { stockItemId: 's3', quantity: 2 },
        { stockItemId: 's11', quantity: 4 },
    ]
  },
  { 
    id: '2', 
    name: 'Pepperoni Feast', 
    description: 'Double pepperoni, extra mozzarella, crispy crust.', 
    basePrice: 18.50,
    rating: 4.7, 
    time: '25 min', 
    calories: 1200,
    imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80', 
    size: 'medium',
    tags: ['Spicy', 'Classic'],
    category: 'pizza',
    station: 'grill',
    ingredients: [],
    recipe: [
        { stockItemId: 's8', quantity: 1 },
        { stockItemId: 's7', quantity: 150 },
        { stockItemId: 's6', quantity: 80 },
    ]
  },
  { 
    id: '3', 
    name: 'Crispy Wings Bucket', 
    description: '12pcs golden fried chicken with secret spice mix.', 
    basePrice: 22.99,
    rating: 4.8, 
    time: '20 min', 
    calories: 850,
    imageUrl: 'https://images.unsplash.com/photo-1626082927389-d16097d8b637?auto=format&fit=crop&w=800&q=80', 
    size: 'tall',
    tags: ['Family Size', 'Hot', 'Shareable'],
    category: 'chicken',
    station: 'fryer',
    ingredients: [],
    recipe: [
        { stockItemId: 's9', quantity: 12 },
    ]
  },
  { 
    id: '4', 
    name: 'Golden Fries', 
    description: 'Perfectly salted shoestring fries. Golden and crispy.', 
    basePrice: 4.99, 
    rating: 4.6, 
    time: '5 min', 
    calories: 320,
    imageUrl: 'https://images.unsplash.com/photo-1573080496987-a199f8cd4058?auto=format&fit=crop&w=800&q=80', 
    size: 'small',
    tags: ['Vegan', 'Crispy', 'GlutenFree'],
    category: 'burger',
    station: 'fryer',
    ingredients: [],
    recipe: [
        { stockItemId: 's12', quantity: 150 },
    ]
  },
  {
    id: '11',
    name: 'Onion Rings',
    description: 'Thick cut onion rings battered and fried to perfection.',
    basePrice: 5.99,
    rating: 4.4,
    time: '6 min',
    calories: 400,
    imageUrl: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=800&q=80',
    size: 'small',
    tags: ['Vegetarian', 'Crispy', 'Side'],
    category: 'burger',
    station: 'fryer',
    ingredients: [],
    recipe: [
        { stockItemId: 's14', quantity: 8 },
    ]
  },
  { 
    id: '5', 
    name: 'Strawberry Frost', 
    description: 'Real strawberries blended with vanilla cream.', 
    basePrice: 6.50,
    rating: 4.9, 
    time: '5 min', 
    calories: 450,
    imageUrl: 'https://images.unsplash.com/photo-1579954115563-e72bf1381629?auto=format&fit=crop&w=800&q=80', 
    size: 'small',
    tags: ['Sweet', 'Cold', 'GlutenFree'],
    category: 'dessert',
    station: 'drinks',
    ingredients: [],
    recipe: [
        { stockItemId: 's13', quantity: 300 },
    ]
  },
  {
    id: '12',
    name: 'Chocolate Shake',
    description: 'Rich chocolate fudge blended with soft serve ice cream.',
    basePrice: 6.50,
    rating: 4.7,
    time: '5 min',
    calories: 500,
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    size: 'small',
    tags: ['Sweet', 'Chocolate', 'Cold'],
    category: 'dessert',
    station: 'drinks',
    ingredients: [],
    recipe: [
        { stockItemId: 's13', quantity: 300 },
    ]
  },
  {
    id: '7',
    name: 'Birria Tacos',
    description: 'Slow cooked beef with consommé dip and melted cheese.',
    basePrice: 14.00,
    rating: 4.9,
    time: '18 min',
    calories: 700,
    imageUrl: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80',
    size: 'medium',
    tags: ['Trending', 'Mexican', 'Spicy'],
    category: 'tacos',
    station: 'grill',
    ingredients: [],
    recipe: [
        { stockItemId: 's17', quantity: 3 },
        { stockItemId: 's18', quantity: 150 },
        { stockItemId: 's7', quantity: 50 },
    ]
  }
];

function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [dietaryPreferences, setDietaryPreferences] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Navigation State
  const [currentTab, setCurrentTab] = useState('home');

  // Selection State
  const [detailItem, setDetailItem] = useState<FoodItem | null>(null); // For ProductDetails
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null); // For ProductDeconstructor (Customize)
  
  // App State
  const [stock, setStock] = useState<StockItem[]>(INITIAL_STOCK);
  const [wasteLogs, setWasteLogs] = useState<WasteLog[]>([]);
  const [accounts, setAccounts] = useState<Account[]>(INITIAL_ACCOUNTS);
  const [journal, setJournal] = useState<JournalEntry[]>([]);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [orders, setOrders] = useState<OrderTicket[]>(INITIAL_ORDERS);
  
  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // App View Mode
  const [viewMode, setViewMode] = useState<'customer' | 'kds' | 'admin'>('customer');

  const handleOnboardingComplete = (prefs: string[]) => {
    setDietaryPreferences(prefs);
    setShowOnboarding(false);
  };

  const handleUpdateStock = (id: string, updates: Partial<StockItem>) => {
    setStock(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  const handleAddUser = (newUser: Omit<User, 'id'>) => {
    const user: User = { ...newUser, id: `u${Date.now()}` };
    setUsers(prev => [user, ...prev]);
  };

  const handleUpdateUser = (id: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updates } : u));
  };

  const handleDeleteUser = (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
        setUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  const handleBumpOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
  };

  const postJournalEntry = (description: string, lines: Omit<JournalLine, 'accountName'>[]) => {
    const newEntry: JournalEntry = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      timestamp: Date.now(),
      description,
      lines: lines.map(line => ({
        ...line,
        accountName: accounts.find(a => a.id === line.accountId)?.name || 'Unknown'
      }))
    };
    setJournal(prev => [newEntry, ...prev]);
    setAccounts(prevAccounts => {
      return prevAccounts.map(acc => {
        const line = lines.find(l => l.accountId === acc.id);
        if (line) {
          return { ...acc, balance: acc.balance + line.debit - line.credit };
        }
        return acc;
      });
    });
  };

  const handleLogWaste = (itemId: string, quantity: number, reason: WasteLog['reason']) => {
    const stockItem = stock.find(s => s.id === itemId);
    if (!stockItem) return;

    setStock(prev => prev.map(item => 
      item.id === itemId ? { ...item, currentStock: Math.max(0, item.currentStock - quantity) } : item
    ));

    const cost = stockItem.costPerUnit * quantity;
    const newLog: WasteLog = {
      id: Date.now().toString(),
      stockItemId: itemId,
      stockItemName: stockItem.name,
      quantity,
      cost,
      reason,
      timestamp: Date.now()
    };
    setWasteLogs(prev => [newLog, ...prev]);

    postJournalEntry(`Waste: ${quantity}x ${stockItem.name} (${reason})`, [
      { accountId: 'e2', debit: cost, credit: 0 }, 
      { accountId: 'a2', debit: 0, credit: cost },
    ]);
  };

  // ---- CART & CHECKOUT LOGIC ----

  const handleAddToCart = (item: FoodItem, price: number = item.basePrice, mods: string[] = []) => {
    setSelectedItem(null);
    setDetailItem(null); // Close details if open
    
    // Check if same item with same mods exists
    const existingItem = cart.find(c => c.foodId === item.id && JSON.stringify(c.modifiers) === JSON.stringify(mods));
    
    if (existingItem) {
        setCart(prev => prev.map(c => c.id === existingItem.id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
        const newItem: CartItem = {
            id: Math.random().toString(36).substr(2, 9),
            foodId: item.id,
            name: item.name,
            price: price,
            quantity: 1,
            modifiers: mods,
            image: item.imageUrl,
            station: item.station,
            originalItem: item
        };
        setCart(prev => [...prev, newItem]);
    }
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
      setCart(prev => prev.map(item => {
          if (item.id === id) {
              const newQty = item.quantity + delta;
              return newQty > 0 ? { ...item, quantity: newQty } : item;
          }
          return item;
      }));
  };

  const handleRemoveCartItem = (id: string) => {
      setCart(prev => prev.filter(c => c.id !== id));
  };

  const handleCheckout = (address: Address, payment: PaymentMethod) => {
    // 1. Calculate Totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxRate = 0.08;
    const taxAmount = subtotal * taxRate;
    const deliveryCost = 2.50;
    const totalRevenue = subtotal + deliveryCost + taxAmount;
    const netRevenue = subtotal; // Revenue without tax/fees

    // 2. Reduce Inventory (Simulated)
    let totalCOGS = 0;
    const newStock = [...stock];

    cart.forEach(cartItem => {
        const product = cartItem.originalItem;
        if (product.recipe) {
            product.recipe.forEach(recipeItem => {
                const stockItemIndex = newStock.findIndex(s => s.id === recipeItem.stockItemId);
                if (stockItemIndex >= 0) {
                    const deduction = recipeItem.quantity * cartItem.quantity;
                    newStock[stockItemIndex].currentStock = Math.max(0, newStock[stockItemIndex].currentStock - deduction);
                    totalCOGS += newStock[stockItemIndex].costPerUnit * deduction;
                }
            });
        }
    });
    setStock(newStock);

    // 3. Create Order for KDS
    const newOrder: OrderTicket = {
        id: Date.now().toString(),
        orderNumber: `#${Math.floor(Math.random() * 9000) + 1000}`,
        timestamp: Date.now(),
        status: 'new',
        customerName: 'Alex Director', // Mocked user
        deliveryAddress: address.street,
        totalAmount: totalRevenue,
        items: cart.map(c => ({
            id: Math.random().toString(),
            name: c.name,
            modifiers: c.modifiers,
            station: c.station,
            status: 'pending'
        }))
    };
    setOrders(prev => [newOrder, ...prev]);

    // 4. Create Accounting Journal Entry
    const merchantFee = totalRevenue * 0.029 + 0.30;
    const totalOpEx = merchantFee + deliveryCost;

    const journalLines: Omit<JournalLine, 'accountName'>[] = [];
    
    // Debit Cash (Asset) -> We got money
    journalLines.push({ accountId: 'a1', debit: totalRevenue, credit: 0 });
    
    // Credit Revenue (Income)
    journalLines.push({ accountId: 'r1', debit: 0, credit: netRevenue });
    
    // Credit Sales Tax Payable (Liability)
    journalLines.push({ accountId: 'l2', debit: 0, credit: taxAmount });
    
    // Handle COGS
    if (totalCOGS > 0) {
        journalLines.push({ accountId: 'e1', debit: totalCOGS, credit: 0 }); // Debit Expenses
        journalLines.push({ accountId: 'a2', debit: 0, credit: totalCOGS }); // Credit Inventory Asset
    }

    // Handle OpEx (Fees & Delivery Wages)
    journalLines.push({ accountId: 'e4', debit: merchantFee, credit: 0 }); // Stripe Fee
    journalLines.push({ accountId: 'e3', debit: deliveryCost, credit: 0 }); // Courier Pay
    journalLines.push({ accountId: 'a1', debit: 0, credit: totalOpEx }); // Cash out for fees

    postJournalEntry(`Order ${newOrder.orderNumber}`, journalLines);

    // 5. Cleanup
    setCart([]);
    setIsCartOpen(false);
  };

  const handleTabClick = (id: string) => {
      if (id === 'cart') {
          setIsCartOpen(true);
      } else if (id === 'kds') {
          setViewMode('kds');
      } else if (id === 'admin') {
          setViewMode('admin');
      } else {
          setCurrentTab(id);
          setViewMode('customer');
      }
  };

  if (viewMode === 'kds') {
    return <KDS orders={orders} onBumpOrder={handleBumpOrder} onClose={() => setViewMode('customer')} />;
  }

  if (viewMode === 'admin') {
    return (
      <AdminPanel 
        products={INITIAL_PRODUCTS} 
        stock={stock}
        wasteLogs={wasteLogs}
        accounts={accounts}
        journal={journal}
        users={users}
        onUpdateStock={handleUpdateStock}
        onLogWaste={handleLogWaste}
        onAddUser={handleAddUser}
        onUpdateUser={handleUpdateUser}
        onDeleteUser={handleDeleteUser}
        onClose={() => setViewMode('customer')} 
      />
    );
  }

  return (
    <div className="min-h-screen relative pb-32 overflow-x-hidden">
      {/* Onboarding Overlay */}
      {showOnboarding && <Onboarding onComplete={handleOnboardingComplete} />}

      {/* Cart Drawer Overlay */}
      {isCartOpen && (
          <CartDrawer 
            items={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onClose={() => setIsCartOpen(false)}
            onCheckout={handleCheckout}
          />
      )}

      {/* Product Details Page */}
      {detailItem && (
         <ProductDetails 
            item={detailItem}
            onClose={() => setDetailItem(null)}
            onCustomize={() => {
                setSelectedItem(detailItem); // Open Deconstructor
                setDetailItem(null); // Close Details
            }}
            onQuickAdd={() => handleAddToCart(detailItem)}
         />
      )}

      {/* Product Deconstructor (Customization) Drawer */}
      {selectedItem && (
        <ProductDeconstructor 
            item={selectedItem} 
            onClose={() => setSelectedItem(null)} 
            onAddToCart={handleAddToCart}
        />
      )}

      <Header />
      
      <main className="pt-24 max-w-7xl mx-auto px-5">
        <Search onSearch={setSearchQuery} />

        <div className="mb-6">
           <Pills activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
        </div>
        
        {/* VIEW: HOME */}
        {currentTab === 'home' && !searchQuery && (
          <div className="mt-8 space-y-12 animate-[fadeIn_0.5s_ease-out]">
             <div>
                <div className="flex items-end justify-between px-1 mb-6">
                    <h2 className="text-3xl font-black text-white italic tracking-tighter">Taste Carousel</h2>
                    <span className="text-xs font-bold text-bun/50 uppercase tracking-widest mb-1">Swipe 3D</span>
                </div>
                <TasteCarousel
                    items={INITIAL_PRODUCTS}
                    searchQuery={searchQuery} 
                    activeCategory={activeCategory} 
                    dietaryPreferences={dietaryPreferences}
                    onItemClick={setDetailItem} 
                    onAddToCart={(item) => handleAddToCart(item)}
                />
             </div>

             <div className="pb-10">
                <div className="flex items-end justify-between px-1 mb-6">
                    <h2 className="text-3xl font-black text-white italic tracking-tighter">For You</h2>
                    <span className="text-xs font-bold text-bun/50 uppercase tracking-widest mb-1">Top Picks</span>
                </div>
                <BentoGrid
                    items={INITIAL_PRODUCTS.filter(p => p.tags.includes('Best Seller') || p.tags.includes('Trending'))}
                    searchQuery={searchQuery} 
                    activeCategory={activeCategory} 
                    dietaryPreferences={dietaryPreferences}
                    onItemClick={setDetailItem}
                />
             </div>
          </div>
        )}

        {/* VIEW: MENU / SEARCH (Explore) */}
        {(currentTab === 'search' || searchQuery) && (
            <MenuPage 
                items={INITIAL_PRODUCTS}
                searchQuery={searchQuery}
                activeCategory={activeCategory}
                dietaryPreferences={dietaryPreferences}
                onItemClick={setDetailItem}
            />
        )}

        {/* Placeholder for Profile */}
        {currentTab === 'profile' && (
            <div className="flex flex-col items-center justify-center py-20 animate-[fadeIn_0.3s]">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-flame to-cheese p-1 mb-4">
                    <img src="https://i.pravatar.cc/150?u=1" alt="Profile" className="w-full h-full rounded-full border-4 border-[#0F0F11]" />
                </div>
                <h2 className="text-2xl font-black text-white">Alex Director</h2>
                <p className="text-zinc-500 font-medium">Gold Member</p>
            </div>
        )}

      </main>

      <TabBar activeTab={currentTab} onTabClick={handleTabClick} cartCount={cart.reduce((a, b) => a + b.quantity, 0)} />
    </div>
  );
}

export default App;
