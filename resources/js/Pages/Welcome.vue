<script setup>
import Layout from '@/Layouts/AppLayout.vue';
</script>

<template>
    <Layout>
        <div class="hero min-h-screen bg-base-200">
            <div class="hero-content text-center">
                <div class="max-w-md">
                    <h1 class="text-5xl font-bold">Invoice Generator</h1>
                    <p class="py-6">Create professional invoices quickly and easily. Manage your billing with our simple invoice generator.</p>
                    <router-link :href="route('invoices.index')" class="btn btn-primary">
                        Get Started
                    </router-link>
                </div>
            </div>
        </div>
    </Layout>
</template>