// Scene list: durations in seconds (re-time later to match the voiceover).
window.SCENES = [
  { id: 'S1', dur: 16, chap: '01 · FAN SLOW PROBLEM?', text: 'మీ ఇంట్లో Ceiling Fan Slowగా తిరుగుతోందా? చేతితో తిప్పితే మాత్రమే తిరుగుతుందా? వెంటనే Motor మార్చాల్సిన అవసరం లేదు. చిన్న Capacitor కూడా కారణం కావచ్చు. దాన్ని Multimeterతో ఎలా Test చేయాలో ఈరోజు తెలుసుకుందాం.' },
  { id: 'S2', dur: 14, chap: '02 · CAPACITOR అంటే ఏమిటి?', text: 'Capacitor అనేది Electrical Energyని తాత్కాలికంగా నిల్వ చేసే Component. దీనిలో రెండు Plates, వాటి మధ్య Dielectric ఉంటాయి. దీని Value Microfaradలో ఉంటుంది. ఉదాహరణకు 2.5 Microfarad.' },
  { id: 'S3', dur: 15, chap: '03 · FANలో CAPACITOR ఎలా పనిచేస్తుంది?', text: 'Ceiling Fanలో Main Winding, Auxiliary Winding ఉంటాయి. Capacitor Auxiliary Windingలో Currentకు Phase Shift ఇస్తుంది. దీంతో Rotating Magnetic Field ఏర్పడి Rotor తిరుగుతుంది.' },
  { id: 'S4', dur: 15, chap: '04 · CAPACITOR FAULT లక్షణాలు', text: 'Capacitor Weak అయితే Fan Slowగా తిరుగుతుంది, Start అవ్వడానికి ఇబ్బంది పడుతుంది, Hum Sound రావచ్చు. కానీ Low Voltage, Bearing సమస్య, Winding Fault, Mechanical Friction కూడా కారణాలు కావచ్చు. అందుకే Testing తప్పనిసరి.' },
  { id: 'S4A', dur: 15, chap: '★ మీ SUPPORT కావాలి', text: 'హాయ్ ఫ్రెండ్స్, ఒక్క నిమిషం. మీ కోసం నేను కొన్ని Paid Tools ఉపయోగించి ఈ వీడియో చేస్తున్నాను. నాకు మీ Support కావాలి. వీడియో నచ్చితే Subscribe చేయండి, Share చేయండి. ఈ వీడియోకి 1000 Likes Expect చేస్తున్నాను!' },
  { id: 'S5', dur: 20, chap: '05 · MULTIMETERతో TESTING', text: 'Testing కోసం ముందుగా Supply OFF చేసి, Testerతో Verify చేయండి. Discharge Resistorతో Capacitorను సురక్షితంగా Discharge చేయండి. Screwdriverతో Short చేయకండి. Wires Disconnect చేసి, Multimeterను Capacitance Modeలో పెట్టి, Probesను Terminalsకు కలపండి.' },
  { id: 'S6', dur: 14, chap: '06 · READING అర్థం చేసుకోవడం', text: '2.5 Microfarad Capacitorకు Tolerance ప్లస్ మైనస్ 5 శాతం అయితే, 2.375 నుంచి 2.625 వరకు Reading సరైనది. 2.48 వస్తే OK. 1.2 లేదా Zero లేదా OL వస్తే Capacitor Faulty.' },
  { id: 'S7', dur: 11, chap: '07 · సరైన REPLACEMENT', text: 'కొత్తది కొనేటప్పుడు అదే Microfarad Value, సమానమైన లేదా ఎక్కువ Voltage Rating ఉన్న Motor Run Capacitorనే ఎంచుకోండి.' },
  { id: 'S9', dur: 10, chap: '08 · SUMMARY', text: 'ఈ వీడియో ఉపయోగపడితే Like చేయండి, Share చేయండి. Amarender Gajula Official ఛానల్‌ను Subscribe చేయండి. ధన్యవాదాలు!' },
];
