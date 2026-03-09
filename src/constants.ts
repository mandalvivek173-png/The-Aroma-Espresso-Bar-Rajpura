export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  category: string;
  calories?: string;
  isVeg?: boolean;
  isOutOfStock?: boolean;
  image: string;
}

export const MENU_DATA: MenuItem[] = [
  // Combos
  { id: 'c1', name: "Veg Sandwich With Fries And Burger", price: 325, category: "Combos", isVeg: true, isOutOfStock: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'c2', name: "1 Cappuccino With Brownie", price: 247, category: "Combos", isVeg: true, image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?q=80&w=1974&auto=format&fit=crop" },
  { id: 'c3', name: "Veg Sandwich With Frappe", price: 234, category: "Combos", isVeg: true, image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?q=80&w=2070&auto=format&fit=crop" },
  { id: 'c4', name: "Cappuccino With Garlic Bread", price: 234, category: "Combos", isVeg: true, image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?q=80&w=1974&auto=format&fit=crop" },
  { id: 'c5', name: "Frappe With Brownie Combo", price: 455, description: "Frappe+Brownie+Sandwich+Burger", category: "Combos", isVeg: true, image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?q=80&w=2070&auto=format&fit=crop" },

  // Platters
  { id: 'pl1', name: "Veg Platter", price: 325, description: "Veg Momos [2 Pieces]+Spring Roll [2 Pieces]+Fries+Veg Strips+Veg Kebab+2 Coke Soft Beverage [250 ml]", category: "Platters", isVeg: true, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },

  // Salads
  { id: 's1', name: "Green Garden Salad", price: 179, category: "Salads", isVeg: true, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop" },
  { id: 's2', name: "Paneer Salad", price: 209, category: "Salads", isVeg: true, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },
  { id: 's3', name: "Crunchy Paneer Salad", price: 230, category: "Salads", isVeg: true, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },
  { id: 's4', name: "Paneer And Tikki Salad", price: 230, category: "Salads", isVeg: true, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },
  { id: 's5', name: "Veg Hara Bhara Kabab Salad", price: 230, category: "Salads", isVeg: true, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },
  { id: 's6', name: "Grilled Chicken Salad", price: 269, category: "Salads", isVeg: false, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },
  { id: 's7', name: "Kabab And Salami Salad", price: 260, category: "Salads", isVeg: false, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },
  { id: 's8', name: "Boiled Chicken Salad", price: 269, category: "Salads", isVeg: false, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },
  { id: 's9', name: "Chicken Salad", price: 239, category: "Salads", isVeg: false, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop" },

  // Pizza - Veg
  { id: 'pv1', name: "Aroma Pizza", price: 229, description: "Onion, capsicum, corn, paneer, black olives and red paprika.", category: "Veg Pizza", isVeg: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop" },
  { id: 'pv2', name: "Farmer Pizza", price: 219, description: "Onion, capsicum, corn, paneer, black olives and red paprika.", category: "Veg Pizza", isVeg: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pv3', name: "Achari Pizza", price: 199, description: "Onion, capsicum, corn, paneer, black olives and red paprika.", category: "Veg Pizza", isVeg: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pv4', name: "Full Cheesy Loaded Pizza", price: 195, description: "Olives, red paprika and cheese.", category: "Veg Pizza", isVeg: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pv5', name: "Paneer Pizza", price: 182, description: "Jalapeno, capsicum and paneer.", category: "Veg Pizza", isVeg: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pv6', name: "Corn And Capsicum Pizza", price: 182, description: "Simple veg pizza with corn and capsicum.", category: "Veg Pizza", isVeg: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pv7', name: "Corn Pizza", price: 136, description: "Simple veg pizza with corn.", category: "Veg Pizza", isVeg: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pv8', name: "Capsicum Pizza", price: 129, description: "Simple veg capsicum pizza.", category: "Veg Pizza", isVeg: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pv9', name: "Veg Onion Pizza", price: 129, description: "Simple veg onion pizza.", category: "Veg Pizza", isVeg: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },

  // Pizza - Non Veg
  { id: 'pnv1', name: "Aroma Special Chicken Pizza", price: 359, description: "Onion, capsicum, chicken kabab and salami.", category: "Non Veg Pizza", isVeg: false, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pnv2', name: "Salami Chicken Pizza", price: 299, description: "Onion, capsicum and chicken salami.", category: "Non Veg Pizza", isVeg: false, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pnv3', name: "Chicken Kebab Pizza", price: 299, description: "Onion, capsicum and chicken kabab.", category: "Non Veg Pizza", isVeg: false, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pnv4', name: "Chicken Cheese Pizza", price: 260, description: "Onion, chicken, red paprika and olives.", category: "Non Veg Pizza", isVeg: false, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pnv5', name: "Chicken Pizza", price: 249, category: "Non Veg Pizza", isVeg: false, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },

  // Pasta
  { id: 'pa1', name: "Veg White Sauce Pasta", price: 209, category: "Pasta", isVeg: true, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=2080&auto=format&fit=crop" },
  { id: 'pa2', name: "Veg Red Sauce Pasta", price: 209, category: "Pasta", isVeg: true, image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pa3', name: "Veg Mix Sauce Pasta", price: 234, category: "Pasta", isVeg: true, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=2080&auto=format&fit=crop" },
  { id: 'pa4', name: "Chicken White Sauce Pasta", price: 260, category: "Pasta", isVeg: false, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=2080&auto=format&fit=crop" },
  { id: 'pa5', name: "Chicken Red Sauce Pasta", price: 260, category: "Pasta", isVeg: false, image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=2070&auto=format&fit=crop" },
  { id: 'pa6', name: "Chicken Mix Sauce Pasta", price: 273, category: "Pasta", isVeg: false, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=2080&auto=format&fit=crop" },
  { id: 'pa7', name: "Chicken Achari Cheese Sauce Pasta", price: 325, category: "Pasta", isVeg: false, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=2080&auto=format&fit=crop" },

  // Burgers - Veg
  { id: 'bv1', name: "Veg Cheese Burger", price: 130, category: "Veg Burgers", isVeg: true, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2072&auto=format&fit=crop" },
  { id: 'bv2', name: "Paneer Lover Burger", price: 105, category: "Veg Burgers", isVeg: true, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2072&auto=format&fit=crop" },
  { id: 'bv3', name: "Veg Crunchy Burger", price: 91, category: "Veg Burgers", isVeg: true, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2072&auto=format&fit=crop" },
  { id: 'bv4', name: "Veg Aloo Tikki Burger", price: 65, category: "Veg Burgers", isVeg: true, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2072&auto=format&fit=crop" },
  { id: 'bv5', name: "Tandoori Panner Burger", price: 155, category: "Veg Burgers", isVeg: true, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2072&auto=format&fit=crop" },
  { id: 'bv6', name: "Veg Aroma Burger", price: 182, category: "Veg Burgers", isVeg: true, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2072&auto=format&fit=crop" },

  // Burgers - Non Veg
  { id: 'bnv1', name: "Egg Burger", price: 117, category: "Non Veg Burgers", isVeg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop" },
  { id: 'bnv2', name: "Aroma Maharaja Burger", price: 235, category: "Non Veg Burgers", isVeg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop" },
  { id: 'bnv3', name: "Tandoori Chicken Burger", price: 199, category: "Non Veg Burgers", isVeg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop" },
  { id: 'bnv4', name: "Egg And Chicken Burger", price: 199, category: "Non Veg Burgers", isVeg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop" },
  { id: 'bnv5', name: "Chicken Cheese Burger", price: 179, category: "Non Veg Burgers", isVeg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop" },
  { id: 'bnv6', name: "Organo Chicken Burger", price: 169, category: "Non Veg Burgers", isVeg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop" },
  { id: 'bnv7', name: "Chicken Crunchy Burger", price: 130, category: "Non Veg Burgers", isVeg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop" },

  // Sandwiches - Veg
  { id: 'sv1', name: "Achari Paneer Sandwich", price: 195, category: "Veg Sandwiches", isVeg: true, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sv2', name: "Tandoori Paneer Sandwich", price: 195, category: "Veg Sandwiches", isVeg: true, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sv3', name: "Cheese Corn Sandwich", price: 179, category: "Veg Sandwiches", isVeg: true, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sv4', name: "Veg Cheese Sandwich", price: 179, category: "Veg Sandwiches", isVeg: true, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sv5', name: "Paneer Sandwich", price: 156, category: "Veg Sandwiches", isVeg: true, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sv6', name: "Veg Tandoori Sandwich", price: 156, category: "Veg Sandwiches", isVeg: true, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sv7', name: "Veg Sandwich", price: 130, category: "Veg Sandwiches", isVeg: true, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },

  // Sandwiches - Non Veg
  { id: 'snv1', name: "Egg And Paneer Sandwich", price: 210, category: "Non Veg Sandwiches", isVeg: false, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'snv2', name: "Egg Sandwich", price: 130, category: "Non Veg Sandwiches", isVeg: false, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'snv3', name: "Achari Cheese Chicken Sandwich", price: 195, category: "Non Veg Sandwiches", isVeg: false, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'snv4', name: "Boiled Chicken Sandwich", price: 195, category: "Non Veg Sandwiches", isVeg: false, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'snv5', name: "Egg And Chicken Sandwich", price: 195, category: "Non Veg Sandwiches", isVeg: false, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'snv6', name: "Chicken Cheese Sandwich", price: 182, category: "Non Veg Sandwiches", isVeg: false, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'snv7', name: "Grilled Chicken Sandwich", price: 182, category: "Non Veg Sandwiches", isVeg: false, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'snv8', name: "Kabab Chicken Sandwich", price: 182, category: "Non Veg Sandwiches", isVeg: false, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'snv9', name: "Tandoori Chicken Sandwich", price: 182, category: "Non Veg Sandwiches", isVeg: false, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },
  { id: 'snv10', name: "Chicken Sandwich", price: 155, category: "Non Veg Sandwiches", isVeg: false, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop" },

  // Snacks
  { id: 'sn1', name: "Tandoori Fries", price: 156, category: "Snacks", isVeg: true, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sn2', name: "Peri Peri Fries", price: 169, category: "Snacks", isVeg: true, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sn3', name: "Cheesy Fries", price: 182, category: "Snacks", isVeg: true, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sn4', name: "Cheesy Loaded Fries", price: 195, category: "Snacks", isVeg: true, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sn5', name: "Masala Fries", price: 130, category: "Snacks", isVeg: true, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sn6', name: "Achari Garlic Bread", price: 130, category: "Snacks", isVeg: true, image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?q=80&w=2070&auto=format&fit=crop" },
  { id: 'sn7', name: "Cheese Garlic Bread", price: 130, category: "Snacks", isVeg: true, image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?q=80&w=2070&auto=format&fit=crop" },
  { id: 'sn8', name: "Curnchy Spring Roll", price: 155, category: "Snacks", isVeg: true, image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop" },
  { id: 'sn9', name: "Veg Cheese Strips", price: 209, category: "Snacks", isVeg: true, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sn10', name: "Paneer Strips [8 Pieces]", price: 250, category: "Snacks", isVeg: true, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sn11', name: "Peri Peri Paneer", price: 260, category: "Snacks", isVeg: true, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sn12', name: "Peri Peri Chicken Loaded Fries", price: 208, category: "Snacks", isVeg: false, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sn13', name: "Chicken Popcorn [15 Pieces]", price: 260, category: "Snacks", isVeg: false, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sn14', name: "Crispy Fried Chicken", price: 260, category: "Snacks", isVeg: false, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sn15', name: "Peri Peri Chicken", price: 286, category: "Snacks", isVeg: false, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sn16', name: "Boiled Chicken [1 Bowl]", price: 286, category: "Snacks", isVeg: false, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sn17', name: "KFC Chicken", price: 299, category: "Snacks", isVeg: false, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sn18', name: "Peri Peri Chicken Popcorn", price: 286, category: "Snacks", isVeg: false, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sn19', name: "Crunchy Chicken Strips [8 Pieces]", price: 286, category: "Snacks", isVeg: false, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop" },
  { id: 'sn20', name: "Chicken Nuggets [15 Pieces]", price: 286, category: "Snacks", isVeg: false, image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop" },

  // Wraps - Veg
  { id: 'wv1', name: "Veg Wrap", price: 130, category: "Veg Wraps", isVeg: true, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wv2', name: "Paneer Wrap", price: 156, category: "Veg Wraps", isVeg: true, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wv3', name: "Veg Tandoori Wrap", price: 182, category: "Veg Wraps", isVeg: true, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wv4', name: "Peri Peri Paneer Wrap", price: 195, category: "Veg Wraps", isVeg: true, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wv5', name: "Achari Paneer Wrap", price: 195, category: "Veg Wraps", isVeg: true, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },

  // Wraps - Non Veg
  { id: 'wnv1', name: "Egg And Paneer Wrap", price: 210, category: "Non Veg Wraps", isVeg: false, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wnv2', name: "Egg Wrap", price: 130, category: "Non Veg Wraps", isVeg: false, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wnv3', name: "Egg And Chicken Wrap", price: 208, category: "Non Veg Wraps", isVeg: false, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wnv4', name: "Chicken Wrap", price: 169, category: "Non Veg Wraps", isVeg: false, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wnv5', name: "Boiled Chicken Wrap", price: 208, category: "Non Veg Wraps", isVeg: false, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wnv6', name: "Peri Peri Chicken Wrap", price: 195, category: "Non Veg Wraps", isVeg: false, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wnv7', name: "Kabab Chicken Wrap", price: 195, category: "Non Veg Wraps", isVeg: false, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wnv8', name: "Crunchy Chicken Wrap", price: 208, category: "Non Veg Wraps", isVeg: false, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },
  { id: 'wnv9', name: "Grilled Chicken Wrap", price: 234, category: "Non Veg Wraps", isVeg: false, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=2064&auto=format&fit=crop" },

  // Momos
  { id: 'm1', name: "Veg Crunchy Momos ( 7 Pieces)", price: 195, description: "7 Piece", category: "Momos", isVeg: true, image: "https://images.unsplash.com/photo-1534422298391-e4f8c170db76?q=80&w=2070&auto=format&fit=crop" },
  { id: 'm2', name: "Chicken Crunchy Momos [7 Pieces]", price: 234, category: "Momos", isVeg: false, image: "https://images.unsplash.com/photo-1534422298391-e4f8c170db76?q=80&w=2070&auto=format&fit=crop" },

  // Desserts
  { id: 'd1', name: "Choco Brownie", price: 130, description: "Eggless.", category: "Desserts", isVeg: true, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=2069&auto=format&fit=crop" },
  { id: 'd2', name: "Choco Brownie With Chocolate", price: 130, description: "Eggless.", category: "Desserts", isVeg: true, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=2069&auto=format&fit=crop" },

  // Hot Coffee
  { id: 'hc1', name: "Espresso [Regular, 200 Ml]", price: 78, calories: "0 kcal", category: "Hot Coffee", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=2070&auto=format&fit=crop" },
  { id: 'hc2', name: "Cafe Americano [Regular, 200 Ml]", price: 100, calories: "0 kcal", category: "Hot Coffee", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=2070&auto=format&fit=crop" },
  { id: 'hc3', name: "Flat And White", price: 105, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc4', name: "Cappuccino", price: 130, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc5', name: "Cafe Latte", price: 140, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc6', name: "Cafe Mocha", price: 160, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc7', name: "Caramel Cappuccino", price: 160, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc8', name: "Caramel Cafe Latte", price: 170, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc9', name: "Hazelnut Cappuccino", price: 160, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc10', name: "Hazelnut Cafe Latte", price: 170, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc11', name: "Vanilla Cappuccino", price: 150, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc12', name: "Vanilla Cafe Latte", price: 170, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc13', name: "Irish Cappuccino", price: 170, description: "[Non Alcoholic]", category: "Hot Coffee", image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc14', name: "Jaggary Cappuccino", price: 160, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1534706936160-d5ee67737249?q=80&w=1974&auto=format&fit=crop" },
  { id: 'hc15', name: "Jaggary Latte", price: 170, category: "Hot Coffee", image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=1974&auto=format&fit=crop" },

  // Chocolate
  { id: 'ch1', name: "Hot Chocolate", price: 130, calories: "77 kcal", category: "Chocolate", image: "https://images.unsplash.com/photo-1544787210-22da3ef59ad0?q=80&w=2070&auto=format&fit=crop" },
  { id: 'ch2', name: "Hot Caramello", price: 130, calories: "250 kcal", category: "Chocolate", image: "https://images.unsplash.com/photo-1544787210-22da3ef59ad0?q=80&w=2070&auto=format&fit=crop" },
  { id: 'ch3', name: "Cold Chocolate", price: 130, calories: "77 kcal", category: "Chocolate", image: "https://images.unsplash.com/photo-1544787210-22da3ef59ad0?q=80&w=2070&auto=format&fit=crop" },
  { id: 'ch4', name: "Cold Caramello", price: 130, calories: "250 kcal", category: "Chocolate", image: "https://images.unsplash.com/photo-1544787210-22da3ef59ad0?q=80&w=2070&auto=format&fit=crop" },

  // Hot Tea
  { id: 'ht1', name: "Green Tea", price: 65, calories: "3 kcal", category: "Hot Tea", image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?q=80&w=2070&auto=format&fit=crop" },
  { id: 'ht2', name: "Lemon Tea", price: 70, calories: "25 kcal", category: "Hot Tea", image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?q=80&w=2070&auto=format&fit=crop" },

  // Cold Coffee
  { id: 'cc1', name: "Cafe Frappe [Regular, 400 Ml]", price: 130, category: "Cold Coffee", image: "https://images.unsplash.com/photo-1572286258217-31582113f48c?q=80&w=2070&auto=format&fit=crop" },
  { id: 'cc2', name: "Dark Frappe [Regular, 400 Ml]", price: 160, category: "Cold Coffee", image: "https://images.unsplash.com/photo-1572286258217-31582113f48c?q=80&w=2070&auto=format&fit=crop" },
  { id: 'cc3', name: "Hazelnut Frappe [Regular, 400 Ml]", price: 180, category: "Cold Coffee", image: "https://images.unsplash.com/photo-1572286258217-31582113f48c?q=80&w=2070&auto=format&fit=crop" },
  { id: 'cc4', name: "Caramel Frappe [Regular, 400 Ml]", price: 180, category: "Cold Coffee", image: "https://images.unsplash.com/photo-1572286258217-31582113f48c?q=80&w=2070&auto=format&fit=crop" },
  { id: 'cc5', name: "Vanilla Frappe [Regular, 400 Ml]", price: 180, category: "Cold Coffee", image: "https://images.unsplash.com/photo-1572286258217-31582113f48c?q=80&w=2070&auto=format&fit=crop" },
  { id: 'cc6', name: "Blue Frappe [Regular, 400 Ml]", price: 199, category: "Cold Coffee", image: "https://images.unsplash.com/photo-1572286258217-31582113f48c?q=80&w=2070&auto=format&fit=crop" },
  { id: 'cc7', name: "Brownie Iced Frappe [Regular, 400 Ml]", price: 260, category: "Cold Coffee", image: "https://images.unsplash.com/photo-1572286258217-31582113f48c?q=80&w=2070&auto=format&fit=crop" },
  { id: 'cc8', name: "Banana Caramel Frappe [Regular, 400 Ml]", price: 260, category: "Cold Coffee", image: "https://images.unsplash.com/photo-1572286258217-31582113f48c?q=80&w=2070&auto=format&fit=crop" },

  // Cold Tea
  { id: 'ct1', name: "Lemon Iced Tea", price: 100, calories: "152 kcal", category: "Cold Tea", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1964&auto=format&fit=crop" },
  { id: 'ct2', name: "Peach Iced Tea", price: 100, calories: "140 kcal", category: "Cold Tea", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1964&auto=format&fit=crop" },

  // Shakes
  { id: 'sh1', name: "Vanilla Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh2', name: "Blueberry Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh3', name: "Butterscotch Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh4', name: "Caramel Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh5', name: "Blackcurrant Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh6', name: "Pineapple Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh7', name: "KitKat Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh8', name: "Peanut Butter Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh9', name: "Banana Caramel Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh10', name: "Strawberry Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh11', name: "Chocolate Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh12', name: "Mango Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh13', name: "Bubblegum Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },
  { id: 'sh14', name: "Oreo Shake [Regular, 400 Ml]", price: 130, category: "Shakes", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop" },

  // Beverages
  { id: 'bev1', name: "Virgin Mojito", price: 119, description: "[Non Alcoholic]", category: "Beverages", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop" },
  { id: 'bev2', name: "Green Apple Soda", price: 119, category: "Beverages", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop" },
  { id: 'bev3', name: "Cool Blue Mocktail", price: 119, description: "[Non Alcoholic]", category: "Beverages", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop" },
  { id: 'bev4', name: "Classic Lemonade", price: 119, category: "Beverages", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop" },
  { id: 'bev5', name: "Blue Lemonade", price: 129, category: "Beverages", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1974&auto=format&fit=crop" },
];

export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2071&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=1974&auto=format&fit=crop",
];

export const REVIEWS = [
  {
    name: "jasbir kamboj",
    rating: 5,
    text: "The Aroma Espresso Bar Cafe is one of my favorite spots for a quick yet delicious meal. Their chicken salad is absolutely the best — fresh, flavorful, and perfectly balanced.",
    date: "4 months ago"
  },
  {
    name: "Goldenleaf Herbals",
    rating: 5,
    text: "One of the best cafés! ☕✨ The taste is amazing, food quality is excellent, and the atmosphere is really cozy. Service is quick and the staff is very friendly.",
    date: "6 months ago"
  },
  {
    name: "Himanshi Pahuja",
    rating: 5,
    text: "Food is nice. Pizzas, cofees, pastas, snacks - all are good to go for your cravings",
    date: "a month ago"
  }
];

export const CAFE_INFO = {
  name: "The Aroma Espresso Bar",
  address: "1/S1 / J2 ITI Chowk, Patel College road, Gobind Colony, Rajpura, Punjab 140401",
  phone: "086997 65092",
  hours: "Open · Closes 11 pm",
  rating: "4.6",
  reviewCount: "19",
  instagram: "https://www.instagram.com/the_aroma_espresso_bar_rajpura?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  justdial: "https://jsdl.in/DT-99XQ1KHZMPV",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Aroma+Espresso+Bar+Rajpura+Rajpura+Punjab+140401",
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=1/S1%20/%20J2%20ITI%20Chowk,%20Patel%20College%20road,%20Gobind%20Colony,%20Rajpura,%20Punjab%20140401&t=&z=15&ie=UTF8&iwloc=&output=embed"
};
