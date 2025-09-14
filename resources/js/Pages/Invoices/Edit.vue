<script setup>
import Layout from '@/Layouts/AppLayout.vue';
import { Link, useForm } from '@inertiajs/vue3';

const props = defineProps({
    invoice: Object
});

const form = useForm({
    customer_name: props.invoice.customer_name,
    customer_email: props.invoice.customer_email,
    customer_address: props.invoice.customer_address,
    invoice_date: props.invoice.invoice_date,
    due_date: props.invoice.due_date,
    tax_rate: props.invoice.tax_rate,
    notes: props.invoice.notes,
    items: props.invoice.items.map(item => ({
        ...item,
        unit_price: parseFloat(item.unit_price),
        total: parseFloat(item.total)
    }))
});

const addItem = () => {
    form.items.push({ description: '', quantity: 1, unit_price: 0, total: 0 });
};

const removeItem = (index) => {
    if (form.items.length > 1) {
        form.items.splice(index, 1);
    }
};

const calculateSubtotal = () => {
    return form.items.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);
};

const calculateTax = () => {
    return calculateSubtotal() * (form.tax_rate / 100);
};

const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
};

const submit = () => {
    form.put(route('invoices.update', props.invoice.id));
};
</script>

<template>
    <Layout>
        <div class="mb-6">
            <h1 class="text-3xl font-bold">Edit Invoice #{{ invoice.invoice_number }}</h1>
        </div>

        <form @submit.prevent="submit" class="space-y-6">
            <div class="card bg-base-100 shadow-xl">
                <div class="card-body">
                    <h2 class="card-title">Customer Information</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="form-control">
                            <label class="label">
                                <span class="label-text">Customer Name *</span>
                            </label>
                            <input 
                                type="text" 
                                v-model="form.customer_name"
                                class="input input-bordered"
                                required
                            />
                            <div v-if="form.errors.customer_name" class="text-error text-sm mt-1">
                                {{ form.errors.customer_name }}
                            </div>
                        </div>
                        <div class="form-control">
                            <label class="label">
                                <span class="label-text">Customer Email</span>
                            </label>
                            <input 
                                type="email" 
                                v-model="form.customer_email"
                                class="input input-bordered"
                            />
                            <div v-if="form.errors.customer_email" class="text-error text-sm mt-1">
                                {{ form.errors.customer_email }}
                            </div>
                        </div>
                        <div class="form-control md:col-span-2">
                            <label class="label">
                                <span class="label-text">Customer Address</span>
                            </label>
                            <textarea 
                                v-model="form.customer_address"
                                class="textarea textarea-bordered"
                                rows="3"
                            ></textarea>
                            <div v-if="form.errors.customer_address" class="text-error text-sm mt-1">
                                {{ form.errors.customer_address }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card bg-base-100 shadow-xl">
                <div class="card-body">
                    <h2 class="card-title">Invoice Details</h2>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div class="form-control">
                            <label class="label">
                                <span class="label-text">Invoice Date *</span>
                            </label>
                            <input 
                                type="date" 
                                v-model="form.invoice_date"
                                class="input input-bordered"
                                required
                            />
                            <div v-if="form.errors.invoice_date" class="text-error text-sm mt-1">
                                {{ form.errors.invoice_date }}
                            </div>
                        </div>
                        <div class="form-control">
                            <label class="label">
                                <span class="label-text">Due Date</span>
                            </label>
                            <input 
                                type="date" 
                                v-model="form.due_date"
                                class="input input-bordered"
                            />
                            <div v-if="form.errors.due_date" class="text-error text-sm mt-1">
                                {{ form.errors.due_date }}
                            </div>
                        </div>
                        <div class="form-control">
                            <label class="label">
                                <span class="label-text">Tax Rate (%)</span>
                            </label>
                            <input 
                                type="number" 
                                v-model="form.tax_rate"
                                class="input input-bordered"
                                min="0"
                                max="100"
                                step="0.01"
                            />
                            <div v-if="form.errors.tax_rate" class="text-error text-sm mt-1">
                                {{ form.errors.tax_rate }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card bg-base-100 shadow-xl">
                <div class="card-body">
                    <h2 class="card-title">Items</h2>
                    <div class="overflow-x-auto">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Description</th>
                                    <th>Quantity</th>
                                    <th>Unit Price</th>
                                    <th>Total</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, index) in form.items" :key="index">
                                    <td>
                                        <input 
                                            type="text" 
                                            v-model="item.description"
                                            class="input input-bordered input-sm w-full"
                                            required
                                        />
                                        <div v-if="form.errors[`items.${index}.description`]" class="text-error text-xs mt-1">
                                            {{ form.errors[`items.${index}.description`] }}
                                        </div>
                                    </td>
                                    <td>
                                        <input 
                                            type="number" 
                                            v-model="item.quantity"
                                            class="input input-bordered input-sm w-24"
                                            min="1"
                                            required
                                        />
                                        <div v-if="form.errors[`items.${index}.quantity`]" class="text-error text-xs mt-1">
                                            {{ form.errors[`items.${index}.quantity`] }}
                                        </div>
                                    </td>
                                    <td>
                                        <input 
                                            type="number" 
                                            v-model="item.unit_price"
                                            class="input input-bordered input-sm w-24"
                                            min="0"
                                            step="0.01"
                                            required
                                        />
                                        <div v-if="form.errors[`items.${index}.unit_price`]" class="text-error text-xs mt-1">
                                            {{ form.errors[`items.${index}.unit_price`] }}
                                        </div>
                                    </td>
                                    <td>
                                        ${{ (item.quantity * item.unit_price).toFixed(2) }}
                                    </td>
                                    <td>
                                        <button 
                                            type="button" 
                                            @click="removeItem(index)"
                                            class="btn btn-xs btn-error"
                                            :disabled="form.items.length <= 1"
                                        >
                                            Remove
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="mt-4">
                        <button type="button" @click="addItem" class="btn btn-outline btn-primary btn-sm">
                            Add Item
                        </button>
                    </div>
                </div>
            </div>

            <div class="card bg-base-100 shadow-xl">
                <div class="card-body">
                    <h2 class="card-title">Notes</h2>
                    <div class="form-control">
                        <textarea 
                            v-model="form.notes"
                            class="textarea textarea-bordered"
                            rows="3"
                            placeholder="Additional notes or terms..."
                        ></textarea>
                        <div v-if="form.errors.notes" class="text-error text-sm mt-1">
                            {{ form.errors.notes }}
                        </div>
                    </div>
                </div>
            </div>

            <div class="card bg-base-100 shadow-xl">
                <div class="card-body">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div></div>
                        <div class="space-y-2">
                            <div class="flex justify-between">
                                <span>Subtotal:</span>
                                <span>${{ calculateSubtotal().toFixed(2) }}</span>
                            </div>
                            <div class="flex justify-between">
                                <span>Tax ({{ form.tax_rate }}%):</span>
                                <span>${{ calculateTax().toFixed(2) }}</span>
                            </div>
                            <div class="divider my-1"></div>
                            <div class="flex justify-between font-bold text-lg">
                                <span>Total:</span>
                                <span>${{ calculateTotal().toFixed(2) }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flex justify-end gap-4">
                <Link :href="route('invoices.index')" class="btn btn-outline">
                    Cancel
                </Link>
                <button type="submit" class="btn btn-primary" :disabled="form.processing">
                    <span v-if="form.processing" class="loading loading-spinner"></span>
                    Update Invoice
                </button>
            </div>
        </form>
    </Layout>
</template>