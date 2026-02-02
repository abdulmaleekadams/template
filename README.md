# Enterprise React + Vite Template

A production-ready React template with TypeScript, featuring a scalable folder structure, state management, API integration, and UI components.

## Architecture

This template follows a **Feature-Sliced Design** inspired architecture combined with **Domain-Driven Design** principles:

- **Separation of Concerns**: Each folder has a single responsibility
- **Scalability**: Easy to add new features without refactoring
- **Maintainability**: Consistent patterns across the codebase
- **Type Safety**: Full TypeScript coverage with strict mode

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 18 + Vite |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| State Management | Redux Toolkit |
| Data Fetching | TanStack Query (React Query) |
| Routing | React Router v6 |
| HTTP Client | Axios |
| Forms | React Hook Form (recommended) |
| Validation | Zod (recommended) |

## Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── layout/          # Layout components (Header, Sidebar, Footer)
│   ├── modal/           # Modal components
│   │   ├── modal-content-renderer.tsx
│   │   └── index.ts
│   └── ui/              # shadcn/ui components (Button, Input, Dialog, etc.)
│
├── config/              # Application configuration
│   ├── env.config.ts    # Environment variables
│   └── routes.config.ts # Route path constants
│
├── constants/           # Application constants
│   ├── modal.constant.ts # Modal type definitions
│   └── index.ts
│
├── hooks/               # Custom React hooks
│   ├── use-debounce.hook.ts
│   ├── use-local-storage.hook.ts
│   └── index.ts
│
├── lib/                 # Utility libraries and configurations
│   ├── query-client.ts  # TanStack Query client setup
│   └── utils.ts         # Utility functions (cn, etc.)
│
├── pages/               # Page components (routes)
│   ├── home.page.tsx
│   ├── login.page.tsx
│   └── dashboard.page.tsx
│
├── providers/           # React context providers
│   ├── app.provider.tsx # Main provider wrapper
│   ├── modal.provider.tsx
│   └── index.ts
│
├── routes/              # Routing configuration
│   └── router.tsx       # React Router setup
│
├── services/            # API services (auto-generated + custom)
│   ├── api.service.ts   # Axios instance and interceptors
│   ├── auth.service.ts  # Authentication service
│   ├── query-keys.ts    # TanStack Query keys
│   └── *.service.ts     # Auto-generated API services
│
├── store/               # Redux store
│   ├── store.ts         # Store configuration
│   └── slices/          # Redux slices
│       ├── auth.slice.ts
│       ├── ui.slice.ts
│       └── modal.slice.ts
│
├── styles/              # Global styles
│   └── index.css        # Tailwind CSS entry point
│
├── types/               # TypeScript type definitions
│   ├── requests/        # API request interfaces
│   │   ├── login.request.ts
│   │   └── index.ts
│   ├── responses/       # API response interfaces
│   │   ├── login.response.ts
│   │   └── index.ts
│   ├── models/          # Domain models and entities
│   │   ├── pagination.model.ts
│   │   └── index.ts
│   ├── state/           # Redux state interfaces
│   │   └── auth.state.ts
│   └── common.types.ts  # Shared type utilities
│
└── main.tsx             # Application entry point
```

## File Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | `kebab-case.tsx` | `user-profile.tsx` |
| Pages | `kebab-case.page.tsx` | `login.page.tsx` |
| Layouts | `kebab-case.layout.tsx` | `auth.layout.tsx` |
| Hooks | `use-kebab-case.hook.ts` | `use-debounce.hook.ts` |
| Services | `kebab-case.service.ts` | `auth.service.ts` |
| Slices | `kebab-case.slice.ts` | `auth.slice.ts` |
| Types (requests) | `kebab-case.request.ts` | `login.request.ts` |
| Types (responses) | `kebab-case.response.ts` | `login.response.ts` |
| Types (models) | `kebab-case.model.ts` | `user.model.ts` |
| Constants | `kebab-case.constant.ts` | `modal.constant.ts` |
| Config | `kebab-case.config.ts` | `env.config.ts` |

## Getting Started

### Prerequisites

- Node.js 18+
- Yarn or npm

### Installation

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Build for production
yarn build

# Preview production build
yarn preview
```

## Features

### 1. API Code Generator

Automatically generate TypeScript types and TanStack Query hooks from a Swagger/OpenAPI specification.

```bash
npx tsx scripts/generate-api.ts <swagger-url>

# Examples:
npx tsx scripts/generate-api.ts https://api.example.com/swagger-ui/index.html
npx tsx scripts/generate-api.ts https://api.example.com/v3/api-docs
```

**Generated files:**
- `src/types/requests/*.request.ts` - Request DTOs
- `src/types/responses/*.response.ts` - Response DTOs
- `src/types/models/*.model.ts` - Domain models
- `src/services/*.service.ts` - TanStack Query hooks
- `src/services/query-keys.ts` - Query key constants

