<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import type { Contact } from '$lib/types/contact';

  export let editing: Contact | null = null;

  const dispatch = createEventDispatcher<{
    save: {
      id?: string;
      name: string;
      email: string;
      company?: string;
      tags: string[];
    };
    cancel: void;
  }>();

  let error = '';

  let name = '';
  let email = '';
  let company = '';
  let tagsText = '';

  // Quand on passe en mode edit, on préremplit
  $: if (editing) {
    name = editing.name;
    email = editing.email;
    company = editing.company ?? '';
    tagsText = editing.tags.join(', ');
  }

  function parseTags(input: string): string[] {
    return input
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 8);
  }

  function validate(n: string, e: string) {
    if (n.trim().length < 2) return 'Nom trop court (min 2 caractères).';
    const mail = e.trim().toLowerCase();
    if (!mail.includes('@') || !mail.includes('.')) return 'Email invalide.';
    return '';
  }

  function reset() {
    name = '';
    email = '';
    company = '';
    tagsText = '';
    error = '';
  }

  function submit() {
    error = '';
    const n = name.trim();
    const e = email.trim().toLowerCase();
    const comp = company.trim();
    const tags = parseTags(tagsText);

    const msg = validate(n, e);
    if (msg) {
      error = msg;
      return;
    }

    dispatch('save', {
      id: editing?.id,
      name: n,
      email: e,
      company: comp || undefined,
      tags
    });

    // En mode création, on reset
    if (!editing) reset();
  }

  function cancel() {
    error = '';
    dispatch('cancel');
    reset();
  }
</script>

<h2>{editing ? 'Modifier un contact' : 'Ajouter un contact'}</h2>

<form class="form" on:submit|preventDefault={submit}>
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
    <span>Tags (virgules)</span>
    <input placeholder="client, urgent, design" bind:value={tagsText} />
  </label>

  {#if error}
    <div class="error">{error}</div>
  {/if}

  <div class="actions">
    <button class="btn primary" type="submit">
      {editing ? 'Enregistrer' : 'Ajouter'}
    </button>

    {#if editing}
      <button class="btn" type="button" on:click={cancel}>Annuler</button>
    {/if}
  </div>
</form>

<style>
  h2{ margin:0 0 12px; font-size:1.1rem; }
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
</style>
