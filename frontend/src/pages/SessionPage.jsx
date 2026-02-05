import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import axiosInstance from "../lib/axios";
import {
  useEndSession,
  useJoinSession,
  useSessionById,
} from "../hooks/useSessions";

import { PROBLEMS } from "../data/problems";
import { executeCode } from "../lib/piston";
import { getDifficultyBadgeClass } from "../lib/utils";

import Navbar from "../components/Navbar";
import CodeEditorPanel from "../components/CodeEditorPanel";
import OutputPanel from "../components/OutputPanel";
import VideoCallUI from "../components/VideoCallUI";

import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import {
  Loader2Icon,
  LogOutIcon,
  PhoneOffIcon,
} from "lucide-react";

import useStreamClient from "../hooks/useStreamClient";
import { StreamCall, StreamVideo } from "@stream-io/video-react-sdk";

function SessionPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  /* ======================
     AUTH USER
  ====================== */
  const [user, setUser] = useState(null);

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
     LOCAL STATE
  ====================== */
  const [output, setOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState("");

  /* ======================
     SESSION DATA
  ====================== */
  const {
    data: sessionData,
    isLoading: loadingSession,
    refetch,
  } = useSessionById(id);

  const joinSessionMutation = useJoinSession();
  const endSessionMutation = useEndSession();

  const session = sessionData?.session;

  const isHost = session?.host?._id === user?._id;
  const isParticipant = session?.participant?._id === user?._id;

  /* ======================
     STREAM CLIENT
  ====================== */
  const {
    call,
    channel,
    chatClient,
    isInitializingCall,
    streamClient,
  } = useStreamClient(
    session,
    loadingSession,
    isHost,
    isParticipant
  );

  /* ======================
     PROBLEM DATA
  ====================== */
  const problemData = session?.problem
    ? Object.values(PROBLEMS).find(
        (p) => p.title === session.problem
      )
    : null;

  /* ======================
     AUTO JOIN SESSION
  ====================== */
  useEffect(() => {
    if (!session || !user || loadingSession) return;
    if (isHost || isParticipant) return;

    joinSessionMutation.mutate(id, { onSuccess: refetch });
  }, [session, user, loadingSession, isHost, isParticipant, id, refetch]);

  /* ======================
     REDIRECT IF ENDED
  ====================== */
  useEffect(() => {
    if (!session || loadingSession) return;
    if (session.status === "completed") {
      navigate("/dashboard");
    }
  }, [session, loadingSession, navigate]);

  /* ======================
     CODE INIT
  ====================== */
  useEffect(() => {
    if (problemData?.starterCode?.[selectedLanguage]) {
      setCode(problemData.starterCode[selectedLanguage]);
    }
  }, [problemData, selectedLanguage]);

  /* ======================
     HANDLERS
  ====================== */
  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setSelectedLanguage(lang);
    setCode(problemData?.starterCode?.[lang] || "");
    setOutput(null);
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput(null);

    const result = await executeCode(selectedLanguage, code);
    setOutput(result);

    setIsRunning(false);
  };

  const handleEndSession = () => {
    if (
      window.confirm(
        "Are you sure you want to end this session? All participants will be notified."
      )
    ) {
      endSessionMutation.mutate(id, {
        onSuccess: () => navigate("/dashboard"),
      });
    }
  };

  /* ======================
     RENDER
  ====================== */
  return (
    <div className="h-screen bg-base-100 flex flex-col">
      <Navbar />

      <div className="flex-1">
        <PanelGroup direction="horizontal">
          {/* LEFT PANEL */}
          <Panel defaultSize={50} minSize={30}>
            <PanelGroup direction="vertical">
              {/* PROBLEM */}
              <Panel defaultSize={50} minSize={20}>
                <div className="p-6 bg-base-100 border-b">
                  <div className="flex justify-between">
                    <div>
                      <h1 className="text-3xl font-bold">
                        {session?.problem || "Loading..."}
                      </h1>
                      <p className="opacity-60 mt-2">
                        Host: {session?.host?.name} •{" "}
                        {session?.participant ? 2 : 1}/2
                      </p>
                    </div>

                    <div className="flex gap-3 items-center">
                      <span
                        className={`badge badge-lg ${getDifficultyBadgeClass(
                          session?.difficulty
                        )}`}
                      >
                        {session?.difficulty}
                      </span>

                      {isHost && session?.status === "active" && (
                        <button
                          onClick={handleEndSession}
                          className="btn btn-error btn-sm gap-2"
                        >
                          <LogOutIcon className="w-4 h-4" />
                          End
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </Panel>

              <PanelResizeHandle className="h-2 bg-base-300" />

              {/* CODE */}
              <Panel defaultSize={50}>
                <PanelGroup direction="vertical">
                  <Panel defaultSize={70}>
                    <CodeEditorPanel
                      selectedLanguage={selectedLanguage}
                      code={code}
                      isRunning={isRunning}
                      onLanguageChange={handleLanguageChange}
                      onCodeChange={setCode}
                      onRunCode={handleRunCode}
                    />
                  </Panel>

                  <PanelResizeHandle className="h-2 bg-base-300" />

                  <Panel defaultSize={30}>
                    <OutputPanel output={output} />
                  </Panel>
                </PanelGroup>
              </Panel>
            </PanelGroup>
          </Panel>

          <PanelResizeHandle className="w-2 bg-base-300" />

          {/* RIGHT PANEL */}
          <Panel defaultSize={50}>
            <div className="h-full p-4">
              {isInitializingCall ? (
                <Loader2Icon className="w-12 h-12 animate-spin mx-auto" />
              ) : !streamClient || !call ? (
                <PhoneOffIcon className="w-12 h-12 text-error mx-auto" />
              ) : (
                <StreamVideo client={streamClient}>
                  <StreamCall call={call}>
                    <VideoCallUI
                      chatClient={chatClient}
                      channel={channel}
                    />
                  </StreamCall>
                </StreamVideo>
              )}
            </div>
          </Panel>
        </PanelGroup>
      </div>
    </div>
  );
}

export default SessionPage;