**Usage:**
```tsx
import { useGetUsers, useCreateUserMutation } from '@/services/user-controller.service';

function UserList() {
  const { data, isLoading } = useGetUsers({ page: 1, limit: 10 });
  const createUser = useCreateUserMutation();

  const handleCreate = () => {
    createUser.mutate({ body: { name: 'John', email: 'john@example.com' } });
  };
}
```

### 2. Modal System

A Redux-powered modal system with shadcn/ui Dialog.

**Step 1: Define modal constant**
```ts
// src/constants/modal.constant.ts
export const ModalConstant = {
  createUserModal: 'createUserModal',
  deleteConfirmModal: 'deleteConfirmModal',
} as const;
```

**Step 2: Create modal component**
```tsx
// src/components/modal/create-user-modal.tsx
import { ModalContentRenderer } from './modal-content-renderer';
import { useAppSelector } from '@/store/store';

export function CreateUserModal() {
  const { data } = useAppSelector((state) => state.modal.modalOptions);

  return (
    <ModalContentRenderer title="Create User" size="md">
      <form>
        {/* Form fields */}
      </form>
    </ModalContentRenderer>
  );
}
```

**Step 3: Register in ModalProvider**
```tsx
// src/providers/modal.provider.tsx
import { ModalConstant } from '@/constants/modal.constant';
import { CreateUserModal } from '@/components/modal';

const renderModalContent = () => {
  switch (modalType) {
    case ModalConstant.createUserModal:
      return <CreateUserModal />;
    default:
      return null;
  }
};
```

**Step 4: Open modal from anywhere**
```tsx
import { useAppDispatch } from '@/store/store';
import { modal } from '@/store/slices/modal.slice';
import { ModalConstant } from '@/constants/modal.constant';

function SomeComponent() {
  const dispatch = useAppDispatch();

  const handleOpenModal = () => {
    dispatch(modal.mutation.open({
      modalType: ModalConstant.createUserModal,
      data: { userId: 123 }, // Optional data
      disableCloseOnBlur: false, // Optional: prevent close on backdrop click
    }));
  };

  return <button onClick={handleOpenModal}>Open Modal</button>;
}
```

**ModalContentRenderer sizes:**
- `sm` - max-w-md (448px)
- `md` - max-w-lg (512px)
- `lg` - max-w-2xl (672px)
- `xl` - max-w-4xl (896px)

### 3. Toast Notifications

Using sonner for toast notifications.

```tsx
import { toast } from '@/components/ui/sonner';

// Success
toast.success('User created successfully');

// Error
toast.error('Failed to create user');

// Info
toast.info('Processing your request...');

// Warning
toast.warning('This action cannot be undone');

// Promise
toast.promise(saveUser(), {
  loading: 'Saving...',
  success: 'User saved!',
  error: 'Failed to save user',
});

// Custom
toast('Custom message', {
  description: 'Additional details',
  action: {
    label: 'Undo',
    onClick: () => console.log('Undo clicked'),
  },
});
```

### 4. State Management

Redux Toolkit with typed hooks.

```tsx
// Using typed hooks
import { useAppDispatch, useAppSelector } from '@/store/store';

function Component() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
}
```

**Creating a new slice:**
```ts
// src/store/slices/example.slice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface ExampleState {
  items: string[];
}

const initialState: ExampleState = {
  items: [],
};

const exampleSlice = createSlice({
  name: 'example',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<string>) => {
      state.items.push(action.payload);
    },
  },
});

export const { addItem } = exampleSlice.actions;
export default exampleSlice.reducer;
```

**Register in store:**
```ts
// src/store/store.ts
import exampleReducer from './slices/example.slice';

export const store = configureStore({
  reducer: {
    // ...existing reducers
    example: exampleReducer,
  },
});
```

### 5. Path Aliases

Import using `@/` prefix instead of relative paths.

```tsx
// Instead of
import { Button } from '../../../components/ui/button';

// Use
import { Button } from '@/components/ui/button';
```

### 6. API Service

Configured Axios instance with interceptors.

```tsx
import { apiService } from '@/services/api.service';

// GET request
const users = await apiService.get<User[]>('/users');

// POST request
const newUser = await apiService.post<User>('/users', { name: 'John' });

// With error handling (automatic via interceptor)
// 401 errors redirect to login
// Other errors can be caught in components
```

## Adding New Features

### Adding a New Page

1. Create page component in `src/pages/`
```tsx
// src/pages/settings.page.tsx
export function SettingsPage() {
  return <div>Settings</div>;
}
```

2. Add route in `src/routes/router.tsx`
```tsx
{
  path: '/settings',
  element: <SettingsPage />,
}
```

