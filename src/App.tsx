import { useState } from "react";
import "./App.css";
import QueueForm from "./components/Queueform";

type Customer = {
  id: number;
  name: string;
  service: string;
  status: string;
};

function App() {
  const [queue, setQueue] = useState<Customer[]>([]);

  const addToQueue = (data: { name: string; service: string }) => {
    const newCustomer: Customer = {
      id: Date.now(),
      name: data.name,
      service: data.service,
      status: "waiting",
    };
    setQueue((prev) => [...prev, newCustomer]);
  };

  const updateStatus = (id: number, newStatus: string) => {
    setQueue((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
  };

  const removeFromQueue = (id: number) => {
    setQueue((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div>
      <header>
        <h1>Queue Management Application</h1>
        <p>Manage your customers efficiently</p>
      </header>
      <main>
        <QueueForm onAdd={addToQueue} />
        <h1>Display form</h1>
      </main>
    </div>
  );
}

export default App;