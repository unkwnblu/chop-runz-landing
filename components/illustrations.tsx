/* Original flat illustrations. All decorative, so hidden from screen readers. */

const C = {
  pepper: "var(--pepper)",
  deep: "var(--pepper-deep)",
  plantain: "var(--plantain)",
  amber: "var(--plantain-deep)",
  cream: "var(--cream)",
  charcoal: "var(--charcoal)",
  skin: "#7a4528",
  skinDeep: "#5f331c",
  leaf: "var(--success)",
};

/** Drawn once in the hero; the small route rider reuses it through <use href="#rider-art">. */
function RiderArt() {
  return (
    <g id="rider-art">
      {/* rear wheel */}
      <circle cx="166" cy="396" r="60" fill={C.charcoal} />
      <circle cx="166" cy="396" r="30" fill={C.cream} />
      <circle cx="166" cy="396" r="11" fill={C.charcoal} />
      {/* fork and front wheel */}
      <path d="M462 214 520 396" stroke={C.charcoal} strokeWidth="16" />
      <circle cx="520" cy="396" r="60" fill={C.charcoal} />
      <circle cx="520" cy="396" r="30" fill={C.cream} />
      <circle cx="520" cy="396" r="11" fill={C.charcoal} />
      <path d="M442 396a78 78 0 0 1 150-31l-26 9a52 52 0 0 0-98 22Z" fill={C.deep} />
      {/* food box */}
      <path d="M28 262h190v16H28z" fill={C.charcoal} />
      <path d="M34 92h166v170H34z" fill={C.charcoal} />
      <path d="M26 74h182v30H26z" fill={C.pepper} />
      <g className="box-text">
      <text
        x="117"
        y="170"
        textAnchor="middle"
        fontWeight="800"
        fontSize="50"
        letterSpacing="-2.500"
        fill={C.plantain}
      >
        Chop
      </text>
      <text
        x="117"
        y="218"
        textAnchor="middle"
        fontWeight="800"
        fontSize="50"
        letterSpacing="-2.500"
        fill={C.plantain}
      >
        Runz
      </text>
      </g>
      {/* scooter body */}
      <path
        d="M70 330c0-30 24-50 56-50h200v92h92c22-40 24-96 14-158l38-12 26 116c8 42-14 90-52 90H252a86 86 0 0 0-172-8c-8-14-10-40-10-70Z"
        fill={C.pepper}
      />
      <path d="M252 408h192c20 0 36-14 44-36H326v-24l-78 24c4 11 5 23 4 36Z" fill={C.deep} />
      <path d="M96 306h54v14H96z" fill={C.plantain} />
      <path d="M214 258h124v24H206z" fill={C.charcoal} />
      {/* far arm */}
      <path d="M322 156 372 212 436 190" stroke="#d9c6b6" strokeWidth="30" fill="none" />
      {/* leg and shoe */}
      <path d="M262 244h112l4 106" stroke={C.charcoal} strokeWidth="50" strokeLinejoin="round" fill="none" />
      <path d="M352 346h50l38 18v12h-88z" fill={C.cream} />
      {/* torso */}
      <path d="M212 262c-6-78 14-150 74-164 44-8 66 20 60 58l-34 106Z" fill={C.cream} />
      <path d="m226 170 106 34-6 20-104-34Z" fill={C.plantain} />
      {/* neck and head */}
      <path d="M296 108 312 66h34l-6 44c-14 12-32 12-44-2Z" fill={C.skinDeep} />
      <path d="M306 44h70v20l9 14-9 3v9c0 12-8 18-20 18h-14c-22 0-36-18-36-40Z" fill={C.skin} />
      <path d="M354 90c6 5 12 5 18 1" stroke="#33170b" strokeWidth="4" fill="none" />
      <circle cx="361" cy="62" r="4.500" fill={C.charcoal} />
      {/* helmet */}
      <path d="M288 50c0-32 22-52 50-52 30 0 50 20 50 48v4h-46l-10 36c-26 2-44-14-44-36Z" fill={C.pepper} />
      <path d="M342 46h58v11h-61z" fill={C.charcoal} />
      <path d="M306 8c10-8 22-10 34-10l-24 88c-6-2-10-4-14-8Z" fill={C.cream} />
      {/* near arm, hand, handlebar */}
      <path d="M302 144 346 220 428 196" stroke={C.cream} strokeWidth="38" strokeLinejoin="round" fill="none" />
      <path d="M302 144 346 220 428 196" stroke="#e8d8ca" strokeWidth="4" transform="translate(2 21)" fill="none" />
      <path d="M414 190h46l10 26" stroke={C.charcoal} strokeWidth="13" fill="none" />
      <circle cx="432" cy="192" r="17" fill={C.skin} />
      {/* headlight */}
      <path d="M462 212h28v32h-22z" fill={C.plantain} />
    </g>
  );
}

