# Vue Rules

## Component Design

### 1. Script Setup
Sử dụng `<script setup>` với TypeScript.

**DO:**
```vue
<script setup lang="ts">
import { ref, computed } from 'vue';

interface Props {
  userId: string;
  initialCount?: number;
}

const props = withDefaults(defineProps<Props>(), {
  initialCount: 0
});

const emit = defineEmits<{
  update: [count: number];
  delete: [id: string];
}>();

const count = ref(props.initialCount);

const increment = () => {
  count.value++;
  emit('update', count.value);
};
</script>

<template>
  <div class="counter">
    <p>Count: {{ count }}</p>
    <button @click="increment">Increment</button>
  </div>
</template>
```

**DON'T:**
```vue
<script lang="ts">
// Don't use Options API
export default {
  data() {
    return {
      count: 0
    };
  }
};
</script>
```

### 2. Component Naming
- Component names: PascalCase
- File names: PascalCase hoặc kebab-case
- Multi-word component names

**DO:**
```vue
<!-- UserProfile.vue or user-profile.vue -->
<script setup lang="ts">
// Component logic
</script>

<template>
  <div class="user-profile">
    <!-- Template -->
  </div>
</template>
```

**DON'T:**
```vue
<!-- Don't use single-word names -->
<!-- User.vue - Too generic -->
```

### 3. Props Definition
Luôn define props với TypeScript interface.

**DO:**
```vue
<script setup lang="ts">
interface UserCardProps {
  user: User;
  showActions?: boolean;
  variant?: 'compact' | 'detailed';
}

const props = withDefaults(defineProps<UserCardProps>(), {
  showActions: true,
  variant: 'detailed'
});
</script>
```

### 4. Emits Definition
Define emits với type safety.

**DO:**
```vue
<script setup lang="ts">
const emit = defineEmits<{
  submit: [data: FormData];
  cancel: [];
  error: [error: Error];
}>();

const handleSubmit = (data: FormData) => {
  emit('submit', data);
};
</script>
```

## Reactivity

### 1. ref vs reactive
- Sử dụng `ref` cho primitives
- Sử dụng `reactive` cho objects (hoặc ref cho consistency)

**DO:**
```vue
<script setup lang="ts">
import { ref, reactive } from 'vue';

// Primitives with ref
const count = ref(0);
const name = ref('');
const isActive = ref(false);

// Objects with reactive
const user = reactive({
  name: 'John',
  age: 30,
  email: 'john@example.com'
});

// Or use ref for consistency
const userRef = ref({
  name: 'John',
  age: 30
});
</script>
```

### 2. Computed Properties
Sử dụng computed cho derived state.

**DO:**
```vue
<script setup lang="ts">
import { ref, computed } from 'vue';

const firstName = ref('John');
const lastName = ref('Doe');

const fullName = computed(() => {
  return `${firstName.value} ${lastName.value}`;
});

const items = ref<Item[]>([]);
const totalPrice = computed(() => {
  return items.value.reduce((sum, item) => sum + item.price, 0);
});
</script>

<template>
  <div>
    <p>Full Name: {{ fullName }}</p>
    <p>Total: {{ totalPrice }}</p>
  </div>
</template>
```

**DON'T:**
```vue
<script setup lang="ts">
// Don't use methods for derived state
const getFullName = () => {
  return `${firstName.value} ${lastName.value}`;
};
</script>

<template>
  <!-- This recalculates on every render -->
  <p>{{ getFullName() }}</p>
</template>
```

### 3. Watch và watchEffect
Sử dụng watch cho side effects.

**DO:**
```vue
<script setup lang="ts">
import { ref, watch, watchEffect } from 'vue';

const userId = ref('');
const user = ref<User | null>(null);

// Watch specific source
watch(userId, async (newId, oldId) => {
  if (newId) {
    user.value = await fetchUser(newId);
  }
});

// Watch multiple sources
watch([firstName, lastName], ([newFirst, newLast]) => {
  console.log(`Name changed to ${newFirst} ${newLast}`);
});

// watchEffect for automatic dependency tracking
watchEffect(async () => {
  if (userId.value) {
    user.value = await fetchUser(userId.value);
  }
});
</script>
```

