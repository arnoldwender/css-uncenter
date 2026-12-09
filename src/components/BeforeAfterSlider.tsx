import { useState } from "react";
import { type ChaosMode, type CSSSnippet } from "../constants";

/* ── Before/After drag comparison slider ── */
interface BeforeAfterSliderProps {
  chaosCount: number;
  appliedSnippets: CSSSnippet[];
  mode: ChaosMode;
}

export function BeforeAfterSlider({ chaosCount, appliedSnippets, mode }: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);

  if (chaosCount === 0) return null;

  /* Get corporate mode font override */
  const corporateFont = mode === "corporate" ? "'Comic Sans MS', cursive" : undefined;

  /* Compute chaos rotation for "after" side elements */
  const chaosRotation = appliedSnippets.length * 3;
  const chaosOffset = appliedSnippets.length * 12;

  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "0.75rem",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <div
          style={{
            fontSize: "0.62rem",
            letterSpacing: "4px",
            color: "#66e6e6",
          }}
        >
          BEFORE / AFTER — DRAG OR USE ARROW KEYS TO COMPARE
        </div>
        <output
          aria-live="polite"
          style={{ fontSize: "0.55rem", color: "#54d9d9", letterSpacing: "1px" }}
        >
          {sliderPos}% before / {100 - sliderPos}% after
        </output>
      </div>

      <div
        className="comparison-preview"
        style={{
          position: "relative",
          height: "200px",
          border: "1px solid #00ffff22",
          overflow: "hidden",
          cursor: "col-resize",
          userSelect: "none",
        }}
      >
        {/* "Before" side — clean centered layout */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "#0a0a0a",
            padding: "1.2rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.6rem",
          }}
        >
          <div style={{ fontSize: "0.8rem", color: "#00ffff", letterSpacing: "2px", textAlign: "center" }}>
            Perfectly Centered
          </div>
          <div style={{ fontSize: "0.6rem", color: "#66e6e6", textAlign: "center", maxWidth: "250px", lineHeight: "1.5" }}>
            A beautiful, harmonious layout where everything is in its right place.
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {["Home", "About", "Contact"].map((t) => (
              <span key={t} style={{ fontSize: "0.55rem", color: "#66e6e6", padding: "0.3rem 0.5rem", border: "1px solid #00ffff33" }}>
                {t}
              </span>
            ))}
          </div>
          <button
            type="button"
            style={{
              background: "transparent",
              border: "1px solid #00ffff55",
              color: "#b3ffff",
              fontFamily: "monospace",
              fontSize: "0.6rem",
              padding: "0.3rem 0.8rem",
              cursor: "default",
            }}
          >
            BUY NOW
          </button>
          {/* Label */}
          <div style={{ position: "absolute", top: "8px", left: "8px", fontSize: "0.5rem", color: "#66e6e6", letterSpacing: "2px" }}>
            BEFORE
          </div>
        </div>

        {/* "After" side — chaotic un-centered layout */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: mode === "corporate" ? "#f0f0f0" : "#0a0a0a",
            padding: "1.2rem",
            clipPath: `inset(0 0 0 ${sliderPos}%)`,
          }}
        >
          <div
            style={{
              fontSize: "0.8rem",
              color: mode === "corporate" ? "#333" : "#00ffff",
              letterSpacing: chaosCount >= 3 ? "8px" : "2px",
              textAlign: "right",
              marginLeft: `${chaosOffset}px`,
              transform: `rotate(${chaosRotation}deg)`,
              transition: "all 0.3s",
              fontFamily: corporateFont || "monospace",
            }}
          >
            {mode === "corporate" ? "ENTERPRISE SYNERGY" : "Un-Centered Chaos"}
          </div>
          <div
            style={{
              fontSize: "0.6rem",
              color: mode === "corporate" ? "#595959" : "#66e6e6",
              marginLeft: `-${chaosOffset * 0.5}px`,
              marginTop: `${chaosCount * 5}px`,
              transform: `rotate(-${chaosRotation * 0.5}deg) skewX(${chaosCount * 2}deg)`,
              transition: "all 0.3s",
              lineHeight: "1.5",
              fontFamily: corporateFont,
            }}
          >
            Layout has been liberated from the tyranny of centering.
          </div>
          <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.8rem", transform: `translateX(${chaosOffset}px) rotate(${chaosCount}deg)` }}>
            {["Home", "???", "Help"].map((t) => (
              <span
                key={t}
                style={{
                  fontSize: "0.55rem",
                  color: mode === "corporate" ? "#595959" : "#ff6b6b",
                  padding: "0.3rem 0.5rem",
                  border: `1px solid ${mode === "corporate" ? "#767676" : "#ff6b6b"}`,
                  fontFamily: corporateFont,
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <button
            type="button"
            style={{
              background: "transparent",
              border: `1px solid ${chaosCount >= 5 ? "#ff6b6b" : mode === "corporate" ? "#595959" : "#00ffff55"}`,
              color: chaosCount >= 5 ? (mode === "corporate" ? "#b31412" : "#ff6b6b") : (mode === "corporate" ? "#333333" : "#b3ffff"),
              fontFamily: corporateFont || "monospace",
              fontSize: chaosCount >= 5 ? "0.4rem" : "0.6rem",
              padding: "0.3rem 0.8rem",
              cursor: "default",
              marginTop: "0.8rem",
              transform: `skewX(${chaosCount * 4}deg) translateX(${chaosOffset * 0.8}px)`,
              transition: "all 0.3s",
            }}
          >
            {chaosCount >= 5 ? "HELP ME" : "BUY NOW (maybe)"}
          </button>
          {/* Label */}
          <div style={{ position: "absolute", top: "8px", right: "8px", fontSize: "0.5rem", color: mode === "corporate" ? "#595959" : "#ff6b6b", letterSpacing: "2px" }}>
            AFTER
          </div>
        </div>

        {/* Slider handle */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${sliderPos}%`,
            width: "2px",
            background: "#00ffff",
            boxShadow: "0 0 10px #00ffff, 0 0 20px #00ffff44",
            zIndex: 10,
            transform: "translateX(-50%)",
          }}
        >
          {/* Drag handle circle */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "var(--size-control-min)",
              height: "var(--size-control-min)",
              borderRadius: "50%",
              background: "#000",
              border: "2px solid #00ffff",
              boxShadow: "0 0 10px #00ffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.6rem",
              color: "#00ffff",
            }}
          >
            {"<>"}
          </div>
        </div>
        {/* Native range handles keyboard, touch and pointer cancellation consistently. */}
        <input
          className="comparison-control"
          type="range"
          min={0}
          max={100}
          value={sliderPos}
          aria-label="Before and after comparison"
          aria-valuetext={`${sliderPos}% before, ${100 - sliderPos}% after`}
          onChange={(event) => setSliderPos(Number(event.target.value))}
        />
      </div>
    </div>
  );
}
