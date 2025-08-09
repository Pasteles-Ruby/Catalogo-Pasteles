export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name:string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

export type NewProduct = Omit<Product, 'id'>;


export interface CartItem extends Product {
  quantity: number;
}

export interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, newQuantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export interface ProductContextType {
    products: Product[];
    loading: boolean;
    categories: Category[];
    loadingCategories: boolean;
    addProduct: (product: NewProduct) => Promise<void>;
    deleteProduct: (productId: string) => Promise<void>;
}


export interface Comment {
    id: string;
    userId: string;
    userName: string | null;
    userAvatar: string | null;
    text: string;
    rating: number;
    createdAt: Date;
}

export interface AppUser {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}

export interface AuthContextType {
    user: AppUser | null;
    loading: boolean;
    signInWithGoogle: () => Promise<void>;
    signOutUser: () => Promise<void>;
}