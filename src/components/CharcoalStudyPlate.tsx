import React, { useId, useState } from 'react';
import { StudyVariant } from '../data/artworks';

interface CharcoalStudyPlateProps {
  variant: StudyVariant;
  title: string;
  imageSrc?: string;
  className?: string;
  zoomed?: boolean;
}

export const CharcoalStudyPlate: React.FC<CharcoalStudyPlateProps> = ({
  variant,
  title,
  imageSrc,
  className = '',
  zoomed = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const [imgError, setImgError] = useState(false);
  const grainId = `paper-grain-${uid}`;
  const smudgeId = `charcoal-smudge-${uid}`;
  const bgWashId = `bg-wash-${uid}`;

  if (imageSrc && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#F1F0EC] ${className}`}>
        <img
          src={imageSrc}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-transform duration-300 ease-out ${
            zoomed ? 'scale-125' : 'scale-100'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#F3F2EE] ${className}`}>
      <svg
        viewBox="0 0 360 460"
        role="img"
        aria-label={`Dibujo a carbonilla: ${title}`}
        className={`w-full h-full transition-transform duration-300 ease-out ${
          zoomed ? 'scale-125' : 'scale-100'
        }`}
      >
        <defs>
          <filter id={grainId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" result="noise" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.06 0"
              in="noise"
              result="softNoise"
            />
            <feComposite in="softNoise" in2="SourceGraphic" operator="over" />
          </filter>
          <filter id={smudgeId} x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <radialGradient id={bgWashId} cx="48%" cy="42%" r="65%">
            <stop offset="0%" stopColor="#FAF9F6" />
            <stop offset="68%" stopColor="#EBE9E2" />
            <stop offset="100%" stopColor="#DFDDD4" />
          </radialGradient>
        </defs>

        {/* Cotton Paper Base */}
        <rect width="360" height="460" fill={`url(#${bgWashId})`} />

        {/* Subtle Atmospheric Charcoal Backdrop Wash */}
        <ellipse
          cx="180"
          cy="210"
          rx="135"
          ry="165"
          fill="#2B2A28"
          opacity="0.06"
          filter={`url(#${smudgeId})`}
        />

        {/* Subject-specific fine charcoal study */}
        {renderStudySubject(variant, smudgeId)}

        {/* Fine paper tooth overlay */}
        <rect width="360" height="460" fill="transparent" filter={`url(#${grainId})`} opacity="0.7" />
        {/* Delicate pencil margin border */}
        <rect
          x="18"
          y="18"
          width="324"
          height="424"
          fill="none"
          stroke="#1E1E1C"
          strokeOpacity="0.12"
          strokeWidth="0.75"
        />
      </svg>
    </div>
  );
};

function renderStudySubject(variant: StudyVariant, smudgeId: string) {
  switch (variant) {
    case 'hound':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M110 385 C120 310, 148 245, 164 195 C172 168, 178 142, 168 122 C160 105, 145 96, 150 86 C158 84, 176 92, 192 108 C215 112, 248 122, 272 132 C282 136, 286 144, 278 150 C258 158, 224 162, 206 168 C202 205, 212 275, 238 385 Z"
            fill="#242321"
            opacity="0.14"
            filter={`url(#${smudgeId})`}
          />
          <path
            d="M122 392 C134 316, 155 245, 168 192 C175 162, 178 134, 168 118 C158 104, 148 92, 152 84 C162 84, 178 96, 194 110 C220 112, 255 123, 278 134 C285 138, 286 146, 276 151 C254 159, 226 160, 208 166 C198 172, 196 184, 198 205 C204 252, 220 322, 244 392"
            fill="none"
            stroke="#1A1918"
            strokeWidth="2.1"
          />
          {/* Ear & Eye shading */}
          <path
            d="M154 88 C142 104, 140 126, 154 140 C166 135, 172 120, 168 108"
            fill="#1D1C1A"
            opacity="0.72"
          />
          <ellipse cx="218" cy="130" rx="8" ry="4.5" fill="#181716" />
          <circle cx="219.5" cy="129" r="1.5" fill="#FAF9F6" />
          <path d="M276 134 C282 136, 284 143, 278 147" fill="#181716" stroke="#181716" strokeWidth="3" />
          {/* Neck hatching */}
          <g stroke="#1C1B1A" strokeOpacity="0.35" strokeWidth="1">
            <path d="M168 205 L196 220 M162 225 L198 242 M156 248 L202 268 M150 272 L208 295 M144 298 L214 324 M138 325 L222 355 M132 352 L228 382" />
          </g>
        </g>
      );

    case 'owl':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="180" cy="235" rx="76" ry="125" fill="#1F1E1C" opacity="0.16" filter={`url(#${smudgeId})`} />
          {/* Body silhouette */}
          <path
            d="M180 95 C132 95, 114 140, 118 190 C120 255, 138 335, 180 390 C222 335, 240 255, 242 190 C246 140, 228 95, 180 95 Z"
            fill="none"
            stroke="#1B1A18"
            strokeWidth="2"
          />
          {/* Heart facial disc */}
          <path
            d="M180 124 C150 112, 128 134, 134 166 C140 192, 166 202, 180 206 C194 202, 220 192, 226 166 C232 134, 210 112, 180 124 Z"
            fill="#FAF9F6"
            fillOpacity="0.65"
            stroke="#1A1918"
            strokeWidth="1.6"
          />
          {/* Deep dark eyes */}
          <circle cx="158" cy="158" r="9.5" fill="#141413" />
          <circle cx="202" cy="158" r="9.5" fill="#141413" />
          <circle cx="155.5" cy="155.5" r="2.4" fill="#FAF9F6" />
          <circle cx="199.5" cy="155.5" r="2.4" fill="#FAF9F6" />
          {/* Beak */}
          <path d="M175 166 L180 184 L185 166 Z" fill="#2A2927" />
          {/* Wing & breast hatching */}
          <g stroke="#1C1B1A" strokeOpacity="0.4" strokeWidth="1">
            <path d="M132 215 Q154 232 142 260 M228 215 Q206 232 218 260 M144 250 Q162 272 152 302 M216 250 Q198 272 208 302 M160 295 L168 355 M200 295 L192 355 M180 230 L180 370" />
          </g>
        </g>
      );

    case 'hands':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="182" cy="240" rx="95" ry="110" fill="#1E1D1B" opacity="0.16" filter={`url(#${smudgeId})`} />
          {/* Upper hand */}
          <path
            d="M110 165 C140 165, 168 175, 194 192 C214 205, 238 220, 254 238 C260 245, 252 254, 242 248 C224 236, 206 224, 188 215 C208 232, 224 248, 236 266 C240 273, 230 280, 220 272 C202 256, 186 242, 166 230 C182 248, 196 266, 205 282 C209 290, 198 296, 188 286 C172 268, 150 248, 128 236 L98 222"
            fill="none"
            stroke="#181716"
            strokeWidth="2.1"
          />
          {/* Lower supporting hand */}
          <path
            d="M262 328 C236 312, 204 302, 174 294 C146 286, 124 268, 114 246 C108 234, 122 224, 134 234 C150 248, 168 258, 188 264"
            fill="none"
            stroke="#181716"
            strokeWidth="2"
          />
          {/* Chiaroscuro shading strokes */}
          <g stroke="#1A1918" strokeOpacity="0.34" strokeWidth="1.1">
            <path d="M112 182 L156 196 M118 196 L168 212 M126 212 L182 228 M172 276 L216 294 M160 292 L226 314 M150 306 L242 332" />
          </g>
        </g>
      );

    case 'vessel':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Cast shadow on table */}
          <ellipse cx="212" cy="346" rx="86" ry="18" fill="#181716" opacity="0.38" filter={`url(#${smudgeId})`} />
          {/* Table horizon line */}
          <line x1="36" y1="336" x2="324" y2="336" stroke="#1C1B1A" strokeOpacity="0.35" strokeWidth="1" />
          {/* Vessel shaded right half */}
          <path
            d="M180 120 L204 120 C206 142, 198 156, 212 174 C244 212, 246 284, 212 338 L180 338 Z"
            fill="#232220"
            opacity="0.28"
            filter={`url(#${smudgeId})`}
          />
          {/* Vessel outline */}
          <path
            d="M156 120 C162 142, 166 154, 148 176 C116 214, 114 286, 148 338 L212 338 C246 286, 244 214, 212 176 C194 154, 198 142, 204 120 Z"
            fill="none"
            stroke="#171615"
            strokeWidth="2.1"
          />
          <ellipse cx="180" cy="120" rx="24" ry="6" fill="#2A2927" fillOpacity="0.35" stroke="#171615" strokeWidth="1.6" />
          {/* Curved surface hatching */}
          <g stroke="#1C1B1A" strokeOpacity="0.42" strokeWidth="1">
            <path d="M196 186 C214 212, 218 265, 198 326 M206 198 C222 224, 224 270, 206 326 M184 190 C196 225, 196 278, 186 330" fill="none" />
          </g>
        </g>
      );

    case 'olive':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="180" cy="175" rx="115" ry="75" fill="#1F1E1C" opacity="0.16" filter={`url(#${smudgeId})`} />
          {/* Gnarled trunk */}
          <path
            d="M148 386 C158 335, 164 295, 152 252 C142 220, 122 195, 96 176 M212 386 C200 335, 194 292, 208 250 C222 212, 250 185, 278 168 M168 386 C174 326, 182 272, 178 215 C176 182, 186 155, 202 126"
            fill="none"
            stroke="#181716"
            strokeWidth="2.2"
          />
          {/* Bark fissures */}
          <g stroke="#1A1918" strokeOpacity="0.5" strokeWidth="1.2">
            <path d="M164 360 C172 325, 166 290, 174 260 M184 374 C192 332, 188 296, 196 262 M156 300 C168 282, 176 266, 164 240" fill="none" />
          </g>
          {/* Leaf clusters */}
          <g fill="#1F1E1C" fillOpacity="0.22" stroke="#1C1B1A" strokeOpacity="0.45" strokeWidth="0.9">
            <ellipse cx="122" cy="155" rx="46" ry="26" />
            <ellipse cx="186" cy="126" rx="54" ry="30" />
            <ellipse cx="246" cy="158" rx="44" ry="24" />
            <ellipse cx="164" cy="175" rx="48" ry="22" />
          </g>
        </g>
      );

    case 'fox':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="182" cy="316" rx="108" ry="42" fill="#1F1E1C" opacity="0.18" filter={`url(#${smudgeId})`} />
          {/* Curled tail & body */}
          <path
            d="M110 318 C92 278, 126 232, 182 232 C232 232, 266 262, 264 304 C262 338, 212 356, 152 350 C118 346, 98 334, 110 318 Z"
            fill="none"
            stroke="#181716"
            strokeWidth="2"
          />
          {/* Fox head resting on tail */}
          <path
            d="M142 238 L130 198 L158 214 C172 212, 186 212, 196 218 L218 196 L216 234 C226 250, 212 278, 182 288 C154 278, 134 256, 142 238 Z"
            fill="#FAF9F6"
            fillOpacity="0.7"
            stroke="#171615"
            strokeWidth="2"
          />
          {/* Dark ear tips, eyes, nose */}
          <path d="M134 204 L148 214 L138 224 Z" fill="#1A1918" />
          <path d="M216 202 L204 214 L214 224 Z" fill="#1A1918" />
          <path d="M160 250 Q168 254 174 250 M190 250 Q198 254 204 250" fill="none" stroke="#181716" strokeWidth="1.6" />
          <circle cx="182" cy="285" r="4.5" fill="#141413" />
          {/* Tail tip shading */}
          <path d="M230 338 C252 326, 264 304, 256 286 C244 302, 224 316, 204 324" fill="#1E1D1B" opacity="0.28" />
        </g>
      );

    case 'portrait':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M116 398 C120 330, 142 292, 156 276 C138 248, 128 210, 134 166 C142 112, 178 96, 212 110 C244 124, 252 164, 246 210 C242 246, 224 274, 206 286 C222 308, 240 340, 248 398 Z"
            fill="#1D1C1A"
            opacity="0.2"
            filter={`url(#${smudgeId})`}
          />
          {/* Facial profile & hair sweep */}
          <path
            d="M158 286 C152 258, 140 232, 140 198 C140 144, 168 112, 204 114 C232 116, 242 146, 232 178 C228 190, 236 202, 242 214 C244 218, 236 222, 232 224 C235 232, 232 238, 226 242 C228 248, 224 256, 216 260 C206 264, 198 272, 196 296"
            fill="none"
            stroke="#161514"
            strokeWidth="2.1"
          />
          {/* Eye & brow */}
          <path d="M206 184 Q218 179 228 184" fill="none" stroke="#161514" strokeWidth="1.7" />
          <path d="M210 194 Q218 198 225 194" fill="none" stroke="#161514" strokeWidth="1.5" />
          {/* Hair mass strokes */}
          <g stroke="#181716" strokeOpacity="0.48" strokeWidth="1.4">
            <path d="M190 116 C154 126, 134 168, 136 228 C138 264, 146 295, 138 345" fill="none" />
            <path d="M174 124 C146 146, 144 198, 150 260" fill="none" />
            <path d="M160 146 C148 184, 152 228, 162 284" fill="none" />
          </g>
        </g>
      );

    case 'arch':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Deep arch shadow interior */}
          <path
            d="M118 362 L118 205 C118 148, 242 148, 242 205 L242 362 Z"
            fill="#1D1C1A"
            opacity="0.24"
          />
          <path
            d="M142 362 L142 212 C142 172, 218 172, 218 212 L218 362 Z"
            fill="#141413"
            opacity="0.68"
          />
          {/* Stone frame */}
          <path
            d="M84 362 L84 112 L276 112 L276 362"
            fill="none"
            stroke="#1A1918"
            strokeWidth="1.8"
          />
          <path
            d="M118 362 L118 205 C118 148, 242 148, 242 205 L242 362"
            fill="none"
            stroke="#161514"
            strokeWidth="2.2"
          />
          {/* Diagonal sunlight cast across floor */}
          <polygon points="142,362 218,362 296,422 186,422" fill="#FAF9F6" opacity="0.55" />
          <g stroke="#1C1B1A" strokeOpacity="0.28" strokeWidth="1">
            <line x1="84" y1="168" x2="124" y2="168" />
            <line x1="236" y1="168" x2="276" y2="168" />
            <line x1="84" y1="242" x2="118" y2="242" />
            <line x1="242" y1="242" x2="276" y2="242" />
            <line x1="84" y1="304" x2="118" y2="304" />
            <line x1="242" y1="304" x2="276" y2="304" />
          </g>
        </g>
      );

    case 'horse':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M104 388 C118 308, 134 245, 162 182 C178 148, 202 124, 224 114 L254 176 C264 196, 260 212, 244 216 C224 220, 206 206, 198 192 C194 236, 204 304, 224 388 Z"
            fill="#1D1C1A"
            opacity="0.18"
            filter={`url(#${smudgeId})`}
          />
          <path
            d="M106 388 C122 312, 138 248, 166 184 C178 154, 198 128, 214 118 L216 94 L228 114 L240 96 L236 122 C252 144, 266 172, 272 192 C276 204, 268 214, 254 214 C236 214, 218 200, 208 188 C200 228, 204 294, 228 388"
            fill="none"
            stroke="#161514"
            strokeWidth="2.2"
          />
          {/* Mane gestures */}
          <g stroke="#171615" strokeOpacity="0.65" strokeWidth="1.6">
            <path d="M196 122 C164 134, 146 164, 132 198 M182 146 C152 162, 136 196, 122 232 M168 178 C142 198, 126 230, 114 268" fill="none" />
          </g>
          {/* Eye & nostril */}
          <ellipse cx="232" cy="148" rx="5.5" ry="4" fill="#141413" />
          <path d="M262 194 C266 196, 266 202, 260 202" fill="none" stroke="#141413" strokeWidth="2.2" />
        </g>
      );

    case 'iris':
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="180" cy="195" rx="70" ry="85" fill="#1F1E1C" opacity="0.12" filter={`url(#${smudgeId})`} />
          {/* Stem & leaves */}
          <path d="M180 210 C178 272, 178 332, 180 388" fill="none" stroke="#1B1A18" strokeWidth="2.2" />
          <path d="M178 368 C154 310, 144 268, 146 232 C158 268, 168 312, 178 368 Z" fill="#1E1D1B" fillOpacity="0.18" stroke="#1B1A18" strokeWidth="1.4" />
          <path d="M182 374 C208 324, 222 284, 220 246 C206 278, 194 322, 182 374 Z" fill="#1E1D1B" fillOpacity="0.14" stroke="#1B1A18" strokeWidth="1.4" />
          {/* Iris petals */}
          <path
            d="M180 180 C158 142, 162 104, 180 88 C198 104, 202 142, 180 180 Z"
            fill="#FAF9F6"
            fillOpacity="0.7"
            stroke="#161514"
            strokeWidth="1.8"
          />
          <path
            d="M180 180 C142 164, 114 186, 118 214 C124 234, 158 228, 180 198"
            fill="#1D1C1A"
            fillOpacity="0.14"
            stroke="#161514"
            strokeWidth="1.8"
          />
          <path
            d="M180 180 C218 164, 246 186, 242 214 C236 234, 202 228, 180 198"
            fill="#1D1C1A"
            fillOpacity="0.2"
            stroke="#161514"
            strokeWidth="1.8"
          />
          {/* Fine petal veins */}
          <g stroke="#1C1B1A" strokeOpacity="0.4" strokeWidth="0.9">
            <path d="M180 172 L180 102 M176 164 L170 116 M184 164 L190 116 M174 188 L134 206 M186 188 L226 206" />
          </g>
        </g>
      );

    case 'dancer':
    default:
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M138 386 C144 316, 152 262, 146 218 C142 186, 134 160, 144 142 C154 128, 174 124, 186 112 C192 98, 204 94, 212 104 C218 114, 214 130, 204 142 C218 158, 224 192, 212 246 C204 282, 208 332, 218 386 Z"
            fill="#1D1C1A"
            opacity="0.16"
            filter={`url(#${smudgeId})`}
          />
          {/* Spine & shoulder contour */}
          <path
            d="M142 388 C148 318, 154 265, 146 218 C140 184, 132 162, 144 144 C156 128, 178 128, 186 114"
            fill="none"
            stroke="#161514"
            strokeWidth="2.1"
          />
          <path
            d="M204 144 C220 158, 226 190, 214 242 C206 278, 210 330, 220 388"
            fill="none"
            stroke="#161514"
            strokeWidth="2"
          />
          {/* Head & chignon */}
          <ellipse cx="198" cy="108" rx="16" ry="20" fill="#1C1B1A" fillOpacity="0.22" stroke="#161514" strokeWidth="1.8" />
          {/* Spine gesture */}
          <path
            d="M188 134 C180 176, 176 218, 182 268 C184 294, 182 324, 178 355"
            fill="none"
            stroke="#181716"
            strokeOpacity="0.55"
            strokeWidth="1.6"
          />
          <g stroke="#1C1B1A" strokeOpacity="0.3" strokeWidth="1">
            <path d="M148 168 L178 182 M150 188 L178 202 M152 212 L178 224 M154 242 L180 252" />
          </g>
        </g>
      );
  }
}
