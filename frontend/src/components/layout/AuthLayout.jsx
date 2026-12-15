import Logo from "../common/Logo";

export default function AuthLayout({ title, children }) {
  return (
    <main className="mx-auto grid min-h-screen max-w-6xl items-center gap-8 p-5 md:grid-cols-2">
      <section className="flex flex-col justify-between rounded-3xl bg-slate-950 p-8 text-white md:min-h-[560px]">
        <Logo />
        <div className="my-10">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300">Customer support</p>
          <h1 className="mt-4 text-4xl leading-tight md:text-5xl">
            Every request has a place.
          </h1>
          <p className="mt-4 max-w-sm text-slate-300">
            Ask for help, follow replies and see when your issue is resolved.
          </p>
        </div>
        <div className="hidden rounded-2xl border border-white/10 bg-white/5 p-5 md:block">
          <span className="text-xs uppercase tracking-widest text-teal-300">Example conversation</span>
          <p className="mt-3">Can I change my booking time?</p>
          <p className="mt-4 ml-6 rounded-xl bg-teal-200 p-3 text-sm text-slate-900">
            Of course. What time works for you?
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-sm space-y-6">
        <h1>{title}</h1>
        {children}
      </section>
    </main>
  );
}
