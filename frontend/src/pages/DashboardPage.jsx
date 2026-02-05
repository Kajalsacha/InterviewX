import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import axiosInstance from "../lib/axios";
import {
  useActiveSessions,
  useCreateSession,
  useMyRecentSessions,
} from "../hooks/useSessions";

import Navbar from "../components/Navbar";
import WelcomeSection from "../components/WelcomeSection";
import StatsCards from "../components/StatsCards";
import ActiveSessions from "../components/ActiveSessions";
import RecentSessions from "../components/RecentSessions";
import CreateSessionModal from "../components/CreateSessionModal";

function DashboardPage() {
  const navigate = useNavigate();

  /* ======================
     AUTH USER
  ====================== */
  const [user, setUser] = useState(null);

  /* ======================
     UI STATE
  ====================== */
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [roomConfig, setRoomConfig] = useState({
    problem: "",
    difficulty: "",
  });

  /* ======================
     FETCH CURRENT USER
  ====================== */
  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await axiosInstance.get("/auth/me");
        setUser(res.data.user);
      } catch {
        navigate("/login");
      }
    };

    fetchMe();
  }, [navigate]);

  /* ======================
     SESSION QUERIES
  ====================== */
  const createSessionMutation = useCreateSession();

  const { data: activeSessionsData, isLoading: loadingActiveSessions } =
    useActiveSessions();

  const { data: recentSessionsData, isLoading: loadingRecentSessions } =
    useMyRecentSessions();

  const activeSessions = activeSessionsData?.sessions || [];
  const recentSessions = recentSessionsData?.sessions || [];

  /* ======================
     HANDLERS
  ====================== */
  const handleCreateRoom = () => {
    if (!roomConfig.problem || !roomConfig.difficulty) return;

    createSessionMutation.mutate(
      {
        problem: roomConfig.problem,
        difficulty: roomConfig.difficulty.toLowerCase(),
      },
      {
        onSuccess: (data) => {
          setShowCreateModal(false);
          navigate(`/session/${data.session._id}`);
        },
      }
    );
  };

  /* ======================
     HELPERS
  ====================== */
  const isUserInSession = (session) => {
    if (!user?._id) return false;

    return (
      session.host?._id === user._id ||
      session.participant?._id === user._id
    );
  };

  /* ======================
     RENDER
  ====================== */
  return (
    <>
      <div className="min-h-screen bg-base-300">
        <Navbar />

        <WelcomeSection onCreateSession={() => setShowCreateModal(true)} />

        {/* MAIN CONTENT */}
        <div className="container mx-auto px-6 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <StatsCards
              activeSessionsCount={activeSessions.length}
              recentSessionsCount={recentSessions.length}
            />

            <ActiveSessions
              sessions={activeSessions}
              isLoading={loadingActiveSessions}
              isUserInSession={isUserInSession}
            />
          </div>

          <RecentSessions
            sessions={recentSessions}
            isLoading={loadingRecentSessions}
          />
        </div>
      </div>

      {/* CREATE SESSION MODAL */}
      <CreateSessionModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        roomConfig={roomConfig}
        setRoomConfig={setRoomConfig}
        onCreateRoom={handleCreateRoom}
        isCreating={createSessionMutation.isPending}
      />
    </>
  );
}

export default DashboardPage;
