"use client";

interface SpecimenSvgProps {
  className?: string;
}

export function OrigamiLadybugSvg({ className = "" }: SpecimenSvgProps) {
  return (
    <svg
      viewBox="0 0 500 500"
      fill="none"
      role="img"
      aria-label="Origami ladybug desk companion"
      shapeRendering="geometricPrecision"
      className={className}
    >
<title id="ladybug-title">Origami ladybug</title>
  <desc id="ladybug-desc">A folded-paper ladybug seen from above, resting on a board: two faceted vermilion wing covers with three charcoal spots each, a charcoal head and thorax with pale folded patches, short curved antennae and six small folded legs, lit softly from the upper left.</desc>
  <defs>
    
    <radialGradient id="lb-shadow-ambient" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#2E2118" stopOpacity="0.3"/>
      <stop offset="0.62" stopColor="#2E2118" stopOpacity="0.16"/>
      <stop offset="1" stopColor="#2E2118" stopOpacity="0"/>
    </radialGradient>
    <radialGradient id="lb-shadow-contact" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.7" stopColor="#21170F" stopOpacity="0.42"/>
      <stop offset="0.9" stopColor="#21170F" stopOpacity="0.2"/>
      <stop offset="1" stopColor="#21170F" stopOpacity="0"/>
    </radialGradient>
    <radialGradient id="lb-body-occlusion" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.86" stopColor="#1A120C" stopOpacity="0.5"/>
      <stop offset="1" stopColor="#1A120C" stopOpacity="0"/>
    </radialGradient>
    
    <linearGradient id="lb-wing-sheen" gradientUnits="userSpaceOnUse" x1="136" y1="175.2" x2="358.3" y2="437.4">
      <stop offset="0" stopColor="#FFEDE4" stopOpacity="0.2"/>
      <stop offset="0.42" stopColor="#FFEDE4" stopOpacity="0"/>
      <stop offset="0.62" stopColor="#3A0B07" stopOpacity="0"/>
      <stop offset="1" stopColor="#3A0B07" stopOpacity="0.2"/>
    </linearGradient>
    <radialGradient id="lb-wing-rim-occlusion" gradientUnits="userSpaceOnUse" cx="250" cy="299.5" r="125.4" gradientTransform="translate(250 299.5) scale(1 1.1273) translate(-250 -299.5)">
      <stop offset="0.76" stopColor="#2A0805" stopOpacity="0"/>
      <stop offset="1" stopColor="#2A0805" stopOpacity="0.24"/>
    </radialGradient>
    <linearGradient id="lb-rim-light" gradientUnits="userSpaceOnUse" x1="136" y1="169.5" x2="364" y2="437.4">
      <stop offset="0" stopColor="#F7B09A" stopOpacity="0.95"/>
      <stop offset="0.38" stopColor="#E88D74" stopOpacity="0.35"/>
      <stop offset="0.55" stopColor="#5E1A13" stopOpacity="0.25"/>
      <stop offset="1" stopColor="#5E1A13" stopOpacity="0.85"/>
    </linearGradient>
    <linearGradient id="lb-spot-edge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FFE3D8" stopOpacity="0.42"/>
      <stop offset="0.5" stopColor="#FFE3D8" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id="lb-charcoal-sheen" gradientUnits="userSpaceOnUse" x1="181.6" y1="95.4" x2="318.4" y2="215.1">
      <stop offset="0" stopColor="#F2EFE6" stopOpacity="0.1"/>
      <stop offset="0.5" stopColor="#F2EFE6" stopOpacity="0"/>
      <stop offset="1" stopColor="#000000" stopOpacity="0.16"/>
    </linearGradient>
    
    <filter id="lb-paper-grain" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="12" result="noise"/>
      <feColorMatrix in="noise" type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1" result="grain"/>
      <feComposite in="SourceGraphic" in2="grain" operator="arithmetic" k1="0" k2="1" k3="0.075" k4="-0.0375" result="textured"/>
      <feComposite in="textured" in2="SourceGraphic" operator="in"/>
    </filter>
    <filter id="lb-leg-shadow" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.4"/>
      <feOffset dx="2.4" dy="3.2" result="blur"/>
      <feFlood floodColor="#2B1D14" floodOpacity="0.36"/>
      <feComposite in2="blur" operator="in" result="shadow"/>
      <feMerge>
        <feMergeNode in="shadow"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    <filter id="lb-soft-blur" x="-20%" y="-60%" width="140%" height="220%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
  </defs>
  
  <g id="ladybug-shadow">
    <ellipse cx="261.4" cy="313.1" rx="150.5" ry="159.6" fill="url(#lb-shadow-ambient)"/>
    <ellipse cx="255.7" cy="306.3" rx="128.8" ry="143.6" fill="url(#lb-shadow-contact)"/>
    <ellipse cx="255.7" cy="146.7" rx="59.3" ry="54.7" fill="url(#lb-shadow-ambient)"/>
  </g>
  
  <g id="ladybug">
    
    <g id="ladybug-legs" filter="url(#lb-leg-shadow)">
      <g id="leg-left-front" className="ladybug-leg">
        <polygon points="183.9,207.1 185.8,203.6 146.4,183 144,185.5" fill="#38413C"/>
        <polygon points="183.9,207.1 144,185.5 141.6,187.9 182,210.6" fill="#212926"/>
        <polygon points="144,185.5 146.4,183 132.3,159.9 130.3,160.9" fill="#242D29"/>
        <polygon points="144,185.5 130.3,160.9 128.3,162 141.6,187.9" fill="#303935"/>
        <polygon points="130.3,160.9 132.3,159.9 126.9,152.7 126.3,153" fill="#232C28"/>
        <polygon points="130.3,160.9 126.3,153 125.7,153.3 128.3,162" fill="#323B37"/>
        <polyline points="183.9,207.1 144,185.5 130.3,160.9 126.3,153" stroke="#6F7973" strokeOpacity="0.35" strokeWidth="0.5" strokeLinejoin="round" strokeLinecap="round"/>
      </g>
      <g id="leg-left-middle" className="ladybug-leg">
        <polygon points="161.1,285.8 161.9,281.8 107,271.8 108.6,275.5" fill="#434C47"/>
        <polygon points="161.1,285.8 108.6,275.5 110.3,279.3 160.3,289.8" fill="#1C2320"/>
        <polygon points="108.6,275.5 107,271.8 92.9,297.3 95,298.3" fill="#515B55"/>
        <polygon points="108.6,275.5 95,298.3 97,299.4 110.3,279.3" fill="#161C1A"/>
        <polygon points="95,298.3 92.9,297.3 91,306.1 91.5,306.3" fill="#4E5852"/>
        <polygon points="95,298.3 91.5,306.3 92.1,306.5 97,299.4" fill="#171D1B"/>
        <polyline points="161.1,285.8 108.6,275.5 95,298.3 91.5,306.3" stroke="#6F7973" strokeOpacity="0.35" strokeWidth="0.5" strokeLinejoin="round" strokeLinecap="round"/>
      </g>
      <g id="leg-left-hind" className="ladybug-leg">
        <polygon points="174.8,356.5 173.3,352.6 124.1,372.2 126.9,374.7" fill="#505A54"/>
        <polygon points="174.8,356.5 126.9,374.7 129.7,377.2 176.2,360.3" fill="#161C1A"/>
        <polygon points="126.9,374.7 124.1,372.2 116.6,404.5 118.9,404.9" fill="#4B554F"/>
        <polygon points="126.9,374.7 118.9,404.9 121.2,405.3 129.7,377.2" fill="#181F1C"/>
        <polygon points="118.9,404.9 116.6,404.5 117.7,414 118.3,414" fill="#464F4A"/>
        <polygon points="118.9,404.9 118.3,414 119,414.1 121.2,405.3" fill="#1B211F"/>
        <polyline points="174.8,356.5 126.9,374.7 118.9,404.9 118.3,414" stroke="#6F7973" strokeOpacity="0.35" strokeWidth="0.5" strokeLinejoin="round" strokeLinecap="round"/>
      </g>
      <g id="leg-right-front" className="ladybug-leg">
        <polygon points="316.1,207.1 318,210.6 358.4,187.9 356,185.5" fill="#151B19"/>
        <polygon points="316.1,207.1 356,185.5 353.6,183 314.2,203.6" fill="#525C56"/>
        <polygon points="356,185.5 358.4,187.9 371.7,162 369.7,160.9" fill="#161C1A"/>
        <polygon points="356,185.5 369.7,160.9 367.7,159.9 353.6,183" fill="#505A54"/>
        <polygon points="369.7,160.9 371.7,162 374.3,153.3 373.7,153" fill="#161C1A"/>
        <polygon points="369.7,160.9 373.7,153 373.1,152.7 367.7,159.9" fill="#4F5954"/>
        <polyline points="316.1,207.1 356,185.5 369.7,160.9 373.7,153" stroke="#6F7973" strokeOpacity="0.35" strokeWidth="0.5" strokeLinejoin="round" strokeLinecap="round"/>
      </g>
      <g id="leg-right-middle" className="ladybug-leg">
        <polygon points="338.9,285.8 339.7,289.8 389.7,279.3 391.4,275.5" fill="#171D1B"/>
        <polygon points="338.9,285.8 391.4,275.5 393,271.8 338.1,281.8" fill="#4D5752"/>
        <polygon points="391.4,275.5 389.7,279.3 403,299.4 405,298.3" fill="#2F3834"/>
        <polygon points="391.4,275.5 405,298.3 407.1,297.3 393,271.8" fill="#252D2A"/>
        <polygon points="405,298.3 403,299.4 407.9,306.5 408.5,306.3" fill="#353E39"/>
        <polygon points="405,298.3 408.5,306.3 409,306.1 407.1,297.3" fill="#222A27"/>
        <polyline points="338.9,285.8 391.4,275.5 405,298.3 408.5,306.3" stroke="#6F7973" strokeOpacity="0.35" strokeWidth="0.5" strokeLinejoin="round" strokeLinecap="round"/>
      </g>
      <g id="leg-right-hind" className="ladybug-leg">
        <polygon points="325.2,356.5 323.8,360.3 370.3,377.2 373.1,374.7" fill="#1F2623"/>
        <polygon points="325.2,356.5 373.1,374.7 375.9,372.2 326.7,352.6" fill="#3D4641"/>
        <polygon points="373.1,374.7 370.3,377.2 378.8,405.3 381.1,404.9" fill="#3A443F"/>
        <polygon points="373.1,374.7 381.1,404.9 383.4,404.5 375.9,372.2" fill="#202724"/>
        <polygon points="381.1,404.9 378.8,405.3 381,414.1 381.7,414" fill="#424B46"/>
        <polygon points="381.1,404.9 381.7,414 382.3,414 383.4,404.5" fill="#1C2421"/>
        <polyline points="325.2,356.5 373.1,374.7 381.1,404.9 381.7,414" stroke="#6F7973" strokeOpacity="0.35" strokeWidth="0.5" strokeLinejoin="round" strokeLinecap="round"/>
      </g>
    </g>
    
    <g id="ladybug-head">
      <g id="ladybug-antennae">
        <g id="antenna-left">
          <polygon points="238.9,101.9 238,98.6 236.9,95.3 235.7,92.2 234.4,89.2 232.9,86.4 231.4,83.6 229.7,81 227.9,78.4 226,76 223.9,73.7 221.7,71.6 219.5,69.5 217,67.6 214.5,65.7 213.6,66.9 216.1,68.8 218.3,70.8 220.5,72.8 222.5,75 224.4,77.3 226.2,79.7 227.8,82.2 229.4,84.8 230.8,87.5 232.1,90.3 233.2,93.2 234.3,96.2 235.2,99.4 236,102.6" fill="#2A221D"/>
          <polyline points="236.9,95.3 235.7,92.2 234.4,89.2 232.9,86.4 231.4,83.6 229.7,81 227.9,78.4 226,76 223.9,73.7 221.7,71.6 219.5,69.5 217,67.6 214.5,65.7" stroke="#7A685B" strokeOpacity="0.55" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round"/>
          <polygon points="215.4,67.4 208.2,61.7 210.4,67 214.7,68.4" fill="#1F1915"/>
          <polygon points="215.4,67.4 216.2,66.4 213.9,62.5 208.2,61.7" fill="#40352D"/>
        </g>
        <g id="antenna-right">
          <polygon points="264,102.6 264.8,99.4 265.7,96.2 266.8,93.2 267.9,90.3 269.2,87.5 270.6,84.8 272.2,82.2 273.8,79.7 275.6,77.3 277.5,75 279.5,72.8 281.7,70.8 283.9,68.8 286.4,66.9 285.5,65.7 283,67.6 280.5,69.5 278.3,71.6 276.1,73.7 274,76 272.1,78.4 270.3,81 268.6,83.6 267.1,86.4 265.6,89.2 264.3,92.2 263.1,95.3 262,98.6 261.1,101.9" fill="#2A221D"/>
          <polyline points="263.1,95.3 264.3,92.2 265.6,89.2 267.1,86.4 268.6,83.6 270.3,81 272.1,78.4 274,76 276.1,73.7 278.3,71.6 280.5,69.5 283,67.6 285.5,65.7" stroke="#7A685B" strokeOpacity="0.55" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round"/>
          <polygon points="284.6,67.4 285.3,68.4 289.6,67 291.8,61.7" fill="#1F1915"/>
          <polygon points="284.6,67.4 291.8,61.7 286.1,62.5 283.8,66.4" fill="#40352D"/>
        </g>
      </g>
      <g className="ladybug-head-shell" filter="url(#lb-paper-grain)">
        <polygon points="212.4,149 209,130.7 214.7,114.2 228.9,102.2 250,97.7 271.1,102.2 285.3,114.2 291,130.7 287.6,149" fill="#1F2A28"/>
        <polygon points="250,97.7 228.9,102.2 250,109.1" fill="#36423F" stroke="#36423F" strokeWidth="0.35" strokeLinejoin="round"/>
        <polygon points="250,109.1 228.9,102.2 214.7,114.2" fill="#34403D" stroke="#34403D" strokeWidth="0.35" strokeLinejoin="round"/>
        <polygon points="250,109.1 214.7,114.2 209,130.7 250,131.9" fill="#323D3B" stroke="#323D3B" strokeWidth="0.35" strokeLinejoin="round"/>
        <polygon points="250,131.9 209,130.7 212.4,149" fill="#2B3634" stroke="#2B3634" strokeWidth="0.35" strokeLinejoin="round"/>
        <polygon points="250,97.7 250,109.1 271.1,102.2" fill="#2F3B39" stroke="#2F3B39" strokeWidth="0.35" strokeLinejoin="round"/>
        <polygon points="250,109.1 285.3,114.2 271.1,102.2" fill="#242F2E" stroke="#242F2E" strokeWidth="0.35" strokeLinejoin="round"/>
        <polygon points="250,109.1 250,131.9 291,130.7 285.3,114.2" fill="#212C2B" stroke="#212C2B" strokeWidth="0.35" strokeLinejoin="round"/>
        <polygon points="250,131.9 287.6,149 291,130.7" fill="#1D2726" stroke="#1D2726" strokeWidth="0.35" strokeLinejoin="round"/>
        <polygon points="250,131.9 212.4,149 287.6,149" fill="#171F1E" stroke="#171F1E" strokeWidth="0.35" strokeLinejoin="round"/>
        <polygon points="225.2,112.7 224.9,108.5 219.6,113.5" fill="#E8DFCD"/>
        <polygon points="219.6,113.5 216.4,116.5 225.5,118.2 225.2,112.7" fill="#E6DDCA"/>
        <polygon points="280.4,113.5 275.1,108.5 274.8,112.7" fill="#DCD2BC"/>
        <polygon points="274.8,112.7 274.5,118.2 283.6,116.5 280.4,113.5" fill="#DACFB9"/>
        <polygon points="212.4,149 209,130.7 214.7,114.2 228.9,102.2 250,97.7 271.1,102.2 285.3,114.2 291,130.7 287.6,149" fill="url(#lb-charcoal-sheen)"/>
      </g>
      <path d="M228.9 102.2L250 109.1 M250 97.7L250 109.1 M214.7 114.2L250 109.1 M209 130.7L250 131.9 M250 109.1L250 131.9 M212.4 149L250 131.9 M271.1 102.2L250 109.1 M285.3 114.2L250 109.1 M291 130.7L250 131.9 M287.6 149L250 131.9" stroke="#9BA6A1" strokeOpacity="0.32" strokeWidth="0.6" strokeLinecap="round"/>
    </g>
    
    <g id="ladybug-body">
      <ellipse cx="252.3" cy="304" rx="134.5" ry="149.3" fill="url(#lb-body-occlusion)"/>
      
      <g id="ladybug-underside">
        <polygon points="250,161.4 224.3,164.4 199.8,173.4 177.4,188 158.2,207.4 143,231 132.5,257.6 127.2,286 127.2,315.2 132.5,343.6 143,370.2 158.2,393.8 177.4,413.2 199.8,427.8 224.3,436.8 250,439.8 275.7,436.8 300.2,427.8 322.6,413.2 341.8,393.8 357,370.2 367.5,343.6 372.8,315.2 372.8,286 367.5,257.6 357,231 341.8,207.4 322.6,188 300.2,173.4 275.7,164.4" fill="#151D1C"/>
        <polygon points="250,217.4 250,161.4 224.3,164.4 199.8,173.4 177.4,188 158.2,207.4 151.8,217.4" fill="#263130" stroke="#263130" strokeWidth="0.3"/>
        <polygon points="250,217.4 348.2,217.4 341.8,207.4 322.6,188 300.2,173.4 275.7,164.4 250,161.4" fill="#1C2625" stroke="#1C2625" strokeWidth="0.3"/>
        <polygon points="250,267.5 250,217.4 151.8,217.4 143,231 132.5,257.6 130.6,267.5" fill="#202A29" stroke="#202A29" strokeWidth="0.3"/>
        <polygon points="250,217.4 250,267.5 369.4,267.5 367.5,257.6 357,231 348.2,217.4" fill="#192221" stroke="#192221" strokeWidth="0.3"/>
        <polygon points="250,313.1 250,267.5 130.6,267.5 127.2,286 127.2,313.1" fill="#263130" stroke="#263130" strokeWidth="0.3"/>
        <polygon points="250,267.5 250,313.1 372.8,313.1 372.8,286 369.4,267.5" fill="#1C2625" stroke="#1C2625" strokeWidth="0.3"/>
        <polygon points="250,356.5 250,313.1 127.2,313.1 127.2,315.2 132.5,343.6 137.6,356.5" fill="#202A29" stroke="#202A29" strokeWidth="0.3"/>
        <polygon points="250,313.1 250,356.5 362.4,356.5 367.5,343.6 372.8,315.2 372.8,313.1" fill="#192221" stroke="#192221" strokeWidth="0.3"/>
        <polygon points="250,397.5 250,356.5 137.6,356.5 143,370.2 158.2,393.8 161.9,397.5" fill="#263130" stroke="#263130" strokeWidth="0.3"/>
        <polygon points="250,356.5 250,397.5 338.1,397.5 341.8,393.8 357,370.2 362.4,356.5" fill="#1C2625" stroke="#1C2625" strokeWidth="0.3"/>
        <polygon points="250,397.5 161.9,397.5 177.4,413.2 199.8,427.8 224.3,436.8 250,439.8" fill="#202A29" stroke="#202A29" strokeWidth="0.3"/>
        <polygon points="250,397.5 250,439.8 275.7,436.8 300.2,427.8 322.6,413.2 338.1,397.5" fill="#192221" stroke="#192221" strokeWidth="0.3"/>
        <path d="M154.1 217.4L345.9 217.4 M132.9 267.5L367.1 267.5 M129.4 313.1L370.6 313.1 M139.9 356.5L360.1 356.5 M164.2 397.5L335.8 397.5" stroke="#7E8A85" strokeOpacity="0.3" strokeWidth="0.6"/>
        <path d="M250 155.8L250 440.8" stroke="#050807" strokeOpacity="0.5" strokeWidth="0.7"/>
      </g>
      
      <g id="left-wing">
        <g filter="url(#lb-paper-grain)">
          <polygon points="234.7,159.2 196.8,170.8 161.7,199.9 134.2,244.1 124.6,299.5 134.9,354.5 161,399.8 199.1,428.3 236.9,440 248.5,439.9 248.7,374.7 249,304 249.2,233.3 249.4,159.2" fill="#B8402F"/>
          <polygon points="205.5,282.4 233.5,207.3 198.6,211.9" fill="#DF7259" stroke="#DF7259" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="205.5,282.4 198.6,211.9 162.2,260.2" fill="#E1775F" stroke="#E1775F" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="205.5,282.4 162.2,260.2 157.8,329.3" fill="#DC6D54" stroke="#DC6D54" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="205.5,282.4 157.8,329.3 202.9,373.3" fill="#CF563F" stroke="#CF563F" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="205.5,282.4 202.9,373.3 229.8,374.9" fill="#CB4F39" stroke="#CB4F39" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="205.5,282.4 229.8,374.9 228.6,292.3" fill="#CB4E38" stroke="#CB4E38" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="205.5,282.4 228.6,292.3 233.5,207.3" fill="#D7634C" stroke="#D7634C" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="233.5,207.3 249.4,159.2 234.7,159.2" fill="#D45E46" stroke="#D45E46" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="233.5,207.3 234.7,159.2 196.8,170.8 198.6,211.9" fill="#E1775F" stroke="#E1775F" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="198.6,211.9 196.8,170.8 161.7,199.9 162.2,260.2" fill="#E58069" stroke="#E58069" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="162.2,260.2 161.7,199.9 134.2,244.1" fill="#E27A63" stroke="#E27A63" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="162.2,260.2 134.2,244.1 124.6,299.5" fill="#DD6F56" stroke="#DD6F56" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="162.2,260.2 124.6,299.5 134.9,354.5 157.8,329.3" fill="#D9674F" stroke="#D9674F" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="157.8,329.3 134.9,354.5 161,399.8 202.9,373.3" fill="#CA4C36" stroke="#CA4C36" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="202.9,373.3 161,399.8 199.1,428.3" fill="#B73E2E" stroke="#B73E2E" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="202.9,373.3 199.1,428.3 236.9,440" fill="#A93429" stroke="#A93429" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="202.9,373.3 236.9,440 248.5,439.9 229.8,374.9" fill="#A43227" stroke="#A43227" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="229.8,374.9 248.5,439.9 248.7,374.7 249,304 228.6,292.3" fill="#AA3529" stroke="#AA3529" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="228.6,292.3 249,304 249.2,233.3 249.4,159.2 233.5,207.3" fill="#C34733" stroke="#C34733" strokeWidth="0.35" strokeLinejoin="round"/>
          <g className="ladybug-spots">
            <g className="ladybug-spot">
              <polygon points="218.9,254.7 210.4,254.2 203.3,249.7 200.3,242 202.8,234.1 208.7,228.3 216.8,225.3 224.7,228.6 229.7,234.9 231.3,243.2 226.5,250.4" fill="#3E0D09" fillOpacity="0.34"/>
              <polygon points="225.3,229.4 223.6,227.2 215.8,223.9 207.7,226.9 201.8,232.7 200.9,235.4 202.1,247.9 202.3,248.3 209.4,252.8 216.4,253.3" fill="#303D3A" stroke="#303D3A" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="200.9,235.4 199.2,240.6 202.1,247.9" fill="#33403D" stroke="#33403D" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="216.4,253.3 217.9,253.4 225.4,249.1 230.3,241.8 228.7,233.6 225.3,229.4" fill="#293532" stroke="#293532" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="217.9,253.4 209.4,252.8 202.3,248.3 199.2,240.6 201.8,232.7 207.7,226.9 215.8,223.9 223.6,227.2 228.7,233.6 230.3,241.8 225.4,249.1" fill="none" stroke="url(#lb-spot-edge)" strokeWidth="0.9" strokeLinejoin="round"/>
            </g>
            <g className="ladybug-spot">
              <polygon points="185.2,313.3 179.8,323.7 170.3,329.3 159.5,327.4 150.8,319.8 148.8,308 150.6,296.6 157.8,287.9 168.5,286.5 178.7,290.9 183.7,301.6" fill="#3E0D09" fillOpacity="0.34"/>
              <polygon points="158,325.6 158.5,326 160.7,326.4 183.2,304.3 182.7,300.2 177.7,289.5 167.5,285.1 160.6,286" fill="#2E3A37" stroke="#2E3A37" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="160.7,326.4 169.2,327.9 178.8,322.4 184.2,312 183.2,304.3" fill="#212D2B" stroke="#212D2B" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="160.6,286 156.8,286.5 149.6,295.3 147.8,306.7 149.8,318.5 158,325.6" fill="#2A3734" stroke="#2A3734" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="184.2,312 178.8,322.4 169.2,327.9 158.5,326 149.8,318.5 147.8,306.7 149.6,295.3 156.8,286.5 167.5,285.1 177.7,289.5 182.7,300.2" fill="none" stroke="url(#lb-spot-edge)" strokeWidth="0.9" strokeLinejoin="round"/>
            </g>
            <g className="ladybug-spot">
              <polygon points="225.9,368.6 231.1,376.2 232.7,385.3 226.9,392.3 219,396.6 209.3,395.8 202.5,389 198.7,380.6 200.8,371.8 208.2,366.6 217.2,364.9" fill="#3E0D09" fillOpacity="0.34"/>
              <polygon points="202.9,373.3 203.1,368.1 199.9,370.4" fill="#212D2B" stroke="#212D2B" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="202.9,373.3 229.8,374.9 229.6,374.1 224.9,367.2 216.1,363.5 207.1,365.2 203.1,368.1" fill="#1E2927" stroke="#1E2927" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="202.9,373.3 199.9,370.4 199.8,370.5 198.4,376.1" fill="#1C2826" stroke="#1C2826" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="198.4,376.1 197.7,379.3 201.5,387.7 201.9,388.1 202.9,373.3" fill="#151F1D" stroke="#151F1D" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="201.9,388.1 208.3,394.4 213.9,394.9 202.9,373.3" fill="#121A19" stroke="#121A19" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="213.9,394.9 218,395.2 225.9,390.9 231.7,383.9 230.5,377.5 229.8,374.9 202.9,373.3" fill="#111917" stroke="#111917" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="230.5,377.5 230.1,374.9 229.8,374.4 229.8,374.9" fill="#121A19" stroke="#121A19" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="224.9,367.2 230.1,374.9 231.7,383.9 225.9,390.9 218,395.2 208.3,394.4 201.5,387.7 197.7,379.3 199.8,370.5 207.1,365.2 216.1,363.5" fill="none" stroke="url(#lb-spot-edge)" strokeWidth="0.9" strokeLinejoin="round"/>
            </g>
          </g>
          <polygon points="234.7,159.2 196.8,170.8 161.7,199.9 134.2,244.1 124.6,299.5 134.9,354.5 161,399.8 199.1,428.3 236.9,440 248.5,439.9 248.7,374.7 249,304 249.2,233.3 249.4,159.2" fill="url(#lb-wing-sheen)"/>
          <polygon points="234.7,159.2 196.8,170.8 161.7,199.9 134.2,244.1 124.6,299.5 134.9,354.5 161,399.8 199.1,428.3 236.9,440 248.5,439.9 248.7,374.7 249,304 249.2,233.3 249.4,159.2" fill="url(#lb-wing-rim-occlusion)"/>
        </g>
        <g className="ladybug-folds" strokeWidth="0.7" strokeLinecap="round">
          <path d="M205.5 282.4L229.8 374.9" stroke="#3B0C08" strokeOpacity="0.1"/>
          <path d="M161 399.8L202.9 373.3 M236.9 440L202.9 373.3" stroke="#FFD6C6" strokeOpacity="0.2"/>
          <path d="M205.5 282.4L233.5 207.3 M162.2 260.2L157.8 329.3 M205.5 282.4L157.8 329.3 M205.5 282.4L202.9 373.3 M161.7 199.9L162.2 260.2 M124.6 299.5L162.2 260.2 M199.1 428.3L202.9 373.3 M248.5 439.9L229.8 374.9" stroke="#FFD6C6" strokeOpacity="0.3"/>
          <path d="M205.5 282.4L198.6 211.9 M198.6 211.9L162.2 260.2 M205.5 282.4L162.2 260.2 M157.8 329.3L202.9 373.3 M202.9 373.3L229.8 374.9 M229.8 374.9L228.6 292.3 M205.5 282.4L228.6 292.3 M233.5 207.3L228.6 292.3 M249.4 159.2L233.5 207.3 M134.2 244.1L162.2 260.2 M134.9 354.5L157.8 329.3 M249 304L228.6 292.3" stroke="#FFD6C6" strokeOpacity="0.4"/>
          <path d="M233.5 207.3L198.6 211.9 M234.7 159.2L233.5 207.3 M196.8 170.8L198.6 211.9" stroke="#FFD6C6" strokeOpacity="0.5"/>
        </g>
        <polyline points="234.7,159.2 196.8,170.8 161.7,199.9 134.2,244.1 124.6,299.5 134.9,354.5 161,399.8 199.1,428.3 236.9,440 248.5,439.9" stroke="url(#lb-rim-light)" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round"/>
        <polyline points="248.5,439.9 248.7,374.7 249,304 249.2,233.3 249.4,159.2" stroke="#2C0906" strokeOpacity="0.4" strokeWidth="0.8" strokeLinecap="round"/>
      </g>
      
      <g id="right-wing">
        <g filter="url(#lb-paper-grain)">
          <polygon points="265.3,159.2 303.2,170.8 338.3,199.9 365.8,244.1 375.4,299.5 365.1,354.5 339,399.8 300.9,428.3 263.1,440 251.5,439.9 251.3,374.7 251,304 250.8,233.3 250.6,159.2" fill="#B8402F"/>
          <polygon points="301.4,211.9 266.5,207.3 294.5,282.4" fill="#D56049" stroke="#D56049" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="337.8,260.2 301.4,211.9 294.5,282.4" fill="#CB4E37" stroke="#CB4E37" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="342.2,329.3 337.8,260.2 294.5,282.4" fill="#AD372B" stroke="#AD372B" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="297.1,373.3 342.2,329.3 294.5,282.4" fill="#B13A2C" stroke="#B13A2C" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="270.2,374.9 297.1,373.3 294.5,282.4" fill="#BA402F" stroke="#BA402F" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="271.4,292.3 270.2,374.9 294.5,282.4" fill="#B83E2E" stroke="#B83E2E" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="266.5,207.3 271.4,292.3 294.5,282.4" fill="#D96850" stroke="#D96850" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="265.3,159.2 250.6,159.2 266.5,207.3" fill="#E37C66" stroke="#E37C66" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="301.4,211.9 303.2,170.8 265.3,159.2 266.5,207.3" fill="#DA6850" stroke="#DA6850" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="337.8,260.2 338.3,199.9 303.2,170.8 301.4,211.9" fill="#C34733" stroke="#C34733" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="365.8,244.1 338.3,199.9 337.8,260.2" fill="#B73E2E" stroke="#B73E2E" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="375.4,299.5 365.8,244.1 337.8,260.2" fill="#A23127" stroke="#A23127" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="342.2,329.3 365.1,354.5 375.4,299.5 337.8,260.2" fill="#952C23" stroke="#952C23" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="297.1,373.3 339,399.8 365.1,354.5 342.2,329.3" fill="#892820" stroke="#892820" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="300.9,428.3 339,399.8 297.1,373.3" fill="#86271F" stroke="#86271F" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="263.1,440 300.9,428.3 297.1,373.3" fill="#942C23" stroke="#942C23" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="270.2,374.9 251.5,439.9 263.1,440 297.1,373.3" fill="#9F3026" stroke="#9F3026" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="271.4,292.3 251,304 251.3,374.7 251.5,439.9 270.2,374.9" fill="#CA4D37" stroke="#CA4D37" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="266.5,207.3 250.6,159.2 250.8,233.3 251,304 271.4,292.3" fill="#E27A63" stroke="#E27A63" strokeWidth="0.35" strokeLinejoin="round"/>
          <g className="ladybug-spots">
            <g className="ladybug-spot">
              <polygon points="283.1,254.7 291.7,254.2 298.7,249.7 301.8,242 299.3,234.1 293.4,228.3 285.2,225.3 277.4,228.6 272.4,234.9 270.8,243.2 275.6,250.4" fill="#3E0D09" fillOpacity="0.34"/>
              <polygon points="283.6,253.3 290.6,252.8 297.7,248.3 297.9,247.9 299.1,235.4 298.2,232.7 292.3,226.9 284.2,223.9 276.4,227.2 274.7,229.4" fill="#273330" stroke="#273330" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="297.9,247.9 300.8,240.6 299.1,235.4" fill="#1D2926" stroke="#1D2926" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="274.7,229.4 271.3,233.6 269.7,241.8 274.6,249.1 282.1,253.4 283.6,253.3" fill="#2B3735" stroke="#2B3735" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="282.1,253.4 290.6,252.8 297.7,248.3 300.8,240.6 298.2,232.7 292.3,226.9 284.2,223.9 276.4,227.2 271.3,233.6 269.7,241.8 274.6,249.1" fill="none" stroke="url(#lb-spot-edge)" strokeWidth="0.9" strokeLinejoin="round"/>
            </g>
            <g className="ladybug-spot">
              <polygon points="316.9,313.3 322.2,323.7 331.8,329.3 342.5,327.4 351.2,319.8 353.2,308 351.5,296.6 344.2,287.9 333.5,286.5 323.4,290.9 318.3,301.6" fill="#3E0D09" fillOpacity="0.34"/>
              <polygon points="339.4,286 332.5,285.1 322.3,289.5 317.3,300.2 316.8,304.3 339.3,326.4 341.5,326 342,325.6" fill="#131C1A" stroke="#131C1A" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="316.8,304.3 315.8,312 321.2,322.4 330.8,327.9 339.3,326.4" fill="#141D1B" stroke="#141D1B" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="342,325.6 350.2,318.5 352.2,306.7 350.4,295.3 343.2,286.5 339.4,286" fill="#0E1514" stroke="#0E1514" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="315.8,312 321.2,322.4 330.8,327.9 341.5,326 350.2,318.5 352.2,306.7 350.4,295.3 343.2,286.5 332.5,285.1 322.3,289.5 317.3,300.2" fill="none" stroke="url(#lb-spot-edge)" strokeWidth="0.9" strokeLinejoin="round"/>
            </g>
            <g className="ladybug-spot">
              <polygon points="276.1,368.6 270.9,376.2 269.4,385.3 275.1,392.3 283,396.6 292.8,395.8 299.5,389 303.3,380.6 301.2,371.8 293.9,366.6 284.9,364.9" fill="#3E0D09" fillOpacity="0.34"/>
              <polygon points="300.1,370.4 296.9,368.1 297.1,373.3" fill="#141D1B" stroke="#141D1B" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="297.1,373.3 296.9,368.1 292.9,365.2 283.9,363.5 275.1,367.2 270.4,374.1 270.2,374.9" fill="#16201E" stroke="#16201E" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="301.6,376.1 300.2,370.5 300.1,370.4 297.1,373.3" fill="#0D1312" stroke="#0D1312" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="297.1,373.3 298.1,388.1 298.5,387.7 302.3,379.3 301.6,376.1" fill="#0C1211" stroke="#0C1211" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="297.1,373.3 286.1,394.9 291.7,394.4 298.1,388.1" fill="#0E1514" stroke="#0E1514" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="269.5,377.5 268.3,383.9 274.1,390.9 282,395.2 286.1,394.9 297.1,373.3 270.2,374.9" fill="#101817" stroke="#101817" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="270.2,374.9 270.2,374.4 269.9,374.9 269.5,377.5" fill="#1D2826" stroke="#1D2826" strokeWidth="0.3" strokeLinejoin="round"/>
              <polygon points="275.1,367.2 269.9,374.9 268.3,383.9 274.1,390.9 282,395.2 291.7,394.4 298.5,387.7 302.3,379.3 300.2,370.5 292.9,365.2 283.9,363.5" fill="none" stroke="url(#lb-spot-edge)" strokeWidth="0.9" strokeLinejoin="round"/>
            </g>
          </g>
          <polygon points="265.3,159.2 303.2,170.8 338.3,199.9 365.8,244.1 375.4,299.5 365.1,354.5 339,399.8 300.9,428.3 263.1,440 251.5,439.9 251.3,374.7 251,304 250.8,233.3 250.6,159.2" fill="url(#lb-wing-sheen)"/>
          <polygon points="265.3,159.2 303.2,170.8 338.3,199.9 365.8,244.1 375.4,299.5 365.1,354.5 339,399.8 300.9,428.3 263.1,440 251.5,439.9 251.3,374.7 251,304 250.8,233.3 250.6,159.2" fill="url(#lb-wing-rim-occlusion)"/>
        </g>
        <g className="ladybug-folds" strokeWidth="0.7" strokeLinecap="round">
          <path d="M294.5 282.4L270.2 374.9" stroke="#3B0C08" strokeOpacity="0.1"/>
          <path d="M338.3 199.9L337.8 260.2" stroke="#3B0C08" strokeOpacity="0.3"/>
          <path d="M337.8 260.2L342.2 329.3 M294.5 282.4L342.2 329.3 M294.5 282.4L297.1 373.3 M375.4 299.5L337.8 260.2 M339 399.8L297.1 373.3 M300.9 428.3L297.1 373.3 M263.1 440L297.1 373.3" stroke="#FFD6C6" strokeOpacity="0.2"/>
          <path d="M294.5 282.4L266.5 207.3 M294.5 282.4L301.4 211.9 M301.4 211.9L337.8 260.2 M294.5 282.4L337.8 260.2 M342.2 329.3L297.1 373.3 M297.1 373.3L270.2 374.9 M365.8 244.1L337.8 260.2 M365.1 354.5L342.2 329.3" stroke="#FFD6C6" strokeOpacity="0.3"/>
          <path d="M266.5 207.3L301.4 211.9 M270.2 374.9L271.4 292.3 M294.5 282.4L271.4 292.3 M303.2 170.8L301.4 211.9 M251.5 439.9L270.2 374.9" stroke="#FFD6C6" strokeOpacity="0.4"/>
          <path d="M266.5 207.3L271.4 292.3 M250.6 159.2L266.5 207.3 M265.3 159.2L266.5 207.3 M251 304L271.4 292.3" stroke="#FFD6C6" strokeOpacity="0.5"/>
        </g>
        <polyline points="265.3,159.2 303.2,170.8 338.3,199.9 365.8,244.1 375.4,299.5 365.1,354.5 339,399.8 300.9,428.3 263.1,440 251.5,439.9" stroke="url(#lb-rim-light)" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round"/>
        <polyline points="251.5,439.9 251.3,374.7 251,304 250.8,233.3 250.6,159.2" stroke="#F3A58F" strokeOpacity="0.6" strokeWidth="0.8" strokeLinecap="round"/>
      </g>
      <g id="ladybug-thorax-shadow" filter="url(#lb-soft-blur)">
        <polyline points="168.1,206.4 205.8,213.8 252.5,217.3 299.2,213.8 336.9,206.4" stroke="#2A0704" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="176.6,165.3 192.5,153.3 216.5,145.9 250.7,143.1 284.9,145.9 308.8,153.3 324.8,165.3" stroke="#030505" strokeOpacity="0.6" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <g id="ladybug-pronotum">
        <g filter="url(#lb-paper-grain)">
          <polygon points="165.6,202.6 166.8,184.3 175.9,166.7 191.9,154.7 215.8,147.3 250,144.4 284.2,147.3 308.1,154.7 324.1,166.7 333.2,184.3 334.4,202.6 296.7,210 250,213.4 203.3,210" fill="#1F2A28"/>
          <polygon points="250,179.8 250,160.4 215.8,147.3 191.9,154.7" fill="#333F3C" stroke="#333F3C" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="250,160.4 250,144.4 215.8,147.3" fill="#36423F" stroke="#36423F" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="250,179.8 191.9,154.7 175.9,166.7" fill="#333E3C" stroke="#333E3C" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="250,179.8 175.9,166.7 166.8,184.3 165.6,202.6" fill="#263130" stroke="#263130" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="250,179.8 165.6,202.6 203.3,210" fill="#2F3B38" stroke="#2F3B38" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="250,179.8 203.3,210 250,213.4" fill="#202B2A" stroke="#202B2A" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="250,179.8 250,160.4 284.2,147.3 308.1,154.7" fill="#293533" stroke="#293533" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="250,160.4 284.2,147.3 250,144.4" fill="#323E3B" stroke="#323E3B" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="250,179.8 308.1,154.7 324.1,166.7" fill="#2B3634" stroke="#2B3634" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="250,179.8 324.1,166.7 333.2,184.3 334.4,202.6" fill="#1E2827" stroke="#1E2827" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="250,179.8 334.4,202.6 296.7,210" fill="#202B2A" stroke="#202B2A" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="250,179.8 296.7,210 250,213.4" fill="#1E2827" stroke="#1E2827" strokeWidth="0.35" strokeLinejoin="round"/>
          <polygon points="207.1,161.2 207.2,160.9 204.4,151.3 193.7,155.5" fill="#E8DFCD" stroke="#E8DFCD" strokeWidth="0.3" strokeLinejoin="round"/>
          <polygon points="193.7,155.5 188.4,157.5 178,167 200.4,171 207.1,161.2" fill="#E7DECD" stroke="#E7DECD" strokeWidth="0.3" strokeLinejoin="round"/>
          <polygon points="178,167 175.3,169.5 171.3,187.7 181.6,189.4 196.4,176.9 200.4,171" fill="#DED3BF" stroke="#DED3BF" strokeWidth="0.3" strokeLinejoin="round"/>
          <polygon points="306.3,155.5 295.6,151.3 292.8,160.9 292.9,161.2" fill="#E0D7C3" stroke="#E0D7C3" strokeWidth="0.3" strokeLinejoin="round"/>
          <polygon points="292.9,161.2 299.6,171 322,167 311.6,157.5 306.3,155.5" fill="#E1D8C4" stroke="#E1D8C4" strokeWidth="0.3" strokeLinejoin="round"/>
          <polygon points="299.6,171 303.6,176.9 318.4,189.4 328.7,187.7 324.7,169.5 322,167" fill="#D2C7B1" stroke="#D2C7B1" strokeWidth="0.3" strokeLinejoin="round"/>
          <polygon points="165.6,202.6 166.8,184.3 175.9,166.7 191.9,154.7 215.8,147.3 250,144.4 284.2,147.3 308.1,154.7 324.1,166.7 333.2,184.3 334.4,202.6 296.7,210 250,213.4 203.3,210" fill="url(#lb-charcoal-sheen)"/>
        </g>
        <path d="M250 179.8L250 160.4 M215.8 147.3L250 160.4 M250 144.4L250 160.4 M175.9 166.7L250 179.8 M165.6 202.6L250 179.8 M203.3 210L250 179.8 M250 213.4L250 179.8 M284.2 147.3L250 160.4 M324.1 166.7L250 179.8 M334.4 202.6L250 179.8 M296.7 210L250 179.8" stroke="#A9B3AE" strokeOpacity="0.3" strokeWidth="0.6" strokeLinecap="round"/>
        <path d="M191.9 154.7L250 179.8 M308.1 154.7L250 179.8" stroke="#050807" strokeOpacity="0.45" strokeWidth="0.6" strokeLinecap="round"/>
        <polyline points="166.8,184.3 175.9,166.7 191.9,154.7 215.8,147.3 250,144.4 284.2,147.3 308.1,154.7" stroke="#7E8A85" strokeOpacity="0.42" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </g>
  </g>
    </svg>
  );
}