## Template Syntax

### 1. v-if vs v-show
- Sử dụng `v-if` cho conditional rendering
- Sử dụng `v-show` cho frequent toggles

**DO:**
```vue
<template>
  <!-- Use v-if for conditions that rarely change -->
  <div v-if="isAuthenticated">
    <UserDashboard />
  </div>
  
  <!-- Use v-show for frequent toggles -->
  <div v-show="isMenuOpen" class="menu">
    <MenuItems />
  </div>
</template>
```

### 2. v-for với key
Luôn sử dụng unique key với v-for.

**DO:**
```vue
<template>
  <ul>
    <li v-for="todo in todos" :key="todo.id">
      {{ todo.title }}
    </li>
  </ul>
</template>
```

**DON'T:**
```vue
<template>
  <ul>
    <!-- Don't use index as key -->
    <li v-for="(todo, index) in todos" :key="index">
      {{ todo.title }}
    </li>
  </ul>
</template>
```

### 3. Event Handling
Naming convention: handle[EventName] hoặc on[EventName]

**DO:**
```vue
<script setup lang="ts">
const handleClick = () => {
  console.log('Clicked');
};

const handleSubmit = (event: Event) => {
  event.preventDefault();
  // Handle form submission
};

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  console.log(target.value);
};
</script>

<template>
  <form @submit="handleSubmit">
    <input @input="handleInput" />
    <button @click="handleClick">Submit</button>
  </form>
</template>
```

### 4. Event Modifiers
Sử dụng event modifiers.

**DO:**
```vue
<template>
  <!-- Prevent default -->
  <form @submit.prevent="handleSubmit">
    
  <!-- Stop propagation -->
  <button @click.stop="handleClick">
    
  <!-- Key modifiers -->
  <input @keyup.enter="handleSearch" />
  
  <!-- Mouse modifiers -->
  <button @click.right.prevent="handleContextMenu">
</template>
```

## Composables

### 1. Custom Composables
Tạo composables để reuse logic.

**DO:**
```typescript
// composables/useUser.ts
import { ref, computed } from 'vue';

export function useUser(userId: string) {
  const user = ref<User | null>(null);
  const loading = ref(false);
  const error = ref<Error | null>(null);
  
  const isAdmin = computed(() => user.value?.role === 'admin');
  
  async function fetchUser() {
    loading.value = true;
    error.value = null;
    
    try {
      user.value = await api.getUser(userId);
    } catch (e) {
      error.value = e as Error;
    } finally {
      loading.value = false;
    }
  }
  
  return {
    user,
    loading,
    error,
    isAdmin,
    fetchUser
  };
}
```

**Usage:**
```vue
<script setup lang="ts">
import { useUser } from '@/composables/useUser';

const props = defineProps<{ userId: string }>();
const { user, loading, error, isAdmin, fetchUser } = useUser(props.userId);

onMounted(() => {
  fetchUser();
});
</script>
```

### 2. Composable Naming
- Prefix với `use`
- Descriptive names

**DO:**
```typescript
// Good composable names
useAuth()
useLocalStorage()
useFetch()
useDebounce()
useIntersectionObserver()
```

## State Management

### 1. Pinia Store
Sử dụng Pinia cho global state.

**DO:**
```typescript
// stores/user.ts
import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null);
  const isAuthenticated = computed(() => user.value !== null);
  
  async function login(email: string, password: string) {
    const response = await api.login(email, password);
    user.value = response.user;
  }
  
  function logout() {
    user.value = null;
  }
  
  return {
    user,
    isAuthenticated,
    login,
    logout
  };
});
```

**Usage:**
```vue
<script setup lang="ts">
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();

const handleLogin = async () => {
  await userStore.login(email.value, password.value);
};
</script>

<template>
  <div v-if="userStore.isAuthenticated">
    Welcome, {{ userStore.user?.name }}
  </div>
</template>
```

