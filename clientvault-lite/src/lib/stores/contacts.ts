import { writable, get } from 'svelte/store';
import { browser } from '$app/environment';
import type { Contact } from '$lib/types/contact';

const STORAGE_KEY = 'clientvault.contacts.v1';

// Seed stable (important: évite des mismatchs SSR/hydration)
const seed: Contact[] = [
  {
    id: 'seed-sarah',
    name: 'Sarah N.',
    email: 'sarah@example.com',
    company: 'Studio Nord',
    tags: ['prospect', 'design'],
    createdAt: Date.now()
  },
  {
    id: 'seed-moussa',
    name: 'Moussa K.',
    email: 'moussa@example.com',
    company: 'PME Québec',
    tags: ['client'],
    createdAt: Date.now()
  }
];

function createContactsStore() {
  const store = writable<Contact[]>(seed);
  let initialized = false;

  function init() {
    if (!browser || initialized) return;
    initialized = true;

    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        store.set(JSON.parse(raw) as Contact[]);
      } catch {
        // ignore si localStorage corrompu
      }
    }

    // Persistance
    store.subscribe((value) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    });
  }

  function add(input: Omit<Contact, 'id' | 'createdAt'>) {
    const newContact: Contact = {
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      ...input
    };
    store.update((list) => [newContact, ...list]);
    return newContact.id;
  }

  function updateContact(id: string, patch: Partial<Omit<Contact, 'id' | 'createdAt'>>) {
    store.update((list) => list.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }

  function remove(id: string) {
    store.update((list) => list.filter((c) => c.id !== id));
  }

  function getById(id: string) {
    return get(store).find((c) => c.id === id) ?? null;
  }

  return { subscribe: store.subscribe, set: store.set, init, add, updateContact, remove, getById };
}

export const contactsStore = createContactsStore();
