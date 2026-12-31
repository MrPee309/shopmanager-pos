import { useEffect, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";

type Props = { onDetected: (code: string) => void };

export default function Scanner({ onDetected }: Props) {
  const [error, setError] = useState("");
  useEffect(() => {
    const scanner = new Html5Qrcode("barcode-reader");
    let stopped = false;
    scanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: { width: 250, height: 150 } },
      (decodedText) => {
        if (!stopped) {
          onDetected(decodedText);
          stopped = true;
          scanner.stop().catch(() => undefined);
        }
      },
      () => undefined
    ).catch((e: unknown) => setError(e instanceof Error ? e.message : "Camera could not start"));
    return () => {
      stopped = true;
      scanner.stop().catch(() => undefined);
    };
  }, [onDetected]);
  return <section className="panel">
    <h2>Barcode scanner</h2>
    <p>Allow camera access. Use HTTPS when testing from a phone.</p>
    <div id="barcode-reader" />
    {error && <p className="error">{error}</p>}
  </section>;
}
