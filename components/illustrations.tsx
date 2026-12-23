import bag from "@/assets/brand/illustration-bag.svg";
import phone from "@/assets/brand/illustration-phone.svg";
import pin from "@/assets/brand/illustration-pin.svg";

/*
 * Flat, solid shapes in brand colours. Objects get one straight chop with the top sliding
 * forward; people never do. All decorative, so hidden from screen readers.
 */

/*
 * The supplied artwork has three colourings (light, yellow and dark backgrounds).
 * These variables switch between them; the light one is the default.
 */
const KIT = "var(--rider-kit, var(--plantain))";
const INK = "var(--rider-ink, var(--charcoal))";
const SHIRT = "var(--rider-shirt, var(--charcoal))";

type Background = "light" | "yellow" | "dark";
const COLOURING: Record<Background, React.CSSProperties> = {
  light: {},
  yellow: { "--rider-kit": "var(--white)" } as React.CSSProperties,
  dark: { "--rider-ink": "#4a3b34", "--rider-shirt": "var(--cream)" } as React.CSSProperties,
};

const RIDER_BOX = "36 4 436 364";

/** Supplied rider, drawn once in the hero; the others reuse it through <use href="#rider-art">. */
function RiderArt() {
  return (
    <g id="rider-art">
      <path d="M178.00 318.00C178.00 344.51 156.51 366.00 130.00 366.00C103.49 366.00 82.00 344.51 82.00 318.00C82.00 291.49 103.49 270.00 130.00 270.00C156.51 270.00 178.00 291.49 178.00 318.00Z" fill={INK}/>
      <path d="M150.00 318.00C150.00 329.05 141.05 338.00 130.00 338.00C118.95 338.00 110.00 329.05 110.00 318.00C110.00 306.95 118.95 298.00 130.00 298.00C141.05 298.00 150.00 306.95 150.00 318.00Z" fill={KIT}/>
      <path d="M468.00 318.00C468.00 344.51 446.51 366.00 420.00 366.00C393.49 366.00 372.00 344.51 372.00 318.00C372.00 291.49 393.49 270.00 420.00 270.00C446.51 270.00 468.00 291.49 468.00 318.00Z" fill={INK}/>
      <path d="M440.00 318.00C440.00 329.05 431.05 338.00 420.00 338.00C408.95 338.00 400.00 329.05 400.00 318.00C400.00 306.95 408.95 298.00 420.00 298.00C431.05 298.00 440.00 306.95 440.00 318.00Z" fill={KIT}/>
      <path d="M420 318 L376 178" stroke={INK} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M74 262 C80 222 118 206 160 206 L262 206 C276 206 280 214 280 226 L280 288 L356 288 L372 196 L402 190 L394 300 C392 314 384 320 370 320 L196 320 C190 280 160 262 130 262 C110 262 96 268 84 280 Z" fill="var(--pepper)"/>
      <path d="M160.00 190.00L256.00 190.00C261.52 190.00 266.00 194.48 266.00 200.00L266.00 200.00C266.00 205.52 261.52 210.00 256.00 210.00L160.00 210.00C154.48 210.00 150.00 205.52 150.00 200.00L150.00 200.00C150.00 194.48 154.48 190.00 160.00 190.00Z" fill={INK}/>
      <path d="M52.00 84.00L150.00 84.00C156.63 84.00 162.00 89.37 162.00 96.00L162.00 184.00C162.00 190.63 156.63 196.00 150.00 196.00L52.00 196.00C45.37 196.00 40.00 190.63 40.00 184.00L40.00 96.00C40.00 89.37 45.37 84.00 52.00 84.00Z" fill={KIT}/>
      <path d="M48.00 84.00L154.00 84.00C158.42 84.00 162.00 87.58 162.00 92.00L162.00 96.00C162.00 100.42 158.42 104.00 154.00 104.00L48.00 104.00C43.58 104.00 40.00 100.42 40.00 96.00L40.00 92.00C40.00 87.58 43.58 84.00 48.00 84.00Z" fill={INK}/>
      <g className="box-mark">
        <path d="M93.12 147.40L77.12 147.40C80.54 132.13 95.25 120.00 110.73 120.00C118.37 120.00 124.83 122.96 129.18 127.79L116.32 139.46C114.36 137.28 111.46 135.95 108.02 135.95C101.35 135.95 95.00 140.95 93.12 147.40Z" fill="var(--pepper)"/>
        <path d="M128.11 150.60C124.68 165.87 109.97 178.00 94.49 178.00C79.01 178.00 68.42 165.87 70.19 150.60L128.11 150.60Z" fill="var(--pepper)"/>
      </g>
      <path d="M216 186 L300 206 L312 296" stroke={INK} strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M300.00 290.00L342.00 290.00C347.52 290.00 352.00 294.48 352.00 300.00L352.00 300.00C352.00 305.52 347.52 310.00 342.00 310.00L300.00 310.00C294.48 310.00 290.00 305.52 290.00 300.00L290.00 300.00C290.00 294.48 294.48 290.00 300.00 290.00Z" fill={KIT}/>
      <path d="M178 192 C176 142 190 104 226 96 C262 90 276 116 274 148 L262 198 L186 198 Z" fill={SHIRT}/>
      <path d="M240 122 L292 166 L362 160" stroke={SHIRT} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M381.00 159.00C381.00 166.18 375.18 172.00 368.00 172.00C360.82 172.00 355.00 166.18 355.00 159.00C355.00 151.82 360.82 146.00 368.00 146.00C375.18 146.00 381.00 151.82 381.00 159.00Z" fill="#7A4A2E"/>
      <path d="M362 176 L384 148" stroke={INK} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M242.00 72.00L250.00 72.00C255.52 72.00 260.00 76.48 260.00 82.00L260.00 96.00C260.00 101.52 255.52 106.00 250.00 106.00L242.00 106.00C236.48 106.00 232.00 101.52 232.00 96.00L232.00 82.00C232.00 76.48 236.48 72.00 242.00 72.00Z" fill="#7A4A2E"/>
      <path d="M286.00 56.00C286.00 73.67 271.67 88.00 254.00 88.00C236.33 88.00 222.00 73.67 222.00 56.00C222.00 38.33 236.33 24.00 254.00 24.00C271.67 24.00 286.00 38.33 286.00 56.00Z" fill="#7A4A2E"/>
      <path d="M214 58 C212 24 236 8 262 10 C288 12 300 32 298 50 L262 50 C252 50 250 60 250 72 L228 80 C218 76 214 68 214 58 Z" fill="var(--pepper)"/>
      <path d="M267.00 40.00L297.00 40.00C299.76 40.00 302.00 42.24 302.00 45.00L302.00 45.00C302.00 47.76 299.76 50.00 297.00 50.00L267.00 50.00C264.24 50.00 262.00 47.76 262.00 45.00L262.00 45.00C262.00 42.24 264.24 40.00 267.00 40.00Z" fill={INK}/>
    </g>
  );
}