export function HeroRider({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 -14 620 472" className={className} aria-hidden>
      <RiderArt />
    </svg>
  );
}

export function MiniRider() {
  return (
    <svg viewBox="0 -14 620 472" className="size-full overflow-visible" aria-hidden>
      <use href="#rider-art" />
    </svg>
  );
}

/** Blocky street behind the hero rider. */
export function Street({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <g fill={C.amber}>
        <path d="M0 210h120v210H0zM136 120h130v300H136zM282 250h110v170H282zM560 160h110v260H560zM686 60h114v360H686z" />
        {/* palm */}
        <path d="M462 190h18l8 230h-34z" />
        <path d="M471 196c-30-34-66-34-88-10 34-8 58 0 88 10Zm0 0c30-34 66-34 88-10-34-8-58 0-88 10Zm0 0c-14-40-42-60-72-52 34 10 50 26 72 52Zm0 0c14-40 42-60 72-52-34 10-50 26-72 52Z" />
      </g>
      <g fill={C.plantain}>
        <path d="M160 150h24v34h-24zm50 0h24v34h-24zm-50 60h24v34h-24zm50 0h24v34h-24zM584 190h22v30h-22zm42 0h22v30h-22zm-42 54h22v30h-22zm42 0h22v30h-22zM712 96h24v34h-24zm42 0h24v34h-24zm-42 60h24v34h-24zm42 0h24v34h-24zM24 240h22v30H24zm46 0h22v30H70z" />
      </g>
    </svg>
  );
}

