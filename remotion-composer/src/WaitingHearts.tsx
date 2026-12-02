import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const ASSET_DIR = "ep14_waiting_hearts";
const asset = (name: string) => staticFile(`${ASSET_DIR}/${name}`);

interface DogSegment {
  id: string;
  name: string;
  subtitle: string;
  startSec: number;
  endSec: number;
  photos: string[];
  partnerName?: string;
  partnerSubtitle?: string;
  partnerPhotos?: string[];
  bondedPair?: boolean;
  badges: string[];
  notes: string[];
}

const SEGMENTS: DogSegment[] = [
  {
    id: "lady_bird",
    name: "Lady Bird",
    subtitle: "6 Years • 10.3 lbs • Black & Tan",
    startSec: 23.0,
    endSec: 59.9,
    photos: [
      "lady_bird.jpg",
      "lady_bird_extra_1.jpg",
      "lady_bird_extra_2.jpg",
      "lady_bird_extra_3.jpg",
    ],
    badges: ["CTDR New Arrival", "Recovering in Foster Care"],
    notes: [
      "Recovering well after leg & pelvic surgery",
      "Needs spay & heartworm treatment before adoption",
      "Friendly with new people",
    ],
  },
  {
    id: "baxter_juliette",
    name: "Baxter & Juliette",
    subtitle: "Bonded Pair • Both 10.5 Years Old",
    startSec: 59.9,
    endSec: 97.1,
    photos: ["baxter.jpg", "baxter_extra_1.jpg", "baxter_extra_2.jpg"],
    partnerName: "Juliette",
    partnerSubtitle: "16.1 lbs • Black & Tan Wirehair",
    partnerPhotos: ["juliette.jpg"],
    bondedPair: true,
    badges: ["Bonded Pair • Adopt Together", "Great with Kids, Dogs & Cats"],
    notes: [
      "Baxter (12.9 lbs, Piebald) is blind & relies on Juliette as his guide",
      "Needs a consistent home layout to navigate by memory",
      "Both scheduled for dentals prior to adoption",
    ],
  },
  {
    id: "sadie",
    name: "Sadie",
    subtitle: "2.5 Years • 21 lbs • Red Standard",
    startSec: 97.1,
    endSec: 123.7,
    photos: [
      "sadie.jpg",
      "sadie_extra_1.jpg",
      "sadie_extra_2.jpg",
      "sadie_extra_3.jpg",
    ],
    badges: ["House-Trained", "Only-Dog Home Best"],
    notes: [
      "Cautious when meeting new people",
      "Best as the only dog in the home",
      "Up to date on all vaccines",
    ],
  },
  {
    id: "buster",
    name: "Buster",
    subtitle: "9.5 Years • 14.2 lbs • Black Long-Haired",
    startSec: 123.7,
    endSec: 174.8,
    photos: [
      "buster.jpg",
      "buster_extra_1.jpg",
      "buster_extra_2.jpg",
      "buster_extra_3.jpg",
    ],
    badges: ["House-Trained", "Great with Dogs & People"],
    notes: [
      "True shadow dog who loves staying close by your feet",
      "May bark or howl briefly when left alone (separation anxiety)",
      "Finishing up vetting & building confidence",
    ],
  },
  {
    id: "ella_langley",
    name: "Ella Langley",
    subtitle: "1.7 Years • 11 lbs • White & Brown",
    startSec: 174.8,
    endSec: 203.85,
    photos: ["ella_langley.jpg"],
    badges: ["Vaccines Up to Date", "Spay Scheduled"],
    notes: [
      "Cautious with new folks at first",
      "Spay scheduled before moving to her foster home",
      "Ready to find her forever family soon",
    ],
  },
];

const COLLAGE_SLOTS = [
  {
    name: "Lady Bird",
    meta: "6 yrs • 10.3 lbs",
    images: ["lady_bird.jpg"],
    bonded: false,
  },
  {
    name: "Baxter & Juliette",
    meta: "10.5 yrs • Bonded Pair",
    images: ["baxter.jpg", "juliette.jpg"],
    bonded: true,
  },
  {
    name: "Sadie",
    meta: "2.5 yrs • 21 lbs",
    images: ["sadie.jpg"],
    bonded: false,
  },
  {
    name: "Buster",
    meta: "9.5 yrs • 14.2 lbs",
    images: ["buster.jpg"],
    bonded: false,
  },
  {
    name: "Ella Langley",
    meta: "1.7 yrs • 11 lbs",
    images: ["ella_langley.jpg"],
    bonded: false,
  },
];

