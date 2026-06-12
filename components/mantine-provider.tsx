"use client";

import { MantineProvider } from "@mantine/core";
import { theme } from "@/lib/theme";

export function MantineProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MantineProvider theme={theme}>{children}</MantineProvider>;
}
