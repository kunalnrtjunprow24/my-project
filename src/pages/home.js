export function HomePage() {
  return `
    <section class="mx-auto max-w-4xl px-6 py-16">
      <div class="overflow-hidden rounded-3xl border border-amber-200/90 bg-white shadow-sm">
        <div class="bg-linear-to-r from-amber-100/80 via-orange-50/70 to-amber-100/80 px-8 py-16 text-center sm:px-12">
          <h1 class="text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
            Crumbly
          </h1>
          <div class="mt-8 flex justify-center">
            <a
              href="/products"
              data-link
              class="inline-flex items-center justify-center rounded-2xl bg-amber-600 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700 active:scale-[0.99]"
            >
              ไปหน้าสินค้า
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}