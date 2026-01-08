export default function VoiceSearch({ onResult }) {
  const listen = () => {
    const rec = new webkitSpeechRecognition();
    rec.lang = "en-US";
    rec.onresult = (e) => onResult(e.results[0][0].transcript);
    rec.start();
  };

  return <button onClick={listen}>🎤</button>;
}
