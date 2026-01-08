import { useState, useEffect } from "react";
import API from "../../services/api";

export default function AdminCategories() {
  const [name, setName] = useState("");
  const [list, setList] = useState([]);

  useEffect(() => load(), []);

  const load = async () => {
    const { data } = await API.get("/categories");
    setList(data);
  };

  const add = async (e) => {
    e.preventDefault();
    await API.post("/categories", { name });
    setName("");
    load();
  };

  return (
    <>
      <form onSubmit={add}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="New category"/>
        <button>Add</button>
      </form>

      {list.map(c => (
        <div key={c._id}>{c.name}</div>
      ))}
    </>
  );
}