export function HeroRider({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={RIDER_BOX} className={className} style={COLOURING.yellow} aria-hidden>
      <RiderArt />
    </svg>
  );
}

export function Rider({ on = "light", className = "size-full" }: { on?: Background; className?: string }) {
  return (
    <svg viewBox={RIDER_BOX} className={className} style={COLOURING[on]} aria-hidden>
      <use href="#rider-art" />
    </svg>
  );
}

/** Stop 1: pick your food in the app. */
export function PhoneScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden>
      <path d="M0 0h400v320H0z" fill="var(--plantain)" />
      <image href={phone.src} x="50" y="10" width="300" height="300" />
    </svg>
  );
}

/** Stop 2: a street map with the rider heading for the pin. */
export function MapScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden>
      <path d="M0 0h400v320H0z" fill="var(--white)" />
      <path
        d="M0 0h76v76H0zM104 0h166v76H104zM298 0h102v76H298zM0 104h76v108H0zM104 104h166v108H104zM298 104h102v108H298zM0 240h76v80H0zM104 240h166v80H104zM298 240h102v80H298z"
        fill="var(--sand)"
      />
      <path d="M90 320V226h194V122" stroke="var(--charcoal)" strokeWidth="12" strokeLinejoin="round" fill="none" />
      <image href={pin.src} x="211" y="-9" width="146" height="146" />
      <svg x="118" y="134" width="108" height="91" viewBox={RIDER_BOX}>
        <use href="#rider-art" />
      </svg>
    </svg>
  );
}

/** Stop 3: the door is open and the bag is on the step. */
export function DoorScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden>
      <path d="M0 0h400v320H0z" fill="var(--charcoal)" />
      <path d="M96 28h208v250H96z" fill="var(--plantain)" />
      <path d="M96 28 40 52v250l56-24z" fill="var(--cream)" />
      <circle cx="54" cy="172" r="6" fill="var(--charcoal)" />
      <image href={bag.src} x="87" y="68" width="230" height="230" />
    </svg>
  );
}

/** The end of the route. The rider parks on the left of this house. */
export function DoorstepScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 230" className={className} aria-hidden>
      <g transform="translate(14 0)">
        <path d="M200 44h164v74H200z" fill="var(--cream)" />
        <path d="M190 18h184a4 4 0 0 1 4 4v22H186V22a4 4 0 0 1 4-4z" fill="var(--charcoal)" />
        <path d="M218 74h30a4 4 0 0 1 4 4v40h-38V78a4 4 0 0 1 4-4z" fill="var(--charcoal)" />
        <path d="M280 74h56a4 4 0 0 1 4 4v40h-64V78a4 4 0 0 1 4-4z" fill="var(--pepper)" />
      </g>
      <path d="M200 126h164v98H200z" fill="var(--cream)" />
      <path d="M214 126h38v14a4 4 0 0 1-4 4h-30a4 4 0 0 1-4-4z" fill="var(--charcoal)" />
      <path d="M276 126h64v98h-64z" fill="var(--pepper)" />
      <circle cx="288" cy="160" r="5" fill="var(--plantain)" />
    </svg>
  );
}
