import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * BackgroundMusic
 * Plays a YouTube video in loop at low volume using the YT IFrame API.
 *
 * IMPORTANT: The iframe MUST be rendered visibly in the viewport (not
 * display:none / far offscreen / 0×0) or Chrome will block cross-origin
 * audio autoplay even when triggered by a user gesture.
 * We render it tiny (1×1) with opacity ~0 in a visible corner.
 */
export const BackgroundMusic = ({ youtubeId }) => {
  const playerHostRef = useRef(null);
  const playerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [apiReady, setApiReady] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);

  // Load YT IFrame API once
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      setApiReady(true);
      return;
    }
    if (!document.getElementById("yt-iframe-api")) {
      const tag = document.createElement("script");
      tag.id = "yt-iframe-api";
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
    }
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prev) prev();
      setApiReady(true);
    };
  }, []);

  // Instantiate player
  useEffect(() => {
    if (!apiReady || !playerHostRef.current || playerRef.current) return;
    try {
      playerRef.current = new window.YT.Player(playerHostRef.current, {
        videoId: youtubeId,
        host: "https://www.youtube-nocookie.com",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          loop: 1,
          playlist: youtubeId,
          iv_load_policy: 3,
        },
        events: {
          onReady: (e) => {
            try {
              e.target.setVolume(30);
            } catch (_) {}
            setPlayerReady(true);
          },
          onStateChange: (e) => {
            const YT = window.YT;
            if (!YT) return;
            if (e.data === YT.PlayerState.PLAYING) setIsPlaying(true);
            if (
              e.data === YT.PlayerState.PAUSED ||
              e.data === YT.PlayerState.ENDED
            ) {
              setIsPlaying(false);
            }
          },
          onError: (e) => {
            // eslint-disable-next-line no-console
            console.warn("[BackgroundMusic] YouTube player error:", e.data);
            setIsPlaying(false);
          },
        },
      });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("[BackgroundMusic] Failed to init YT.Player:", err);
    }
  }, [apiReady, youtubeId]);

  const toggle = () => {
    const p = playerRef.current;
    if (!p || typeof p.playVideo !== "function") {
      // eslint-disable-next-line no-console
      console.warn("[BackgroundMusic] Player not ready yet");
      return;
    }
    if (isPlaying) {
      p.pauseVideo();
    } else {
      try {
        p.setVolume(30);
        p.unMute && p.unMute();
      } catch (_) {}
      p.playVideo();
      // optimistic state — onStateChange will confirm
      setIsPlaying(true);
    }
  };

  return (
    <>
      {/*
        Player host — kept visible in the viewport (not display:none and not
        0×0) so that the browser's autoplay / audio policies allow playback
        when triggered by a user gesture. Cross-origin iframes that are
        too small, off-screen, or display:none have their audio blocked
        and YouTube fires onError=150 for minuscule embeds.
      */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          right: 0,
          bottom: 0,
          width: "200px",
          height: "150px",
          overflow: "hidden",
          opacity: 0.001,
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <div ref={playerHostRef} style={{ width: 200, height: 150 }} />
      </div>

      {/* Toggle button */}
      <button
        type="button"
        onClick={toggle}
        disabled={!playerReady}
        aria-label={isPlaying ? "Pausar música" : "Tocar música"}
        data-testid="music-toggle-btn"
        title={isPlaying ? "Pausar Le Festin" : "Tocar Le Festin"}
        className="fixed bottom-24 right-6 z-40 h-12 w-12 rounded-full flex items-center justify-center transition hover:scale-105 disabled:opacity-60"
        style={{
          background: "rgba(15,34,52,0.7)",
          border: "1px solid var(--gold)",
          backdropFilter: "blur(14px)",
          color: "var(--gold)",
          boxShadow: "0 10px 30px -10px rgba(212,175,55,0.5)",
        }}
      >
        <span
          className={`absolute inset-0 rounded-full ${isPlaying ? "aura-ping" : ""}`}
          aria-hidden="true"
        />
        {isPlaying ? (
          <Volume2 size={18} strokeWidth={1.4} />
        ) : (
          <VolumeX size={18} strokeWidth={1.4} />
        )}
      </button>
    </>
  );
};

export default BackgroundMusic;
