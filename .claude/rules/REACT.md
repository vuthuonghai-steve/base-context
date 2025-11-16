# React Rules

## Component Design

### 1. Functional Components
Luôn sử dụng functional components với hooks.

**DO:**
```typescript
interface UserCardProps {
  user: User;
  onEdit: (id: string) => void;
}

export function UserCard({ user, onEdit }: UserCardProps) {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <button onClick={() => onEdit(user.id)}>Edit</button>
    </div>
  );
}
```

**DON'T:**
```typescript
// Don't use class components
class UserCard extends React.Component {
  render() {
    return <div>...</div>;
  }
}
```

### 2. Component Naming
- Component names: PascalCase
- File names: PascalCase hoặc kebab-case
- Props interface: ComponentNameProps

**DO:**
```typescript
// UserProfile.tsx or user-profile.tsx
interface UserProfileProps {
  userId: string;
}

export function UserProfile({ userId }: UserProfileProps) {
  // Implementation
}
```

### 3. Props Interface
Luôn define props interface.

**DO:**
```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  children?: React.ReactNode;
}

export function Button({ 
  label, 
  onClick, 
  variant = 'primary',
  disabled = false 
}: ButtonProps) {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`btn btn-${variant}`}
    >
      {label}
    </button>
  );
}
```

### 4. Component Size
- Giữ components nhỏ gọn (< 200 lines)
- Extract logic phức tạp thành custom hooks
- Split large components thành smaller ones

**DO:**
```typescript
// Extract complex logic to custom hook
function useUserData(userId: string) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchUser(userId).then(setUser).finally(() => setLoading(false));
  }, [userId]);
  
  return { user, loading };
}

// Component stays clean
export function UserProfile({ userId }: UserProfileProps) {
  const { user, loading } = useUserData(userId);
  
  if (loading) return <LoadingSpinner />;
  if (!user) return <NotFound />;
  
  return <UserDetails user={user} />;
}
```

## Hooks

### 1. useState
Sử dụng useState cho local component state.

**DO:**
```typescript
function Counter() {
  const [count, setCount] = useState(0);
  const [isActive, setIsActive] = useState(false);
  
  const increment = () => setCount(prev => prev + 1);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}
```

**DON'T:**
```typescript
function Counter() {
  const [count, setCount] = useState(0);
  
  // Don't mutate state directly
  const increment = () => {
    count++; // Wrong!
    setCount(count);
  };
}
```

### 2. useEffect
Sử dụng useEffect cho side effects.

**DO:**
```typescript
function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    let cancelled = false;
    
    async function loadUser() {
      const data = await fetchUser(userId);
      if (!cancelled) {
        setUser(data);
      }
    }
    
    loadUser();
    
    // Cleanup function
    return () => {
      cancelled = true;
    };
  }, [userId]); // Dependencies array
  
  return user ? <div>{user.name}</div> : <LoadingSpinner />;
}
```

**DON'T:**
```typescript
function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    // Missing dependencies
    fetchUser(userId).then(setUser);
  }, []); // userId should be in dependencies
}
```

### 3. useCallback
Sử dụng useCallback để memoize functions.

**DO:**
```typescript
function TodoList({ todos }: { todos: Todo[] }) {
  const [filter, setFilter] = useState('all');
  
  const handleToggle = useCallback((id: string) => {
    toggleTodo(id);
  }, []); // No dependencies
  
  const handleDelete = useCallback((id: string) => {
    deleteTodo(id);
  }, []);
  
  return (
    <div>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}
```

### 4. useMemo
Sử dụng useMemo để memoize expensive computations.

**DO:**
```typescript
function ProductList({ products }: { products: Product[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredProducts = useMemo(() => {
    return products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);
  
  return (
    <div>
      <input 
        value={searchTerm} 
        onChange={e => setSearchTerm(e.target.value)} 
      />
      {filteredProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### 5. Custom Hooks
Tạo custom hooks để reuse logic.

**DO:**
```typescript
// useLocalStorage.ts
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  
  return [value, setValue] as const;
}

// Usage
function Settings() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Toggle Theme
    </button>
  );
}
```

## State Management

### 1. Local State
Sử dụng useState cho local component state.

**DO:**
```typescript
function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={e => setEmail(e.target.value)} />
      <input value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
}
```

### 2. Context API
Sử dụng Context cho shared state.

**DO:**
```typescript
// AuthContext.tsx
interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  
  const login = async (email: string, password: string) => {
    const user = await api.login(email, password);
    setUser(user);
  };
  
  const logout = () => {
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
```

### 3. State Libraries
Sử dụng [TODO: STATE_MANAGEMENT] cho complex state.

## Event Handling

### 1. Event Handlers
Naming convention: handle[EventName]

**DO:**
```typescript
function SearchBar() {
  const [query, setQuery] = useState('');
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };
  
  const handleClear = () => {
    setQuery('');
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input value={query} onChange={handleChange} />
      <button type="submit">Search</button>
      <button type="button" onClick={handleClear}>Clear</button>
    </form>
  );
}
```

### 2. Prevent Default
Luôn prevent default khi cần.

**DO:**
```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault(); // Prevent page reload
  // Handle form submission
};
```

## Conditional Rendering

### 1. Ternary Operator
Sử dụng ternary cho simple conditions.

**DO:**
```typescript
function UserStatus({ isOnline }: { isOnline: boolean }) {
  return (
    <div>
      {isOnline ? (
        <span className="online">Online</span>
      ) : (
        <span className="offline">Offline</span>
      )}
    </div>
  );
}
```

### 2. Logical AND
Sử dụng && cho conditional rendering.

**DO:**
```typescript
function Notification({ message }: { message?: string }) {
  return (
    <div>
      {message && <div className="notification">{message}</div>}
    </div>
  );
}
```

### 3. Early Return
Sử dụng early return cho loading/error states.

**DO:**
```typescript
function UserProfile({ userId }: { userId: string }) {
  const { user, loading, error } = useUser(userId);
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!user) return <NotFound />;
  
  return <UserDetails user={user} />;
}
```

## Lists và Keys

### 1. Key Prop
Luôn sử dụng unique key khi render lists.

**DO:**
```typescript
function TodoList({ todos }: { todos: Todo[] }) {
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
```

**DON'T:**
```typescript
function TodoList({ todos }: { todos: Todo[] }) {
  return (
    <ul>
      {todos.map((todo, index) => (
        <TodoItem key={index} todo={todo} /> // Don't use index as key
      ))}
    </ul>
  );
}
```

## Performance

### 1. React.memo
Sử dụng React.memo để prevent unnecessary re-renders.

**DO:**
```typescript
interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
}

export const TodoItem = React.memo(function TodoItem({ 
  todo, 
  onToggle 
}: TodoItemProps) {
  return (
    <div>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span>{todo.title}</span>
    </div>
  );
});
```

### 2. Lazy Loading
Sử dụng React.lazy cho code splitting.

**DO:**
```typescript
const Dashboard = React.lazy(() => import('./Dashboard'));
const Settings = React.lazy(() => import('./Settings'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Suspense>
  );
}
```

## Error Boundaries

**DO:**
```typescript
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

---
*Token count: ~[TODO: TOKEN_COUNT] (target: <3000)*
