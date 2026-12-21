import { useState } from "react";

type Props = {
  onAdd: (data: { name: string; service: string }) => void;
};

export default function QueueForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [service, setService] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !service.trim()) return;
    onAdd({ name, service });
    setName("");
    setService("");
  };

  return (
    <form
      className="mx-auto my-6 flex w-full max-w-3xl flex-wrap gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5"
      onSubmit={handleSubmit}
    >
      <input
        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/15 sm:flex-1"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        aria-label="Name"
      />
      <input
        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/15 sm:flex-1"
        value={service}
        onChange={(e) => setService(e.target.value)}
        placeholder="Service"
        aria-label="Service"
      />
      <button
        className="w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:translate-y-px sm:w-auto"
        type="submit"
      >
        Add
      </button>
    </form>
  );
}