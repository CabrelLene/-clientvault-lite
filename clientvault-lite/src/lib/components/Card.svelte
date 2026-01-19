<script lang="ts">
  export let title: string = '';
  export let subtitle: string = '';
  export let href: string | null = null;
</script>

{#if href}
  <a class="card" href={href}>
    {#if title || subtitle}
      <header class="head">
        {#if title}<h3>{title}</h3>{/if}
        {#if subtitle}<p class="sub">{subtitle}</p>{/if}
      </header>
    {/if}

    <div class="body">
      <slot />
    </div>

    <footer class="actions">
      <slot name="actions" />
    </footer>
  </a>
{:else}
  <section class="card">
    {#if title || subtitle}
      <header class="head">
        {#if title}<h3>{title}</h3>{/if}
        {#if subtitle}<p class="sub">{subtitle}</p>{/if}
      </header>
    {/if}

    <div class="body">
      <slot />
    </div>

    <footer class="actions">
      <slot name="actions" />
    </footer>
  </section>
{/if}

<style>
  .card{
    display:block;
    padding:16px;
    border-radius:16px;
    border:1px solid rgba(255,255,255,.12);
    background: rgba(255,255,255,.06);
    backdrop-filter: blur(10px);
    color: inherit;
    text-decoration:none;
    transition: transform .15s ease, border-color .15s ease;
  }
  .card:hover{ transform: translateY(-2px); border-color: rgba(255,255,255,.22); }
  .head h3{ margin:0; font-size:1.05rem; }
  .sub{ margin:.35rem 0 0; opacity:.8; font-size:.9rem; }
  .body{ margin-top:12px; opacity:.95; }
  .actions{ margin-top:14px; display:flex; gap:10px; }
</style>