## Lifecycle Hooks

**DO:**
```vue
<script setup lang="ts">
import { onMounted, onUnmounted, onBeforeMount } from 'vue';

onBeforeMount(() => {
  console.log('Component is about to mount');
});

onMounted(() => {
  console.log('Component mounted');
  // Setup event listeners, fetch data, etc.
});

onUnmounted(() => {
  console.log('Component unmounted');
  // Cleanup: remove event listeners, cancel requests, etc.
});
</script>
```

## Component Communication

### 1. Props Down
Pass data down via props.

**DO:**
```vue
<!-- Parent.vue -->
<script setup lang="ts">
const user = ref<User>({ name: 'John', age: 30 });
</script>

<template>
  <UserCard :user="user" />
</template>

<!-- UserCard.vue -->
<script setup lang="ts">
interface Props {
  user: User;
}

const props = defineProps<Props>();
</script>
```

### 2. Events Up
Emit events to parent.

**DO:**
```vue
<!-- Child.vue -->
<script setup lang="ts">
const emit = defineEmits<{
  update: [value: string];
}>();

const handleChange = (value: string) => {
  emit('update', value);
};
</script>

<!-- Parent.vue -->
<template>
  <ChildComponent @update="handleUpdate" />
</template>
```

### 3. Provide/Inject
Sử dụng provide/inject cho deep component trees.

**DO:**
```vue
<!-- Parent.vue -->
<script setup lang="ts">
import { provide } from 'vue';

const theme = ref('light');
provide('theme', theme);
</script>

<!-- Descendant.vue -->
<script setup lang="ts">
import { inject } from 'vue';

const theme = inject<Ref<string>>('theme');
</script>
```

## Performance

### 1. v-once
Sử dụng v-once cho static content.

**DO:**
```vue
<template>
  <div v-once>
    <h1>{{ staticTitle }}</h1>
    <p>{{ staticDescription }}</p>
  </div>
</template>
```

### 2. v-memo
Sử dụng v-memo để skip updates.

**DO:**
```vue
<template>
  <div v-for="item in list" :key="item.id" v-memo="[item.id, item.selected]">
    <!-- Only re-render if id or selected changes -->
    {{ item.name }}
  </div>
</template>
```

### 3. Lazy Loading
Sử dụng defineAsyncComponent.

**DO:**
```typescript
import { defineAsyncComponent } from 'vue';

const AsyncComponent = defineAsyncComponent(() =>
  import('./HeavyComponent.vue')
);
```

## Styling

### 1. Scoped Styles
Sử dụng scoped styles.

**DO:**
```vue
<template>
  <div class="user-card">
    <h3 class="title">{{ user.name }}</h3>
  </div>
</template>

<style scoped>
.user-card {
  padding: 1rem;
  border: 1px solid #ccc;
}

.title {
  font-size: 1.5rem;
  color: #333;
}
</style>
```

### 2. CSS Modules
Hoặc sử dụng CSS modules.

**DO:**
```vue
<template>
  <div :class="$style.userCard">
    <h3 :class="$style.title">{{ user.name }}</h3>
  </div>
</template>

<style module>
.userCard {
  padding: 1rem;
}

.title {
  font-size: 1.5rem;
}
</style>
```

## TypeScript Integration

### 1. Component Types
Type components properly.

**DO:**
```vue
<script setup lang="ts">
import type { Component } from 'vue';

interface User {
  id: string;
  name: string;
  email: string;
}

interface Props {
  user: User;
  actions?: Component[];
}

const props = defineProps<Props>();
</script>
```

### 2. Template Refs
Type template refs.

**DO:**
```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue';

const inputRef = ref<HTMLInputElement | null>(null);

onMounted(() => {
  inputRef.value?.focus();
});
</script>

<template>
  <input ref="inputRef" type="text" />
</template>
```

---
*Token count: ~{{TOKEN_COUNT}} (target: <3000)*
