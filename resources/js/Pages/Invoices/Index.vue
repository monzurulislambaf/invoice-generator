<script setup>
import Layout from '@/Layouts/AppLayout.vue';
import { Link, router } from '@inertiajs/vue3';
import { ref } from 'vue';

const props = defineProps({
    invoices: Array
});

const search = ref('');
const filteredInvoices = ref(props.invoices);

const filterInvoices = () => {
    if (!search.value) {
        filteredInvoices.value = props.invoices;
        return;
    }
    
    filteredInvoices.value = props.invoices.filter(invoice => 
        invoice.customer_name.toLowerCase().includes(search.value.toLowerCase()) ||
        invoice.invoice_number.toLowerCase().includes(search.value.toLowerCase())
    );
};

const getStatusClass = (status) => {
    const statusClasses = {
        'draft': 'badge-neutral',
        'sent': 'badge-warning',
        'paid': 'badge-success',
        'overdue': 'badge-error'
    };
    return statusClasses[status] || 'badge-neutral';
};

const deleteInvoice = (id) => {
    if (confirm('Are you sure you want to delete this invoice?')) {
        router.delete(route('invoices.destroy', id));
    }
};
</script>

<template>
    <Layout>
        <div class="mb-6 flex justify-between items-center">
            <h1 class="text-3xl font-bold">Invoices</h1>
            <Link :href="route('invoices.create')" class="btn btn-primary">
                Create New Invoice
            </Link>
        </div>

        <div class="mb-6">
            <div class="form-control">
                <div class="input-group">
                    <input 
                        type="text" 
                        placeholder="Search invoices..." 
                        class="input input-bordered"
                        v-model="search"
                        @input="filterInvoices"
                    />
                    <button class="btn btn-square">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>

        <div class="overflow-x-auto">
            <table class="table table-zebra">
                <thead>
                    <tr>
                        <th>Invoice #</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Due Date</th>
                        <th>Status</th>
                        <th>Total</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="invoice in filteredInvoices" :key="invoice.id">
                        <td>
                            <Link :href="route('invoices.show', invoice.id)" class="link link-hover">
                                {{ invoice.invoice_number }}
                            </Link>
                        </td>
                        <td>{{ invoice.customer_name }}</td>
                        <td>{{ new Date(invoice.invoice_date).toLocaleDateString() }}</td>
                        <td>{{ invoice.due_date ? new Date(invoice.due_date).toLocaleDateString() : '-' }}</td>
                        <td>
                            <div class="badge" :class="getStatusClass(invoice.status)">
                                {{ invoice.status }}
                            </div>
                        </td>
                        <td>${{ invoice.total_amount.toFixed(2) }}</td>
                        <td>
                            <div class="flex gap-2">
                                <Link class="btn btn-xs btn-outline btn-info" :href="route('invoices.show', invoice.id)">
                                    View
                                </Link>
                                <Link class="btn btn-xs btn-outline btn-primary" :href="route('invoices.edit', invoice.id)">
                                    Edit
                                </Link>
                                <button @click="deleteInvoice(invoice.id)" class="btn btn-xs btn-outline btn-error">
                                    Delete
                                </button>
                            </div>
                        </td>
                    </tr>
                    <tr v-if="filteredInvoices.length === 0">
                        <td colspan="7" class="text-center">No invoices found</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </Layout>
</template>
