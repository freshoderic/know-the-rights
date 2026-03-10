import { useState, useRef, useEffect } from "react";

const STATE_LAWS = {
  AL: { name: "Alabama", stopAndId: true, stopAndIdNote: "Must provide your name if lawfully detained.", recording: "one-party", recordingNote: "Legal to record police in public. One-party consent state.", impliedConsent: true, impliedConsentNote: "Refusal results in automatic license suspension (90 days first offense).", searchNote: "Police may search incident to arrest. Warrant generally required otherwise." },
  AK: { name: "Alaska", stopAndId: false, stopAndIdNote: "No stop-and-identify law. You are NOT required to give your name.", recording: "one-party", recordingNote: "Legal to record police in public spaces.", impliedConsent: true, impliedConsentNote: "Refusal leads to license revocation (90 days).", searchNote: "Strong state constitutional protections. Warrant required in most cases." },
  AZ: { name: "Arizona", stopAndId: true, stopAndIdNote: "Must state your name if reasonably detained. No requirement to show ID.", recording: "one-party", recordingNote: "Legal to record police. Do not interfere with their duties.", impliedConsent: true, impliedConsentNote: "Refusal results in a 12-month suspension.", searchNote: "Consent searches are common. You may refuse. Warrant required otherwise." },
  AR: { name: "Arkansas", stopAndId: true, stopAndIdNote: "Must provide name, address, and explanation of actions if detained.", recording: "one-party", recordingNote: "Legal to record police in public under one-party consent.", impliedConsent: true, impliedConsentNote: "Refusal causes 180-day suspension for first offense.", searchNote: "Standard 4th Amendment protections apply." },
  CA: { name: "California", stopAndId: false, stopAndIdNote: "No stop-and-identify law. You are NOT required to give your name while walking.", recording: "one-party", recordingNote: "Explicitly legal to record police in public (AB 1327). Do not obstruct.", impliedConsent: true, impliedConsentNote: "Refusal results in 1-year suspension and may be used as evidence.", searchNote: "Strong 4th Amendment protections. Warrant required. You may refuse consent." },
  CO: { name: "Colorado", stopAndId: true, stopAndIdNote: "Must provide name and address if detained on reasonable suspicion.", recording: "one-party", recordingNote: "Legal to record. Police cannot delete your recordings.", impliedConsent: true, impliedConsentNote: "Refusal triggers 1-year revocation.", searchNote: "Warrant required for vehicle searches absent exigent circumstances." },
  CT: { name: "Connecticut", stopAndId: false, stopAndIdNote: "No stop-and-identify statute. You are not required to identify yourself.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 6-month suspension.", searchNote: "Standard 4th Amendment protections. You may refuse a search." },
  DE: { name: "Delaware", stopAndId: false, stopAndIdNote: "No stop-and-identify law. You are not required to give your name.", recording: "one-party", recordingNote: "Legal to record police officers in public.", impliedConsent: true, impliedConsentNote: "Refusal results in license revocation.", searchNote: "Warrant or consent required. You may decline a search." },
  FL: { name: "Florida", stopAndId: true, stopAndIdNote: "Must identify yourself if lawfully detained. Name only — not address.", recording: "two-party", recordingNote: "Two-party consent state. Recording in public is legal since police have no expectation of privacy.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year suspension (18 months if prior DUI).", searchNote: "Florida courts have expanded vehicle search exceptions. Still say 'I do not consent.'" },
  GA: { name: "Georgia", stopAndId: false, stopAndIdNote: "No stop-and-identify law. You are not required to identify yourself.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year suspension.", searchNote: "Standard protections apply. Always verbally decline a search." },
  HI: { name: "Hawaii", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public under one-party consent.", impliedConsent: true, impliedConsentNote: "Refusal results in license revocation.", searchNote: "Warrant required in most cases. You may refuse consent." },
  ID: { name: "Idaho", stopAndId: false, stopAndIdNote: "No stop-and-identify statute.", recording: "one-party", recordingNote: "Legal to record police officers performing duties in public.", impliedConsent: true, impliedConsentNote: "Refusal results in 180-day suspension.", searchNote: "Standard 4th Amendment applies. Refuse consent clearly and calmly." },
  IL: { name: "Illinois", stopAndId: false, stopAndIdNote: "No stop-and-identify law. You are not required to give your name.", recording: "one-party", recordingNote: "Legal to record police in public after ACLU v. Alvarez (2012).", impliedConsent: true, impliedConsentNote: "Refusal results in 12-month statutory summary suspension.", searchNote: "Strong state protections. Warrant required in most situations." },
  IN: { name: "Indiana", stopAndId: true, stopAndIdNote: "Must provide name if detained. Refusing to identify is a Class C misdemeanor.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal triggers automatic 1-year suspension.", searchNote: "Standard 4th Amendment. You may refuse consent to search." },
  IA: { name: "Iowa", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year revocation.", searchNote: "Warrant required. Clearly state you do not consent." },
  KS: { name: "Kansas", stopAndId: true, stopAndIdNote: "Must identify yourself if lawfully stopped.", recording: "one-party", recordingNote: "Legal to record police in public spaces.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year suspension.", searchNote: "Standard federal protections apply. Refuse consent verbally." },
  KY: { name: "Kentucky", stopAndId: true, stopAndIdNote: "Must provide name and address if detained.", recording: "one-party", recordingNote: "Legal to record police performing public duties.", impliedConsent: true, impliedConsentNote: "Refusal triggers 30-day to 120-day suspension.", searchNote: "Warrant required absent exigent circumstances. Refuse searches." },
  LA: { name: "Louisiana", stopAndId: true, stopAndIdNote: "Must provide name, address, and explain your actions if detained.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 180-day suspension.", searchNote: "Louisiana courts have historically allowed broad stop-and-frisk. Still refuse consent." },
  ME: { name: "Maine", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal results in 275-day to 18-month suspension.", searchNote: "Strong warrant requirements. Clearly refuse any search." },
  MD: { name: "Maryland", stopAndId: false, stopAndIdNote: "No stop-and-identify law. You may decline to identify yourself.", recording: "two-party", recordingNote: "Maryland is a two-party consent state, but courts have ruled recording police in public is legal.", impliedConsent: true, impliedConsentNote: "Refusal causes 270-day suspension for first offense.", searchNote: "Warrant generally required. You may refuse consent." },
  MA: { name: "Massachusetts", stopAndId: false, stopAndIdNote: "No stop-and-identify law. You are not required to identify yourself.", recording: "two-party", recordingNote: "Two-party consent but courts affirm right to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal results in 180-day suspension.", searchNote: "Strong state constitutional protections — broader than federal 4th Amendment." },
  MI: { name: "Michigan", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 6-month suspension.", searchNote: "Warrant required in most cases. Refuse consent clearly." },
  MN: { name: "Minnesota", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year revocation.", searchNote: "Standard 4th Amendment. You may refuse a search." },
  MS: { name: "Mississippi", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police performing public duties.", impliedConsent: true, impliedConsentNote: "Refusal causes 90-day suspension.", searchNote: "Standard federal protections. Clearly state you do not consent." },
  MO: { name: "Missouri", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year suspension.", searchNote: "Warrant or exigent circumstances required. Refuse consent." },
  MT: { name: "Montana", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 6-month suspension.", searchNote: "Strong state privacy protections under Montana Constitution Art. II §10." },
  NE: { name: "Nebraska", stopAndId: true, stopAndIdNote: "Must identify yourself if lawfully detained.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 180-day revocation.", searchNote: "Standard federal 4th Amendment. Refuse consent." },
  NV: { name: "Nevada", stopAndId: true, stopAndIdNote: "Must identify yourself if detained. Refusal is a misdemeanor.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal results in 90-day suspension.", searchNote: "Warrant required. You may refuse consent to search." },
  NH: { name: "New Hampshire", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 180-day suspension.", searchNote: "Strong state constitutional protections. Refuse searches." },
  NJ: { name: "New Jersey", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 7-month to 20-year suspension depending on offense.", searchNote: "Very strong state constitutional protections — often more protective than federal law." },
  NM: { name: "New Mexico", stopAndId: true, stopAndIdNote: "Must provide your name if lawfully detained.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: false, impliedConsentNote: "New Mexico repealed its implied consent law in 2023. You may refuse without automatic suspension.", searchNote: "Warrant required. You may refuse consent." },
  NY: { name: "New York", stopAndId: false, stopAndIdNote: "No stop-and-identify law. You are NOT required to give your name.", recording: "one-party", recordingNote: "Explicitly legal to record police in public (established by courts and NYPD policy).", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year revocation and is admissible as evidence.", searchNote: "Strong 4th Amendment protections. Stop-and-frisk limited by court rulings. Refuse consent." },
  NC: { name: "North Carolina", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year revocation.", searchNote: "Warrant required in most cases. Refuse consent clearly." },
  ND: { name: "North Dakota", stopAndId: true, stopAndIdNote: "Must provide your name and address if detained.", recording: "one-party", recordingNote: "Legal to record police performing public duties.", impliedConsent: true, impliedConsentNote: "Refusal causes 180-day suspension.", searchNote: "Standard 4th Amendment protections. Refuse searches." },
  OH: { name: "Ohio", stopAndId: true, stopAndIdNote: "Must provide name, address, and date of birth if detained.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year suspension.", searchNote: "Warrant or probable cause required. Always verbally refuse consent." },
  OK: { name: "Oklahoma", stopAndId: true, stopAndIdNote: "Must identify yourself if detained.", recording: "one-party", recordingNote: "Legal to record police in public spaces.", impliedConsent: true, impliedConsentNote: "Refusal causes 180-day suspension.", searchNote: "Standard federal 4th Amendment. Refuse consent." },
  OR: { name: "Oregon", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year suspension.", searchNote: "Oregon Constitution Art. I §9 provides broader privacy rights than the 4th Amendment." },
  PA: { name: "Pennsylvania", stopAndId: false, stopAndIdNote: "No stop-and-identify law. You are not required to identify yourself.", recording: "two-party", recordingNote: "Pennsylvania is a two-party consent state, but courts affirm right to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 12-month suspension.", searchNote: "Strong state constitutional protections. Warrant generally required." },
  RI: { name: "Rhode Island", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 6-month suspension.", searchNote: "Standard 4th Amendment. You may refuse consent." },
  SC: { name: "South Carolina", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police performing public duties.", impliedConsent: true, impliedConsentNote: "Refusal causes 6-month suspension.", searchNote: "Warrant required absent exceptions. Refuse consent verbally." },
  SD: { name: "South Dakota", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year revocation.", searchNote: "Standard federal protections apply." },
  TN: { name: "Tennessee", stopAndId: true, stopAndIdNote: "Must provide name if detained. Failure to identify is a Class C misdemeanor.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year suspension.", searchNote: "Warrant required in most cases. Refuse consent." },
  TX: { name: "Texas", stopAndId: true, stopAndIdNote: "Must provide your name, residence, and date of birth if lawfully detained.", recording: "one-party", recordingNote: "Legal to record police in public. Texas has strong protections for recording officers.", impliedConsent: true, impliedConsentNote: "Refusal causes 180-day suspension (2 years if prior DUI).", searchNote: "Warrant required. Texas courts often suppress evidence from improper searches. Refuse consent." },
  UT: { name: "Utah", stopAndId: true, stopAndIdNote: "Must provide name if detained.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 18-month suspension.", searchNote: "Warrant or exception required. Refuse consent clearly." },
  VT: { name: "Vermont", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 6-month suspension.", searchNote: "Strong Vermont constitutional protections. Warrant required." },
  VA: { name: "Virginia", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year suspension for first offense.", searchNote: "Virginia reformed police search laws in 2021. Warrant required in most cases." },
  WA: { name: "Washington", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "two-party", recordingNote: "Two-party consent state, but recording police in public is legal as they have no expectation of privacy.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year revocation.", searchNote: "Strong state constitutional protections under Art. I §7 — broader than 4th Amendment." },
  WV: { name: "West Virginia", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 45-day suspension.", searchNote: "Standard 4th Amendment protections. Refuse consent." },
  WI: { name: "Wisconsin", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 1-year revocation.", searchNote: "Warrant required in most cases. Refuse consent clearly." },
  WY: { name: "Wyoming", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Legal to record police in public.", impliedConsent: true, impliedConsentNote: "Refusal causes 90-day suspension.", searchNote: "Standard federal 4th Amendment applies. Refuse consent." },
  DC: { name: "Washington D.C.", stopAndId: false, stopAndIdNote: "No stop-and-identify law.", recording: "one-party", recordingNote: "Explicitly legal to record police. D.C. has strong protections for recording officers.", impliedConsent: true, impliedConsentNote: "Refusal causes 6-month revocation.", searchNote: "Strong 4th Amendment protections. Warrant generally required." },
};

const STATE_ABBRS = Object.keys(STATE_LAWS).sort();

const RIGHTS_STEPS = {
  walking: {
    title: "Stopped While Walking",
    color: "#E8A838",
    steps: [
      { heading: "Stay Calm. Don't Run.", script: "Keep your hands visible at all times. Don't make sudden movements.", legalKey: null, legalBase: "You have the right to remain silent. Anything you say can be used against you." },
      { heading: "Ask: \"Am I being detained?\"", script: "\"Officer, am I free to go, or am I being detained?\"", legalKey: "stopAndIdNote", legalBase: "If not detained, you may calmly walk away. If detained, you must stay." },
      { heading: "Invoke Your Silence", script: "\"I am exercising my right to remain silent and I want a lawyer.\"", legalKey: null, legalBase: "You have the right to remain silent under the 5th Amendment. Use it." },
      { heading: "Decline Searches", script: "\"I do not consent to a search.\"", legalKey: "searchNote", legalBase: "You can refuse searches. Officers may still search — do not physically resist." },
      { heading: "Do Not Resist", script: "Comply physically. Challenge it in court — not on the street.", legalKey: null, legalBase: "Even unlawful detentions must not be physically resisted. Comply and fight it later." },
    ],
  },
  driving: {
    title: "Stopped While Driving",
    color: "#4A9EE8",
    steps: [
      { heading: "Pull Over Safely & Stay Inside", script: "Turn on interior lights at night. Keep hands on steering wheel.", legalKey: null, legalBase: "Pull over promptly but safely. Remain inside unless asked to exit." },
      { heading: "Provide Required Documents", script: "\"Here is my license, registration, and insurance.\"", legalKey: null, legalBase: "You must provide license, registration & insurance when asked. Nothing more." },
      { heading: "Invoke Your Silence", script: "\"I'm invoking my right to remain silent.\"", legalKey: "stopAndIdNote", legalBase: "You don't have to answer questions about where you're going or coming from." },
      { heading: "Decline Vehicle Searches", script: "\"I do not consent to a search of my vehicle.\"", legalKey: "searchNote", legalBase: "Without a warrant or probable cause, you can refuse a vehicle search." },
      { heading: "Know Your DUI Rights", script: "\"I do not consent to a search. I would like to speak with an attorney.\"", legalKey: "impliedConsentNote", legalBase: "Chemical test refusal has legal consequences — know your state's law." },
    ],
  },
};

const EMERGENCY_CONTACTS = [
  { name: "National Lawyers Guild", number: "212-679-6018" },
  { name: "ACLU Hotline", number: "212-549-2673" },
];

async function getStateFromCoords(lat, lon) {
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
    const data = await res.json();
    const code = data?.address?.["ISO3166-2-lvl4"]?.replace("US-", "") || data?.address?.state_code?.toUpperCase();
    if (code && STATE_LAWS[code]) return code;
  } catch {}
  return null;
}

const Pill = ({ color, children }) => (
  <span style={{ background: `${color}22`, color, border: `1px solid ${color}55`, borderRadius: 20, padding: "2px 10px", fontSize: 10, letterSpacing: 1, fontFamily: "monospace" }}>
    {children}
  </span>
);

export default function App() {
  const [screen, setScreen] = useState("home");
  const [situation, setSituation] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [contacts, setContacts] = useState(EMERGENCY_CONTACTS);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [addingContact, setAddingContact] = useState(false);
  const [pulse, setPulse] = useState(false);
  const [stateCode, setStateCode] = useState(null);
  const [geoStatus, setGeoStatus] = useState("idle");
  const [showStatePicker, setShowStatePicker] = useState(false);
  const [lawsTab, setLawsTab] = useState("stopId");
  const timerRef = useRef(null);

  useEffect(() => {
    setGeoStatus("loading");
    if (!navigator.geolocation) { setGeoStatus("error"); return; }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const code = await getStateFromCoords(pos.coords.latitude, pos.coords.longitude);
        if (code) { setStateCode(code); setGeoStatus("done"); }
        else setGeoStatus("error");
      },
      () => setGeoStatus("error"),
      { timeout: 8000 }
    );
  }, []);

  useEffect(() => {
    if (recording) {
      timerRef.current = setInterval(() => setRecordingTime(t => t + 1), 1000);
    } else {
      clearInterval(timerRef.current);
      setRecordingTime(0);
    }
    return () => clearInterval(timerRef.current);
  }, [recording]);

  useEffect(() => {
    const i = setInterval(() => setPulse(p => !p), 900);
    return () => clearInterval(i);
  }, []);

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const rights = situation ? RIGHTS_STEPS[situation] : null;
  const step = rights ? rights.steps[stepIndex] : null;
  const stateLaw = stateCode ? STATE_LAWS[stateCode] : null;

  const getLegalText = (s) => {
    if (!s.legalKey || !stateLaw) return s.legalBase;
    return stateLaw[s.legalKey] || s.legalBase;
  };

  const c = {
    bg: "#080810", surface: "#0C0C1A", surface2: "#0F0F20",
    border: "#181828", border2: "#1E1E32",
    text: "#EDE9E2", muted: "#555", faint: "#333",
    gold: "#E8A838", blue: "#4A9EE8", violet: "#8A8AFF",
    green: "#5EC95E", red: "#E05555",
  };

  const topBar = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 18px", borderBottom: `1px solid ${c.border}`, background: c.surface };
  const logo = { fontSize: 10, letterSpacing: 4, textTransform: "uppercase", color: c.muted, fontFamily: "Georgia, serif" };
  const topRight = { display: "flex", gap: 8, alignItems: "center" };
  const stateChipStyle = { background: c.surface2, border: `1px solid ${stateCode ? c.violet + "55" : c.border2}`, borderRadius: 6, padding: "5px 10px", color: stateCode ? c.violet : c.muted, fontSize: 12, cursor: "pointer", fontFamily: "monospace", letterSpacing: 1, display: "flex", alignItems: "center", gap: 5 };
  const recBtnStyle = { background: recording ? "#1A0808" : c.surface2, border: `1px solid ${recording ? "#441111" : c.border2}`, borderRadius: 20, padding: "5px 11px", color: recording ? c.red : c.muted, fontSize: 11, letterSpacing: 2, cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontFamily: "monospace" };
  const recDotStyle = { width: 7, height: 7, borderRadius: "50%", background: recording ? (pulse ? c.red : "#661111") : c.faint, transition: "background 0.4s" };

  const LAW_TABS = [
    { key: "stopId", label: "ID Laws", icon: "🪪" },
    { key: "recording", label: "Recording", icon: "📷" },
    { key: "implied", label: "DUI Tests", icon: "🚔" },
    { key: "search", label: "Searches", icon: "🔍" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: c.bg, color: c.text, fontFamily: "Georgia, 'Times New Roman', serif", display: "flex", flexDirection: "column", maxWidth: 480, margin: "0 auto" }}>

      {/* TOP BAR */}
      <div style={topBar}>
        <span style={logo}>Know Your Rights</span>
        <div style={topRight}>
          <button style={stateChipStyle} onClick={() => setShowStatePicker(true)}>
            <span>📍</span>
            {geoStatus === "loading" ? "Locating…" : stateCode || "Set State"}
          </button>
          <button style={recBtnStyle} onClick={() => setRecording(r => !r)}>
            <span style={recDotStyle} />
            {recording ? fmt(recordingTime) : "REC"}
          </button>
        </div>
      </div>

      {/* ── HOME ── */}
      {screen === "home" && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "28px 20px 40px", gap: 13 }}>
          <div style={{ textAlign: "center", padding: "10px 0 22px" }}>
            <div style={{ fontSize: 42, marginBottom: 14 }}>⚖️</div>
            <h1 style={{ fontSize: 24, fontWeight: "normal", lineHeight: 1.35, color: c.text, marginBottom: 8 }}>You have rights.<br />Use them calmly.</h1>
            <p style={{ fontSize: 13, color: c.muted, lineHeight: 1.7, maxWidth: 270, margin: "0 auto" }}>Step-by-step guidance — tailored to your state's laws.</p>
          </div>

          {/* Geo bar */}
          <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 8, padding: "10px 14px", display: "flex", alignItems: "center", gap: 9, fontSize: 12 }}>
            <span>📍</span>
            {geoStatus === "loading" && <span style={{ color: c.muted }}>Detecting location…</span>}
            {geoStatus === "done" && stateLaw && <span style={{ color: c.muted }}>Laws loaded for <strong style={{ color: c.violet }}>{stateLaw.name}</strong></span>}
            {(geoStatus === "error" || geoStatus === "idle") && <span style={{ color: c.faint }}>Tap the state chip above to set your state</span>}
          </div>

          {/* Big buttons */}
          {[
            { key: "walking", label: "Stopped while walking", sub: "Pedestrian · Terry stop", icon: "🚶", color: c.gold },
            { key: "driving", label: "Stopped while driving", sub: "Traffic stop · Vehicle search", icon: "🚗", color: c.blue },
          ].map(btn => (
            <button key={btn.key}
              style={{ width: "100%", padding: "17px 18px", background: "transparent", border: `1px solid ${btn.color}33`, borderRadius: 10, color: c.text, fontSize: 15, cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 14, fontFamily: "Georgia, serif" }}
              onClick={() => { setSituation(btn.key); setStepIndex(0); setScreen("steps"); }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: `${btn.color}15`, border: `1px solid ${btn.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{btn.icon}</div>
              <div>
                <div style={{ fontSize: 15, color: c.text }}>{btn.label}</div>
                <div style={{ fontSize: 11, color: c.muted, letterSpacing: 1, textTransform: "uppercase", marginTop: 3 }}>{btn.sub}</div>
              </div>
            </button>
          ))}

          <div style={{ height: 1, background: c.border, margin: "2px 0" }} />

          <div style={{ display: "flex", gap: 10 }}>
            {[
              { label: "⚖️ State Laws", action: () => setScreen("laws") },
              { label: "📞 Contacts", action: () => setScreen("contacts") },
            ].map(btn => (
              <button key={btn.label} style={{ flex: 1, padding: "13px 10px", background: c.surface, border: `1px solid ${c.border}`, borderRadius: 10, color: c.muted, fontSize: 12, cursor: "pointer", fontFamily: "Georgia, serif", textAlign: "center", letterSpacing: 0.5 }} onClick={btn.action}>
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── STEPS ── */}
      {screen === "steps" && rights && step && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 20px 13px", borderBottom: `1px solid ${c.border}`, background: c.surface }}>
            <button style={{ background: "none", border: "none", color: c.muted, fontSize: 12, cursor: "pointer", padding: 0, marginBottom: 10, letterSpacing: 1, fontFamily: "Georgia, serif" }} onClick={() => setScreen("home")}>← Back</button>
            <div style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: rights.color, marginBottom: 10 }}>{rights.title}{stateCode ? ` · ${stateCode}` : ""}</div>
            <div style={{ display: "flex", gap: 3 }}>
              {rights.steps.map((_, i) => (
                <div key={i} style={{ height: 3, flex: 1, borderRadius: 2, background: i <= stepIndex ? rights.color : c.border2, opacity: i < stepIndex ? 0.45 : 1, transition: "all 0.3s" }} />
              ))}
            </div>
          </div>

          <div style={{ flex: 1, padding: "22px 20px", display: "flex", flexDirection: "column", gap: 16, overflowY: "auto" }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: "#303050", textTransform: "uppercase" }}>Step {stepIndex + 1} of {rights.steps.length}</div>
            <div style={{ fontSize: 23, lineHeight: 1.3, color: c.text, fontWeight: "normal" }}>{step.heading}</div>

            <div style={{ background: c.surface, border: `1px solid ${rights.color}28`, borderLeft: `3px solid ${rights.color}`, borderRadius: 8, padding: "14px 15px" }}>
              <div style={{ fontSize: 9, letterSpacing: 3, color: c.faint, textTransform: "uppercase", marginBottom: 8 }}>What to say</div>
              <div style={{ fontSize: 16, lineHeight: 1.65, color: c.text, fontStyle: "italic" }}>{step.script}</div>
            </div>

            <div style={{ background: c.surface, borderRadius: 8, padding: "12px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <div style={{ fontSize: 9, letterSpacing: 3, color: c.faint, textTransform: "uppercase" }}>Your legal right</div>
                {stateCode && step.legalKey && <Pill color={c.violet}>{stateCode} specific</Pill>}
              </div>
              <div style={{ fontSize: 13, lineHeight: 1.75, color: "#888" }}>{getLegalText(step)}</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, padding: "13px 20px 30px" }}>
            {stepIndex > 0 && (
              <button style={{ flex: 1, padding: "13px", background: "transparent", border: `1px solid ${c.border2}`, borderRadius: 8, color: c.muted, fontSize: 13, cursor: "pointer", fontFamily: "Georgia, serif" }} onClick={() => setStepIndex(i => i - 1)}>← Prev</button>
            )}
            {stepIndex < rights.steps.length - 1
              ? <button style={{ flex: 2, padding: "13px", background: rights.color, border: "none", borderRadius: 8, color: "#080810", fontSize: 13, cursor: "pointer", fontFamily: "Georgia, serif", fontWeight: "bold" }} onClick={() => setStepIndex(i => i + 1)}>Next Step →</button>
              : <button style={{ flex: 2, padding: "13px", background: c.green, border: "none", borderRadius: 8, color: "#080810", fontSize: 13, cursor: "pointer", fontFamily: "Georgia, serif", fontWeight: "bold" }} onClick={() => setScreen("home")}>✓ Done</button>
            }
          </div>
        </div>
      )}

      {/* ── STATE LAWS ── */}
      {screen === "laws" && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 20px 0", borderBottom: `1px solid ${c.border}`, background: c.surface }}>
            <button style={{ background: "none", border: "none", color: c.muted, fontSize: 12, cursor: "pointer", padding: 0, marginBottom: 10, letterSpacing: 1, fontFamily: "Georgia, serif" }} onClick={() => setScreen("home")}>← Back</button>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: c.muted }}>
                {stateLaw ? `${stateLaw.name}` : "Select a State"}
              </div>
              <button style={{ ...stateChipStyle, fontSize: 11 }} onClick={() => setShowStatePicker(true)}>
                📍 {stateCode || "Choose State"}
              </button>
            </div>
            <div style={{ display: "flex", borderTop: `1px solid ${c.border}` }}>
              {LAW_TABS.map(t => (
                <button key={t.key} style={{ flex: 1, padding: "10px 4px", background: "transparent", border: "none", borderTop: `2px solid ${lawsTab === t.key ? c.violet : "transparent"}`, color: lawsTab === t.key ? c.violet : c.faint, fontSize: 9, cursor: "pointer", fontFamily: "Georgia, serif", letterSpacing: 1, textTransform: "uppercase", marginTop: -1 }} onClick={() => setLawsTab(t.key)}>
                  {t.icon} {t.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 13, overflowY: "auto" }}>
            {!stateLaw ? (
              <div style={{ textAlign: "center", padding: "50px 20px", color: c.faint }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>📍</div>
                <div style={{ fontSize: 14 }}>Tap the state chip to select your state</div>
              </div>
            ) : (
              <>
                {lawsTab === "stopId" && (
                  <div style={{ background: c.surface, border: `1px solid ${c.violet}22`, borderRadius: 10, padding: "16px" }}>
                    <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: c.muted, marginBottom: 10 }}>🪪 Stop & Identify — {stateLaw.name}</div>
                    <div style={{ display: "inline-block", background: stateLaw.stopAndId ? "#0D2A0D" : "#2A0D0D", border: `1px solid ${stateLaw.stopAndId ? "#1A4A1A" : "#4A1A1A"}`, color: stateLaw.stopAndId ? c.green : c.red, borderRadius: 4, padding: "2px 10px", fontSize: 11, marginBottom: 12 }}>
                      {stateLaw.stopAndId ? "Must Identify" : "Not Required"}
                    </div>
                    <div style={{ fontSize: 14, lineHeight: 1.75, color: "#AAA" }}>{stateLaw.stopAndIdNote}</div>
                    <div style={{ marginTop: 12, fontSize: 12, color: c.faint, lineHeight: 1.65 }}>
                      {stateLaw.stopAndId ? "Refusing to identify could result in arrest. Provide your name calmly — nothing more." : "You may remain silent about your identity. Say: \"I am exercising my right to remain silent.\""}
                    </div>
                  </div>
                )}
                {lawsTab === "recording" && (
                  <div style={{ background: c.surface, border: `1px solid ${c.gold}22`, borderRadius: 10, padding: "16px" }}>
                    <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: c.muted, marginBottom: 10 }}>📷 Recording Police — {stateLaw.name}</div>
                    <div style={{ display: "inline-block", background: "#1A1A0D", border: "1px solid #3A3A1A", color: c.gold, borderRadius: 4, padding: "2px 10px", fontSize: 11, marginBottom: 12 }}>
                      {stateLaw.recording === "one-party" ? "One-Party Consent" : "Two-Party Consent"}
                    </div>
                    <div style={{ fontSize: 14, lineHeight: 1.75, color: "#AAA" }}>{stateLaw.recordingNote}</div>
                    <div style={{ marginTop: 12, fontSize: 12, color: c.faint, lineHeight: 1.65 }}>Recording police in public is a First Amendment right upheld by federal courts. Keep your distance and do not obstruct officers.</div>
                  </div>
                )}
                {lawsTab === "implied" && (
                  <div style={{ background: c.surface, border: `1px solid ${c.red}22`, borderRadius: 10, padding: "16px" }}>
                    <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: c.muted, marginBottom: 10 }}>🚔 Implied Consent / DUI Tests — {stateLaw.name}</div>
                    <div style={{ display: "inline-block", background: stateLaw.impliedConsent ? "#2A0D0D" : "#0D2A0D", border: `1px solid ${stateLaw.impliedConsent ? "#4A1A1A" : "#1A4A1A"}`, color: stateLaw.impliedConsent ? c.red : c.green, borderRadius: 4, padding: "2px 10px", fontSize: 11, marginBottom: 12 }}>
                      {stateLaw.impliedConsent ? "Implied Consent Applies" : "No Implied Consent Law"}
                    </div>
                    <div style={{ fontSize: 14, lineHeight: 1.75, color: "#AAA" }}>{stateLaw.impliedConsentNote}</div>
                    <div style={{ marginTop: 12, fontSize: 12, color: c.faint, lineHeight: 1.65 }}>
                      {stateLaw.impliedConsent ? "Refusing a chemical test carries civil penalties regardless of whether you're charged with DUI. Consult an attorney immediately." : "Consult an attorney if you face a DUI stop."}
                    </div>
                  </div>
                )}
                {lawsTab === "search" && (
                  <div style={{ background: c.surface, border: `1px solid ${c.blue}22`, borderRadius: 10, padding: "16px" }}>
                    <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: c.muted, marginBottom: 10 }}>🔍 Search & Seizure — {stateLaw.name}</div>
                    <div style={{ fontSize: 14, lineHeight: 1.75, color: "#AAA", marginBottom: 14 }}>{stateLaw.searchNote}</div>
                    <div style={{ background: "#08080F", borderRadius: 8, padding: "12px 14px" }}>
                      <div style={{ fontSize: 9, letterSpacing: 2, color: c.faint, textTransform: "uppercase", marginBottom: 8 }}>Always say</div>
                      <div style={{ fontStyle: "italic", color: c.text, fontSize: 15, lineHeight: 1.6 }}>"I do not consent to a search."</div>
                    </div>
                    <div style={{ marginTop: 12, fontSize: 12, color: c.faint, lineHeight: 1.65 }}>Saying this doesn't stop a search — but it preserves your rights if officers proceed without legal justification.</div>
                  </div>
                )}
                <div style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 8, padding: "12px 14px" }}>
                  <div style={{ fontSize: 9, letterSpacing: 2, color: c.faint, textTransform: "uppercase", marginBottom: 6 }}>Disclaimer</div>
                  <div style={{ fontSize: 12, color: "#2E2E45", lineHeight: 1.7 }}>General legal information only — not legal advice. Laws change. Consult a licensed attorney in {stateLaw.name} for advice specific to your situation.</div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── CONTACTS ── */}
      {screen === "contacts" && (
        <div style={{ flex: 1, padding: "20px", display: "flex", flexDirection: "column", gap: 11 }}>
          <button style={{ background: "none", border: "none", color: c.muted, fontSize: 12, cursor: "pointer", padding: 0, marginBottom: 2, letterSpacing: 1, fontFamily: "Georgia, serif", alignSelf: "flex-start" }} onClick={() => setScreen("home")}>← Back</button>
          <div style={{ fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: c.muted }}>Emergency Contacts</div>
          <div style={{ fontSize: 12, color: c.faint, marginBottom: 4 }}>Tap Call to dial directly.</div>

          {contacts.map((ct, i) => (
            <div key={i} style={{ background: c.surface, border: `1px solid ${c.border}`, borderRadius: 10, padding: "13px 15px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 14, color: c.text, marginBottom: 3 }}>{ct.name}</div>
                <div style={{ fontSize: 12, color: c.muted, fontFamily: "monospace" }}>{ct.number}</div>
              </div>
              <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
                <a href={`tel:${ct.number.replace(/\D/g, "")}`} style={{ background: "#0D1F0D", border: "1px solid #1A3A1A", borderRadius: 7, padding: "7px 13px", color: c.green, fontSize: 12, cursor: "pointer", fontFamily: "Georgia, serif", textDecoration: "none" }}>Call</a>
                {i >= EMERGENCY_CONTACTS.length && (
                  <button style={{ background: "none", border: "none", color: c.faint, fontSize: 20, cursor: "pointer" }} onClick={() => setContacts(cs => cs.filter((_, j) => j !== i))}>×</button>
                )}
              </div>
            </div>
          ))}

          {addingContact ? (
            <div style={{ background: c.surface, border: `1px solid ${c.border2}`, borderRadius: 10, padding: "13px", display: "flex", flexDirection: "column", gap: 8 }}>
              <input style={{ background: c.bg, border: `1px solid ${c.border2}`, borderRadius: 6, padding: "9px 11px", color: c.text, fontSize: 14, fontFamily: "Georgia, serif", outline: "none" }} placeholder="Name" value={newName} onChange={e => setNewName(e.target.value)} />
              <input style={{ background: c.bg, border: `1px solid ${c.border2}`, borderRadius: 6, padding: "9px 11px", color: c.text, fontSize: 14, fontFamily: "Georgia, serif", outline: "none" }} placeholder="Phone number" type="tel" value={newNumber} onChange={e => setNewNumber(e.target.value)} />
              <div style={{ display: "flex", gap: 7 }}>
                <button style={{ flex: 1, background: "#101025", border: `1px solid ${c.border2}`, borderRadius: 6, padding: "9px", color: c.violet, fontSize: 13, cursor: "pointer", fontFamily: "Georgia, serif" }} onClick={() => { if (newName && newNumber) { setContacts(cs => [...cs, { name: newName, number: newNumber }]); setNewName(""); setNewNumber(""); setAddingContact(false); } }}>Save</button>
                <button style={{ flex: 1, background: "#101025", border: `1px solid ${c.border2}`, borderRadius: 6, padding: "9px", color: c.faint, fontSize: 13, cursor: "pointer", fontFamily: "Georgia, serif" }} onClick={() => setAddingContact(false)}>Cancel</button>
              </div>
            </div>
          ) : (
            <button style={{ padding: "12px", background: c.surface, border: `1px solid ${c.border}`, borderRadius: 10, color: c.muted, fontSize: 12, cursor: "pointer", fontFamily: "Georgia, serif", textAlign: "center" }} onClick={() => setAddingContact(true)}>+ Add Personal Contact</button>
          )}
        </div>
      )}

      {/* ── STATE PICKER SHEET ── */}
      {showStatePicker && (
        <div style={{ position: "fixed", inset: 0, background: "#000000CC", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={() => setShowStatePicker(false)}>
          <div style={{ background: "#0E0E1C", border: `1px solid ${c.border2}`, borderRadius: "16px 16px 0 0", width: "100%", maxWidth: 480, maxHeight: "72vh", display: "flex", flexDirection: "column" }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: "15px 18px", borderBottom: `1px solid ${c.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: c.muted }}>Select Your State</span>
              <button style={{ background: "none", border: "none", color: c.muted, fontSize: 22, cursor: "pointer" }} onClick={() => setShowStatePicker(false)}>×</button>
            </div>
            <div style={{ overflowY: "auto", padding: "14px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 7 }}>
              {STATE_ABBRS.map(abbr => (
                <button key={abbr} style={{ background: stateCode === abbr ? "#1A1A40" : c.surface, border: `1px solid ${stateCode === abbr ? c.violet : c.border}`, borderRadius: 6, padding: "9px 4px", color: stateCode === abbr ? c.violet : c.muted, fontSize: 12, cursor: "pointer", fontFamily: "monospace", textAlign: "center", letterSpacing: 1 }}
                  onClick={() => { setStateCode(abbr); setGeoStatus("manual"); setShowStatePicker(false); }}>
                  {abbr}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── RECORDING BANNER ── */}
      {recording && (
        <div style={{ background: "#100808", borderTop: "1px solid #2A1111", padding: "8px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: c.red, letterSpacing: 2 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: pulse ? c.red : "#661111", display: "inline-block" }} />
            RECORDING IN PROGRESS
          </span>
          <span>{fmt(recordingTime)}</span>
        </div>
      )}
    </div>
  );
}
