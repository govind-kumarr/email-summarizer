"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [queryClient] = useState(() => new QueryClient());
  const pathName = usePathname();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex flex-col">
        <div className="p-4 border-b border-gray-300">
          <p>
            {pathName === "/" || pathName === "/dasboard"
              ? "Dashboard"
              : pathName === "/integrations"
              ? "Integrations"
              : pathName === "/inbox"
              ? "Inbox"
              : "Message Details"}
          </p>
        </div>
        {children}
      </div>
    </QueryClientProvider>
  );
}
