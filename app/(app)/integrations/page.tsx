"use client";

import { getGoogleOAuthURL } from "@/app/utils/google_oauth_functions";

export default function Integrations() {
  return (
    <div className="flex gap-4 p-4">
      <div
        className="flex flex-col items-center justify-center border-2 border-gray-300 rounded-lg p-4 cursor-pointer hover:shadow-lg"
        onClick={() => {
          const googleConsentScreenURL = getGoogleOAuthURL();
          window.location.href = googleConsentScreenURL;
        }}
      >
        <div>
          <img className="max-w-4" src={"/gmail.png"} />
        </div>
        <p>Connect to Gmail</p>
      </div>
    </div>
  );
}
