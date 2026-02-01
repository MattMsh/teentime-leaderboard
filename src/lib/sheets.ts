import { google } from "googleapis";

export interface Player {
  rank: number;
  name: string;
  score: number;
}

export async function getPlayers(): Promise<Player[]> {
  const credentials = process.env.GOOGLE_CREDENTIALS;
  const sheetId = process.env.GOOGLE_SHEET_ID;

  if (!credentials || !sheetId) {
    throw new Error("Missing GOOGLE_CREDENTIALS or GOOGLE_SHEET_ID env vars");
  }

  const auth = new google.auth.GoogleAuth({
    credentials: JSON.parse(credentials),
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: "A:B", // Name, Score columns
  });

  const rows = response.data.values;

  if (!rows || rows.length === 0) {
    return [];
  }

  // Skip header row, parse data
  const players = rows
    .slice(1)
    .filter((row) => row[0] && row[1])
    .map((row) => ({
      name: String(row[0]).trim(),
      score: parseInt(String(row[1]), 10) || 0,
    }))
    .sort((a, b) => b.score - a.score)
    .map((player, index) => ({
      ...player,
      rank: index + 1,
    }));

  return players;
}