const PhotoFrame: React.FC<{
  photos: string[];
  durationFrames: number;
  label?: string;
}> = ({ photos, durationFrames, label }) => {
  const frame = useCurrentFrame();
  const perPhoto = Math.max(1, durationFrames / photos.length);
  const idx = Math.min(photos.length - 1, Math.floor(frame / perPhoto));
  const localFrame = frame - idx * perPhoto;
  const fadeFrames = Math.min(18, Math.floor(perPhoto * 0.15));

  const opacity =
    photos.length > 1
      ? interpolate(
          localFrame,
          [0, fadeFrames, perPhoto - fadeFrames, perPhoto],
          [idx === 0 ? 1 : 0.25, 1, 1, idx === photos.length - 1 ? 1 : 0.25],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 1;

  const scale = interpolate(localFrame, [0, perPhoto], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const currentPhoto = photos[idx];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 24,
        overflow: "hidden",
        backgroundColor: "#0F172A",
        border: "3px solid rgba(217, 119, 6, 0.55)",
        boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
      }}
    >
      {/* Blurred backdrop so any aspect ratio fills cleanly */}
      <Img
        src={asset(currentPhoto)}
        style={{
          position: "absolute",
          inset: -24,
          width: "calc(100% + 48px)",
          height: "calc(100% + 48px)",
          objectFit: "cover",
          filter: "blur(26px) brightness(0.42)",
          transform: "scale(1.12)",
        }}
      />
      {/* Main sharp dog portrait */}
      <Img
        src={asset(currentPhoto)}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          objectFit: "contain",
          opacity,
          transform: `scale(${scale})`,
        }}
      />
      {/* Photo counter pill if multiple photos */}
      {photos.length > 1 && (
        <div
          style={{
            position: "absolute",
            top: 18,
            right: 18,
            backgroundColor: "rgba(15, 23, 42, 0.82)",
            color: "#F8FAFC",
            padding: "6px 14px",
            borderRadius: 999,
            fontSize: 18,
            fontWeight: 600,
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          Photo {idx + 1} / {photos.length}
        </div>
      )}
      {label && (
        <div
          style={{
            position: "absolute",
            bottom: 16,
            left: 16,
            backgroundColor: "rgba(15, 23, 42, 0.86)",
            color: "#F8FAFC",
            padding: "8px 18px",
            borderRadius: 12,
            fontSize: 22,
            fontWeight: 700,
            border: "1px solid rgba(217, 119, 6, 0.6)",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

const IntroCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
  const fadeOut = interpolate(frame, [22.2 * fps, 23.0 * fps], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 35%, #243242 0%, #141A21 65%, #0D1117 100%)",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 80px",
        opacity: fadeOut,
        fontFamily: "Outfit, Inter, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
          opacity: pop,
          maxWidth: 1440,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 56,
            marginBottom: 24,
          }}
        >
          <Img
            src={asset("LoneStar_DoxieTalk_Logo.png")}
            style={{ height: 310, objectFit: "contain" }}
          />
          <Img
            src={asset("ctdr.png")}
            style={{ height: 270, objectFit: "contain" }}
          />
        </div>

        <div
          style={{
            backgroundColor: "rgba(194, 89, 39, 0.22)",
            border: "2px solid #C25927",
            color: "#FBBF24",
            padding: "10px 28px",
            borderRadius: 999,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
            marginBottom: 20,
          }}
        >
          Central Texas Dachshund Rescue • December 2026
        </div>

        <h1
          style={{
            fontSize: 100,
            fontWeight: 800,
            color: "#F8FAFC",
            margin: 0,
            lineHeight: 1.05,
            textShadow: "0 10px 30px rgba(0,0,0,0.45)",
          }}
        >
          Waiting Hearts
        </h1>

        <p
          style={{
            fontSize: 32,
            color: "#CBD5E1",
            marginTop: 16,
            marginBottom: 28,
            fontFamily: "Inter, sans-serif",
          }}
        >
          Rescued hearts awaiting their forever home
        </p>

        <div
          style={{
            backgroundColor: "#0284C7",
            color: "#FFFFFF",
            padding: "16px 36px",
            borderRadius: 16,
            fontSize: 28,
            fontWeight: 700,
            boxShadow: "0 12px 30px rgba(2, 132, 199, 0.35)",
          }}
        >
          Home for the Holidays Special: $50 Off Adoption Fees Through Dec 31
        </div>
      </div>
    </AbsoluteFill>
  );
};

const DogSpotlightScene: React.FC<{
  dog: DogSegment;
  durationFrames: number;
}> = ({ dog, durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });
  const exit = interpolate(
    frame,
    [durationFrames - 15, durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(135deg, #121820 0%, #1B2532 55%, #151C24 100%)",
        padding: "56px 72px",
        fontFamily: "Outfit, Inter, sans-serif",
        opacity: Math.min(enter, exit),
      }}
    >
      {/* Top Header Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 32,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              backgroundColor: "#C25927",
              color: "#FFF",
              padding: "8px 20px",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1.2,
              textTransform: "uppercase",
            }}
          >
            Waiting Hearts
          </div>
          <span style={{ color: "#94A3B8", fontSize: 22, fontWeight: 500 }}>
            CTDR Adoption Spotlight • ctdr.org/adopt
          </span>
        </div>

        <Img
          src={asset("ctdr.png")}
          style={{ height: 64, objectFit: "contain" }}
        />
      </div>

      {/* Main Content Split */}
      <div
        style={{
          display: "flex",
          gap: 48,
          flex: 1,
          height: "calc(100% - 110px)",
        }}
      >
        {/* Left: Photo(s) */}
        <div
          style={{
            flex: dog.bondedPair ? 1.25 : 1.15,
            display: "flex",
            gap: 24,
            height: "100%",
          }}
        >
          {dog.bondedPair && dog.partnerPhotos ? (
            <>
              <div style={{ flex: 1, height: "100%" }}>
                <PhotoFrame
                  photos={dog.photos}
                  durationFrames={durationFrames}
                  label="Baxter • 12.9 lbs"
                />
              </div>
              <div style={{ flex: 1, height: "100%" }}>
                <PhotoFrame
                  photos={dog.partnerPhotos}
                  durationFrames={durationFrames}
                  label="Juliette • 16.1 lbs"
                />
              </div>
            </>
          ) : (
            <PhotoFrame photos={dog.photos} durationFrames={durationFrames} />
          )}
        </div>

        {/* Right: Info & Adopter Notes */}
        <div
          style={{
            flex: 0.85,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            backgroundColor: "rgba(15, 23, 42, 0.72)",
            borderRadius: 24,
            padding: "42px 40px",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {dog.bondedPair && (
            <div
              style={{
                alignSelf: "flex-start",
                backgroundColor: "#D97706",
                color: "#FFFFFF",
                padding: "8px 18px",
                borderRadius: 999,
                fontSize: 20,
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: 1,
                marginBottom: 16,
              }}
            >
              Bonded Pair • Adopt Together
            </div>
          )}

          <h2
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: "#F8FAFC",
              margin: 0,
              lineHeight: 1.08,
            }}
          >
            {dog.name}
          </h2>

          <div
            style={{
              fontSize: 26,
              color: "#38BDF8",
              fontWeight: 600,
              marginTop: 12,
              marginBottom: 24,
            }}
          >
            {dog.subtitle}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 28,
            }}
          >
            {dog.badges.map((b) => (
              <span
                key={b}
                style={{
                  backgroundColor: "rgba(2, 132, 199, 0.22)",
                  border: "1px solid rgba(56, 189, 248, 0.45)",
                  color: "#E0F2FE",
                  padding: "7px 16px",
                  borderRadius: 999,
                  fontSize: 19,
                  fontWeight: 600,
                }}
              >
                {b}
              </span>
            ))}
          </div>

          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.12)",
              paddingTop: 24,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#FBBF24",
                textTransform: "uppercase",
                letterSpacing: 1.2,
              }}
            >
              Good to Know for Adopters
            </div>
            {dog.notes.map((n) => (
              <div
                key={n}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  fontSize: 24,
                  color: "#E2E8F0",
                  lineHeight: 1.35,
                  fontFamily: "Inter, sans-serif",
                }}
              >
                <span style={{ color: "#C25927", fontWeight: 800 }}>•</span>
                <span>{n}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const WrapUpCollageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 20%, #1E293B 0%, #0F172A 75%)",
        padding: "46px 64px",
        fontFamily: "Outfit, Inter, sans-serif",
        opacity: enter,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 30,
        }}
      >
        <div>
          <div
            style={{
              color: "#FBBF24",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
            }}
          >
            Waiting Hearts • December 2026
          </div>
          <h2
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: "#F8FAFC",
              margin: "4px 0 0 0",
            }}
          >
            Apply to Adopt at ctdr.org/adopt
          </h2>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              backgroundColor: "#0284C7",
              color: "#FFF",
              padding: "12px 24px",
              borderRadius: 14,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            $50 Off Through Dec 31
          </div>
          <Img
            src={asset("ctdr.png")}
            style={{ height: 74, objectFit: "contain" }}
          />
        </div>
      </div>

      {/* 5-Slot Grid (3 top, 2 bottom centered) using MAIN profile photos */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          height: 820,
          minHeight: 0,
        }}
      >
        {/* Top Row: 3 slots */}
        <div style={{ display: "flex", gap: 24, height: 400, minHeight: 0 }}>
          {COLLAGE_SLOTS.slice(0, 3).map((slot) => (
            <CollageCard key={slot.name} slot={slot} />
          ))}
        </div>
        {/* Bottom Row: 2 slots centered */}
        <div
          style={{
            display: "flex",
            gap: 24,
            height: 400,
            minHeight: 0,
            paddingLeft: "16%",
            paddingRight: "16%",
          }}
        >
          {COLLAGE_SLOTS.slice(3, 5).map((slot) => (
            <CollageCard key={slot.name} slot={slot} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CollageCard: React.FC<{
  slot: (typeof COLLAGE_SLOTS)[number];
}> = ({ slot }) => (
  <div
    style={{
      flex: 1,
      minWidth: 0,
      minHeight: 0,
      height: "100%",
      position: "relative",
      borderRadius: 20,
      overflow: "hidden",
      backgroundColor: "#1E293B",
      border: slot.bonded
        ? "3px solid #D97706"
        : "2px solid rgba(56, 189, 248, 0.45)",
      boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
      display: "flex",
      flexDirection: "column",
    }}
  >
    <div style={{ flex: 1, display: "flex", position: "relative", minHeight: 0, overflow: "hidden" }}>
      {slot.images.map((imgName) => (
        <div
          key={imgName}
          style={{ flex: 1, position: "relative", overflow: "hidden" }}
        >
          <Img
            src={asset(imgName)}
            style={{
              position: "absolute",
              inset: -12,
              width: "calc(100% + 24px)",
              height: "calc(100% + 24px)",
              objectFit: "cover",
              filter: "blur(16px) brightness(0.45)",
            }}
          />
          <Img
            src={asset(imgName)}
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      ))}
      {slot.bonded && (
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            backgroundColor: "#D97706",
            color: "#FFF",
            padding: "5px 12px",
            borderRadius: 999,
            fontSize: 15,
            fontWeight: 800,
            textTransform: "uppercase",
          }}
        >
          Bonded Pair
        </div>
      )}
    </div>

    <div
      style={{
        backgroundColor: "rgba(15, 23, 42, 0.94)",
        padding: "12px 18px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span style={{ fontSize: 25, fontWeight: 800, color: "#F8FAFC" }}>
        {slot.name}
      </span>
      <span style={{ fontSize: 18, fontWeight: 600, color: "#38BDF8" }}>
        {slot.meta}
      </span>
    </div>
  </div>
);

export const WaitingHearts: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  const introFrames = Math.round(23.0 * fps);
  const wrapUpStart = Math.round(203.85 * fps);
  const wrapUpFrames = Math.max(30, durationInFrames - wrapUpStart);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F172A" }}>
      <Audio src={asset("available_dogs_audio.mp3")} />

      <Sequence from={0} durationInFrames={introFrames}>
        <IntroCard />
      </Sequence>

      {SEGMENTS.map((dog) => {
        const from = Math.round(dog.startSec * fps);
        const dur = Math.round((dog.endSec - dog.startSec) * fps);
        return (
          <Sequence key={dog.id} from={from} durationInFrames={dur}>
            <DogSpotlightScene dog={dog} durationFrames={dur} />
          </Sequence>
        );
      })}

      <Sequence from={wrapUpStart} durationInFrames={wrapUpFrames}>
        <WrapUpCollageScene />
      </Sequence>
    </AbsoluteFill>
  );
};
