<script lang="ts">
  import type { Contact } from '$lib/types/contact';

  // STATE (données)
  let contacts: Contact[] = [
    {
      id: crypto.randomUUID(),
      name: 'Sarah N.',
      email: 'sarah@example.com',
      company: 'Studio Nord',
      tags: ['prospect', 'design'],
      createdAt: Date.now()
    },
    {
      id: crypto.randomUUID(),
      name: 'Moussa K.',
      email: 'moussa@example.com',
      company: 'PME Québec',
      tags: ['client'],
      createdAt: Date.now()
    }
  ];

  // STATE (UI)
  let query = '';
  let error = '';

  // Form fields
  let name = '';
  let email = '';
  let company = '';
  let tagsText = ''; // "client, urgent, ..."

  // Edit mode
  let editingId: string | null = null;

  // DERIVED STATE
  $: filtered = contacts.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const haystack = `${c.name} ${c.email} ${c.company ?? ''} ${c.tags.join(' ')}`.toLowerCase();
    return haystack.includes(q);
  });

  function parseTags(input: string): string[] {
    return input
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 8); // limite simple
  }

  function resetForm() {
    name = '';
    email = '';
    company = '';
    tagsText = '';
    editingId = null;
    error = '';
  }

  function startEdit(c: Contact) {
    editingId = c.id;
    name = c.name;
    email = c.email;
    company = c.company ?? '';
    tagsText = c.tags.join(', ');
    error = '';
  }

  function removeContact(id: string) {
    contacts = contacts.filter((c) => c.id !== id);
    if (editingId === id) resetForm();
  }

  function submitForm() {
    error = '';

    const n = name.trim();
    const e = email.trim().toLowerCase();
    const comp = company.trim();
    const tags = parseTags(tagsText);

    // Validation minimale (propre)
    if (n.length < 2) {
      error = 'Nom trop court (min 2 caractères).';
      return;
    }
    if (!e.includes('@') || !e.includes('.')) {
      error = 'Email invalide.';
      return;
    }

    if (editingId) {
      contacts = contacts.map((c) =>
        c.id === editingId
          ? { ...c, name: n, email: e, company: comp || undefined, tags }
          : c
      );
      resetForm();
      return;
    }

    const newContact: Contact = {
      id: crypto.randomUUID(),
      name: n,
      email: e,
      company: comp || undefined,
      tags,
      createdAt: Date.now()
    };

    contacts = [newContact, ...contacts];
    resetForm();
  }
</script>

<section class="top">
  <div>
    <h1>Contacts</h1>
    <p class="muted">CRUD en mémoire: state + events + forms.</p>
  </div>

  <input
    class="search"
    placeholder="Rechercher (nom, email, tags...)"
    bind:value={query}
  />
</section>

<section class="grid">
  <section class="panel">
    <h2>{editingId ? 'Modifier un contact' : 'Ajouter un contact'}</h2>

    <form
      on:submit|preventDefault={() => submitForm()}
      class="form"
    >
      <label>
        <span>Nom</span>
        <input placeholder="Ex: Jean Dupont" bind:value={name} />
      </label>

      <label>
        <span>Email</span>
        <input placeholder="ex: jean@domaine.com" bind:value={email} />
      </label>

      <label>
        <span>Entreprise (optionnel)</span>
        <input placeholder="Ex: Phoenix Digital" bind:value={company} />
      </label>

      <label>
        <span>Tags (séparés par des virgules)</span>
        <input placeholder="client, urgent, design" bind:value={tagsText} />
      </label>

      {#if error}
        <div class="error">{error}</div>
      {/if}

      <div class="actions">
        <button class="btn primary" type="submit">
          {editingId ? 'Enregistrer' : 'Ajouter'}
        </button>

        {#if editingId}
          <button class="btn" type="button" on:click={resetForm}>Annuler</button>
        {/if}
      </div>
    </form>
  </section>

  <section class="panel">
    <h2>Liste ({filtered.length})</h2>

    {#if filtered.length === 0}
      <p class="muted">Aucun contact.</p>
    {:else}
      <ul class="list">
        {#each filtered as c (c.id)}
          <li class="item">
            <div class="meta">
              <div class="name">{c.name}</div>
              <div class="sub">{c.email}{#if c.company} • {c.company}{/if}</div>

              {#if c.tags.length}
                <div class="tags">
                  {#each c.tags as t}
                    <span class="tag">{t}</span>
                  {/each}
                </div>
              {/if}
            </div>

            <div class="rowActions">
              <button class="iconBtn" type="button" on:click={() => startEdit(c)}>✏️</button>
              <button class="iconBtn danger" type="button" on:click={() => removeContact(c.id)}>🗑️</button>
            </div>
          </li>
        {/each}
      </ul>
    {/if}
  </section>
</section>

<style>
  .top{ display:flex; align-items:end; justify-content:space-between; gap:16px; padding:18px 0 10px; }
  h1{ margin:0; font-size:1.8rem; }
  h2{ margin:0 0 12px; font-size:1.1rem; }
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

  .form{ display:grid; gap:12px; }
  label span{ display:block; font-size:.9rem; opacity:.85; margin-bottom:6px; }
  input{
    width:100%;
    padding:10px 12px;
    border-radius:12px;
    border:1px solid rgba(255,255,255,.14);
    background: rgba(255,255,255,.06);
    color: inherit;
    outline:none;
  }

  .error{
    padding:10px 12px;
    border-radius:12px;
    border:1px solid rgba(255,80,80,.35);
    background: rgba(255,80,80,.12);
  }

  .actions{ display:flex; gap:10px; margin-top:4px; }
  .btn{
    padding:10px 12px;
    border-radius:12px;
    border:1px solid rgba(255,255,255,.14);
    background: rgba(255,255,255,.06);
    color: inherit;
    cursor:pointer;
  }
  .btn.primary{
    border-color: rgba(120,90,255,.35);
    background: rgba(120,90,255,.18);
  }

  .list{ list-style:none; padding:0; margin:0; display:grid; gap:10px; }
  .item{
    display:flex;
    align-items:flex-start;
    justify-content:space-between;
    gap:10px;
    padding:12px;
    border-radius:14px;
    border:1px solid rgba(255,255,255,.10);
    background: rgba(255,255,255,.04);
  }
  .name{ font-weight:700; }
  .sub{ opacity:.8; font-size:.9rem; margin-top:3px; }

  .tags{ display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
  .tag{
    font-size:.78rem;
    padding:5px 8px;
    border-radius:999px;
    border:1px solid rgba(255,255,255,.14);
    opacity:.9;
  }

  .rowActions{ display:flex; gap:8px; }
  .iconBtn{
    border-radius:12px;
    border:1px solid rgba(255,255,255,.12);
    background: rgba(255,255,255,.06);
    cursor:pointer;
    padding:8px 10px;
  }
  .iconBtn.danger{
    border-color: rgba(255,80,80,.28);
    background: rgba(255,80,80,.10);
  }
</style>
