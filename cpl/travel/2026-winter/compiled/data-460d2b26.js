(function () {
  const DATA = {
 "players": [
  {
   "name": "Jennifer Laroque",
   "gender": "Female",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 8,
   "losses": 0,
   "pointsWon": 168,
   "totalPointsAgainst": 114,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 54,
   "ppg": 21,
   "leagueRank": 5,
   "rating": 2.1,
   "ratingGames": 8,
   "confidence": 37,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -2.1,
   "playerId": "e870b473-4955-4ccf-82ce-88f72bf2d917",
   "ratingStart": 1.6
  },
  {
   "name": "Risa Scott-Smith",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 86,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 40,
   "ppg": 21,
   "leagueRank": 1,
   "rating": 3,
   "ratingGames": 6,
   "confidence": 39,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": -0.1,
   "playerId": "5104ee51-fe1b-45d4-b3db-bdb759a0c2e7",
   "ratingStart": 1.6
  },
  {
   "name": "Katie Li",
   "gender": "Female",
   "team": "Open Play",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 5,
   "losses": 0,
   "pointsWon": 105,
   "totalPointsAgainst": 68,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 0,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 37,
   "ppg": 21,
   "leagueRank": 3,
   "rating": 2.1,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": -0.6,
   "playerId": "b9087267-ae35-4c4d-baf5-90a51346fb9b",
   "ratingStart": 0.5
  },
  {
   "name": "Donna Shabinaw",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 91,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 35,
   "ppg": 21,
   "leagueRank": 4,
   "rating": 0.4,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -1.7,
   "playerId": "b76b0425-e8ac-48b3-aa4e-cbb462179fbe",
   "ratingStart": -0.5
  },
  {
   "name": "Emilie Chen",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 97,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 29,
   "ppg": 21,
   "leagueRank": 2,
   "rating": 1.3,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 2.3,
   "strengthOfOpponents": 0.3,
   "playerId": "687b560f-a768-4766-ab41-1a1bc3dbfb47",
   "ratingStart": -0.1
  },
  {
   "name": "Sophie O’Driscoll",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 13,
   "losses": 1,
   "pointsWon": 286,
   "totalPointsAgainst": 184,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 1,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 92.9,
   "diff": 102,
   "ppg": 20.4,
   "leagueRank": 8,
   "rating": 3.8,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": -0.1,
   "playerId": "40f98b81-c10a-4e0b-9154-3a8ffa3d784c",
   "ratingStart": 0.8
  },
  {
   "name": "Elizabeth Krebs",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 13,
   "losses": 1,
   "pointsWon": 283,
   "totalPointsAgainst": 200,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 92.9,
   "diff": 83,
   "ppg": 20.2,
   "leagueRank": 7,
   "rating": 3,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.2,
   "playerId": "d9e6d209-acce-4fc1-ad2b-1b944fd3e45c",
   "ratingStart": -0.1
  },
  {
   "name": "Ricki Cohen",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 13,
   "losses": 1,
   "pointsWon": 292,
   "totalPointsAgainst": 212,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 1,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 92.9,
   "diff": 80,
   "ppg": 20.9,
   "leagueRank": 10,
   "rating": 3.6,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.5,
   "playerId": "a9094665-d5af-440c-b9b1-05403739512c",
   "ratingStart": 1.3
  },
  {
   "name": "Jennifer Applebee",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 13,
   "wins": 12,
   "losses": 1,
   "pointsWon": 268,
   "totalPointsAgainst": 188,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 92.3,
   "diff": 80,
   "ppg": 20.6,
   "leagueRank": 6,
   "rating": 3.1,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -0.7,
   "playerId": "fee5a8cb-84fc-4d3f-abbe-99d91c2dc9a3",
   "ratingStart": 0.9
  },
  {
   "name": "Marina Volpe",
   "gender": "Female",
   "team": "PKLD",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 12,
   "losses": 1,
   "pointsWon": 264,
   "totalPointsAgainst": 213,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 1,
   "clutchWins": 5,
   "clutchLosses": 0,
   "winPct": 92.3,
   "diff": 51,
   "ppg": 20.3,
   "leagueRank": 14,
   "rating": 1.8,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.4,
   "playerId": "cb063892-906f-4769-8815-2a87da5bf426",
   "ratingStart": 0.5
  },
  {
   "name": "Melissa Mackey",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 11,
   "losses": 1,
   "pointsWon": 250,
   "totalPointsAgainst": 177,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 1,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 91.7,
   "diff": 73,
   "ppg": 20.8,
   "leagueRank": 12,
   "rating": 2.2,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": -0.4,
   "playerId": "eb92331b-662d-4f91-bf8a-aa8b93c0c02b",
   "ratingStart": 0.3
  },
  {
   "name": "Kristin Duva",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 9,
   "losses": 1,
   "pointsWon": 207,
   "totalPointsAgainst": 178,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 1,
   "clutchWins": 5,
   "clutchLosses": 0,
   "winPct": 90,
   "diff": 29,
   "ppg": 20.7,
   "leagueRank": 19,
   "rating": 1,
   "ratingGames": 10,
   "confidence": 48,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.5,
   "playerId": "33bedbfd-6715-4614-8662-650a8bc4c678",
   "ratingStart": 0.3
  },
  {
   "name": "Maureen Bruno",
   "gender": "Female",
   "team": "PKLD",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 12,
   "losses": 2,
   "pointsWon": 282,
   "totalPointsAgainst": 221,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 2,
   "clutchWins": 4,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 61,
   "ppg": 20.1,
   "leagueRank": 17,
   "rating": 2.8,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -0.2,
   "playerId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7",
   "ratingStart": 0.3
  },
  {
   "name": "Petra Jones",
   "gender": "Female",
   "team": "PKLD",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 12,
   "losses": 2,
   "pointsWon": 281,
   "totalPointsAgainst": 223,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 2,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 85.7,
   "diff": 58,
   "ppg": 20.1,
   "leagueRank": 25,
   "rating": 0.9,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.9,
   "playerId": "fae801e4-0589-4d19-a58b-2c4d3586299a",
   "ratingStart": -0.2
  },
  {
   "name": "Katy Taylor",
   "gender": "Female",
   "team": "One Love",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 143,
   "totalPointsAgainst": 106,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 37,
   "ppg": 20.4,
   "leagueRank": 20,
   "rating": 1.2,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -1.3,
   "playerId": "2827e15f-71d2-4ced-9841-c5f224f98339",
   "ratingStart": 0.8
  },
  {
   "name": "Kellie Roshak",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 145,
   "totalPointsAgainst": 113,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 85.7,
   "diff": 32,
   "ppg": 20.7,
   "leagueRank": 15,
   "rating": 3.1,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.2,
   "playerId": "fd9c829a-50de-40a1-8342-7a6afe0fc7b4",
   "ratingStart": 2.2
  },
  {
   "name": "Joan Rudderow",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 145,
   "totalPointsAgainst": 116,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 85.7,
   "diff": 29,
   "ppg": 20.7,
   "leagueRank": 9,
   "rating": 2.6,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 1.1,
   "playerId": "dca2ce61-749b-421c-9205-0a16fc656a36",
   "ratingStart": 0.5
  },
  {
   "name": "Thuy Heng",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 142,
   "totalPointsAgainst": 116,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 26,
   "ppg": 20.3,
   "leagueRank": 16,
   "rating": 2.3,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.2,
   "playerId": "276b5c47-aaf3-43e4-b59e-009bc65f355b",
   "ratingStart": 1.7
  },
  {
   "name": "Sandy Andersson",
   "gender": "Female",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 141,
   "totalPointsAgainst": 117,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 24,
   "ppg": 20.1,
   "leagueRank": 36,
   "rating": 0.2,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -1.6,
   "playerId": "1dc4f38a-9dfe-4fbf-8d96-297ab0d380b3",
   "ratingStart": 0.7
  },
  {
   "name": "Denise Rempson",
   "gender": "Female",
   "team": "Open Play",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 11,
   "losses": 2,
   "pointsWon": 264,
   "totalPointsAgainst": 217,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 2,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 84.6,
   "diff": 47,
   "ppg": 20.3,
   "leagueRank": 26,
   "rating": 2.8,
   "ratingGames": 13,
   "confidence": 50,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.1,
   "playerId": "2e13698d-f902-43c1-b5b1-226d40d7af3d",
   "ratingStart": 2.5
  },
  {
   "name": "Janine Thompson",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 10,
   "losses": 2,
   "pointsWon": 237,
   "totalPointsAgainst": 181,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 56,
   "ppg": 19.8,
   "leagueRank": 27,
   "rating": 3.6,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.4,
   "playerId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae",
   "ratingStart": 2.6
  },
  {
   "name": "Jackie Bowes",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 12,
   "wins": 10,
   "losses": 2,
   "pointsWon": 246,
   "totalPointsAgainst": 196,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 2,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 50,
   "ppg": 20.5,
   "leagueRank": 30,
   "rating": 1.6,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.3,
   "playerId": "a111c97f-aba4-4850-902b-0730e2160f76",
   "ratingStart": 0.2
  },
  {
   "name": "Jane Pascua",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 124,
   "totalPointsAgainst": 78,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 46,
   "ppg": 20.7,
   "leagueRank": 11,
   "rating": 4.1,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.1,
   "playerId": "5c79bec7-67d9-4d8b-beef-a6f423475522",
   "ratingStart": 1.8
  },
  {
   "name": "Kathy Hemphill",
   "gender": "Female",
   "team": "PKLD",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 124,
   "totalPointsAgainst": 89,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 35,
   "ppg": 20.7,
   "leagueRank": 18,
   "rating": 1.9,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.5,
   "playerId": "4fb3622b-f66a-4788-bed9-a9dfc0814b5e",
   "ratingStart": -0.1
  },
  {
   "name": "Jessica Weinberg",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 114,
   "totalPointsAgainst": 89,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 25,
   "ppg": 19,
   "leagueRank": 21,
   "rating": 1.1,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.7,
   "playerId": "76a5d9e2-4abe-4656-bc37-5a340a4aeaba",
   "ratingStart": -0.9
  },
  {
   "name": "Dana Riley",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 120,
   "totalPointsAgainst": 98,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 22,
   "ppg": 20,
   "leagueRank": 22,
   "rating": 0.5,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.3,
   "playerId": "542ae5cf-f5df-4257-9b9b-d61cb0b6e735",
   "ratingStart": -1
  },
  {
   "name": "Linda Johns",
   "gender": "Female",
   "team": "PKLD",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 120,
   "totalPointsAgainst": 99,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 21,
   "ppg": 20,
   "leagueRank": 35,
   "rating": -0.1,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -1.1,
   "playerId": "36cebb3b-4b08-456f-91f6-6fcdf4262e73",
   "ratingStart": -1.1
  },
  {
   "name": "Lynn Bresnahan",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 124,
   "totalPointsAgainst": 107,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 17,
   "ppg": 20.7,
   "leagueRank": 46,
   "rating": -1.1,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": -1.4,
   "playerId": "dfc7b259-63e3-4fbe-bb0f-0eab2f84f4a8",
   "ratingStart": -0.6
  },
  {
   "name": "Elisabeth Marshall",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 117,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 12,
   "ppg": 19.5,
   "leagueRank": 51,
   "rating": -0.7,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": -0.3,
   "playerId": "2036b1b8-bfb1-49e9-8a36-3e2d91bc336a",
   "ratingStart": -1
  },
  {
   "name": "Mary Fair",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 118,
   "totalPointsAgainst": 107,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 11,
   "ppg": 19.7,
   "leagueRank": 48,
   "rating": 0.4,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.4,
   "playerId": "66acdf95-131a-4d7d-89d7-2fe93406d61b",
   "ratingStart": -0.2
  },
  {
   "name": "Enid Lum",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 112,
   "totalPointsAgainst": 109,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 3,
   "ppg": 18.7,
   "leagueRank": 54,
   "rating": 0.9,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -1.9,
   "strengthOfOpponents": -0.2,
   "playerId": "fa4eb637-9da5-4418-9135-c41cca7e6ced",
   "ratingStart": 0.1
  },
  {
   "name": "Alexis Kerven",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 13,
   "losses": 3,
   "pointsWon": 330,
   "totalPointsAgainst": 232,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 81.3,
   "diff": 98,
   "ppg": 20.6,
   "leagueRank": 13,
   "rating": 4.8,
   "ratingGames": 16,
   "confidence": 59,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.8,
   "playerId": "a2b836f4-8bfa-4baf-b01a-e342f5947c04",
   "ratingStart": 0.8
  },
  {
   "name": "Angie Ratkowitz",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 101,
   "totalPointsAgainst": 78,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 23,
   "ppg": 20.2,
   "leagueRank": 40,
   "rating": 1.1,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -1.1,
   "playerId": "2912d9de-09e7-4b21-b93e-ae84f2f8fe93",
   "ratingStart": 1.1
  },
  {
   "name": "Mary Brown",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 102,
   "totalPointsAgainst": 86,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 16,
   "ppg": 20.4,
   "leagueRank": 32,
   "rating": 0.4,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": -0.2,
   "playerId": "897fe15d-53f7-4a9e-b352-6e8eda8960a2",
   "ratingStart": -0.1
  },
  {
   "name": "Lanz Santos",
   "gender": "Female",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 101,
   "totalPointsAgainst": 87,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 14,
   "ppg": 20.2,
   "leagueRank": 52,
   "rating": -0.1,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -1,
   "playerId": "bd10ce5c-8ee4-4df1-a2f5-20b49a1a8b37",
   "ratingStart": -0.2
  },
  {
   "name": "Carmen Ford",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 96,
   "totalPointsAgainst": 87,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 9,
   "ppg": 19.2,
   "leagueRank": 53,
   "rating": 1.2,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.6,
   "playerId": "03a2d697-767c-43c3-8d2f-5791c538cf1f",
   "ratingStart": 0.5
  },
  {
   "name": "Taylor Leuck",
   "gender": "Female",
   "team": "One Love",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 283,
   "totalPointsAgainst": 196,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 78.6,
   "diff": 87,
   "ppg": 20.2,
   "leagueRank": 23,
   "rating": 2.8,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": -0.4,
   "playerId": "72954591-9ccc-4961-8505-b9da6cee2320",
   "ratingStart": 0.2
  },
  {
   "name": "Jaerene Medeiros",
   "gender": "Female",
   "team": "One Love",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 281,
   "totalPointsAgainst": 198,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 78.6,
   "diff": 83,
   "ppg": 20.1,
   "leagueRank": 24,
   "rating": 3.1,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.1,
   "playerId": "ee6add19-54b8-42db-b4ea-81ea6c1ec00a",
   "ratingStart": 0
  },
  {
   "name": "Jerzie-Ann Coppola",
   "gender": "Female",
   "team": "One Love",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 284,
   "totalPointsAgainst": 205,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 78.6,
   "diff": 79,
   "ppg": 20.3,
   "leagueRank": 28,
   "rating": 2.3,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -0.6,
   "playerId": "d324c1b4-fb13-47d4-b380-f8427448308a",
   "ratingStart": 0.9
  },
  {
   "name": "Barbara Hand",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 281,
   "totalPointsAgainst": 230,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 4,
   "clutchLosses": 0,
   "winPct": 78.6,
   "diff": 51,
   "ppg": 20.1,
   "leagueRank": 29,
   "rating": 3,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.1,
   "playerId": "a04312ab-d364-478d-8329-503d278a6824",
   "ratingStart": 0.9
  },
  {
   "name": "Adrienne Keenan",
   "gender": "Female",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 272,
   "totalPointsAgainst": 222,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 78.6,
   "diff": 50,
   "ppg": 19.4,
   "leagueRank": 45,
   "rating": 0.8,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.7,
   "playerId": "fd98430d-66ed-4706-9740-569c723ace62",
   "ratingStart": -1.3
  },
  {
   "name": "Jordan Flavell-Boney",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 274,
   "totalPointsAgainst": 225,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 78.6,
   "diff": 49,
   "ppg": 19.6,
   "leagueRank": 43,
   "rating": 2.2,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.7,
   "playerId": "e03ecaf9-5a29-4fca-b544-ae92c3226cec",
   "ratingStart": 0.7
  },
  {
   "name": "Olga Khalev",
   "gender": "Female",
   "team": "Open Play",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 10,
   "losses": 3,
   "pointsWon": 263,
   "totalPointsAgainst": 193,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 76.9,
   "diff": 70,
   "ppg": 20.2,
   "leagueRank": 31,
   "rating": 3.2,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0,
   "playerId": "429103e6-a3b1-4cb1-853d-bb4b849df001",
   "ratingStart": 1.4
  },
  {
   "name": "Grace Brennan",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 10,
   "losses": 3,
   "pointsWon": 257,
   "totalPointsAgainst": 212,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 76.9,
   "diff": 45,
   "ppg": 19.8,
   "leagueRank": 34,
   "rating": 1.7,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.5,
   "playerId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "ratingStart": 0.3
  },
  {
   "name": "Sharon Oddy",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 13,
   "wins": 10,
   "losses": 3,
   "pointsWon": 255,
   "totalPointsAgainst": 216,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 76.9,
   "diff": 39,
   "ppg": 19.6,
   "leagueRank": 37,
   "rating": 1.7,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.2,
   "playerId": "697e9a10-3950-4376-96f8-8b1f083875f1",
   "ratingStart": 0.4
  },
  {
   "name": "Christine Algozo",
   "gender": "Female",
   "team": "Open Play",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 10,
   "losses": 3,
   "pointsWon": 254,
   "totalPointsAgainst": 228,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 76.9,
   "diff": 26,
   "ppg": 19.5,
   "leagueRank": 58,
   "rating": 0.6,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.1,
   "playerId": "67afa47c-0543-4eb0-a949-fd28b870d20c",
   "ratingStart": 0.4
  },
  {
   "name": "Tracy Kaban",
   "gender": "Female",
   "team": "One Love",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 9,
   "losses": 3,
   "pointsWon": 243,
   "totalPointsAgainst": 180,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 75,
   "diff": 63,
   "ppg": 20.3,
   "leagueRank": 33,
   "rating": 2.9,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.3,
   "playerId": "ca3da64e-b479-46c8-a6ef-e9a5430c12c5",
   "ratingStart": 1.6
  },
  {
   "name": "Hoa Le",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 9,
   "losses": 3,
   "pointsWon": 241,
   "totalPointsAgainst": 187,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 75,
   "diff": 54,
   "ppg": 20.1,
   "leagueRank": 39,
   "rating": 0.1,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -1.5,
   "playerId": "cf2d67cb-628e-4dfc-9def-edbf281abe2f",
   "ratingStart": -1.6
  },
  {
   "name": "Kat Ramas",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 9,
   "losses": 3,
   "pointsWon": 237,
   "totalPointsAgainst": 184,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 53,
   "ppg": 19.8,
   "leagueRank": 44,
   "rating": 1.6,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -1,
   "playerId": "19d86add-8a45-4b93-820f-b68cb396e595",
   "ratingStart": -0.6
  },
  {
   "name": "Nina Cavalcanti",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 9,
   "losses": 3,
   "pointsWon": 233,
   "totalPointsAgainst": 180,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 53,
   "ppg": 19.4,
   "leagueRank": 41,
   "rating": 3.8,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -0.2,
   "playerId": "267e7e05-addf-4fa7-aa02-5d2a7e0ff990",
   "ratingStart": 1.7
  },
  {
   "name": "Linda Goss",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 6,
   "losses": 2,
   "pointsWon": 164,
   "totalPointsAgainst": 135,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 75,
   "diff": 29,
   "ppg": 20.5,
   "leagueRank": 38,
   "rating": 2,
   "ratingGames": 8,
   "confidence": 44,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -1.1,
   "playerId": "14e5edae-ff22-415b-8267-d46a2117ed8d",
   "ratingStart": 2.1
  },
  {
   "name": "Lynne Walrod",
   "gender": "Female",
   "team": "One Love",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 3,
   "losses": 1,
   "pointsWon": 82,
   "totalPointsAgainst": 70,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 12,
   "ppg": 20.5,
   "leagueRank": 65,
   "rating": 2.2,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": 2.3,
   "strengthOfOpponents": 1.5,
   "playerId": "779942b7-7f8c-45bd-ba33-9c07bd261d23",
   "ratingStart": 1.5
  },
  {
   "name": "Debi Mcdonald",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 8,
   "losses": 3,
   "pointsWon": 219,
   "totalPointsAgainst": 192,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 3,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 72.7,
   "diff": 27,
   "ppg": 19.9,
   "leagueRank": 61,
   "rating": 1,
   "ratingGames": 11,
   "confidence": 49,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.4,
   "playerId": "9d83f1a4-547c-43e9-85b3-cb5fa8391bff",
   "ratingStart": 1.1
  },
  {
   "name": "Leila Zsebenyi",
   "gender": "Female",
   "team": "Open Play",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 8,
   "losses": 3,
   "pointsWon": 218,
   "totalPointsAgainst": 200,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 3,
   "clutchWins": 5,
   "clutchLosses": 1,
   "winPct": 72.7,
   "diff": 18,
   "ppg": 19.8,
   "leagueRank": 67,
   "rating": 0.6,
   "ratingGames": 11,
   "confidence": 50,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.1,
   "playerId": "0a136cf6-2a64-4d8a-8acc-6d0890d72c42",
   "ratingStart": 0.6
  },
  {
   "name": "Virna Schuck",
   "gender": "Female",
   "team": "Open Play",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 10,
   "losses": 4,
   "pointsWon": 268,
   "totalPointsAgainst": 218,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 71.4,
   "diff": 50,
   "ppg": 19.1,
   "leagueRank": 57,
   "rating": 1.8,
   "ratingGames": 14,
   "confidence": 55,
   "strengthOfPartners": 2.1,
   "strengthOfOpponents": 0.5,
   "playerId": "39d80b41-0804-4cc7-b92f-b225849bb720",
   "ratingStart": 0.9
  },
  {
   "name": "Yanwen Yin",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 10,
   "losses": 4,
   "pointsWon": 277,
   "totalPointsAgainst": 236,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 4,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 41,
   "ppg": 19.8,
   "leagueRank": 49,
   "rating": 1.6,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -1,
   "strengthOfOpponents": -0.5,
   "playerId": "f6b907d4-c474-4b19-a0d3-ad1b97b6d212",
   "ratingStart": -0.6
  },
  {
   "name": "Emiliya Mizrahi",
   "gender": "Female",
   "team": "Open Play",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 143,
   "totalPointsAgainst": 107,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 71.4,
   "diff": 36,
   "ppg": 20.4,
   "leagueRank": 50,
   "rating": 1.2,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": -0.6,
   "playerId": "f173be84-93c7-46b8-b828-d44ddc52d63c",
   "ratingStart": 0.2
  },
  {
   "name": "Jennifer Kasnadi",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 143,
   "totalPointsAgainst": 119,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 71.4,
   "diff": 24,
   "ppg": 20.4,
   "leagueRank": 47,
   "rating": 1.7,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.1,
   "playerId": "43e3e482-aa27-49c2-a18f-59a7abdbc7ba",
   "ratingStart": 1.1
  },
  {
   "name": "Liz Luppino-Heck",
   "gender": "Female",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 139,
   "totalPointsAgainst": 116,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 71.4,
   "diff": 23,
   "ppg": 19.9,
   "leagueRank": 66,
   "rating": -0.3,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -1.4,
   "playerId": "2c711c77-c2f8-4d2a-b9c0-c28d9e56f327",
   "ratingStart": -0.6
  },
  {
   "name": "Filomena Rega",
   "gender": "Female",
   "team": "PKLD",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 135,
   "totalPointsAgainst": 130,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 71.4,
   "diff": 5,
   "ppg": 19.3,
   "leagueRank": 90,
   "rating": -0.6,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -1.1,
   "playerId": "b466c6a0-1ec9-4148-819b-972cc37ca5ec",
   "ratingStart": 0.2
  },
  {
   "name": "Corie Stone",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 7,
   "losses": 3,
   "pointsWon": 195,
   "totalPointsAgainst": 155,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 70,
   "diff": 40,
   "ppg": 19.5,
   "leagueRank": 59,
   "rating": 1.6,
   "ratingGames": 10,
   "confidence": 50,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0,
   "playerId": "c8d0efa3-d55c-4c90-a7f1-181f045702d0",
   "ratingStart": 0.7
  },
  {
   "name": "Maria Borges",
   "gender": "Female",
   "team": "Montville",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 7,
   "losses": 3,
   "pointsWon": 201,
   "totalPointsAgainst": 167,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 70,
   "diff": 34,
   "ppg": 20.1,
   "leagueRank": 55,
   "rating": 2,
   "ratingGames": 10,
   "confidence": 47,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.1,
   "playerId": "6bb662c7-ff1f-44b2-ad03-07a4c87eb51a",
   "ratingStart": 1.2
  },
  {
   "name": "Deirdre Zohlman",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 9,
   "losses": 4,
   "pointsWon": 246,
   "totalPointsAgainst": 189,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 69.2,
   "diff": 57,
   "ppg": 18.9,
   "leagueRank": 64,
   "rating": 1.7,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.4,
   "playerId": "f9fffb3c-b254-4953-b53c-55bcc43c583b",
   "ratingStart": 0.6
  },
  {
   "name": "Jessica Kopec",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 13,
   "wins": 9,
   "losses": 4,
   "pointsWon": 257,
   "totalPointsAgainst": 214,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 69.2,
   "diff": 43,
   "ppg": 19.8,
   "leagueRank": 56,
   "rating": 0.4,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": -0.2,
   "playerId": "3b6e4a3b-d867-475c-9418-ea6f854b8dd8",
   "ratingStart": -0.7
  },
  {
   "name": "Lynette Pil",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 9,
   "losses": 4,
   "pointsWon": 250,
   "totalPointsAgainst": 219,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 4,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 69.2,
   "diff": 31,
   "ppg": 19.2,
   "leagueRank": 60,
   "rating": 2.1,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": -0.2,
   "playerId": "92b709b8-b68c-436f-95e5-d9db2908cc3c",
   "ratingStart": 0.3
  },
  {
   "name": "Lily Hahn",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 11,
   "losses": 5,
   "pointsWon": 315,
   "totalPointsAgainst": 230,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 68.8,
   "diff": 85,
   "ppg": 19.7,
   "leagueRank": 42,
   "rating": 3.3,
   "ratingGames": 16,
   "confidence": 60,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.3,
   "playerId": "25f3341a-bb15-4f08-b0d5-11b8d78c8833",
   "ratingStart": 0.7
  },
  {
   "name": "Anabel Mesa",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 11,
   "losses": 5,
   "pointsWon": 296,
   "totalPointsAgainst": 255,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 68.8,
   "diff": 41,
   "ppg": 18.5,
   "leagueRank": 70,
   "rating": 1.4,
   "ratingGames": 16,
   "confidence": 58,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -0.6,
   "playerId": "4013952e-b72e-4647-a22c-8ce9cf862a9a",
   "ratingStart": 1.1
  },
  {
   "name": "Susan Bluni",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 11,
   "losses": 5,
   "pointsWon": 313,
   "totalPointsAgainst": 280,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 5,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 68.8,
   "diff": 33,
   "ppg": 19.6,
   "leagueRank": 68,
   "rating": 0.6,
   "ratingGames": 16,
   "confidence": 59,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.2,
   "playerId": "0a1213eb-97d7-475b-a8d3-bc1828c31027",
   "ratingStart": -0.4
  },
  {
   "name": "Makayla Bucci",
   "gender": "Female",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 10,
   "losses": 5,
   "pointsWon": 299,
   "totalPointsAgainst": 257,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 5,
   "clutchWins": 5,
   "clutchLosses": 2,
   "winPct": 66.7,
   "diff": 42,
   "ppg": 19.9,
   "leagueRank": 69,
   "rating": 0.3,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.8,
   "playerId": "1ed4c267-52de-4ba6-8875-289f9725579d",
   "ratingStart": -1
  },
  {
   "name": "Alaina Ellis",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 8,
   "losses": 4,
   "pointsWon": 235,
   "totalPointsAgainst": 207,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 4,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 66.7,
   "diff": 28,
   "ppg": 19.6,
   "leagueRank": 63,
   "rating": 1,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.1,
   "playerId": "2109b423-9da6-46ff-8daa-827898b54446",
   "ratingStart": -0.2
  },
  {
   "name": "Ly Kim",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 8,
   "losses": 4,
   "pointsWon": 234,
   "totalPointsAgainst": 208,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 4,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 26,
   "ppg": 19.5,
   "leagueRank": 74,
   "rating": 0.9,
   "ratingGames": 12,
   "confidence": 51,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": -0.1,
   "playerId": "749aa09d-25ff-4bd4-b7f1-e1253413a3e6",
   "ratingStart": 1.6
  },
  {
   "name": "Whitney Carmack",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 3,
   "wins": 2,
   "losses": 1,
   "pointsWon": 61,
   "totalPointsAgainst": 44,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 17,
   "ppg": 20.3,
   "leagueRank": 118,
   "rating": 1.5,
   "ratingGames": 3,
   "confidence": 24,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -1.4,
   "playerId": "d364a063-8979-4595-97a1-f19b9af615e4",
   "ratingStart": 1
  },
  {
   "name": "Nancy Culley",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 8,
   "losses": 4,
   "pointsWon": 221,
   "totalPointsAgainst": 208,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 4,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 13,
   "ppg": 18.4,
   "leagueRank": 76,
   "rating": 2,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.5,
   "playerId": "f58a1856-de9a-46ee-8a63-0445bee6fd3f",
   "ratingStart": 1.2
  },
  {
   "name": "Olga Turova",
   "gender": "Female",
   "team": "PKLD",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 8,
   "losses": 4,
   "pointsWon": 233,
   "totalPointsAgainst": 222,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 4,
   "clutchWins": 6,
   "clutchLosses": 2,
   "winPct": 66.7,
   "diff": 11,
   "ppg": 19.4,
   "leagueRank": 86,
   "rating": 0.3,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.2,
   "playerId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f",
   "ratingStart": 0.1
  },
  {
   "name": "Izabel Illipronti",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 9,
   "wins": 6,
   "losses": 3,
   "pointsWon": 163,
   "totalPointsAgainst": 152,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 11,
   "ppg": 18.1,
   "leagueRank": 93,
   "rating": -1.3,
   "ratingGames": 9,
   "confidence": 46,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -1.1,
   "playerId": "e4b1fba4-7df9-45eb-ad2f-d6b352d25cf4",
   "ratingStart": -0.7
  },
  {
   "name": "Michelle Lehman",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 118,
   "totalPointsAgainst": 107,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 11,
   "ppg": 19.7,
   "leagueRank": 85,
   "rating": -1.4,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -1.7,
   "playerId": "e6d3fc2c-be78-47b3-ba8f-ac978e0c33af",
   "ratingStart": -0.9
  },
  {
   "name": "Diana Webster",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 113,
   "totalPointsAgainst": 107,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 6,
   "ppg": 18.8,
   "leagueRank": 77,
   "rating": 0.9,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.3,
   "playerId": "7139e4f3-4c91-4c5e-9c61-b8a87465e83f",
   "ratingStart": 1.1
  },
  {
   "name": "Ruth Suguna",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 9,
   "losses": 5,
   "pointsWon": 272,
   "totalPointsAgainst": 237,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 64.3,
   "diff": 35,
   "ppg": 19.4,
   "leagueRank": 72,
   "rating": 0.7,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.7,
   "playerId": "b54eb3c6-a8b7-4a05-9f14-83d697a50dcc",
   "ratingStart": -0.1
  },
  {
   "name": "Suzanne Garcia",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 9,
   "losses": 5,
   "pointsWon": 273,
   "totalPointsAgainst": 240,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 64.3,
   "diff": 33,
   "ppg": 19.5,
   "leagueRank": 80,
   "rating": 1.2,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.3,
   "playerId": "f3172220-bb2d-4714-892c-5bb3d728239e",
   "ratingStart": 1.5
  },
  {
   "name": "Rebecca Woofter",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 9,
   "losses": 5,
   "pointsWon": 272,
   "totalPointsAgainst": 244,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 64.3,
   "diff": 28,
   "ppg": 19.4,
   "leagueRank": 81,
   "rating": 0.5,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.1,
   "playerId": "4032408a-b5eb-41c5-a865-fca764d688a5",
   "ratingStart": -0.2
  },
  {
   "name": "Christina Samtmann",
   "gender": "Female",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 9,
   "losses": 5,
   "pointsWon": 265,
   "totalPointsAgainst": 238,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 64.3,
   "diff": 27,
   "ppg": 18.9,
   "leagueRank": 83,
   "rating": 0.1,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.7,
   "playerId": "1c3b8ddb-6596-4a83-ac12-05bfbf4610ce",
   "ratingStart": -0.5
  },
  {
   "name": "Yan Guo",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 7,
   "losses": 4,
   "pointsWon": 213,
   "totalPointsAgainst": 193,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 63.6,
   "diff": 20,
   "ppg": 19.4,
   "leagueRank": 75,
   "rating": 1,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -0.7,
   "playerId": "62e2ae5b-9e71-4d60-82e1-4f2939cb3a99",
   "ratingStart": 0.8
  },
  {
   "name": "Xiaojun Yuan",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 7,
   "losses": 4,
   "pointsWon": 202,
   "totalPointsAgainst": 212,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 4,
   "clutchWins": 5,
   "clutchLosses": 1,
   "winPct": 63.6,
   "diff": -10,
   "ppg": 18.4,
   "leagueRank": 122,
   "rating": -1.6,
   "ratingGames": 11,
   "confidence": 53,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": -0.1,
   "playerId": "467afa54-38f6-40f9-89cf-a0375c394e77",
   "ratingStart": -0.6
  },
  {
   "name": "Colleen Derose",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 154,
   "totalPointsAgainst": 138,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 62.5,
   "diff": 16,
   "ppg": 19.3,
   "leagueRank": 79,
   "rating": 0.8,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.3,
   "playerId": "1b8d34a3-9006-4e6f-b475-e5f3b4f7e814",
   "ratingStart": 0.4
  },
  {
   "name": "Paola Montes",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 8,
   "losses": 5,
   "pointsWon": 262,
   "totalPointsAgainst": 214,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 61.5,
   "diff": 48,
   "ppg": 20.2,
   "leagueRank": 62,
   "rating": 1.4,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.5,
   "playerId": "fc1b507b-87c6-471b-8fd6-0ddc798d522c",
   "ratingStart": -0.5
  },
  {
   "name": "Thao Tran",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 8,
   "losses": 5,
   "pointsWon": 254,
   "totalPointsAgainst": 217,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 61.5,
   "diff": 37,
   "ppg": 19.5,
   "leagueRank": 73,
   "rating": 2.1,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.2,
   "playerId": "a7416218-74a3-40c5-9327-97840c949fc4",
   "ratingStart": 1.4
  },
  {
   "name": "Anne Buckley",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 8,
   "losses": 5,
   "pointsWon": 254,
   "totalPointsAgainst": 224,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 61.5,
   "diff": 30,
   "ppg": 19.5,
   "leagueRank": 71,
   "rating": 1.8,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.2,
   "playerId": "07881006-c083-4729-8424-410aeee08940",
   "ratingStart": 1.8
  },
  {
   "name": "Stephanie Mackler",
   "gender": "Female",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 8,
   "losses": 5,
   "pointsWon": 245,
   "totalPointsAgainst": 221,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 61.5,
   "diff": 24,
   "ppg": 18.8,
   "leagueRank": 98,
   "rating": -0.3,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.9,
   "playerId": "84f788e0-8287-45f3-a949-efe96138aab1",
   "ratingStart": -0.2
  },
  {
   "name": "Natalia Maciejewicz",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 9,
   "losses": 6,
   "pointsWon": 283,
   "totalPointsAgainst": 261,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 60,
   "diff": 22,
   "ppg": 18.9,
   "leagueRank": 96,
   "rating": 0.5,
   "ratingGames": 15,
   "confidence": 57,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.6,
   "playerId": "ffd29340-40ba-4a85-a922-f93075d9b0df",
   "ratingStart": -0.4
  },
  {
   "name": "Julia Stirpe",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 91,
   "totalPointsAgainst": 77,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 60,
   "diff": 14,
   "ppg": 18.2,
   "leagueRank": 82,
   "rating": 0.8,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.3,
   "playerId": "edc58e6c-8ed8-460a-bbdf-d2f55ef83573",
   "ratingStart": 0.3
  },
  {
   "name": "Jemma Bucks",
   "gender": "Female",
   "team": "Montville",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 99,
   "totalPointsAgainst": 88,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 60,
   "diff": 11,
   "ppg": 19.8,
   "leagueRank": 94,
   "rating": -0.8,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.9,
   "playerId": "f0acebf7-62fd-455a-9fa4-c5ca589fc1b5",
   "ratingStart": -0.8
  },
  {
   "name": "Deborah Chapman",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 95,
   "totalPointsAgainst": 89,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 60,
   "diff": 6,
   "ppg": 19,
   "leagueRank": 95,
   "rating": -0.4,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.1,
   "playerId": "7a15ac35-7f53-4219-9453-ca69cc94bb8b",
   "ratingStart": -1.2
  },
  {
   "name": "Ellen Rubiato",
   "gender": "Female",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 101,
   "totalPointsAgainst": 96,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 60,
   "diff": 5,
   "ppg": 20.2,
   "leagueRank": 78,
   "rating": 1.3,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.4,
   "playerId": "9b6e4166-d6a4-4e8c-812b-65e4d35477f3",
   "ratingStart": 1.2
  },
  {
   "name": "Rosellen Perlowitz",
   "gender": "Female",
   "team": "Open Play",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 96,
   "totalPointsAgainst": 94,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 60,
   "diff": 2,
   "ppg": 19.2,
   "leagueRank": 87,
   "rating": 1.6,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": 1.8,
   "playerId": "f1f4f950-e704-48f2-bd4f-b9c6ccf797bf",
   "ratingStart": 1.3
  },
  {
   "name": "Rachel Baluyot",
   "gender": "Female",
   "team": "Open Play",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 12,
   "wins": 7,
   "losses": 5,
   "pointsWon": 234,
   "totalPointsAgainst": 211,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 58.3,
   "diff": 23,
   "ppg": 19.5,
   "leagueRank": 91,
   "rating": 0.9,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": 2.3,
   "strengthOfOpponents": 0.6,
   "playerId": "5e265a90-558b-4564-acd8-f358bab162a9",
   "ratingStart": 1.1
  },
  {
   "name": "Gina Russo",
   "gender": "Female",
   "team": "One Love",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 7,
   "losses": 5,
   "pointsWon": 207,
   "totalPointsAgainst": 205,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 5,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 58.3,
   "diff": 2,
   "ppg": 17.3,
   "leagueRank": 134,
   "rating": -1.8,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": -0.7,
   "playerId": "9fb103f4-ed93-40eb-89c8-d33764251654",
   "ratingStart": -0.2
  },
  {
   "name": "Emily Simpson",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 7,
   "losses": 5,
   "pointsWon": 218,
   "totalPointsAgainst": 226,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 5,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 58.3,
   "diff": -8,
   "ppg": 18.2,
   "leagueRank": 111,
   "rating": 1.7,
   "ratingGames": 12,
   "confidence": 50,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 1,
   "playerId": "49f894dc-a1b9-48cc-abeb-9c184a97057f",
   "ratingStart": 1.1
  },
  {
   "name": "Cynthia Wojtkowski",
   "gender": "Female",
   "team": "PKLD",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 7,
   "losses": 5,
   "pointsWon": 217,
   "totalPointsAgainst": 228,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 5,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 58.3,
   "diff": -11,
   "ppg": 18.1,
   "leagueRank": 135,
   "rating": -1.7,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.2,
   "playerId": "26b8531a-1f4c-4ffd-86ac-3ffb92eeee55",
   "ratingStart": -1.1
  },
  {
   "name": "Wendy Sklarin",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 7,
   "losses": 5,
   "pointsWon": 200,
   "totalPointsAgainst": 219,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 5,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 58.3,
   "diff": -19,
   "ppg": 16.7,
   "leagueRank": 141,
   "rating": -1.9,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": -0.9,
   "playerId": "157f0a60-9a62-493d-a55c-1973f81415fc",
   "ratingStart": -1.6
  },
  {
   "name": "Antoinette Mccormick",
   "gender": "Female",
   "team": "PKLD",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 8,
   "losses": 6,
   "pointsWon": 267,
   "totalPointsAgainst": 242,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 25,
   "ppg": 19.1,
   "leagueRank": 101,
   "rating": 0,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -0.3,
   "playerId": "71a2741e-56bc-4b1f-ad9a-13ce0a7ca9b8",
   "ratingStart": -0.4
  },
  {
   "name": "Mariola Biekisz",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 8,
   "losses": 6,
   "pointsWon": 273,
   "totalPointsAgainst": 250,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 57.1,
   "diff": 23,
   "ppg": 19.5,
   "leagueRank": 84,
   "rating": 1.7,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.2,
   "playerId": "188e1231-451b-48a6-84b8-9a9b11524618",
   "ratingStart": 1.2
  },
  {
   "name": "Liz Matamis",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 8,
   "losses": 6,
   "pointsWon": 265,
   "totalPointsAgainst": 244,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 21,
   "ppg": 18.9,
   "leagueRank": 100,
   "rating": 0.5,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.1,
   "playerId": "f2d407b6-1d81-4c3c-b0b0-aad872303dff",
   "ratingStart": 0.3
  },
  {
   "name": "Tracy Narag",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 135,
   "totalPointsAgainst": 119,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 57.1,
   "diff": 16,
   "ppg": 19.3,
   "leagueRank": 89,
   "rating": 1.7,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.2,
   "playerId": "bc3af4c8-b7d2-4f23-a2c2-c7d04191ac89",
   "ratingStart": 1.6
  },
  {
   "name": "Danica Bramschreiber",
   "gender": "Female",
   "team": "Open Play",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 8,
   "losses": 6,
   "pointsWon": 262,
   "totalPointsAgainst": 251,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 11,
   "ppg": 18.7,
   "leagueRank": 109,
   "rating": 1.5,
   "ratingGames": 14,
   "confidence": 55,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.9,
   "playerId": "362cbda8-a78b-43bb-b653-1daef081ce2f",
   "ratingStart": 1.3
  },
  {
   "name": "Jennifer Makfinsky",
   "gender": "Female",
   "team": "PKLD",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 139,
   "totalPointsAgainst": 128,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 11,
   "ppg": 19.9,
   "leagueRank": 88,
   "rating": 1.3,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0,
   "playerId": "67fe047d-4c6f-4a2b-9946-afdd938d18c8",
   "ratingStart": 1.7
  },
  {
   "name": "Meenakshi S",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 133,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 7,
   "ppg": 19,
   "leagueRank": 97,
   "rating": 1.4,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -0.2,
   "playerId": "2c278cc8-36be-4775-a2f9-3744bc4fbad1",
   "ratingStart": 1.5
  },
  {
   "name": "Maryellen Theel",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 133,
   "totalPointsAgainst": 133,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 0,
   "ppg": 19,
   "leagueRank": 112,
   "rating": -0.1,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.4,
   "playerId": "58ee8ff3-3c85-4880-a36b-826f818fd518",
   "ratingStart": 0.8
  },
  {
   "name": "Franchesa Mclean",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 130,
   "totalPointsAgainst": 130,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 0,
   "ppg": 18.6,
   "leagueRank": 115,
   "rating": -0.7,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 0.4,
   "playerId": "84a3279f-7449-4f3a-9d37-1cb1bfe2c45e",
   "ratingStart": -0.6
  },
  {
   "name": "Michelle Gemellaro",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 128,
   "totalPointsAgainst": 128,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 0,
   "ppg": 18.3,
   "leagueRank": 107,
   "rating": 1.5,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 0.3,
   "playerId": "c88d4242-d33b-43dc-9b08-cbbe8664129b",
   "ratingStart": 1.2
  },
  {
   "name": "Thu Lynda Tran",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 126,
   "totalPointsAgainst": 130,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": -4,
   "ppg": 18,
   "leagueRank": 131,
   "rating": -1.7,
   "ratingGames": 7,
   "confidence": 59,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.8,
   "playerId": "93638999-4702-4780-8ea1-0f05b5f022b9"
  },
  {
   "name": "Clare Protheroe",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 125,
   "totalPointsAgainst": 133,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 57.1,
   "diff": -8,
   "ppg": 17.9,
   "leagueRank": 129,
   "rating": -1.4,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.1,
   "playerId": "d7d4fc09-6b5b-439c-bcfc-22823840b65c",
   "ratingStart": -1.3
  },
  {
   "name": "Marita Dow",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 9,
   "wins": 5,
   "losses": 4,
   "pointsWon": 171,
   "totalPointsAgainst": 152,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 55.6,
   "diff": 19,
   "ppg": 19,
   "leagueRank": 106,
   "rating": -0.5,
   "ratingGames": 9,
   "confidence": 47,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -1.3,
   "playerId": "9de9a96a-2ff8-49eb-b59f-1e898a7c07de",
   "ratingStart": -0.9
  },
  {
   "name": "Charishma Serrano",
   "gender": "Female",
   "team": "Open Play",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 9,
   "wins": 5,
   "losses": 4,
   "pointsWon": 170,
   "totalPointsAgainst": 163,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 55.6,
   "diff": 7,
   "ppg": 18.9,
   "leagueRank": 114,
   "rating": -0.8,
   "ratingGames": 9,
   "confidence": 47,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": 0,
   "playerId": "5fdbcd51-c12c-49f7-84f6-31f8b00ea8b1",
   "ratingStart": -0.7
  },
  {
   "name": "Kali Lerner",
   "gender": "Female",
   "team": "One Love",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 7,
   "losses": 6,
   "pointsWon": 248,
   "totalPointsAgainst": 206,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 53.8,
   "diff": 42,
   "ppg": 19.1,
   "leagueRank": 99,
   "rating": 1,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": -0.5,
   "playerId": "0dbb0642-fc0f-4763-98e1-cdd1815b470d",
   "ratingStart": 1.6
  },
  {
   "name": "Soomee Snyder",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 8,
   "losses": 7,
   "pointsWon": 284,
   "totalPointsAgainst": 264,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 53.3,
   "diff": 20,
   "ppg": 18.9,
   "leagueRank": 102,
   "rating": 1.4,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.4,
   "playerId": "333e0329-a73a-445a-9140-f06a9516c7ef",
   "ratingStart": 1
  },
  {
   "name": "Suhail Lavecchia",
   "gender": "Female",
   "team": "One Love",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 231,
   "totalPointsAgainst": 191,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 50,
   "diff": 40,
   "ppg": 19.3,
   "leagueRank": 104,
   "rating": -0.7,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": -0.7,
   "playerId": "424616ea-6f2f-40f1-8a36-d7258cc0e10b",
   "ratingStart": -2.1
  },
  {
   "name": "Megan Benson",
   "gender": "Female",
   "team": "One Love",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 221,
   "totalPointsAgainst": 182,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 39,
   "ppg": 18.4,
   "leagueRank": 108,
   "rating": 0.8,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.8,
   "playerId": "55b97f25-80ad-4c8f-8b85-f9b4652da585",
   "ratingStart": 0.9
  },
  {
   "name": "Amy Neckes",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 225,
   "totalPointsAgainst": 207,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 18,
   "ppg": 18.8,
   "leagueRank": 103,
   "rating": 2.5,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 1.1,
   "playerId": "5691a68e-0367-4af2-b318-4e927e00d4d6",
   "ratingStart": 0.2
  },
  {
   "name": "Mary Hain",
   "gender": "Female",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 7,
   "losses": 7,
   "pointsWon": 257,
   "totalPointsAgainst": 239,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 18,
   "ppg": 18.4,
   "leagueRank": 126,
   "rating": 0.3,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.6,
   "playerId": "eda84f5e-5e1e-4e49-b754-eacf36917f94",
   "ratingStart": 1.4
  },
  {
   "name": "Michele Latwis",
   "gender": "Female",
   "team": "PKLD",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 120,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": 15,
   "ppg": 20,
   "leagueRank": 92,
   "rating": 0.2,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.4,
   "playerId": "4badaa4b-ba4d-4e2b-8bb3-b9d10864142b",
   "ratingStart": -1
  },
  {
   "name": "Lindsay Mcnally",
   "gender": "Female",
   "team": "One Love",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 5,
   "losses": 5,
   "pointsWon": 181,
   "totalPointsAgainst": 167,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 14,
   "ppg": 18.1,
   "leagueRank": 125,
   "rating": -0.3,
   "ratingGames": 10,
   "confidence": 50,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.7,
   "playerId": "f7dcea40-d43e-42df-80c3-e2451e6065f5",
   "ratingStart": 0.8
  },
  {
   "name": "Erin Walsh",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 221,
   "totalPointsAgainst": 210,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": 11,
   "ppg": 18.4,
   "leagueRank": 116,
   "rating": -0.3,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.4,
   "playerId": "6fa28c97-14d1-47d4-bccd-88063c1cbb04",
   "ratingStart": -1
  },
  {
   "name": "Preeti Lobo",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 5,
   "losses": 5,
   "pointsWon": 185,
   "totalPointsAgainst": 174,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 11,
   "ppg": 18.5,
   "leagueRank": 117,
   "rating": 0.9,
   "ratingGames": 10,
   "confidence": 50,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.6,
   "playerId": "f9ce79b2-05e6-4e28-bd42-ebfd824fa453",
   "ratingStart": 1.1
  },
  {
   "name": "Lucia Liberal",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 5,
   "losses": 5,
   "pointsWon": 185,
   "totalPointsAgainst": 175,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 10,
   "ppg": 18.5,
   "leagueRank": 124,
   "rating": -1.1,
   "ratingGames": 10,
   "confidence": 48,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -1,
   "playerId": "5418cf84-6224-44db-8543-67797be3af1b",
   "ratingStart": -0.9
  },
  {
   "name": "Barbara Thall",
   "gender": "Female",
   "team": "Open Play",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 2,
   "losses": 2,
   "pointsWon": 76,
   "totalPointsAgainst": 66,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 10,
   "ppg": 19,
   "leagueRank": 120,
   "rating": 1.9,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.9,
   "playerId": "4a01c170-a937-4061-8385-cfb0e00e3742",
   "ratingStart": 1.2
  },
  {
   "name": "Melanie Ringel",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 4,
   "losses": 4,
   "pointsWon": 159,
   "totalPointsAgainst": 153,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": 6,
   "ppg": 19.9,
   "leagueRank": 105,
   "rating": -0.2,
   "ratingGames": 8,
   "confidence": 59,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -1.1,
   "playerId": "8d96583d-0bc5-4bb8-be3e-320041c41843"
  },
  {
   "name": "Lorraine Bugarin",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 5,
   "losses": 5,
   "pointsWon": 185,
   "totalPointsAgainst": 180,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 5,
   "ppg": 18.5,
   "leagueRank": 133,
   "rating": -0.4,
   "ratingGames": 10,
   "confidence": 49,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.1,
   "playerId": "517a02be-9ebd-4aaf-9176-b953b3c95195",
   "ratingStart": -0.2
  },
  {
   "name": "Eden Paredes",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 200,
   "totalPointsAgainst": 197,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": 3,
   "ppg": 16.7,
   "leagueRank": 142,
   "rating": 0.3,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.3,
   "playerId": "6feb852e-6d64-42d2-8135-3c625b7a0af3",
   "ratingStart": 1.6
  },
  {
   "name": "Brittany Jacobs",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 113,
   "totalPointsAgainst": 111,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 2,
   "ppg": 18.8,
   "leagueRank": 110,
   "rating": 0.6,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 1.2,
   "playerId": "15dcc305-70cf-4eb1-bde4-a50a30130f3a",
   "ratingStart": 0
  },
  {
   "name": "Michelle Cobos",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 228,
   "totalPointsAgainst": 226,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 50,
   "diff": 2,
   "ppg": 19,
   "leagueRank": 130,
   "rating": -2.7,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -1.3,
   "playerId": "94e54237-56df-41b2-8b89-675a69762740",
   "ratingStart": -2.7
  },
  {
   "name": "Rebecca Edelstein",
   "gender": "Female",
   "team": "One Love",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 2,
   "losses": 2,
   "pointsWon": 74,
   "totalPointsAgainst": 72,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 2,
   "ppg": 18.5,
   "leagueRank": 145,
   "rating": 0.4,
   "ratingGames": 4,
   "confidence": 28,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.9,
   "playerId": "86f2dec9-e26a-42ad-af36-d0bdc392196d",
   "ratingStart": -0.3
  },
  {
   "name": "Bobbi-Jo Heckroth",
   "gender": "Female",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 110,
   "totalPointsAgainst": 111,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -1,
   "ppg": 18.3,
   "leagueRank": 127,
   "rating": 0.1,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.5,
   "playerId": "af31bedc-75c0-478f-8d1a-7f8e610e7d5e",
   "ratingStart": -0.3
  },
  {
   "name": "Gwen Knight",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 109,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -1,
   "ppg": 18.2,
   "leagueRank": 128,
   "rating": 0.4,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.1,
   "playerId": "01d5cfa6-8ab8-4edc-b696-e23ba3359721",
   "ratingStart": 0.7
  },
  {
   "name": "Isabella Chernin",
   "gender": "Female",
   "team": "Open Play",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 2,
   "losses": 2,
   "pointsWon": 73,
   "totalPointsAgainst": 74,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -1,
   "ppg": 18.3,
   "leagueRank": 156,
   "rating": -0.1,
   "ratingGames": 4,
   "confidence": 28,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 1.4,
   "playerId": "48fa1082-3f31-4311-b71e-5da89fdb52d0",
   "ratingStart": -0.5
  },
  {
   "name": "Shumaila Ahmed",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 106,
   "totalPointsAgainst": 108,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -2,
   "ppg": 17.7,
   "leagueRank": 137,
   "rating": -0.9,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.2,
   "playerId": "bdcb7e34-4d59-4c1e-847f-626a5b5e4bfb",
   "ratingStart": -1.3
  },
  {
   "name": "Maria Cecilia Holgado",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 2,
   "wins": 1,
   "losses": 1,
   "pointsWon": 34,
   "totalPointsAgainst": 37,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -3,
   "ppg": 17,
   "leagueRank": 240,
   "rating": -0.1,
   "ratingGames": 2,
   "confidence": 17,
   "strengthOfPartners": 2.1,
   "strengthOfOpponents": 1.5,
   "playerId": "c1c60fc3-68c8-421e-90bb-cdcf21b5a936",
   "ratingStart": 0
  },
  {
   "name": "Christine Remler",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 2,
   "losses": 2,
   "pointsWon": 72,
   "totalPointsAgainst": 76,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -4,
   "ppg": 18,
   "leagueRank": 177,
   "rating": -0.8,
   "ratingGames": 4,
   "confidence": 30,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.3,
   "playerId": "3e5d695a-851b-443c-8f7f-6b1890bbcb3c",
   "ratingStart": -0.1
  },
  {
   "name": "Rita Hung",
   "gender": "Female",
   "team": "Open Play",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 2,
   "losses": 2,
   "pointsWon": 76,
   "totalPointsAgainst": 80,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -4,
   "ppg": 19,
   "leagueRank": 155,
   "rating": 1.5,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 1.4,
   "playerId": "42cd2ea9-67c6-4d62-ad7f-8005e5c03606",
   "ratingStart": 1.4
  },
  {
   "name": "Cheryl Brodsky",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 105,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -5,
   "ppg": 17.5,
   "leagueRank": 146,
   "rating": 0.5,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 1.2,
   "playerId": "aca67666-3f71-498b-9ef7-c24729d89030",
   "ratingStart": 1.1
  },
  {
   "name": "Karen Rosenberg",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 4,
   "losses": 4,
   "pointsWon": 153,
   "totalPointsAgainst": 159,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 4,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": -6,
   "ppg": 19.1,
   "leagueRank": 119,
   "rating": -1.2,
   "ratingGames": 8,
   "confidence": 42,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": -1,
   "playerId": "17fc1097-95ae-4095-a83d-ca9124bef274",
   "ratingStart": -1
  },
  {
   "name": "Frances Smith",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 108,
   "totalPointsAgainst": 114,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -6,
   "ppg": 18,
   "leagueRank": 136,
   "rating": -0.5,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 2,
   "strengthOfOpponents": 1,
   "playerId": "dede68c9-f6a4-40b6-8a2c-2eca456d4151",
   "ratingStart": -0.2
  },
  {
   "name": "Danielle Pell",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 208,
   "totalPointsAgainst": 216,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -8,
   "ppg": 17.3,
   "leagueRank": 148,
   "rating": -1.9,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -1.3,
   "playerId": "e0556f63-d710-456e-812b-8fb7a188fd62",
   "ratingStart": -1.2
  },
  {
   "name": "Ashley Altman",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 103,
   "totalPointsAgainst": 112,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -9,
   "ppg": 17.2,
   "leagueRank": 151,
   "rating": 0,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.4,
   "playerId": "57cb28c4-947f-4ea0-a6eb-5e21a777552a",
   "ratingStart": 0.5
  },
  {
   "name": "Heather Pascale",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 218,
   "totalPointsAgainst": 232,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": -14,
   "ppg": 18.2,
   "leagueRank": 138,
   "rating": -0.9,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.2,
   "playerId": "9d482306-b810-484f-832c-9c75a9b8b0e3",
   "ratingStart": -0.1
  },
  {
   "name": "Shelley Matthys",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 7,
   "losses": 8,
   "pointsWon": 279,
   "totalPointsAgainst": 257,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 46.7,
   "diff": 22,
   "ppg": 18.6,
   "leagueRank": 121,
   "rating": 0.3,
   "ratingGames": 15,
   "confidence": 58,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -0.3,
   "playerId": "368e1b23-b666-493d-a355-c3424c95b0b2",
   "ratingStart": 0.2
  },
  {
   "name": "Nicole Melchionna",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 7,
   "losses": 8,
   "pointsWon": 253,
   "totalPointsAgainst": 274,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 46.7,
   "diff": -21,
   "ppg": 16.9,
   "leagueRank": 143,
   "rating": 1.7,
   "ratingGames": 15,
   "confidence": 58,
   "strengthOfPartners": -1.9,
   "strengthOfOpponents": 1,
   "playerId": "cce11776-3ad2-4727-8b1d-7e848a1343de",
   "ratingStart": -0.1
  },
  {
   "name": "Shweta Sethi",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 5,
   "losses": 6,
   "pointsWon": 202,
   "totalPointsAgainst": 207,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 45.5,
   "diff": -5,
   "ppg": 18.4,
   "leagueRank": 139,
   "rating": -1.1,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.1,
   "playerId": "579de169-dd5e-4a80-8aa7-8329437cdb7a",
   "ratingStart": -2.5
  },
  {
   "name": "Kayla Gipson",
   "gender": "Female",
   "team": "PKLD",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 5,
   "losses": 6,
   "pointsWon": 195,
   "totalPointsAgainst": 207,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 45.5,
   "diff": -12,
   "ppg": 17.7,
   "leagueRank": 167,
   "rating": -1.6,
   "ratingGames": 11,
   "confidence": 51,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.1,
   "playerId": "cac68244-9c27-49bf-9354-1e9282427426",
   "ratingStart": -0.2
  },
  {
   "name": "Sherry Tomaino",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 7,
   "losses": 9,
   "pointsWon": 278,
   "totalPointsAgainst": 308,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 9,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 43.8,
   "diff": -30,
   "ppg": 17.4,
   "leagueRank": 152,
   "rating": 0,
   "ratingGames": 16,
   "confidence": 58,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.6,
   "playerId": "981ae183-14b1-4b7f-880e-8f03e94ca703",
   "ratingStart": -0.5
  },
  {
   "name": "Katie Lyons",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 132,
   "totalPointsAgainst": 127,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": 5,
   "ppg": 18.9,
   "leagueRank": 113,
   "rating": 1.3,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.3,
   "playerId": "ab6c3328-06b7-41f3-8f76-af5891dec435",
   "ratingStart": 0.6
  },
  {
   "name": "Tina Zhao",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 132,
   "totalPointsAgainst": 132,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": 0,
   "ppg": 18.9,
   "leagueRank": 123,
   "rating": 1.4,
   "ratingGames": 7,
   "confidence": 42,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 1,
   "playerId": "5f2e3f29-7b61-4d23-ba5a-23bfe5eac362",
   "ratingStart": 1.1
  },
  {
   "name": "Ying Tang",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 127,
   "totalPointsAgainst": 129,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": -2,
   "ppg": 18.1,
   "leagueRank": 132,
   "rating": 2.5,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 1.7,
   "playerId": "9e8b7712-857f-4f71-a3f3-ac3527f0b719",
   "ratingStart": 1.6
  },
  {
   "name": "Megan Reilly",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 122,
   "totalPointsAgainst": 127,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": -5,
   "ppg": 17.4,
   "leagueRank": 150,
   "rating": 0.5,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 1.3,
   "playerId": "9441733c-9352-4585-a0c9-c4510f4577b2",
   "ratingStart": 0.6
  },
  {
   "name": "Regan Marscher",
   "gender": "Female",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 120,
   "totalPointsAgainst": 127,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 42.9,
   "diff": -7,
   "ppg": 17.1,
   "leagueRank": 164,
   "rating": -0.9,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.1,
   "playerId": "897b6875-9444-4522-9450-53053c3cdfd5",
   "ratingStart": -0.9
  },
  {
   "name": "Charmi Agrawal",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 121,
   "totalPointsAgainst": 130,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 42.9,
   "diff": -9,
   "ppg": 17.3,
   "leagueRank": 159,
   "rating": -0.6,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -1,
   "strengthOfOpponents": -0.4,
   "playerId": "0be9bbff-9c0c-4a61-8404-9aba9348ee62",
   "ratingStart": -0.1
  },
  {
   "name": "Maggie Wang",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 6,
   "losses": 8,
   "pointsWon": 257,
   "totalPointsAgainst": 267,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 42.9,
   "diff": -10,
   "ppg": 18.4,
   "leagueRank": 149,
   "rating": -0.8,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 2.4,
   "strengthOfOpponents": 0.9,
   "playerId": "0c1f375a-1567-4b92-8fb2-907a22d8e2ee",
   "ratingStart": 0.1
  },
  {
   "name": "Gail Hannagan",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 123,
   "totalPointsAgainst": 135,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": -12,
   "ppg": 17.6,
   "leagueRank": 163,
   "rating": 1,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 1.4,
   "playerId": "3d17e05b-9fe9-4d04-a0c7-4e03c1e6530e",
   "ratingStart": 1.2
  },
  {
   "name": "Tiffany Weinert",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 117,
   "totalPointsAgainst": 136,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 42.9,
   "diff": -19,
   "ppg": 16.7,
   "leagueRank": 179,
   "rating": -1.8,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.4,
   "playerId": "f8f61519-1394-4768-b963-f811c2b407a0",
   "ratingStart": -1.9
  },
  {
   "name": "Katherine Alcebar",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 223,
   "totalPointsAgainst": 217,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 41.7,
   "diff": 6,
   "ppg": 18.6,
   "leagueRank": 144,
   "rating": -1.2,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.1,
   "playerId": "6e4df689-048d-4d87-9477-e5bb2e8cce0d",
   "ratingStart": -1.7
  },
  {
   "name": "Nicole Walsh",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 208,
   "totalPointsAgainst": 218,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 41.7,
   "diff": -10,
   "ppg": 17.3,
   "leagueRank": 165,
   "rating": -0.6,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.1,
   "playerId": "cddedc67-59d1-4349-889e-6dd5f468e4ed",
   "ratingStart": 0.3
  },
  {
   "name": "Lynn Snyder",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 211,
   "totalPointsAgainst": 224,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 41.7,
   "diff": -13,
   "ppg": 17.6,
   "leagueRank": 162,
   "rating": -0.7,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0,
   "playerId": "1973cf93-7507-478a-b457-4fa7ec0951af",
   "ratingStart": -0.1
  },
  {
   "name": "Christine Levesque",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 185,
   "totalPointsAgainst": 215,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 41.7,
   "diff": -30,
   "ppg": 15.4,
   "leagueRank": 188,
   "rating": -0.9,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 0.3,
   "playerId": "e34d4b70-a0fc-4087-8386-98fb172aee4c",
   "ratingStart": -0.9
  },
  {
   "name": "Linda Shor",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 195,
   "totalPointsAgainst": 237,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 41.7,
   "diff": -42,
   "ppg": 16.3,
   "leagueRank": 196,
   "rating": -3.7,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": -1.3,
   "playerId": "5b445d5f-dbe9-46bc-9a81-86dc9bba6b6b",
   "ratingStart": -2.6
  },
  {
   "name": "Sandy Duarte",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 91,
   "totalPointsAgainst": 88,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": 3,
   "ppg": 18.2,
   "leagueRank": 140,
   "rating": -0.5,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": -0.4,
   "playerId": "be1f6512-56a2-4b91-b483-7677af01867a",
   "ratingStart": -1.4
  },
  {
   "name": "Lynn Quinn",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 92,
   "totalPointsAgainst": 93,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": -1,
   "ppg": 18.4,
   "leagueRank": 147,
   "rating": 0.5,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.3,
   "playerId": "d6c99730-dfc7-4a86-aa1e-163058c5b8c2",
   "ratingStart": 1.2
  },
  {
   "name": "Claudine Ciullo",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 92,
   "totalPointsAgainst": 99,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": -7,
   "ppg": 18.4,
   "leagueRank": 158,
   "rating": -1.1,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -0.4,
   "playerId": "7006b707-5a6d-47e7-959c-17dad04b1dbf",
   "ratingStart": -0.1
  },
  {
   "name": "Clare Cruz",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 94,
   "totalPointsAgainst": 101,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 40,
   "diff": -7,
   "ppg": 18.8,
   "leagueRank": 172,
   "rating": -2,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -1.2,
   "playerId": "f54b54e0-be28-4155-a198-e63fc2ed0912",
   "ratingStart": -1.3
  },
  {
   "name": "Annica Jin-Hendel",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 4,
   "losses": 6,
   "pointsWon": 184,
   "totalPointsAgainst": 193,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 40,
   "diff": -9,
   "ppg": 18.4,
   "leagueRank": 153,
   "rating": -0.4,
   "ratingGames": 10,
   "confidence": 49,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.8,
   "playerId": "3eccc234-1e37-493c-b4d6-626f1b482fec",
   "ratingStart": -1.4
  },
  {
   "name": "Reema Mulchandani",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 4,
   "losses": 6,
   "pointsWon": 188,
   "totalPointsAgainst": 198,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 40,
   "diff": -10,
   "ppg": 18.8,
   "leagueRank": 154,
   "rating": -0.6,
   "ratingGames": 10,
   "confidence": 48,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.2,
   "playerId": "2fc0943a-563f-4920-b0b3-e5952994ae87",
   "ratingStart": -0.3
  },
  {
   "name": "Suzanne Bauer",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 85,
   "totalPointsAgainst": 98,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": -13,
   "ppg": 17,
   "leagueRank": 183,
   "rating": 0.2,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0,
   "playerId": "129227bd-dad6-4c63-9d24-d3c6a34e9621",
   "ratingStart": 1
  },
  {
   "name": "Katty Taylor",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 4,
   "losses": 6,
   "pointsWon": 178,
   "totalPointsAgainst": 193,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 40,
   "diff": -15,
   "ppg": 17.8,
   "leagueRank": 171,
   "rating": -2.7,
   "ratingGames": 10,
   "confidence": 49,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.8,
   "playerId": "473f352b-9646-45d8-b949-2a17561a7ba2",
   "ratingStart": -2.8
  },
  {
   "name": "Theresa Corderi",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 10,
   "wins": 4,
   "losses": 6,
   "pointsWon": 172,
   "totalPointsAgainst": 190,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 40,
   "diff": -18,
   "ppg": 17.2,
   "leagueRank": 185,
   "rating": -0.1,
   "ratingGames": 10,
   "confidence": 49,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.7,
   "playerId": "5a35b4ac-7b94-48d4-bd8f-d9c327751821",
   "ratingStart": 1.4
  },
  {
   "name": "Madelynn Clifford",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 75,
   "totalPointsAgainst": 94,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 40,
   "diff": -19,
   "ppg": 15,
   "leagueRank": 206,
   "rating": -3.1,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -1,
   "playerId": "e313379a-40b8-4329-a163-41af6374c49c",
   "ratingStart": -2.1
  },
  {
   "name": "Kathi Savage",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 4,
   "losses": 6,
   "pointsWon": 171,
   "totalPointsAgainst": 191,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 40,
   "diff": -20,
   "ppg": 17.1,
   "leagueRank": 184,
   "rating": -1.3,
   "ratingGames": 10,
   "confidence": 49,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.5,
   "playerId": "304fa353-a564-41f6-ba23-ed9c19ace5b9",
   "ratingStart": -0.5
  },
  {
   "name": "Cathy Shein",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 6,
   "losses": 9,
   "pointsWon": 266,
   "totalPointsAgainst": 290,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 9,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 40,
   "diff": -24,
   "ppg": 17.7,
   "leagueRank": 168,
   "rating": -1.6,
   "ratingGames": 15,
   "confidence": 60,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": -0.9,
   "playerId": "167146d4-df4e-466e-b81c-ac88a6be2ccb",
   "ratingStart": -0.8
  },
  {
   "name": "Diane Bracco",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 4,
   "losses": 6,
   "pointsWon": 159,
   "totalPointsAgainst": 189,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 40,
   "diff": -30,
   "ppg": 15.9,
   "leagueRank": 195,
   "rating": -1.3,
   "ratingGames": 10,
   "confidence": 49,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.5,
   "playerId": "c7dd526f-b8fe-4172-977d-912044350954",
   "ratingStart": -0.1
  },
  {
   "name": "Mary Foster",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 6,
   "losses": 9,
   "pointsWon": 253,
   "totalPointsAgainst": 286,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 9,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": -33,
   "ppg": 16.9,
   "leagueRank": 169,
   "rating": 0.7,
   "ratingGames": 15,
   "confidence": 58,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.9,
   "playerId": "71b7fe55-42fb-4b59-a77c-c14d62384125",
   "ratingStart": 0.6
  },
  {
   "name": "Jade Chin",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 15,
   "wins": 6,
   "losses": 9,
   "pointsWon": 242,
   "totalPointsAgainst": 288,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 9,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 40,
   "diff": -46,
   "ppg": 16.1,
   "leagueRank": 181,
   "rating": -0.4,
   "ratingGames": 15,
   "confidence": 58,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.9,
   "playerId": "4fcda82e-e24a-45d7-9784-c230d47a113b",
   "ratingStart": -1
  },
  {
   "name": "Lee Ann Grimmer",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 5,
   "losses": 8,
   "pointsWon": 238,
   "totalPointsAgainst": 246,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 38.5,
   "diff": -8,
   "ppg": 18.3,
   "leagueRank": 161,
   "rating": 0.1,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.2,
   "playerId": "2e21c36f-b03b-4fe1-9f71-3121e467adee",
   "ratingStart": 1.8
  },
  {
   "name": "Mary Grace Quitoriano",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 5,
   "losses": 8,
   "pointsWon": 233,
   "totalPointsAgainst": 257,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 38.5,
   "diff": -24,
   "ppg": 17.9,
   "leagueRank": 176,
   "rating": -1.1,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0,
   "playerId": "95fbe128-5aab-42f0-bee8-829378e9a01a",
   "ratingStart": 0.3
  },
  {
   "name": "Brianna Zenna",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 148,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 37.5,
   "diff": 3,
   "ppg": 18.5,
   "leagueRank": 166,
   "rating": -0.3,
   "ratingGames": 8,
   "confidence": 42,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.9,
   "playerId": "9d4be34a-de39-4590-991b-65f92f947482",
   "ratingStart": 0.8
  },
  {
   "name": "Debbie Spurr",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 141,
   "totalPointsAgainst": 153,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 37.5,
   "diff": -12,
   "ppg": 17.6,
   "leagueRank": 186,
   "rating": -0.7,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.1,
   "playerId": "6bf05f56-b25f-4e40-9bb9-986d4aebda92",
   "ratingStart": 0.4
  },
  {
   "name": "Lori Napierkowski",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 6,
   "losses": 10,
   "pointsWon": 274,
   "totalPointsAgainst": 310,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 10,
   "clutchWins": 4,
   "clutchLosses": 4,
   "winPct": 37.5,
   "diff": -36,
   "ppg": 17.1,
   "leagueRank": 187,
   "rating": -2.1,
   "ratingGames": 16,
   "confidence": 61,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.2,
   "playerId": "0d6cc2dc-cb5c-42c2-aea9-d4325622eabe",
   "ratingStart": -0.4
  },
  {
   "name": "Jennalee Fede",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 4,
   "losses": 7,
   "pointsWon": 191,
   "totalPointsAgainst": 213,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 36.4,
   "diff": -22,
   "ppg": 17.4,
   "leagueRank": 180,
   "rating": -1.3,
   "ratingGames": 11,
   "confidence": 49,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.2,
   "playerId": "d043b0ad-d33b-4f58-b605-709246b23c11",
   "ratingStart": -1.2
  },
  {
   "name": "Joanne Strutzel",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 4,
   "losses": 7,
   "pointsWon": 184,
   "totalPointsAgainst": 215,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 36.4,
   "diff": -31,
   "ppg": 16.7,
   "leagueRank": 194,
   "rating": -1,
   "ratingGames": 11,
   "confidence": 54,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0.3,
   "playerId": "6b69e36e-5e1a-4c08-85ef-28604d9fd1f3",
   "ratingStart": -0.4
  },
  {
   "name": "Eulett Pryce",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 4,
   "losses": 7,
   "pointsWon": 181,
   "totalPointsAgainst": 221,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 7,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 36.4,
   "diff": -40,
   "ppg": 16.5,
   "leagueRank": 200,
   "rating": -2.1,
   "ratingGames": 11,
   "confidence": 51,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.3,
   "playerId": "1a3200ad-62cc-442b-b172-3686236ea552",
   "ratingStart": -1.2
  },
  {
   "name": "Lisa Pinder",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 258,
   "totalPointsAgainst": 262,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 35.7,
   "diff": -4,
   "ppg": 18.4,
   "leagueRank": 157,
   "rating": -0.3,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.4,
   "playerId": "7c49b9f3-7f46-4e68-8786-4fe39fdd8f2b",
   "ratingStart": 0.1
  },
  {
   "name": "Angela Bartelt",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 248,
   "totalPointsAgainst": 261,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 9,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 35.7,
   "diff": -13,
   "ppg": 17.7,
   "leagueRank": 170,
   "rating": 0,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -0.1,
   "playerId": "42277c06-ba82-4f93-927a-9fd6f17a5ddc",
   "ratingStart": 0.6
  },
  {
   "name": "Lily Chen",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 244,
   "totalPointsAgainst": 265,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 9,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 35.7,
   "diff": -21,
   "ppg": 17.4,
   "leagueRank": 175,
   "rating": -0.4,
   "ratingGames": 14,
   "confidence": 59,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 0,
   "playerId": "39a9ca5e-95aa-4e04-9551-80db8e303c1e",
   "ratingStart": -0.2
  },
  {
   "name": "Wendy Lockhart",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 239,
   "totalPointsAgainst": 264,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 35.7,
   "diff": -25,
   "ppg": 17.1,
   "leagueRank": 173,
   "rating": 0.5,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": -1.7,
   "strengthOfOpponents": 0.3,
   "playerId": "c1a41fde-592a-4aef-8e7c-f8407d4da043",
   "ratingStart": 0.5
  },
  {
   "name": "Lili Pan",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 232,
   "totalPointsAgainst": 265,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 35.7,
   "diff": -33,
   "ppg": 16.6,
   "leagueRank": 191,
   "rating": -0.9,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": -0.2,
   "playerId": "df497d6e-2cfd-450f-8f1e-837bea6077e5",
   "ratingStart": -0.4
  },
  {
   "name": "Linda Seemann",
   "gender": "Female",
   "team": "PKLD",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 107,
   "totalPointsAgainst": 101,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": 6,
   "ppg": 17.8,
   "leagueRank": 160,
   "rating": 0.3,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0,
   "playerId": "7ae5ec6e-df01-41bd-b4e7-85522efbbd2c",
   "ratingStart": 0
  },
  {
   "name": "Susan Gersh",
   "gender": "Female",
   "team": "Forward",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 104,
   "totalPointsAgainst": 112,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -8,
   "ppg": 17.3,
   "leagueRank": 182,
   "rating": -1,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.4,
   "playerId": "05ca577b-92e5-492f-a27e-2299e108562e",
   "ratingStart": -1.2
  },
  {
   "name": "Kristen Hunt",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 4,
   "losses": 8,
   "pointsWon": 214,
   "totalPointsAgainst": 226,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -12,
   "ppg": 17.8,
   "leagueRank": 174,
   "rating": 0.5,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": -0.2,
   "playerId": "1d0fc420-2ba0-4f9a-bc73-c2c69a9da131",
   "ratingStart": 1.3
  },
  {
   "name": "Marianne Rosato",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 4,
   "losses": 8,
   "pointsWon": 203,
   "totalPointsAgainst": 229,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -26,
   "ppg": 16.9,
   "leagueRank": 193,
   "rating": -1.3,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.2,
   "playerId": "c6fa0543-ddb2-46bf-83dc-f08f731c3eb3",
   "ratingStart": 0
  },
  {
   "name": "Catherine Kyriakatos",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 4,
   "losses": 8,
   "pointsWon": 207,
   "totalPointsAgainst": 234,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": -27,
   "ppg": 17.3,
   "leagueRank": 190,
   "rating": -1.8,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": -0.6,
   "playerId": "ab3273fd-c64b-4276-b58c-fc8da8e10793",
   "ratingStart": -1.6
  },
  {
   "name": "Suki Wong",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 5,
   "losses": 11,
   "pointsWon": 263,
   "totalPointsAgainst": 322,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 11,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 31.3,
   "diff": -59,
   "ppg": 16.4,
   "leagueRank": 198,
   "rating": 0.4,
   "ratingGames": 16,
   "confidence": 60,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 1.4,
   "playerId": "b92a5442-fd20-4e2f-896b-26cc5cfa5ea5",
   "ratingStart": 0.5
  },
  {
   "name": "Poonyanuch Hicks",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 3,
   "losses": 7,
   "pointsWon": 177,
   "totalPointsAgainst": 196,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 30,
   "diff": -19,
   "ppg": 17.7,
   "leagueRank": 189,
   "rating": -0.9,
   "ratingGames": 10,
   "confidence": 48,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.3,
   "playerId": "05968eb9-aa01-4980-8377-a0e4ed13e9d4",
   "ratingStart": -1
  },
  {
   "name": "Lauren Ricks",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 125,
   "totalPointsAgainst": 138,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 28.6,
   "diff": -13,
   "ppg": 17.9,
   "leagueRank": 178,
   "rating": -0.6,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.1,
   "playerId": "07e276d3-773e-4a62-865e-4248969ec4d3",
   "ratingStart": -0.4
  },
  {
   "name": "Chloe Wong",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 115,
   "totalPointsAgainst": 138,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 28.6,
   "diff": -23,
   "ppg": 16.4,
   "leagueRank": 199,
   "rating": -0.3,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -2,
   "strengthOfOpponents": 0.3,
   "playerId": "59cffe24-533b-420f-8201-6255172e4d17",
   "ratingStart": 0
  },
  {
   "name": "Jennifer Taddeo",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 109,
   "totalPointsAgainst": 138,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 28.6,
   "diff": -29,
   "ppg": 15.6,
   "leagueRank": 215,
   "rating": -3.4,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.4,
   "playerId": "6d1eb271-9f12-4102-a818-e1c6e64048d2",
   "ratingStart": -2.8
  },
  {
   "name": "Maggie Regan",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 108,
   "totalPointsAgainst": 137,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 28.6,
   "diff": -29,
   "ppg": 15.4,
   "leagueRank": 209,
   "rating": -1.2,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0,
   "playerId": "de1fadcc-cb0b-4bef-b6d2-326f46aaede9",
   "ratingStart": -0.1
  },
  {
   "name": "Katie O'Mara",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 4,
   "losses": 10,
   "pointsWon": 242,
   "totalPointsAgainst": 273,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 10,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 28.6,
   "diff": -31,
   "ppg": 17.3,
   "leagueRank": 204,
   "rating": -3.2,
   "ratingGames": 14,
   "confidence": 55,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.6,
   "playerId": "99913860-615f-4516-8868-f83a2c029221",
   "ratingStart": -1.5
  },
  {
   "name": "Neelima Prasad",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 4,
   "losses": 10,
   "pointsWon": 218,
   "totalPointsAgainst": 281,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 10,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 28.6,
   "diff": -63,
   "ppg": 15.6,
   "leagueRank": 212,
   "rating": -1.2,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -1.9,
   "strengthOfOpponents": 0.5,
   "playerId": "f1d4abde-55f8-402b-8a22-461264c2229d",
   "ratingStart": -0.6
  },
  {
   "name": "Kaitlynne Simmons",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 3,
   "losses": 8,
   "pointsWon": 194,
   "totalPointsAgainst": 215,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 27.3,
   "diff": -21,
   "ppg": 17.6,
   "leagueRank": 192,
   "rating": -0.3,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 0.1,
   "playerId": "cbbc87db-5b52-4694-b0fc-af6efea56221",
   "ratingStart": -0.2
  },
  {
   "name": "Manuela Caiati",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 3,
   "losses": 8,
   "pointsWon": 190,
   "totalPointsAgainst": 217,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 27.3,
   "diff": -27,
   "ppg": 17.3,
   "leagueRank": 203,
   "rating": -1.1,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.1,
   "playerId": "055f3bbb-3d19-4709-b29e-0e4ad54ba0cb",
   "ratingStart": -0.2
  },
  {
   "name": "Shruti Sharma",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 4,
   "losses": 11,
   "pointsWon": 241,
   "totalPointsAgainst": 296,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 11,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 26.7,
   "diff": -55,
   "ppg": 16.1,
   "leagueRank": 205,
   "rating": -0.9,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": 0.4,
   "playerId": "32250f8d-4e03-4bd5-8930-9b81f7e1f029",
   "ratingStart": -0.5
  },
  {
   "name": "Yayuan Lien",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 4,
   "losses": 11,
   "pointsWon": 229,
   "totalPointsAgainst": 306,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 11,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 26.7,
   "diff": -77,
   "ppg": 15.3,
   "leagueRank": 218,
   "rating": -1,
   "ratingGames": 15,
   "confidence": 58,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 1,
   "playerId": "f4725f25-ce53-4104-8f94-d558d8c39e84",
   "ratingStart": 0.5
  },
  {
   "name": "Gina Maroney",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 3,
   "losses": 9,
   "pointsWon": 206,
   "totalPointsAgainst": 223,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 25,
   "diff": -17,
   "ppg": 17.2,
   "leagueRank": 201,
   "rating": -2,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": -1.3,
   "playerId": "848129df-57ea-4f12-88f0-ce07a00b9f79",
   "ratingStart": -1.3
  },
  {
   "name": "Jenn Zhang",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 2,
   "losses": 6,
   "pointsWon": 132,
   "totalPointsAgainst": 157,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 25,
   "diff": -25,
   "ppg": 16.5,
   "leagueRank": 202,
   "rating": 0,
   "ratingGames": 8,
   "confidence": 44,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 1.1,
   "playerId": "7b374f2a-8e98-445a-8ac1-f373be68f1e5",
   "ratingStart": 0.2
  },
  {
   "name": "Dawn Willemsen",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 8,
   "wins": 2,
   "losses": 6,
   "pointsWon": 138,
   "totalPointsAgainst": 164,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 25,
   "diff": -26,
   "ppg": 17.3,
   "leagueRank": 208,
   "rating": -1.6,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": -2,
   "strengthOfOpponents": -0.4,
   "playerId": "34d7bcec-00db-4531-a2f3-95b962aa748e",
   "ratingStart": -1.3
  },
  {
   "name": "Tanyalak Sawangpak",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 2,
   "losses": 6,
   "pointsWon": 130,
   "totalPointsAgainst": 162,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 25,
   "diff": -32,
   "ppg": 16.3,
   "leagueRank": 210,
   "rating": -1.8,
   "ratingGames": 8,
   "confidence": 38,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.7,
   "playerId": "97f8761c-a825-4f89-9d92-0c8dea9d0065",
   "ratingStart": -1.1
  },
  {
   "name": "Laura Peng",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 4,
   "losses": 12,
   "pointsWon": 274,
   "totalPointsAgainst": 317,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 12,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 25,
   "diff": -43,
   "ppg": 17.1,
   "leagueRank": 197,
   "rating": -0.2,
   "ratingGames": 16,
   "confidence": 60,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 1.1,
   "playerId": "fee0899c-870f-49f7-b07b-d34ed516a9f9",
   "ratingStart": -0.7
  },
  {
   "name": "Marypat Lelinski",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 3,
   "losses": 9,
   "pointsWon": 188,
   "totalPointsAgainst": 241,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 25,
   "diff": -53,
   "ppg": 15.7,
   "leagueRank": 217,
   "rating": -3,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -0.2,
   "playerId": "2e3f6b02-9848-4a08-90af-b49006f9848b",
   "ratingStart": -1.9
  },
  {
   "name": "Nausheen Ansari",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 11,
   "pointsWon": 191,
   "totalPointsAgainst": 278,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 11,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 21.4,
   "diff": -87,
   "ppg": 13.6,
   "leagueRank": 238,
   "rating": -2.3,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0.3,
   "playerId": "bdd4cb24-d7c7-47e2-a088-738cb6ea84ed",
   "ratingStart": 0.8
  },
  {
   "name": "Yunan Olivia Wang",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 1,
   "losses": 4,
   "pointsWon": 80,
   "totalPointsAgainst": 101,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 20,
   "diff": -21,
   "ppg": 16,
   "leagueRank": 226,
   "rating": -1.8,
   "ratingGames": 5,
   "confidence": 50,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.1,
   "playerId": "3d62e294-0fb9-4e23-bfab-db77846d741d"
  },
  {
   "name": "Ann Clancy",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 1,
   "losses": 4,
   "pointsWon": 72,
   "totalPointsAgainst": 97,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 20,
   "diff": -25,
   "ppg": 14.4,
   "leagueRank": 234,
   "rating": 0.1,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 0.6,
   "playerId": "72475acf-b2ab-4ec4-8a2d-838a9c7680b3",
   "ratingStart": 1.8
  },
  {
   "name": "Indira Wojcik",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 1,
   "losses": 4,
   "pointsWon": 73,
   "totalPointsAgainst": 99,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 20,
   "diff": -26,
   "ppg": 14.6,
   "leagueRank": 229,
   "rating": -1.4,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": -2.4,
   "strengthOfOpponents": 0.3,
   "playerId": "a8ff9958-d91e-4e7f-a381-ec83440e8af8",
   "ratingStart": -0.8
  },
  {
   "name": "Cheryl Raiken",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 1,
   "losses": 4,
   "pointsWon": 73,
   "totalPointsAgainst": 102,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 20,
   "diff": -29,
   "ppg": 14.6,
   "leagueRank": 232,
   "rating": -2.1,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.1,
   "playerId": "39966b06-c83d-47ea-a62c-d6c22c429d19",
   "ratingStart": -0.6
  },
  {
   "name": "Beth Urbanski",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 1,
   "losses": 4,
   "pointsWon": 69,
   "totalPointsAgainst": 103,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 20,
   "diff": -34,
   "ppg": 13.8,
   "leagueRank": 248,
   "rating": -4.7,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.8,
   "playerId": "36c90242-18df-4017-a44f-1ec26b2732b4",
   "ratingStart": -2.7
  },
  {
   "name": "Barbara Mccarron",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 3,
   "losses": 13,
   "pointsWon": 261,
   "totalPointsAgainst": 322,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 13,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 18.8,
   "diff": -61,
   "ppg": 16.3,
   "leagueRank": 214,
   "rating": 0.2,
   "ratingGames": 16,
   "confidence": 60,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 1.4,
   "playerId": "9179cc04-34f4-48f4-b30d-69ec894d05f4",
   "ratingStart": 0.2
  },
  {
   "name": "Barbara Novak",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 2,
   "losses": 9,
   "pointsWon": 176,
   "totalPointsAgainst": 220,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 18.2,
   "diff": -44,
   "ppg": 16,
   "leagueRank": 228,
   "rating": -2.6,
   "ratingGames": 11,
   "confidence": 51,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.5,
   "playerId": "1278d6fb-bc43-424f-8f89-3f1f79560cb7",
   "ratingStart": -0.8
  },
  {
   "name": "Candice Pryce",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 2,
   "losses": 9,
   "pointsWon": 173,
   "totalPointsAgainst": 225,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 18.2,
   "diff": -52,
   "ppg": 15.7,
   "leagueRank": 231,
   "rating": -2.9,
   "ratingGames": 11,
   "confidence": 53,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.2,
   "playerId": "5602cbbc-bd8b-46d2-aed4-f27b79efb0e8",
   "ratingStart": -1.9
  },
  {
   "name": "Lynn Man",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 101,
   "totalPointsAgainst": 120,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 16.7,
   "diff": -19,
   "ppg": 16.8,
   "leagueRank": 213,
   "rating": -1.3,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": -1.7,
   "strengthOfOpponents": -0.1,
   "playerId": "ddc1b334-60e8-4b44-b684-4c6fc4b98098",
   "ratingStart": -0.9
  },
  {
   "name": "Kendall Rodgers",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 103,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 16.7,
   "diff": -21,
   "ppg": 17.2,
   "leagueRank": 219,
   "rating": -1,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 1.1,
   "playerId": "5638eefb-19f5-473a-b9fc-98731a9d458f",
   "ratingStart": -0.4
  },
  {
   "name": "Lydia Madrilejos",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 97,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 16.7,
   "diff": -27,
   "ppg": 16.2,
   "leagueRank": 220,
   "rating": -0.5,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -1.7,
   "strengthOfOpponents": 1.1,
   "playerId": "39aae561-e09c-4f74-873b-2b5a36c15d05",
   "ratingStart": -0.3
  },
  {
   "name": "Jamie Maucher",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 90,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -34,
   "ppg": 15,
   "leagueRank": 241,
   "rating": -3.1,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.4,
   "playerId": "cb6c03a2-82de-4219-bdc4-22dc9ffc08b3",
   "ratingStart": -0.9
  },
  {
   "name": "Lisa Burgermeister",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 88,
   "totalPointsAgainst": 123,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -35,
   "ppg": 14.7,
   "leagueRank": 236,
   "rating": -1.8,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -2.3,
   "strengthOfOpponents": 0.8,
   "playerId": "f2953892-e184-43f2-a1dd-8fef5cbb622c",
   "ratingStart": -1.7
  },
  {
   "name": "Shirley Lim",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 85,
   "totalPointsAgainst": 120,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -35,
   "ppg": 14.2,
   "leagueRank": 235,
   "rating": -1.3,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 1.4,
   "playerId": "bdc3fa9a-c860-4629-a4c5-e7ec577239b2",
   "ratingStart": -0.6
  },
  {
   "name": "Kanmo Wang",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 2,
   "losses": 10,
   "pointsWon": 177,
   "totalPointsAgainst": 239,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 10,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 16.7,
   "diff": -62,
   "ppg": 14.8,
   "leagueRank": 239,
   "rating": -4.7,
   "ratingGames": 12,
   "confidence": 70,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -1.1,
   "playerId": "b65350ce-17fd-4e50-98d5-527a65d72c5e"
  },
  {
   "name": "Donna Greenwood",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 2,
   "losses": 10,
   "pointsWon": 178,
   "totalPointsAgainst": 248,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 10,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -70,
   "ppg": 14.8,
   "leagueRank": 243,
   "rating": -5,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.3,
   "playerId": "b479d2d3-0a60-45ca-8cd7-04c91a7bef15",
   "ratingStart": -4.2
  },
  {
   "name": "Luz Bonner",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 13,
   "wins": 2,
   "losses": 11,
   "pointsWon": 209,
   "totalPointsAgainst": 268,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 11,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 15.4,
   "diff": -59,
   "ppg": 16.1,
   "leagueRank": 224,
   "rating": -2.3,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.3,
   "playerId": "ef6c941f-29da-4723-95a8-63a508079685",
   "ratingStart": -1
  },
  {
   "name": "Kristin Simon",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 122,
   "totalPointsAgainst": 143,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 14.3,
   "diff": -21,
   "ppg": 17.4,
   "leagueRank": 207,
   "rating": 0.1,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -2.1,
   "strengthOfOpponents": 0.1,
   "playerId": "3ae8e211-2051-4372-a996-84e1610f54d9",
   "ratingStart": 0.6
  },
  {
   "name": "Kathy Demola",
   "gender": "Female",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 118,
   "totalPointsAgainst": 139,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 14.3,
   "diff": -21,
   "ppg": 16.9,
   "leagueRank": 221,
   "rating": -0.2,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 1,
   "playerId": "4fb2d558-dd30-4933-b80c-538cc63fedc0",
   "ratingStart": 0.3
  },
  {
   "name": "Adele Hackney",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 123,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 14.3,
   "diff": -22,
   "ppg": 17.6,
   "leagueRank": 211,
   "rating": 0.6,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.8,
   "playerId": "c1e41980-e98d-4208-aa10-dc04e407cf8f",
   "ratingStart": 1.6
  },
  {
   "name": "Mary Ann D’Angelo",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 119,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 14.3,
   "diff": -26,
   "ppg": 17,
   "leagueRank": 216,
   "rating": -1,
   "ratingGames": 7,
   "confidence": 42,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0.6,
   "playerId": "b4930934-8235-4256-80d0-def4a7f783d6",
   "ratingStart": -1
  },
  {
   "name": "Radhika Sud",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 94,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 14.3,
   "diff": -51,
   "ppg": 13.4,
   "leagueRank": 245,
   "rating": -1.6,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 1.2,
   "playerId": "f3d6a801-faed-44cb-a7fa-fd0b3bdff981",
   "ratingStart": -0.1
  },
  {
   "name": "Sarah Tantum",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 2,
   "losses": 12,
   "pointsWon": 226,
   "totalPointsAgainst": 286,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 12,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 14.3,
   "diff": -60,
   "ppg": 16.1,
   "leagueRank": 222,
   "rating": -1.5,
   "ratingGames": 14,
   "confidence": 55,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": 0.5,
   "playerId": "cf2132fb-7e7d-4ead-82b0-2a444451413c",
   "ratingStart": -1.4
  },
  {
   "name": "Carolyn King",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 2,
   "losses": 12,
   "pointsWon": 217,
   "totalPointsAgainst": 286,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 12,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 14.3,
   "diff": -69,
   "ppg": 15.5,
   "leagueRank": 227,
   "rating": -1.8,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 0.6,
   "playerId": "a22b2393-4aae-4ee0-8e9c-7e3b386f9f0e",
   "ratingStart": -1
  },
  {
   "name": "Catherine Stover",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 2,
   "losses": 12,
   "pointsWon": 211,
   "totalPointsAgainst": 287,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 12,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 14.3,
   "diff": -76,
   "ppg": 15.1,
   "leagueRank": 237,
   "rating": -2.5,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 0.4,
   "playerId": "5d4c237c-8bae-42c1-a3c6-8fd04f43d7ad",
   "ratingStart": -0.8
  },
  {
   "name": "Laura Clarke",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 1,
   "losses": 7,
   "pointsWon": 131,
   "totalPointsAgainst": 159,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 12.5,
   "diff": -28,
   "ppg": 16.4,
   "leagueRank": 223,
   "rating": -0.4,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.4,
   "playerId": "e17e166e-a76f-4334-a2d8-87ed2b172028",
   "ratingStart": 1.5
  },
  {
   "name": "Susan Dente",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 1,
   "losses": 7,
   "pointsWon": 127,
   "totalPointsAgainst": 162,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 12.5,
   "diff": -35,
   "ppg": 15.9,
   "leagueRank": 225,
   "rating": -1.8,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.8,
   "playerId": "b7915e66-3b19-4197-8258-8fa2bd226780",
   "ratingStart": -1
  },
  {
   "name": "Sultane Cosaj",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 1,
   "losses": 7,
   "pointsWon": 125,
   "totalPointsAgainst": 166,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 12.5,
   "diff": -41,
   "ppg": 15.6,
   "leagueRank": 230,
   "rating": -0.9,
   "ratingGames": 8,
   "confidence": 40,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 1.8,
   "playerId": "c80624a6-0c31-4792-bc8d-c9f1d2153dca",
   "ratingStart": -0.9
  },
  {
   "name": "Yixin Zhang",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 1,
   "losses": 7,
   "pointsWon": 110,
   "totalPointsAgainst": 164,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 12.5,
   "diff": -54,
   "ppg": 13.8,
   "leagueRank": 247,
   "rating": -2.5,
   "ratingGames": 8,
   "confidence": 60,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 1.4,
   "playerId": "c3269fb3-7596-4050-bf8d-d48cdcb9f1b5"
  },
  {
   "name": "Joan Chernowski",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 9,
   "wins": 1,
   "losses": 8,
   "pointsWon": 127,
   "totalPointsAgainst": 186,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 11.1,
   "diff": -59,
   "ppg": 14.1,
   "leagueRank": 252,
   "rating": -4.1,
   "ratingGames": 9,
   "confidence": 48,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.3,
   "playerId": "95a994f0-d4e7-4303-b20d-d432a392247b",
   "ratingStart": -1.7
  },
  {
   "name": "Debra Murphy",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 1,
   "losses": 11,
   "pointsWon": 186,
   "totalPointsAgainst": 250,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 11,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 8.3,
   "diff": -64,
   "ppg": 15.5,
   "leagueRank": 246,
   "rating": -2.3,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.1,
   "playerId": "60bf896d-43ed-4c6c-a51b-522930b86f53",
   "ratingStart": 1.2
  },
  {
   "name": "Bonny Mayerberg",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 1,
   "losses": 12,
   "pointsWon": 193,
   "totalPointsAgainst": 270,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 12,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 7.7,
   "diff": -77,
   "ppg": 14.8,
   "leagueRank": 244,
   "rating": -3.2,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.3,
   "playerId": "0e543890-4c91-45d2-bd5d-819dc476b245",
   "ratingStart": -0.5
  },
  {
   "name": "Tami Derrick",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 1,
   "losses": 13,
   "pointsWon": 226,
   "totalPointsAgainst": 289,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 13,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 7.1,
   "diff": -63,
   "ppg": 16.1,
   "leagueRank": 233,
   "rating": -2,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.4,
   "playerId": "46f2fdc9-6f31-45a0-8d89-0f7098676362",
   "ratingStart": -1
  },
  {
   "name": "Meghan Klein",
   "gender": "Female",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 294,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "0b21bd3b-0ab8-4dc8-9b09-5c47b57d5909"
  },
  {
   "name": "Jennifer Lavender",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 296,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "13151ad3-ea12-4715-ba6d-f93655d2682c"
  },
  {
   "name": "Megan Mook",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 298,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "1ac11c06-c699-4e79-9f7a-21434b8ab2f8"
  },
  {
   "name": "Amanda Collins",
   "gender": "Female",
   "team": "Montville",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 275,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "2a59237c-117d-426c-b266-1b968c1a56c0"
  },
  {
   "name": "Kim Slomeana",
   "gender": "Female",
   "team": "Forward",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 309,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "2b6f81eb-315c-4313-b515-d21d76d5f3e8"
  },
  {
   "name": "Rachael Osetkowski",
   "gender": "Female",
   "team": "One Love",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 302,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "2f50700d-74d4-426f-85c9-b894f72096f0"
  },
  {
   "name": "Tracy Brace",
   "gender": "Female",
   "team": "Game On New Jersey",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 269,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "31feee2e-53db-4f79-b92f-d8ec6e107982"
  },
  {
   "name": "Aarti Aziz",
   "gender": "Female",
   "team": "Open Play",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 264,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "42031222-7198-45fb-a736-62aa0106be55"
  },
  {
   "name": "Tracy Gardner",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 283,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "50a91dff-925c-483d-88c8-879592fd3cb5"
  },
  {
   "name": "Lynne Silber",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 308,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "58252bb7-5aa1-4dbd-85ba-e7ccbc56d64c"
  },
  {
   "name": "Nancy Del Viscio",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 279,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "69bfceab-d621-4d6e-8bab-2d3f0c61c525"
  },
  {
   "name": "Aleks Piibe",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 304,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "6e64a32e-7fcc-427e-b5c2-720abcec9277"
  },
  {
   "name": "Diana Tabia",
   "gender": "Female",
   "team": "One Love",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 311,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "7494f19a-141d-4c00-8d37-d5e79eca4853"
  },
  {
   "name": "Jessica Neglia",
   "gender": "Female",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 301,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "7c876269-7c67-41a9-9857-2dae62608a57"
  },
  {
   "name": "Margaret Bayse",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 267,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "941eff8b-b056-483d-b927-48cf751a04d9"
  },
  {
   "name": "Chana Baron",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 265,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "94ab7cc9-3d46-491f-bf9b-4ec33821cd34"
  },
  {
   "name": "Jen Berndlmaier",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 268,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "9cdb88b2-58dc-40d8-90bb-19c2d581df81"
  },
  {
   "name": "Sicily De Ocampo",
   "gender": "Female",
   "team": "Picklr Exton",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 278,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "a16ada21-0dfe-4d15-bb8a-076478caafa2"
  },
  {
   "name": "Joan Harris",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 286,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "b0132c9e-2a21-45c8-b04d-b84aec626e68"
  },
  {
   "name": "Kelly Devito",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 280,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "b039a9a1-54ff-4be3-9bec-4963a0314b98"
  },
  {
   "name": "Lisa Braumann",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 270,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "b3d8b1e5-378c-4b5b-bc50-dfa39e6c8311"
  },
  {
   "name": "Barb Mulckhuyse",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 299,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "b4b69268-6029-4071-84b1-45535a570f3a"
  },
  {
   "name": "Sonu Munshi",
   "gender": "Female",
   "team": "Open Play",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 300,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "ba9daa05-9d48-4c05-bd86-cf7314cf243e"
  },
  {
   "name": "Brittni Jo",
   "gender": "Female",
   "team": "Players Courtyard",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 292,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "bf60680b-003f-4083-b6ce-25bf3a7cd964"
  },
  {
   "name": "Lolita Hagen",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 285,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "c4ac93eb-8c41-45e6-9ff3-026934b618b5"
  },
  {
   "name": "Diane Herbst",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 287,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "cadae4ee-fcfc-42ab-bfba-86525b5df4c9"
  },
  {
   "name": "Theresa Baun",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 266,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "d030b079-31c2-405e-a552-6ffcd08a3bda"
  },
  {
   "name": "Helen Sun",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 310,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "d1b2820a-921b-48c3-87e8-eb3109504ce0"
  },
  {
   "name": "Jenny Winters",
   "gender": "Female",
   "team": "Pickleball Palace",
   "matches": 0,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 0,
   "wins": 0,
   "losses": 0,
   "pointsWon": 0,
   "totalPointsAgainst": 0,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": 0,
   "ppg": 0,
   "leagueRank": 315,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "ea0e9b2c-cdde-48d1-8585-fd47053329b6"
  },
  {
   "name": "Sydney Cook",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 0,
   "losses": 4,
   "pointsWon": 58,
   "totalPointsAgainst": 84,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -26,
   "ppg": 14.5,
   "leagueRank": 262,
   "rating": -3.9,
   "ratingGames": 4,
   "confidence": 46,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.2,
   "playerId": "c1cc85d3-6696-4c68-9c7f-9c00a5c98b0a"
  },
  {
   "name": "Illyce Katz",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 0,
   "losses": 5,
   "pointsWon": 76,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -29,
   "ppg": 15.2,
   "leagueRank": 250,
   "rating": -3.6,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 1.2,
   "playerId": "de04d961-7500-4b47-9e75-f882615afb19",
   "ratingStart": -2.6
  },
  {
   "name": "Jessica Larson",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 97,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -29,
   "ppg": 16.2,
   "leagueRank": 242,
   "rating": -1.5,
   "ratingGames": 6,
   "confidence": 53,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.6,
   "playerId": "e75bf284-b019-4a44-90ab-c4ca8c536a93"
  },
  {
   "name": "Kris Miller",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 89,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -37,
   "ppg": 14.8,
   "leagueRank": 254,
   "rating": -3.3,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.1,
   "playerId": "8f90f526-02c7-43e5-84ee-60cc2e7fd1b4",
   "ratingStart": -1.3
  },
  {
   "name": "Teresa Carr",
   "gender": "Female",
   "team": "LBF Pickleball",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 0,
   "losses": 7,
   "pointsWon": 109,
   "totalPointsAgainst": 147,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -38,
   "ppg": 15.6,
   "leagueRank": 249,
   "rating": -1.1,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.9,
   "playerId": "b84f31ed-afcf-4045-b351-8ece85cdeb26",
   "ratingStart": 0.3
  },
  {
   "name": "Jennifer Genna",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 83,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -43,
   "ppg": 13.8,
   "leagueRank": 256,
   "rating": -2.7,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -2.2,
   "strengthOfOpponents": 0.2,
   "playerId": "3bbb4212-6e2d-4a32-b704-ee264ca9ebad",
   "ratingStart": -1.2
  },
  {
   "name": "Gretchen Schneider",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 0,
   "losses": 5,
   "pointsWon": 59,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -46,
   "ppg": 11.8,
   "leagueRank": 258,
   "rating": -3.1,
   "ratingGames": 5,
   "confidence": 47,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": 0.9,
   "playerId": "ad671476-9113-4cc0-a49f-e7fea7d81f10"
  },
  {
   "name": "Jenny Lin",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 119,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -49,
   "ppg": 14.9,
   "leagueRank": 251,
   "rating": -1.6,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 1.6,
   "playerId": "d45c0c05-5f76-4025-a4e6-8442591e88ab",
   "ratingStart": -0.2
  },
  {
   "name": "Karin Schneider",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 110,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -58,
   "ppg": 13.8,
   "leagueRank": 253,
   "rating": -1.1,
   "ratingGames": 8,
   "confidence": 42,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": 1.7,
   "playerId": "6b3df055-e504-46b4-8072-5ebded92a310",
   "ratingStart": 0.2
  },
  {
   "name": "Chantya Roberson",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 0,
   "losses": 7,
   "pointsWon": 84,
   "totalPointsAgainst": 147,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -63,
   "ppg": 12,
   "leagueRank": 257,
   "rating": -2.7,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -2.9,
   "strengthOfOpponents": 1.8,
   "playerId": "68cbf4f5-a41e-4724-a1b5-b8d3d06767e1",
   "ratingStart": -3
  },
  {
   "name": "Lisa Procaccio",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 60,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -66,
   "ppg": 10,
   "leagueRank": 260,
   "rating": -5,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 1.4,
   "playerId": "358922b6-1eb4-42d5-998a-b9d89e134939",
   "ratingStart": -3.4
  },
  {
   "name": "Janet Bodner",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 60,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -66,
   "ppg": 10,
   "leagueRank": 261,
   "rating": -4.4,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -2.6,
   "strengthOfOpponents": 0.9,
   "playerId": "4e07b66d-dd15-42ea-9566-0b82e7d94c15",
   "ratingStart": -2.8
  },
  {
   "name": "Nikki Nigro",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 95,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -73,
   "ppg": 11.9,
   "leagueRank": 259,
   "rating": -2.3,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 1.9,
   "playerId": "01c2e4d1-3738-4ee6-8878-4a2559ec006a",
   "ratingStart": 0.5
  },
  {
   "name": "Sadia Sheikh",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 53,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -73,
   "ppg": 8.8,
   "leagueRank": 263,
   "rating": -4.7,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -2.9,
   "strengthOfOpponents": 0.6,
   "playerId": "627b0714-9c96-4c67-b6b1-d5879a52be22",
   "ratingStart": -2.1
  },
  {
   "name": "Marwa Albana",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 0,
   "losses": 14,
   "pointsWon": 188,
   "totalPointsAgainst": 294,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 14,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 0,
   "diff": -106,
   "ppg": 13.4,
   "leagueRank": 255,
   "rating": -4.2,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.5,
   "playerId": "24fe35ca-e4b7-4d05-aa5b-05de44955115",
   "ratingStart": -1.5
  }
 ],
 "teams": [
  {
   "name": "Players Courtyard",
   "w": 2,
   "l": 0,
   "pf": 1318,
   "pa": 1086,
   "gw": 50,
   "gl": 14,
   "diff": 232,
   "gameDiff": 36,
   "power": 1.3,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "Southwest",
   "podName": "Southeast / Southwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     50,
     14
    ]
   }
  },
  {
   "name": "Open Play",
   "w": 2,
   "l": 0,
   "pf": 1273,
   "pa": 1107,
   "gw": 44,
   "gl": 20,
   "diff": 166,
   "gameDiff": 24,
   "power": 1.4,
   "powerRank": 1,
   "pod": 2,
   "reportedPod": "Northwest",
   "podName": "Northeast / Northwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     44,
     20
    ]
   }
  },
  {
   "name": "PKLD",
   "w": 2,
   "l": 0,
   "pf": 1262,
   "pa": 1124,
   "gw": 44,
   "gl": 20,
   "diff": 138,
   "gameDiff": 24,
   "power": 0.5,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "Southwest",
   "podName": "Southeast / Southwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     44,
     20
    ]
   }
  },
  {
   "name": "Montville",
   "w": 2,
   "l": 0,
   "pf": 1267,
   "pa": 1130,
   "gw": 43,
   "gl": 21,
   "diff": 137,
   "gameDiff": 22,
   "power": 1.1,
   "powerRank": 3,
   "pod": 2,
   "reportedPod": "Northwest",
   "podName": "Northeast / Northwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     43,
     21
    ]
   }
  },
  {
   "name": "Ballers Philly",
   "w": 2,
   "l": 0,
   "pf": 1238,
   "pa": 1160,
   "gw": 39,
   "gl": 25,
   "diff": 78,
   "gameDiff": 14,
   "power": 0.4,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "Southeast",
   "podName": "Southeast / Southwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     39,
     25
    ]
   }
  },
  {
   "name": "Pickleball Kingdom Watchung",
   "w": 2,
   "l": 0,
   "pf": 1231,
   "pa": 1127,
   "gw": 37,
   "gl": 27,
   "diff": 104,
   "gameDiff": 10,
   "power": -0.1,
   "powerRank": 2,
   "pod": 2,
   "reportedPod": "Northeast",
   "podName": "Northeast / Northwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     37,
     27
    ]
   }
  },
  {
   "name": "One Love",
   "w": 1,
   "l": 1,
   "pf": 1251,
   "pa": 1001,
   "gw": 42,
   "gl": 22,
   "diff": 250,
   "gameDiff": 20,
   "power": 1.2,
   "powerRank": 1,
   "pod": 2,
   "reportedPod": "Northeast",
   "podName": "Northeast / Northwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     42,
     22
    ]
   }
  },
  {
   "name": "Forward",
   "w": 1,
   "l": 1,
   "pf": 1246,
   "pa": 1124,
   "gw": 40,
   "gl": 24,
   "diff": 122,
   "gameDiff": 16,
   "power": 0.2,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "Southeast",
   "podName": "Southeast / Southwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     40,
     24
    ]
   }
  },
  {
   "name": "Pickleball Palace",
   "w": 1,
   "l": 1,
   "pf": 1244,
   "pa": 1139,
   "gw": 36,
   "gl": 28,
   "diff": 105,
   "gameDiff": 8,
   "power": 1.2,
   "powerRank": 2,
   "pod": 2,
   "reportedPod": "Northwest",
   "podName": "Northeast / Northwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     36,
     28
    ]
   }
  },
  {
   "name": "Game On New Jersey",
   "w": 1,
   "l": 1,
   "pf": 1175,
   "pa": 1145,
   "gw": 36,
   "gl": 28,
   "diff": 30,
   "gameDiff": 8,
   "power": -0.3,
   "powerRank": 3,
   "pod": 2,
   "reportedPod": "Northeast",
   "podName": "Northeast / Northwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     36,
     28
    ]
   }
  },
  {
   "name": "Pickle House",
   "w": 1,
   "l": 1,
   "pf": 1201,
   "pa": 1153,
   "gw": 34,
   "gl": 30,
   "diff": 48,
   "gameDiff": 4,
   "power": -0.1,
   "powerRank": 4,
   "pod": 1,
   "reportedPod": "Southwest",
   "podName": "Southeast / Southwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     34,
     30
    ]
   }
  },
  {
   "name": "Picklr Exton",
   "w": 1,
   "l": 1,
   "pf": 1208,
   "pa": 1170,
   "gw": 32,
   "gl": 32,
   "diff": 38,
   "gameDiff": 0,
   "power": 0.1,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": "Southeast",
   "podName": "Southeast / Southwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     32,
     32
    ]
   }
  },
  {
   "name": "ACE Moorestown",
   "w": 1,
   "l": 1,
   "pf": 1222,
   "pa": 1213,
   "gw": 30,
   "gl": 34,
   "diff": 9,
   "gameDiff": -4,
   "power": 0.4,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": "Southwest",
   "podName": "Southeast / Southwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     30,
     34
    ]
   }
  },
  {
   "name": "Flemington",
   "w": 1,
   "l": 1,
   "pf": 1141,
   "pa": 1206,
   "gw": 30,
   "gl": 34,
   "diff": -65,
   "gameDiff": -4,
   "power": -0.4,
   "powerRank": 4,
   "pod": 2,
   "reportedPod": "Northwest",
   "podName": "Northeast / Northwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     30,
     34
    ]
   }
  },
  {
   "name": "Dill Dinkers Newport",
   "w": 0,
   "l": 2,
   "pf": 1123,
   "pa": 1259,
   "gw": 25,
   "gl": 39,
   "diff": -136,
   "gameDiff": -14,
   "power": -0.6,
   "powerRank": 4,
   "pod": 1,
   "reportedPod": "Southeast",
   "podName": "Southeast / Southwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     25,
     39
    ]
   }
  },
  {
   "name": "LBF Pickleball",
   "w": 0,
   "l": 2,
   "pf": 1117,
   "pa": 1241,
   "gw": 23,
   "gl": 41,
   "diff": -124,
   "gameDiff": -18,
   "power": -1.3,
   "powerRank": 4,
   "pod": 2,
   "reportedPod": "Northeast",
   "podName": "Northeast / Northwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     23,
     41
    ]
   }
  },
  {
   "name": "Pickleball Kingdom Hamilton",
   "w": 0,
   "l": 2,
   "pf": 1033,
   "pa": 1297,
   "gw": 16,
   "gl": 48,
   "diff": -264,
   "gameDiff": -32,
   "power": -1.3,
   "powerRank": 5,
   "pod": 1,
   "reportedPod": "Southwest",
   "podName": "Southeast / Southwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     16,
     48
    ]
   }
  },
  {
   "name": "Jersey Pickleball Club",
   "w": 0,
   "l": 2,
   "pf": 973,
   "pa": 1296,
   "gw": 16,
   "gl": 48,
   "diff": -323,
   "gameDiff": -32,
   "power": -1.7,
   "powerRank": 5,
   "pod": 2,
   "reportedPod": "Northeast",
   "podName": "Northeast / Northwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     16,
     48
    ]
   }
  },
  {
   "name": "Pickleball Kingdom Hillsborough",
   "w": 0,
   "l": 2,
   "pf": 1041,
   "pa": 1321,
   "gw": 13,
   "gl": 51,
   "diff": -280,
   "gameDiff": -38,
   "power": -0.7,
   "powerRank": 5,
   "pod": 2,
   "reportedPod": "Northwest",
   "podName": "Northeast / Northwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     13,
     51
    ]
   }
  },
  {
   "name": "Dill Dinkers Hatboro",
   "w": 0,
   "l": 2,
   "pf": 1048,
   "pa": 1313,
   "gw": 10,
   "gl": 54,
   "diff": -265,
   "gameDiff": -44,
   "power": -1.3,
   "powerRank": 5,
   "pod": 1,
   "reportedPod": "Southeast",
   "podName": "Southeast / Southwest",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     0,
     0
    ],
    "female": [
     10,
     54
    ]
   }
  }
 ],
 "duos": [
  {
   "a": "Jade Chin",
   "b": "Nicole Melchionna",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 2.7,
   "avgActual": 3,
   "avgExpected": -2.4,
   "aId": "4fcda82e-e24a-45d7-9784-c230d47a113b",
   "bId": "cce11776-3ad2-4727-8b1d-7e848a1343de"
  },
  {
   "a": "Lily Hahn",
   "b": "Alexis Kerven",
   "team": "Pickleball Palace",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 2.5,
   "avgActual": 12.5,
   "avgExpected": 7.6,
   "aId": "25f3341a-bb15-4f08-b0d5-11b8d78c8833",
   "bId": "a2b836f4-8bfa-4baf-b01a-e342f5947c04"
  },
  {
   "a": "Kat Ramas",
   "b": "Hoa Le",
   "team": "Pickleball Kingdom Watchung",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 2,
   "avgActual": 8.3,
   "avgExpected": 3.7,
   "aId": "19d86add-8a45-4b93-820f-b68cb396e595",
   "bId": "cf2d67cb-628e-4dfc-9def-edbf281abe2f"
  },
  {
   "a": "Tami Derrick",
   "b": "Carolyn King",
   "team": "Dill Dinkers Hatboro",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 2,
   "avgActual": 0,
   "avgExpected": -4.7,
   "aId": "46f2fdc9-6f31-45a0-8d89-0f7098676362",
   "bId": "a22b2393-4aae-4ee0-8e9c-7e3b386f9f0e"
  },
  {
   "a": "Nina Cavalcanti",
   "b": "Katherine Alcebar",
   "team": "Pickleball Kingdom Watchung",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.7,
   "avgActual": 6,
   "avgExpected": 2.5,
   "aId": "267e7e05-addf-4fa7-aa02-5d2a7e0ff990",
   "bId": "6e4df689-048d-4d87-9477-e5bb2e8cce0d"
  },
  {
   "a": "Sherry Tomaino",
   "b": "Laura Peng",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 1.5,
   "avgActual": 1.8,
   "avgExpected": -1.3,
   "aId": "981ae183-14b1-4b7f-880e-8f03e94ca703",
   "bId": "fee0899c-870f-49f7-b07b-d34ed516a9f9"
  },
  {
   "a": "Kristin Duva",
   "b": "Debbie Spurr",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.4,
   "avgActual": 5,
   "avgExpected": 1.8,
   "aId": "33bedbfd-6715-4614-8662-650a8bc4c678",
   "bId": "6bf05f56-b25f-4e40-9bb9-986d4aebda92"
  },
  {
   "a": "Lori Napierkowski",
   "b": "Natalia Maciejewicz",
   "team": "Pickle House",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 3,
   "avgExpected": 0.5,
   "aId": "0d6cc2dc-cb5c-42c2-aea9-d4325622eabe",
   "bId": "ffd29340-40ba-4a85-a922-f93075d9b0df"
  },
  {
   "a": "Danica Bramschreiber",
   "b": "Christine Algozo",
   "team": "Open Play",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 3.5,
   "avgExpected": 1,
   "aId": "362cbda8-a78b-43bb-b653-1daef081ce2f",
   "bId": "67afa47c-0543-4eb0-a949-fd28b870d20c"
  },
  {
   "a": "Susan Bluni",
   "b": "Anabel Mesa",
   "team": "Pickle House",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.2,
   "avgActual": 5.5,
   "avgExpected": 3,
   "aId": "0a1213eb-97d7-475b-a8d3-bc1828c31027",
   "bId": "4013952e-b72e-4647-a22c-8ce9cf862a9a"
  },
  {
   "a": "Jordan Flavell-Boney",
   "b": "Janine Thompson",
   "team": "Montville",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.1,
   "avgActual": 6.5,
   "avgExpected": 4.4,
   "aId": "e03ecaf9-5a29-4fca-b544-ae92c3226cec",
   "bId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae"
  },
  {
   "a": "Thao Tran",
   "b": "Jennifer Applebee",
   "team": "Game On New Jersey",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1,
   "avgActual": 6.3,
   "avgExpected": 4,
   "aId": "a7416218-74a3-40c5-9327-97840c949fc4",
   "bId": "fee5a8cb-84fc-4d3f-abbe-99d91c2dc9a3"
  },
  {
   "a": "Catherine Stover",
   "b": "Luz Bonner",
   "team": "Pickleball Kingdom Hamilton",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 1,
   "avgActual": -1.7,
   "avgExpected": -4.1,
   "aId": "5d4c237c-8bae-42c1-a3c6-8fd04f43d7ad",
   "bId": "ef6c941f-29da-4723-95a8-63a508079685"
  },
  {
   "a": "Shelley Matthys",
   "b": "Anabel Mesa",
   "team": "Pickle House",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1,
   "avgActual": 5.5,
   "avgExpected": 3.6,
   "aId": "368e1b23-b666-493d-a355-c3424c95b0b2",
   "bId": "4013952e-b72e-4647-a22c-8ce9cf862a9a"
  },
  {
   "a": "Virna Schuck",
   "b": "Olga Khalev",
   "team": "Open Play",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1,
   "avgActual": 6,
   "avgExpected": 4,
   "aId": "39d80b41-0804-4cc7-b92f-b225849bb720",
   "bId": "429103e6-a3b1-4cb1-853d-bb4b849df001"
  },
  {
   "a": "Poonyanuch Hicks",
   "b": "Shweta Sethi",
   "team": "Ballers Philly",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 1,
   "avgActual": -0.7,
   "avgExpected": -3,
   "aId": "05968eb9-aa01-4980-8377-a0e4ed13e9d4",
   "bId": "579de169-dd5e-4a80-8aa7-8329437cdb7a"
  },
  {
   "a": "Jessica Kopec",
   "b": "Jennifer Applebee",
   "team": "Game On New Jersey",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 6.3,
   "avgExpected": 4.5,
   "aId": "3b6e4a3b-d867-475c-9418-ea6f854b8dd8",
   "bId": "fee5a8cb-84fc-4d3f-abbe-99d91c2dc9a3"
  },
  {
   "a": "Angela Bartelt",
   "b": "Lisa Pinder",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 2,
   "avgExpected": 0.2,
   "aId": "42277c06-ba82-4f93-927a-9fd6f17a5ddc",
   "bId": "7c49b9f3-7f46-4e68-8786-4fe39fdd8f2b"
  },
  {
   "a": "Maggie Wang",
   "b": "Alexis Kerven",
   "team": "Pickleball Palace",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 3.3,
   "avgExpected": 1.6,
   "aId": "0c1f375a-1567-4b92-8fb2-907a22d8e2ee",
   "bId": "a2b836f4-8bfa-4baf-b01a-e342f5947c04"
  },
  {
   "a": "Shruti Sharma",
   "b": "Neelima Prasad",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.7,
   "avgActual": -1.7,
   "avgExpected": -3,
   "aId": "32250f8d-4e03-4bd5-8930-9b81f7e1f029",
   "bId": "f1d4abde-55f8-402b-8a22-461264c2229d"
  },
  {
   "a": "Susan Bluni",
   "b": "Natalia Maciejewicz",
   "team": "Pickle House",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 2.8,
   "avgExpected": 1.4,
   "aId": "0a1213eb-97d7-475b-a8d3-bc1828c31027",
   "bId": "ffd29340-40ba-4a85-a922-f93075d9b0df"
  },
  {
   "a": "Jackie Bowes",
   "b": "Melissa Mackey",
   "team": "Players Courtyard",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.7,
   "avgActual": 5.8,
   "avgExpected": 4.3,
   "aId": "a111c97f-aba4-4850-902b-0730e2160f76",
   "bId": "eb92331b-662d-4f91-bf8a-aa8b93c0c02b"
  },
  {
   "a": "Emily Simpson",
   "b": "Nancy Culley",
   "team": "Dill Dinkers Newport",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.6,
   "avgActual": 2.7,
   "avgExpected": 1.2,
   "aId": "49f894dc-a1b9-48cc-abeb-9c184a97057f",
   "bId": "f58a1856-de9a-46ee-8a63-0445bee6fd3f"
  },
  {
   "a": "Mariola Biekisz",
   "b": "Sharon Oddy",
   "team": "Flemington",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 1.7,
   "avgExpected": 0.4,
   "aId": "188e1231-451b-48a6-84b8-9a9b11524618",
   "bId": "697e9a10-3950-4376-96f8-8b1f083875f1"
  },
  {
   "a": "Lili Pan",
   "b": "Yanwen Yin",
   "team": "LBF Pickleball",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 3.7,
   "avgExpected": 2.3,
   "aId": "df497d6e-2cfd-450f-8f1e-837bea6077e5",
   "bId": "f6b907d4-c474-4b19-a0d3-ad1b97b6d212"
  },
  {
   "a": "Ricki Cohen",
   "b": "Melissa Mackey",
   "team": "Players Courtyard",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.6,
   "avgActual": 7.3,
   "avgExpected": 5.9,
   "aId": "a9094665-d5af-440c-b9b1-05403739512c",
   "bId": "eb92331b-662d-4f91-bf8a-aa8b93c0c02b"
  },
  {
   "a": "Reema Mulchandani",
   "b": "Annica Jin-Hendel",
   "team": "Pickleball Palace",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.6,
   "avgActual": -0.7,
   "avgExpected": -2.1,
   "aId": "2fc0943a-563f-4920-b0b3-e5952994ae87",
   "bId": "3eccc234-1e37-493c-b4d6-626f1b482fec"
  },
  {
   "a": "Jessica Kopec",
   "b": "Thao Tran",
   "team": "Game On New Jersey",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 3.7,
   "avgExpected": 2.6,
   "aId": "3b6e4a3b-d867-475c-9418-ea6f854b8dd8",
   "bId": "a7416218-74a3-40c5-9327-97840c949fc4"
  },
  {
   "a": "Leila Zsebenyi",
   "b": "Charishma Serrano",
   "team": "Open Play",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.4,
   "avgActual": 0.7,
   "avgExpected": -0.4,
   "aId": "0a136cf6-2a64-4d8a-8acc-6d0890d72c42",
   "bId": "5fdbcd51-c12c-49f7-84f6-31f8b00ea8b1"
  },
  {
   "a": "Marina Volpe",
   "b": "Petra Jones",
   "team": "PKLD",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.4,
   "avgActual": 5.8,
   "avgExpected": 4.9,
   "aId": "cb063892-906f-4769-8815-2a87da5bf426",
   "bId": "fae801e4-0589-4d19-a58b-2c4d3586299a"
  },
  {
   "a": "Grace Brennan",
   "b": "Mariola Biekisz",
   "team": "Flemington",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 4,
   "avgExpected": 3.3,
   "aId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "bId": "188e1231-451b-48a6-84b8-9a9b11524618"
  },
  {
   "a": "Corie Stone",
   "b": "Jordan Flavell-Boney",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 3.3,
   "avgExpected": 2.7,
   "aId": "c8d0efa3-d55c-4c90-a7f1-181f045702d0",
   "bId": "e03ecaf9-5a29-4fca-b544-ae92c3226cec"
  },
  {
   "a": "Kanmo Wang",
   "b": "Lili Pan",
   "team": "LBF Pickleball",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.2,
   "avgActual": -2.7,
   "avgExpected": -3.2,
   "aId": "b65350ce-17fd-4e50-98d5-527a65d72c5e",
   "bId": "df497d6e-2cfd-450f-8f1e-837bea6077e5"
  },
  {
   "a": "Lynette Pil",
   "b": "Yanwen Yin",
   "team": "LBF Pickleball",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.2,
   "avgActual": 5,
   "avgExpected": 4.5,
   "aId": "92b709b8-b68c-436f-95e5-d9db2908cc3c",
   "bId": "f6b907d4-c474-4b19-a0d3-ad1b97b6d212"
  },
  {
   "a": "Linda Shor",
   "b": "Danielle Pell",
   "team": "Game On New Jersey",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.2,
   "avgActual": -1.5,
   "avgExpected": -1.9,
   "aId": "5b445d5f-dbe9-46bc-9a81-86dc9bba6b6b",
   "bId": "e0556f63-d710-456e-812b-8fb7a188fd62"
  },
  {
   "a": "Suki Wong",
   "b": "Laura Peng",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.1,
   "avgActual": -2.7,
   "avgExpected": -2.8,
   "aId": "b92a5442-fd20-4e2f-896b-26cc5cfa5ea5",
   "bId": "fee0899c-870f-49f7-b07b-d34ed516a9f9"
  },
  {
   "a": "Mary Foster",
   "b": "Yayuan Lien",
   "team": "Pickleball Kingdom Hamilton",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0,
   "avgActual": -3.2,
   "avgExpected": -3.3,
   "aId": "71b7fe55-42fb-4b59-a77c-c14d62384125",
   "bId": "f4725f25-ce53-4104-8f94-d558d8c39e84"
  },
  {
   "a": "Mary Foster",
   "b": "Wendy Lockhart",
   "team": "Pickleball Kingdom Hamilton",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0,
   "avgActual": -2.3,
   "avgExpected": -2.3,
   "aId": "71b7fe55-42fb-4b59-a77c-c14d62384125",
   "bId": "c1a41fde-592a-4aef-8e7c-f8407d4da043"
  },
  {
   "a": "Olga Turova",
   "b": "Cynthia Wojtkowski",
   "team": "PKLD",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0,
   "avgActual": -2,
   "avgExpected": -2.1,
   "aId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f",
   "bId": "26b8531a-1f4c-4ffd-86ac-3ffb92eeee55"
  },
  {
   "a": "Christina Samtmann",
   "b": "Mary Hain",
   "team": "Forward",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0,
   "avgActual": 2.3,
   "avgExpected": 2.4,
   "aId": "1c3b8ddb-6596-4a83-ac12-05bfbf4610ce",
   "bId": "eda84f5e-5e1e-4e49-b754-eacf36917f94"
  },
  {
   "a": "Maria Borges",
   "b": "Ly Kim",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0,
   "avgActual": 4,
   "avgExpected": 3.9,
   "aId": "6bb662c7-ff1f-44b2-ad03-07a4c87eb51a",
   "bId": "749aa09d-25ff-4bd4-b7f1-e1253413a3e6"
  },
  {
   "a": "Cathy Shein",
   "b": "Gina Maroney",
   "team": "LBF Pickleball",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 1,
   "avgExpected": 1.3,
   "aId": "167146d4-df4e-466e-b81c-ac88a6be2ccb",
   "bId": "848129df-57ea-4f12-88f0-ce07a00b9f79"
  },
  {
   "a": "Susan Bluni",
   "b": "Ruth Suguna",
   "team": "Pickle House",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 2,
   "avgExpected": 2.2,
   "aId": "0a1213eb-97d7-475b-a8d3-bc1828c31027",
   "bId": "b54eb3c6-a8b7-4a05-9f14-83d697a50dcc"
  },
  {
   "a": "Marypat Lelinski",
   "b": "Wendy Lockhart",
   "team": "Pickleball Kingdom Hamilton",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.1,
   "avgActual": -2.7,
   "avgExpected": -2.5,
   "aId": "2e3f6b02-9848-4a08-90af-b49006f9848b",
   "bId": "c1a41fde-592a-4aef-8e7c-f8407d4da043"
  },
  {
   "a": "Denise Rempson",
   "b": "Virna Schuck",
   "team": "Open Play",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -0.1,
   "avgActual": 4.7,
   "avgExpected": 4.9,
   "aId": "2e13698d-f902-43c1-b5b1-226d40d7af3d",
   "bId": "39d80b41-0804-4cc7-b92f-b225849bb720"
  },
  {
   "a": "Antoinette Mccormick",
   "b": "Maureen Bruno",
   "team": "PKLD",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 2.3,
   "avgExpected": 2.5,
   "aId": "71a2741e-56bc-4b1f-ad9a-13ce0a7ca9b8",
   "bId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7"
  },
  {
   "a": "Sophie O’Driscoll",
   "b": "Ricki Cohen",
   "team": "Players Courtyard",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": -0.1,
   "avgActual": 5.5,
   "avgExpected": 5.6,
   "aId": "40f98b81-c10a-4e0b-9154-3a8ffa3d784c",
   "bId": "a9094665-d5af-440c-b9b1-05403739512c"
  },
  {
   "a": "Mary Hain",
   "b": "Adrienne Keenan",
   "team": "Forward",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 2.3,
   "avgExpected": 2.7,
   "aId": "eda84f5e-5e1e-4e49-b754-eacf36917f94",
   "bId": "fd98430d-66ed-4706-9740-569c723ace62"
  },
  {
   "a": "Liz Matamis",
   "b": "Paola Montes",
   "team": "Picklr Exton",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.2,
   "avgActual": 1.3,
   "avgExpected": 1.9,
   "aId": "f2d407b6-1d81-4c3c-b0b0-aad872303dff",
   "bId": "fc1b507b-87c6-471b-8fd6-0ddc798d522c"
  },
  {
   "a": "Linda Shor",
   "b": "Catherine Kyriakatos",
   "team": "Game On New Jersey",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.2,
   "avgActual": -3.7,
   "avgExpected": -3.2,
   "aId": "5b445d5f-dbe9-46bc-9a81-86dc9bba6b6b",
   "bId": "ab3273fd-c64b-4276-b58c-fc8da8e10793"
  },
  {
   "a": "Denise Rempson",
   "b": "Rachel Baluyot",
   "team": "Open Play",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.3,
   "avgActual": 1.8,
   "avgExpected": 2.3,
   "aId": "2e13698d-f902-43c1-b5b1-226d40d7af3d",
   "bId": "5e265a90-558b-4564-acd8-f358bab162a9"
  },
  {
   "a": "Kristen Hunt",
   "b": "Jennalee Fede",
   "team": "Dill Dinkers Newport",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.4,
   "avgActual": -2.7,
   "avgExpected": -1.7,
   "aId": "1d0fc420-2ba0-4f9a-bc73-c2c69a9da131",
   "bId": "d043b0ad-d33b-4f58-b605-709246b23c11"
  },
  {
   "a": "Lynn Snyder",
   "b": "Lee Ann Grimmer",
   "team": "Picklr Exton",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.4,
   "avgActual": -2,
   "avgExpected": -1.1,
   "aId": "1973cf93-7507-478a-b457-4fa7ec0951af",
   "bId": "2e21c36f-b03b-4fe1-9f71-3121e467adee"
  },
  {
   "a": "Wendy Sklarin",
   "b": "Linda Shor",
   "team": "Game On New Jersey",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.4,
   "avgActual": -4.7,
   "avgExpected": -4,
   "aId": "157f0a60-9a62-493d-a55c-1973f81415fc",
   "bId": "5b445d5f-dbe9-46bc-9a81-86dc9bba6b6b"
  },
  {
   "a": "Anabel Mesa",
   "b": "Ruth Suguna",
   "team": "Pickle House",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.4,
   "avgActual": 3.3,
   "avgExpected": 4.1,
   "aId": "4013952e-b72e-4647-a22c-8ce9cf862a9a",
   "bId": "b54eb3c6-a8b7-4a05-9f14-83d697a50dcc"
  },
  {
   "a": "Danica Bramschreiber",
   "b": "Rachel Baluyot",
   "team": "Open Play",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.4,
   "avgActual": 0,
   "avgExpected": 1,
   "aId": "362cbda8-a78b-43bb-b653-1daef081ce2f",
   "bId": "5e265a90-558b-4564-acd8-f358bab162a9"
  },
  {
   "a": "Olga Turova",
   "b": "Antoinette Mccormick",
   "team": "PKLD",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.5,
   "avgActual": -0.3,
   "avgExpected": 0.8,
   "aId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f",
   "bId": "71a2741e-56bc-4b1f-ad9a-13ce0a7ca9b8"
  },
  {
   "a": "Kaitlynne Simmons",
   "b": "Jennalee Fede",
   "team": "Dill Dinkers Newport",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.6,
   "avgActual": -3.2,
   "avgExpected": -2,
   "aId": "cbbc87db-5b52-4694-b0fc-af6efea56221",
   "bId": "d043b0ad-d33b-4f58-b605-709246b23c11"
  },
  {
   "a": "Anabel Mesa",
   "b": "Katie O'Mara",
   "team": "Pickle House",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.6,
   "avgActual": -2,
   "avgExpected": -0.7,
   "aId": "4013952e-b72e-4647-a22c-8ce9cf862a9a",
   "bId": "99913860-615f-4516-8868-f83a2c029221"
  },
  {
   "a": "Shruti Sharma",
   "b": "Jade Chin",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -3.3,
   "avgExpected": -1.6,
   "aId": "32250f8d-4e03-4bd5-8930-9b81f7e1f029",
   "bId": "4fcda82e-e24a-45d7-9784-c230d47a113b"
  },
  {
   "a": "Debra Murphy",
   "b": "Catherine Kyriakatos",
   "team": "Game On New Jersey",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.7,
   "avgActual": -5,
   "avgExpected": -3.7,
   "aId": "60bf896d-43ed-4c6c-a51b-522930b86f53",
   "bId": "ab3273fd-c64b-4276-b58c-fc8da8e10793"
  },
  {
   "a": "Kristin Duva",
   "b": "Debi Mcdonald",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -0.8,
   "avgActual": 2,
   "avgExpected": 4,
   "aId": "33bedbfd-6715-4614-8662-650a8bc4c678",
   "bId": "9d83f1a4-547c-43e9-85b3-cb5fa8391bff"
  },
  {
   "a": "Leila Zsebenyi",
   "b": "Christine Algozo",
   "team": "Open Play",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.9,
   "avgActual": -0.7,
   "avgExpected": 1.3,
   "aId": "0a136cf6-2a64-4d8a-8acc-6d0890d72c42",
   "bId": "67afa47c-0543-4eb0-a949-fd28b870d20c"
  },
  {
   "a": "Marwa Albana",
   "b": "Nicole Melchionna",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.3,
   "avgActual": -7.3,
   "avgExpected": -4.3,
   "aId": "24fe35ca-e4b7-4d05-aa5b-05de44955115",
   "bId": "cce11776-3ad2-4727-8b1d-7e848a1343de"
  },
  {
   "a": "Anne Buckley",
   "b": "Reema Mulchandani",
   "team": "Pickleball Palace",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.3,
   "avgActual": -1.3,
   "avgExpected": 1.7,
   "aId": "07881006-c083-4729-8424-410aeee08940",
   "bId": "2fc0943a-563f-4920-b0b3-e5952994ae87"
  },
  {
   "a": "Maggie Wang",
   "b": "Lily Hahn",
   "team": "Pickleball Palace",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -3,
   "avgExpected": -0.3,
   "aId": "0c1f375a-1567-4b92-8fb2-907a22d8e2ee",
   "bId": "25f3341a-bb15-4f08-b0d5-11b8d78c8833"
  },
  {
   "a": "Wendy Lockhart",
   "b": "Luz Bonner",
   "team": "Pickleball Kingdom Hamilton",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.5,
   "avgActual": -5.3,
   "avgExpected": -1.9,
   "aId": "c1a41fde-592a-4aef-8e7c-f8407d4da043",
   "bId": "ef6c941f-29da-4723-95a8-63a508079685"
  },
  {
   "a": "Shelley Matthys",
   "b": "Natalia Maciejewicz",
   "team": "Pickle House",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1.7,
   "avgActual": -2.7,
   "avgExpected": 0.6,
   "aId": "368e1b23-b666-493d-a355-c3424c95b0b2",
   "bId": "ffd29340-40ba-4a85-a922-f93075d9b0df"
  },
  {
   "a": "Barbara Novak",
   "b": "Angela Bartelt",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.7,
   "avgActual": -9,
   "avgExpected": -5,
   "aId": "1278d6fb-bc43-424f-8f89-3f1f79560cb7",
   "bId": "42277c06-ba82-4f93-927a-9fd6f17a5ddc"
  },
  {
   "a": "Eden Paredes",
   "b": "Nicole Walsh",
   "team": "Picklr Exton",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -3.5,
   "avgActual": -9,
   "avgExpected": -0.8,
   "aId": "6feb852e-6d64-42d2-8135-3c625b7a0af3",
   "bId": "cddedc67-59d1-4349-889e-6dd5f468e4ed"
  }
 ],
 "matches": [
  {
   "result": "home",
   "week": 1,
   "home": "Picklr Exton",
   "away": "Dill Dinkers Newport",
   "time": "2026-12-13T12:00:00",
   "complete": true,
   "homePoints": 636,
   "awayPoints": 550,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Liz Matamis",
      "Heather Pascale"
     ],
     "a": [
      "Kristen Hunt",
      "Jamie Maucher"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Mary Grace Quitoriano",
      "Lee Ann Grimmer"
     ],
     "a": [
      "Nancy Culley",
      "Eulett Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Eden Paredes",
      "Nicole Walsh"
     ],
     "a": [
      "Enid Lum",
      "Candice Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Paola Montes",
      "Erin Walsh"
     ],
     "a": [
      "Tiffany Weinert",
      "Kris Miller"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Eden Paredes",
      "Nicole Walsh"
     ],
     "a": [
      "Nancy Culley",
      "Sandy Duarte"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Liz Matamis",
      "Paola Montes"
     ],
     "a": [
      "Emily Simpson",
      "Kris Miller"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Lee Ann Grimmer",
      "Heather Pascale"
     ],
     "a": [
      "Enid Lum",
      "Eulett Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Mary Grace Quitoriano",
      "Lynn Snyder"
     ],
     "a": [
      "Kaitlynne Simmons",
      "Jennalee Fede"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Mary Grace Quitoriano",
      "Nicole Walsh"
     ],
     "a": [
      "Kristen Hunt",
      "Jamie Maucher"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Jane Pascua",
      "Liz Matamis"
     ],
     "a": [
      "Emily Simpson",
      "Candice Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Lee Ann Grimmer",
      "Erin Walsh"
     ],
     "a": [
      "Enid Lum",
      "Jennalee Fede"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Lynn Snyder",
      "Heather Pascale"
     ],
     "a": [
      "Kris Miller",
      "Sandy Duarte"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Liz Matamis",
      "Erin Walsh"
     ],
     "a": [
      "Kristen Hunt",
      "Jennalee Fede"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Jane Pascua",
      "Eden Paredes"
     ],
     "a": [
      "Nancy Culley",
      "Eulett Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Mary Grace Quitoriano",
      "Paola Montes"
     ],
     "a": [
      "Emily Simpson",
      "Jamie Maucher"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lee Ann Grimmer",
      "Heather Pascale"
     ],
     "a": [
      "Kaitlynne Simmons",
      "Candice Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jane Pascua",
      "Eden Paredes"
     ],
     "a": [
      "Kristen Hunt",
      "Eulett Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Liz Matamis",
      "Nicole Walsh"
     ],
     "a": [
      "Nancy Culley",
      "Candice Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Lee Ann Grimmer",
      "Lynn Snyder"
     ],
     "a": [
      "Enid Lum",
      "Sandy Duarte"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Paola Montes",
      "Heather Pascale"
     ],
     "a": [
      "Kaitlynne Simmons",
      "Kris Miller"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Paola Montes",
      "Lee Ann Grimmer"
     ],
     "a": [
      "Nancy Culley",
      "Jamie Maucher"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Jane Pascua",
      "Mary Grace Quitoriano"
     ],
     "a": [
      "Eulett Pryce",
      "Emily Simpson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Eden Paredes",
      "Erin Walsh"
     ],
     "a": [
      "Enid Lum",
      "Kris Miller"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Liz Matamis",
      "Lynn Snyder"
     ],
     "a": [
      "Kaitlynne Simmons",
      "Jennalee Fede"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Mary Grace Quitoriano",
      "Heather Pascale"
     ],
     "a": [
      "Kristen Hunt",
      "Candice Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Jane Pascua",
      "Paola Montes"
     ],
     "a": [
      "Emily Simpson",
      "Jamie Maucher"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lee Ann Grimmer",
      "Lynn Snyder"
     ],
     "a": [
      "Enid Lum",
      "Jennalee Fede"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Nicole Walsh",
      "Erin Walsh"
     ],
     "a": [
      "Kris Miller",
      "Sandy Duarte"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Jane Pascua",
      "Liz Matamis"
     ],
     "a": [
      "Emily Simpson",
      "Nancy Culley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Mary Grace Quitoriano",
      "Eden Paredes"
     ],
     "a": [
      "Kristen Hunt",
      "Eulett Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Erin Walsh",
      "Lynn Snyder"
     ],
     "a": [
      "Jamie Maucher",
      "Sandy Duarte"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Paola Montes",
      "Nicole Walsh"
     ],
     "a": [
      "Candice Pryce",
      "Kaitlynne Simmons"
     ]
    }
   ],
   "subs": [
    "Heather Pascale"
   ]
  },
  {
   "result": "home",
   "week": 1,
   "home": "Flemington",
   "away": "LBF Pickleball",
   "time": "2026-12-13T12:00:00",
   "complete": true,
   "homePoints": 608,
   "awayPoints": 569,
   "homeGW": 19,
   "awayGW": 13,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Manuela Caiati",
      "Marianne Rosato"
     ],
     "a": [
      "Yanwen Yin",
      "Lily Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Christine Levesque",
      "Katty Taylor"
     ],
     "a": [
      "Cathy Shein",
      "Gina Maroney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Sharon Oddy",
      "Mariola Biekisz"
     ],
     "a": [
      "Lynette Pil",
      "Dawn Willemsen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Diane Bracco",
      "Joanne Strutzel"
     ],
     "a": [
      "Lili Pan",
      "Kanmo Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Madelynn Clifford",
      "Grace Brennan"
     ],
     "a": [
      "Donna Greenwood",
      "Dawn Willemsen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Beth Urbanski",
      "Mariola Biekisz"
     ],
     "a": [
      "Yanwen Yin",
      "Kanmo Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Suzanne Bauer",
      "Joanne Strutzel"
     ],
     "a": [
      "Lynette Pil",
      "Cathy Shein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Sharon Oddy",
      "Diane Bracco"
     ],
     "a": [
      "Lily Chen",
      "Lili Pan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Marianne Rosato",
      "Katty Taylor"
     ],
     "a": [
      "Dawn Willemsen",
      "Kanmo Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Grace Brennan",
      "Diane Bracco"
     ],
     "a": [
      "Lili Pan",
      "Yanwen Yin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Mariola Biekisz",
      "Christine Levesque"
     ],
     "a": [
      "Lily Chen",
      "Gina Maroney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Manuela Caiati",
      "Beth Urbanski"
     ],
     "a": [
      "Donna Greenwood",
      "Cathy Shein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Sharon Oddy",
      "Grace Brennan"
     ],
     "a": [
      "Lili Pan",
      "Donna Greenwood"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Manuela Caiati",
      "Diane Bracco"
     ],
     "a": [
      "Lily Chen",
      "Dawn Willemsen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Suzanne Bauer",
      "Mariola Biekisz"
     ],
     "a": [
      "Lynette Pil",
      "Yanwen Yin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Katty Taylor",
      "Madelynn Clifford"
     ],
     "a": [
      "Gina Maroney",
      "Kanmo Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Grace Brennan",
      "Marianne Rosato"
     ],
     "a": [
      "Donna Greenwood",
      "Gina Maroney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Beth Urbanski",
      "Madelynn Clifford"
     ],
     "a": [
      "Lynette Pil",
      "Yanwen Yin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Christine Levesque",
      "Sharon Oddy"
     ],
     "a": [
      "Lili Pan",
      "Kanmo Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Joanne Strutzel",
      "Katty Taylor"
     ],
     "a": [
      "Cathy Shein",
      "Dawn Willemsen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Suzanne Bauer",
      "Marianne Rosato"
     ],
     "a": [
      "Lili Pan",
      "Yanwen Yin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Mariola Biekisz",
      "Manuela Caiati"
     ],
     "a": [
      "Lynette Pil",
      "Donna Greenwood"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Grace Brennan",
      "Joanne Strutzel"
     ],
     "a": [
      "Lily Chen",
      "Dawn Willemsen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Beth Urbanski",
      "Christine Levesque"
     ],
     "a": [
      "Gina Maroney",
      "Cathy Shein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Madelynn Clifford",
      "Marianne Rosato"
     ],
     "a": [
      "Lynette Pil",
      "Cathy Shein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Mariola Biekisz",
      "Joanne Strutzel"
     ],
     "a": [
      "Lily Chen",
      "Gina Maroney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Katty Taylor",
      "Suzanne Bauer"
     ],
     "a": [
      "Kanmo Wang",
      "Dawn Willemsen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Manuela Caiati",
      "Sharon Oddy"
     ],
     "a": [
      "Lili Pan",
      "Donna Greenwood"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Beth Urbanski",
      "Suzanne Bauer"
     ],
     "a": [
      "Lily Chen",
      "Lynette Pil"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sharon Oddy",
      "Madelynn Clifford"
     ],
     "a": [
      "Gina Maroney",
      "Yanwen Yin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Christine Levesque",
      "Marianne Rosato"
     ],
     "a": [
      "Donna Greenwood",
      "Kanmo Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Mariola Biekisz",
      "Grace Brennan"
     ],
     "a": [
      "Cathy Shein",
      "Dawn Willemsen"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 1,
   "home": "Jersey Pickleball Club",
   "away": "One Love",
   "time": "2026-12-13T12:00:00",
   "complete": true,
   "homePoints": 388,
   "awayPoints": 662,
   "homeGW": 3,
   "awayGW": 29,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Sadia Sheikh",
      "Nausheen Ansari"
     ],
     "a": [
      "Tracy Kaban",
      "Lindsay Mcnally"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Lisa Procaccio",
      "Chantya Roberson"
     ],
     "a": [
      "Gina Russo",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Nicole Melchionna",
      "Jade Chin"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Katy Taylor"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Shruti Sharma",
      "Neelima Prasad"
     ],
     "a": [
      "Suhail Lavecchia",
      "Kali Lerner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Shruti Sharma",
      "Chantya Roberson"
     ],
     "a": [
      "Tracy Kaban",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Jade Chin",
      "Nausheen Ansari"
     ],
     "a": [
      "Katy Taylor",
      "Megan Benson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Marwa Albana",
      "Janet Bodner"
     ],
     "a": [
      "Jaerene Medeiros",
      "Gina Russo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Nicole Melchionna",
      "Lisa Procaccio"
     ],
     "a": [
      "Taylor Leuck",
      "Kali Lerner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Marwa Albana",
      "Nicole Melchionna"
     ],
     "a": [
      "Tracy Kaban",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Janet Bodner",
      "Sadia Sheikh"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Suhail Lavecchia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Neelima Prasad",
      "Nausheen Ansari"
     ],
     "a": [
      "Jaerene Medeiros",
      "Kali Lerner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jade Chin",
      "Shruti Sharma"
     ],
     "a": [
      "Katy Taylor",
      "Gina Russo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Shruti Sharma",
      "Lisa Procaccio"
     ],
     "a": [
      "Tracy Kaban",
      "Suhail Lavecchia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Neelima Prasad",
      "Janet Bodner"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Megan Benson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Jade Chin",
      "Nicole Melchionna"
     ],
     "a": [
      "Jaerene Medeiros",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Chantya Roberson",
      "Sadia Sheikh"
     ],
     "a": [
      "Katy Taylor",
      "Kali Lerner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Shruti Sharma",
      "Marwa Albana"
     ],
     "a": [
      "Tracy Kaban",
      "Gina Russo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Nausheen Ansari",
      "Sadia Sheikh"
     ],
     "a": [
      "Lindsay Mcnally",
      "Megan Benson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Nicole Melchionna",
      "Chantya Roberson"
     ],
     "a": [
      "Jaerene Medeiros",
      "Katy Taylor"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Neelima Prasad",
      "Lisa Procaccio"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Chantya Roberson",
      "Nausheen Ansari"
     ],
     "a": [
      "Tracy Kaban",
      "Jaerene Medeiros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Janet Bodner",
      "Jade Chin"
     ],
     "a": [
      "Megan Benson",
      "Kali Lerner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Marwa Albana",
      "Nicole Melchionna"
     ],
     "a": [
      "Lindsay Mcnally",
      "Gina Russo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Neelima Prasad",
      "Lisa Procaccio"
     ],
     "a": [
      "Suhail Lavecchia",
      "Katy Taylor"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Janet Bodner",
      "Sadia Sheikh"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Gina Russo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Chantya Roberson",
      "Lisa Procaccio"
     ],
     "a": [
      "Megan Benson",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Jade Chin",
      "Marwa Albana"
     ],
     "a": [
      "Jaerene Medeiros",
      "Suhail Lavecchia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Shruti Sharma",
      "Neelima Prasad"
     ],
     "a": [
      "Lindsay Mcnally",
      "Kali Lerner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Chantya Roberson",
      "Marwa Albana"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Kali Lerner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Nausheen Ansari",
      "Nicole Melchionna"
     ],
     "a": [
      "Katy Taylor",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jade Chin",
      "Janet Bodner"
     ],
     "a": [
      "Jaerene Medeiros",
      "Lindsay Mcnally"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Shruti Sharma",
      "Sadia Sheikh"
     ],
     "a": [
      "Megan Benson",
      "Suhail Lavecchia"
     ]
    }
   ],
   "subs": [
    "Neelima Prasad",
    "Lindsay Mcnally"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Game On New Jersey",
   "away": "Pickleball Kingdom Watchung",
   "time": "2026-12-13T12:30:00",
   "complete": true,
   "homePoints": 542,
   "awayPoints": 597,
   "homeGW": 14,
   "awayGW": 18,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jessica Kopec",
      "Thao Tran"
     ],
     "a": [
      "Katherine Alcebar",
      "Nina Cavalcanti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Claudine Ciullo",
      "Jennifer Applebee"
     ],
     "a": [
      "Hoa Le",
      "Kat Ramas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jessica Weinberg",
      "Wendy Sklarin"
     ],
     "a": [
      "Yan Guo",
      "Preeti Lobo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Catherine Kyriakatos",
      "Linda Shor"
     ],
     "a": [
      "Michelle Cobos",
      "Kathi Savage"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Linda Shor",
      "Wendy Sklarin"
     ],
     "a": [
      "Nina Cavalcanti",
      "Hoa Le"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Catherine Kyriakatos",
      "Debra Murphy"
     ],
     "a": [
      "Michelle Cobos",
      "Marita Dow"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jessica Kopec",
      "Thao Tran"
     ],
     "a": [
      "Katherine Alcebar",
      "Preeti Lobo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ann Clancy",
      "Danielle Pell"
     ],
     "a": [
      "Lucia Liberal",
      "Yan Guo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Thao Tran",
      "Jennifer Applebee"
     ],
     "a": [
      "Christine Remler",
      "Nina Cavalcanti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Danielle Pell",
      "Jessica Weinberg"
     ],
     "a": [
      "Kathi Savage",
      "Izabel Illipronti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Claudine Ciullo",
      "Debra Murphy"
     ],
     "a": [
      "Hoa Le",
      "Michelle Cobos"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Catherine Kyriakatos",
      "Wendy Sklarin"
     ],
     "a": [
      "Kat Ramas",
      "Katherine Alcebar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Danielle Pell",
      "Jessica Weinberg"
     ],
     "a": [
      "Michelle Cobos",
      "Nina Cavalcanti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Catherine Kyriakatos",
      "Linda Shor"
     ],
     "a": [
      "Izabel Illipronti",
      "Preeti Lobo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Ann Clancy",
      "Debra Murphy"
     ],
     "a": [
      "Kat Ramas",
      "Marita Dow"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jessica Kopec",
      "Claudine Ciullo"
     ],
     "a": [
      "Christine Remler",
      "Yan Guo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ann Clancy",
      "Thao Tran"
     ],
     "a": [
      "Preeti Lobo",
      "Christine Remler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jessica Weinberg",
      "Wendy Sklarin"
     ],
     "a": [
      "Marita Dow",
      "Izabel Illipronti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Claudine Ciullo",
      "Jennifer Applebee"
     ],
     "a": [
      "Katherine Alcebar",
      "Kathi Savage"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Danielle Pell",
      "Linda Shor"
     ],
     "a": [
      "Michelle Cobos",
      "Lucia Liberal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Ann Clancy",
      "Catherine Kyriakatos"
     ],
     "a": [
      "Nina Cavalcanti",
      "Izabel Illipronti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Linda Shor",
      "Wendy Sklarin"
     ],
     "a": [
      "Lucia Liberal",
      "Preeti Lobo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jessica Kopec",
      "Jennifer Applebee"
     ],
     "a": [
      "Yan Guo",
      "Kat Ramas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Claudine Ciullo",
      "Debra Murphy"
     ],
     "a": [
      "Marita Dow",
      "Hoa Le"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Danielle Pell",
      "Wendy Sklarin"
     ],
     "a": [
      "Hoa Le",
      "Lucia Liberal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jennifer Applebee",
      "Jessica Kopec"
     ],
     "a": [
      "Katherine Alcebar",
      "Yan Guo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Catherine Kyriakatos",
      "Debra Murphy"
     ],
     "a": [
      "Christine Remler",
      "Kat Ramas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Thao Tran",
      "Jessica Weinberg"
     ],
     "a": [
      "Kathi Savage",
      "Izabel Illipronti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Ann Clancy",
      "Debra Murphy"
     ],
     "a": [
      "Katherine Alcebar",
      "Nina Cavalcanti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Danielle Pell",
      "Linda Shor"
     ],
     "a": [
      "Kat Ramas",
      "Hoa Le"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jennifer Applebee",
      "Thao Tran"
     ],
     "a": [
      "Preeti Lobo",
      "Yan Guo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jessica Kopec",
      "Jessica Weinberg"
     ],
     "a": [
      "Kathi Savage",
      "Michelle Cobos"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 1,
   "home": "Pickle House",
   "away": "Pickleball Kingdom Hamilton",
   "time": "2026-12-13T13:00:00",
   "complete": true,
   "homePoints": 619,
   "awayPoints": 546,
   "homeGW": 19,
   "awayGW": 13,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Susan Bluni",
      "Ruth Suguna"
     ],
     "a": [
      "Yayuan Lien",
      "Mary Foster"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Brianna Zenna",
      "Shelley Matthys"
     ],
     "a": [
      "Luz Bonner",
      "Catherine Stover"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Natalia Maciejewicz",
      "Lori Napierkowski"
     ],
     "a": [
      "Jennifer Taddeo",
      "Marypat Lelinski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Anabel Mesa",
      "Katie O'Mara"
     ],
     "a": [
      "Charmi Agrawal",
      "Wendy Lockhart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Susan Bluni",
      "Ruth Suguna"
     ],
     "a": [
      "Yayuan Lien",
      "Lisa Burgermeister"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Brianna Zenna",
      "Shelley Matthys"
     ],
     "a": [
      "Mary Foster",
      "Charmi Agrawal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Natalia Maciejewicz",
      "Lori Napierkowski"
     ],
     "a": [
      "Luz Bonner",
      "Wendy Lockhart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Anabel Mesa",
      "Katie O'Mara"
     ],
     "a": [
      "Jennifer Taddeo",
      "Catherine Stover"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ruth Suguna",
      "Brianna Zenna"
     ],
     "a": [
      "Yayuan Lien",
      "Jennifer Taddeo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Natalia Maciejewicz",
      "Shelley Matthys"
     ],
     "a": [
      "Mary Foster",
      "Catherine Stover"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Susan Bluni",
      "Anabel Mesa"
     ],
     "a": [
      "Lisa Burgermeister",
      "Luz Bonner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Katie O'Mara",
      "Lori Napierkowski"
     ],
     "a": [
      "Marypat Lelinski",
      "Charmi Agrawal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ruth Suguna",
      "Brianna Zenna"
     ],
     "a": [
      "Yayuan Lien",
      "Lisa Burgermeister"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Natalia Maciejewicz",
      "Shelley Matthys"
     ],
     "a": [
      "Mary Foster",
      "Jennifer Taddeo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Susan Bluni",
      "Anabel Mesa"
     ],
     "a": [
      "Catherine Stover",
      "Charmi Agrawal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Katie O'Mara",
      "Lori Napierkowski"
     ],
     "a": [
      "Wendy Lockhart",
      "Marypat Lelinski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Brianna Zenna",
      "Susan Bluni"
     ],
     "a": [
      "Mary Foster",
      "Luz Bonner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Lori Napierkowski",
      "Shelley Matthys"
     ],
     "a": [
      "Yayuan Lien",
      "Catherine Stover"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Natalia Maciejewicz",
      "Katie O'Mara"
     ],
     "a": [
      "Jennifer Taddeo",
      "Wendy Lockhart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Anabel Mesa",
      "Ruth Suguna"
     ],
     "a": [
      "Lisa Burgermeister",
      "Marypat Lelinski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Brianna Zenna",
      "Susan Bluni"
     ],
     "a": [
      "Yayuan Lien",
      "Charmi Agrawal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Lori Napierkowski",
      "Shelley Matthys"
     ],
     "a": [
      "Mary Foster",
      "Wendy Lockhart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Natalia Maciejewicz",
      "Katie O'Mara"
     ],
     "a": [
      "Luz Bonner",
      "Catherine Stover"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Anabel Mesa",
      "Ruth Suguna"
     ],
     "a": [
      "Lisa Burgermeister",
      "Marypat Lelinski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Lori Napierkowski",
      "Brianna Zenna"
     ],
     "a": [
      "Mary Foster",
      "Charmi Agrawal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Susan Bluni",
      "Natalia Maciejewicz"
     ],
     "a": [
      "Yayuan Lien",
      "Luz Bonner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ruth Suguna",
      "Katie O'Mara"
     ],
     "a": [
      "Catherine Stover",
      "Wendy Lockhart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Anabel Mesa",
      "Shelley Matthys"
     ],
     "a": [
      "Jennifer Taddeo",
      "Lisa Burgermeister"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Lori Napierkowski",
      "Brianna Zenna"
     ],
     "a": [
      "Yayuan Lien",
      "Mary Foster"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Susan Bluni",
      "Natalia Maciejewicz"
     ],
     "a": [
      "Luz Bonner",
      "Charmi Agrawal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ruth Suguna",
      "Katie O'Mara"
     ],
     "a": [
      "Jennifer Taddeo",
      "Wendy Lockhart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Anabel Mesa",
      "Shelley Matthys"
     ],
     "a": [
      "Catherine Stover",
      "Marypat Lelinski"
     ]
    }
   ],
   "subs": [
    "Anabel Mesa",
    "Brianna Zenna"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Open Play",
   "time": "2026-12-13T13:00:00",
   "complete": true,
   "homePoints": 518,
   "awayPoints": 660,
   "homeGW": 7,
   "awayGW": 25,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Barbara Mccarron"
     ],
     "a": [
      "Virna Schuck",
      "Olga Khalev"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sultane Cosaj",
      "Suki Wong"
     ],
     "a": [
      "Rachel Baluyot",
      "Denise Rempson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jenny Lin",
      "Jenn Zhang"
     ],
     "a": [
      "Emiliya Mizrahi",
      "Danica Bramschreiber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Laura Peng",
      "Sherry Tomaino"
     ],
     "a": [
      "Leila Zsebenyi",
      "Christine Algozo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sultane Cosaj",
      "Nikki Nigro"
     ],
     "a": [
      "Denise Rempson",
      "Virna Schuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Barbara Mccarron",
      "Suki Wong"
     ],
     "a": [
      "Danica Bramschreiber",
      "Christine Algozo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jenny Lin",
      "Laura Peng"
     ],
     "a": [
      "Olga Khalev",
      "Katie Li"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sherry Tomaino",
      "Jenn Zhang"
     ],
     "a": [
      "Charishma Serrano",
      "Leila Zsebenyi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Sherry Tomaino",
      "Suki Wong"
     ],
     "a": [
      "Olga Khalev",
      "Emiliya Mizrahi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Barbara Mccarron",
      "Jenny Lin"
     ],
     "a": [
      "Rachel Baluyot",
      "Virna Schuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sultane Cosaj",
      "Nikki Nigro"
     ],
     "a": [
      "Denise Rempson",
      "Charishma Serrano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Laura Peng",
      "Jenn Zhang"
     ],
     "a": [
      "Katie Li",
      "Christine Algozo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Nikki Nigro",
      "Suki Wong"
     ],
     "a": [
      "Leila Zsebenyi",
      "Denise Rempson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Barbara Mccarron",
      "Jenn Zhang"
     ],
     "a": [
      "Virna Schuck",
      "Christine Algozo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sultane Cosaj",
      "Laura Peng"
     ],
     "a": [
      "Rachel Baluyot",
      "Danica Bramschreiber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Jenny Lin",
      "Sherry Tomaino"
     ],
     "a": [
      "Emiliya Mizrahi",
      "Katie Li"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sultane Cosaj",
      "Jenny Lin"
     ],
     "a": [
      "Rachel Baluyot",
      "Olga Khalev"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Sherry Tomaino"
     ],
     "a": [
      "Emiliya Mizrahi",
      "Christine Algozo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Barbara Mccarron",
      "Laura Peng"
     ],
     "a": [
      "Danica Bramschreiber",
      "Charishma Serrano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Suki Wong",
      "Jenn Zhang"
     ],
     "a": [
      "Katie Li",
      "Leila Zsebenyi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Suki Wong",
      "Jenny Lin"
     ],
     "a": [
      "Emiliya Mizrahi",
      "Danica Bramschreiber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Barbara Mccarron",
      "Sultane Cosaj"
     ],
     "a": [
      "Virna Schuck",
      "Denise Rempson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sherry Tomaino",
      "Jenn Zhang"
     ],
     "a": [
      "Charishma Serrano",
      "Leila Zsebenyi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Laura Peng"
     ],
     "a": [
      "Katie Li",
      "Olga Khalev"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Suki Wong",
      "Laura Peng"
     ],
     "a": [
      "Rachel Baluyot",
      "Danica Bramschreiber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Barbara Mccarron",
      "Sultane Cosaj"
     ],
     "a": [
      "Christine Algozo",
      "Denise Rempson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Jenn Zhang"
     ],
     "a": [
      "Emiliya Mizrahi",
      "Virna Schuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jenny Lin",
      "Sherry Tomaino"
     ],
     "a": [
      "Charishma Serrano",
      "Olga Khalev"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Jenn Zhang"
     ],
     "a": [
      "Virna Schuck",
      "Olga Khalev"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sultane Cosaj",
      "Suki Wong"
     ],
     "a": [
      "Rachel Baluyot",
      "Denise Rempson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Barbara Mccarron",
      "Jenny Lin"
     ],
     "a": [
      "Christine Algozo",
      "Danica Bramschreiber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Laura Peng",
      "Sherry Tomaino"
     ],
     "a": [
      "Emiliya Mizrahi",
      "Leila Zsebenyi"
     ]
    }
   ],
   "subs": [
    "Jenny Lin"
   ]
  },
  {
   "result": "home",
   "week": 1,
   "home": "PKLD",
   "away": "Dill Dinkers Hatboro",
   "time": "2026-12-13T13:00:00",
   "complete": true,
   "homePoints": 655,
   "awayPoints": 542,
   "homeGW": 27,
   "awayGW": 5,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Maureen Bruno",
      "Linda Johns"
     ],
     "a": [
      "Laura Clarke",
      "Bonny Mayerberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Olga Turova",
      "Cynthia Wojtkowski"
     ],
     "a": [
      "Adele Hackney",
      "Katie Lyons"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kayla Gipson",
      "Kathy Hemphill"
     ],
     "a": [
      "Lauren Ricks",
      "Tami Derrick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Petra Jones",
      "Filomena Rega"
     ],
     "a": [
      "Carolyn King",
      "Sarah Tantum"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Filomena Rega",
      "Kayla Gipson"
     ],
     "a": [
      "Laura Clarke",
      "Katie Lyons"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Marina Volpe",
      "Kathy Hemphill"
     ],
     "a": [
      "Adele Hackney",
      "Lauren Ricks"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Cynthia Wojtkowski",
      "Linda Johns"
     ],
     "a": [
      "Bonny Mayerberg",
      "Sarah Tantum"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Maureen Bruno",
      "Antoinette Mccormick"
     ],
     "a": [
      "Mary Ann D’Angelo",
      "Carolyn King"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marina Volpe",
      "Filomena Rega"
     ],
     "a": [
      "Laura Clarke",
      "Lauren Ricks"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Antoinette Mccormick",
      "Petra Jones"
     ],
     "a": [
      "Adele Hackney",
      "Bonny Mayerberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Olga Turova",
      "Kathy Hemphill"
     ],
     "a": [
      "Katie Lyons",
      "Tami Derrick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Maureen Bruno",
      "Cynthia Wojtkowski"
     ],
     "a": [
      "Mary Ann D’Angelo",
      "Sarah Tantum"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Antoinette Mccormick",
      "Olga Turova"
     ],
     "a": [
      "Laura Clarke",
      "Adele Hackney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Maureen Bruno",
      "Linda Johns"
     ],
     "a": [
      "Katie Lyons",
      "Carolyn King"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Filomena Rega",
      "Kayla Gipson"
     ],
     "a": [
      "Bonny Mayerberg",
      "Lauren Ricks"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Petra Jones"
     ],
     "a": [
      "Mary Ann D’Angelo",
      "Tami Derrick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Marina Volpe",
      "Kathy Hemphill"
     ],
     "a": [
      "Laura Clarke",
      "Adele Hackney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Cynthia Wojtkowski",
      "Linda Johns"
     ],
     "a": [
      "Katie Lyons",
      "Lauren Ricks"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Antoinette Mccormick",
      "Olga Turova"
     ],
     "a": [
      "Carolyn King",
      "Tami Derrick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Petra Jones",
      "Filomena Rega"
     ],
     "a": [
      "Mary Ann D’Angelo",
      "Sarah Tantum"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Filomena Rega",
      "Linda Johns"
     ],
     "a": [
      "Laura Clarke",
      "Tami Derrick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kayla Gipson",
      "Kathy Hemphill"
     ],
     "a": [
      "Adele Hackney",
      "Mary Ann D’Angelo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Antoinette Mccormick"
     ],
     "a": [
      "Katie Lyons",
      "Sarah Tantum"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Marina Volpe",
      "Petra Jones"
     ],
     "a": [
      "Bonny Mayerberg",
      "Carolyn King"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Marina Volpe",
      "Kayla Gipson"
     ],
     "a": [
      "Laura Clarke",
      "Lauren Ricks"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Maureen Bruno",
      "Petra Jones"
     ],
     "a": [
      "Adele Hackney",
      "Bonny Mayerberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Olga Turova",
      "Kathy Hemphill"
     ],
     "a": [
      "Mary Ann D’Angelo",
      "Carolyn King"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Antoinette Mccormick",
      "Cynthia Wojtkowski"
     ],
     "a": [
      "Sarah Tantum",
      "Tami Derrick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Maureen Bruno",
      "Kayla Gipson"
     ],
     "a": [
      "Laura Clarke",
      "Katie Lyons"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Filomena Rega",
      "Linda Johns"
     ],
     "a": [
      "Tami Derrick",
      "Lauren Ricks"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Olga Turova",
      "Cynthia Wojtkowski"
     ],
     "a": [
      "Bonny Mayerberg",
      "Mary Ann D’Angelo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Antoinette Mccormick",
      "Petra Jones"
     ],
     "a": [
      "Carolyn King",
      "Sarah Tantum"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 1,
   "home": "ACE Moorestown",
   "away": "Players Courtyard",
   "time": "2026-12-13T14:00:00",
   "complete": true,
   "homePoints": 599,
   "awayPoints": 640,
   "homeGW": 11,
   "awayGW": 21,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Amy Neckes",
      "Lisa Pinder"
     ],
     "a": [
      "Ricki Cohen",
      "Sophie O’Driscoll"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ying Tang",
      "Joan Rudderow"
     ],
     "a": [
      "Rebecca Woofter",
      "Suzanne Garcia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Brittany Jacobs",
      "Soomee Snyder"
     ],
     "a": [
      "Mary Fair",
      "Deirdre Zohlman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Angela Bartelt",
      "Barbara Novak"
     ],
     "a": [
      "Melissa Mackey",
      "Xiaojun Yuan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ying Tang",
      "Illyce Katz"
     ],
     "a": [
      "Ricki Cohen",
      "Elisabeth Marshall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Lisa Pinder",
      "Tina Zhao"
     ],
     "a": [
      "Sophie O’Driscoll",
      "Xiaojun Yuan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 28,
     "as": 26,
     "h": [
      "Joan Rudderow",
      "Soomee Snyder"
     ],
     "a": [
      "Rebecca Woofter",
      "Jackie Bowes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Angela Bartelt",
      "Brittany Jacobs"
     ],
     "a": [
      "Suzanne Garcia",
      "Deirdre Zohlman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Soomee Snyder",
      "Tina Zhao"
     ],
     "a": [
      "Ricki Cohen",
      "Mary Fair"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ying Tang",
      "Joan Rudderow"
     ],
     "a": [
      "Rebecca Woofter",
      "Sophie O’Driscoll"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Amy Neckes",
      "Brittany Jacobs"
     ],
     "a": [
      "Jackie Bowes",
      "Melissa Mackey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Angela Bartelt",
      "Illyce Katz"
     ],
     "a": [
      "Suzanne Garcia",
      "Elisabeth Marshall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Joan Rudderow",
      "Tina Zhao"
     ],
     "a": [
      "Xiaojun Yuan",
      "Elisabeth Marshall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Ying Tang",
      "Illyce Katz"
     ],
     "a": [
      "Deirdre Zohlman",
      "Sophie O’Driscoll"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Angela Bartelt",
      "Lisa Pinder"
     ],
     "a": [
      "Jackie Bowes",
      "Mary Fair"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Amy Neckes",
      "Barbara Novak"
     ],
     "a": [
      "Melissa Mackey",
      "Ricki Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Amy Neckes",
      "Soomee Snyder"
     ],
     "a": [
      "Xiaojun Yuan",
      "Deirdre Zohlman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Angela Bartelt",
      "Lisa Pinder"
     ],
     "a": [
      "Jackie Bowes",
      "Elisabeth Marshall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Brittany Jacobs",
      "Joan Rudderow"
     ],
     "a": [
      "Melissa Mackey",
      "Rebecca Woofter"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Barbara Novak",
      "Tina Zhao"
     ],
     "a": [
      "Suzanne Garcia",
      "Mary Fair"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Joan Rudderow",
      "Lisa Pinder"
     ],
     "a": [
      "Xiaojun Yuan",
      "Suzanne Garcia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Tina Zhao",
      "Ying Tang"
     ],
     "a": [
      "Deirdre Zohlman",
      "Ricki Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 4,
     "as": 21,
     "h": [
      "Barbara Novak",
      "Angela Bartelt"
     ],
     "a": [
      "Sophie O’Driscoll",
      "Melissa Mackey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Brittany Jacobs",
      "Soomee Snyder"
     ],
     "a": [
      "Rebecca Woofter",
      "Mary Fair"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Angela Bartelt",
      "Ying Tang"
     ],
     "a": [
      "Xiaojun Yuan",
      "Ricki Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Lisa Pinder",
      "Brittany Jacobs"
     ],
     "a": [
      "Deirdre Zohlman",
      "Rebecca Woofter"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Amy Neckes",
      "Illyce Katz"
     ],
     "a": [
      "Elisabeth Marshall",
      "Sophie O’Driscoll"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Soomee Snyder",
      "Tina Zhao"
     ],
     "a": [
      "Suzanne Garcia",
      "Jackie Bowes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 28,
     "as": 30,
     "h": [
      "Illyce Katz",
      "Tina Zhao"
     ],
     "a": [
      "Rebecca Woofter",
      "Elisabeth Marshall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Joan Rudderow",
      "Soomee Snyder"
     ],
     "a": [
      "Ricki Cohen",
      "Sophie O’Driscoll"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Barbara Novak",
      "Ying Tang"
     ],
     "a": [
      "Mary Fair",
      "Suzanne Garcia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Amy Neckes",
      "Lisa Pinder"
     ],
     "a": [
      "Jackie Bowes",
      "Melissa Mackey"
     ]
    }
   ],
   "subs": [
    "Tina Zhao"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Forward",
   "away": "Ballers Philly",
   "time": "2026-12-13T14:00:00",
   "complete": true,
   "homePoints": 588,
   "awayPoints": 618,
   "homeGW": 13,
   "awayGW": 19,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Stephanie Mackler",
      "Susan Gersh"
     ],
     "a": [
      "Thuy Heng",
      "Alaina Ellis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Mary Hain",
      "Christina Samtmann"
     ],
     "a": [
      "Barbara Hand",
      "Clare Protheroe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Makayla Bucci",
      "Adrienne Keenan"
     ],
     "a": [
      "Joan Chernowski",
      "Elizabeth Krebs"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kathy Demola",
      "Regan Marscher"
     ],
     "a": [
      "Shumaila Ahmed",
      "Shweta Sethi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Mary Hain",
      "Makayla Bucci"
     ],
     "a": [
      "Shweta Sethi",
      "Thuy Heng"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Regan Marscher",
      "Christina Samtmann"
     ],
     "a": [
      "Barbara Hand",
      "Alaina Ellis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Stephanie Mackler",
      "Kathy Demola"
     ],
     "a": [
      "Elizabeth Krebs",
      "Poonyanuch Hicks"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Susan Gersh",
      "Adrienne Keenan"
     ],
     "a": [
      "Deborah Chapman",
      "Clare Protheroe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Bobbi-Jo Heckroth",
      "Adrienne Keenan"
     ],
     "a": [
      "Shumaila Ahmed",
      "Barbara Hand"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Makayla Bucci",
      "Stephanie Mackler"
     ],
     "a": [
      "Alaina Ellis",
      "Poonyanuch Hicks"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Susan Gersh",
      "Christina Samtmann"
     ],
     "a": [
      "Joan Chernowski",
      "Shweta Sethi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Mary Hain",
      "Regan Marscher"
     ],
     "a": [
      "Elizabeth Krebs",
      "Thuy Heng"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Kathy Demola",
      "Stephanie Mackler"
     ],
     "a": [
      "Elizabeth Krebs",
      "Deborah Chapman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ellen Rubiato",
      "Bobbi-Jo Heckroth"
     ],
     "a": [
      "Thuy Heng",
      "Clare Protheroe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Mary Hain",
      "Adrienne Keenan"
     ],
     "a": [
      "Shumaila Ahmed",
      "Barbara Hand"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Regan Marscher",
      "Christina Samtmann"
     ],
     "a": [
      "Alaina Ellis",
      "Joan Chernowski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Ellen Rubiato",
      "Mary Hain"
     ],
     "a": [
      "Thuy Heng",
      "Barbara Hand"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Adrienne Keenan",
      "Susan Gersh"
     ],
     "a": [
      "Alaina Ellis",
      "Elizabeth Krebs"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Bobbi-Jo Heckroth",
      "Stephanie Mackler"
     ],
     "a": [
      "Shweta Sethi",
      "Poonyanuch Hicks"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 30,
     "as": 32,
     "h": [
      "Kathy Demola",
      "Makayla Bucci"
     ],
     "a": [
      "Deborah Chapman",
      "Clare Protheroe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Christina Samtmann",
      "Kathy Demola"
     ],
     "a": [
      "Shumaila Ahmed",
      "Elizabeth Krebs"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Regan Marscher",
      "Bobbi-Jo Heckroth"
     ],
     "a": [
      "Barbara Hand",
      "Deborah Chapman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Adrienne Keenan",
      "Stephanie Mackler"
     ],
     "a": [
      "Joan Chernowski",
      "Clare Protheroe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ellen Rubiato",
      "Makayla Bucci"
     ],
     "a": [
      "Shweta Sethi",
      "Poonyanuch Hicks"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Susan Gersh",
      "Christina Samtmann"
     ],
     "a": [
      "Clare Protheroe",
      "Alaina Ellis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Bobbi-Jo Heckroth",
      "Ellen Rubiato"
     ],
     "a": [
      "Thuy Heng",
      "Poonyanuch Hicks"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Kathy Demola",
      "Makayla Bucci"
     ],
     "a": [
      "Elizabeth Krebs",
      "Barbara Hand"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Mary Hain",
      "Regan Marscher"
     ],
     "a": [
      "Joan Chernowski",
      "Shumaila Ahmed"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Regan Marscher",
      "Makayla Bucci"
     ],
     "a": [
      "Shweta Sethi",
      "Alaina Ellis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Susan Gersh",
      "Kathy Demola"
     ],
     "a": [
      "Thuy Heng",
      "Elizabeth Krebs"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Bobbi-Jo Heckroth",
      "Christina Samtmann"
     ],
     "a": [
      "Barbara Hand",
      "Clare Protheroe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Adrienne Keenan",
      "Ellen Rubiato"
     ],
     "a": [
      "Shumaila Ahmed",
      "Deborah Chapman"
     ]
    }
   ],
   "subs": [
    "Susan Gersh",
    "Thuy Heng",
    "Clare Protheroe"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Pickleball Palace",
   "away": "Montville",
   "time": "2026-12-13T14:00:00",
   "complete": true,
   "homePoints": 607,
   "awayPoints": 606,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Maggie Wang",
      "Megan Reilly"
     ],
     "a": [
      "Jordan Flavell-Boney",
      "Corie Stone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Frances Smith",
      "Lynn Quinn"
     ],
     "a": [
      "Lorraine Bugarin",
      "Debbie Spurr"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Anne Buckley",
      "Kendall Rodgers"
     ],
     "a": [
      "Maria Borges",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Lily Hahn",
      "Alexis Kerven"
     ],
     "a": [
      "Cheryl Brodsky",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Maggie Wang",
      "Lily Hahn"
     ],
     "a": [
      "Jordan Flavell-Boney",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Frances Smith",
      "Alexis Kerven"
     ],
     "a": [
      "Theresa Corderi",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Annica Jin-Hendel",
      "Reema Mulchandani"
     ],
     "a": [
      "Debi Mcdonald",
      "Kristin Duva"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Anne Buckley",
      "Megan Reilly"
     ],
     "a": [
      "Cheryl Brodsky",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Megan Reilly",
      "Alexis Kerven"
     ],
     "a": [
      "Jordan Flavell-Boney",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lynn Quinn",
      "Lily Hahn"
     ],
     "a": [
      "Theresa Corderi",
      "Lorraine Bugarin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Anne Buckley",
      "Reema Mulchandani"
     ],
     "a": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Annica Jin-Hendel",
      "Kendall Rodgers"
     ],
     "a": [
      "Carmen Ford",
      "Corie Stone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Maggie Wang",
      "Alexis Kerven"
     ],
     "a": [
      "Corie Stone",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Lynn Quinn",
      "Lily Hahn"
     ],
     "a": [
      "Debi Mcdonald",
      "Debbie Spurr"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Anne Buckley",
      "Megan Reilly"
     ],
     "a": [
      "Kristin Duva",
      "Carmen Ford"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Frances Smith",
      "Kendall Rodgers"
     ],
     "a": [
      "Maria Borges",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Frances Smith",
      "Alexis Kerven"
     ],
     "a": [
      "Jordan Flavell-Boney",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Maggie Wang",
      "Lily Hahn"
     ],
     "a": [
      "Theresa Corderi",
      "Debbie Spurr"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Megan Reilly",
      "Lynn Quinn"
     ],
     "a": [
      "Cheryl Brodsky",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Annica Jin-Hendel",
      "Reema Mulchandani"
     ],
     "a": [
      "Lorraine Bugarin",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Maggie Wang",
      "Alexis Kerven"
     ],
     "a": [
      "Jordan Flavell-Boney",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Kendall Rodgers",
      "Lynn Quinn"
     ],
     "a": [
      "Kristin Duva",
      "Debbie Spurr"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Frances Smith",
      "Lily Hahn"
     ],
     "a": [
      "Cheryl Brodsky",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Anne Buckley",
      "Reema Mulchandani"
     ],
     "a": [
      "Lorraine Bugarin",
      "Carmen Ford"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Anne Buckley",
      "Alexis Kerven"
     ],
     "a": [
      "Jordan Flavell-Boney",
      "Corie Stone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Maggie Wang",
      "Reema Mulchandani"
     ],
     "a": [
      "Theresa Corderi",
      "Kristin Duva"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Annica Jin-Hendel",
      "Kendall Rodgers"
     ],
     "a": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Megan Reilly",
      "Lily Hahn"
     ],
     "a": [
      "Lorraine Bugarin",
      "Carmen Ford"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Lily Hahn",
      "Alexis Kerven"
     ],
     "a": [
      "Theresa Corderi",
      "Jordan Flavell-Boney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Maggie Wang",
      "Megan Reilly"
     ],
     "a": [
      "Kristin Duva",
      "Carmen Ford"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Annica Jin-Hendel",
      "Frances Smith"
     ],
     "a": [
      "Ly Kim",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Anne Buckley",
      "Kendall Rodgers"
     ],
     "a": [
      "Debi Mcdonald",
      "Corie Stone"
     ]
    }
   ],
   "subs": [
    "Maria Borges",
    "Megan Reilly"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Flemington",
   "away": "Pickleball Palace",
   "time": "2026-12-20T12:00:00",
   "complete": true,
   "homePoints": 533,
   "awayPoints": 637,
   "homeGW": 11,
   "awayGW": 21,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Marianne Rosato",
      "Christine Levesque"
     ],
     "a": [
      "Lily Hahn",
      "Alexis Kerven"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Gail Hannagan",
      "Mariola Biekisz"
     ],
     "a": [
      "Emilie Chen",
      "Tracy Narag"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Diane Bracco",
      "Grace Brennan"
     ],
     "a": [
      "Julia Stirpe",
      "Maryellen Theel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sharon Oddy",
      "Manuela Caiati"
     ],
     "a": [
      "Reema Mulchandani",
      "Maggie Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gail Hannagan",
      "Grace Brennan"
     ],
     "a": [
      "Maggie Wang",
      "Lily Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Christine Levesque",
      "Diane Bracco"
     ],
     "a": [
      "Anne Buckley",
      "Alexis Kerven"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Manuela Caiati",
      "Joanne Strutzel"
     ],
     "a": [
      "Julia Stirpe",
      "Tracy Narag"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Katty Taylor",
      "Mariola Biekisz"
     ],
     "a": [
      "Annica Jin-Hendel",
      "Maryellen Theel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Mariola Biekisz",
      "Sharon Oddy"
     ],
     "a": [
      "Emilie Chen",
      "Alexis Kerven"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Gail Hannagan",
      "Diane Bracco"
     ],
     "a": [
      "Tracy Narag",
      "Lily Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Marianne Rosato",
      "Manuela Caiati"
     ],
     "a": [
      "Anne Buckley",
      "Maggie Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Christine Levesque",
      "Grace Brennan"
     ],
     "a": [
      "Annica Jin-Hendel",
      "Reema Mulchandani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Marianne Rosato",
      "Gail Hannagan"
     ],
     "a": [
      "Emilie Chen",
      "Lily Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Christine Levesque",
      "Joanne Strutzel"
     ],
     "a": [
      "Maggie Wang",
      "Alexis Kerven"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Mariola Biekisz",
      "Diane Bracco"
     ],
     "a": [
      "Tracy Narag",
      "Maryellen Theel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sharon Oddy",
      "Grace Brennan"
     ],
     "a": [
      "Anne Buckley",
      "Julia Stirpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Christine Levesque",
      "Katty Taylor"
     ],
     "a": [
      "Emilie Chen",
      "Alexis Kerven"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Manuela Caiati",
      "Diane Bracco"
     ],
     "a": [
      "Julia Stirpe",
      "Lily Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Joanne Strutzel",
      "Marianne Rosato"
     ],
     "a": [
      "Annica Jin-Hendel",
      "Maryellen Theel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sharon Oddy",
      "Gail Hannagan"
     ],
     "a": [
      "Tracy Narag",
      "Reema Mulchandani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Mariola Biekisz",
      "Grace Brennan"
     ],
     "a": [
      "Maggie Wang",
      "Lily Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Sharon Oddy",
      "Gail Hannagan"
     ],
     "a": [
      "Annica Jin-Hendel",
      "Alexis Kerven"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Diane Bracco",
      "Christine Levesque"
     ],
     "a": [
      "Emilie Chen",
      "Maryellen Theel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Katty Taylor",
      "Joanne Strutzel"
     ],
     "a": [
      "Anne Buckley",
      "Reema Mulchandani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Grace Brennan",
      "Marianne Rosato"
     ],
     "a": [
      "Maggie Wang",
      "Alexis Kerven"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Manuela Caiati",
      "Joanne Strutzel"
     ],
     "a": [
      "Anne Buckley",
      "Lily Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Gail Hannagan",
      "Katty Taylor"
     ],
     "a": [
      "Reema Mulchandani",
      "Maryellen Theel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Mariola Biekisz",
      "Sharon Oddy"
     ],
     "a": [
      "Julia Stirpe",
      "Tracy Narag"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Christine Levesque",
      "Joanne Strutzel"
     ],
     "a": [
      "Lily Hahn",
      "Alexis Kerven"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Marianne Rosato",
      "Sharon Oddy"
     ],
     "a": [
      "Maggie Wang",
      "Maryellen Theel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Manuela Caiati",
      "Katty Taylor"
     ],
     "a": [
      "Anne Buckley",
      "Tracy Narag"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Mariola Biekisz",
      "Grace Brennan"
     ],
     "a": [
      "Annica Jin-Hendel",
      "Emilie Chen"
     ]
    }
   ],
   "subs": [
    "Emilie Chen"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Pickleball Kingdom Watchung",
   "away": "Jersey Pickleball Club",
   "time": "2026-12-20T12:00:00",
   "complete": true,
   "homePoints": 634,
   "awayPoints": 585,
   "homeGW": 19,
   "awayGW": 13,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Nina Cavalcanti",
      "Katherine Alcebar"
     ],
     "a": [
      "Jade Chin",
      "Shruti Sharma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lucia Liberal",
      "Marita Dow"
     ],
     "a": [
      "Nicole Melchionna",
      "Melanie Ringel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kat Ramas",
      "Michelle Cobos"
     ],
     "a": [
      "Marwa Albana",
      "Neelima Prasad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Hoa Le",
      "Clare Cruz"
     ],
     "a": [
      "Nausheen Ansari",
      "Karen Rosenberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kat Ramas",
      "Marita Dow"
     ],
     "a": [
      "Jade Chin",
      "Marwa Albana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Nina Cavalcanti",
      "Lucia Liberal"
     ],
     "a": [
      "Neelima Prasad",
      "Nicole Melchionna"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Yan Guo",
      "Michelle Cobos"
     ],
     "a": [
      "Shruti Sharma",
      "Melanie Ringel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Preeti Lobo",
      "Izabel Illipronti"
     ],
     "a": [
      "Nausheen Ansari",
      "Karen Rosenberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Nina Cavalcanti",
      "Hoa Le"
     ],
     "a": [
      "Jade Chin",
      "Neelima Prasad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kat Ramas",
      "Katherine Alcebar"
     ],
     "a": [
      "Nicole Melchionna",
      "Shruti Sharma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Yan Guo",
      "Izabel Illipronti"
     ],
     "a": [
      "Marwa Albana",
      "Nausheen Ansari"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kathi Savage",
      "Clare Cruz"
     ],
     "a": [
      "Karen Rosenberg",
      "Melanie Ringel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Nina Cavalcanti",
      "Lucia Liberal"
     ],
     "a": [
      "Jade Chin",
      "Nicole Melchionna"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Hoa Le",
      "Preeti Lobo"
     ],
     "a": [
      "Shruti Sharma",
      "Marwa Albana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Katherine Alcebar",
      "Kathi Savage"
     ],
     "a": [
      "Neelima Prasad",
      "Nausheen Ansari"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Michelle Cobos",
      "Clare Cruz"
     ],
     "a": [
      "Melanie Ringel",
      "Karen Rosenberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kat Ramas",
      "Michelle Cobos"
     ],
     "a": [
      "Shruti Sharma",
      "Jade Chin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Hoa Le",
      "Clare Cruz"
     ],
     "a": [
      "Nicole Melchionna",
      "Nausheen Ansari"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Lucia Liberal",
      "Katherine Alcebar"
     ],
     "a": [
      "Neelima Prasad",
      "Karen Rosenberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kathi Savage",
      "Yan Guo"
     ],
     "a": [
      "Marwa Albana",
      "Melanie Ringel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Nina Cavalcanti",
      "Katherine Alcebar"
     ],
     "a": [
      "Jade Chin",
      "Nicole Melchionna"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Kat Ramas",
      "Kathi Savage"
     ],
     "a": [
      "Shruti Sharma",
      "Neelima Prasad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Yan Guo",
      "Clare Cruz"
     ],
     "a": [
      "Marwa Albana",
      "Karen Rosenberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Michelle Cobos",
      "Marita Dow"
     ],
     "a": [
      "Nausheen Ansari",
      "Melanie Ringel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lucia Liberal",
      "Katherine Alcebar"
     ],
     "a": [
      "Jade Chin",
      "Neelima Prasad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Kathi Savage",
      "Preeti Lobo"
     ],
     "a": [
      "Nicole Melchionna",
      "Melanie Ringel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Hoa Le",
      "Izabel Illipronti"
     ],
     "a": [
      "Karen Rosenberg",
      "Shruti Sharma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Yan Guo",
      "Marita Dow"
     ],
     "a": [
      "Marwa Albana",
      "Nausheen Ansari"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lucia Liberal",
      "Marita Dow"
     ],
     "a": [
      "Jade Chin",
      "Karen Rosenberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kat Ramas",
      "Hoa Le"
     ],
     "a": [
      "Nicole Melchionna",
      "Marwa Albana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Izabel Illipronti",
      "Nina Cavalcanti"
     ],
     "a": [
      "Shruti Sharma",
      "Neelima Prasad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Michelle Cobos",
      "Preeti Lobo"
     ],
     "a": [
      "Nausheen Ansari",
      "Melanie Ringel"
     ]
    }
   ],
   "subs": [
    "Melanie Ringel",
    "Neelima Prasad"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Open Play",
   "away": "One Love",
   "time": "2026-12-20T12:00:00",
   "complete": true,
   "homePoints": 613,
   "awayPoints": 589,
   "homeGW": 19,
   "awayGW": 13,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Leila Zsebenyi",
      "Rita Hung"
     ],
     "a": [
      "Gina Russo",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Christine Algozo",
      "Danica Bramschreiber"
     ],
     "a": [
      "Tracy Kaban",
      "Lindsay Mcnally"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Virna Schuck",
      "Olga Khalev"
     ],
     "a": [
      "Suhail Lavecchia",
      "Jaerene Medeiros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Denise Rempson",
      "Rachel Baluyot"
     ],
     "a": [
      "Lynne Walrod",
      "Kali Lerner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Rachel Baluyot",
      "Olga Khalev"
     ],
     "a": [
      "Tracy Kaban",
      "Gina Russo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Charishma Serrano",
      "Rita Hung"
     ],
     "a": [
      "Suhail Lavecchia",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Christine Algozo",
      "Leila Zsebenyi"
     ],
     "a": [
      "Rebecca Edelstein",
      "Lindsay Mcnally"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Virna Schuck",
      "Denise Rempson"
     ],
     "a": [
      "Megan Benson",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Charishma Serrano",
      "Olga Khalev"
     ],
     "a": [
      "Gina Russo",
      "Megan Benson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Rosellen Perlowitz",
      "Danica Bramschreiber"
     ],
     "a": [
      "Lynne Walrod",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Virna Schuck",
      "Rachel Baluyot"
     ],
     "a": [
      "Tracy Kaban",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Barbara Thall",
      "Isabella Chernin"
     ],
     "a": [
      "Jaerene Medeiros",
      "Kali Lerner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Virna Schuck",
      "Barbara Thall"
     ],
     "a": [
      "Gina Russo",
      "Suhail Lavecchia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Charishma Serrano",
      "Denise Rempson"
     ],
     "a": [
      "Kali Lerner",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Rosellen Perlowitz",
      "Rita Hung"
     ],
     "a": [
      "Lindsay Mcnally",
      "Jaerene Medeiros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Danica Bramschreiber",
      "Christine Algozo"
     ],
     "a": [
      "Rebecca Edelstein",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Rachel Baluyot",
      "Danica Bramschreiber"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Olga Khalev",
      "Rosellen Perlowitz"
     ],
     "a": [
      "Tracy Kaban",
      "Suhail Lavecchia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Rita Hung",
      "Isabella Chernin"
     ],
     "a": [
      "Lynne Walrod",
      "Jaerene Medeiros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Denise Rempson",
      "Christine Algozo"
     ],
     "a": [
      "Megan Benson",
      "Kali Lerner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Leila Zsebenyi",
      "Denise Rempson"
     ],
     "a": [
      "Gina Russo",
      "Lindsay Mcnally"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Christine Algozo",
      "Isabella Chernin"
     ],
     "a": [
      "Suhail Lavecchia",
      "Megan Benson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Virna Schuck",
      "Danica Bramschreiber"
     ],
     "a": [
      "Jaerene Medeiros",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Rachel Baluyot",
      "Barbara Thall"
     ],
     "a": [
      "Rebecca Edelstein",
      "Kali Lerner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Isabella Chernin",
      "Olga Khalev"
     ],
     "a": [
      "Gina Russo",
      "Jaerene Medeiros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Virna Schuck",
      "Danica Bramschreiber"
     ],
     "a": [
      "Tracy Kaban",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Leila Zsebenyi",
      "Charishma Serrano"
     ],
     "a": [
      "Megan Benson",
      "Lindsay Mcnally"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Rosellen Perlowitz",
      "Barbara Thall"
     ],
     "a": [
      "Lynne Walrod",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Danica Bramschreiber",
      "Rosellen Perlowitz"
     ],
     "a": [
      "Megan Benson",
      "Taylor Leuck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Olga Khalev",
      "Virna Schuck"
     ],
     "a": [
      "Tracy Kaban",
      "Jaerene Medeiros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Leila Zsebenyi",
      "Christine Algozo"
     ],
     "a": [
      "Rebecca Edelstein",
      "Suhail Lavecchia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rachel Baluyot",
      "Denise Rempson"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Kali Lerner"
     ]
    }
   ],
   "subs": [
    "Rita Hung",
    "Isabella Chernin",
    "Barbara Thall",
    "Rebecca Edelstein",
    "Rosellen Perlowitz",
    "Lindsay Mcnally"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Dill Dinkers Hatboro",
   "away": "Forward",
   "time": "2026-12-20T12:30:00",
   "complete": true,
   "homePoints": 506,
   "awayPoints": 658,
   "homeGW": 5,
   "awayGW": 27,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Kristin Simon",
      "Bonny Mayerberg"
     ],
     "a": [
      "Sandy Andersson",
      "Makayla Bucci"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Carolyn King",
      "Tami Derrick"
     ],
     "a": [
      "Liz Luppino-Heck",
      "Mary Hain"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sarah Tantum",
      "Gretchen Schneider"
     ],
     "a": [
      "Stephanie Mackler",
      "Jennifer Laroque"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Chloe Wong",
      "Maggie Regan"
     ],
     "a": [
      "Christina Samtmann",
      "Lanz Santos"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Chloe Wong",
      "Carolyn King"
     ],
     "a": [
      "Makayla Bucci",
      "Liz Luppino-Heck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Tami Derrick",
      "Gretchen Schneider"
     ],
     "a": [
      "Stephanie Mackler",
      "Jennifer Laroque"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Maggie Regan",
      "Bonny Mayerberg"
     ],
     "a": [
      "Mary Hain",
      "Christina Samtmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Kristin Simon",
      "Jessica Larson"
     ],
     "a": [
      "Adrienne Keenan",
      "Lanz Santos"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Chloe Wong",
      "Bonny Mayerberg"
     ],
     "a": [
      "Mary Hain",
      "Makayla Bucci"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Maggie Regan",
      "Cheryl Raiken"
     ],
     "a": [
      "Liz Luppino-Heck",
      "Stephanie Mackler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Tami Derrick",
      "Kristin Simon"
     ],
     "a": [
      "Sandy Andersson",
      "Adrienne Keenan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sarah Tantum",
      "Jessica Larson"
     ],
     "a": [
      "Jennifer Laroque",
      "Christina Samtmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sarah Tantum",
      "Tami Derrick"
     ],
     "a": [
      "Liz Luppino-Heck",
      "Jennifer Laroque"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Carolyn King",
      "Jessica Larson"
     ],
     "a": [
      "Makayla Bucci",
      "Sandy Andersson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Kristin Simon",
      "Bonny Mayerberg"
     ],
     "a": [
      "Stephanie Mackler",
      "Lanz Santos"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Chloe Wong",
      "Cheryl Raiken"
     ],
     "a": [
      "Adrienne Keenan",
      "Mary Hain"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sarah Tantum",
      "Cheryl Raiken"
     ],
     "a": [
      "Makayla Bucci",
      "Adrienne Keenan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kristin Simon",
      "Tami Derrick"
     ],
     "a": [
      "Christina Samtmann",
      "Liz Luppino-Heck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Carolyn King",
      "Gretchen Schneider"
     ],
     "a": [
      "Jennifer Laroque",
      "Mary Hain"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Chloe Wong",
      "Maggie Regan"
     ],
     "a": [
      "Stephanie Mackler",
      "Sandy Andersson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Carolyn King",
      "Kristin Simon"
     ],
     "a": [
      "Liz Luppino-Heck",
      "Makayla Bucci"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Maggie Regan",
      "Bonny Mayerberg"
     ],
     "a": [
      "Mary Hain",
      "Adrienne Keenan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Tami Derrick",
      "Gretchen Schneider"
     ],
     "a": [
      "Christina Samtmann",
      "Sandy Andersson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sarah Tantum",
      "Jessica Larson"
     ],
     "a": [
      "Lanz Santos",
      "Jennifer Laroque"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sarah Tantum",
      "Cheryl Raiken"
     ],
     "a": [
      "Stephanie Mackler",
      "Makayla Bucci"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Carolyn King",
      "Tami Derrick"
     ],
     "a": [
      "Sandy Andersson",
      "Jennifer Laroque"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kristin Simon",
      "Maggie Regan"
     ],
     "a": [
      "Mary Hain",
      "Lanz Santos"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Chloe Wong",
      "Jessica Larson"
     ],
     "a": [
      "Adrienne Keenan",
      "Christina Samtmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Maggie Regan",
      "Cheryl Raiken"
     ],
     "a": [
      "Liz Luppino-Heck",
      "Stephanie Mackler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Sarah Tantum",
      "Gretchen Schneider"
     ],
     "a": [
      "Makayla Bucci",
      "Jennifer Laroque"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Carolyn King",
      "Jessica Larson"
     ],
     "a": [
      "Mary Hain",
      "Christina Samtmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Chloe Wong",
      "Bonny Mayerberg"
     ],
     "a": [
      "Adrienne Keenan",
      "Sandy Andersson"
     ]
    }
   ],
   "subs": [
    "Chloe Wong",
    "Jessica Larson"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Ballers Philly",
   "away": "Picklr Exton",
   "time": "2026-12-20T13:00:00",
   "complete": true,
   "homePoints": 620,
   "awayPoints": 572,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Dana Riley",
      "Shweta Sethi"
     ],
     "a": [
      "Whitney Carmack",
      "Nicole Walsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Elizabeth Krebs",
      "Risa Scott-Smith"
     ],
     "a": [
      "Heather Pascale",
      "Eden Paredes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Alaina Ellis",
      "Mary Brown"
     ],
     "a": [
      "Lee Ann Grimmer",
      "Lynn Snyder"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Barbara Hand",
      "Jennifer Kasnadi"
     ],
     "a": [
      "Gwen Knight",
      "Erin Walsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Poonyanuch Hicks",
      "Joan Chernowski"
     ],
     "a": [
      "Whitney Carmack",
      "Gwen Knight"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Risa Scott-Smith",
      "Dana Riley"
     ],
     "a": [
      "Liz Matamis",
      "Lynn Snyder"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Mary Brown",
      "Barbara Hand"
     ],
     "a": [
      "Nicole Walsh",
      "Paola Montes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Jennifer Kasnadi",
      "Yunan Olivia Wang"
     ],
     "a": [
      "Mary Grace Quitoriano",
      "Erin Walsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Shweta Sethi",
      "Yunan Olivia Wang"
     ],
     "a": [
      "Whitney Carmack",
      "Lee Ann Grimmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Risa Scott-Smith",
      "Elizabeth Krebs"
     ],
     "a": [
      "Liz Matamis",
      "Erin Walsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Alaina Ellis",
      "Jennifer Kasnadi"
     ],
     "a": [
      "Lynn Snyder",
      "Eden Paredes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sydney Cook",
      "Dana Riley"
     ],
     "a": [
      "Heather Pascale",
      "Nicole Walsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jennifer Kasnadi",
      "Joan Chernowski"
     ],
     "a": [
      "Gwen Knight",
      "Liz Matamis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Poonyanuch Hicks",
      "Shweta Sethi"
     ],
     "a": [
      "Lee Ann Grimmer",
      "Paola Montes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Barbara Hand",
      "Sydney Cook"
     ],
     "a": [
      "Mary Grace Quitoriano",
      "Eden Paredes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Mary Brown",
      "Elizabeth Krebs"
     ],
     "a": [
      "Heather Pascale",
      "Lynn Snyder"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Yunan Olivia Wang",
      "Mary Brown"
     ],
     "a": [
      "Liz Matamis",
      "Mary Grace Quitoriano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Alaina Ellis",
      "Risa Scott-Smith"
     ],
     "a": [
      "Heather Pascale",
      "Paola Montes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Dana Riley",
      "Elizabeth Krebs"
     ],
     "a": [
      "Gwen Knight",
      "Nicole Walsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Poonyanuch Hicks",
      "Barbara Hand"
     ],
     "a": [
      "Lee Ann Grimmer",
      "Erin Walsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Yunan Olivia Wang",
      "Joan Chernowski"
     ],
     "a": [
      "Liz Matamis",
      "Eden Paredes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Alaina Ellis",
      "Sydney Cook"
     ],
     "a": [
      "Paola Montes",
      "Lynn Snyder"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jennifer Kasnadi",
      "Risa Scott-Smith"
     ],
     "a": [
      "Lee Ann Grimmer",
      "Mary Grace Quitoriano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Dana Riley",
      "Shweta Sethi"
     ],
     "a": [
      "Heather Pascale",
      "Erin Walsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Barbara Hand",
      "Joan Chernowski"
     ],
     "a": [
      "Liz Matamis",
      "Paola Montes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sydney Cook",
      "Poonyanuch Hicks"
     ],
     "a": [
      "Erin Walsh",
      "Eden Paredes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jennifer Kasnadi",
      "Elizabeth Krebs"
     ],
     "a": [
      "Mary Grace Quitoriano",
      "Nicole Walsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Risa Scott-Smith",
      "Mary Brown"
     ],
     "a": [
      "Gwen Knight",
      "Lynn Snyder"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Alaina Ellis",
      "Jennifer Kasnadi"
     ],
     "a": [
      "Liz Matamis",
      "Paola Montes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Elizabeth Krebs",
      "Shweta Sethi"
     ],
     "a": [
      "Nicole Walsh",
      "Eden Paredes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Barbara Hand",
      "Dana Riley"
     ],
     "a": [
      "Heather Pascale",
      "Mary Grace Quitoriano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Yunan Olivia Wang",
      "Poonyanuch Hicks"
     ],
     "a": [
      "Gwen Knight",
      "Lee Ann Grimmer"
     ]
    }
   ],
   "subs": [
    "Gwen Knight",
    "Yunan Olivia Wang",
    "Jennifer Kasnadi",
    "Risa Scott-Smith",
    "Heather Pascale",
    "Sydney Cook"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "LBF Pickleball",
   "away": "Game On New Jersey",
   "time": "2026-12-20T13:00:00",
   "complete": true,
   "homePoints": 548,
   "awayPoints": 633,
   "homeGW": 10,
   "awayGW": 22,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Lili Pan",
      "Gina Maroney"
     ],
     "a": [
      "Catherine Kyriakatos",
      "Wendy Sklarin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Cathy Shein",
      "Lily Chen"
     ],
     "a": [
      "Danielle Pell",
      "Donna Shabinaw"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Lynette Pil",
      "Maria Cecilia Holgado"
     ],
     "a": [
      "Debra Murphy",
      "Thao Tran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Yanwen Yin",
      "Teresa Carr"
     ],
     "a": [
      "Jessica Kopec",
      "Kellie Roshak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Kanmo Wang",
      "Indira Wojcik"
     ],
     "a": [
      "Danielle Pell",
      "Donna Shabinaw"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Lily Chen",
      "Lili Pan"
     ],
     "a": [
      "Jennifer Applebee",
      "Thao Tran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Lynette Pil",
      "Yanwen Yin"
     ],
     "a": [
      "Jessica Kopec",
      "Kellie Roshak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Cathy Shein",
      "Gina Maroney"
     ],
     "a": [
      "Linda Shor",
      "Wendy Sklarin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Lily Chen",
      "Yanwen Yin"
     ],
     "a": [
      "Catherine Kyriakatos",
      "Debra Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Lynette Pil",
      "Maria Cecilia Holgado"
     ],
     "a": [
      "Jennifer Applebee",
      "Kellie Roshak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Teresa Carr",
      "Indira Wojcik"
     ],
     "a": [
      "Jessica Kopec",
      "Thao Tran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Cathy Shein",
      "Donna Greenwood"
     ],
     "a": [
      "Linda Shor",
      "Wendy Sklarin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Yanwen Yin",
      "Gina Maroney"
     ],
     "a": [
      "Catherine Kyriakatos",
      "Debra Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Lili Pan",
      "Kanmo Wang"
     ],
     "a": [
      "Danielle Pell",
      "Linda Shor"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Teresa Carr",
      "Cathy Shein"
     ],
     "a": [
      "Donna Shabinaw",
      "Jessica Kopec"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Lily Chen",
      "Donna Greenwood"
     ],
     "a": [
      "Jennifer Applebee",
      "Wendy Sklarin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Gina Maroney",
      "Teresa Carr"
     ],
     "a": [
      "Catherine Kyriakatos",
      "Kellie Roshak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lynette Pil",
      "Lili Pan"
     ],
     "a": [
      "Debra Murphy",
      "Jessica Kopec"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Cathy Shein",
      "Kanmo Wang"
     ],
     "a": [
      "Jennifer Applebee",
      "Wendy Sklarin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Lily Chen",
      "Indira Wojcik"
     ],
     "a": [
      "Linda Shor",
      "Thao Tran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Lili Pan",
      "Teresa Carr"
     ],
     "a": [
      "Catherine Kyriakatos",
      "Kellie Roshak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Gina Maroney",
      "Donna Greenwood"
     ],
     "a": [
      "Danielle Pell",
      "Linda Shor"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Yanwen Yin",
      "Cathy Shein"
     ],
     "a": [
      "Debra Murphy",
      "Thao Tran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kanmo Wang",
      "Indira Wojcik"
     ],
     "a": [
      "Donna Shabinaw",
      "Jennifer Applebee"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Teresa Carr",
      "Indira Wojcik"
     ],
     "a": [
      "Danielle Pell",
      "Thao Tran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Yanwen Yin",
      "Lili Pan"
     ],
     "a": [
      "Debra Murphy",
      "Wendy Sklarin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lily Chen",
      "Cathy Shein"
     ],
     "a": [
      "Donna Shabinaw",
      "Kellie Roshak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Lynette Pil",
      "Donna Greenwood"
     ],
     "a": [
      "Jennifer Applebee",
      "Jessica Kopec"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lynette Pil",
      "Kanmo Wang"
     ],
     "a": [
      "Catherine Kyriakatos",
      "Linda Shor"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Lili Pan",
      "Cathy Shein"
     ],
     "a": [
      "Danielle Pell",
      "Thao Tran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Lily Chen",
      "Teresa Carr"
     ],
     "a": [
      "Donna Shabinaw",
      "Kellie Roshak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Yanwen Yin",
      "Donna Greenwood"
     ],
     "a": [
      "Jennifer Applebee",
      "Jessica Kopec"
     ]
    }
   ],
   "subs": [
    "Indira Wojcik",
    "Donna Shabinaw",
    "Teresa Carr",
    "Kellie Roshak"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Pickleball Kingdom Hamilton",
   "away": "Players Courtyard",
   "time": "2026-12-20T13:00:00",
   "complete": true,
   "homePoints": 487,
   "awayPoints": 678,
   "homeGW": 3,
   "awayGW": 29,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Luz Bonner",
      "Lynn Man"
     ],
     "a": [
      "Deirdre Zohlman",
      "Lynn Bresnahan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Radhika Sud",
      "Lydia Madrilejos"
     ],
     "a": [
      "Suzanne Garcia",
      "Jackie Bowes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Wendy Lockhart",
      "Marypat Lelinski"
     ],
     "a": [
      "Rebecca Woofter",
      "Sophie O’Driscoll"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Mary Foster",
      "Yayuan Lien"
     ],
     "a": [
      "Melissa Mackey",
      "Ricki Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Radhika Sud",
      "Catherine Stover"
     ],
     "a": [
      "Sophie O’Driscoll",
      "Deirdre Zohlman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Mary Foster",
      "Wendy Lockhart"
     ],
     "a": [
      "Ricki Cohen",
      "Suzanne Garcia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Luz Bonner",
      "Yayuan Lien"
     ],
     "a": [
      "Melissa Mackey",
      "Jackie Bowes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Shirley Lim",
      "Lynn Man"
     ],
     "a": [
      "Xiaojun Yuan",
      "Michelle Lehman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Luz Bonner",
      "Wendy Lockhart"
     ],
     "a": [
      "Xiaojun Yuan",
      "Rebecca Woofter"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Marypat Lelinski",
      "Yayuan Lien"
     ],
     "a": [
      "Michelle Lehman",
      "Suzanne Garcia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Catherine Stover",
      "Lydia Madrilejos"
     ],
     "a": [
      "Ricki Cohen",
      "Deirdre Zohlman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Mary Foster",
      "Shirley Lim"
     ],
     "a": [
      "Sophie O’Driscoll",
      "Lynn Bresnahan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Mary Foster",
      "Lynn Man"
     ],
     "a": [
      "Ricki Cohen",
      "Michelle Lehman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Wendy Lockhart",
      "Marypat Lelinski"
     ],
     "a": [
      "Melissa Mackey",
      "Lynn Bresnahan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Catherine Stover",
      "Lydia Madrilejos"
     ],
     "a": [
      "Jackie Bowes",
      "Xiaojun Yuan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Yayuan Lien",
      "Radhika Sud"
     ],
     "a": [
      "Rebecca Woofter",
      "Suzanne Garcia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lynn Man",
      "Marypat Lelinski"
     ],
     "a": [
      "Rebecca Woofter",
      "Michelle Lehman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Radhika Sud",
      "Shirley Lim"
     ],
     "a": [
      "Melissa Mackey",
      "Deirdre Zohlman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Catherine Stover",
      "Luz Bonner"
     ],
     "a": [
      "Jackie Bowes",
      "Lynn Bresnahan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Mary Foster",
      "Wendy Lockhart"
     ],
     "a": [
      "Sophie O’Driscoll",
      "Ricki Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Yayuan Lien",
      "Shirley Lim"
     ],
     "a": [
      "Sophie O’Driscoll",
      "Suzanne Garcia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Wendy Lockhart",
      "Lydia Madrilejos"
     ],
     "a": [
      "Ricki Cohen",
      "Melissa Mackey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Radhika Sud",
      "Marypat Lelinski"
     ],
     "a": [
      "Rebecca Woofter",
      "Michelle Lehman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Mary Foster",
      "Catherine Stover"
     ],
     "a": [
      "Deirdre Zohlman",
      "Xiaojun Yuan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Marypat Lelinski",
      "Lynn Man"
     ],
     "a": [
      "Michelle Lehman",
      "Xiaojun Yuan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Wendy Lockhart",
      "Luz Bonner"
     ],
     "a": [
      "Deirdre Zohlman",
      "Suzanne Garcia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Yayuan Lien",
      "Shirley Lim"
     ],
     "a": [
      "Sophie O’Driscoll",
      "Jackie Bowes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Lydia Madrilejos",
      "Radhika Sud"
     ],
     "a": [
      "Rebecca Woofter",
      "Lynn Bresnahan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Mary Foster",
      "Yayuan Lien"
     ],
     "a": [
      "Sophie O’Driscoll",
      "Ricki Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Radhika Sud",
      "Catherine Stover"
     ],
     "a": [
      "Melissa Mackey",
      "Jackie Bowes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Shirley Lim",
      "Lynn Man"
     ],
     "a": [
      "Deirdre Zohlman",
      "Rebecca Woofter"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Luz Bonner",
      "Lydia Madrilejos"
     ],
     "a": [
      "Suzanne Garcia",
      "Lynn Bresnahan"
     ]
    }
   ],
   "subs": [
    "Lydia Madrilejos",
    "Shirley Lim",
    "Lynn Man"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "PKLD",
   "away": "Pickle House",
   "time": "2026-12-20T13:00:00",
   "complete": true,
   "homePoints": 607,
   "awayPoints": 582,
   "homeGW": 17,
   "awayGW": 15,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Kayla Gipson"
     ],
     "a": [
      "Anabel Mesa",
      "Shelley Matthys"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Jennifer Makfinsky",
      "Antoinette Mccormick"
     ],
     "a": [
      "Susan Bluni",
      "Natalia Maciejewicz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Maureen Bruno",
      "Linda Seemann"
     ],
     "a": [
      "Lori Napierkowski",
      "Michelle Gemellaro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Petra Jones",
      "Michele Latwis"
     ],
     "a": [
      "Meenakshi S",
      "Katie O'Mara"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jennifer Makfinsky",
      "Marina Volpe"
     ],
     "a": [
      "Anabel Mesa",
      "Shelley Matthys"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Maureen Bruno",
      "Petra Jones"
     ],
     "a": [
      "Susan Bluni",
      "Natalia Maciejewicz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Linda Seemann",
      "Kayla Gipson"
     ],
     "a": [
      "Lori Napierkowski",
      "Michelle Gemellaro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Antoinette Mccormick",
      "Cynthia Wojtkowski"
     ],
     "a": [
      "Ruth Suguna",
      "Meenakshi S"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Maureen Bruno",
      "Antoinette Mccormick"
     ],
     "a": [
      "Anabel Mesa",
      "Ruth Suguna"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jennifer Makfinsky",
      "Kayla Gipson"
     ],
     "a": [
      "Natalia Maciejewicz",
      "Lori Napierkowski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Marina Volpe",
      "Olga Turova"
     ],
     "a": [
      "Michelle Gemellaro",
      "Katie O'Mara"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Michele Latwis",
      "Linda Seemann"
     ],
     "a": [
      "Susan Bluni",
      "Meenakshi S"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Olga Turova",
      "Cynthia Wojtkowski"
     ],
     "a": [
      "Anabel Mesa",
      "Ruth Suguna"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Antoinette Mccormick",
      "Michele Latwis"
     ],
     "a": [
      "Natalia Maciejewicz",
      "Lori Napierkowski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jennifer Makfinsky",
      "Linda Seemann"
     ],
     "a": [
      "Michelle Gemellaro",
      "Katie O'Mara"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Petra Jones",
      "Marina Volpe"
     ],
     "a": [
      "Susan Bluni",
      "Shelley Matthys"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Antoinette Mccormick",
      "Olga Turova"
     ],
     "a": [
      "Anabel Mesa",
      "Susan Bluni"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Maureen Bruno",
      "Kayla Gipson"
     ],
     "a": [
      "Michelle Gemellaro",
      "Shelley Matthys"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jennifer Makfinsky",
      "Petra Jones"
     ],
     "a": [
      "Lori Napierkowski",
      "Ruth Suguna"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Cynthia Wojtkowski",
      "Michele Latwis"
     ],
     "a": [
      "Katie O'Mara",
      "Meenakshi S"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Antoinette Mccormick"
     ],
     "a": [
      "Anabel Mesa",
      "Susan Bluni"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Petra Jones",
      "Cynthia Wojtkowski"
     ],
     "a": [
      "Michelle Gemellaro",
      "Shelley Matthys"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Olga Turova"
     ],
     "a": [
      "Lori Napierkowski",
      "Ruth Suguna"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Kayla Gipson",
      "Linda Seemann"
     ],
     "a": [
      "Natalia Maciejewicz",
      "Meenakshi S"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Marina Volpe",
      "Linda Seemann"
     ],
     "a": [
      "Anabel Mesa",
      "Lori Napierkowski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Petra Jones",
      "Michele Latwis"
     ],
     "a": [
      "Susan Bluni",
      "Katie O'Mara"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Olga Turova",
      "Cynthia Wojtkowski"
     ],
     "a": [
      "Michelle Gemellaro",
      "Meenakshi S"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jennifer Makfinsky",
      "Maureen Bruno"
     ],
     "a": [
      "Natalia Maciejewicz",
      "Shelley Matthys"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Petra Jones",
      "Marina Volpe"
     ],
     "a": [
      "Anabel Mesa",
      "Katie O'Mara"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Olga Turova",
      "Michele Latwis"
     ],
     "a": [
      "Susan Bluni",
      "Ruth Suguna"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jennifer Makfinsky",
      "Antoinette Mccormick"
     ],
     "a": [
      "Natalia Maciejewicz",
      "Shelley Matthys"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Cynthia Wojtkowski"
     ],
     "a": [
      "Lori Napierkowski",
      "Meenakshi S"
     ]
    }
   ],
   "subs": [
    "Meenakshi S",
    "Anabel Mesa",
    "Michelle Gemellaro"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Montville",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-12-20T14:00:00",
   "complete": true,
   "homePoints": 661,
   "awayPoints": 523,
   "homeGW": 26,
   "awayGW": 6,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Janine Thompson",
      "Jordan Flavell-Boney"
     ],
     "a": [
      "Suki Wong",
      "Laura Peng"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Debi Mcdonald",
      "Angie Ratkowitz"
     ],
     "a": [
      "Susan Dente",
      "Karin Schneider"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Ly Kim",
      "Maria Borges"
     ],
     "a": [
      "Barbara Mccarron",
      "Yixin Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Corie Stone",
      "Lorraine Bugarin"
     ],
     "a": [
      "Sherry Tomaino",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lorraine Bugarin",
      "Jemma Bucks"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Sherry Tomaino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Ly Kim",
      "Theresa Corderi"
     ],
     "a": [
      "Suki Wong",
      "Laura Peng"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jordan Flavell-Boney",
      "Angie Ratkowitz"
     ],
     "a": [
      "Barbara Mccarron",
      "Yixin Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kristin Duva",
      "Debi Mcdonald"
     ],
     "a": [
      "Susan Dente",
      "Karin Schneider"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kristin Duva",
      "Debbie Spurr"
     ],
     "a": [
      "Barbara Mccarron",
      "Susan Dente"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Jordan Flavell-Boney",
      "Theresa Corderi"
     ],
     "a": [
      "Laura Peng",
      "Sherry Tomaino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Maria Borges",
      "Jemma Bucks"
     ],
     "a": [
      "Suki Wong",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Janine Thompson",
      "Corie Stone"
     ],
     "a": [
      "Karin Schneider",
      "Yixin Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ly Kim",
      "Jordan Flavell-Boney"
     ],
     "a": [
      "Karin Schneider",
      "Yixin Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Theresa Corderi",
      "Debbie Spurr"
     ],
     "a": [
      "Laura Peng",
      "Sherry Tomaino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Janine Thompson",
      "Lorraine Bugarin"
     ],
     "a": [
      "Barbara Mccarron",
      "Susan Dente"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Maria Borges",
      "Debi Mcdonald"
     ],
     "a": [
      "Suki Wong",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kristin Duva",
      "Corie Stone"
     ],
     "a": [
      "Barbara Mccarron",
      "Sherry Tomaino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jemma Bucks",
      "Angie Ratkowitz"
     ],
     "a": [
      "Laura Peng",
      "Susan Dente"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Ly Kim",
      "Janine Thompson"
     ],
     "a": [
      "Suki Wong",
      "Yixin Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Debi Mcdonald",
      "Lorraine Bugarin"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Karin Schneider"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Kristin Duva",
      "Debi Mcdonald"
     ],
     "a": [
      "Susan Dente",
      "Laura Peng"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jordan Flavell-Boney",
      "Corie Stone"
     ],
     "a": [
      "Karin Schneider",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Ly Kim",
      "Debbie Spurr"
     ],
     "a": [
      "Sherry Tomaino",
      "Barbara Mccarron"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Maria Borges",
      "Theresa Corderi"
     ],
     "a": [
      "Suki Wong",
      "Yixin Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Jordan Flavell-Boney",
      "Maria Borges"
     ],
     "a": [
      "Suki Wong",
      "Susan Dente"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Janine Thompson",
      "Angie Ratkowitz"
     ],
     "a": [
      "Barbara Mccarron",
      "Karin Schneider"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kristin Duva",
      "Debbie Spurr"
     ],
     "a": [
      "Sherry Tomaino",
      "Yixin Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Corie Stone",
      "Jemma Bucks"
     ],
     "a": [
      "Laura Peng",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Maria Borges",
      "Jemma Bucks"
     ],
     "a": [
      "Laura Peng",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ly Kim",
      "Angie Ratkowitz"
     ],
     "a": [
      "Sherry Tomaino",
      "Yixin Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lorraine Bugarin",
      "Theresa Corderi"
     ],
     "a": [
      "Suki Wong",
      "Susan Dente"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jordan Flavell-Boney",
      "Janine Thompson"
     ],
     "a": [
      "Barbara Mccarron",
      "Karin Schneider"
     ]
    }
   ],
   "subs": [
    "Karin Schneider",
    "Maria Borges",
    "Yixin Zhang",
    "Jemma Bucks"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "ACE Moorestown",
   "away": "Dill Dinkers Newport",
   "time": "2026-12-20T14:00:00",
   "complete": true,
   "homePoints": 623,
   "awayPoints": 573,
   "homeGW": 19,
   "awayGW": 13,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Angela Bartelt",
      "Lisa Pinder"
     ],
     "a": [
      "Kristen Hunt",
      "Jennalee Fede"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Colleen Derose",
      "Franchesa Mclean"
     ],
     "a": [
      "Nancy Culley",
      "Ashley Altman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Soomee Snyder",
      "Thu Lynda Tran"
     ],
     "a": [
      "Emily Simpson",
      "Tiffany Weinert"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Barbara Novak",
      "Linda Goss"
     ],
     "a": [
      "Jennifer Genna",
      "Eulett Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Linda Goss",
      "Lisa Pinder"
     ],
     "a": [
      "Nancy Culley",
      "Tiffany Weinert"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Amy Neckes",
      "Soomee Snyder"
     ],
     "a": [
      "Ashley Altman",
      "Diana Webster"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Colleen Derose",
      "Thu Lynda Tran"
     ],
     "a": [
      "Kaitlynne Simmons",
      "Jennalee Fede"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Franchesa Mclean",
      "Angela Bartelt"
     ],
     "a": [
      "Eulett Pryce",
      "Candice Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Barbara Novak",
      "Linda Goss"
     ],
     "a": [
      "Kristen Hunt",
      "Diana Webster"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Franchesa Mclean",
      "Soomee Snyder"
     ],
     "a": [
      "Emily Simpson",
      "Kaitlynne Simmons"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Amy Neckes",
      "Colleen Derose"
     ],
     "a": [
      "Ashley Altman",
      "Tiffany Weinert"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lisa Pinder",
      "Angela Bartelt"
     ],
     "a": [
      "Jennalee Fede",
      "Jennifer Genna"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Barbara Novak",
      "Thu Lynda Tran"
     ],
     "a": [
      "Kristen Hunt",
      "Nancy Culley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Colleen Derose",
      "Lisa Pinder"
     ],
     "a": [
      "Emily Simpson",
      "Diana Webster"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Linda Goss",
      "Franchesa Mclean"
     ],
     "a": [
      "Kaitlynne Simmons",
      "Eulett Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Angela Bartelt",
      "Soomee Snyder"
     ],
     "a": [
      "Jennifer Genna",
      "Candice Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Colleen Derose",
      "Linda Goss"
     ],
     "a": [
      "Kristen Hunt",
      "Jennalee Fede"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Amy Neckes",
      "Franchesa Mclean"
     ],
     "a": [
      "Emily Simpson",
      "Nancy Culley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Angela Bartelt",
      "Thu Lynda Tran"
     ],
     "a": [
      "Ashley Altman",
      "Tiffany Weinert"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Barbara Novak",
      "Soomee Snyder"
     ],
     "a": [
      "Eulett Pryce",
      "Candice Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Amy Neckes",
      "Franchesa Mclean"
     ],
     "a": [
      "Nancy Culley",
      "Diana Webster"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Angela Bartelt",
      "Colleen Derose"
     ],
     "a": [
      "Ashley Altman",
      "Kaitlynne Simmons"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Lisa Pinder",
      "Soomee Snyder"
     ],
     "a": [
      "Tiffany Weinert",
      "Jennifer Genna"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Linda Goss",
      "Thu Lynda Tran"
     ],
     "a": [
      "Jennalee Fede",
      "Candice Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 28,
     "as": 26,
     "h": [
      "Barbara Novak",
      "Colleen Derose"
     ],
     "a": [
      "Kristen Hunt",
      "Ashley Altman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Soomee Snyder",
      "Franchesa Mclean"
     ],
     "a": [
      "Emily Simpson",
      "Diana Webster"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Amy Neckes",
      "Linda Goss"
     ],
     "a": [
      "Kaitlynne Simmons",
      "Jennalee Fede"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Thu Lynda Tran",
      "Lisa Pinder"
     ],
     "a": [
      "Jennifer Genna",
      "Eulett Pryce"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Amy Neckes",
      "Thu Lynda Tran"
     ],
     "a": [
      "Kristen Hunt",
      "Tiffany Weinert"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lisa Pinder",
      "Soomee Snyder"
     ],
     "a": [
      "Nancy Culley",
      "Emily Simpson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Barbara Novak",
      "Angela Bartelt"
     ],
     "a": [
      "Kaitlynne Simmons",
      "Diana Webster"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Colleen Derose",
      "Linda Goss"
     ],
     "a": [
      "Jennifer Genna",
      "Candice Pryce"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": null,
   "week": 4,
   "home": "Open Play",
   "away": "Pickleball Palace",
   "time": "2027-01-03T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 4,
   "home": "Dill Dinkers Newport",
   "away": "Forward",
   "time": "2027-01-03T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 4,
   "home": "LBF Pickleball",
   "away": "Pickleball Kingdom Watchung",
   "time": "2027-01-03T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 4,
   "home": "Pickleball Kingdom Hamilton",
   "away": "PKLD",
   "time": "2027-01-03T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 4,
   "home": "Ballers Philly",
   "away": "Dill Dinkers Hatboro",
   "time": "2027-01-03T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 4,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Jersey Pickleball Club",
   "time": "2027-01-03T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 4,
   "home": "Players Courtyard",
   "away": "Picklr Exton",
   "time": "2027-01-03T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 4,
   "home": "Montville",
   "away": "Flemington",
   "time": "2027-01-03T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 4,
   "home": "ACE Moorestown",
   "away": "Pickle House",
   "time": "2027-01-03T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 4,
   "home": "One Love",
   "away": "Game On New Jersey",
   "time": "2027-01-03T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Dill Dinkers Newport",
   "away": "Players Courtyard",
   "time": "2027-01-10T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Flemington",
   "away": "Open Play",
   "time": "2027-01-10T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Dill Dinkers Hatboro",
   "away": "Picklr Exton",
   "time": "2027-01-10T12:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Game On New Jersey",
   "away": "Jersey Pickleball Club",
   "time": "2027-01-10T12:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Pickle House",
   "away": "PKLD",
   "time": "2027-01-10T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Ballers Philly",
   "away": "Forward",
   "time": "2027-01-10T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "LBF Pickleball",
   "away": "One Love",
   "time": "2027-01-10T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Pickleball Kingdom Hamilton",
   "away": "ACE Moorestown",
   "time": "2027-01-10T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Montville",
   "away": "Pickleball Kingdom Watchung",
   "time": "2027-01-10T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Pickleball Palace",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2027-01-10T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Jersey Pickleball Club",
   "away": "Pickleball Kingdom Watchung",
   "time": "2027-01-17T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Open Play",
   "away": "Flemington",
   "time": "2027-01-17T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Dill Dinkers Hatboro",
   "away": "Dill Dinkers Newport",
   "time": "2027-01-17T12:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Game On New Jersey",
   "away": "LBF Pickleball",
   "time": "2027-01-17T12:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Pickleball Kingdom Hamilton",
   "away": "Ballers Philly",
   "time": "2027-01-17T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Pickle House",
   "away": "Players Courtyard",
   "time": "2027-01-17T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Montville",
   "time": "2027-01-17T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "ACE Moorestown",
   "away": "PKLD",
   "time": "2027-01-17T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "One Love",
   "away": "Pickleball Palace",
   "time": "2027-01-17T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Forward",
   "away": "Picklr Exton",
   "time": "2027-01-17T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Pickleball Kingdom Watchung",
   "away": "Game On New Jersey",
   "time": "2027-01-24T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Dill Dinkers Newport",
   "away": "Picklr Exton",
   "time": "2027-01-24T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "LBF Pickleball",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2027-01-24T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Ballers Philly",
   "away": "PKLD",
   "time": "2027-01-24T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Pickleball Kingdom Hamilton",
   "away": "Pickle House",
   "time": "2027-01-24T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Players Courtyard",
   "away": "ACE Moorestown",
   "time": "2027-01-24T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Forward",
   "away": "Dill Dinkers Hatboro",
   "time": "2027-01-24T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Montville",
   "away": "Open Play",
   "time": "2027-01-24T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Pickleball Palace",
   "away": "Flemington",
   "time": "2027-01-24T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "One Love",
   "away": "Jersey Pickleball Club",
   "time": "2027-01-24T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Flemington",
   "time": null,
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Open Play",
   "away": "Montville",
   "time": null,
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Players Courtyard",
   "away": "PKLD",
   "time": "2027-01-30T11:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Dill Dinkers Newport",
   "away": "Ballers Philly",
   "time": "2027-01-30T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Picklr Exton",
   "away": "Dill Dinkers Hatboro",
   "time": "2027-01-30T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Pickle House",
   "away": "Forward",
   "time": "2027-01-30T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Jersey Pickleball Club",
   "away": "LBF Pickleball",
   "time": "2027-01-30T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "ACE Moorestown",
   "away": "Pickleball Kingdom Hamilton",
   "time": "2027-01-30T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "One Love",
   "away": "Pickleball Kingdom Watchung",
   "time": "2027-01-30T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Pickleball Palace",
   "away": "Game On New Jersey",
   "time": "2027-01-30T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Pickleball Kingdom Watchung",
   "away": "Flemington",
   "time": "2027-01-31T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Picklr Exton",
   "away": "Forward",
   "time": "2027-01-31T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Open Play",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2027-01-31T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Jersey Pickleball Club",
   "away": "Game On New Jersey",
   "time": "2027-01-31T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Dill Dinkers Hatboro",
   "away": "Pickle House",
   "time": "2027-01-31T12:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Players Courtyard",
   "away": "Pickleball Kingdom Hamilton",
   "time": "2027-01-31T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Ballers Philly",
   "away": "Dill Dinkers Newport",
   "time": "2027-01-31T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "PKLD",
   "away": "ACE Moorestown",
   "time": "2027-01-31T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Montville",
   "away": "Pickleball Palace",
   "time": "2027-01-31T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "One Love",
   "away": "LBF Pickleball",
   "time": "2027-01-31T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Flemington",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2027-02-07T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Pickleball Kingdom Watchung",
   "away": "One Love",
   "time": "2027-02-07T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Dill Dinkers Newport",
   "away": "Dill Dinkers Hatboro",
   "time": "2027-02-07T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Game On New Jersey",
   "away": "Montville",
   "time": "2027-02-07T12:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "LBF Pickleball",
   "away": "Jersey Pickleball Club",
   "time": "2027-02-07T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "PKLD",
   "away": "Players Courtyard",
   "time": "2027-02-07T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Pickle House",
   "away": "ACE Moorestown",
   "time": "2027-02-07T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Picklr Exton",
   "away": "Ballers Philly",
   "time": "2027-02-07T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Pickleball Palace",
   "away": "Open Play",
   "time": "2027-02-07T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Forward",
   "away": "Pickleball Kingdom Hamilton",
   "time": "2027-02-07T14:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Jersey Pickleball Club",
   "away": "Open Play",
   "time": "2027-02-13T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Picklr Exton",
   "away": "ACE Moorestown",
   "time": "2027-02-13T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Flemington",
   "away": "Montville",
   "time": "2027-02-13T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Pickleball Kingdom Watchung",
   "away": "LBF Pickleball",
   "time": "2027-02-13T12:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Dill Dinkers Hatboro",
   "away": "Ballers Philly",
   "time": "2027-02-13T12:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Game On New Jersey",
   "away": "One Love",
   "time": "2027-02-13T12:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "PKLD",
   "away": "Pickleball Kingdom Hamilton",
   "time": "2027-02-13T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Players Courtyard",
   "away": "Pickle House",
   "time": "2027-02-13T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Pickleball Palace",
   "time": "2027-02-13T13:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Forward",
   "away": "Dill Dinkers Newport",
   "time": "2027-02-13T14:00:00",
   "complete": false
  }
 ],
 "playoffs": [],
 "extraPlayerIds": {
  "Rhabigail Hernandez": "04923e60-74b2-433d-a429-424ad2291be0",
  "Kumi Dalton": "0b60e384-c0c5-4859-883c-1183e79437e3",
  "Jamie Jean Flores": "1119c708-a703-480a-b253-e330c9e4f525",
  "Shobana Ravishankar": "12f7de26-e375-4efe-a282-f292bd8ca719",
  "Anette Schuetz": "156cabc5-a5d7-4235-8aa2-a5503557e479",
  "Jen Huang": "382d0871-3d11-4406-8214-0be9c7256390",
  "Christina Yu": "54f7a657-274d-4983-9cab-02744433ebd2",
  "Rachel Yap": "5ef0aa15-dee2-46d3-909e-b5747aad3f46",
  "Elyssa Bray": "60b75c9f-5a92-44b6-9718-eccd97b4517c",
  "Jasmine Ho": "681fe702-3295-4dba-98a2-15e8aedc2873",
  "Naomi Kao": "79348283-3b79-473d-885a-8b84cd1d5b33",
  "Dyan Celne": "7bc19118-25bc-4e35-a731-5dfd6ade16f4",
  "Irina Kravetskaya": "852c79d1-f494-4324-a8ef-460669bef435",
  "Lay Wassana": "875dfc40-0613-428f-8bb7-0e9f29e7ee78",
  "Dionne Leblanc": "8c851d38-36a8-4077-bbe2-b39e56fb1b89",
  "Terri Briggs": "8dc50a96-2971-422c-aba4-b519ae2f2748",
  "Ting Chen": "9642a1bd-ed0a-4d65-9c6e-8f0c04721c75",
  "Stella Ott": "a9c9b8dc-e4b6-49b3-9ec3-de99246526fa",
  "Denise Teter": "b1ad67fc-ade5-4907-b41e-30fa6af56d57",
  "Mayra Howell": "bd0da073-ae07-43de-a816-30f00657b911",
  "Jane Richter": "cecef5ab-4ecb-4d96-a84f-0e441f5fb284",
  "Nicole Grembowitz": "d32b7638-9d7c-47bd-8a4c-cbdb45047822",
  "Linda Vilaikeo": "d6387c1c-d4a1-437d-86c1-da6c66811b1d",
  "Ginger Evans": "f9ea65b5-8f59-4c04-89b0-69ca9429c325"
 },
 "availableSubs": [
  {
   "name": "Gwen Knight",
   "playerId": "01d5cfa6-8ab8-4edc-b696-e23ba3359721",
   "gender": "Female",
   "team": "Picklr Exton",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Rhabigail Hernandez",
   "playerId": "04923e60-74b2-433d-a429-424ad2291be0",
   "gender": "Female",
   "team": "Picklr Exton",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Susan Gersh",
   "playerId": "05ca577b-92e5-492f-a27e-2299e108562e",
   "gender": "Female",
   "team": "Forward",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Kumi Dalton",
   "playerId": "0b60e384-c0c5-4859-883c-1183e79437e3",
   "gender": "Female",
   "team": "Open Play",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jamie Jean Flores",
   "playerId": "1119c708-a703-480a-b253-e330c9e4f525",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Shobana Ravishankar",
   "playerId": "12f7de26-e375-4efe-a282-f292bd8ca719",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Anette Schuetz",
   "playerId": "156cabc5-a5d7-4235-8aa2-a5503557e479",
   "gender": "Female",
   "team": "Dill Dinkers Newport",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Thuy Heng",
   "playerId": "276b5c47-aaf3-43e4-b59e-009bc65f355b",
   "gender": "Female",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Meenakshi S",
   "playerId": "2c278cc8-36be-4775-a2f9-3744bc4fbad1",
   "gender": "Female",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jen Huang",
   "playerId": "382d0871-3d11-4406-8214-0be9c7256390",
   "gender": "Female",
   "team": "Forward",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Lydia Madrilejos",
   "playerId": "39aae561-e09c-4f74-873b-2b5a36c15d05",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Yunan Olivia Wang",
   "playerId": "3d62e294-0fb9-4e23-bfab-db77846d741d",
   "gender": "Female",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Anabel Mesa",
   "playerId": "4013952e-b72e-4647-a22c-8ce9cf862a9a",
   "gender": "Female",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Rita Hung",
   "playerId": "42cd2ea9-67c6-4d62-ad7f-8005e5c03606",
   "gender": "Female",
   "team": "Open Play",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jennifer Kasnadi",
   "playerId": "43e3e482-aa27-49c2-a18f-59a7abdbc7ba",
   "gender": "Female",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Isabella Chernin",
   "playerId": "48fa1082-3f31-4311-b71e-5da89fdb52d0",
   "gender": "Female",
   "team": "Open Play",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Barbara Thall",
   "playerId": "4a01c170-a937-4061-8385-cfb0e00e3742",
   "gender": "Female",
   "team": "Open Play",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Risa Scott-Smith",
   "playerId": "5104ee51-fe1b-45d4-b3db-bdb759a0c2e7",
   "gender": "Female",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Christina Yu",
   "playerId": "54f7a657-274d-4983-9cab-02744433ebd2",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Chloe Wong",
   "playerId": "59cffe24-533b-420f-8201-6255172e4d17",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Rachel Yap",
   "playerId": "5ef0aa15-dee2-46d3-909e-b5747aad3f46",
   "gender": "Female",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Tina Zhao",
   "playerId": "5f2e3f29-7b61-4d23-ba5a-23bfe5eac362",
   "gender": "Female",
   "team": "ACE Moorestown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Elyssa Bray",
   "playerId": "60b75c9f-5a92-44b6-9718-eccd97b4517c",
   "gender": "Female",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jasmine Ho",
   "playerId": "681fe702-3295-4dba-98a2-15e8aedc2873",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Emilie Chen",
   "playerId": "687b560f-a768-4766-ab41-1a1bc3dbfb47",
   "gender": "Female",
   "team": "Pickleball Palace",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Karin Schneider",
   "playerId": "6b3df055-e504-46b4-8072-5ebded92a310",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Maria Borges",
   "playerId": "6bb662c7-ff1f-44b2-ad03-07a4c87eb51a",
   "gender": "Female",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Naomi Kao",
   "playerId": "79348283-3b79-473d-885a-8b84cd1d5b33",
   "gender": "Female",
   "team": "Picklr Exton",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Dyan Celne",
   "playerId": "7bc19118-25bc-4e35-a731-5dfd6ade16f4",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Irina Kravetskaya",
   "playerId": "852c79d1-f494-4324-a8ef-460669bef435",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Rebecca Edelstein",
   "playerId": "86f2dec9-e26a-42ad-af36-d0bdc392196d",
   "gender": "Female",
   "team": "One Love",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Lay Wassana",
   "playerId": "875dfc40-0613-428f-8bb7-0e9f29e7ee78",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Dionne Leblanc",
   "playerId": "8c851d38-36a8-4077-bbe2-b39e56fb1b89",
   "gender": "Female",
   "team": "One Love",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Melanie Ringel",
   "playerId": "8d96583d-0bc5-4bb8-be3e-320041c41843",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Terri Briggs",
   "playerId": "8dc50a96-2971-422c-aba4-b519ae2f2748",
   "gender": "Female",
   "team": "Picklr Exton",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Megan Reilly",
   "playerId": "9441733c-9352-4585-a0c9-c4510f4577b2",
   "gender": "Female",
   "team": "Pickleball Palace",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Ting Chen",
   "playerId": "9642a1bd-ed0a-4d65-9c6e-8f0c04721c75",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Heather Pascale",
   "playerId": "9d482306-b810-484f-832c-9c75a9b8b0e3",
   "gender": "Female",
   "team": "Picklr Exton",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Brianna Zenna",
   "playerId": "9d4be34a-de39-4590-991b-65f92f947482",
   "gender": "Female",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Indira Wojcik",
   "playerId": "a8ff9958-d91e-4e7f-a381-ec83440e8af8",
   "gender": "Female",
   "team": "LBF Pickleball",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Stella Ott",
   "playerId": "a9c9b8dc-e4b6-49b3-9ec3-de99246526fa",
   "gender": "Female",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Denise Teter",
   "playerId": "b1ad67fc-ade5-4907-b41e-30fa6af56d57",
   "gender": "Female",
   "team": "Picklr Exton",
   "isCaptain": true,
   "outsideSub": true
  },
  {
   "name": "Donna Shabinaw",
   "playerId": "b76b0425-e8ac-48b3-aa4e-cbb462179fbe",
   "gender": "Female",
   "team": "Game On New Jersey",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Teresa Carr",
   "playerId": "b84f31ed-afcf-4045-b351-8ece85cdeb26",
   "gender": "Female",
   "team": "LBF Pickleball",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Mayra Howell",
   "playerId": "bd0da073-ae07-43de-a816-30f00657b911",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Shirley Lim",
   "playerId": "bdc3fa9a-c860-4629-a4c5-e7ec577239b2",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Sydney Cook",
   "playerId": "c1cc85d3-6696-4c68-9c7f-9c00a5c98b0a",
   "gender": "Female",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Yixin Zhang",
   "playerId": "c3269fb3-7596-4050-bf8d-d48cdcb9f1b5",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Michelle Gemellaro",
   "playerId": "c88d4242-d33b-43dc-9b08-cbbe8664129b",
   "gender": "Female",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jane Richter",
   "playerId": "cecef5ab-4ecb-4d96-a84f-0e441f5fb284",
   "gender": "Female",
   "team": "Pickleball Kingdom Watchung",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Nicole Grembowitz",
   "playerId": "d32b7638-9d7c-47bd-8a4c-cbdb45047822",
   "gender": "Female",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jenny Lin",
   "playerId": "d45c0c05-5f76-4025-a4e6-8442591e88ab",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Linda Vilaikeo",
   "playerId": "d6387c1c-d4a1-437d-86c1-da6c66811b1d",
   "gender": "Female",
   "team": "Game On New Jersey",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Clare Protheroe",
   "playerId": "d7d4fc09-6b5b-439c-bcfc-22823840b65c",
   "gender": "Female",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Lynn Man",
   "playerId": "ddc1b334-60e8-4b44-b684-4c6fc4b98098",
   "gender": "Female",
   "team": "Pickleball Kingdom Hamilton",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jessica Larson",
   "playerId": "e75bf284-b019-4a44-90ab-c4ca8c536a93",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jemma Bucks",
   "playerId": "f0acebf7-62fd-455a-9fa4-c5ca589fc1b5",
   "gender": "Female",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Neelima Prasad",
   "playerId": "f1d4abde-55f8-402b-8a22-461264c2229d",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Rosellen Perlowitz",
   "playerId": "f1f4f950-e704-48f2-bd4f-b9c6ccf797bf",
   "gender": "Female",
   "team": "Open Play",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Lindsay Mcnally",
   "playerId": "f7dcea40-d43e-42df-80c3-e2451e6065f5",
   "gender": "Female",
   "team": "One Love",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Ginger Evans",
   "playerId": "f9ea65b5-8f59-4c04-89b0-69ca9429c325",
   "gender": "Female",
   "team": "ACE Moorestown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Kellie Roshak",
   "playerId": "fd9c829a-50de-40a1-8342-7a6afe0fc7b4",
   "gender": "Female",
   "team": "Game On New Jersey",
   "isCaptain": false,
   "outsideSub": true
  }
 ],
 "meta": {
  "matchesPlayed": 20,
  "provisionalMatches": 0,
  "weeks": "1-2",
  "totalPlayers": 292,
  "ratingHistoryWeeks": [
   {
    "week": 1,
    "label": "1",
    "seq": 0
   },
   {
    "week": 2,
    "label": "2",
    "seq": 1
   }
  ],
  "divisionSlug": "460d2b26",
  "hasPlayoffs": false,
  "typicalDay": "Sundays",
  "ratingStart": {
   "from": {
    "slug": "2026-fall",
    "label": "Fall 2026"
   },
   "dupr": true
  },
  "detailFile": "compiled/detail-460d2b26.js",
  "clubName": "",
  "divisionName": "3.0 Womens",
  "leagueType": "travel",
  "seasonSlug": "2026-winter",
  "seasonLabel": "Winter 2026",
  "seasonStatus": "archived",
  "singleGender": "Female",
  "podCount": 2,
  "podNames": [
   "Southeast / Southwest",
   "Northeast / Northwest"
  ],
  "podSource": "api",
  "reportedPods": [
   "Northeast",
   "Northwest",
   "Southeast",
   "Southwest"
  ],
  "podMismatch": {
   "crossPodMatchups": 20,
   "totalMatchups": 100,
   "reported": {
    "Southwest": [
     "ACE Moorestown",
     "Pickle House",
     "Pickleball Kingdom Hamilton",
     "PKLD",
     "Players Courtyard"
    ],
    "Northwest": [
     "Flemington",
     "Montville",
     "Open Play",
     "Pickleball Kingdom Hillsborough",
     "Pickleball Palace"
    ],
    "Southeast": [
     "Ballers Philly",
     "Dill Dinkers Hatboro",
     "Dill Dinkers Newport",
     "Forward",
     "Picklr Exton"
    ],
    "Northeast": [
     "Game On New Jersey",
     "Jersey Pickleball Club",
     "LBF Pickleball",
     "One Love",
     "Pickleball Kingdom Watchung"
    ]
   },
   "schedule": {
    "Pod 1": [
     "ACE Moorestown",
     "Ballers Philly",
     "Dill Dinkers Hatboro",
     "Dill Dinkers Newport",
     "Forward",
     "Pickle House",
     "Pickleball Kingdom Hamilton",
     "Picklr Exton",
     "PKLD",
     "Players Courtyard"
    ],
    "Pod 2": [
     "Flemington",
     "Game On New Jersey",
     "Jersey Pickleball Club",
     "LBF Pickleball",
     "Montville",
     "One Love",
     "Open Play",
     "Pickleball Kingdom Hillsborough",
     "Pickleball Kingdom Watchung",
     "Pickleball Palace"
    ]
   }
  }
 }
};
  DATA.meta.asOf = "2026-12-27T16:19:43.283Z";
  window.DATA = DATA;
  window.CPL_DATASETS = window.CPL_DATASETS || {};
  window.CPL_DATASETS["460d2b26"] = DATA;
})();
