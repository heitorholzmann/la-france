import { useState } from "react";
import { Play } from "lucide-react";

export const MusicPlayer = ({ playlist }) => {
  const [index, setIndex] = useState(0);
  const track = playlist[index];

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-6 md:gap-8" data-testid="music-player">
      {/* Embedded YT iframe */}
      <div className="glass rounded-sm overflow-hidden">
        <div className="relative aspect-video w-full">
          <iframe
            key={track.youtubeId}
            src={`https://www.youtube-nocookie.com/embed/${track.youtubeId}?rel=0&modestbranding=1`}
            title={`${track.title} — ${track.artist}`}
            className="absolute inset-0 h-full w-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            data-testid="music-iframe"
          />
        </div>
        <div className="p-5 flex items-center justify-between">
          <div>
            <div
              className="font-body uppercase tracking-[0.3em] text-[10px] mb-1"
              style={{ color: "var(--gold-soft)" }}
            >
              Agora tocando
            </div>
            <div
              className="font-display italic text-xl leading-tight"
              style={{ color: "var(--cream)" }}
            >
              {track.title}
            </div>
            <div
              className="font-body text-sm"
              style={{ color: "var(--cream-soft)" }}
            >
              {track.artist}
            </div>
          </div>
          <div
            className="font-display text-3xl opacity-70"
            style={{ color: "var(--gold)" }}
          >
            ♪
          </div>
        </div>
      </div>

      {/* Playlist */}
      <div className="glass rounded-sm p-5 flex flex-col">
        <div
          className="font-body uppercase tracking-[0.3em] text-[10px] mb-4 pb-3"
          style={{
            color: "var(--gold-soft)",
            borderBottom: "1px solid rgba(212,175,55,0.2)",
          }}
        >
          Playlist française
        </div>
        <div className="flex flex-col gap-2 flex-1">
          {playlist.map((t, i) => {
            const active = i === index;
            return (
              <button
                key={t.youtubeId + i}
                type="button"
                onClick={() => setIndex(i)}
                data-testid={`playlist-track-${i}`}
                className="group flex items-center gap-4 p-3 rounded-sm transition text-left"
                style={{
                  background: active
                    ? "rgba(212,175,55,0.10)"
                    : "rgba(15,34,52,0.35)",
                  border: `1px solid ${active ? "rgba(212,175,55,0.45)" : "rgba(212,175,55,0.12)"}`,
                }}
              >
                <div
                  className="h-9 w-9 rounded-full flex items-center justify-center shrink-0 transition"
                  style={{
                    background: active
                      ? "var(--gold)"
                      : "rgba(15,34,52,0.6)",
                    color: active ? "var(--navy-deep)" : "var(--gold)",
                    border: active
                      ? "1px solid var(--gold)"
                      : "1px solid rgba(212,175,55,0.35)",
                  }}
                >
                  <Play size={13} strokeWidth={1.5} fill="currentColor" />
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className="font-display italic text-base truncate"
                    style={{ color: "var(--cream)" }}
                  >
                    {t.title}
                  </div>
                  <div
                    className="font-body text-xs truncate"
                    style={{ color: "var(--cream-soft)" }}
                  >
                    {t.artist}
                  </div>
                </div>
                <div
                  className="font-display text-sm opacity-50"
                  style={{ color: "var(--gold)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
