<script lang="ts">
  import { onMount } from 'svelte';
  import ContactForm from '$lib/components/contacts/ContactForm.svelte';
  import ContactList from '$lib/components/contacts/ContactList.svelte';
  import type { Contact } from '$lib/types/contact';
  import { contactsStore } from '$lib/stores/contacts';

  let query = '';
  let editing: Contact | null = null;

  onMount(() => {
    contactsStore.init();
  });

  // Auto-subscribe store
  $: contacts = $contactsStore;

  // Filtre
  $: filtered = contacts.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const hay = `${c.name} ${c.email} ${c.company ?? ''} ${c.tags.join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  function onSave(e: CustomEvent<{ id?: string; name: string; email: string; company?: string; tags: string[] }>) {
    const payload = e.detail;

    if (payload.id) {
      contactsStore.updateContact(payload.id, {
        name: payload.name,
        email: payload.email,
        company: payload.company,
        tags: payload.tags
      });
      editing = null;
      return;
    }

    contactsStore.add({
      name: payload.name,
      email: payload.email,
      company: payload.company,
      tags: payload.tags
    });
  }

  function onEdit(e: CustomEvent<Contact>) {
    editing = e.detail;
  }

  function onRemove(e: CustomEvent<string>) {
    const id = e.detail;
    contactsStore.remove(id);
    if (editing?.id === id) editing = null;
  }
</script>

<section class="top">
  <div>
    <h1>Contacts</h1>
    <p class="muted">Jour 3: composants + store + route détail.</p>
  </div>

  <input class="search" placeholder="Rechercher…" bind:value={query} />
</section>

<section class="grid">
  <section class="panel">
    <ContactForm {editing} on:save={onSave} on:cancel={() => (editing = null)} />
  </section>

  <section class="panel">
    <ContactList contacts={filtered} on:edit={onEdit} on:remove={onRemove} />
  </section>
</section>

<style>
  .top{ display:flex; align-items:end; justify-content:space-between; gap:16px; padding:18px 0 10px; }
  h1{ margin:0; font-size:1.8rem; }
  .muted{ opacity:.75; margin:.4rem 0 0; }

  .search{
    width:min(420px, 100%);
    padding:10px 12px;
    border-radius:12px;
    border:1px solid rgba(255,255,255,.14);
    background: rgba(255,255,255,.06);
    color: inherit;
    outline:none;
  }

  .grid{
    display:grid;
    grid-template-columns: 1fr 1.2fr;
    gap:16px;
    padding: 14px 0 40px;
  }
  @media (max-width: 900px){
    .grid{ grid-template-columns: 1fr; }
  }

  .panel{
    padding:16px;
    border-radius:16px;
    border:1px solid rgba(255,255,255,.12);
    background: rgba(255,255,255,.06);
    backdrop-filter: blur(10px);
  }
</style>
