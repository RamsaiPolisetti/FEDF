import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import ResourceGrid from "./components/ResourceGrid";
import AdminPanel from "./components/AdminPanel";
import UserPanel from "./components/UserPanel";
import Feedback from "./components/Feedback";
import Modal from "./components/Modal";
import Footer from "./components/Footer";
import { resourcesData } from "./data/resources";

export default function App() {
  const [resources, setResources] = useState(resourcesData);
  const [requests, setRequests] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showUser, setShowUser] = useState(false);

  const handleSearch = (query) => {
    if (!query) return setResources(resourcesData);
    const filtered = resourcesData.filter(
      (r) =>
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.description.toLowerCase().includes(query.toLowerCase()) ||
        r.type.toLowerCase().includes(query.toLowerCase())
    );
    setResources(filtered);
  };

  const addResource = (resource) => {
    setResources([...resources, { id: Date.now(), ...resource }]);
  };

  const sendRequest = (req) => {
    setRequests([...requests, { id: Date.now(), ...req }]);
    alert("Request sent to Admin for review!");
  };

  const approveRequest = (id) => {
    const req = requests.find((r) => r.id === id);
    if (req) {
      setResources([...resources, { ...req }]);
      setRequests(requests.filter((r) => r.id !== id));
      alert("Request approved and added to resources!");
    }
  };

  const denyRequest = (id) => {
    setRequests(requests.filter((r) => r.id !== id));
    alert("Request denied and removed.");
  };

  return (
    <>
      <Header
        toggleAdmin={() => setShowAdmin(!showAdmin)}
        toggleUser={() => setShowUser(!showUser)}
      />
      <Hero onSearch={handleSearch} />
      <Categories />
      <ResourceGrid resources={resources} onSelect={setSelected} />
      {showUser && <UserPanel sendRequest={sendRequest} />}
      {showAdmin && (
        <AdminPanel
          addResource={addResource}
          requests={requests}
          approve={approveRequest}
          deny={denyRequest}
        />
      )}
      <Feedback />
      {selected && <Modal resource={selected} onClose={() => setSelected(null)} />}
      <Footer />
    </>
  );
}
