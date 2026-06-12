import {
  Button,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { ResponsiveContainer } from "@/components/responsive-container";

export default function Home() {
  return (
    <ResponsiveContainer
      h="100dvh"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Stack gap="lg" align="center" ta="center">
        <Stack gap="0" align="center">
          <Text
            size="sm"
            fw={600}
            c="teal"
            tt="uppercase"
            style={{ letterSpacing: "0.1em" }}
          >
            IT podpora
          </Text>

          <Title order={1}>Pomoc s počítačem a technikou</Title>
        </Stack>

        <Text c="dimmed" size="lg">
          Popište problém chatbotu. Pokud to nepůjde vyřešit online, technik dostane
          shrnutí a připraví se na váš hovor.
        </Text>

        <Button
          component="a"
          href="/chat"
          size="lg"
          radius="md"
          fullWidth
          color="teal"
        >
          Spustit chat
        </Button>
      </Stack>
    </ResponsiveContainer>
  );
}
