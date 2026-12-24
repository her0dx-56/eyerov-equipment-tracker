
import React, {
  useState,
  useEffect,
  useCallback,
} from "react";

import Sidebar from "./components/sidebar";
import Header from "./components/Header";
import AddEquipment from "./components/AddEquipment";
import EquipmentTable from "./components/EquipmentTable";
import EditEquipmentModal from "./components/EditEquipmentModal";
import LoginModal from "./components/LoginModal";

import {
  getEquipment,
  createEquipment,
  updateEquipment,
  deleteEquipment,
} from "./api/equipmentApi";

import useEquipmentSocket from "./hooks/useEquipmentSocket";


export default function App() {
  // ----------------------------------
  // Application State
  // ----------------------------------

  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activePage, setActivePage] = useState("Equipment");

  const [editingEquipment, setEditingEquipment] = useState(null);
  const [showLogin, setShowLogin] = useState(false);

  const [isConnected, setIsConnected] = useState(false);


  // ----------------------------------
  // Fetch Equipment
  // ----------------------------------

  const fetchEquipment = useCallback(async () => {
    try {
      setError("");

      const data = await getEquipment();

      setEquipment(data);
    } catch (err) {
      setError(err.message || "Failed to load equipment.");
    } finally {
      setLoading(false);
    }
  }, []);


  // ----------------------------------
  // Initial Data Loading
  // ----------------------------------

  useEffect(() => {
    fetchEquipment();
  }, [fetchEquipment]);


  // ----------------------------------
  // WebSocket: Live Equipment Updates
  // ----------------------------------

  useEquipmentSocket(fetchEquipment);


  // ----------------------------------
  // Track WebSocket Connection
  // ----------------------------------

  useEffect(() => {
    const WS_URL =
      import.meta.env.VITE_WS_URL ||
      "ws://127.0.0.1:8000/ws/equipment";

    const socket = new WebSocket(WS_URL);

    socket.onopen = () => {
      setIsConnected(true);
    };

    socket.onclose = () => {
      setIsConnected(false);
    };

    socket.onerror = () => {
      setIsConnected(false);
    };

    return () => {
      socket.close();
    };
  }, []);


  // ----------------------------------
  // Create Equipment
  // ----------------------------------

  const handleAddEquipment = async (newEquipment) => {
    try {
      await createEquipment(newEquipment);

      await fetchEquipment();
    } catch (err) {
      setError(err.message || "Failed to add equipment.");
    }
  };


  // ----------------------------------
  // Update Equipment
  // ----------------------------------

  const handleUpdateEquipment = async (id, updates) => {
    try {
      await updateEquipment(id, updates);

      setEditingEquipment(null);

      await fetchEquipment();
    } catch (err) {
      setError(err.message || "Failed to update equipment.");
    }
  };


  // ----------------------------------
  // Change Equipment Status
  // ----------------------------------

  const handleStatusChange = async (id, status) => {
    try {
      await updateEquipment(id, { status });

      await fetchEquipment();
    } catch (err) {
      setError(err.message || "Failed to update status.");
    }
  };


  // ----------------------------------
  // Delete Equipment
  // ----------------------------------

  const handleDeleteEquipment = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this equipment?"
    );

    if (!confirmed) return;

    try {
      await deleteEquipment(id);

      await fetchEquipment();
    } catch (err) {
      setError(err.message || "Failed to delete equipment.");
    }
  };


  // ----------------------------------
  // Render Application
  // ----------------------------------

  return (
    <div className="app-shell">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={(page) => {
          if (page === "Login") {
            setShowLogin(true);
          } else {
            setActivePage(page);
          }
        }}
      />


      {/* Main Content */}
      <main className="main-content">

        <Header
          title={activePage}
          isConnected={isConnected}
          onLoginClick={() => setShowLogin(true)}
        />


        {/* Equipment Page */}
        {activePage === "Equipment" && (
          <>

            <AddEquipment
              onAdd={handleAddEquipment}
            />


            {error && (
              <div className="error-message">
                {error}
              </div>
            )}


            {loading ? (
              <div className="empty-state">
                Loading equipment...
              </div>
            ) : (
              <EquipmentTable
                equipment={equipment}
                onStatusChange={handleStatusChange}
                onEdit={setEditingEquipment}
                onDelete={handleDeleteEquipment}
              />
            )}

          </>
        )}


        {/* Live Updates Page */}
        {activePage === "Live Updates" && (
          <section className="panel activity-panel">

            <div className="panel-heading">
              <h2>Live Updates</h2>
            </div>

            <div className="live-state">
              <span className="connection-dot" />

              {isConnected
                ? "Connected to live equipment updates."
                : "Waiting for WebSocket connection..."}
            </div>

            <p>
              Equipment changes made in any open browser tab
              will be reflected automatically.
            </p>

          </section>
        )}

      </main>


      {/* Edit Equipment Modal */}
      {editingEquipment && (
        <EditEquipmentModal
          equipment={editingEquipment}
          onClose={() => setEditingEquipment(null)}
          onSave={handleUpdateEquipment}
        />
      )}


      {/* Login Modal */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
        />
      )}

    </div>
  );
}
