'use client'
import { getGoogleOAuthURL } from "./utils/functions";

export default function Home() {
  return (
    <div className="">
      <button onClick={() => {
        const googleConsentScreenURL = getGoogleOAuthURL();
        window.location.href = googleConsentScreenURL;
      }}>Connect to Gmail</button>
    </div>
  );
}