/** Stop 1: a plate of jollof, plantain and suya, seen from above. */
export function PlateScene({ className = "" }: { className?: string }) {
  const grains = [
    [150, 118], [176, 104], [204, 112], [138, 146], [168, 138], [198, 146], [224, 134],
    [146, 172], [178, 170], [208, 176], [160, 198], [190, 202], [232, 164], [216, 204],
  ];
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden>
      <path d="M0 0h400v320H0z" fill={C.pepper} />
      <path d="M0 0h400v24H0zM0 296h400v24H0z" fill={C.plantain} />
      <circle cx="200" cy="160" r="126" fill={C.charcoal} />
      <circle cx="200" cy="160" r="104" fill={C.cream} />
      {/* jollof */}
      <path d="M116 150c0-44 38-70 78-66 36 2 60 30 58 68-2 42-32 74-72 72-38-2-64-34-64-74Z" fill="#e2571c" />
      {grains.map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="15"
          height="6"
          rx="3"
          fill={i % 3 ? "#f58a3c" : C.plantain}
          transform={`rotate(${(i * 47) % 180} ${x + 7} ${y + 3})`}
        />
      ))}
      <path d="M170 92c14-10 28-4 30 8-14 6-26 4-30-8ZM132 190c-4-14 6-24 18-22 2 14-6 24-18 22Z" fill={C.leaf} />
      {/* fried plantain */}
      {[
        [246, 100, 28],
        [272, 134, 52],
        [276, 176, 84],
      ].map(([x, y, r]) => (
        <g key={y} transform={`rotate(${r} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx="27" ry="17" fill={C.amber} />
          <ellipse cx={x} cy={y} rx="20" ry="11" fill={C.plantain} />
          <path d={`M${x - 10} ${y}h20`} stroke={C.amber} strokeWidth="3" />
        </g>
      ))}
      {/* suya sticks */}
      {[0, 34].map((dy) => (
        <g key={dy} transform={`translate(${dy * 0.35} ${dy}) rotate(-24 230 220)`}>
          <path d="M130 220h250" stroke="#d9a066" strokeWidth="6" />
          <path d="M150 207h40v26h-40zM196 205h36v30h-36zM238 208h40v25h-40z" fill="#6b2e17" />
          <path d="M156 212h12v6h-12zM204 222h12v6h-12zM250 213h14v6h-14z" fill="#a4501f" />
        </g>
      ))}
    </svg>
  );
}

/** Stop 2: a street map with a live marker. */
export function MapScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden>
      <path d="M0 0h400v320H0z" fill={C.charcoal} />
      <g fill="#382c26">
        <path d="M0 0h86v70H0zM106 0h120v70H106zM246 0h154v70H246zM0 90h86v104H0zM106 90h52v104h-52zM178 90h48v104h-48zM246 90h70v104h-70zM336 90h64v104h-64zM0 214h158v106H0zM178 214h138v106H178zM336 214h64v106h-64z" />
      </g>
      <path d="M246 90h70v104h-70z" fill="#1f5a38" />
      <path d="M96 320V204h72V80h158v46" stroke={C.plantain} strokeWidth="12" fill="none" />
      <path d="M326 126v78h30" stroke={C.cream} strokeWidth="6" strokeDasharray="10 10" fill="none" />
      <circle cx="96" cy="296" r="14" fill={C.cream} />
      <circle cx="96" cy="296" r="6" fill={C.charcoal} />
      {/* rider marker */}
      <path d="M286 62h80v80h-80z" fill={C.plantain} />
      <svg x="294" y="72" width="66" height="58" viewBox="0 -14 620 472">
        <use href="#rider-art" />
      </svg>
      {/* home pin */}
      <path d="M356 178c-19 0-32 14-32 31 0 22 32 49 32 49s32-27 32-49c0-17-13-31-32-31Z" fill={C.pepper} />
      <path d="m356 192 15 13h-4v14h-22v-14h-4z" fill={C.cream} />
    </svg>
  );
}

function FoodBag() {
  return (
    <g>
      <path d="M22 24V8h40v16" stroke={C.charcoal} strokeWidth="6" fill="none" />
      <path d="M0 22h84l-6 82H6z" fill={C.plantain} />
      <path d="M0 22h84l-1 14H1z" fill={C.amber} />
      <path d="M30 78c18 4 30-6 30-24 6 24-10 40-30 24Z" fill={C.pepper} />
      <path d="M58 56c0-6 3-9 8-10" stroke={C.leaf} strokeWidth="5" fill="none" />
    </g>
  );
}

/** Stop 3: the door opens on a warm hallway, food on the mat. */
export function OpenDoorScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden>
      <path d="M0 0h400v320H0z" fill={C.plantain} />
      <path d="M0 268h400v52H0z" fill={C.charcoal} />
      <path d="M116 28h168v240H116z" fill={C.cream} />
      <path d="M130 42h140v226H130z" fill="#5a2415" />
      <path d="M130 268 176 214h94v54z" fill={C.amber} />
      {/* door leaf, swung open */}
      <path d="M130 42 60 66v226l70-24z" fill={C.pepper} />
      <path d="m118 66-46 16v78l46-12zM118 170l-46 12v78l46-14z" fill={C.deep} />
      <circle cx="74" cy="172" r="6" fill={C.plantain} />
      {/* hand reaching out */}
      <path d="M270 128h-46l-24 26" stroke={C.cream} strokeWidth="28" fill="none" />
      <path d="M212 142 190 164" stroke={C.skin} strokeWidth="24" strokeLinecap="round" />
      <g transform="translate(146 164)">
        <FoodBag />
      </g>
      <path d="M306 226h44v42h-44z" fill={C.deep} />
      <path d="M328 228c-28-14-34-46-22-70 18 14 24 38 22 70Zm0 0c-4-34 8-62 34-74 8 32-6 58-34 74Z" fill={C.leaf} />
    </svg>
  );
}

/** The end of the route. The rider parks on the left of this drawing. */
export function DoorstepScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 230" className={className} aria-hidden>
      <path d="M0 222h400v8H0z" fill={C.charcoal} />
      <path d="M196 38h178v184H196z" fill={C.cream} />
      <path d="M182 18h206v24H182z" fill={C.charcoal} />
      <path d="M196 42h178v18H196z" fill={C.plantain} />
      <path d="M240 78h86v132h-86z" fill={C.charcoal} />
      <path d="M248 86h70v124h-70z" fill={C.plantain} />
      <path d="M258 96h50v38h-50zM258 146h50v52h-50z" fill={C.amber} />
      <circle cx="254" cy="142" r="5" fill={C.charcoal} />
      <path d="M222 210h122v12H222z" fill="#d9c6b6" />
      <path d="M208 104h18v30h-18zM340 104h18v30h-18z" fill={C.charcoal} />
      <path d="M212 109h10v14h-10zM344 109h10v14h-10z" fill={C.plantain} />
    </svg>
  );
}
