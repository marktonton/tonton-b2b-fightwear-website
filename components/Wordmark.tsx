/** Original six-letter outlined wordmark. No font download for the primary lettering. */
export default function Wordmark() {
  return <svg className="tt-mark" viewBox="0 0 350 83" role="img" aria-label="TONTON Fightwear Manufacturer" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <g transform="translate(14 2) skewX(-13)" fillRule="evenodd">
      {[0,165].map(x => <g key={x} transform={`translate(${x} 0)`}>
        <path d="M0 0H53V14H36V56H17V14H0Z"/>
        <path d="M64 0H99L108 9V47L99 56H64L55 47V9ZM75 14L73 16V40L75 42H88L90 40V16L88 14Z"/>
        <path d="M113 0H131L145 26V0H162V56H144L130 31V56H113Z"/>
      </g>)}
      <path fill="#ed2036" d="M0 20H12V56H0ZM333 0H345V36H333Z"/>
    </g>
    <text x="1" y="79" style={{ fontFamily:'Arial, sans-serif',fontWeight:800,fontSize:16,letterSpacing:'2px' }} textLength="337" lengthAdjust="spacingAndGlyphs">FIGHTWEAR MANUFACTURER</text>
  </svg>;
}
