
        import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Switch, Input, Avatar, Badge, Button, Popover, PopoverTrigger, PopoverContent } from "@heroui/react";
import {
  HomeIcon,
  FireIcon,
  CheckIcon,
  UserIcon,
  StarIcon,
  Cog6ToothIcon,
  BellIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  SunIcon,
  MoonIcon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [isDark, setIsDark] = useState(true);
  const [notifications, setNotifications] = useState([
  { id: 1, text: "Welcome to TaskFlow!", read: false },
  { id: 2, text: "You have 3 tasks due today.", read: false },
  ]);
  const [user] = useState({ name: "Alex", avatar: "https://i.pravatar.cc/100?img=5" });

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
  const root = document.documentElement;
  if (isDark) {
  root.removeAttribute('data-theme');
  } else {
  root.setAttribute('data-theme', 'light');
  }
  }, [isDark]);

  function handleThemeToggle(val) {
  setIsDark(val);
  }

  function markAllRead() {
  setNotifications(prev => prev.map(n => ({...n, read: true})));
  }

  function onUserMenuSelect(key) {
  // handle user menu actions
  if (key === 'logout') {
  // placeholder logout
  console.log('Logging out');
  }
  }
        return (
            <div className="flex h-screen bg-[var(--color-background)] text-[var(--color-text)]">
    {/* Sidebar */}
    <aside className="hidden md:flex md:w-64 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]/60 backdrop-blur-md">
    <div className="px-4 py-5 border-b border-[var(--color-border)]">
    <div className="flex items-center gap-2">
    <div className="w-8 h-8 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
    <FireIcon className="w-5 h-5 text-[var(--color-primary)]" />
    </div>
    <span className="text-lg font-semibold tracking-tight text-[var(--color-text)]">TaskFlow</span>
    </div>
    </div>
    <nav className="flex-1 overflow-y-auto py-4">
    <ul className="space-y-1 px-3">
    <li>
    <NavLink to="/" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <HomeIcon className="w-5 h-5 text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]" />
    <span className="text-sm text-[var(--color-text)]">Home</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/dashboard" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <FireIcon className="w-5 h-5 text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]" />
    <span className="text-sm text-[var(--color-text)]">Dashboard</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/tasks" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <CheckIcon className="w-5 h-5 text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]" />
    <span className="text-sm text-[var(--color-text)]">Tasks</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/team" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <UserIcon className="w-5 h-5 text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]" />
    <span className="text-sm text-[var(--color-text)]">Team</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/reports" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <StarIcon className="w-5 h-5 text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]" />
    <span className="text-sm text-[var(--color-text)]">Reports</span>
    </NavLink>
    </li>
    <li>
    <NavLink to="/settings" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]" className="group flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10">
    <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]" />
    <span className="text-sm text-[var(--color-text)]">Settings</span>
    </NavLink>
    </li>
    </ul>
    </nav>
    <div className="px-4 py-4 border-t border-[var(--color-border)]">
    <div className="rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
    <p className="text-xs text-[var(--color-text)]">Pro tip: Use the global search to jump to tasks and projects quickly.</p>
    </div>
    </div>
    </aside>

    {/* Content area */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header bar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/60 backdrop-blur-md">
    <NavbarBrand className="gap-2 md:hidden">
    <span className="text-base font-semibold text-[var(--color-text)]">TaskFlow</span>
    </NavbarBrand>
    <NavbarContent justify="start" className="gap-3">
    <Input
    aria-label="Global search"
    placeholder="Search tasks, projects..."
    value={search}
    onValueChange={setSearch}
    classNames={{
    base: "hidden md:block min-w-[320px]",
    inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </NavbarContent>

    <NavbarContent justify="end" className="items-center gap-2 pr-2">
    {/* Theme toggle */}
    <Switch
    aria-label="Toggle theme"
    isSelected={isDark}
    onValueChange={handleThemeToggle}
    size="sm"
    classNames={{
    wrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    }}
    thumbIcon={({isSelected, className}) => (
    isSelected ? <SunIcon className={`${className} text-[var(--color-text)]`} /> : <MoonIcon className={`${className} text-[var(--color-text)]`} />
    )}
    />

    {/* Notifications */}
    <Popover placement="bottom-end">
    <PopoverTrigger>
    <Button isIconOnly radius="full" className="relative bg-[var(--color-background)] border border-[var(--color-border)]">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    {unreadCount > 0 && (
    <Badge content={unreadCount} color="danger" className="absolute -top-1 -right-1" />
    )}
    </Button>
    </PopoverTrigger>
    <PopoverContent className="min-w-[280px] bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] rounded-xl">
    <div className="p-3 space-y-2">
    <p className="text-sm font-semibold text-[var(--color-text)]">Notifications</p>
    <ul className="space-y-2 max-h-64 overflow-y-auto pr-1">
    {notifications.length === 0 ? (
    <li className="text-xs text-[var(--color-text)]/70">You're all caught up.</li>
    ) : notifications.map((n) => (
    <li key={n.id} className="text-sm flex items-start gap-2">
    <span className={`mt-1 inline-block w-2 h-2 rounded-full ${n.read ? 'bg-[var(--color-border)]' : 'bg-[var(--color-primary)]'}`}></span>
    <span className="text-[var(--color-text)]">{n.text}</span>
    </li>
    ))}
    </ul>
    {notifications.length > 0 && (
    <Button size="sm" className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={markAllRead}>Mark all as read</Button>
    )}
    </div>
    </PopoverContent>
    </Popover>

    {/* User menu */}
    <Dropdown>
    <DropdownTrigger>
    <Button className="px-2 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
    <div className="flex items-center gap-2">
    <Avatar size="sm" radius="lg" className="w-7 h-7" src={user.avatar} />
    <span className="text-sm text-[var(--color-text)] hidden md:inline">{user.name}</span>
    <ChevronDownIcon className="w-4 h-4 text-[var(--color-text)]" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" onAction={onUserMenuSelect} classNames={{
    base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
    item: "data-[hover=true]:bg-[var(--color-primary)]/10"
    }}>
    <DropdownItem key="profile">Profile</DropdownItem>
    <DropdownItem key="settings">Settings</DropdownItem>
    <DropdownItem key="logout" color="danger">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarContent>
    </Navbar>

    {/* Main content */}
    <main className="flex-1 overflow-y-auto">
    {children}
    </main>
    </div>
    </div>
        );
        }