3. Add route constant in `src/config/routes.config.ts`
```ts
export const ROUTES = {
  SETTINGS: '/settings',
};
```

### Adding a New Component

1. Create component in appropriate folder
2. Export from folder's `index.ts`
3. Use PascalCase for component names, kebab-case for files

### Adding a New Hook

1. Create in `src/hooks/`
```ts
// src/hooks/use-window-size.hook.ts
export function useWindowSize() {
  // implementation
}
```

2. Export from `src/hooks/index.ts`
```ts
export * from './use-window-size.hook';
```

## Environment Variables

Create `.env` file in root:

```env
VITE_API_BASE_URL=https://api.example.com
VITE_APP_NAME=My App
```

Access in code:
```ts
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

## Scripts

| Command | Description |
|---------|-------------|
| `yarn dev` | Start development server |
| `yarn build` | Build for production |
| `yarn preview` | Preview production build |
| `yarn lint` | Run ESLint |
| `npx tsx scripts/generate-api.ts <url>` | Generate API types and services |

## Feature Example: Campaign Management

This example demonstrates how to implement a complete "Campaign" feature using all parts of the architecture.

### Files Structure

```
src/
├── components/
│   └── modal/
│       ├── create-campaign-modal.tsx    # Modal for creating campaigns
│       └── index.ts
├── constants/
│   └── modal.constant.ts                # Add campaign modal constant
├── pages/
│   └── campaigns.page.tsx               # Campaign list page
├── services/
│   └── campaign-controller.service.ts   # Auto-generated API hooks
├── store/
│   └── slices/
│       └── campaign.slice.ts            # Campaign Redux slice (if needed)
└── types/
    ├── requests/
    │   └── campaign-create.request.ts   # Auto-generated
    └── responses/
        └── campaign.response.ts          # Auto-generated
```

### Step 1: Define Modal Constant

```ts
// src/constants/modal.constant.ts
export const ModalConstant = {
  createCampaignModal: 'createCampaignModal',
  deleteCampaignModal: 'deleteCampaignModal',
} as const;

export type ModalType = (typeof ModalConstant)[keyof typeof ModalConstant] | null;
```

### Step 2: Create the Modal Component

```tsx
// src/components/modal/create-campaign-modal.tsx
import { useForm } from 'react-hook-form';
import { toast } from '@/components/ui/sonner';
import { Button, Input } from '@/components/ui';
import { ModalContentRenderer } from './modal-content-renderer';
import { useCreateCampaignMutation } from '@/services/campaign-controller.service';
import { useAppDispatch } from '@/store/store';
import { modal } from '@/store/slices/modal.slice';
import type { CampaignCreateRequest } from '@/types/requests';

export function CreateCampaignModal() {
  const dispatch = useAppDispatch();
  const createCampaign = useCreateCampaignMutation();

  const { register, handleSubmit, formState: { errors } } = useForm<CampaignCreateRequest>();

  const onSubmit = async (data: CampaignCreateRequest) => {
    try {
      await createCampaign.mutateAsync({ body: data });
      toast.success('Campaign created successfully');
      dispatch(modal.mutation.close());
    } catch (error) {
      toast.error('Failed to create campaign');
    }
  };

  return (
    <ModalContentRenderer title="Create Campaign" size="lg">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Campaign Name"
          {...register('campaignName', { required: 'Name is required' })}
          error={errors.campaignName?.message}
        />

        <Input
          label="Description"
          {...register('campaignDescription')}
        />

        <Input
          label="Budget"
          type="number"
          {...register('campaignBudget', { valueAsNumber: true })}
        />

        <div className="flex justify-end gap-2 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => dispatch(modal.mutation.close())}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={createCampaign.isPending}>
            {createCampaign.isPending ? 'Creating...' : 'Create Campaign'}
          </Button>
        </div>
      </form>
    </ModalContentRenderer>
  );
}
```

### Step 3: Export Modal Component

```ts
// src/components/modal/index.ts
export * from './modal-content-renderer';
export * from './create-campaign-modal';
```

### Step 4: Register Modal in Provider

```tsx
// src/providers/modal.provider.tsx
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ModalConstant } from '@/constants/modal.constant';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { modal } from '@/store/slices/modal.slice';
import { CreateCampaignModal } from '@/components/modal';

