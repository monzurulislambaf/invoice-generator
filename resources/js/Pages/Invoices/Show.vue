<script setup>
import Layout from '@/Layouts/AppLayout.vue';
import { Link, router } from '@inertiajs/vue3';

const props = defineProps({
    invoice: Object
});

const updateStatus = (status) => {
    if (confirm(`Are you sure you want to mark this invoice as ${status}?`)) {
        router.post(route('invoices.status.update', props.invoice.id), { status });
    }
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

const printInvoice = () => {
    window.print();
};
</script>

<template>
    <Layout>
        <div class="mb-6 flex justify-between items-center">
            <h1 class="text-3xl font-bold">Invoice #{{ invoice.invoice_number }}</h1>
            <div class="flex gap-2">
                <button @click="printInvoice" class="btn btn-outline">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-printer"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14" rx="1"/></svg>
                    Print
                </button>
                <Link :href="route('invoices.edit', invoice.id)" class="btn btn-primary">
                    Edit
                </Link>
            </div>
        </div>

        <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
                <div class="flex justify-between items-start mb-8">
                    <div>
                        <h2 class="text-2xl font-bold">INVOICE</h2>
                        <div class="badge" :class="getStatusClass(invoice.status)">
                            {{ invoice.status.toUpperCase() }}
                        </div>
                    </div>
                    <div class="text-right">
                        <div class="text-3xl font-bold">${{ invoice.total_amount.toFixed(2) }}</div>
                        <div class="text-sm text-gray-500">Total Amount</div>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                        <h3 class="font-bold mb-2">From</h3>
                        <div class="text-lg font-semibold">Your Company</div>
                        <div class="text-sm text-gray-600">123 Business Street</div>
                        <div class="text-sm text-gray-600">City, State 12345</div>
                        <div class="text-sm text-gray-600">contact@yourcompany.com</div>
                    </div>
                    <div>
                        <h3 class="font-bold mb-2">Bill To</h3>
                        <div class="text-lg font-semibold">{{ invoice.customer_name }}</div>
                        <div v-if="invoice.customer_email" class="text-sm text-gray-600">{{ invoice.customer_email }}</div>
                        <div v-if="invoice.customer_address" class="text-sm text-gray-600 whitespace-pre-line">{{ invoice.customer_address }}</div>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div>
                        <div class="text-sm text-gray-500">Invoice Date</div>
                        <div class="font-medium">{{ new Date(invoice.invoice_date).toLocaleDateString() }}</div>
                    </div>
                    <div>
                        <div class="text-sm text-gray-500">Due Date</div>
                        <div class="font-medium">{{ invoice.due_date ? new Date(invoice.due_date).toLocaleDateString() : '-' }}</div>
                    </div>
                    <div>
                        <div class="text-sm text-gray-500">Status</div>
                        <div class="font-medium">
                            <select 
                                v-model="invoice.status" 
                                @change="updateStatus($event.target.value)"
                                class="select select-bordered select-sm"
                            >
                                <option value="draft">Draft</option>
                                <option value="sent">Sent</option>
                                <option value="paid">Paid</option>
                                <option value="overdue">Overdue</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="overflow-x-auto mb-8">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Description</th>
                                <th>Quantity</th>
                                <th>Unit Price</th>
                                <th class="text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item in invoice.items" :key="item.id">
                                <td>{{ item.description }}</td>
                                <td>{{ item.quantity }}</td>
                                <td>${{ parseFloat(item.unit_price).toFixed(2) }}</td>
                                <td class="text-right">${{ parseFloat(item.total).toFixed(2) }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="flex justify-end mb-8">
                    <div class="w-full md:w-1/3">
                        <div class="space-y-2">
                            <div class="flex justify-between">
                                <span>Subtotal:</span>
                                <span>${{ parseFloat(invoice.subtotal).toFixed(2) }}</span>
                            </div>
                            <div class="flex justify-between">
                                <span>Tax ({{ invoice.tax_rate }}%):</span>
                                <span>${{ parseFloat(invoice.tax_amount).toFixed(2) }}</span>
                            </div>
                            <div class="divider my-1"></div>
                            <div class="flex justify-between font-bold text-lg">
                                <span>Total:</span>
                                <span>${{ parseFloat(invoice.total_amount).toFixed(2) }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div v-if="invoice.notes" class="border-t pt-4">
                    <h3 class="font-bold mb-2">Notes</h3>
                    <p class="text-gray-600 whitespace-pre-line">{{ invoice.notes }}</p>
                </div>
            </div>
        </div>
    </Layout>
</template>

<style>
@media print {
    body * {
        visibility: hidden;
    }
    .card, .card * {
        visibility: visible;
    }
    .card {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        box-shadow: none;
    }
    .navbar, .footer, button, a[href]:not([href^="#"]):not([href^="javascript:"]) {
        display: none !important;
    }
}
</style>