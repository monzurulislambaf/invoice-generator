<script setup>
import { Link } from '@inertiajs/vue3';
</script>

<template>
    <div class="min-h-screen bg-base-100">
        <div class="navbar bg-base-100 shadow-sm">
            <div class="navbar-start">
                <Link :href="route('invoices.index')" class="btn btn-ghost text-xl">
                    Invoice Generator
                </Link>
            </div>
            <div class="navbar-center">
                <ul class="menu menu-horizontal px-1">
                    <li>
                        <Link :href="route('invoices.index')" :class="{ 'active': $page.url.startsWith('/invoices') }">
                            Invoices
                        </Link>
                    </li>
                    <li>
                        <Link :href="route('invoices.create')" :class="{ 'active': $page.url === '/invoices/create' }">
                            Create Invoice
                        </Link>
                    </li>
                </ul>
            </div>
            <div class="navbar-end">
                <div class="dropdown dropdown-end">
                    <div tabindex="0" role="button" class="btn btn-ghost">
                        Theme
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-palette"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
                    </div>
                    <ul tabindex="0" class="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow-2xl">
                        <li><button class="btn btn-sm btn-ghost justify-start" @click="$el.closest('.dropdown').__vueParentComponent.parent.theme = 'light'">Light</button></li>
                        <li><button class="btn btn-sm btn-ghost justify-start" @click="$el.closest('.dropdown').__vueParentComponent.parent.theme = 'dark'">Dark</button></li>
                        <li><button class="btn btn-sm btn-ghost justify-start" @click="$el.closest('.dropdown').__vueParentComponent.parent.theme = 'cupcake'">Cupcake</button></li>
                    </ul>
                </div>
            </div>
        </div>

        <main class="container mx-auto px-4 py-8">
            <slot />
        </main>

        <footer class="footer footer-center p-4 bg-base-300 text-base-content">
            <aside>
                <p>© {{ new Date().getFullYear() }} Invoice Generator - All rights reserved.</p>
            </aside>
        </footer>
    </div>
</template>

<script>
export default {
    data() {
        return {
            theme: 'light'
        }
    },
    mounted() {
        this.setTheme(this.theme);
    },
    watch: {
        theme(newTheme) {
            this.setTheme(newTheme);
        }
    },
    methods: {
        setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
        }
    }
}
</script>