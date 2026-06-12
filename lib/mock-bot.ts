const MOCK_REPLIES = [
  "Díky za popis. Jaký máte operační systém — Windows, macOS, nebo něco jiného?",
  "Rozumím. Co jste už sami zkusili vyřešit?",
  "Dobře. Vidíte nějakou chybovou hlášku? Pokud ano, napište ji co nejpřesněji.",
  "Zkuste zařízení úplně vypnout, chvíli počkat a znovu zapnout. Pomohlo to?",
  "Pokud problém přetrvává, zavolejte technikovi za 2 minuty — připraví se na váš hovor.",
];

export function getMockReply(assistantMessageCount: number): string {
  const index = Math.min(assistantMessageCount, MOCK_REPLIES.length - 1);
  return MOCK_REPLIES[index];
}
