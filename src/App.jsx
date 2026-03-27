import "./App.css";
import { useState } from "react";
import { supabase } from "./supabase";

function App() {
  const [name, setName] = useState("");
  const [birthday, setBirthday] = useState("");
  const [relationship, setRelationship] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { error } = await supabase.from("birthdays").insert([
      {
        name,
        birthday,
        relationship,
      },
    ]);

    if (error) {
      console.log(error);
      setMessage("❌ Could not save birthday");
      return;
    }

    setMessage("✅ Birthday saved!");
    setName("");
    setBirthday("");
    setRelationship("");
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Esha&apos;s Calendar</h1>

        <form onSubmit={handleSubmit}>
          <label>NAME</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>BIRTHDAY</label>
          <input
            type="date"
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            required
          />

          <label>RELATIONSHIP</label>
          <input
            type="text"
            placeholder="Cousin, Aunt..."
            value={relationship}
            onChange={(e) => setRelationship(e.target.value)}
          />

          <button type="submit">Add birthday</button>

          {message && <p className="message">{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default App;
