<script>
  import { dev } from '$app/env';
  import BgSmoke from "../components/bg-smoke.svelte";
  import Footer from "../components/footer.svelte";
  import { enhance } from "$app/forms";
  import { page } from "$app/state";
  import "../app.css";

  let { data, children } = $props();
</script>

<div class="min-h-screen flex flex-col max-w-3xl mx-auto px-4">
  <header class="flex justify-between py-4">
    {#if page.url.pathname !== '/'}
      <a href="/" class="text-sm text-green underline">← Home</a>
    {:else}
      <span></span>
    {/if}
    <div class="flex items-center gap-4">
      {#if data.isAdmin}
        <a href="/admin" class="text-sm text-green underline">Admin</a>
      {/if}
      {#if dev}
        <a href="/admin" class="text-sm text-green underline">Admin (dev)</a>
      {/if}
      {#if data.session}
        <a href="/account" class="text-sm text-green underline">My Account</a>
        <form method="POST" action="/logout" use:enhance>
          <button type="submit" class="text-sm text-green underline"
            >Log out</button
          >
        </form>
      {:else}
        <a href="/login" class="text-sm text-green underline">Log in</a>
      {/if}
    </div>
  </header>
  <main class="flex-1">
    {@render children()}
  </main>
  <Footer />
</div>
<BgSmoke />
