"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ChatBotIcon,
  SentIcon,
} from "@hugeicons/core-free-icons";
import {
  ActionIcon,
  Badge,
  Box,
  Group,
  Loader,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { ResponsiveContainer } from "@/components/responsive-container";
import { getMockReply } from "@/lib/mock-bot";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

function BotAvatar({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const iconSize = size === "sm" ? 14 : size === "lg" ? 22 : 16;

  return (
    <ThemeIcon
      size={size}
      radius="xl"
      variant="light"
      color="indigo"
      aria-hidden
    >
      <HugeiconsIcon icon={ChatBotIcon} size={iconSize} strokeWidth={1.5} />
    </ThemeIcon>
  );
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Ahoj! Jsem váš IT asistent. Napište, co vám nefunguje — třeba „Nejde mi Wi‑Fi“ nebo „Počítač se nespustí“.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!isTyping) {
      inputRef.current?.focus();
    }
  }, [isTyping]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text || isTyping) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    };

    const assistantCount = messages.filter((m) => m.role === "assistant").length;

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    await new Promise((resolve) => setTimeout(resolve, 700));

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content: getMockReply(assistantCount),
      },
    ]);
    setIsTyping(false);
  }

  return (
    <Box mih="100dvh" display="flex" style={{ alignItems: "center" }}>
      <ResponsiveContainer
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--mantine-spacing-md)",
        }}
      >
        <Paper
          component="header"
          p="sm"
          withBorder
          style={{
            position: "sticky",
            top: 0,
            zIndex: 10,
          }}
        >
          <Group gap="sm" wrap="nowrap">
            <ActionIcon
              component="a"
              href="/"
              variant="default"
              size="lg"
              radius="xl"
              aria-label="Zpět"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={18} strokeWidth={2} />
            </ActionIcon>

            <BotAvatar size="lg" />

            <Box style={{ flex: 1 }}>
              <Title order={5}>IT podpora</Title>
              <Text size="xs" c="dimmed">
                Asistent je připraven pomoct
              </Text>
            </Box>

            <Badge
              variant="light"
              color="green"
              leftSection={
                <Box
                  w={8}
                  h={8}
                  style={{
                    borderRadius: "50%",
                    backgroundColor: "var(--mantine-color-green-6)",
                  }}
                />
              }
            >
              Online
            </Badge>
          </Group>
        </Paper>

        <Paper
          withBorder
          style={{ flex: 1, minHeight: 0, overflow: "hidden" }}
        >
          <ScrollArea h="100%" type="auto" offsetScrollbars>
            <Stack gap="md" p="md">
            {messages.map((message) => (
              <Group
                key={message.id}
                gap="sm"
                align="flex-end"
                justify={message.role === "user" ? "flex-end" : "flex-start"}
                wrap="nowrap"
              >
                {message.role === "assistant" && <BotAvatar size="md" />}

                <Paper
                  maw="80%"
                  p="sm"
                  radius="lg"
                  withBorder={message.role === "assistant"}
                  bg={message.role === "user" ? "indigo" : "white"}
                  c={message.role === "user" ? "white" : undefined}
                  style={{
                    borderBottomRightRadius:
                      message.role === "user" ? "var(--mantine-radius-sm)" : undefined,
                    borderBottomLeftRadius:
                      message.role === "assistant" ? "var(--mantine-radius-sm)" : undefined,
                  }}
                >
                  <Text size="sm">
                    {message.content}
                  </Text>
                </Paper>
              </Group>
            ))}

            {isTyping && (
              <Group gap="sm" align="flex-start" wrap="nowrap">
                <BotAvatar size="md" />
                <Paper p="sm" radius="lg" withBorder>
                  <Loader size="xs" type="dots" />
                </Paper>
              </Group>
            )}

            <div ref={bottomRef} />
            </Stack>
          </ScrollArea>
        </Paper>

        <Paper
          component="form"
          onSubmit={handleSubmit}
        >
          <Group gap="sm" align="flex-end" wrap="nowrap">
            <TextInput
              ref={inputRef}
              flex={1}
              placeholder="Napište zprávu…"
              value={input}
              onChange={(event) => setInput(event.currentTarget.value)}
              disabled={isTyping}
              radius="md"
              size="md"
              autoFocus
              styles={{
                wrapper: {
                  "--input-bd": "var(--paper-border-color)",
                  "--input-bd-focus": "var(--mantine-color-indigo-6)",
                },
              }}
            />
            <ActionIcon
              type="submit"
              size="xl"
              radius="md"
              color="indigo"
              variant="filled"
              disabled={!input.trim() || isTyping}
              aria-label="Odeslat"
            >
              <HugeiconsIcon icon={SentIcon} size={18} strokeWidth={2} />
            </ActionIcon>
          </Group>
        </Paper>
      </ResponsiveContainer>
    </Box>
  );
}
