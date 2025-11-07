import Sidebar from "@/components/Sidebar";
import ChatPanel from "@/components/ChatPanel";

export default function Home() {
  return (
    <main className="mx-auto flex h-screen max-w-6xl flex-col gap-6 px-4 py-8 lg:px-8 overflow-hidden">
      <header className="flex flex-col gap-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Andes Agro Global
        </p>
        <h1 className="text-3xl font-bold text-slate-900">CRM & AI Assistant</h1>
        <p className="text-sm text-slate-600">
          Review key commercial data and ask the AI assistant for rapid answers grounded in
          Andes Agro records.
        </p>
      </header>

      <section className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-12 min-h-0">
        <div className="lg:col-span-8 min-h-0">
          <Sidebar />
        </div>
        <div className="lg:col-span-4 min-h-0 flex w-full">
          <ChatPanel />
        </div>
      </section>
    </main>
  );
}
