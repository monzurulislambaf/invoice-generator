import { useSSRContext, mergeProps, unref, withCtx, createTextVNode, createVNode, withModifiers, withDirectives, createBlock, createCommentVNode, vModelText, openBlock, toDisplayString, Fragment, renderList, ref, vModelSelect, resolveComponent, createSSRApp, h } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr, ssrRenderClass, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { Link, useForm, router, createInertiaApp } from "@inertiajs/vue3";
import createServer from "@inertiajs/vue3/server";
import { renderToString } from "@vue/server-renderer";
import { ZiggyVue } from "ziggy-js";
const __default__ = {
  data() {
    return {
      theme: "light"
    };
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
      document.documentElement.setAttribute("data-theme", theme);
    }
  }
};
const _sfc_main$5 = /* @__PURE__ */ Object.assign(__default__, {
  __name: "AppLayout",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-base-100" }, _attrs))}><div class="navbar bg-base-100 shadow-sm"><div class="navbar-start">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("invoices.index"),
        class: "btn btn-ghost text-xl"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Invoice Generator `);
          } else {
            return [
              createTextVNode(" Invoice Generator ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="navbar-center"><ul class="menu menu-horizontal px-1"><li>`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("invoices.index"),
        class: { "active": _ctx.$page.url.startsWith("/invoices") }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Invoices `);
          } else {
            return [
              createTextVNode(" Invoices ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("invoices.create"),
        class: { "active": _ctx.$page.url === "/invoices/create" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Create Invoice `);
          } else {
            return [
              createTextVNode(" Create Invoice ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div class="navbar-end"><div class="dropdown dropdown-end"><div tabindex="0" role="button" class="btn btn-ghost"> Theme <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-palette"><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg></div><ul tabindex="0" class="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow-2xl"><li><button class="btn btn-sm btn-ghost justify-start">Light</button></li><li><button class="btn btn-sm btn-ghost justify-start">Dark</button></li><li><button class="btn btn-sm btn-ghost justify-start">Cupcake</button></li></ul></div></div></div><main class="container mx-auto px-4 py-8">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main><footer class="footer footer-center p-4 bg-base-300 text-base-content"><aside><p>© ${ssrInterpolate((/* @__PURE__ */ new Date()).getFullYear())} Invoice Generator - All rights reserved.</p></aside></footer></div>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/AppLayout.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const _sfc_main$4 = {
  __name: "Create",
  __ssrInlineRender: true,
  setup(__props) {
    const form = useForm({
      customer_name: "",
      customer_email: "",
      customer_address: "",
      invoice_date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      due_date: "",
      tax_rate: 0,
      notes: "",
      items: [
        { description: "", quantity: 1, unit_price: 0 }
      ]
    });
    const addItem = () => {
      form.items.push({ description: "", quantity: 1, unit_price: 0 });
    };
    const removeItem = (index) => {
      if (form.items.length > 1) {
        form.items.splice(index, 1);
      }
    };
    const calculateSubtotal = () => {
      return form.items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0);
    };
    const calculateTax = () => {
      return calculateSubtotal() * (form.tax_rate / 100);
    };
    const calculateTotal = () => {
      return calculateSubtotal() + calculateTax();
    };
    const submit = () => {
      form.post(route("invoices.store"));
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$5, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mb-6"${_scopeId}><h1 class="text-3xl font-bold"${_scopeId}>Create New Invoice</h1></div><form class="space-y-6"${_scopeId}><div class="card bg-base-100 shadow-xl"${_scopeId}><div class="card-body"${_scopeId}><h2 class="card-title"${_scopeId}>Customer Information</h2><div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId}><div class="form-control"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Customer Name *</span></label><input type="text"${ssrRenderAttr("value", unref(form).customer_name)} class="input input-bordered" required${_scopeId}>`);
            if (unref(form).errors.customer_name) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.customer_name)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="form-control"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Customer Email</span></label><input type="email"${ssrRenderAttr("value", unref(form).customer_email)} class="input input-bordered"${_scopeId}>`);
            if (unref(form).errors.customer_email) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.customer_email)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="form-control md:col-span-2"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Customer Address</span></label><textarea class="textarea textarea-bordered" rows="3"${_scopeId}>${ssrInterpolate(unref(form).customer_address)}</textarea>`);
            if (unref(form).errors.customer_address) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.customer_address)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div></div><div class="card bg-base-100 shadow-xl"${_scopeId}><div class="card-body"${_scopeId}><h2 class="card-title"${_scopeId}>Invoice Details</h2><div class="grid grid-cols-1 md:grid-cols-3 gap-4"${_scopeId}><div class="form-control"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Invoice Date *</span></label><input type="date"${ssrRenderAttr("value", unref(form).invoice_date)} class="input input-bordered" required${_scopeId}>`);
            if (unref(form).errors.invoice_date) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.invoice_date)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="form-control"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Due Date</span></label><input type="date"${ssrRenderAttr("value", unref(form).due_date)} class="input input-bordered"${_scopeId}>`);
            if (unref(form).errors.due_date) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.due_date)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="form-control"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Tax Rate (%)</span></label><input type="number"${ssrRenderAttr("value", unref(form).tax_rate)} class="input input-bordered" min="0" max="100" step="0.01"${_scopeId}>`);
            if (unref(form).errors.tax_rate) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.tax_rate)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div></div><div class="card bg-base-100 shadow-xl"${_scopeId}><div class="card-body"${_scopeId}><h2 class="card-title"${_scopeId}>Items</h2><div class="overflow-x-auto"${_scopeId}><table class="table"${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>Description</th><th${_scopeId}>Quantity</th><th${_scopeId}>Unit Price</th><th${_scopeId}>Total</th><th${_scopeId}>Actions</th></tr></thead><tbody${_scopeId}><!--[-->`);
            ssrRenderList(unref(form).items, (item, index) => {
              _push2(`<tr${_scopeId}><td${_scopeId}><input type="text"${ssrRenderAttr("value", item.description)} class="input input-bordered input-sm w-full" required${_scopeId}>`);
              if (unref(form).errors[`items.${index}.description`]) {
                _push2(`<div class="text-error text-xs mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors[`items.${index}.description`])}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</td><td${_scopeId}><input type="number"${ssrRenderAttr("value", item.quantity)} class="input input-bordered input-sm w-24" min="1" required${_scopeId}>`);
              if (unref(form).errors[`items.${index}.quantity`]) {
                _push2(`<div class="text-error text-xs mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors[`items.${index}.quantity`])}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</td><td${_scopeId}><input type="number"${ssrRenderAttr("value", item.unit_price)} class="input input-bordered input-sm w-24" min="0" step="0.01" required${_scopeId}>`);
              if (unref(form).errors[`items.${index}.unit_price`]) {
                _push2(`<div class="text-error text-xs mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors[`items.${index}.unit_price`])}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</td><td${_scopeId}> $${ssrInterpolate((item.quantity * item.unit_price).toFixed(2))}</td><td${_scopeId}><button type="button" class="btn btn-xs btn-error"${ssrIncludeBooleanAttr(unref(form).items.length <= 1) ? " disabled" : ""}${_scopeId}> Remove </button></td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div><div class="mt-4"${_scopeId}><button type="button" class="btn btn-outline btn-primary btn-sm"${_scopeId}> Add Item </button></div></div></div><div class="card bg-base-100 shadow-xl"${_scopeId}><div class="card-body"${_scopeId}><h2 class="card-title"${_scopeId}>Notes</h2><div class="form-control"${_scopeId}><textarea class="textarea textarea-bordered" rows="3" placeholder="Additional notes or terms..."${_scopeId}>${ssrInterpolate(unref(form).notes)}</textarea>`);
            if (unref(form).errors.notes) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.notes)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div><div class="card bg-base-100 shadow-xl"${_scopeId}><div class="card-body"${_scopeId}><div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId}><div${_scopeId}></div><div class="space-y-2"${_scopeId}><div class="flex justify-between"${_scopeId}><span${_scopeId}>Subtotal:</span><span${_scopeId}>$${ssrInterpolate(calculateSubtotal().toFixed(2))}</span></div><div class="flex justify-between"${_scopeId}><span${_scopeId}>Tax (${ssrInterpolate(unref(form).tax_rate)}%):</span><span${_scopeId}>$${ssrInterpolate(calculateTax().toFixed(2))}</span></div><div class="divider my-1"${_scopeId}></div><div class="flex justify-between font-bold text-lg"${_scopeId}><span${_scopeId}>Total:</span><span${_scopeId}>$${ssrInterpolate(calculateTotal().toFixed(2))}</span></div></div></div></div></div><div class="flex justify-end gap-4"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("invoices.index"),
              class: "btn btn-outline"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Cancel `);
                } else {
                  return [
                    createTextVNode(" Cancel ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<button type="submit" class="btn btn-primary"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""}${_scopeId}>`);
            if (unref(form).processing) {
              _push2(`<span class="loading loading-spinner"${_scopeId}></span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(` Create Invoice </button></div></form>`);
          } else {
            return [
              createVNode("div", { class: "mb-6" }, [
                createVNode("h1", { class: "text-3xl font-bold" }, "Create New Invoice")
              ]),
              createVNode("form", {
                onSubmit: withModifiers(submit, ["prevent"]),
                class: "space-y-6"
              }, [
                createVNode("div", { class: "card bg-base-100 shadow-xl" }, [
                  createVNode("div", { class: "card-body" }, [
                    createVNode("h2", { class: "card-title" }, "Customer Information"),
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
                      createVNode("div", { class: "form-control" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Customer Name *")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).customer_name = $event,
                          class: "input input-bordered",
                          required: ""
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).customer_name]
                        ]),
                        unref(form).errors.customer_name ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.customer_name), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "form-control" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Customer Email")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "email",
                          "onUpdate:modelValue": ($event) => unref(form).customer_email = $event,
                          class: "input input-bordered"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).customer_email]
                        ]),
                        unref(form).errors.customer_email ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.customer_email), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "form-control md:col-span-2" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Customer Address")
                        ]),
                        withDirectives(createVNode("textarea", {
                          "onUpdate:modelValue": ($event) => unref(form).customer_address = $event,
                          class: "textarea textarea-bordered",
                          rows: "3"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).customer_address]
                        ]),
                        unref(form).errors.customer_address ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.customer_address), 1)) : createCommentVNode("", true)
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "card bg-base-100 shadow-xl" }, [
                  createVNode("div", { class: "card-body" }, [
                    createVNode("h2", { class: "card-title" }, "Invoice Details"),
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-4" }, [
                      createVNode("div", { class: "form-control" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Invoice Date *")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "date",
                          "onUpdate:modelValue": ($event) => unref(form).invoice_date = $event,
                          class: "input input-bordered",
                          required: ""
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).invoice_date]
                        ]),
                        unref(form).errors.invoice_date ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.invoice_date), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "form-control" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Due Date")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "date",
                          "onUpdate:modelValue": ($event) => unref(form).due_date = $event,
                          class: "input input-bordered"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).due_date]
                        ]),
                        unref(form).errors.due_date ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.due_date), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "form-control" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Tax Rate (%)")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "number",
                          "onUpdate:modelValue": ($event) => unref(form).tax_rate = $event,
                          class: "input input-bordered",
                          min: "0",
                          max: "100",
                          step: "0.01"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).tax_rate]
                        ]),
                        unref(form).errors.tax_rate ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.tax_rate), 1)) : createCommentVNode("", true)
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "card bg-base-100 shadow-xl" }, [
                  createVNode("div", { class: "card-body" }, [
                    createVNode("h2", { class: "card-title" }, "Items"),
                    createVNode("div", { class: "overflow-x-auto" }, [
                      createVNode("table", { class: "table" }, [
                        createVNode("thead", null, [
                          createVNode("tr", null, [
                            createVNode("th", null, "Description"),
                            createVNode("th", null, "Quantity"),
                            createVNode("th", null, "Unit Price"),
                            createVNode("th", null, "Total"),
                            createVNode("th", null, "Actions")
                          ])
                        ]),
                        createVNode("tbody", null, [
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(form).items, (item, index) => {
                            return openBlock(), createBlock("tr", { key: index }, [
                              createVNode("td", null, [
                                withDirectives(createVNode("input", {
                                  type: "text",
                                  "onUpdate:modelValue": ($event) => item.description = $event,
                                  class: "input input-bordered input-sm w-full",
                                  required: ""
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [vModelText, item.description]
                                ]),
                                unref(form).errors[`items.${index}.description`] ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "text-error text-xs mt-1"
                                }, toDisplayString(unref(form).errors[`items.${index}.description`]), 1)) : createCommentVNode("", true)
                              ]),
                              createVNode("td", null, [
                                withDirectives(createVNode("input", {
                                  type: "number",
                                  "onUpdate:modelValue": ($event) => item.quantity = $event,
                                  class: "input input-bordered input-sm w-24",
                                  min: "1",
                                  required: ""
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [vModelText, item.quantity]
                                ]),
                                unref(form).errors[`items.${index}.quantity`] ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "text-error text-xs mt-1"
                                }, toDisplayString(unref(form).errors[`items.${index}.quantity`]), 1)) : createCommentVNode("", true)
                              ]),
                              createVNode("td", null, [
                                withDirectives(createVNode("input", {
                                  type: "number",
                                  "onUpdate:modelValue": ($event) => item.unit_price = $event,
                                  class: "input input-bordered input-sm w-24",
                                  min: "0",
                                  step: "0.01",
                                  required: ""
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [vModelText, item.unit_price]
                                ]),
                                unref(form).errors[`items.${index}.unit_price`] ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "text-error text-xs mt-1"
                                }, toDisplayString(unref(form).errors[`items.${index}.unit_price`]), 1)) : createCommentVNode("", true)
                              ]),
                              createVNode("td", null, " $" + toDisplayString((item.quantity * item.unit_price).toFixed(2)), 1),
                              createVNode("td", null, [
                                createVNode("button", {
                                  type: "button",
                                  onClick: ($event) => removeItem(index),
                                  class: "btn btn-xs btn-error",
                                  disabled: unref(form).items.length <= 1
                                }, " Remove ", 8, ["onClick", "disabled"])
                              ])
                            ]);
                          }), 128))
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "mt-4" }, [
                      createVNode("button", {
                        type: "button",
                        onClick: addItem,
                        class: "btn btn-outline btn-primary btn-sm"
                      }, " Add Item ")
                    ])
                  ])
                ]),
                createVNode("div", { class: "card bg-base-100 shadow-xl" }, [
                  createVNode("div", { class: "card-body" }, [
                    createVNode("h2", { class: "card-title" }, "Notes"),
                    createVNode("div", { class: "form-control" }, [
                      withDirectives(createVNode("textarea", {
                        "onUpdate:modelValue": ($event) => unref(form).notes = $event,
                        class: "textarea textarea-bordered",
                        rows: "3",
                        placeholder: "Additional notes or terms..."
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).notes]
                      ]),
                      unref(form).errors.notes ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "text-error text-sm mt-1"
                      }, toDisplayString(unref(form).errors.notes), 1)) : createCommentVNode("", true)
                    ])
                  ])
                ]),
                createVNode("div", { class: "card bg-base-100 shadow-xl" }, [
                  createVNode("div", { class: "card-body" }, [
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
                      createVNode("div"),
                      createVNode("div", { class: "space-y-2" }, [
                        createVNode("div", { class: "flex justify-between" }, [
                          createVNode("span", null, "Subtotal:"),
                          createVNode("span", null, "$" + toDisplayString(calculateSubtotal().toFixed(2)), 1)
                        ]),
                        createVNode("div", { class: "flex justify-between" }, [
                          createVNode("span", null, "Tax (" + toDisplayString(unref(form).tax_rate) + "%):", 1),
                          createVNode("span", null, "$" + toDisplayString(calculateTax().toFixed(2)), 1)
                        ]),
                        createVNode("div", { class: "divider my-1" }),
                        createVNode("div", { class: "flex justify-between font-bold text-lg" }, [
                          createVNode("span", null, "Total:"),
                          createVNode("span", null, "$" + toDisplayString(calculateTotal().toFixed(2)), 1)
                        ])
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "flex justify-end gap-4" }, [
                  createVNode(unref(Link), {
                    href: _ctx.route("invoices.index"),
                    class: "btn btn-outline"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Cancel ")
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode("button", {
                    type: "submit",
                    class: "btn btn-primary",
                    disabled: unref(form).processing
                  }, [
                    unref(form).processing ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "loading loading-spinner"
                    })) : createCommentVNode("", true),
                    createTextVNode(" Create Invoice ")
                  ], 8, ["disabled"])
                ])
              ], 32)
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Invoices/Create.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$4
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$3 = {
  __name: "Edit",
  __ssrInlineRender: true,
  props: {
    invoice: Object
  },
  setup(__props) {
    const props = __props;
    const form = useForm({
      customer_name: props.invoice.customer_name,
      customer_email: props.invoice.customer_email,
      customer_address: props.invoice.customer_address,
      invoice_date: props.invoice.invoice_date,
      due_date: props.invoice.due_date,
      tax_rate: props.invoice.tax_rate,
      notes: props.invoice.notes,
      items: props.invoice.items.map((item) => ({
        ...item,
        unit_price: parseFloat(item.unit_price),
        total: parseFloat(item.total)
      }))
    });
    const addItem = () => {
      form.items.push({ description: "", quantity: 1, unit_price: 0, total: 0 });
    };
    const removeItem = (index) => {
      if (form.items.length > 1) {
        form.items.splice(index, 1);
      }
    };
    const calculateSubtotal = () => {
      return form.items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0);
    };
    const calculateTax = () => {
      return calculateSubtotal() * (form.tax_rate / 100);
    };
    const calculateTotal = () => {
      return calculateSubtotal() + calculateTax();
    };
    const submit = () => {
      form.put(route("invoices.update", props.invoice.id));
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$5, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mb-6"${_scopeId}><h1 class="text-3xl font-bold"${_scopeId}>Edit Invoice #${ssrInterpolate(__props.invoice.invoice_number)}</h1></div><form class="space-y-6"${_scopeId}><div class="card bg-base-100 shadow-xl"${_scopeId}><div class="card-body"${_scopeId}><h2 class="card-title"${_scopeId}>Customer Information</h2><div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId}><div class="form-control"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Customer Name *</span></label><input type="text"${ssrRenderAttr("value", unref(form).customer_name)} class="input input-bordered" required${_scopeId}>`);
            if (unref(form).errors.customer_name) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.customer_name)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="form-control"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Customer Email</span></label><input type="email"${ssrRenderAttr("value", unref(form).customer_email)} class="input input-bordered"${_scopeId}>`);
            if (unref(form).errors.customer_email) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.customer_email)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="form-control md:col-span-2"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Customer Address</span></label><textarea class="textarea textarea-bordered" rows="3"${_scopeId}>${ssrInterpolate(unref(form).customer_address)}</textarea>`);
            if (unref(form).errors.customer_address) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.customer_address)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div></div><div class="card bg-base-100 shadow-xl"${_scopeId}><div class="card-body"${_scopeId}><h2 class="card-title"${_scopeId}>Invoice Details</h2><div class="grid grid-cols-1 md:grid-cols-3 gap-4"${_scopeId}><div class="form-control"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Invoice Date *</span></label><input type="date"${ssrRenderAttr("value", unref(form).invoice_date)} class="input input-bordered" required${_scopeId}>`);
            if (unref(form).errors.invoice_date) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.invoice_date)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="form-control"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Due Date</span></label><input type="date"${ssrRenderAttr("value", unref(form).due_date)} class="input input-bordered"${_scopeId}>`);
            if (unref(form).errors.due_date) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.due_date)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="form-control"${_scopeId}><label class="label"${_scopeId}><span class="label-text"${_scopeId}>Tax Rate (%)</span></label><input type="number"${ssrRenderAttr("value", unref(form).tax_rate)} class="input input-bordered" min="0" max="100" step="0.01"${_scopeId}>`);
            if (unref(form).errors.tax_rate) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.tax_rate)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div></div><div class="card bg-base-100 shadow-xl"${_scopeId}><div class="card-body"${_scopeId}><h2 class="card-title"${_scopeId}>Items</h2><div class="overflow-x-auto"${_scopeId}><table class="table"${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>Description</th><th${_scopeId}>Quantity</th><th${_scopeId}>Unit Price</th><th${_scopeId}>Total</th><th${_scopeId}>Actions</th></tr></thead><tbody${_scopeId}><!--[-->`);
            ssrRenderList(unref(form).items, (item, index) => {
              _push2(`<tr${_scopeId}><td${_scopeId}><input type="text"${ssrRenderAttr("value", item.description)} class="input input-bordered input-sm w-full" required${_scopeId}>`);
              if (unref(form).errors[`items.${index}.description`]) {
                _push2(`<div class="text-error text-xs mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors[`items.${index}.description`])}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</td><td${_scopeId}><input type="number"${ssrRenderAttr("value", item.quantity)} class="input input-bordered input-sm w-24" min="1" required${_scopeId}>`);
              if (unref(form).errors[`items.${index}.quantity`]) {
                _push2(`<div class="text-error text-xs mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors[`items.${index}.quantity`])}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</td><td${_scopeId}><input type="number"${ssrRenderAttr("value", item.unit_price)} class="input input-bordered input-sm w-24" min="0" step="0.01" required${_scopeId}>`);
              if (unref(form).errors[`items.${index}.unit_price`]) {
                _push2(`<div class="text-error text-xs mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors[`items.${index}.unit_price`])}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</td><td${_scopeId}> $${ssrInterpolate((item.quantity * item.unit_price).toFixed(2))}</td><td${_scopeId}><button type="button" class="btn btn-xs btn-error"${ssrIncludeBooleanAttr(unref(form).items.length <= 1) ? " disabled" : ""}${_scopeId}> Remove </button></td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div><div class="mt-4"${_scopeId}><button type="button" class="btn btn-outline btn-primary btn-sm"${_scopeId}> Add Item </button></div></div></div><div class="card bg-base-100 shadow-xl"${_scopeId}><div class="card-body"${_scopeId}><h2 class="card-title"${_scopeId}>Notes</h2><div class="form-control"${_scopeId}><textarea class="textarea textarea-bordered" rows="3" placeholder="Additional notes or terms..."${_scopeId}>${ssrInterpolate(unref(form).notes)}</textarea>`);
            if (unref(form).errors.notes) {
              _push2(`<div class="text-error text-sm mt-1"${_scopeId}>${ssrInterpolate(unref(form).errors.notes)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div><div class="card bg-base-100 shadow-xl"${_scopeId}><div class="card-body"${_scopeId}><div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId}><div${_scopeId}></div><div class="space-y-2"${_scopeId}><div class="flex justify-between"${_scopeId}><span${_scopeId}>Subtotal:</span><span${_scopeId}>$${ssrInterpolate(calculateSubtotal().toFixed(2))}</span></div><div class="flex justify-between"${_scopeId}><span${_scopeId}>Tax (${ssrInterpolate(unref(form).tax_rate)}%):</span><span${_scopeId}>$${ssrInterpolate(calculateTax().toFixed(2))}</span></div><div class="divider my-1"${_scopeId}></div><div class="flex justify-between font-bold text-lg"${_scopeId}><span${_scopeId}>Total:</span><span${_scopeId}>$${ssrInterpolate(calculateTotal().toFixed(2))}</span></div></div></div></div></div><div class="flex justify-end gap-4"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("invoices.index"),
              class: "btn btn-outline"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Cancel `);
                } else {
                  return [
                    createTextVNode(" Cancel ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<button type="submit" class="btn btn-primary"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""}${_scopeId}>`);
            if (unref(form).processing) {
              _push2(`<span class="loading loading-spinner"${_scopeId}></span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(` Update Invoice </button></div></form>`);
          } else {
            return [
              createVNode("div", { class: "mb-6" }, [
                createVNode("h1", { class: "text-3xl font-bold" }, "Edit Invoice #" + toDisplayString(__props.invoice.invoice_number), 1)
              ]),
              createVNode("form", {
                onSubmit: withModifiers(submit, ["prevent"]),
                class: "space-y-6"
              }, [
                createVNode("div", { class: "card bg-base-100 shadow-xl" }, [
                  createVNode("div", { class: "card-body" }, [
                    createVNode("h2", { class: "card-title" }, "Customer Information"),
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
                      createVNode("div", { class: "form-control" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Customer Name *")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).customer_name = $event,
                          class: "input input-bordered",
                          required: ""
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).customer_name]
                        ]),
                        unref(form).errors.customer_name ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.customer_name), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "form-control" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Customer Email")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "email",
                          "onUpdate:modelValue": ($event) => unref(form).customer_email = $event,
                          class: "input input-bordered"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).customer_email]
                        ]),
                        unref(form).errors.customer_email ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.customer_email), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "form-control md:col-span-2" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Customer Address")
                        ]),
                        withDirectives(createVNode("textarea", {
                          "onUpdate:modelValue": ($event) => unref(form).customer_address = $event,
                          class: "textarea textarea-bordered",
                          rows: "3"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).customer_address]
                        ]),
                        unref(form).errors.customer_address ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.customer_address), 1)) : createCommentVNode("", true)
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "card bg-base-100 shadow-xl" }, [
                  createVNode("div", { class: "card-body" }, [
                    createVNode("h2", { class: "card-title" }, "Invoice Details"),
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-4" }, [
                      createVNode("div", { class: "form-control" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Invoice Date *")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "date",
                          "onUpdate:modelValue": ($event) => unref(form).invoice_date = $event,
                          class: "input input-bordered",
                          required: ""
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).invoice_date]
                        ]),
                        unref(form).errors.invoice_date ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.invoice_date), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "form-control" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Due Date")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "date",
                          "onUpdate:modelValue": ($event) => unref(form).due_date = $event,
                          class: "input input-bordered"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).due_date]
                        ]),
                        unref(form).errors.due_date ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.due_date), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "form-control" }, [
                        createVNode("label", { class: "label" }, [
                          createVNode("span", { class: "label-text" }, "Tax Rate (%)")
                        ]),
                        withDirectives(createVNode("input", {
                          type: "number",
                          "onUpdate:modelValue": ($event) => unref(form).tax_rate = $event,
                          class: "input input-bordered",
                          min: "0",
                          max: "100",
                          step: "0.01"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).tax_rate]
                        ]),
                        unref(form).errors.tax_rate ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-error text-sm mt-1"
                        }, toDisplayString(unref(form).errors.tax_rate), 1)) : createCommentVNode("", true)
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "card bg-base-100 shadow-xl" }, [
                  createVNode("div", { class: "card-body" }, [
                    createVNode("h2", { class: "card-title" }, "Items"),
                    createVNode("div", { class: "overflow-x-auto" }, [
                      createVNode("table", { class: "table" }, [
                        createVNode("thead", null, [
                          createVNode("tr", null, [
                            createVNode("th", null, "Description"),
                            createVNode("th", null, "Quantity"),
                            createVNode("th", null, "Unit Price"),
                            createVNode("th", null, "Total"),
                            createVNode("th", null, "Actions")
                          ])
                        ]),
                        createVNode("tbody", null, [
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(form).items, (item, index) => {
                            return openBlock(), createBlock("tr", { key: index }, [
                              createVNode("td", null, [
                                withDirectives(createVNode("input", {
                                  type: "text",
                                  "onUpdate:modelValue": ($event) => item.description = $event,
                                  class: "input input-bordered input-sm w-full",
                                  required: ""
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [vModelText, item.description]
                                ]),
                                unref(form).errors[`items.${index}.description`] ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "text-error text-xs mt-1"
                                }, toDisplayString(unref(form).errors[`items.${index}.description`]), 1)) : createCommentVNode("", true)
                              ]),
                              createVNode("td", null, [
                                withDirectives(createVNode("input", {
                                  type: "number",
                                  "onUpdate:modelValue": ($event) => item.quantity = $event,
                                  class: "input input-bordered input-sm w-24",
                                  min: "1",
                                  required: ""
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [vModelText, item.quantity]
                                ]),
                                unref(form).errors[`items.${index}.quantity`] ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "text-error text-xs mt-1"
                                }, toDisplayString(unref(form).errors[`items.${index}.quantity`]), 1)) : createCommentVNode("", true)
                              ]),
                              createVNode("td", null, [
                                withDirectives(createVNode("input", {
                                  type: "number",
                                  "onUpdate:modelValue": ($event) => item.unit_price = $event,
                                  class: "input input-bordered input-sm w-24",
                                  min: "0",
                                  step: "0.01",
                                  required: ""
                                }, null, 8, ["onUpdate:modelValue"]), [
                                  [vModelText, item.unit_price]
                                ]),
                                unref(form).errors[`items.${index}.unit_price`] ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "text-error text-xs mt-1"
                                }, toDisplayString(unref(form).errors[`items.${index}.unit_price`]), 1)) : createCommentVNode("", true)
                              ]),
                              createVNode("td", null, " $" + toDisplayString((item.quantity * item.unit_price).toFixed(2)), 1),
                              createVNode("td", null, [
                                createVNode("button", {
                                  type: "button",
                                  onClick: ($event) => removeItem(index),
                                  class: "btn btn-xs btn-error",
                                  disabled: unref(form).items.length <= 1
                                }, " Remove ", 8, ["onClick", "disabled"])
                              ])
                            ]);
                          }), 128))
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "mt-4" }, [
                      createVNode("button", {
                        type: "button",
                        onClick: addItem,
                        class: "btn btn-outline btn-primary btn-sm"
                      }, " Add Item ")
                    ])
                  ])
                ]),
                createVNode("div", { class: "card bg-base-100 shadow-xl" }, [
                  createVNode("div", { class: "card-body" }, [
                    createVNode("h2", { class: "card-title" }, "Notes"),
                    createVNode("div", { class: "form-control" }, [
                      withDirectives(createVNode("textarea", {
                        "onUpdate:modelValue": ($event) => unref(form).notes = $event,
                        class: "textarea textarea-bordered",
                        rows: "3",
                        placeholder: "Additional notes or terms..."
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).notes]
                      ]),
                      unref(form).errors.notes ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "text-error text-sm mt-1"
                      }, toDisplayString(unref(form).errors.notes), 1)) : createCommentVNode("", true)
                    ])
                  ])
                ]),
                createVNode("div", { class: "card bg-base-100 shadow-xl" }, [
                  createVNode("div", { class: "card-body" }, [
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
                      createVNode("div"),
                      createVNode("div", { class: "space-y-2" }, [
                        createVNode("div", { class: "flex justify-between" }, [
                          createVNode("span", null, "Subtotal:"),
                          createVNode("span", null, "$" + toDisplayString(calculateSubtotal().toFixed(2)), 1)
                        ]),
                        createVNode("div", { class: "flex justify-between" }, [
                          createVNode("span", null, "Tax (" + toDisplayString(unref(form).tax_rate) + "%):", 1),
                          createVNode("span", null, "$" + toDisplayString(calculateTax().toFixed(2)), 1)
                        ]),
                        createVNode("div", { class: "divider my-1" }),
                        createVNode("div", { class: "flex justify-between font-bold text-lg" }, [
                          createVNode("span", null, "Total:"),
                          createVNode("span", null, "$" + toDisplayString(calculateTotal().toFixed(2)), 1)
                        ])
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "flex justify-end gap-4" }, [
                  createVNode(unref(Link), {
                    href: _ctx.route("invoices.index"),
                    class: "btn btn-outline"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Cancel ")
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode("button", {
                    type: "submit",
                    class: "btn btn-primary",
                    disabled: unref(form).processing
                  }, [
                    unref(form).processing ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "loading loading-spinner"
                    })) : createCommentVNode("", true),
                    createTextVNode(" Update Invoice ")
                  ], 8, ["disabled"])
                ])
              ], 32)
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Invoices/Edit.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$3
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$2 = {
  __name: "Index",
  __ssrInlineRender: true,
  props: {
    invoices: Array
  },
  setup(__props) {
    const props = __props;
    const search = ref("");
    const filteredInvoices = ref(props.invoices);
    const filterInvoices = () => {
      if (!search.value) {
        filteredInvoices.value = props.invoices;
        return;
      }
      filteredInvoices.value = props.invoices.filter(
        (invoice) => invoice.customer_name.toLowerCase().includes(search.value.toLowerCase()) || invoice.invoice_number.toLowerCase().includes(search.value.toLowerCase())
      );
    };
    const getStatusClass = (status) => {
      const statusClasses = {
        "draft": "badge-neutral",
        "sent": "badge-warning",
        "paid": "badge-success",
        "overdue": "badge-error"
      };
      return statusClasses[status] || "badge-neutral";
    };
    const deleteInvoice = (id) => {
      if (confirm("Are you sure you want to delete this invoice?")) {
        router.delete(route("invoices.destroy", id));
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$5, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mb-6 flex justify-between items-center"${_scopeId}><h1 class="text-3xl font-bold"${_scopeId}>Invoices</h1>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("invoices.create"),
              class: "btn btn-primary"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Create New Invoice `);
                } else {
                  return [
                    createTextVNode(" Create New Invoice ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="mb-6"${_scopeId}><div class="form-control"${_scopeId}><div class="input-group"${_scopeId}><input type="text" placeholder="Search invoices..." class="input input-bordered"${ssrRenderAttr("value", search.value)}${_scopeId}><button class="btn btn-square"${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"${_scopeId}></path></svg></button></div></div></div><div class="overflow-x-auto"${_scopeId}><table class="table table-zebra"${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>Invoice #</th><th${_scopeId}>Customer</th><th${_scopeId}>Date</th><th${_scopeId}>Due Date</th><th${_scopeId}>Status</th><th${_scopeId}>Total</th><th${_scopeId}>Actions</th></tr></thead><tbody${_scopeId}><!--[-->`);
            ssrRenderList(filteredInvoices.value, (invoice) => {
              _push2(`<tr${_scopeId}><td${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("invoices.show", invoice.id),
                class: "link link-hover"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(invoice.invoice_number)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(invoice.invoice_number), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</td><td${_scopeId}>${ssrInterpolate(invoice.customer_name)}</td><td${_scopeId}>${ssrInterpolate(new Date(invoice.invoice_date).toLocaleDateString())}</td><td${_scopeId}>${ssrInterpolate(invoice.due_date ? new Date(invoice.due_date).toLocaleDateString() : "-")}</td><td${_scopeId}><div class="${ssrRenderClass([getStatusClass(invoice.status), "badge"])}"${_scopeId}>${ssrInterpolate(invoice.status)}</div></td><td${_scopeId}>$${ssrInterpolate(invoice.total_amount.toFixed(2))}</td><td${_scopeId}><div class="flex gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                class: "btn btn-xs btn-outline btn-info",
                href: _ctx.route("invoices.show", invoice.id)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` View `);
                  } else {
                    return [
                      createTextVNode(" View ")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(unref(Link), {
                class: "btn btn-xs btn-outline btn-primary",
                href: _ctx.route("invoices.edit", invoice.id)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Edit `);
                  } else {
                    return [
                      createTextVNode(" Edit ")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`<button class="btn btn-xs btn-outline btn-error"${_scopeId}> Delete </button></div></td></tr>`);
            });
            _push2(`<!--]-->`);
            if (filteredInvoices.value.length === 0) {
              _push2(`<tr${_scopeId}><td colspan="7" class="text-center"${_scopeId}>No invoices found</td></tr>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</tbody></table></div>`);
          } else {
            return [
              createVNode("div", { class: "mb-6 flex justify-between items-center" }, [
                createVNode("h1", { class: "text-3xl font-bold" }, "Invoices"),
                createVNode(unref(Link), {
                  href: _ctx.route("invoices.create"),
                  class: "btn btn-primary"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" Create New Invoice ")
                  ]),
                  _: 1
                }, 8, ["href"])
              ]),
              createVNode("div", { class: "mb-6" }, [
                createVNode("div", { class: "form-control" }, [
                  createVNode("div", { class: "input-group" }, [
                    withDirectives(createVNode("input", {
                      type: "text",
                      placeholder: "Search invoices...",
                      class: "input input-bordered",
                      "onUpdate:modelValue": ($event) => search.value = $event,
                      onInput: filterInvoices
                    }, null, 40, ["onUpdate:modelValue"]), [
                      [vModelText, search.value]
                    ]),
                    createVNode("button", { class: "btn btn-square" }, [
                      (openBlock(), createBlock("svg", {
                        xmlns: "http://www.w3.org/2000/svg",
                        class: "h-6 w-6",
                        fill: "none",
                        viewBox: "0 0 24 24",
                        stroke: "currentColor"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        })
                      ]))
                    ])
                  ])
                ])
              ]),
              createVNode("div", { class: "overflow-x-auto" }, [
                createVNode("table", { class: "table table-zebra" }, [
                  createVNode("thead", null, [
                    createVNode("tr", null, [
                      createVNode("th", null, "Invoice #"),
                      createVNode("th", null, "Customer"),
                      createVNode("th", null, "Date"),
                      createVNode("th", null, "Due Date"),
                      createVNode("th", null, "Status"),
                      createVNode("th", null, "Total"),
                      createVNode("th", null, "Actions")
                    ])
                  ]),
                  createVNode("tbody", null, [
                    (openBlock(true), createBlock(Fragment, null, renderList(filteredInvoices.value, (invoice) => {
                      return openBlock(), createBlock("tr", {
                        key: invoice.id
                      }, [
                        createVNode("td", null, [
                          createVNode(unref(Link), {
                            href: _ctx.route("invoices.show", invoice.id),
                            class: "link link-hover"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(invoice.invoice_number), 1)
                            ]),
                            _: 2
                          }, 1032, ["href"])
                        ]),
                        createVNode("td", null, toDisplayString(invoice.customer_name), 1),
                        createVNode("td", null, toDisplayString(new Date(invoice.invoice_date).toLocaleDateString()), 1),
                        createVNode("td", null, toDisplayString(invoice.due_date ? new Date(invoice.due_date).toLocaleDateString() : "-"), 1),
                        createVNode("td", null, [
                          createVNode("div", {
                            class: ["badge", getStatusClass(invoice.status)]
                          }, toDisplayString(invoice.status), 3)
                        ]),
                        createVNode("td", null, "$" + toDisplayString(invoice.total_amount.toFixed(2)), 1),
                        createVNode("td", null, [
                          createVNode("div", { class: "flex gap-2" }, [
                            createVNode(unref(Link), {
                              class: "btn btn-xs btn-outline btn-info",
                              href: _ctx.route("invoices.show", invoice.id)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" View ")
                              ]),
                              _: 1
                            }, 8, ["href"]),
                            createVNode(unref(Link), {
                              class: "btn btn-xs btn-outline btn-primary",
                              href: _ctx.route("invoices.edit", invoice.id)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" Edit ")
                              ]),
                              _: 1
                            }, 8, ["href"]),
                            createVNode("button", {
                              onClick: ($event) => deleteInvoice(invoice.id),
                              class: "btn btn-xs btn-outline btn-error"
                            }, " Delete ", 8, ["onClick"])
                          ])
                        ])
                      ]);
                    }), 128)),
                    filteredInvoices.value.length === 0 ? (openBlock(), createBlock("tr", { key: 0 }, [
                      createVNode("td", {
                        colspan: "7",
                        class: "text-center"
                      }, "No invoices found")
                    ])) : createCommentVNode("", true)
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Invoices/Index.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __vite_glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$2
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$1 = {
  __name: "Show",
  __ssrInlineRender: true,
  props: {
    invoice: Object
  },
  setup(__props) {
    const props = __props;
    const updateStatus = (status) => {
      if (confirm(`Are you sure you want to mark this invoice as ${status}?`)) {
        router.post(route("invoices.status.update", props.invoice.id), { status });
      }
    };
    const getStatusClass = (status) => {
      const statusClasses = {
        "draft": "badge-neutral",
        "sent": "badge-warning",
        "paid": "badge-success",
        "overdue": "badge-error"
      };
      return statusClasses[status] || "badge-neutral";
    };
    const printInvoice = () => {
      window.print();
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(_sfc_main$5, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mb-6 flex justify-between items-center"${_scopeId}><h1 class="text-3xl font-bold"${_scopeId}>Invoice #${ssrInterpolate(__props.invoice.invoice_number)}</h1><div class="flex gap-2"${_scopeId}><button class="btn btn-outline"${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-printer"${_scopeId}><polyline points="6 9 6 2 18 2 18 9"${_scopeId}></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"${_scopeId}></path><rect width="12" height="8" x="6" y="14" rx="1"${_scopeId}></rect></svg> Print </button>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("invoices.edit", __props.invoice.id),
              class: "btn btn-primary"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Edit `);
                } else {
                  return [
                    createTextVNode(" Edit ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div><div class="card bg-base-100 shadow-xl"${_scopeId}><div class="card-body"${_scopeId}><div class="flex justify-between items-start mb-8"${_scopeId}><div${_scopeId}><h2 class="text-2xl font-bold"${_scopeId}>INVOICE</h2><div class="${ssrRenderClass([getStatusClass(__props.invoice.status), "badge"])}"${_scopeId}>${ssrInterpolate(__props.invoice.status.toUpperCase())}</div></div><div class="text-right"${_scopeId}><div class="text-3xl font-bold"${_scopeId}>$${ssrInterpolate(__props.invoice.total_amount.toFixed(2))}</div><div class="text-sm text-gray-500"${_scopeId}>Total Amount</div></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8"${_scopeId}><div${_scopeId}><h3 class="font-bold mb-2"${_scopeId}>From</h3><div class="text-lg font-semibold"${_scopeId}>Your Company</div><div class="text-sm text-gray-600"${_scopeId}>123 Business Street</div><div class="text-sm text-gray-600"${_scopeId}>City, State 12345</div><div class="text-sm text-gray-600"${_scopeId}>contact@yourcompany.com</div></div><div${_scopeId}><h3 class="font-bold mb-2"${_scopeId}>Bill To</h3><div class="text-lg font-semibold"${_scopeId}>${ssrInterpolate(__props.invoice.customer_name)}</div>`);
            if (__props.invoice.customer_email) {
              _push2(`<div class="text-sm text-gray-600"${_scopeId}>${ssrInterpolate(__props.invoice.customer_email)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.invoice.customer_address) {
              _push2(`<div class="text-sm text-gray-600 whitespace-pre-line"${_scopeId}>${ssrInterpolate(__props.invoice.customer_address)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"${_scopeId}><div${_scopeId}><div class="text-sm text-gray-500"${_scopeId}>Invoice Date</div><div class="font-medium"${_scopeId}>${ssrInterpolate(new Date(__props.invoice.invoice_date).toLocaleDateString())}</div></div><div${_scopeId}><div class="text-sm text-gray-500"${_scopeId}>Due Date</div><div class="font-medium"${_scopeId}>${ssrInterpolate(__props.invoice.due_date ? new Date(__props.invoice.due_date).toLocaleDateString() : "-")}</div></div><div${_scopeId}><div class="text-sm text-gray-500"${_scopeId}>Status</div><div class="font-medium"${_scopeId}><select class="select select-bordered select-sm"${_scopeId}><option value="draft"${ssrIncludeBooleanAttr(Array.isArray(__props.invoice.status) ? ssrLooseContain(__props.invoice.status, "draft") : ssrLooseEqual(__props.invoice.status, "draft")) ? " selected" : ""}${_scopeId}>Draft</option><option value="sent"${ssrIncludeBooleanAttr(Array.isArray(__props.invoice.status) ? ssrLooseContain(__props.invoice.status, "sent") : ssrLooseEqual(__props.invoice.status, "sent")) ? " selected" : ""}${_scopeId}>Sent</option><option value="paid"${ssrIncludeBooleanAttr(Array.isArray(__props.invoice.status) ? ssrLooseContain(__props.invoice.status, "paid") : ssrLooseEqual(__props.invoice.status, "paid")) ? " selected" : ""}${_scopeId}>Paid</option><option value="overdue"${ssrIncludeBooleanAttr(Array.isArray(__props.invoice.status) ? ssrLooseContain(__props.invoice.status, "overdue") : ssrLooseEqual(__props.invoice.status, "overdue")) ? " selected" : ""}${_scopeId}>Overdue</option></select></div></div></div><div class="overflow-x-auto mb-8"${_scopeId}><table class="table"${_scopeId}><thead${_scopeId}><tr${_scopeId}><th${_scopeId}>Description</th><th${_scopeId}>Quantity</th><th${_scopeId}>Unit Price</th><th class="text-right"${_scopeId}>Total</th></tr></thead><tbody${_scopeId}><!--[-->`);
            ssrRenderList(__props.invoice.items, (item) => {
              _push2(`<tr${_scopeId}><td${_scopeId}>${ssrInterpolate(item.description)}</td><td${_scopeId}>${ssrInterpolate(item.quantity)}</td><td${_scopeId}>$${ssrInterpolate(parseFloat(item.unit_price).toFixed(2))}</td><td class="text-right"${_scopeId}>$${ssrInterpolate(parseFloat(item.total).toFixed(2))}</td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div><div class="flex justify-end mb-8"${_scopeId}><div class="w-full md:w-1/3"${_scopeId}><div class="space-y-2"${_scopeId}><div class="flex justify-between"${_scopeId}><span${_scopeId}>Subtotal:</span><span${_scopeId}>$${ssrInterpolate(parseFloat(__props.invoice.subtotal).toFixed(2))}</span></div><div class="flex justify-between"${_scopeId}><span${_scopeId}>Tax (${ssrInterpolate(__props.invoice.tax_rate)}%):</span><span${_scopeId}>$${ssrInterpolate(parseFloat(__props.invoice.tax_amount).toFixed(2))}</span></div><div class="divider my-1"${_scopeId}></div><div class="flex justify-between font-bold text-lg"${_scopeId}><span${_scopeId}>Total:</span><span${_scopeId}>$${ssrInterpolate(parseFloat(__props.invoice.total_amount).toFixed(2))}</span></div></div></div></div>`);
            if (__props.invoice.notes) {
              _push2(`<div class="border-t pt-4"${_scopeId}><h3 class="font-bold mb-2"${_scopeId}>Notes</h3><p class="text-gray-600 whitespace-pre-line"${_scopeId}>${ssrInterpolate(__props.invoice.notes)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "mb-6 flex justify-between items-center" }, [
                createVNode("h1", { class: "text-3xl font-bold" }, "Invoice #" + toDisplayString(__props.invoice.invoice_number), 1),
                createVNode("div", { class: "flex gap-2" }, [
                  createVNode("button", {
                    onClick: printInvoice,
                    class: "btn btn-outline"
                  }, [
                    (openBlock(), createBlock("svg", {
                      xmlns: "http://www.w3.org/2000/svg",
                      width: "24",
                      height: "24",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      class: "lucide lucide-printer"
                    }, [
                      createVNode("polyline", { points: "6 9 6 2 18 2 18 9" }),
                      createVNode("path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }),
                      createVNode("rect", {
                        width: "12",
                        height: "8",
                        x: "6",
                        y: "14",
                        rx: "1"
                      })
                    ])),
                    createTextVNode(" Print ")
                  ]),
                  createVNode(unref(Link), {
                    href: _ctx.route("invoices.edit", __props.invoice.id),
                    class: "btn btn-primary"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Edit ")
                    ]),
                    _: 1
                  }, 8, ["href"])
                ])
              ]),
              createVNode("div", { class: "card bg-base-100 shadow-xl" }, [
                createVNode("div", { class: "card-body" }, [
                  createVNode("div", { class: "flex justify-between items-start mb-8" }, [
                    createVNode("div", null, [
                      createVNode("h2", { class: "text-2xl font-bold" }, "INVOICE"),
                      createVNode("div", {
                        class: ["badge", getStatusClass(__props.invoice.status)]
                      }, toDisplayString(__props.invoice.status.toUpperCase()), 3)
                    ]),
                    createVNode("div", { class: "text-right" }, [
                      createVNode("div", { class: "text-3xl font-bold" }, "$" + toDisplayString(__props.invoice.total_amount.toFixed(2)), 1),
                      createVNode("div", { class: "text-sm text-gray-500" }, "Total Amount")
                    ])
                  ]),
                  createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-8 mb-8" }, [
                    createVNode("div", null, [
                      createVNode("h3", { class: "font-bold mb-2" }, "From"),
                      createVNode("div", { class: "text-lg font-semibold" }, "Your Company"),
                      createVNode("div", { class: "text-sm text-gray-600" }, "123 Business Street"),
                      createVNode("div", { class: "text-sm text-gray-600" }, "City, State 12345"),
                      createVNode("div", { class: "text-sm text-gray-600" }, "contact@yourcompany.com")
                    ]),
                    createVNode("div", null, [
                      createVNode("h3", { class: "font-bold mb-2" }, "Bill To"),
                      createVNode("div", { class: "text-lg font-semibold" }, toDisplayString(__props.invoice.customer_name), 1),
                      __props.invoice.customer_email ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "text-sm text-gray-600"
                      }, toDisplayString(__props.invoice.customer_email), 1)) : createCommentVNode("", true),
                      __props.invoice.customer_address ? (openBlock(), createBlock("div", {
                        key: 1,
                        class: "text-sm text-gray-600 whitespace-pre-line"
                      }, toDisplayString(__props.invoice.customer_address), 1)) : createCommentVNode("", true)
                    ])
                  ]),
                  createVNode("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-8" }, [
                    createVNode("div", null, [
                      createVNode("div", { class: "text-sm text-gray-500" }, "Invoice Date"),
                      createVNode("div", { class: "font-medium" }, toDisplayString(new Date(__props.invoice.invoice_date).toLocaleDateString()), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("div", { class: "text-sm text-gray-500" }, "Due Date"),
                      createVNode("div", { class: "font-medium" }, toDisplayString(__props.invoice.due_date ? new Date(__props.invoice.due_date).toLocaleDateString() : "-"), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("div", { class: "text-sm text-gray-500" }, "Status"),
                      createVNode("div", { class: "font-medium" }, [
                        withDirectives(createVNode("select", {
                          "onUpdate:modelValue": ($event) => __props.invoice.status = $event,
                          onChange: ($event) => updateStatus($event.target.value),
                          class: "select select-bordered select-sm"
                        }, [
                          createVNode("option", { value: "draft" }, "Draft"),
                          createVNode("option", { value: "sent" }, "Sent"),
                          createVNode("option", { value: "paid" }, "Paid"),
                          createVNode("option", { value: "overdue" }, "Overdue")
                        ], 40, ["onUpdate:modelValue", "onChange"]), [
                          [vModelSelect, __props.invoice.status]
                        ])
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "overflow-x-auto mb-8" }, [
                    createVNode("table", { class: "table" }, [
                      createVNode("thead", null, [
                        createVNode("tr", null, [
                          createVNode("th", null, "Description"),
                          createVNode("th", null, "Quantity"),
                          createVNode("th", null, "Unit Price"),
                          createVNode("th", { class: "text-right" }, "Total")
                        ])
                      ]),
                      createVNode("tbody", null, [
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.invoice.items, (item) => {
                          return openBlock(), createBlock("tr", {
                            key: item.id
                          }, [
                            createVNode("td", null, toDisplayString(item.description), 1),
                            createVNode("td", null, toDisplayString(item.quantity), 1),
                            createVNode("td", null, "$" + toDisplayString(parseFloat(item.unit_price).toFixed(2)), 1),
                            createVNode("td", { class: "text-right" }, "$" + toDisplayString(parseFloat(item.total).toFixed(2)), 1)
                          ]);
                        }), 128))
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "flex justify-end mb-8" }, [
                    createVNode("div", { class: "w-full md:w-1/3" }, [
                      createVNode("div", { class: "space-y-2" }, [
                        createVNode("div", { class: "flex justify-between" }, [
                          createVNode("span", null, "Subtotal:"),
                          createVNode("span", null, "$" + toDisplayString(parseFloat(__props.invoice.subtotal).toFixed(2)), 1)
                        ]),
                        createVNode("div", { class: "flex justify-between" }, [
                          createVNode("span", null, "Tax (" + toDisplayString(__props.invoice.tax_rate) + "%):", 1),
                          createVNode("span", null, "$" + toDisplayString(parseFloat(__props.invoice.tax_amount).toFixed(2)), 1)
                        ]),
                        createVNode("div", { class: "divider my-1" }),
                        createVNode("div", { class: "flex justify-between font-bold text-lg" }, [
                          createVNode("span", null, "Total:"),
                          createVNode("span", null, "$" + toDisplayString(parseFloat(__props.invoice.total_amount).toFixed(2)), 1)
                        ])
                      ])
                    ])
                  ]),
                  __props.invoice.notes ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "border-t pt-4"
                  }, [
                    createVNode("h3", { class: "font-bold mb-2" }, "Notes"),
                    createVNode("p", { class: "text-gray-600 whitespace-pre-line" }, toDisplayString(__props.invoice.notes), 1)
                  ])) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Invoices/Show.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __vite_glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main$1
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main = {
  __name: "Welcome",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_router_link = resolveComponent("router-link");
      _push(ssrRenderComponent(_sfc_main$5, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="hero min-h-screen bg-base-200"${_scopeId}><div class="hero-content text-center"${_scopeId}><div class="max-w-md"${_scopeId}><h1 class="text-5xl font-bold"${_scopeId}>Invoice Generator</h1><p class="py-6"${_scopeId}>Create professional invoices quickly and easily. Manage your billing with our simple invoice generator.</p>`);
            _push2(ssrRenderComponent(_component_router_link, {
              href: _ctx.route("invoices.index"),
              class: "btn btn-primary"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Get Started `);
                } else {
                  return [
                    createTextVNode(" Get Started ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "hero min-h-screen bg-base-200" }, [
                createVNode("div", { class: "hero-content text-center" }, [
                  createVNode("div", { class: "max-w-md" }, [
                    createVNode("h1", { class: "text-5xl font-bold" }, "Invoice Generator"),
                    createVNode("p", { class: "py-6" }, "Create professional invoices quickly and easily. Manage your billing with our simple invoice generator."),
                    createVNode(_component_router_link, {
                      href: _ctx.route("invoices.index"),
                      class: "btn btn-primary"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Get Started ")
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Welcome.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __vite_glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _sfc_main
}, Symbol.toStringTag, { value: "Module" }));
createServer(
  (page) => createInertiaApp({
    page,
    render: renderToString,
    resolve: (name) => {
      const pages = /* @__PURE__ */ Object.assign({ "./Pages/Invoices/Create.vue": __vite_glob_0_0, "./Pages/Invoices/Edit.vue": __vite_glob_0_1, "./Pages/Invoices/Index.vue": __vite_glob_0_2, "./Pages/Invoices/Show.vue": __vite_glob_0_3, "./Pages/Welcome.vue": __vite_glob_0_4 });
      return pages[`./Pages/${name}.vue`];
    },
    setup({ App, props, plugin }) {
      return createSSRApp({
        render: () => h(App, props)
      }).use(plugin).use(ZiggyVue, {
        ...page.props.ziggy,
        location: new URL(page.props.ziggy.location)
      });
    }
  })
);
