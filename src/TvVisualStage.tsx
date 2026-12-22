import { useEffect, useState } from "react";
import { asset } from "./data";
import type { Visual } from "./data";

type StageProps = {
  visual: Visual;
  playing: boolean;
  transitionMs: number;
};

function VisualMedia({
  visual,
  playing,
  onReady,
}: {
  visual: Visual;
  playing: boolean;
  onReady: () => void;
}) {
  const [failed, setFailed] = useState(false);

  if (playing && visual.kind === "video" && !failed) {
    return (
      <video
        src={asset(visual.source)}
        poster={asset(visual.poster)}
        aria-label={visual.title}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onLoadedData={onReady}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <img
      src={asset(
        playing && visual.kind === "gif" && !failed
          ? visual.source
          : visual.poster,
      )}
      alt={visual.title}
      onLoad={onReady}
      onError={() => {
        if (playing && visual.kind === "gif" && !failed) setFailed(true);
        else onReady();
      }}
    />
  );
}

// Keep the outgoing visual mounted until the incoming media has loaded and
// its crossfade has finished. At most two motion assets are mounted at once.
export default function TvVisualStage({
  visual,
  playing,
  transitionMs,
}: StageProps) {
  const [stage, setStage] = useState({
    layers: [visual],
    visible: visual.source,
  });

  useEffect(() => {
    setStage((previous) => {
      if (previous.visible === visual.source) return previous;
      if (previous.layers.some((layer) => layer.source === visual.source)) {
        return { ...previous, visible: visual.source };
      }
      return {
        visible: previous.visible,
        layers: [
          ...previous.layers.filter(
            (layer) => layer.source === previous.visible,
          ),
          visual,
        ],
      };
    });
  }, [visual]);

  useEffect(() => {
    if (stage.visible !== visual.source || stage.layers.length < 2) return;
    const timer = window.setTimeout(() => {
      setStage((previous) => ({
        ...previous,
        layers: previous.layers.filter(
          (layer) => layer.source === previous.visible,
        ),
      }));
    }, transitionMs);
    return () => window.clearTimeout(timer);
  }, [stage.visible, stage.layers.length, visual.source, transitionMs]);

  function reveal(source: string) {
    if (source !== visual.source) return;
    setStage((previous) =>
      previous.visible === source ? previous : { ...previous, visible: source },
    );
  }

  return (
    <div className="tv-stage">
      {stage.layers.map((layer) => {
        const visible = stage.visible === layer.source;
        return (
          <div
            key={layer.source}
            className={`tv-frame${visible ? " is-visible" : ""}`}
            style={{ transitionDuration: `${transitionMs}ms` }}
            aria-hidden={!visible}
          >
            <VisualMedia
              visual={layer}
              playing={playing}
              onReady={() => reveal(layer.source)}
            />
          </div>
        );
      })}
    </div>
  );
}