function ModalProvider() {
  const dispatch = useAppDispatch();
  const {
    modalOptions: { open, modalType, disableCloseOnBlur },
  } = useAppSelector((state) => state.modal);

  const renderModalContent = () => {
    switch (modalType) {
      case ModalConstant.createCampaignModal:
        return <CreateCampaignModal />;
      default:
        return null;
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!disableCloseOnBlur && !isOpen) {
          dispatch(modal.mutation.close());
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="p-0 max-h-[calc(100vh-4rem)] max-w-7xl! w-auto! rounded-md overflow-y-auto"
      >
        {renderModalContent()}
      </DialogContent>
    </Dialog>
  );
}

export { ModalProvider };
```

### Step 5: Create the Page Component

```tsx
// src/pages/campaigns.page.tsx
import { useState } from 'react';
import { Plus, Search, MoreVertical } from 'lucide-react';
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from '@/components/ui';
import { useGetCampaigns, useDeleteCampaignMutation } from '@/services/campaign-controller.service';
import { useAppDispatch } from '@/store/store';
import { modal } from '@/store/slices/modal.slice';
import { ModalConstant } from '@/constants/modal.constant';
import { toast } from '@/components/ui/sonner';

export function CampaignsPage() {
  const dispatch = useAppDispatch();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  // Fetch campaigns using auto-generated hook
  const { data, isLoading, error } = useGetCampaigns({
    page,
    limit: 10,
    search: search || undefined,
  });

  const deleteCampaign = useDeleteCampaignMutation();

  const handleOpenCreateModal = () => {
    dispatch(modal.mutation.open({
      modalType: ModalConstant.createCampaignModal,
    }));
  };

  const handleDelete = async (campaignId: string) => {
    try {
      await deleteCampaign.mutateAsync({ campaignId });
      toast.success('Campaign deleted');
    } catch {
      toast.error('Failed to delete campaign');
    }
  };

  if (error) {
    return (
      <div className="p-6">
        <p className="text-destructive">Failed to load campaigns</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Campaigns</h1>
        <Button onClick={handleOpenCreateModal}>
          <Plus className="w-4 h-4 mr-2" />
          Create Campaign
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search campaigns..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Campaign List */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-5 bg-muted rounded w-3/4" />
              </CardHeader>
              <CardContent>
                <div className="h-4 bg-muted rounded w-full mb-2" />
                <div className="h-4 bg-muted rounded w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data?.data?.map((campaign) => (
            <Card key={campaign.campaignId}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">{campaign.campaignName}</CardTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(campaign.campaignId!)}
                >
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {campaign.campaignDescription}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                    {campaign.campaignStatus}
                  </span>
                  <span className="text-sm font-medium">
                    ${campaign.campaignBudget?.toLocaleString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {data?.pagination && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {page} of {data.pagination.totalPages}
          </span>
          <Button
            variant="outline"
            disabled={page >= (data.pagination.totalPages ?? 1)}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
```

### Step 6: Add Route

```tsx
// src/routes/router.tsx
import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/components/layout/root.layout';
import { CampaignsPage } from '@/pages/campaigns.page';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      // ... other routes
      {
        path: 'campaigns',
        element: <CampaignsPage />,
      },
    ],
  },
]);
```

### Step 7: Add Route Constant

```ts
// src/config/routes.config.ts
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  CAMPAIGNS: '/campaigns',
} as const;
```

### Complete Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              User Action                                 │
│                         (Click "Create Campaign")                        │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                            Redux Dispatch                                │
│         dispatch(modal.mutation.open({ modalType: '...' }))             │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           Modal Slice                                    │
│              state.modal.modalOptions.open = true                        │
│              state.modal.modalOptions.modalType = 'createCampaignModal'  │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          ModalProvider                                   │
│                  Renders <CreateCampaignModal />                         │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                       CreateCampaignModal                                │
│                  Uses ModalContentRenderer wrapper                       │
│                  Form with react-hook-form                               │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼ (Form Submit)
┌─────────────────────────────────────────────────────────────────────────┐
│                        TanStack Query                                    │
│              useCreateCampaignMutation().mutateAsync()                   │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          API Service                                     │
│                  POST /api/campaigns (via Axios)                         │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         On Success                                       │
│              1. toast.success('Campaign created')                        │
│              2. dispatch(modal.mutation.close())                         │
│              3. TanStack Query invalidates & refetches list              │
└─────────────────────────────────────────────────────────────────────────┘
```

### Key Takeaways

1. **Types are auto-generated** from Swagger - no manual typing needed for API interfaces
2. **Services are auto-generated** - TanStack Query hooks ready to use
3. **Modal state in Redux** - open/close from anywhere in the app
4. **Toast for feedback** - consistent user notifications
5. **Components are reusable** - ModalContentRenderer, Button, Input, Card
6. **Clean separation** - each file has single responsibility

## Best Practices

1. **Types**: Always define explicit types, avoid `any`
2. **Components**: Keep components small and focused
3. **State**: Use Redux for global state, React state for local
4. **API Calls**: Use TanStack Query hooks for data fetching
5. **Styling**: Use Tailwind utility classes, avoid inline styles
6. **Imports**: Use path aliases (`@/`) for cleaner imports
7. **Error Handling**: Use error boundaries for component errors
8. **Forms**: Use React Hook Form with Zod validation

## License

MIT
