export interface Market {
  id: string;
  title: string;
  description: string;
  image: string;
  contractAddress: string;
  outcomes: [string, string]; // [Yes outcome, No outcome]
  rules: string;
}

export const markets: Market[] = [
  {
    id: "epstein-cia-mossad",
    title: "Was Jeffrey Epstein a CIA/Mossad intelligence agent?",
    description:
      "Whether Jeffrey Epstein acted as an intelligence agent for the U.S. Central Intelligence Agency (CIA), Israeli intelligence (commonly referenced as Mossad), or both—e.g., through recruitment, direction, reporting, cover, or a comparable operational relationship—rather than solely as a private financier or criminal actor without such agency ties.",
    image: "",
    contractAddress: "0x157a7bc878c625b9f85136BC75Bdb7503a0C5171",
    outcomes: [
      "Yes, Epstein was a CIA and/or Mossad intelligence agent",
      "No, Epstein was not a CIA/Mossad intelligence agent",
    ],
    rules: `The market will resolve "Yes" if The Citizen Intelligence Review Board (Jeffrey Wernick, Bruce Fein, and Dennis Kucinich), acting in good faith and by majority vote where required, finds clear and convincing evidence that Jeffrey Epstein acted as an intelligence agent of the Central Intelligence Agency (CIA), Israeli intelligence (commonly referenced as Mossad), or both. For this purpose, "intelligence agent" includes a sustained operational relationship such as formal or informal recruitment, tasking, reporting to handlers, provision of cover, compartmented access, or other conduct characteristic of agency direction or cooperation—not merely social contact, speculation, or unverified media claims.

Otherwise, the market will resolve "No." That means the Review Board did not find clear and convincing evidence of such agency ties; isolated allegations, hearsay, or evidence that falls short of that standard is insufficient for a "Yes" resolution.

<strong>Market window:</strong> The market is active for eight (8) full weeks beginning May 1, 2026 at 12:00 AM Eastern Daylight Time (EDT) and ending June 26, 2026 at 11:59 PM EDT (the eight-week window). Trading, submissions, and other platform activity governed by these rules are understood to run for that eight-week period unless otherwise announced by the operator in writing.

<strong>Resolution:</strong> After the close of the eight-week window, The Citizen Intelligence Review Board (Jeffrey Wernick, Bruce Fein, and Dennis Kucinich) will resolve the market and may publish a written case summary explaining its determination. Unless the operator specifies a different deadline, resolution will be published within fourteen (14) calendar days after market close.

Find out more about review boards <a href="/docs?tab=review-boards" target="_blank" rel="noopener noreferrer" style="color: #2563eb; text-decoration: underline;">here</a>.`,
  },
];

export function getMarketById(id: string): Market | undefined {
  return markets.find((market) => market.id === id);
}

export function getAllMarkets(): Market[] {
  return markets;
}
