"use client";

import { useEffect, useState } from "react";
import { Center, Container, Loader, type ContainerProps } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

export function ResponsiveContainer({ children, ...props }: ContainerProps) {
  const [isReady, setIsReady] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 900px)", false, {
    getInitialValueInEffect: false,
  });

  useEffect(() => {
    setIsReady(true);
  }, []);

  if (!isReady) {
    return (
      <Center h={props.h ?? "100dvh"}>
        <Loader color="indigo" />
      </Center>
    );
  }

  return (
    <Container size={isDesktop ? "lg" : "xs"} p="xs" h="100dvh" w="100%" {...props}>
      {children}
    </Container>
  );
}