export function OrigamiBeetleSvg({ className = "" }: SpecimenSvgProps) {
  return (
    <svg
      viewBox="0 0 500 500"
      role="img"
      aria-label="Origami emerald beetle specimen"
      className={className}
    >
<title id="ob-title">Origami beetle specimen</title>
  <desc id="ob-desc">A folded-paper beetle in deep emerald and forest green, seen from above as if pinned to a corkboard: faceted wing covers with a central seam, a shield-shaped pronotum with a thin antique-brass crease, a small dark head with mandibles, two segmented antennae and six articulated legs, lit softly from the upper left.</desc>
  <defs>
    
    <radialGradient id="ob-dome-light" gradientUnits="userSpaceOnUse" cx="200" cy="230" r="250">
      <stop offset="0" stopColor="#b9e0c9" stopOpacity="0.14"/>
      <stop offset="0.42" stopColor="#164B3C" stopOpacity="0"/>
      <stop offset="1" stopColor="#03100b" stopOpacity="0.42"/>
    </radialGradient>
    <radialGradient id="ob-head-light" gradientUnits="userSpaceOnUse" cx="238" cy="112" r="44">
      <stop offset="0" stopColor="#a8cdb9" stopOpacity="0.12"/>
      <stop offset="1" stopColor="#000" stopOpacity="0.28"/>
    </radialGradient>
    
    <linearGradient id="ob-brass-fade" gradientUnits="userSpaceOnUse" x1="0" y1="214" x2="0" y2="285">
      <stop offset="0" stopColor="#c8a663" stopOpacity="0.85"/>
      <stop offset="1" stopColor="#B8924A" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id="ob-brass-crease" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="214">
      <stop offset="0" stopColor="#B8924A" stopOpacity="0"/>
      <stop offset="0.25" stopColor="#c9a766" stopOpacity="0.95"/>
      <stop offset="0.8" stopColor="#B8924A" stopOpacity="0.9"/>
      <stop offset="1" stopColor="#8d6c34" stopOpacity="0.2"/>
    </linearGradient>
    
    <filter id="ob-paper" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="11" result="noise"/>
      <feColorMatrix in="noise" type="matrix" values="0.5 0 0 0 0.75  0.5 0 0 0 0.75  0.5 0 0 0 0.75  0 0 0 0 1" result="grain"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.02 0.35" numOctaves="2" seed="4" result="fibreNoise"/>
      <feColorMatrix in="fibreNoise" type="matrix" values="0.5 0 0 0 0.75  0.5 0 0 0 0.75  0.5 0 0 0 0.75  0 0 0 0 1" result="fibre"/>
      <feComposite in="SourceGraphic" in2="grain" operator="arithmetic" k1="0.7" k2="0.3" k3="0" k4="0" result="grained"/>
      <feComposite in="grained" in2="fibre" operator="arithmetic" k1="0.4" k2="0.6" k3="0" k4="0"/>
    </filter>
    <filter id="ob-blur-ambient" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="9"/>
    </filter>
    <filter id="ob-blur-contact" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="ob-blur-fine" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.4"/>
    </filter>
    <filter id="ob-blur-step" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="2.8"/>
    </filter>
  </defs>

  
  <g id="beetle-shadow" className="beetle-shadow" aria-hidden="true">
    <path className="beetle-shadow__ambient" d="M246 114 L237 124 L228 134 L228 146 L219 155 L203 168 L191 187 L184 209 L182 235 L170.9 250 L162.9 291 L164.9 335 L174.9 375 L192.9 409 L215.9 434 L238.9 451 L259 461 L279.1 451 L302.1 434 L325.1 409 L343.1 375 L353.1 335 L355.1 291 L347.1 250 L336 235 L334 209 L327 187 L315 168 L299 155 L290 146 L290 134 L281 124 L272 114Z" fill="#170f08" fillOpacity="0.42" filter="url(#ob-blur-ambient)"/>
    <path className="beetle-shadow__contact" d="M240 106 L231 116 L222 126 L222 138 L213 147 L197 160 L185 179 L178 201 L176 227 L164.9 242 L156.9 283 L158.9 327 L168.9 367 L186.9 401 L209.9 426 L232.9 443 L253 453 L273.1 443 L296.1 426 L319.1 401 L337.1 367 L347.1 327 L349.1 283 L341.1 242 L330 227 L328 201 L321 179 L309 160 L293 147 L284 138 L284 126 L275 116 L266 106Z" fill="#170f08" fillOpacity="0.5" filter="url(#ob-blur-contact)"/>
    <path className="beetle-shadow__legs" d="M216.6 192.1 L191.2 181 L164 169.4 L161.2 165.2 L148.9 142.8 L140.8 122.4 L140.7 117.4 L136.7 108.8 L133.3 99.7 L130.1 91.6 L128.1 85.2 M215.1 239.8 L181.4 239.3 L135.7 242.6 L132.1 243.6 L112.3 261.2 L94.1 280.5 L91.8 281.2 L87 288.3 L82.5 294.5 L78.3 301.4 L75.4 306.9 M216.6 284.3 L180.5 303 L140.9 325.3 L138.4 327.7 L123.8 358.9 L113.9 391.7 L112.6 393.8 L109.3 401.7 L106.2 410.9 L104.1 419.4 L101.9 426.2 M303.5 191.8 L326.6 180.4 L351.3 169.2 L353.5 165 L362.2 142 L368.1 121.6 L367.5 117.9 L369.1 108.7 L370.8 99.7 L372.5 91.9 L374 84.8 M305.5 240 L337.4 238.5 L379.4 242.7 L380.7 244.6 L398.7 261.5 L414.5 279 L415.2 281.5 L418.3 287.7 L421.4 294.2 L424.7 301 L426.7 306.9 M302.7 284.4 L337 302.4 L374.5 326 L375.3 328.3 L387.5 358.9 L396.2 391.7 L395.1 393.9 L396.4 402.4 L397.8 410.2 L399 419.5 L399.8 425.7" fill="none" stroke="#170f08" strokeOpacity="0.34" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" filter="url(#ob-blur-fine)"/>
    <path className="beetle-shadow__antennae" d="M244.6 118.8 L235.5 106.3 L227.3 94.9 L217.1 84.2 L205.4 74.9 L192.1 66.7 L178.1 61.4 L164.5 57 L150.8 55.7 L137.3 56.4 L126.6 59 M269.6 119.3 L278 106.5 L287.3 95.2 L297.2 85 L308.8 75.5 L321.9 66.9 L335.4 61.5 L349.2 56.8 L363.4 55.9 L376.8 56.3 L387.2 59" fill="none" stroke="#170f08" strokeOpacity="0.16" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" filter="url(#ob-blur-fine)"/>
    <ellipse className="beetle-shadow__foot" cx="129.9" cy="91.4" rx="4.2" ry="2.4" fill="#170f08" fillOpacity="0.45" filter="url(#ob-blur-fine)"/>
    <ellipse className="beetle-shadow__foot" cx="78" cy="301.2" rx="4.2" ry="2.4" fill="#170f08" fillOpacity="0.45" filter="url(#ob-blur-fine)"/>
    <ellipse className="beetle-shadow__foot" cx="103.9" cy="419.2" rx="4.2" ry="2.4" fill="#170f08" fillOpacity="0.45" filter="url(#ob-blur-fine)"/>
    <ellipse className="beetle-shadow__foot" cx="372.3" cy="91.8" rx="4.2" ry="2.4" fill="#170f08" fillOpacity="0.45" filter="url(#ob-blur-fine)"/>
    <ellipse className="beetle-shadow__foot" cx="424.4" cy="300.8" rx="4.2" ry="2.4" fill="#170f08" fillOpacity="0.45" filter="url(#ob-blur-fine)"/>
    <ellipse className="beetle-shadow__foot" cx="398.7" cy="419.3" rx="4.2" ry="2.4" fill="#170f08" fillOpacity="0.45" filter="url(#ob-blur-fine)"/>
  </g>

  
  <g id="beetle-body" className="beetle-body" filter="url(#ob-paper)">
    
    <g id="beetle-underbody" className="beetle-underbody">
      <path d="M238.4 104.6 L229.4 114.6 L220.4 124.6 L220.4 136.6 L211.4 145.6 L195.4 158.6 L183.4 177.6 L176.4 199.6 L174.4 225.6 L163.3 240.6 L155.3 281.6 L157.3 325.6 L167.3 365.6 L185.3 399.6 L208.3 424.6 L231.3 441.6 L251.4 451.6 L271.5 441.6 L294.5 424.6 L317.5 399.6 L335.5 365.6 L345.5 325.6 L347.5 281.6 L339.5 240.6 L328.4 225.6 L326.4 199.6 L319.4 177.6 L307.4 158.6 L291.4 145.6 L282.4 136.6 L282.4 124.6 L273.4 114.6 L264.4 104.6Z" fill="#0e1915"/>
      <path d="M250 150 L250 444" stroke="#0a1410" strokeWidth="3"/>
    </g>

    <g id="beetle-legs" className="beetle-legs" strokeLinejoin="round">
      <g id="beetle-leg-left-front" className="beetle-leg beetle-leg--left beetle-leg--front">
        
        <polygon points="206.6,179.9 182.3,170.2 184,166 207.6,177.4" fill="#1b2c26"/>
        <polygon points="206.6,179.9 205.6,182.5 180.6,174.5 182.3,170.2" fill="#0d1714"/>
        <polygon points="182.3,170.2 156.3,159.9 157.4,157.1 184,166" fill="#1a2a24"/>
        <polygon points="182.3,170.2 180.6,174.5 155.2,162.7 156.3,159.9" fill="#0d1714"/>
        <polygon points="152,158.5 155.4,155.1 158.8,158.5 155.4,161.9" fill="#121d19"/>
        
        <polygon points="154.5,157.1 143.2,135.9 145.5,134.9 157,155.7" fill="#0d1714"/>
        <polygon points="154.5,157.1 152.1,158.4 141,136.9 143.2,135.9" fill="#14221d"/>
        <polygon points="143.2,135.9 136.2,116.8 138.1,116.1 145.5,134.9" fill="#0d1714"/>
        <polygon points="143.2,135.9 141,136.9 134.3,117.5 136.2,116.8" fill="#182621"/>
        <polygon points="138.7,119 139.6,113.9 137.7,116.9" fill="#16231f"/>
        <polygon points="135.7,120.1 131.7,116.8 135.1,117.8" fill="#16231f"/>
        <polygon points="143.7,132.5 145.5,128.8 142.4,129.1" fill="#1b2a24"/>
        <polygon points="141.2,125.8 143,122.1 140,122.4" fill="#1b2a24"/>
        
        <polygon points="136.8,112.4 134,105.7 135.7,105 137.5,112.1" fill="#0d1714"/>
        <polygon points="136.8,112.4 136,112.7 132.3,106.4 134,105.7" fill="#172621"/>
        <polygon points="133.7,104.8 131.4,97.7 133,97.1 134.6,104.5" fill="#0d1714"/>
        <polygon points="133.7,104.8 132.7,105.1 129.7,98.2 131.4,97.7" fill="#192822"/>
        <polygon points="131,96.7 128.9,90.3 130.4,89.8 132,96.4" fill="#0d1714"/>
        <polygon points="131,96.7 130.1,97 127.3,90.9 128.9,90.3" fill="#182721"/>
        <polygon points="128.6,89.4 127.3,84.4 128.7,84.1 129.4,89.1" fill="#0d1714"/>
        <polygon points="128.6,89.4 127.7,89.6 125.9,84.8 127.3,84.4" fill="#1b2b24"/>
        <path d="M127.1 84Q128.3 79.9 127 78.6 M127.1 84Q124.1 81 124.6 79.2" fill="none" stroke="#111b18" strokeWidth="0.9" strokeLinecap="round"/>
      </g>
      <g id="beetle-leg-left-middle" className="beetle-leg beetle-leg--left beetle-leg--middle">
        
        <polygon points="205.1,227.6 172.6,228.5 172.2,223.8 205,224.9" fill="#273d32"/>
        <polygon points="205.1,227.6 205.2,230.3 172.9,233.2 172.6,228.5" fill="#0d1714"/>
        <polygon points="172.6,228.5 128,233.2 127.6,230.2 172.2,223.8" fill="#293f34"/>
        <polygon points="172.6,228.5 172.9,233.2 128.3,236.2 128,233.2" fill="#0d1714"/>
        <polygon points="123.3,234.3 126.7,230.9 130.1,234.3 126.7,237.7" fill="#121d19"/>
        
        <polygon points="125.5,235.5 106.6,254.3 104.8,252.7 123.5,233.5" fill="#30493c"/>
        <polygon points="125.5,235.5 127.5,237.5 108.4,256 106.6,254.3" fill="#0d1714"/>
        <polygon points="106.6,254.3 89.5,274.8 87.9,273.6 104.8,252.7" fill="#2f483b"/>
        <polygon points="106.6,254.3 108.4,256 91,276.1 89.5,274.8" fill="#0d1714"/>
        <polygon points="90.2,271.5 85.3,273.3 88.8,273.5" fill="#16231f"/>
        <polygon points="92.6,273.6 91.7,278.7 90.9,275.3" fill="#16231f"/>
        
        <polygon points="87.8,277.1 84.3,284.3 82.7,283.5 87.1,276.8" fill="#2d4539"/>
        <polygon points="87.8,277.1 88.6,277.5 86,285.1 84.3,284.3" fill="#0d1714"/>
        <polygon points="83.9,285.2 80.6,291.5 79,290.7 83,284.7" fill="#2e473a"/>
        <polygon points="83.9,285.2 84.8,285.7 82.2,292.3 80.6,291.5" fill="#0d1714"/>
        <polygon points="80.2,292.4 77,299.2 75.5,298.5 79.3,292" fill="#2d4539"/>
        <polygon points="80.2,292.4 81,292.8 78.5,299.9 77,299.2" fill="#0d1714"/>
        <polygon points="76.6,300.1 74.6,305.2 73.2,304.7 75.8,299.8" fill="#2b4337"/>
        <polygon points="76.6,300.1 77.5,300.4 75.9,305.8 74.6,305.2" fill="#0d1714"/>
        <path d="M74.4 305.7Q71 308.2 71.4 310.1 M74.4 305.7Q75.1 309.9 73.6 311" fill="none" stroke="#111b18" strokeWidth="0.9" strokeLinecap="round"/>
      </g>
      <g id="beetle-leg-left-hind" className="beetle-leg beetle-leg--left beetle-leg--hind">
        
        <polygon points="206.6,272.1 171.6,292.3 169.1,288 205.2,269.7" fill="#30493c"/>
        <polygon points="206.6,272.1 208,274.6 174.1,296.5 171.6,292.3" fill="#0d1714"/>
        <polygon points="171.6,292.3 133.1,315.9 131.5,313.2 169.1,288" fill="#30493c"/>
        <polygon points="171.6,292.3 174.1,296.5 134.8,318.5 133.1,315.9" fill="#0d1714"/>
        <polygon points="129,317.7 132.4,314.3 135.8,317.7 132.4,321.1" fill="#121d19"/>
        
        <polygon points="131.7,319.6 118.2,352.1 115.8,351.2 129,318.5" fill="#2b4237"/>
        <polygon points="131.7,319.6 134.4,320.7 120.6,352.9 118.2,352.1" fill="#0d1714"/>
        <polygon points="118.2,352.1 109.2,386 107.2,385.5 115.8,351.2" fill="#293f34"/>
        <polygon points="118.2,352.1 120.6,352.9 111.2,386.6 109.2,386" fill="#0d1714"/>
        <polygon points="108.4,382.7 104.8,386.4 108,385.1" fill="#16231f"/>
        <polygon points="111.5,383.5 112.9,388.6 110.7,385.8" fill="#16231f"/>
        
        <polygon points="108.7,389.7 106.5,397.7 104.7,397.2 108,389.5" fill="#283f34"/>
        <polygon points="108.7,389.7 109.5,389.9 108.3,398.2 106.5,397.7" fill="#0d1714"/>
        <polygon points="106.3,398.7 104.2,407.8 102.5,407.4 105.3,398.5" fill="#263c32"/>
        <polygon points="106.3,398.7 107.3,398.9 105.9,408.2 104.2,407.8" fill="#0d1714"/>
        <polygon points="104.1,408.8 102.8,417.1 101.1,416.9 103.1,408.7" fill="#263b31"/>
        <polygon points="104.1,408.8 105,409 104.4,417.4 102.8,417.1" fill="#0d1714"/>
        <polygon points="102.6,418.1 101.1,424.5 99.6,424.2 101.7,417.9" fill="#294035"/>
        <polygon points="102.6,418.1 103.5,418.3 102.5,424.8 101.1,424.5" fill="#0d1714"/>
        <path d="M100.9 425Q98 428 98.6 429.8 M100.9 425Q102.3 429 100.9 430.3" fill="none" stroke="#111b18" strokeWidth="0.9" strokeLinecap="round"/>
      </g>
      <g id="beetle-leg-right-front" className="beetle-leg beetle-leg--right beetle-leg--front">
        
        <polygon points="293.5,179.6 317.7,169.6 319.5,173.8 294.6,182.1" fill="#0d1714"/>
        <polygon points="293.5,179.6 292.5,177.2 316,165.3 317.7,169.6" fill="#2e463a"/>
        <polygon points="317.7,169.6 343.6,159.7 344.6,162.5 319.5,173.8" fill="#0d1714"/>
        <polygon points="317.7,169.6 316,165.3 342.5,156.9 343.6,159.7" fill="#2f483b"/>
        <polygon points="341.8,158.3 345.2,154.9 348.6,158.3 345.2,161.7" fill="#121d19"/>
        
        <polygon points="346.9,156.9 356.6,135.1 358.9,136 349.4,158" fill="#0d1714"/>
        <polygon points="346.9,156.9 344.3,155.8 354.3,134.2 356.6,135.1" fill="#2d4539"/>
        <polygon points="356.6,135.1 363.4,115.9 365.3,116.6 358.9,136" fill="#0d1714"/>
        <polygon points="356.6,135.1 354.3,134.2 361.5,115.3 363.4,115.9" fill="#2c4438"/>
        <polygon points="363.9,119.3 367.9,115.9 364.5,117" fill="#16231f"/>
        <polygon points="360.9,118.2 359.9,113.1 361.9,116" fill="#16231f"/>
        <polygon points="356.1,131.7 354.2,128 357.3,128.3" fill="#1b2a24"/>
        <polygon points="358.5,125 356.6,121.3 359.7,121.6" fill="#1b2a24"/>
        
        <polygon points="363.9,112.9 366.1,105.7 367.8,106.2 364.7,113.1" fill="#0d1714"/>
        <polygon points="363.9,112.9 363.2,112.6 364.3,105.2 366.1,105.7" fill="#2a4135"/>
        <polygon points="366.3,104.7 368.5,97.6 370.2,98.1 367.3,105" fill="#0d1714"/>
        <polygon points="366.3,104.7 365.4,104.4 366.8,97.1 368.5,97.6" fill="#2b4237"/>
        <polygon points="368.8,96.6 370.9,90.7 372.5,91.2 369.7,96.9" fill="#0d1714"/>
        <polygon points="368.8,96.6 367.9,96.3 369.3,90.1 370.9,90.7" fill="#2b4236"/>
        <polygon points="371.2,89.7 372.9,84.1 374.3,84.5 372.1,90" fill="#0d1714"/>
        <polygon points="371.2,89.7 370.3,89.4 371.5,83.7 372.9,84.1" fill="#283f34"/>
        <path d="M373 83.6Q376.1 80.8 375.6 79 M373 83.6Q371.9 79.6 373.3 78.3" fill="none" stroke="#111b18" strokeWidth="0.9" strokeLinecap="round"/>
      </g>
      <g id="beetle-leg-right-middle" className="beetle-leg beetle-leg--right beetle-leg--middle">
        
        <polygon points="295.5,227.8 328.6,227.7 328.3,232.4 295.5,230.5" fill="#0d1714"/>
        <polygon points="295.5,227.8 295.5,225.1 328.9,223 328.6,227.7" fill="#263b31"/>
        <polygon points="328.6,227.7 371.7,233.2 371.3,236.2 328.3,232.4" fill="#0d1714"/>
        <polygon points="328.6,227.7 328.9,223 372.1,230.3 371.7,233.2" fill="#21342c"/>
        <polygon points="369.5,234.8 372.9,231.4 376.3,234.8 372.9,238.2" fill="#121d19"/>
        
        <polygon points="374.1,236.5 393.1,254.7 391.3,256.4 372.1,238.5" fill="#0f1a16"/>
        <polygon points="374.1,236.5 376,234.4 394.9,253 393.1,254.7" fill="#121e1a"/>
        <polygon points="393.1,254.7 409.8,273.4 408.3,274.7 391.3,256.4" fill="#101b17"/>
        <polygon points="393.1,254.7 394.9,253 411.3,272 409.8,273.4" fill="#101b17"/>
        <polygon points="406.6,272.2 407.7,277.3 408.4,273.8" fill="#16231f"/>
        <polygon points="409,270 413.9,271.7 410.4,272" fill="#16231f"/>
        
        <polygon points="411.7,277.4 415.2,283.8 413.6,284.7 411,277.8" fill="#15231e"/>
        <polygon points="411.7,277.4 412.4,277 416.8,282.9 415.2,283.8" fill="#0d1714"/>
        <polygon points="415.7,284.7 419.1,291.2 417.5,292 414.8,285.1" fill="#14221d"/>
        <polygon points="415.7,284.7 416.6,284.2 420.6,290.4 419.1,291.2" fill="#0d1714"/>
        <polygon points="419.5,292.1 423,298.8 421.5,299.6 418.7,292.6" fill="#14221d"/>
        <polygon points="419.5,292.1 420.4,291.7 424.4,298 423,298.8" fill="#0d1714"/>
        <polygon points="423.4,299.7 425.6,305.2 424.2,305.7 422.5,300" fill="#172620"/>
        <polygon points="423.4,299.7 424.2,299.4 426.9,304.7 425.6,305.2" fill="#0d1714"/>
        <path d="M425.7 305.7Q425 309.8 426.5 311 M425.7 305.7Q429.1 308.2 428.8 310.1" fill="none" stroke="#111b18" strokeWidth="0.9" strokeLinecap="round"/>
      </g>
      <g id="beetle-leg-right-hind" className="beetle-leg beetle-leg--right beetle-leg--hind">
        
        <polygon points="292.7,272.2 328.1,291.6 325.6,295.8 291.3,274.6" fill="#0d1714"/>
        <polygon points="292.7,272.2 294,269.7 330.6,287.4 328.1,291.6" fill="#192822"/>
        <polygon points="328.1,291.6 366.8,316.6 365.1,319.2 325.6,295.8" fill="#0d1714"/>
        <polygon points="328.1,291.6 330.6,287.4 368.5,314 366.8,316.6" fill="#172520"/>
        <polygon points="364.3,318.3 367.7,314.9 371.1,318.3 367.7,321.7" fill="#121d19"/>
        
        <polygon points="368.6,320.1 381.8,352.1 379.4,352.9 366,321.2" fill="#172520"/>
        <polygon points="368.6,320.1 371.3,319 384.2,351.2 381.8,352.1" fill="#0d1714"/>
        <polygon points="381.8,352.1 391.5,386 389.5,386.6 379.4,352.9" fill="#192923"/>
        <polygon points="381.8,352.1 384.2,351.2 393.6,385.4 391.5,386" fill="#0d1714"/>
        <polygon points="389.2,383.5 387.9,388.6 390,385.8" fill="#16231f"/>
        <polygon points="392.3,382.7 396,386.3 392.7,385" fill="#16231f"/>
        
        <polygon points="391.5,389.8 393.4,398.4 391.6,398.8 390.7,390" fill="#1b2b25"/>
        <polygon points="391.5,389.8 392.3,389.7 395.2,398 393.4,398.4" fill="#0d1714"/>
        <polygon points="393.6,399.4 395.6,407.1 393.9,407.6 392.6,399.6" fill="#1b2b25"/>
        <polygon points="393.6,399.4 394.6,399.1 397.2,406.7 395.6,407.1" fill="#0d1714"/>
        <polygon points="395.8,408.1 397.4,417.2 395.8,417.5 394.8,408.3" fill="#1c2d26"/>
        <polygon points="395.8,408.1 396.7,407.9 399.1,416.9 397.4,417.2" fill="#0d1714"/>
        <polygon points="397.6,418.2 398.7,424 397.3,424.3 396.7,418.4" fill="#1c2d26"/>
        <polygon points="397.6,418.2 398.5,418 400.1,423.8 398.7,424" fill="#0d1714"/>
        <path d="M398.8 424.5Q397.3 428.5 398.6 429.9 M398.8 424.5Q401.6 427.7 400.9 429.4" fill="none" stroke="#111b18" strokeWidth="0.9" strokeLinecap="round"/>
      </g>
    </g>

    <g id="beetle-head" className="beetle-head">
      
      <polygon points="243,105 238.5,99.5 240.6,98.6 244.9,103.4" fill="#111d19"/>
      <polygon points="243,105 241.1,106.6 236.4,100.4 238.5,99.5" fill="#121e1a"/>
      <polygon points="238.5,99.5 237.8,93.5 239.6,93.9 240.6,98.6" fill="#0c1714"/>
      <polygon points="238.5,99.5 236.4,100.4 236,93.1 237.8,93.5" fill="#1b2925"/>
      <polygon points="237.8,93.5 240.5,89 241.1,89.9 239.6,93.9" fill="#0c1714"/>
      <polygon points="237.8,93.5 236,93.1 239.9,88.1 240.5,89" fill="#2d443a"/>
      <polygon points="240.5,89 244.5,88.5 244.5,88.7 241.1,89.9" fill="#0c1714"/>
      <polygon points="240.5,89 239.9,88.1 244.5,88.3 244.5,88.5" fill="#293e35"/>
      <polygon points="257,105 261.5,99.5 263.6,100.4 258.9,106.6" fill="#0c1714"/>
      <polygon points="257,105 255.1,103.4 259.4,98.6 261.5,99.5" fill="#2d443a"/>
      <polygon points="261.5,99.5 262.2,93.5 264,93.1 263.6,100.4" fill="#0c1714"/>
      <polygon points="261.5,99.5 259.4,98.6 260.4,93.9 262.2,93.5" fill="#253831"/>
      <polygon points="262.2,93.5 259.5,89 260.1,88.1 264,93.1" fill="#0e1916"/>
      <polygon points="262.2,93.5 260.4,93.9 258.9,89.9 259.5,89" fill="#15221e"/>
      <polygon points="259.5,89 255.5,88.5 255.5,88.3 260.1,88.1" fill="#1d2c27"/>
      <polygon points="259.5,89 258.9,89.9 255.5,88.7 255.5,88.5" fill="#0c1714"/>
      <polygon points="237.7,107 244.1,104.6 250,102 255.5,104.8 261.7,107.5 270.6,113.3 276.3,125.9 274.9,146.9 262.6,146.8 250,147 237.2,147.5 225.4,146.6 223.8,125.5 229.3,113" fill="#13201c"/>
      <polygon points="237.7,107 244.1,104.6 239.2,113.1" fill="#273a33"/>
      <polygon points="237.7,107 239.2,113.1 229.3,113" fill="#293e35"/>
      <polygon points="244.1,104.6 250,102 250,113" fill="#2b4037"/>
      <polygon points="244.1,104.6 250,113 239.2,113.1" fill="#2b4138"/>
      <polygon points="250,102 255.5,104.8 250,113" fill="#0c1714"/>
      <polygon points="255.5,104.8 260.5,113.2 250,113" fill="#172420"/>
      <polygon points="255.5,104.8 261.7,107.5 260.5,113.2" fill="#0c1714"/>
      <polygon points="261.7,107.5 270.6,113.3 260.5,113.2" fill="#101c19"/>
      <polygon points="229.3,113 239.2,113.1 223.8,125.5" fill="#273c34"/>
      <polygon points="239.2,113.1 237,126.7 223.8,125.5" fill="#253831"/>
      <polygon points="239.2,113.1 250,113 237,126.7" fill="#263a32"/>
      <polygon points="250,113 250,127 237,126.7" fill="#283c34"/>
      <polygon points="250,113 260.5,113.2 263.2,126.9" fill="#121e1a"/>
      <polygon points="250,113 263.2,126.9 250,127" fill="#121e1b"/>
      <polygon points="260.5,113.2 270.6,113.3 276.3,125.9" fill="#0c1714"/>
      <polygon points="260.5,113.2 276.3,125.9 263.2,126.9" fill="#0c1714"/>
      <polygon points="223.8,125.5 237,126.7 237.2,147.5" fill="#1a2824"/>
      <polygon points="223.8,125.5 237.2,147.5 225.4,146.6" fill="#192723"/>
      <polygon points="237,126.7 250,127 250,147" fill="#1a2824"/>
      <polygon points="237,126.7 250,147 237.2,147.5" fill="#1a2824"/>
      <polygon points="250,127 263.2,126.9 250,147" fill="#0c1714"/>
      <polygon points="263.2,126.9 262.6,146.8 250,147" fill="#0e1916"/>
      <polygon points="263.2,126.9 276.3,125.9 262.6,146.8" fill="#0c1714"/>
      <polygon points="276.3,125.9 274.9,146.9 262.6,146.8" fill="#0c1714"/>
      <polygon points="237.7,107 244.1,104.6 250,102 255.5,104.8 261.7,107.5 270.6,113.3 276.3,125.9 274.9,146.9 262.6,146.8 250,147 237.2,147.5 225.4,146.6 223.8,125.5 229.3,113" fill="url(#ob-head-light)"/>
      <path d="M270.6 113.3L276.3 125.9" stroke="#020a07" strokeOpacity="0.32" strokeWidth="0.7"/>
      <path d="M225.4 146.6L237.2 147.5 M237.2 147.5L250 147 M250 147L262.6 146.8 M276.3 125.9L274.9 146.9 M262.6 146.8L274.9 146.9" stroke="#020a07" strokeOpacity="0.54" strokeWidth="0.9"/>
      <path d="M250 102L255.5 104.8 M255.5 104.8L261.7 107.5 M261.7 107.5L270.6 113.3" stroke="#4f7565" strokeOpacity="0.36" strokeWidth="0.6"/>
      <path d="M237.7 107L244.1 104.6 M237.7 107L229.3 113 M244.1 104.6L250 102 M229.3 113L223.8 125.5 M223.8 125.5L225.4 146.6" stroke="#4f7565" strokeOpacity="0.63" strokeWidth="0.75"/>
      <path d="M244.1 104.6L239.2 113.1 M255.5 104.8L260.5 113.2 M250 113L260.5 113.2 M239.2 113.1L237 126.7 M223.8 125.5L237 126.7 M237 126.7L250 127 M260.5 113.2L263.2 126.9 M250 127L263.2 126.9 M263.2 126.9L276.3 125.9 M237 126.7L237.2 147.5 M263.2 126.9L262.6 146.8" stroke="#5d8572" strokeOpacity="0.14" strokeWidth="0.5"/>
      <path d="M229.3 113L239.2 113.1 M250 102L250 113 M239.2 113.1L250 113 M260.5 113.2L270.6 113.3 M250 113L250 127 M250 127L250 147" stroke="#5d8572" strokeOpacity="0.31" strokeWidth="0.55"/>
      <path d="M244.1 104.6L250 113 M255.5 104.8L250 113 M261.7 107.5L260.5 113.2" stroke="#04120d" strokeOpacity="0.2" strokeWidth="0.5"/>
      
      <polygon points="224.5,127.5 230.3,129.1 225.7,135.1" fill="#060c0a"/>
      <polygon points="224.5,127.5 225.7,135.1 220.2,133" fill="#060c0a"/>
      <polygon points="224.5,127.5 220.2,133 218.6,125.4" fill="#0e1915"/>
      <polygon points="224.5,127.5 218.6,125.4 223.2,120.4" fill="#2f5444"/>
      <polygon points="224.5,127.5 223.2,120.4 229.2,122.5" fill="#0f1d18"/>
      <polygon points="224.5,127.5 229.2,122.5 230.3,129.1" fill="#060c0a"/>
      <polygon points="275.5,127.5 281.7,128.8 276.8,134.3" fill="#060c0a"/>
      <polygon points="275.5,127.5 276.8,134.3 271.4,132.9" fill="#060c0a"/>
      <polygon points="275.5,127.5 271.4,132.9 270,125.1" fill="#0e1a16"/>
      <polygon points="275.5,127.5 270,125.1 273.8,119.8" fill="#2f5444"/>
      <polygon points="275.5,127.5 273.8,119.8 279.5,122.3" fill="#0e1915"/>
      <polygon points="275.5,127.5 279.5,122.3 281.7,128.8" fill="#060c0a"/>
    </g>

    <g id="beetle-antennae" className="beetle-antennae" strokeLinejoin="round">
      <g id="beetle-antenna-left" className="beetle-antenna beetle-antenna--left">
        <polygon points="237.3,109.4 228.8,97.8 230.6,96.5 238.7,108.4" fill="#0d1714"/>
        <polygon points="237.3,109.4 235.9,110.4 227,99.1 228.8,97.8" fill="#111d19"/>
        <polygon points="228.2,96.9 220.6,86.4 222.4,85.1 229.5,96" fill="#0d1714"/>
        <polygon points="228.2,96.9 226.9,97.8 218.9,87.6 220.6,86.4" fill="#121e1a"/>
        <polygon points="219.9,85.5 210.5,75.6 211.9,74.2 221,84.5" fill="#101c18"/>
        <polygon points="219.9,85.5 218.8,86.6 209,76.9 210.5,75.6" fill="#0e1916"/>
        <polygon points="209.6,74.8 198.9,66.2 200,64.7 210.5,73.7" fill="#13201c"/>
        <polygon points="209.6,74.8 208.8,75.9 197.7,67.7 198.9,66.2" fill="#0d1714"/>
        <polygon points="198,65.6 185.6,58 186.6,56.5 198.7,64.4" fill="#15231e"/>
        <polygon points="198,65.6 197.2,66.7 184.6,59.6 185.6,58" fill="#0d1714"/>
        <polygon points="184.6,57.5 171.6,52.6 172.3,50.9 185.1,56.3" fill="#1a2a24"/>
        <polygon points="184.6,57.5 184.1,58.8 171,54.2 171.6,52.6" fill="#0d1714"/>
        <polygon points="170.6,52.2 158,48.2 158.6,46.4 171,51" fill="#1b2c25"/>
        <polygon points="170.6,52.2 170.2,53.4 157.5,49.9 158,48.2" fill="#0d1714"/>
        <polygon points="157,48 144.3,46.7 144.5,44.7 157.1,46.6" fill="#23372e"/>
        <polygon points="157,48 156.8,49.3 144.1,48.8 144.3,46.7" fill="#0d1714"/>
        <polygon points="143.2,46.7 130.8,47.4 130.7,45.2 143.1,45.2" fill="#253a31"/>
        <polygon points="143.2,46.7 143.3,48.2 131,49.5 130.8,47.4" fill="#0d1714"/>
        <polygon points="129.8,47.5 120.1,49.8 120,49.5 129.4,46" fill="#2c4438"/>
        <polygon points="129.8,47.5 130.1,49 120.2,50.1 120.1,49.8" fill="#0d1714"/>
      </g>
      <g id="beetle-antenna-right" className="beetle-antenna beetle-antenna--right">
        <polygon points="262.9,109.8 270.7,97.9 272.6,99.2 264.3,110.8" fill="#0d1714"/>
        <polygon points="262.9,109.8 261.5,108.9 268.8,96.7 270.7,97.9" fill="#2f473a"/>
        <polygon points="271.4,97 279.9,86.6 281.5,87.9 272.6,98.1" fill="#0d1714"/>
        <polygon points="271.4,97 270.1,96 278.3,85.3 279.9,86.6" fill="#30493c"/>
        <polygon points="280.6,85.8 289.9,76.4 291.3,77.8 281.7,86.8" fill="#0d1714"/>
        <polygon points="280.6,85.8 279.6,84.7 288.4,75 289.9,76.4" fill="#30493c"/>
        <polygon points="290.7,75.6 301.3,66.8 302.5,68.3 291.6,76.7" fill="#0d1714"/>
        <polygon points="290.7,75.6 289.8,74.5 300.1,65.3 301.3,66.8" fill="#30493c"/>
        <polygon points="302.2,66.2 314.4,58.2 315.4,59.8 303,67.3" fill="#0d1714"/>
        <polygon points="302.2,66.2 301.5,65 313.4,56.7 314.4,58.2" fill="#30493c"/>
        <polygon points="315.4,57.7 327.9,52.7 328.6,54.3 315.9,59" fill="#0d1714"/>
        <polygon points="315.4,57.7 314.9,56.5 327.3,51 327.9,52.7" fill="#2d4539"/>
        <polygon points="329,52.3 341.6,48 342.2,49.7 329.4,53.5" fill="#0d1714"/>
        <polygon points="329,52.3 328.6,51 341,46.2 341.6,48" fill="#2c4438"/>
        <polygon points="342.7,47.8 355.8,46.9 356,48.9 342.8,49.1" fill="#0d1714"/>
        <polygon points="342.7,47.8 342.6,46.4 355.7,44.8 355.8,46.9" fill="#263b31"/>
        <polygon points="356.9,46.9 369.3,47.3 369.2,49.4 356.9,48.4" fill="#0d1714"/>
        <polygon points="356.9,46.9 357,45.4 369.3,45.2 369.3,47.3" fill="#24382f"/>
        <polygon points="370.4,47.5 379.7,49.8 379.6,50.1 370,49" fill="#0d1714"/>
        <polygon points="370.4,47.5 370.7,46 379.7,49.5 379.7,49.8" fill="#1d2e27"/>
      </g>
    </g>

    <g id="beetle-elytra" className="beetle-elytra">
      <g id="beetle-elytron-left" className="beetle-elytron beetle-elytron--left">
        <polygon points="248.9,209.9 230,210 209.4,209.6 188.6,210.4 176.7,209.5 161.6,237.4 154.1,278.8 155.9,323.6 165.4,363.4 184.3,396.8 206.4,421.5 230.3,438.7 248.9,448 248.9,438.7 248.9,421.7 248.9,397.1 248.9,362.5 248.9,322.7 248.9,278.9 248.9,238.2" fill="#10382e"/>
        <polygon points="248.9,209.9 230,210 230.5,239.2" fill="#366f58"/>
        <polygon points="248.9,209.9 230.5,239.2 248.9,238.2" fill="#38715a"/>
        <polygon points="230,210 209.4,209.6 230.5,239.2" fill="#15493a"/>
        <polygon points="209.4,209.6 205.2,237.1 230.5,239.2" fill="#174c3d"/>
        <polygon points="209.4,209.6 188.6,210.4 179.7,236.9" fill="#366e58"/>
        <polygon points="209.4,209.6 179.7,236.9 205.2,237.1" fill="#38715a"/>
        <polygon points="188.6,210.4 176.7,209.5 179.7,236.9" fill="#316853"/>
        <polygon points="176.7,209.5 161.6,237.4 179.7,236.9" fill="#336b55"/>
        <polygon points="248.9,238.2 230.5,239.2 219.1,279.4 248.9,278.9" fill="#346b56"/>
        <polygon points="230.5,239.2 205.2,237.1 192.9,278.9 219.1,279.4" fill="#134235"/>
        <polygon points="205.2,237.1 179.7,236.9 166.2,280.3 192.9,278.9" fill="#377059"/>
        <polygon points="179.7,236.9 161.6,237.4 154.1,278.8" fill="#2b604d"/>
        <polygon points="179.7,236.9 154.1,278.8 166.2,280.3" fill="#285d4a"/>
        <polygon points="248.9,278.9 219.1,279.4 228.6,322.7 248.9,322.7" fill="#215644"/>
        <polygon points="219.1,279.4 192.9,278.9 228.6,322.7" fill="#113d32"/>
        <polygon points="192.9,278.9 201.6,324.2 228.6,322.7" fill="#103a30"/>
        <polygon points="192.9,278.9 166.2,280.3 173.6,322.2 201.6,324.2" fill="#1f5444"/>
        <polygon points="166.2,280.3 154.1,278.8 173.6,322.2" fill="#124034"/>
        <polygon points="154.1,278.8 155.9,323.6 173.6,322.2" fill="#1a4f3f"/>
        <polygon points="248.9,322.7 228.6,322.7 223.5,362.4 248.9,362.5" fill="#1d5241"/>
        <polygon points="228.6,322.7 201.6,324.2 199.1,364.2 223.5,362.4" fill="#0b2c23"/>
        <polygon points="201.6,324.2 173.6,322.2 174.5,362.3 199.1,364.2" fill="#1e5342"/>
        <polygon points="173.6,322.2 155.9,323.6 165.4,363.4" fill="#134236"/>
        <polygon points="173.6,322.2 165.4,363.4 174.5,362.3" fill="#144437"/>
        <polygon points="248.9,362.5 223.5,362.4 233.4,397.6 248.9,397.1" fill="#124034"/>
        <polygon points="223.5,362.4 199.1,364.2 233.4,397.6" fill="#0b2c23"/>
        <polygon points="199.1,364.2 216.4,396 233.4,397.6" fill="#0b2d24"/>
        <polygon points="199.1,364.2 174.5,362.3 196.4,396.4 216.4,396" fill="#0e342a"/>
        <polygon points="174.5,362.3 165.4,363.4 196.4,396.4" fill="#0b2c23"/>
        <polygon points="165.4,363.4 184.3,396.8 196.4,396.4" fill="#0f362d"/>
        <polygon points="248.9,397.1 233.4,397.6 236.6,422.4 248.9,421.7" fill="#103a30"/>
        <polygon points="233.4,397.6 216.4,396 225.2,421.3 236.6,422.4" fill="#0b2c23"/>
        <polygon points="216.4,396 196.4,396.4 212.5,421.6 225.2,421.3" fill="#0d3027"/>
        <polygon points="196.4,396.4 184.3,396.8 206.4,421.5" fill="#0b2c23"/>
        <polygon points="196.4,396.4 206.4,421.5 212.5,421.6" fill="#0b2c23"/>
        <polygon points="248.9,421.7 236.6,422.4 243.4,438.9 248.9,438.7" fill="#10392f"/>
        <polygon points="236.6,422.4 225.2,421.3 238.4,439.2 243.4,438.9" fill="#0d3228"/>
        <polygon points="225.2,421.3 212.5,421.6 232.1,438.1 238.4,439.2" fill="#0b2c23"/>
        <polygon points="212.5,421.6 206.4,421.5 232.1,438.1" fill="#0b2c23"/>
        <polygon points="206.4,421.5 230.3,438.7 232.1,438.1" fill="#0b2c23"/>
        <polygon points="248.9,438.7 243.4,438.9 248.9,448" fill="#0b2c23"/>
        <polygon points="243.4,438.9 238.4,439.2 248.9,448" fill="#0b2c23"/>
        <polygon points="238.4,439.2 232.1,438.1 248.9,448" fill="#0b2c23"/>
        <polygon points="232.1,438.1 230.3,438.7 248.9,448" fill="#0b2c23"/>
        <polygon points="248.9,209.9 230,210 209.4,209.6 188.6,210.4 176.7,209.5 161.6,237.4 154.1,278.8 155.9,323.6 165.4,363.4 184.3,396.8 206.4,421.5 230.3,438.7 248.9,448 248.9,438.7 248.9,421.7 248.9,397.1 248.9,362.5 248.9,322.7 248.9,278.9 248.9,238.2" fill="url(#ob-dome-light)"/>
        <g className="beetle-folds" fill="none" strokeLinecap="round">
          <path d="M206.4 421.5L230.3 438.7 M230.3 438.7L248.9 448" stroke="#020a07" strokeOpacity="0.35" strokeWidth="0.7"/>
          <path d="M248.9 209.9L248.9 238.2 M248.9 238.2L248.9 278.9 M248.9 278.9L248.9 322.7 M248.9 322.7L248.9 362.5 M248.9 362.5L248.9 397.1 M248.9 397.1L248.9 421.7 M248.9 421.7L248.9 438.7 M248.9 438.7L248.9 448" stroke="#020a07" strokeOpacity="0.6" strokeWidth="0.9"/>
          <path d="M155.9 323.6L165.4 363.4 M165.4 363.4L184.3 396.8" stroke="#6fa68b" strokeOpacity="0.4" strokeWidth="0.6"/>
          <path d="M248.9 209.9L230 210 M230 210L209.4 209.6 M209.4 209.6L188.6 210.4 M188.6 210.4L176.7 209.5 M176.7 209.5L161.6 237.4 M161.6 237.4L154.1 278.8 M154.1 278.8L155.9 323.6" stroke="#6fa68b" strokeOpacity="0.7" strokeWidth="0.75"/>
          <path d="M230.5 239.2L205.2 237.1 M188.6 210.4L179.7 236.9 M179.7 236.9L161.6 237.4 M248.9 278.9L219.1 279.4 M179.7 236.9L166.2 280.3 M192.9 278.9L166.2 280.3 M166.2 280.3L154.1 278.8 M228.6 322.7L201.6 324.2 M166.2 280.3L173.6 322.2 M173.6 322.2L174.5 362.3 M199.1 364.2L174.5 362.3 M174.5 362.3L165.4 363.4 M174.5 362.3L196.4 396.4 M196.4 396.4L184.3 396.8 M196.4 396.4L212.5 421.6 M248.9 438.7L243.4 438.9 M243.4 438.9L238.4 439.2 M212.5 421.6L232.1 438.1 M238.4 439.2L232.1 438.1" stroke="#7fb59a" strokeOpacity="0.16" strokeWidth="0.5"/>
          <path d="M209.4 209.6L205.2 237.1 M205.2 237.1L192.9 278.9 M192.9 278.9L201.6 324.2 M201.6 324.2L199.1 364.2 M199.1 364.2L216.4 396 M216.4 396L225.2 421.3 M225.2 421.3L238.4 439.2 M238.4 439.2L248.9 448" stroke="#7fb59a" strokeOpacity="0.34" strokeWidth="0.55"/>
          <path d="M179.7 236.9L154.1 278.8 M236.6 422.4L225.2 421.3" stroke="#04120d" strokeOpacity="0.22" strokeWidth="0.5"/>
          <path d="M230 210L230.5 239.2 M230.5 239.2L219.1 279.4 M219.1 279.4L228.6 322.7 M228.6 322.7L223.5 362.4 M223.5 362.4L233.4 397.6 M233.4 397.6L236.6 422.4 M236.6 422.4L243.4 438.9 M243.4 438.9L248.9 448" stroke="#04120d" strokeOpacity="0.42" strokeWidth="0.6"/>
          <path d="M209.4 209.6 L205.2 237.1 L192.9 278.9" stroke="url(#ob-brass-fade)" strokeWidth="0.9"/>
        </g>
      </g>
      <g id="beetle-elytron-right" className="beetle-elytron beetle-elytron--right">
        <polygon points="251.1,210.5 270.1,209.5 290.8,210 311.9,209.9 323.2,209.4 338.3,238.3 346.3,279.4 344,322.7 334.2,362.4 316.6,397 293.2,421.8 270,439.1 251.1,448 251.1,439.4 251.1,422.5 251.1,397.2 251.1,363.3 251.1,322.5 251.1,279.1 251.1,238.3" fill="#0b2c23"/>
        <polygon points="251.1,210.5 270.1,209.5 270.7,238.6" fill="#113c31"/>
        <polygon points="251.1,210.5 270.7,238.6 251.1,238.3" fill="#10392f"/>
        <polygon points="270.1,209.5 290.8,210 270.7,238.6" fill="#356d57"/>
        <polygon points="290.8,210 296.3,238.7 270.7,238.6" fill="#38715a"/>
        <polygon points="290.8,210 311.9,209.9 319.9,238.3" fill="#0f352c"/>
        <polygon points="290.8,210 319.9,238.3 296.3,238.7" fill="#0e342b"/>
        <polygon points="311.9,209.9 323.2,209.4 319.9,238.3" fill="#0b2c23"/>
        <polygon points="323.2,209.4 338.3,238.3 319.9,238.3" fill="#0b2c23"/>
        <polygon points="251.1,238.3 270.7,238.6 281.4,277.9 251.1,279.1" fill="#10382e"/>
        <polygon points="270.7,238.6 296.3,238.7 307,279.2 281.4,277.9" fill="#2b604d"/>
        <polygon points="296.3,238.7 319.9,238.3 334.7,278.2 307,279.2" fill="#0b2c23"/>
        <polygon points="319.9,238.3 338.3,238.3 346.3,279.4" fill="#0b2c23"/>
        <polygon points="319.9,238.3 346.3,279.4 334.7,278.2" fill="#0b2c23"/>
        <polygon points="251.1,279.1 281.4,277.9 273.3,322.4 251.1,322.5" fill="#0b2c23"/>
        <polygon points="281.4,277.9 307,279.2 273.3,322.4" fill="#2b604d"/>
        <polygon points="307,279.2 297.3,322.6 273.3,322.4" fill="#285d4b"/>
        <polygon points="307,279.2 334.7,278.2 325.7,322.5 297.3,322.6" fill="#0b2c23"/>
        <polygon points="334.7,278.2 346.3,279.4 325.7,322.5" fill="#0b2c23"/>
        <polygon points="346.3,279.4 344,322.7 325.7,322.5" fill="#0b2c23"/>
        <polygon points="251.1,322.5 273.3,322.4 276.3,362.3 251.1,363.3" fill="#0b2c23"/>
        <polygon points="273.3,322.4 297.3,322.6 299.3,363.2 276.3,362.3" fill="#184d3e"/>
        <polygon points="297.3,322.6 325.7,322.5 325.4,364.2 299.3,363.2" fill="#0b2c23"/>
        <polygon points="325.7,322.5 344,322.7 334.2,362.4" fill="#0b2c23"/>
        <polygon points="325.7,322.5 334.2,362.4 325.4,364.2" fill="#0b2c23"/>
        <polygon points="251.1,363.3 276.3,362.3 265,398.2 251.1,397.2" fill="#0b2c23"/>
        <polygon points="276.3,362.3 299.3,363.2 265,398.2" fill="#1d5242"/>
        <polygon points="299.3,363.2 282.7,397.6 265,398.2" fill="#134336"/>
        <polygon points="299.3,363.2 325.4,364.2 301.6,396.7 282.7,397.6" fill="#0b2c23"/>
        <polygon points="325.4,364.2 334.2,362.4 301.6,396.7" fill="#0b2c23"/>
        <polygon points="334.2,362.4 316.6,397 301.6,396.7" fill="#0b2c23"/>
        <polygon points="251.1,397.2 265,398.2 265,421 251.1,422.5" fill="#0b2c23"/>
        <polygon points="265,398.2 282.7,397.6 276.9,422.1 265,421" fill="#123f33"/>
        <polygon points="282.7,397.6 301.6,396.7 288.9,421.8 276.9,422.1" fill="#0b2c23"/>
        <polygon points="301.6,396.7 316.6,397 293.2,421.8" fill="#0b2c23"/>
        <polygon points="301.6,396.7 293.2,421.8 288.9,421.8" fill="#0b2c23"/>
        <polygon points="251.1,422.5 265,421 255.7,438.8 251.1,439.4" fill="#0b2c23"/>
        <polygon points="265,421 276.9,422.1 260.7,439.4 255.7,438.8" fill="#154739"/>
        <polygon points="276.9,422.1 288.9,421.8 267.6,438.8 260.7,439.4" fill="#0b2c23"/>
        <polygon points="288.9,421.8 293.2,421.8 267.6,438.8" fill="#0b2c23"/>
        <polygon points="293.2,421.8 270,439.1 267.6,438.8" fill="#0b2c23"/>
        <polygon points="251.1,439.4 255.7,438.8 251.1,448" fill="#0b2c23"/>
        <polygon points="255.7,438.8 260.7,439.4 251.1,448" fill="#0b2c23"/>
        <polygon points="260.7,439.4 267.6,438.8 251.1,448" fill="#0b2c23"/>
        <polygon points="267.6,438.8 270,439.1 251.1,448" fill="#0b2c23"/>
        <polygon points="251.1,210.5 270.1,209.5 290.8,210 311.9,209.9 323.2,209.4 338.3,238.3 346.3,279.4 344,322.7 334.2,362.4 316.6,397 293.2,421.8 270,439.1 251.1,448 251.1,439.4 251.1,422.5 251.1,397.2 251.1,363.3 251.1,322.5 251.1,279.1 251.1,238.3" fill="url(#ob-dome-light)"/>
        <g className="beetle-folds" fill="none" strokeLinecap="round">
          <path d="M323.2 209.4L338.3 238.3 M338.3 238.3L346.3 279.4" stroke="#020a07" strokeOpacity="0.35" strokeWidth="0.7"/>
          <path d="M346.3 279.4L344 322.7 M344 322.7L334.2 362.4 M334.2 362.4L316.6 397 M316.6 397L293.2 421.8 M293.2 421.8L270 439.1 M270 439.1L251.1 448" stroke="#020a07" strokeOpacity="0.6" strokeWidth="0.9"/>
          <path d="M251.1 210.5L270.1 209.5 M251.1 210.5L251.1 238.3 M270.1 209.5L290.8 210 M290.8 210L311.9 209.9 M311.9 209.9L323.2 209.4 M251.1 238.3L251.1 279.1 M251.1 279.1L251.1 322.5 M251.1 322.5L251.1 363.3 M251.1 363.3L251.1 397.2 M251.1 397.2L251.1 422.5 M251.1 422.5L251.1 439.4 M251.1 439.4L251.1 448" stroke="#6fa68b" strokeOpacity="0.7" strokeWidth="0.75"/>
          <path d="M270.7 238.6L296.3 238.7 M311.9 209.9L319.9 238.3 M319.9 238.3L338.3 238.3 M251.1 279.1L281.4 277.9 M319.9 238.3L334.7 278.2 M307 279.2L334.7 278.2 M334.7 278.2L346.3 279.4 M334.7 278.2L325.7 322.5 M251.1 363.3L276.3 362.3 M325.7 322.5L325.4 364.2 M299.3 363.2L325.4 364.2 M325.4 364.2L301.6 396.7 M301.6 396.7L288.9 421.8 M276.9 422.1L288.9 421.8 M288.9 421.8L293.2 421.8 M251.1 439.4L255.7 438.8 M255.7 438.8L260.7 439.4 M288.9 421.8L267.6 438.8 M267.6 438.8L251.1 448" stroke="#7fb59a" strokeOpacity="0.16" strokeWidth="0.5"/>
          <path d="M290.8 210L296.3 238.7 M296.3 238.7L307 279.2 M307 279.2L297.3 322.6 M297.3 322.6L299.3 363.2 M325.4 364.2L334.2 362.4 M299.3 363.2L282.7 397.6 M282.7 397.6L276.9 422.1 M276.9 422.1L260.7 439.4 M260.7 439.4L251.1 448" stroke="#7fb59a" strokeOpacity="0.34" strokeWidth="0.55"/>
          <path d="M319.9 238.3L346.3 279.4 M334.2 362.4L301.6 396.7 M301.6 396.7L293.2 421.8" stroke="#04120d" strokeOpacity="0.22" strokeWidth="0.5"/>
          <path d="M270.1 209.5L270.7 238.6 M270.7 238.6L281.4 277.9 M281.4 277.9L273.3 322.4 M273.3 322.4L276.3 362.3 M276.3 362.3L265 398.2 M265 398.2L265 421 M265 421L255.7 438.8 M255.7 438.8L251.1 448" stroke="#04120d" strokeOpacity="0.42" strokeWidth="0.6"/>
          <path d="M290.8 210 L296.3 238.7 L307 279.2" stroke="url(#ob-brass-fade)" strokeWidth="0.9"/>
        </g>
      </g>
    </g>

    <g id="beetle-scutellum" className="beetle-scutellum">
      <polygon points="238.5,211 250,208 250,239" fill="#134336"/>
      <polygon points="250,208 261.5,211 250,239" fill="#0b2c23"/>
      <path d="M250 216 L250 237" stroke="#B8924A" strokeOpacity="0.75" strokeWidth="0.8" strokeLinecap="round"/>
    </g>

    <g id="beetle-pronotum" className="beetle-pronotum">
      
      <path d="M175.6 217 L176.6 228 L184.9 226.6 L206.7 223.4 L231.9 220.5 L253.3 220 L274.1 221.3 L299.4 223.9 L320.7 226.1 L329.8 227.9 L329.8 216.9Z" fill="#020b08" fillOpacity="0.55" filter="url(#ob-blur-step)"/>
      <polygon points="210.1,143.3 215.3,145 225.4,148 239,151.3 250,152 260.9,150.9 273.4,147.7 285.7,145 290.4,142.6 306.1,155.4 318.5,175.5 325.6,196.6 326.8,222.9 317.7,221.1 296.4,218.9 271.1,216.3 250.3,215 228.9,215.5 203.7,218.4 181.9,221.6 173.6,223 174.8,197 181.8,174.8 193.6,155.4" fill="#10392f"/>
      <polygon points="210.1,143.3 215.3,145 200.1,156.5 193.6,155.4" fill="#0b2c23"/>
      <polygon points="215.3,145 225.4,148 217.2,158.9" fill="#326a54"/>
      <polygon points="215.3,145 217.2,158.9 200.1,156.5" fill="#366e58"/>
      <polygon points="225.4,148 239,151.3 234.4,161.6" fill="#306752"/>
      <polygon points="225.4,148 234.4,161.6 217.2,158.9" fill="#346c56"/>
      <polygon points="239,151.3 250,152 250.4,162" fill="#356e57"/>
      <polygon points="239,151.3 250.4,162 234.4,161.6" fill="#366e58"/>
      <polygon points="250,152 260.9,150.9 250.4,162" fill="#1c5141"/>
      <polygon points="260.9,150.9 266.1,162.2 250.4,162" fill="#1a4f3f"/>
      <polygon points="260.9,150.9 273.4,147.7 266.1,162.2" fill="#15483a"/>
      <polygon points="273.4,147.7 283.2,159 266.1,162.2" fill="#134134"/>
      <polygon points="273.4,147.7 285.7,145 283.2,159" fill="#0f372d"/>
      <polygon points="285.7,145 298.5,156.2 283.2,159" fill="#0f362c"/>
      <polygon points="285.7,145 290.4,142.6 306.1,155.4 298.5,156.2" fill="#0f352c"/>
      <polygon points="193.6,155.4 200.1,156.5 190.1,175.5 181.8,174.8" fill="#0b2c23"/>
      <polygon points="200.1,156.5 217.2,158.9 190.1,175.5" fill="#356d57"/>
      <polygon points="217.2,158.9 209.7,176.8 190.1,175.5" fill="#346c56"/>
      <polygon points="217.2,158.9 234.4,161.6 209.7,176.8" fill="#366e58"/>
      <polygon points="234.4,161.6 229.9,179.9 209.7,176.8" fill="#377059"/>
      <polygon points="234.4,161.6 250.4,162 229.9,179.9" fill="#376f59"/>
      <polygon points="250.4,162 249.6,180 229.9,179.9" fill="#2e6550"/>
      <polygon points="250.4,162 266.1,162.2 269.7,179.1" fill="#15493a"/>
      <polygon points="250.4,162 269.7,179.1 249.6,180" fill="#164a3b"/>
      <polygon points="266.1,162.2 283.2,159 289.7,176.8" fill="#0d3229"/>
      <polygon points="266.1,162.2 289.7,176.8 269.7,179.1" fill="#0e342a"/>
      <polygon points="283.2,159 298.5,156.2 310.8,175.3" fill="#0b2d24"/>
      <polygon points="283.2,159 310.8,175.3 289.7,176.8" fill="#0c2e25"/>
      <polygon points="298.5,156.2 306.1,155.4 318.5,175.5 310.8,175.3" fill="#144538"/>
      <polygon points="181.8,174.8 190.1,175.5 183.1,197.9 174.8,197" fill="#0b2c23"/>
      <polygon points="190.1,175.5 209.7,176.8 205.8,197.1" fill="#275c4a"/>
      <polygon points="190.1,175.5 205.8,197.1 183.1,197.9" fill="#316853"/>
      <polygon points="209.7,176.8 229.9,179.9 228.1,198.4" fill="#1e5343"/>
      <polygon points="209.7,176.8 228.1,198.4 205.8,197.1" fill="#285d4a"/>
      <polygon points="229.9,179.9 249.6,180 250.3,199" fill="#184d3d"/>
      <polygon points="229.9,179.9 250.3,199 228.1,198.4" fill="#164a3b"/>
      <polygon points="249.6,180 269.7,179.1 250.3,199" fill="#0e342a"/>
      <polygon points="269.7,179.1 270.6,199.7 250.3,199" fill="#0f362c"/>
      <polygon points="269.7,179.1 289.7,176.8 270.6,199.7" fill="#0b2c23"/>
      <polygon points="289.7,176.8 294.6,197.7 270.6,199.7" fill="#0c2f26"/>
      <polygon points="289.7,176.8 310.8,175.3 294.6,197.7" fill="#0b2c23"/>
      <polygon points="310.8,175.3 315.1,196.6 294.6,197.7" fill="#0b2c23"/>
      <polygon points="310.8,175.3 318.5,175.5 325.6,196.6 315.1,196.6" fill="#1d5242"/>
      <polygon points="174.8,197 183.1,197.9 181.9,221.6 173.6,223" fill="#0b2c23"/>
      <polygon points="183.1,197.9 205.8,197.1 181.9,221.6" fill="#265b49"/>
      <polygon points="205.8,197.1 203.7,218.4 181.9,221.6" fill="#123e33"/>
      <polygon points="205.8,197.1 228.1,198.4 203.7,218.4" fill="#124034"/>
      <polygon points="228.1,198.4 228.9,215.5 203.7,218.4" fill="#0b2c23"/>
      <polygon points="228.1,198.4 250.3,199 228.9,215.5" fill="#0b2c23"/>
      <polygon points="250.3,199 250.3,215 228.9,215.5" fill="#0b2c23"/>
      <polygon points="250.3,199 270.6,199.7 271.1,216.3" fill="#0b2c23"/>
      <polygon points="250.3,199 271.1,216.3 250.3,215" fill="#0b2c23"/>
      <polygon points="270.6,199.7 294.6,197.7 296.4,218.9" fill="#0b2c23"/>
      <polygon points="270.6,199.7 296.4,218.9 271.1,216.3" fill="#0b2c23"/>
      <polygon points="294.6,197.7 315.1,196.6 317.7,221.1" fill="#0b2c23"/>
      <polygon points="294.6,197.7 317.7,221.1 296.4,218.9" fill="#0b2c23"/>
      <polygon points="315.1,196.6 325.6,196.6 326.8,222.9 317.7,221.1" fill="#205544"/>
      <polygon points="210.1,143.3 215.3,145 225.4,148 239,151.3 250,152 260.9,150.9 273.4,147.7 285.7,145 290.4,142.6 306.1,155.4 318.5,175.5 325.6,196.6 326.8,222.9 317.7,221.1 296.4,218.9 271.1,216.3 250.3,215 228.9,215.5 203.7,218.4 181.9,221.6 173.6,223 174.8,197 181.8,174.8 193.6,155.4" fill="url(#ob-dome-light)"/>
      <g className="beetle-folds" fill="none" strokeLinecap="round">
        <path d="M306.1 155.4L318.5 175.5 M318.5 175.5L325.6 196.6" stroke="#020a07" strokeOpacity="0.35" strokeWidth="0.7"/>
        <path d="M173.6 223L181.9 221.6 M181.9 221.6L203.7 218.4 M203.7 218.4L228.9 215.5 M228.9 215.5L250.3 215 M250.3 215L271.1 216.3 M271.1 216.3L296.4 218.9 M296.4 218.9L317.7 221.1 M325.6 196.6L326.8 222.9 M317.7 221.1L326.8 222.9" stroke="#020a07" strokeOpacity="0.6" strokeWidth="0.9"/>
        <path d="M210.1 143.3L215.3 145 M215.3 145L225.4 148 M225.4 148L239 151.3 M290.4 142.6L306.1 155.4" stroke="#6fa68b" strokeOpacity="0.4" strokeWidth="0.6"/>
        <path d="M210.1 143.3L193.6 155.4 M239 151.3L250 152 M250 152L260.9 150.9 M260.9 150.9L273.4 147.7 M273.4 147.7L285.7 145 M285.7 145L290.4 142.6 M193.6 155.4L181.8 174.8 M181.8 174.8L174.8 197 M174.8 197L173.6 223" stroke="#6fa68b" strokeOpacity="0.7" strokeWidth="0.75"/>
        <path d="M225.4 148L217.2 158.9 M200.1 156.5L217.2 158.9 M217.2 158.9L234.4 161.6 M250 152L250.4 162 M234.4 161.6L250.4 162 M250.4 162L266.1 162.2 M266.1 162.2L283.2 159 M217.2 158.9L209.7 176.8 M190.1 175.5L209.7 176.8 M250.4 162L249.6 180 M229.9 179.9L249.6 180 M266.1 162.2L269.7 179.1 M249.6 180L269.7 179.1 M269.7 179.1L289.7 176.8 M289.7 176.8L310.8 175.3 M209.7 176.8L205.8 197.1 M183.1 197.9L205.8 197.1 M229.9 179.9L228.1 198.4 M205.8 197.1L228.1 198.4 M228.1 198.4L250.3 199 M269.7 179.1L270.6 199.7 M250.3 199L270.6 199.7 M289.7 176.8L294.6 197.7 M270.6 199.7L294.6 197.7 M205.8 197.1L181.9 221.6 M228.1 198.4L203.7 218.4 M270.6 199.7L296.4 218.9 M294.6 197.7L317.7 221.1" stroke="#7fb59a" strokeOpacity="0.16" strokeWidth="0.5"/>
        <path d="M209.7 176.8L229.9 179.9 M249.6 180L250.3 199" stroke="#7fb59a" strokeOpacity="0.34" strokeWidth="0.55"/>
        <path d="M298.5 156.2L306.1 155.4" stroke="#04120d" strokeOpacity="0.22" strokeWidth="0.5"/>
        <path d="M215.3 145L200.1 156.5 M285.7 145L298.5 156.2 M200.1 156.5L190.1 175.5 M298.5 156.2L310.8 175.3 M190.1 175.5L183.1 197.9 M310.8 175.3L315.1 196.6 M183.1 197.9L181.9 221.6 M315.1 196.6L317.7 221.1" stroke="#04120d" strokeOpacity="0.42" strokeWidth="0.6"/>
      </g>
      
      <polygon className="beetle-pronotum__brass" points="250,156 247.9,180 248.8,199 250.3,213 250.3,199 249.6,180" fill="url(#ob-brass-crease)"/>
      <polygon className="beetle-pronotum__brass" points="250,156 249.6,180 250.3,199 250.3,213 251.7,199 251.2,180" fill="#7d5f2c" fillOpacity="0.55"/>
    </g>
  </g>
    </svg>
  );
}
