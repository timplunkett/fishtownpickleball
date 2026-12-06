(function () {
  const DATA = {
 "players": [
  {
   "name": "Filomena Rega",
   "gender": "Female",
   "team": "PKLD",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 8,
   "losses": 0,
   "pointsWon": 168,
   "totalPointsAgainst": 92,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 76,
   "ppg": 21,
   "leagueRank": 75,
   "rating": 2,
   "ratingGames": 8,
   "confidence": 65,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -3.4,
   "playerId": "b466c6a0-1ec9-4148-819b-972cc37ca5ec"
  },
  {
   "name": "Rebecca Printz",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 7,
   "losses": 0,
   "pointsWon": 147,
   "totalPointsAgainst": 78,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 69,
   "ppg": 21,
   "leagueRank": 81,
   "rating": 1.3,
   "ratingGames": 7,
   "confidence": 57,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -3.4,
   "playerId": "870b1163-513e-4625-af47-e154f02dacbc"
  },
  {
   "name": "Vanessa Tortorice",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 5,
   "losses": 0,
   "pointsWon": 105,
   "totalPointsAgainst": 55,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 50,
   "ppg": 21,
   "leagueRank": 82,
   "rating": -0.3,
   "ratingGames": 5,
   "confidence": 53,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -4.5,
   "playerId": "818811e5-0eb6-4611-8ac3-f65c10316305"
  },
  {
   "name": "Sonu Munshi",
   "gender": "Female",
   "team": "Montville",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 5,
   "losses": 0,
   "pointsWon": 105,
   "totalPointsAgainst": 85,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 0,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 20,
   "ppg": 21,
   "leagueRank": 80,
   "rating": 2.2,
   "ratingGames": 5,
   "confidence": 54,
   "strengthOfPartners": 2.5,
   "strengthOfOpponents": 1.3,
   "playerId": "ba9daa05-9d48-4c05-bd86-cf7314cf243e"
  },
  {
   "name": "Ronnie Kostak",
   "gender": "Female",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 19,
   "losses": 1,
   "pointsWon": 418,
   "totalPointsAgainst": 285,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 19,
   "genderLosses": 1,
   "clutchWins": 5,
   "clutchLosses": 1,
   "winPct": 95,
   "diff": 133,
   "ppg": 20.9,
   "leagueRank": 32,
   "rating": 4.9,
   "ratingGames": 36,
   "confidence": 87,
   "strengthOfPartners": 4.9,
   "strengthOfOpponents": 1.9,
   "playerId": "1a34ae87-9a09-4766-bdeb-dc8638846f24"
  },
  {
   "name": "Sarah Law",
   "gender": "Female",
   "team": "Montville",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 25,
   "wins": 23,
   "losses": 2,
   "pointsWon": 520,
   "totalPointsAgainst": 298,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 23,
   "genderLosses": 2,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 92,
   "diff": 222,
   "ppg": 20.8,
   "leagueRank": 13,
   "rating": 6.5,
   "ratingGames": 44,
   "confidence": 89,
   "strengthOfPartners": 3,
   "strengthOfOpponents": 1.4,
   "playerId": "b0666637-423b-42ed-b2a4-02a6d12164c2"
  },
  {
   "name": "Maria Borges",
   "gender": "Female",
   "team": "Montville",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 28,
   "wins": 25,
   "losses": 3,
   "pointsWon": 576,
   "totalPointsAgainst": 393,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 25,
   "genderLosses": 3,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 89.3,
   "diff": 183,
   "ppg": 20.6,
   "leagueRank": 4,
   "rating": 2.1,
   "ratingGames": 35,
   "confidence": 88,
   "strengthOfPartners": 2.1,
   "strengthOfOpponents": -0.7,
   "playerId": "6bb662c7-ff1f-44b2-ad03-07a4c87eb51a"
  },
  {
   "name": "Sally Webb",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 42,
   "wins": 36,
   "losses": 6,
   "pointsWon": 865,
   "totalPointsAgainst": 618,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 36,
   "genderLosses": 6,
   "clutchWins": 5,
   "clutchLosses": 4,
   "winPct": 85.7,
   "diff": 247,
   "ppg": 20.6,
   "leagueRank": 1,
   "rating": 3.6,
   "ratingGames": 50,
   "confidence": 91,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": 0.4,
   "playerId": "3f572d6d-ebf9-407f-a3e0-999a7b995802"
  },
  {
   "name": "Nicole Tarallo",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 15,
   "losses": 3,
   "pointsWon": 365,
   "totalPointsAgainst": 235,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 15,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 130,
   "ppg": 20.3,
   "leagueRank": 61,
   "rating": 2.4,
   "ratingGames": 18,
   "confidence": 80,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -2.3,
   "playerId": "d16138ba-5e8f-4f9e-9464-478ba4320c11"
  },
  {
   "name": "Marie Chen",
   "gender": "Female",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 15,
   "losses": 3,
   "pointsWon": 369,
   "totalPointsAgainst": 279,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 15,
   "genderLosses": 3,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 83.3,
   "diff": 90,
   "ppg": 20.5,
   "leagueRank": 57,
   "rating": 5.7,
   "ratingGames": 32,
   "confidence": 87,
   "strengthOfPartners": 2.8,
   "strengthOfOpponents": 1.6,
   "playerId": "66df26d7-8f8c-44ee-8294-7501f7ce0760"
  },
  {
   "name": "Kelly Lopinto",
   "gender": "Female",
   "team": "Montville",
   "matches": 5,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 29,
   "wins": 24,
   "losses": 5,
   "pointsWon": 596,
   "totalPointsAgainst": 435,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 24,
   "genderLosses": 5,
   "clutchWins": 4,
   "clutchLosses": 4,
   "winPct": 82.8,
   "diff": 161,
   "ppg": 20.6,
   "leagueRank": 17,
   "rating": 2.7,
   "ratingGames": 48,
   "confidence": 91,
   "strengthOfPartners": 3.3,
   "strengthOfOpponents": 0.7,
   "playerId": "8a1482a3-791c-4ec9-9fae-f9f4f9820296"
  },
  {
   "name": "Shanasia Bagnol",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 27,
   "wins": 22,
   "losses": 5,
   "pointsWon": 546,
   "totalPointsAgainst": 425,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 22,
   "genderLosses": 5,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 81.5,
   "diff": 121,
   "ppg": 20.2,
   "leagueRank": 24,
   "rating": 3.9,
   "ratingGames": 34,
   "confidence": 87,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": 1.4,
   "playerId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07"
  },
  {
   "name": "Kimberley Levins",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 68,
   "wins": 55,
   "losses": 13,
   "pointsWon": 1385,
   "totalPointsAgainst": 987,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 55,
   "genderLosses": 13,
   "clutchWins": 13,
   "clutchLosses": 7,
   "winPct": 80.9,
   "diff": 398,
   "ppg": 20.4,
   "leagueRank": 2,
   "rating": 3.7,
   "ratingGames": 74,
   "confidence": 93,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": -0.2,
   "playerId": "c132bfd5-ae12-478d-86bc-e483f85cb26a"
  },
  {
   "name": "Monika Torbus",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 68,
   "wins": 55,
   "losses": 13,
   "pointsWon": 1378,
   "totalPointsAgainst": 1063,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 55,
   "genderLosses": 13,
   "clutchWins": 12,
   "clutchLosses": 6,
   "winPct": 80.9,
   "diff": 315,
   "ppg": 20.3,
   "leagueRank": 3,
   "rating": 3.7,
   "ratingGames": 68,
   "confidence": 93,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.1,
   "playerId": "8f56fb31-09f6-4c12-aa46-6b2f56433f3d"
  },
  {
   "name": "Johanna Kreilick",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 26,
   "wins": 21,
   "losses": 5,
   "pointsWon": 521,
   "totalPointsAgainst": 419,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 21,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 80.8,
   "diff": 102,
   "ppg": 20,
   "leagueRank": 25,
   "rating": 5.3,
   "ratingGames": 33,
   "confidence": 87,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 2.1,
   "playerId": "ccd0807d-67ac-4dbc-a7c7-4b4df3dea598"
  },
  {
   "name": "Susana Palumbo",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 36,
   "wins": 29,
   "losses": 7,
   "pointsWon": 726,
   "totalPointsAgainst": 537,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 29,
   "genderLosses": 7,
   "clutchWins": 6,
   "clutchLosses": 3,
   "winPct": 80.6,
   "diff": 189,
   "ppg": 20.2,
   "leagueRank": 8,
   "rating": 0.3,
   "ratingGames": 41,
   "confidence": 90,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": -1.3,
   "playerId": "fa88f51d-14cc-4f01-ace6-505565019abb"
  },
  {
   "name": "Debbie Pall",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 103,
   "totalPointsAgainst": 86,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 80,
   "diff": 17,
   "ppg": 20.6,
   "leagueRank": 108,
   "rating": 0,
   "ratingGames": 5,
   "confidence": 54,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -1,
   "playerId": "4fa43958-6eb0-4949-a48a-6f719f6b973f"
  },
  {
   "name": "Jeannine Calhoun",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 67,
   "wins": 53,
   "losses": 14,
   "pointsWon": 1348,
   "totalPointsAgainst": 1039,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 53,
   "genderLosses": 14,
   "clutchWins": 7,
   "clutchLosses": 5,
   "winPct": 79.1,
   "diff": 309,
   "ppg": 20.1,
   "leagueRank": 5,
   "rating": 3.2,
   "ratingGames": 68,
   "confidence": 93,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": 0.3,
   "playerId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc"
  },
  {
   "name": "Julia Hollman",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 84,
   "wins": 66,
   "losses": 18,
   "pointsWon": 1669,
   "totalPointsAgainst": 1295,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 66,
   "genderLosses": 18,
   "clutchWins": 12,
   "clutchLosses": 7,
   "winPct": 78.6,
   "diff": 374,
   "ppg": 19.9,
   "leagueRank": 9,
   "rating": 3.7,
   "ratingGames": 90,
   "confidence": 95,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.9,
   "playerId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f"
  },
  {
   "name": "Vilayvanh Sysounthone",
   "gender": "Female",
   "team": "Montville",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 72,
   "wins": 56,
   "losses": 16,
   "pointsWon": 1447,
   "totalPointsAgainst": 1131,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 56,
   "genderLosses": 16,
   "clutchWins": 6,
   "clutchLosses": 6,
   "winPct": 77.8,
   "diff": 316,
   "ppg": 20.1,
   "leagueRank": 11,
   "rating": 4,
   "ratingGames": 91,
   "confidence": 94,
   "strengthOfPartners": 2.3,
   "strengthOfOpponents": 1,
   "playerId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b"
  },
  {
   "name": "Amanda Collins",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 9,
   "wins": 7,
   "losses": 2,
   "pointsWon": 178,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 77.8,
   "diff": 52,
   "ppg": 19.8,
   "leagueRank": 109,
   "rating": 0.8,
   "ratingGames": 9,
   "confidence": 67,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -1.8,
   "playerId": "2a59237c-117d-426c-b266-1b968c1a56c0"
  },
  {
   "name": "Tammy Dragon",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 75,
   "wins": 58,
   "losses": 17,
   "pointsWon": 1489,
   "totalPointsAgainst": 1091,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 58,
   "genderLosses": 17,
   "clutchWins": 9,
   "clutchLosses": 7,
   "winPct": 77.3,
   "diff": 398,
   "ppg": 19.9,
   "leagueRank": 7,
   "rating": 4.3,
   "ratingGames": 83,
   "confidence": 94,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.8,
   "playerId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "name": "Janine Thompson",
   "gender": "Female",
   "team": "Montville",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 57,
   "wins": 44,
   "losses": 13,
   "pointsWon": 1131,
   "totalPointsAgainst": 853,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 44,
   "genderLosses": 13,
   "clutchWins": 6,
   "clutchLosses": 6,
   "winPct": 77.2,
   "diff": 278,
   "ppg": 19.8,
   "leagueRank": 12,
   "rating": 2.8,
   "ratingGames": 69,
   "confidence": 93,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": -0.1,
   "playerId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae"
  },
  {
   "name": "Ani Stone",
   "gender": "Female",
   "team": "Montville",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 35,
   "wins": 27,
   "losses": 8,
   "pointsWon": 705,
   "totalPointsAgainst": 547,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 27,
   "genderLosses": 8,
   "clutchWins": 6,
   "clutchLosses": 4,
   "winPct": 77.1,
   "diff": 158,
   "ppg": 20.1,
   "leagueRank": 6,
   "rating": 4.6,
   "ratingGames": 53,
   "confidence": 91,
   "strengthOfPartners": 3,
   "strengthOfOpponents": 1.8,
   "playerId": "13b0bf6b-9978-4ec3-bfa2-2ea173d47e56"
  },
  {
   "name": "Cheryl Brodsky",
   "gender": "Female",
   "team": "Montville",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 39,
   "wins": 30,
   "losses": 9,
   "pointsWon": 764,
   "totalPointsAgainst": 570,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 30,
   "genderLosses": 9,
   "clutchWins": 4,
   "clutchLosses": 4,
   "winPct": 76.9,
   "diff": 194,
   "ppg": 19.6,
   "leagueRank": 15,
   "rating": 1,
   "ratingGames": 42,
   "confidence": 88,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": -0.9,
   "playerId": "aca67666-3f71-498b-9ef7-c24729d89030"
  },
  {
   "name": "Jess Cox",
   "gender": "Female",
   "team": "Montville",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 59,
   "wins": 45,
   "losses": 14,
   "pointsWon": 1183,
   "totalPointsAgainst": 945,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 45,
   "genderLosses": 14,
   "clutchWins": 6,
   "clutchLosses": 7,
   "winPct": 76.3,
   "diff": 238,
   "ppg": 20.1,
   "leagueRank": 14,
   "rating": 2.5,
   "ratingGames": 71,
   "confidence": 93,
   "strengthOfPartners": 2.4,
   "strengthOfOpponents": 0.6,
   "playerId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "name": "Wendi Wolanske",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 59,
   "wins": 45,
   "losses": 14,
   "pointsWon": 1160,
   "totalPointsAgainst": 937,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 45,
   "genderLosses": 14,
   "clutchWins": 10,
   "clutchLosses": 5,
   "winPct": 76.3,
   "diff": 223,
   "ppg": 19.7,
   "leagueRank": 20,
   "rating": 1.2,
   "ratingGames": 65,
   "confidence": 93,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -0.3,
   "playerId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045"
  },
  {
   "name": "Rachel Levkov",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 75,
   "wins": 57,
   "losses": 18,
   "pointsWon": 1508,
   "totalPointsAgainst": 1151,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 57,
   "genderLosses": 18,
   "clutchWins": 9,
   "clutchLosses": 8,
   "winPct": 76,
   "diff": 357,
   "ppg": 20.1,
   "leagueRank": 10,
   "rating": 4.9,
   "ratingGames": 99,
   "confidence": 95,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 1.1,
   "playerId": "067afbd0-d803-4eb0-b467-3af2930f18af"
  },
  {
   "name": "Jeanmarie Farkouh",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 15,
   "losses": 5,
   "pointsWon": 399,
   "totalPointsAgainst": 328,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 15,
   "genderLosses": 5,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 75,
   "diff": 71,
   "ppg": 20,
   "leagueRank": 90,
   "rating": 0.1,
   "ratingGames": 20,
   "confidence": 82,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -1.3,
   "playerId": "24c2ba9d-4af9-41c8-9a2c-ad9631349481"
  },
  {
   "name": "Kathy Chisholm",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 9,
   "losses": 3,
   "pointsWon": 234,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 66,
   "ppg": 19.5,
   "leagueRank": 96,
   "rating": 1.5,
   "ratingGames": 12,
   "confidence": 71,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -1.3,
   "playerId": "cb9d90de-b0eb-41d0-a16c-241d3ffe53a0"
  },
  {
   "name": "Jaime Luongo",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 6,
   "losses": 2,
   "pointsWon": 155,
   "totalPointsAgainst": 121,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 34,
   "ppg": 19.4,
   "leagueRank": 116,
   "rating": -0.5,
   "ratingGames": 8,
   "confidence": 63,
   "strengthOfPartners": -1,
   "strengthOfOpponents": -3,
   "playerId": "27908231-74bb-4956-adc4-5429e16e55ea"
  },
  {
   "name": "Gina Faccone",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 78,
   "wins": 58,
   "losses": 20,
   "pointsWon": 1551,
   "totalPointsAgainst": 1260,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 58,
   "genderLosses": 20,
   "clutchWins": 9,
   "clutchLosses": 8,
   "winPct": 74.4,
   "diff": 291,
   "ppg": 19.9,
   "leagueRank": 18,
   "rating": 1.8,
   "ratingGames": 102,
   "confidence": 95,
   "strengthOfPartners": 2.1,
   "strengthOfOpponents": 0.7,
   "playerId": "9278b092-c3e6-4c05-a09a-998cbde410be"
  },
  {
   "name": "Theresa Corderi",
   "gender": "Female",
   "team": "Montville",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 35,
   "wins": 26,
   "losses": 9,
   "pointsWon": 701,
   "totalPointsAgainst": 575,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 26,
   "genderLosses": 9,
   "clutchWins": 8,
   "clutchLosses": 5,
   "winPct": 74.3,
   "diff": 126,
   "ppg": 20,
   "leagueRank": 21,
   "rating": 1,
   "ratingGames": 40,
   "confidence": 89,
   "strengthOfPartners": 2.2,
   "strengthOfOpponents": -0.1,
   "playerId": "5a35b4ac-7b94-48d4-bd8f-d9c327751821"
  },
  {
   "name": "Joanne Rim",
   "gender": "Female",
   "team": "Montville",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 66,
   "wins": 49,
   "losses": 17,
   "pointsWon": 1315,
   "totalPointsAgainst": 1071,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 49,
   "genderLosses": 17,
   "clutchWins": 7,
   "clutchLosses": 6,
   "winPct": 74.2,
   "diff": 244,
   "ppg": 19.9,
   "leagueRank": 19,
   "rating": 2.2,
   "ratingGames": 83,
   "confidence": 94,
   "strengthOfPartners": 3.4,
   "strengthOfOpponents": 1.1,
   "playerId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833"
  },
  {
   "name": "San Yang",
   "gender": "Female",
   "team": "Montville",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 38,
   "wins": 28,
   "losses": 10,
   "pointsWon": 749,
   "totalPointsAgainst": 557,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 28,
   "genderLosses": 10,
   "clutchWins": 5,
   "clutchLosses": 4,
   "winPct": 73.7,
   "diff": 192,
   "ppg": 19.7,
   "leagueRank": 16,
   "rating": 2.2,
   "ratingGames": 47,
   "confidence": 91,
   "strengthOfPartners": 2.2,
   "strengthOfOpponents": -0.1,
   "playerId": "ea172a5a-d930-4f15-af1d-d792c4bd37a8"
  },
  {
   "name": "Karen Waldon",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 72,
   "wins": 53,
   "losses": 19,
   "pointsWon": 1404,
   "totalPointsAgainst": 1202,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 53,
   "genderLosses": 19,
   "clutchWins": 16,
   "clutchLosses": 5,
   "winPct": 73.6,
   "diff": 202,
   "ppg": 19.5,
   "leagueRank": 27,
   "rating": 1.7,
   "ratingGames": 81,
   "confidence": 94,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.4,
   "playerId": "c9f10502-3413-4189-87c9-d05ec7accae3"
  },
  {
   "name": "Debi Mcdonald",
   "gender": "Female",
   "team": "Montville",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 52,
   "wins": 38,
   "losses": 14,
   "pointsWon": 1028,
   "totalPointsAgainst": 822,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 38,
   "genderLosses": 14,
   "clutchWins": 8,
   "clutchLosses": 5,
   "winPct": 73.1,
   "diff": 206,
   "ppg": 19.8,
   "leagueRank": 23,
   "rating": 1.6,
   "ratingGames": 52,
   "confidence": 90,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -0.6,
   "playerId": "9d83f1a4-547c-43e9-85b3-cb5fa8391bff"
  },
  {
   "name": "Amy Wondrack",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 66,
   "wins": 48,
   "losses": 18,
   "pointsWon": 1265,
   "totalPointsAgainst": 1082,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 48,
   "genderLosses": 18,
   "clutchWins": 10,
   "clutchLosses": 4,
   "winPct": 72.7,
   "diff": 183,
   "ppg": 19.2,
   "leagueRank": 30,
   "rating": 2.4,
   "ratingGames": 73,
   "confidence": 93,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.8,
   "playerId": "fa858fcb-0eed-4ab9-94ea-efec4132e791"
  },
  {
   "name": "Kathy Baker",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 79,
   "wins": 57,
   "losses": 22,
   "pointsWon": 1562,
   "totalPointsAgainst": 1250,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 57,
   "genderLosses": 22,
   "clutchWins": 13,
   "clutchLosses": 9,
   "winPct": 72.2,
   "diff": 312,
   "ppg": 19.8,
   "leagueRank": 22,
   "rating": 2.4,
   "ratingGames": 101,
   "confidence": 95,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.5,
   "playerId": "e84d93a0-c527-4a44-a896-ccc20d0ac474"
  },
  {
   "name": "Lynda Levan",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 68,
   "wins": 49,
   "losses": 19,
   "pointsWon": 1327,
   "totalPointsAgainst": 1158,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 49,
   "genderLosses": 19,
   "clutchWins": 11,
   "clutchLosses": 4,
   "winPct": 72.1,
   "diff": 169,
   "ppg": 19.5,
   "leagueRank": 35,
   "rating": 1.6,
   "ratingGames": 76,
   "confidence": 94,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.8,
   "playerId": "ca92ce54-a58c-4bf2-a49b-125be4b376ba"
  },
  {
   "name": "Darragh Odonnell",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 35,
   "wins": 25,
   "losses": 10,
   "pointsWon": 685,
   "totalPointsAgainst": 563,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 25,
   "genderLosses": 10,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 71.4,
   "diff": 122,
   "ppg": 19.6,
   "leagueRank": 31,
   "rating": 0.4,
   "ratingGames": 40,
   "confidence": 89,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -0.9,
   "playerId": "3e72d2ad-b218-4f3e-b362-4286543ac449"
  },
  {
   "name": "Ly Kim",
   "gender": "Female",
   "team": "Montville",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 55,
   "wins": 39,
   "losses": 16,
   "pointsWon": 1071,
   "totalPointsAgainst": 900,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 39,
   "genderLosses": 16,
   "clutchWins": 8,
   "clutchLosses": 7,
   "winPct": 70.9,
   "diff": 171,
   "ppg": 19.5,
   "leagueRank": 34,
   "rating": 1.7,
   "ratingGames": 63,
   "confidence": 92,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 0,
   "playerId": "749aa09d-25ff-4bd4-b7f1-e1253413a3e6"
  },
  {
   "name": "Janice Aliberti",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 72,
   "wins": 51,
   "losses": 21,
   "pointsWon": 1438,
   "totalPointsAgainst": 1226,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 51,
   "genderLosses": 21,
   "clutchWins": 15,
   "clutchLosses": 11,
   "winPct": 70.8,
   "diff": 212,
   "ppg": 20,
   "leagueRank": 26,
   "rating": 2.7,
   "ratingGames": 80,
   "confidence": 94,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 1.2,
   "playerId": "078bc1a3-2897-4dc0-ae17-26b349108047"
  },
  {
   "name": "Annette Marsh",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 61,
   "wins": 43,
   "losses": 18,
   "pointsWon": 1174,
   "totalPointsAgainst": 1031,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 43,
   "genderLosses": 18,
   "clutchWins": 9,
   "clutchLosses": 6,
   "winPct": 70.5,
   "diff": 143,
   "ppg": 19.2,
   "leagueRank": 40,
   "rating": 0.5,
   "ratingGames": 68,
   "confidence": 93,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.4,
   "playerId": "5db7fb50-d1a1-4c3f-8d61-34ca1947300c"
  },
  {
   "name": "Meghan Klein",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 59,
   "wins": 41,
   "losses": 18,
   "pointsWon": 1165,
   "totalPointsAgainst": 973,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 41,
   "genderLosses": 18,
   "clutchWins": 12,
   "clutchLosses": 9,
   "winPct": 69.5,
   "diff": 192,
   "ppg": 19.7,
   "leagueRank": 28,
   "rating": 2.9,
   "ratingGames": 59,
   "confidence": 92,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.5,
   "playerId": "0b21bd3b-0ab8-4dc8-9b09-5c47b57d5909"
  },
  {
   "name": "Maureen Dazzo",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 65,
   "wins": 45,
   "losses": 20,
   "pointsWon": 1275,
   "totalPointsAgainst": 1080,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 45,
   "genderLosses": 20,
   "clutchWins": 9,
   "clutchLosses": 10,
   "winPct": 69.2,
   "diff": 195,
   "ppg": 19.6,
   "leagueRank": 37,
   "rating": 1,
   "ratingGames": 73,
   "confidence": 93,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.3,
   "playerId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0"
  },
  {
   "name": "Vera Wong",
   "gender": "Female",
   "team": "Montville",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 32,
   "wins": 22,
   "losses": 10,
   "pointsWon": 625,
   "totalPointsAgainst": 502,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 22,
   "genderLosses": 10,
   "clutchWins": 6,
   "clutchLosses": 3,
   "winPct": 68.8,
   "diff": 123,
   "ppg": 19.5,
   "leagueRank": 36,
   "rating": 0.1,
   "ratingGames": 32,
   "confidence": 87,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": -1,
   "playerId": "09ff18df-a4f9-4af7-808b-d8ceca5d1c57"
  },
  {
   "name": "Stephanie Ho",
   "gender": "Female",
   "team": "PKLD",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 11,
   "losses": 5,
   "pointsWon": 301,
   "totalPointsAgainst": 263,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 68.8,
   "diff": 38,
   "ppg": 18.8,
   "leagueRank": 97,
   "rating": 3.6,
   "ratingGames": 16,
   "confidence": 76,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 1.5,
   "playerId": "815aa4ab-dc28-4202-bd71-c0209705cf1a"
  },
  {
   "name": "Elizabeth Biehl",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 69,
   "wins": 47,
   "losses": 22,
   "pointsWon": 1360,
   "totalPointsAgainst": 1126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 47,
   "genderLosses": 22,
   "clutchWins": 10,
   "clutchLosses": 11,
   "winPct": 68.1,
   "diff": 234,
   "ppg": 19.7,
   "leagueRank": 33,
   "rating": 2.5,
   "ratingGames": 77,
   "confidence": 94,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.9,
   "playerId": "a10029d9-c75f-4a33-98cd-6173faa99ddc"
  },
  {
   "name": "Nancy Cook",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 71,
   "wins": 48,
   "losses": 23,
   "pointsWon": 1360,
   "totalPointsAgainst": 1187,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 48,
   "genderLosses": 23,
   "clutchWins": 13,
   "clutchLosses": 7,
   "winPct": 67.6,
   "diff": 173,
   "ppg": 19.2,
   "leagueRank": 45,
   "rating": 0.6,
   "ratingGames": 78,
   "confidence": 94,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0,
   "playerId": "c3649296-108a-4a74-ad2a-e045d2fdee4c"
  },
  {
   "name": "Angie Ratkowitz",
   "gender": "Female",
   "team": "Montville",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 40,
   "wins": 27,
   "losses": 13,
   "pointsWon": 794,
   "totalPointsAgainst": 625,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 27,
   "genderLosses": 13,
   "clutchWins": 6,
   "clutchLosses": 6,
   "winPct": 67.5,
   "diff": 169,
   "ppg": 19.9,
   "leagueRank": 29,
   "rating": 0.4,
   "ratingGames": 40,
   "confidence": 89,
   "strengthOfPartners": 2,
   "strengthOfOpponents": -0.9,
   "playerId": "2912d9de-09e7-4b21-b93e-ae84f2f8fe93"
  },
  {
   "name": "Deborah Muschio",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 46,
   "wins": 31,
   "losses": 15,
   "pointsWon": 883,
   "totalPointsAgainst": 773,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 31,
   "genderLosses": 15,
   "clutchWins": 7,
   "clutchLosses": 4,
   "winPct": 67.4,
   "diff": 110,
   "ppg": 19.2,
   "leagueRank": 42,
   "rating": 1.8,
   "ratingGames": 51,
   "confidence": 91,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.4,
   "playerId": "cc2a9e08-b163-4553-856f-c20895cb9930"
  },
  {
   "name": "Kathleen Nitti",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 72,
   "wins": 48,
   "losses": 24,
   "pointsWon": 1400,
   "totalPointsAgainst": 1207,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 48,
   "genderLosses": 24,
   "clutchWins": 11,
   "clutchLosses": 7,
   "winPct": 66.7,
   "diff": 193,
   "ppg": 19.4,
   "leagueRank": 39,
   "rating": 2.2,
   "ratingGames": 96,
   "confidence": 95,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.8,
   "playerId": "e6d3fe0a-88ab-4a56-8461-fc162ab5d308"
  },
  {
   "name": "Rachel Baluyot",
   "gender": "Female",
   "team": "Montville",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 30,
   "wins": 20,
   "losses": 10,
   "pointsWon": 593,
   "totalPointsAgainst": 491,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 20,
   "genderLosses": 10,
   "clutchWins": 4,
   "clutchLosses": 6,
   "winPct": 66.7,
   "diff": 102,
   "ppg": 19.8,
   "leagueRank": 60,
   "rating": -0.2,
   "ratingGames": 30,
   "confidence": 86,
   "strengthOfPartners": 2.3,
   "strengthOfOpponents": -0.6,
   "playerId": "5e265a90-558b-4564-acd8-f358bab162a9"
  },
  {
   "name": "Laura Govan",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 10,
   "losses": 5,
   "pointsWon": 284,
   "totalPointsAgainst": 251,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 66.7,
   "diff": 33,
   "ppg": 18.9,
   "leagueRank": 111,
   "rating": 2.7,
   "ratingGames": 15,
   "confidence": 77,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 1.5,
   "playerId": "110b981a-77ae-42b0-8200-4e30e9ce157a"
  },
  {
   "name": "Jill Collins",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 116,
   "totalPointsAgainst": 100,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 16,
   "ppg": 19.3,
   "leagueRank": 119,
   "rating": 3.1,
   "ratingGames": 6,
   "confidence": 58,
   "strengthOfPartners": 2.3,
   "strengthOfOpponents": 2.4,
   "playerId": "c6f2f563-b1ea-41c3-bb5a-745e45f78cc6"
  },
  {
   "name": "Tina Cros",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 47,
   "wins": 31,
   "losses": 16,
   "pointsWon": 883,
   "totalPointsAgainst": 733,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 31,
   "genderLosses": 16,
   "clutchWins": 6,
   "clutchLosses": 3,
   "winPct": 66,
   "diff": 150,
   "ppg": 18.8,
   "leagueRank": 44,
   "rating": 1.4,
   "ratingGames": 52,
   "confidence": 91,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": 0.2,
   "playerId": "56a497f1-828c-4bec-ad2f-1ed1add39788"
  },
  {
   "name": "Sheila Curran",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 50,
   "wins": 33,
   "losses": 17,
   "pointsWon": 942,
   "totalPointsAgainst": 834,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 33,
   "genderLosses": 17,
   "clutchWins": 7,
   "clutchLosses": 3,
   "winPct": 66,
   "diff": 108,
   "ppg": 18.8,
   "leagueRank": 51,
   "rating": -0.4,
   "ratingGames": 56,
   "confidence": 92,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.1,
   "playerId": "bbb3cbbd-edc3-4fa6-adef-800076f97402"
  },
  {
   "name": "Virginia Kenny",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 41,
   "wins": 27,
   "losses": 14,
   "pointsWon": 808,
   "totalPointsAgainst": 709,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 27,
   "genderLosses": 14,
   "clutchWins": 6,
   "clutchLosses": 5,
   "winPct": 65.9,
   "diff": 99,
   "ppg": 19.7,
   "leagueRank": 41,
   "rating": 1.1,
   "ratingGames": 46,
   "confidence": 90,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.1,
   "playerId": "92deb15a-86c4-4f82-8e0e-d95f7bb6cb68"
  },
  {
   "name": "Sushma Rayapudi",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 70,
   "wins": 46,
   "losses": 24,
   "pointsWon": 1340,
   "totalPointsAgainst": 1135,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 46,
   "genderLosses": 24,
   "clutchWins": 8,
   "clutchLosses": 5,
   "winPct": 65.7,
   "diff": 205,
   "ppg": 19.1,
   "leagueRank": 38,
   "rating": 3.7,
   "ratingGames": 70,
   "confidence": 93,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.5,
   "playerId": "ea658d89-a540-405d-9819-9c98a0484f60"
  },
  {
   "name": "Corinne Palma",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 48,
   "wins": 31,
   "losses": 17,
   "pointsWon": 914,
   "totalPointsAgainst": 823,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 31,
   "genderLosses": 17,
   "clutchWins": 8,
   "clutchLosses": 6,
   "winPct": 64.6,
   "diff": 91,
   "ppg": 19,
   "leagueRank": 49,
   "rating": 0.8,
   "ratingGames": 53,
   "confidence": 91,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.6,
   "playerId": "84dfc5ee-8326-4420-8d93-6a7ae1b81e15"
  },
  {
   "name": "Kelly Bowers",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 84,
   "wins": 54,
   "losses": 30,
   "pointsWon": 1627,
   "totalPointsAgainst": 1398,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 54,
   "genderLosses": 30,
   "clutchWins": 8,
   "clutchLosses": 13,
   "winPct": 64.3,
   "diff": 229,
   "ppg": 19.4,
   "leagueRank": 43,
   "rating": 2.2,
   "ratingGames": 92,
   "confidence": 95,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.7,
   "playerId": "25c2cf33-ede0-4610-85d6-e08cddc05484"
  },
  {
   "name": "Grace Brennan",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 50,
   "wins": 32,
   "losses": 18,
   "pointsWon": 949,
   "totalPointsAgainst": 884,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 32,
   "genderLosses": 18,
   "clutchWins": 14,
   "clutchLosses": 4,
   "winPct": 64,
   "diff": 65,
   "ppg": 19,
   "leagueRank": 55,
   "rating": 0,
   "ratingGames": 57,
   "confidence": 92,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.3,
   "playerId": "15778391-96b7-4888-9d08-d63b96e104ca"
  },
  {
   "name": "Kathy Hemphill",
   "gender": "Female",
   "team": "PKLD",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 7,
   "losses": 4,
   "pointsWon": 211,
   "totalPointsAgainst": 200,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 63.6,
   "diff": 11,
   "ppg": 19.2,
   "leagueRank": 121,
   "rating": -1,
   "ratingGames": 11,
   "confidence": 71,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -1.6,
   "playerId": "4fb3622b-f66a-4788-bed9-a9dfc0814b5e"
  },
  {
   "name": "Marian Kingston",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 57,
   "wins": 36,
   "losses": 21,
   "pointsWon": 1096,
   "totalPointsAgainst": 1012,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 36,
   "genderLosses": 21,
   "clutchWins": 11,
   "clutchLosses": 9,
   "winPct": 63.2,
   "diff": 84,
   "ppg": 19.2,
   "leagueRank": 50,
   "rating": 2.1,
   "ratingGames": 75,
   "confidence": 94,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 1,
   "playerId": "0e5a80ef-a9db-4089-841d-f3083efff2a6"
  },
  {
   "name": "Susan Goeckeler",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 12,
   "losses": 7,
   "pointsWon": 361,
   "totalPointsAgainst": 319,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 63.2,
   "diff": 42,
   "ppg": 19,
   "leagueRank": 67,
   "rating": 3.2,
   "ratingGames": 19,
   "confidence": 81,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 1.7,
   "playerId": "201e264e-23da-435d-a4b5-0fea908d1098"
  },
  {
   "name": "Brittany Messing",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 65,
   "wins": 41,
   "losses": 24,
   "pointsWon": 1233,
   "totalPointsAgainst": 1085,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 41,
   "genderLosses": 24,
   "clutchWins": 5,
   "clutchLosses": 6,
   "winPct": 63.1,
   "diff": 148,
   "ppg": 19,
   "leagueRank": 48,
   "rating": 1.7,
   "ratingGames": 87,
   "confidence": 94,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.7,
   "playerId": "233811c2-7a6f-48f1-beb9-35c581eaf9d5"
  },
  {
   "name": "Paula Cushing",
   "gender": "Female",
   "team": "PKLD",
   "matches": 13,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 102,
   "wins": 64,
   "losses": 38,
   "pointsWon": 1939,
   "totalPointsAgainst": 1693,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 64,
   "genderLosses": 38,
   "clutchWins": 14,
   "clutchLosses": 12,
   "winPct": 62.7,
   "diff": 246,
   "ppg": 19,
   "leagueRank": 46,
   "rating": 2.5,
   "ratingGames": 110,
   "confidence": 95,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.4,
   "playerId": "f8a42c6f-43b2-4769-b0ed-a1d648353e04"
  },
  {
   "name": "Josephine Catanzaro",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 10,
   "losses": 6,
   "pointsWon": 302,
   "totalPointsAgainst": 278,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 62.5,
   "diff": 24,
   "ppg": 18.9,
   "leagueRank": 110,
   "rating": -0.1,
   "ratingGames": 16,
   "confidence": 77,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": -1.5,
   "playerId": "1bdd162f-17d6-43a3-bbbc-f7ad3337908a"
  },
  {
   "name": "Charlene De Lara",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 161,
   "totalPointsAgainst": 146,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 62.5,
   "diff": 15,
   "ppg": 20.1,
   "leagueRank": 124,
   "rating": 1.6,
   "ratingGames": 8,
   "confidence": 63,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0,
   "playerId": "16f9fddd-e9cd-4e65-9090-2764c44fc74a"
  },
  {
   "name": "Marie Walsh Mccarty",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 53,
   "wins": 33,
   "losses": 20,
   "pointsWon": 994,
   "totalPointsAgainst": 884,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 33,
   "genderLosses": 20,
   "clutchWins": 11,
   "clutchLosses": 5,
   "winPct": 62.3,
   "diff": 110,
   "ppg": 18.8,
   "leagueRank": 54,
   "rating": -0.6,
   "ratingGames": 67,
   "confidence": 93,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": -0.2,
   "playerId": "f7f80e1e-cebe-432b-9862-1120daaba26e"
  },
  {
   "name": "Melissa Mcconnell",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 55,
   "wins": 34,
   "losses": 21,
   "pointsWon": 1072,
   "totalPointsAgainst": 908,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 34,
   "genderLosses": 21,
   "clutchWins": 5,
   "clutchLosses": 7,
   "winPct": 61.8,
   "diff": 164,
   "ppg": 19.5,
   "leagueRank": 47,
   "rating": 0.7,
   "ratingGames": 55,
   "confidence": 91,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.6,
   "playerId": "16e36ab6-5591-4a2f-97cf-23be0e69c5ef"
  },
  {
   "name": "Chiti Joshi",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 26,
   "wins": 16,
   "losses": 10,
   "pointsWon": 496,
   "totalPointsAgainst": 459,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 16,
   "genderLosses": 10,
   "clutchWins": 5,
   "clutchLosses": 5,
   "winPct": 61.5,
   "diff": 37,
   "ppg": 19.1,
   "leagueRank": 85,
   "rating": 0.2,
   "ratingGames": 26,
   "confidence": 85,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.6,
   "playerId": "86d3ef72-f614-40a4-994d-836a87d21e9e"
  },
  {
   "name": "Sara Mizrahi",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 11,
   "losses": 7,
   "pointsWon": 348,
   "totalPointsAgainst": 305,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 61.1,
   "diff": 43,
   "ppg": 19.3,
   "leagueRank": 104,
   "rating": 2.7,
   "ratingGames": 18,
   "confidence": 80,
   "strengthOfPartners": 2.6,
   "strengthOfOpponents": 1.7,
   "playerId": "c190d722-7f9c-49a7-88ae-cbba5f19e7d0"
  },
  {
   "name": "Peggy Matzen",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 76,
   "wins": 46,
   "losses": 30,
   "pointsWon": 1420,
   "totalPointsAgainst": 1330,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 46,
   "genderLosses": 30,
   "clutchWins": 11,
   "clutchLosses": 7,
   "winPct": 60.5,
   "diff": 90,
   "ppg": 18.7,
   "leagueRank": 68,
   "rating": -2,
   "ratingGames": 82,
   "confidence": 94,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": -0.7,
   "playerId": "d64631c2-5086-4d28-b93e-26c8661af87b"
  },
  {
   "name": "Jo Marie Holzhammer",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 43,
   "wins": 26,
   "losses": 17,
   "pointsWon": 828,
   "totalPointsAgainst": 762,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 26,
   "genderLosses": 17,
   "clutchWins": 8,
   "clutchLosses": 9,
   "winPct": 60.5,
   "diff": 66,
   "ppg": 19.3,
   "leagueRank": 52,
   "rating": 2.9,
   "ratingGames": 43,
   "confidence": 90,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 1.3,
   "playerId": "f4af59de-c7a2-4aa4-a3db-1e3856181ffe"
  },
  {
   "name": "Marianne Rosato",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 68,
   "wins": 41,
   "losses": 27,
   "pointsWon": 1266,
   "totalPointsAgainst": 1144,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 41,
   "genderLosses": 27,
   "clutchWins": 5,
   "clutchLosses": 5,
   "winPct": 60.3,
   "diff": 122,
   "ppg": 18.6,
   "leagueRank": 64,
   "rating": -0.8,
   "ratingGames": 68,
   "confidence": 93,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": -0.5,
   "playerId": "c6fa0543-ddb2-46bf-83dc-f08f731c3eb3"
  },
  {
   "name": "Julie Biondi",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 6,
   "losses": 4,
   "pointsWon": 185,
   "totalPointsAgainst": 171,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 60,
   "diff": 14,
   "ppg": 18.5,
   "leagueRank": 134,
   "rating": 0.4,
   "ratingGames": 10,
   "confidence": 69,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.5,
   "playerId": "35120cea-4ea8-48aa-aac2-e896e704a043"
  },
  {
   "name": "Amanda Gardiner",
   "gender": "Female",
   "team": "Montville",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 101,
   "totalPointsAgainst": 94,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 60,
   "diff": 7,
   "ppg": 20.2,
   "leagueRank": 125,
   "rating": 1.7,
   "ratingGames": 5,
   "confidence": 53,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 1.6,
   "playerId": "5fe0b62e-e4be-4dc3-9f9c-46123a17f754"
  },
  {
   "name": "Jessica Wormeck",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 86,
   "wins": 51,
   "losses": 35,
   "pointsWon": 1648,
   "totalPointsAgainst": 1475,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 51,
   "genderLosses": 35,
   "clutchWins": 12,
   "clutchLosses": 12,
   "winPct": 59.3,
   "diff": 173,
   "ppg": 19.2,
   "leagueRank": 56,
   "rating": 0.6,
   "ratingGames": 87,
   "confidence": 94,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.2,
   "playerId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9"
  },
  {
   "name": "Hope Lo",
   "gender": "Female",
   "team": "Montville",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 44,
   "wins": 26,
   "losses": 18,
   "pointsWon": 840,
   "totalPointsAgainst": 707,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 26,
   "genderLosses": 18,
   "clutchWins": 3,
   "clutchLosses": 7,
   "winPct": 59.1,
   "diff": 133,
   "ppg": 19.1,
   "leagueRank": 53,
   "rating": 1.2,
   "ratingGames": 49,
   "confidence": 91,
   "strengthOfPartners": 2.3,
   "strengthOfOpponents": 0.2,
   "playerId": "5f062913-9951-481b-8e1d-fee0093e68f2"
  },
  {
   "name": "Christine Ziegler",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 65,
   "wins": 38,
   "losses": 27,
   "pointsWon": 1249,
   "totalPointsAgainst": 1131,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 38,
   "genderLosses": 27,
   "clutchWins": 11,
   "clutchLosses": 13,
   "winPct": 58.5,
   "diff": 118,
   "ppg": 19.2,
   "leagueRank": 62,
   "rating": 0.1,
   "ratingGames": 71,
   "confidence": 93,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.2,
   "playerId": "63946930-2dca-489e-8158-028722c045f5"
  },
  {
   "name": "Mary Brashier",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 24,
   "wins": 14,
   "losses": 10,
   "pointsWon": 473,
   "totalPointsAgainst": 453,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 14,
   "genderLosses": 10,
   "clutchWins": 9,
   "clutchLosses": 6,
   "winPct": 58.3,
   "diff": 20,
   "ppg": 19.7,
   "leagueRank": 95,
   "rating": 3.4,
   "ratingGames": 32,
   "confidence": 87,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 2.8,
   "playerId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45"
  },
  {
   "name": "Karyn Jarmer",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 55,
   "wins": 32,
   "losses": 23,
   "pointsWon": 1063,
   "totalPointsAgainst": 939,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 32,
   "genderLosses": 23,
   "clutchWins": 5,
   "clutchLosses": 8,
   "winPct": 58.2,
   "diff": 124,
   "ppg": 19.3,
   "leagueRank": 59,
   "rating": -0.2,
   "ratingGames": 55,
   "confidence": 91,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.8,
   "playerId": "301def1b-f1d0-410c-aba8-13c15d2e091e"
  },
  {
   "name": "Holly Ferguson",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 62,
   "wins": 36,
   "losses": 26,
   "pointsWon": 1183,
   "totalPointsAgainst": 1096,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 36,
   "genderLosses": 26,
   "clutchWins": 9,
   "clutchLosses": 8,
   "winPct": 58.1,
   "diff": 87,
   "ppg": 19.1,
   "leagueRank": 66,
   "rating": -1.3,
   "ratingGames": 68,
   "confidence": 93,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": -0.5,
   "playerId": "a1b6d08e-816a-4e07-84f2-616a7050b00b"
  },
  {
   "name": "Rani Borusu",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 69,
   "wins": 40,
   "losses": 29,
   "pointsWon": 1314,
   "totalPointsAgainst": 1215,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 40,
   "genderLosses": 29,
   "clutchWins": 13,
   "clutchLosses": 7,
   "winPct": 58,
   "diff": 99,
   "ppg": 19,
   "leagueRank": 58,
   "rating": 2.6,
   "ratingGames": 69,
   "confidence": 93,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.9,
   "playerId": "6a8bbc75-9016-4f35-95f5-0e681d1e25e4"
  },
  {
   "name": "Donna Finn",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 40,
   "wins": 23,
   "losses": 17,
   "pointsWon": 734,
   "totalPointsAgainst": 667,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 23,
   "genderLosses": 17,
   "clutchWins": 3,
   "clutchLosses": 5,
   "winPct": 57.5,
   "diff": 67,
   "ppg": 18.4,
   "leagueRank": 72,
   "rating": -1.6,
   "ratingGames": 40,
   "confidence": 89,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -1.3,
   "playerId": "beb3bf0b-c34b-4687-a7d4-a66dca81e5b6"
  },
  {
   "name": "Jasmine Ho",
   "gender": "Female",
   "team": "PKLD",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 75,
   "wins": 43,
   "losses": 32,
   "pointsWon": 1398,
   "totalPointsAgainst": 1318,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 43,
   "genderLosses": 32,
   "clutchWins": 14,
   "clutchLosses": 11,
   "winPct": 57.3,
   "diff": 80,
   "ppg": 18.6,
   "leagueRank": 70,
   "rating": 0.9,
   "ratingGames": 83,
   "confidence": 94,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.1,
   "playerId": "681fe702-3295-4dba-98a2-15e8aedc2873"
  },
  {
   "name": "Virginie Boutin",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 13,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 90,
   "wins": 51,
   "losses": 39,
   "pointsWon": 1695,
   "totalPointsAgainst": 1552,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 51,
   "genderLosses": 39,
   "clutchWins": 13,
   "clutchLosses": 12,
   "winPct": 56.7,
   "diff": 143,
   "ppg": 18.8,
   "leagueRank": 63,
   "rating": 2.3,
   "ratingGames": 90,
   "confidence": 94,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.3,
   "playerId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf"
  },
  {
   "name": "Kim Allaga",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 30,
   "wins": 17,
   "losses": 13,
   "pointsWon": 549,
   "totalPointsAgainst": 503,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 17,
   "genderLosses": 13,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 56.7,
   "diff": 46,
   "ppg": 18.3,
   "leagueRank": 89,
   "rating": 1.3,
   "ratingGames": 30,
   "confidence": 87,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.1,
   "playerId": "4986f918-309d-4d39-abde-336bc27ae79d"
  },
  {
   "name": "Esha Gajjar",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 71,
   "wins": 40,
   "losses": 31,
   "pointsWon": 1305,
   "totalPointsAgainst": 1196,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 40,
   "genderLosses": 31,
   "clutchWins": 10,
   "clutchLosses": 9,
   "winPct": 56.3,
   "diff": 109,
   "ppg": 18.4,
   "leagueRank": 69,
   "rating": 1.6,
   "ratingGames": 71,
   "confidence": 93,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.5,
   "playerId": "947cf956-08c0-44d2-9bae-2458fd24c9d0"
  },
  {
   "name": "Diane Bracco",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 68,
   "wins": 38,
   "losses": 30,
   "pointsWon": 1258,
   "totalPointsAgainst": 1185,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 38,
   "genderLosses": 30,
   "clutchWins": 9,
   "clutchLosses": 6,
   "winPct": 55.9,
   "diff": 73,
   "ppg": 18.5,
   "leagueRank": 79,
   "rating": -0.9,
   "ratingGames": 68,
   "confidence": 93,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -0.3,
   "playerId": "c7dd526f-b8fe-4172-977d-912044350954"
  },
  {
   "name": "Rachel Mcgowan",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 67,
   "wins": 37,
   "losses": 30,
   "pointsWon": 1274,
   "totalPointsAgainst": 1181,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 37,
   "genderLosses": 30,
   "clutchWins": 9,
   "clutchLosses": 8,
   "winPct": 55.2,
   "diff": 93,
   "ppg": 19,
   "leagueRank": 65,
   "rating": 2.2,
   "ratingGames": 67,
   "confidence": 93,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.6,
   "playerId": "f1291bb6-abec-48c1-9730-68eaeead8426"
  },
  {
   "name": "Jerzie-Ann Coppola",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 49,
   "wins": 27,
   "losses": 22,
   "pointsWon": 905,
   "totalPointsAgainst": 797,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 27,
   "genderLosses": 22,
   "clutchWins": 6,
   "clutchLosses": 7,
   "winPct": 55.1,
   "diff": 108,
   "ppg": 18.5,
   "leagueRank": 71,
   "rating": 0.8,
   "ratingGames": 59,
   "confidence": 92,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.1,
   "playerId": "d324c1b4-fb13-47d4-b380-f8427448308a"
  },
  {
   "name": "Toni Demaio",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 40,
   "wins": 22,
   "losses": 18,
   "pointsWon": 731,
   "totalPointsAgainst": 670,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 22,
   "genderLosses": 18,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 55,
   "diff": 61,
   "ppg": 18.3,
   "leagueRank": 78,
   "rating": -0.6,
   "ratingGames": 40,
   "confidence": 89,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -0.9,
   "playerId": "db4adc99-5a82-4911-90f5-3624fda60ee3"
  },
  {
   "name": "Caroline Kinlin",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 68,
   "wins": 37,
   "losses": 31,
   "pointsWon": 1274,
   "totalPointsAgainst": 1160,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 37,
   "genderLosses": 31,
   "clutchWins": 10,
   "clutchLosses": 13,
   "winPct": 54.4,
   "diff": 114,
   "ppg": 18.7,
   "leagueRank": 73,
   "rating": 0.3,
   "ratingGames": 86,
   "confidence": 94,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.3,
   "playerId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6"
  },
  {
   "name": "Linda Seemann",
   "gender": "Female",
   "team": "PKLD",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 51,
   "wins": 27,
   "losses": 24,
   "pointsWon": 922,
   "totalPointsAgainst": 895,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 27,
   "genderLosses": 24,
   "clutchWins": 6,
   "clutchLosses": 7,
   "winPct": 52.9,
   "diff": 27,
   "ppg": 18.1,
   "leagueRank": 87,
   "rating": -0.9,
   "ratingGames": 58,
   "confidence": 92,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -0.6,
   "playerId": "7ae5ec6e-df01-41bd-b4e7-85522efbbd2c"
  },
  {
   "name": "Jacqueline Ho",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 34,
   "wins": 18,
   "losses": 16,
   "pointsWon": 644,
   "totalPointsAgainst": 621,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 18,
   "genderLosses": 16,
   "clutchWins": 8,
   "clutchLosses": 5,
   "winPct": 52.9,
   "diff": 23,
   "ppg": 18.9,
   "leagueRank": 76,
   "rating": 1,
   "ratingGames": 34,
   "confidence": 88,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.4,
   "playerId": "7317ce16-29ce-4976-ae0f-e8af7440ec7b"
  },
  {
   "name": "Marina Berger",
   "gender": "Female",
   "team": "PKLD",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 84,
   "wins": 44,
   "losses": 40,
   "pointsWon": 1549,
   "totalPointsAgainst": 1494,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 44,
   "genderLosses": 40,
   "clutchWins": 10,
   "clutchLosses": 12,
   "winPct": 52.4,
   "diff": 55,
   "ppg": 18.4,
   "leagueRank": 83,
   "rating": 1.5,
   "ratingGames": 92,
   "confidence": 95,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.5,
   "playerId": "18052e12-bbc5-4535-b93b-0e11242c27d7"
  },
  {
   "name": "Jamie Levin",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 46,
   "wins": 24,
   "losses": 22,
   "pointsWon": 861,
   "totalPointsAgainst": 800,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 24,
   "genderLosses": 22,
   "clutchWins": 7,
   "clutchLosses": 7,
   "winPct": 52.2,
   "diff": 61,
   "ppg": 18.7,
   "leagueRank": 77,
   "rating": 0.5,
   "ratingGames": 53,
   "confidence": 92,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 1.1,
   "playerId": "ff2e2bfb-12b9-4b51-abbd-8b868ce0f78e"
  },
  {
   "name": "Sulyn Kulick",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 13,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 66,
   "wins": 34,
   "losses": 32,
   "pointsWon": 1203,
   "totalPointsAgainst": 1126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 34,
   "genderLosses": 32,
   "clutchWins": 6,
   "clutchLosses": 10,
   "winPct": 51.5,
   "diff": 77,
   "ppg": 18.2,
   "leagueRank": 84,
   "rating": 0.7,
   "ratingGames": 66,
   "confidence": 93,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0,
   "playerId": "d5bb6605-5ea8-42e6-8c85-03402664956d"
  },
  {
   "name": "Kumi Dalton",
   "gender": "Female",
   "team": "Montville",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 39,
   "wins": 20,
   "losses": 19,
   "pointsWon": 731,
   "totalPointsAgainst": 651,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 20,
   "genderLosses": 19,
   "clutchWins": 2,
   "clutchLosses": 5,
   "winPct": 51.3,
   "diff": 80,
   "ppg": 18.7,
   "leagueRank": 74,
   "rating": 0,
   "ratingGames": 48,
   "confidence": 91,
   "strengthOfPartners": 2.8,
   "strengthOfOpponents": 0.1,
   "playerId": "0b60e384-c0c5-4859-883c-1183e79437e3"
  },
  {
   "name": "Tracey Klemick",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 4,
   "losses": 4,
   "pointsWon": 137,
   "totalPointsAgainst": 125,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 12,
   "ppg": 17.1,
   "leagueRank": 144,
   "rating": 0.3,
   "ratingGames": 8,
   "confidence": 61,
   "strengthOfPartners": -1.9,
   "strengthOfOpponents": -1.5,
   "playerId": "ee0ab5ac-db12-47f7-bcdb-1a9d452e0ff0"
  },
  {
   "name": "Suzanne Bauer",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 7,
   "losses": 7,
   "pointsWon": 265,
   "totalPointsAgainst": 261,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": 4,
   "ppg": 18.9,
   "leagueRank": 128,
   "rating": -0.9,
   "ratingGames": 14,
   "confidence": 76,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.4,
   "playerId": "129227bd-dad6-4c63-9d24-d3c6a34e9621"
  },
  {
   "name": "Beth Pardilla",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 7,
   "losses": 7,
   "pointsWon": 256,
   "totalPointsAgainst": 254,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 2,
   "ppg": 18.3,
   "leagueRank": 133,
   "rating": 1.9,
   "ratingGames": 14,
   "confidence": 75,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 1.4,
   "playerId": "8c91a1ca-2f64-4dc4-a33c-44e8c6f08eee"
  },
  {
   "name": "Marina Volpe",
   "gender": "Female",
   "team": "PKLD",
   "matches": 13,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 99,
   "wins": 49,
   "losses": 50,
   "pointsWon": 1815,
   "totalPointsAgainst": 1773,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 49,
   "genderLosses": 50,
   "clutchWins": 11,
   "clutchLosses": 15,
   "winPct": 49.5,
   "diff": 42,
   "ppg": 18.3,
   "leagueRank": 88,
   "rating": 0,
   "ratingGames": 107,
   "confidence": 95,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.1,
   "playerId": "cb063892-906f-4769-8815-2a87da5bf426"
  },
  {
   "name": "Jackie Coneeny",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 65,
   "wins": 32,
   "losses": 33,
   "pointsWon": 1183,
   "totalPointsAgainst": 1144,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 32,
   "genderLosses": 33,
   "clutchWins": 7,
   "clutchLosses": 11,
   "winPct": 49.2,
   "diff": 39,
   "ppg": 18.2,
   "leagueRank": 91,
   "rating": -1.2,
   "ratingGames": 81,
   "confidence": 94,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.4,
   "playerId": "cee0559f-0285-4e86-9254-128f836efee8"
  },
  {
   "name": "Kathleen Lynch",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 41,
   "wins": 20,
   "losses": 21,
   "pointsWon": 736,
   "totalPointsAgainst": 757,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 20,
   "genderLosses": 21,
   "clutchWins": 7,
   "clutchLosses": 5,
   "winPct": 48.8,
   "diff": -21,
   "ppg": 18,
   "leagueRank": 93,
   "rating": 0.2,
   "ratingGames": 41,
   "confidence": 89,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.8,
   "playerId": "892b68ae-7d54-456c-82f6-f2514e107d16"
  },
  {
   "name": "Holli Lish",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 66,
   "wins": 32,
   "losses": 34,
   "pointsWon": 1228,
   "totalPointsAgainst": 1164,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 32,
   "genderLosses": 34,
   "clutchWins": 7,
   "clutchLosses": 13,
   "winPct": 48.5,
   "diff": 64,
   "ppg": 18.6,
   "leagueRank": 86,
   "rating": -0.1,
   "ratingGames": 66,
   "confidence": 93,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.4,
   "playerId": "0d736ba1-d552-490a-a21c-8aa58bec268e"
  },
  {
   "name": "Sara Hylan",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 44,
   "wins": 21,
   "losses": 23,
   "pointsWon": 750,
   "totalPointsAgainst": 784,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 21,
   "genderLosses": 23,
   "clutchWins": 7,
   "clutchLosses": 3,
   "winPct": 47.7,
   "diff": -34,
   "ppg": 17,
   "leagueRank": 101,
   "rating": -2.8,
   "ratingGames": 44,
   "confidence": 90,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.9,
   "playerId": "153fa815-ce9c-4c36-8fce-c525887f05b1"
  },
  {
   "name": "Kayla Gipson",
   "gender": "Female",
   "team": "PKLD",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 80,
   "wins": 38,
   "losses": 42,
   "pointsWon": 1419,
   "totalPointsAgainst": 1428,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 38,
   "genderLosses": 42,
   "clutchWins": 8,
   "clutchLosses": 9,
   "winPct": 47.5,
   "diff": -9,
   "ppg": 17.7,
   "leagueRank": 94,
   "rating": -1.2,
   "ratingGames": 86,
   "confidence": 94,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -0.4,
   "playerId": "cac68244-9c27-49bf-9354-1e9282427426"
  },
  {
   "name": "Nancy Luyando",
   "gender": "Female",
   "team": "PKLD",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 6,
   "losses": 7,
   "pointsWon": 219,
   "totalPointsAgainst": 232,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 46.2,
   "diff": -13,
   "ppg": 16.8,
   "leagueRank": 145,
   "rating": 0.1,
   "ratingGames": 13,
   "confidence": 74,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.3,
   "playerId": "9d3e1b63-681f-4bd7-a450-332b1f375a29"
  },
  {
   "name": "Olga Kim",
   "gender": "Female",
   "team": "PKLD",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 66,
   "wins": 30,
   "losses": 36,
   "pointsWon": 1146,
   "totalPointsAgainst": 1237,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 30,
   "genderLosses": 36,
   "clutchWins": 14,
   "clutchLosses": 4,
   "winPct": 45.5,
   "diff": -91,
   "ppg": 17.4,
   "leagueRank": 102,
   "rating": -0.5,
   "ratingGames": 66,
   "confidence": 93,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.2,
   "playerId": "4f6ef7ac-2fb1-4903-9ebe-29391c3bab81"
  },
  {
   "name": "Lay Wassana",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 54,
   "wins": 24,
   "losses": 30,
   "pointsWon": 980,
   "totalPointsAgainst": 980,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 24,
   "genderLosses": 30,
   "clutchWins": 4,
   "clutchLosses": 10,
   "winPct": 44.4,
   "diff": 0,
   "ppg": 18.1,
   "leagueRank": 92,
   "rating": 1.4,
   "ratingGames": 54,
   "confidence": 92,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.6,
   "playerId": "875dfc40-0613-428f-8bb7-0e9f29e7ee78"
  },
  {
   "name": "Lori Wild",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 81,
   "wins": 36,
   "losses": 45,
   "pointsWon": 1453,
   "totalPointsAgainst": 1482,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 36,
   "genderLosses": 45,
   "clutchWins": 12,
   "clutchLosses": 11,
   "winPct": 44.4,
   "diff": -29,
   "ppg": 17.9,
   "leagueRank": 98,
   "rating": -1.2,
   "ratingGames": 81,
   "confidence": 94,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.2,
   "playerId": "b1066a81-7537-4512-939d-5acbf11ef9aa"
  },
  {
   "name": "Donna Facconerusin",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 45,
   "wins": 20,
   "losses": 25,
   "pointsWon": 757,
   "totalPointsAgainst": 787,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 20,
   "genderLosses": 25,
   "clutchWins": 6,
   "clutchLosses": 4,
   "winPct": 44.4,
   "diff": -30,
   "ppg": 16.8,
   "leagueRank": 106,
   "rating": -2.6,
   "ratingGames": 45,
   "confidence": 90,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.8,
   "playerId": "e81f3561-3e91-48aa-8430-f177ad30248b"
  },
  {
   "name": "Ryann Lambert",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 127,
   "totalPointsAgainst": 138,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": -11,
   "ppg": 18.1,
   "leagueRank": 147,
   "rating": 1.4,
   "ratingGames": 7,
   "confidence": 61,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 2.3,
   "playerId": "00004afc-69bc-481b-a160-d80ae2f56746"
  },
  {
   "name": "Maureen Bruno",
   "gender": "Female",
   "team": "PKLD",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 59,
   "wins": 25,
   "losses": 34,
   "pointsWon": 1037,
   "totalPointsAgainst": 1085,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 25,
   "genderLosses": 34,
   "clutchWins": 8,
   "clutchLosses": 9,
   "winPct": 42.4,
   "diff": -48,
   "ppg": 17.6,
   "leagueRank": 100,
   "rating": -0.2,
   "ratingGames": 67,
   "confidence": 93,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.5,
   "playerId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7"
  },
  {
   "name": "Heather Waters",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 61,
   "wins": 25,
   "losses": 36,
   "pointsWon": 1083,
   "totalPointsAgainst": 1119,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 25,
   "genderLosses": 36,
   "clutchWins": 9,
   "clutchLosses": 15,
   "winPct": 41,
   "diff": -36,
   "ppg": 17.8,
   "leagueRank": 103,
   "rating": -0.9,
   "ratingGames": 61,
   "confidence": 92,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": -0.8,
   "playerId": "406e8166-48fc-410b-99b2-5cbc3534fee3"
  },
  {
   "name": "Pam Mcdannell",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 68,
   "wins": 27,
   "losses": 41,
   "pointsWon": 1193,
   "totalPointsAgainst": 1259,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 27,
   "genderLosses": 41,
   "clutchWins": 6,
   "clutchLosses": 8,
   "winPct": 39.7,
   "diff": -66,
   "ppg": 17.5,
   "leagueRank": 107,
   "rating": -1.7,
   "ratingGames": 68,
   "confidence": 93,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.5,
   "playerId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "name": "Jacqueline Hillgrube",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 69,
   "wins": 27,
   "losses": 42,
   "pointsWon": 1250,
   "totalPointsAgainst": 1247,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 27,
   "genderLosses": 42,
   "clutchWins": 4,
   "clutchLosses": 19,
   "winPct": 39.1,
   "diff": 3,
   "ppg": 18.1,
   "leagueRank": 99,
   "rating": -0.7,
   "ratingGames": 69,
   "confidence": 93,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.8,
   "playerId": "d74868c1-242c-4230-8117-fbbd3c41e250"
  },
  {
   "name": "Nikki Nigro",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 77,
   "wins": 30,
   "losses": 47,
   "pointsWon": 1346,
   "totalPointsAgainst": 1432,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 30,
   "genderLosses": 47,
   "clutchWins": 9,
   "clutchLosses": 13,
   "winPct": 39,
   "diff": -86,
   "ppg": 17.5,
   "leagueRank": 105,
   "rating": -0.2,
   "ratingGames": 77,
   "confidence": 94,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.6,
   "playerId": "01c2e4d1-3738-4ee6-8878-4a2559ec006a"
  },
  {
   "name": "Lisa Yuskevich",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 5,
   "losses": 8,
   "pointsWon": 214,
   "totalPointsAgainst": 237,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 38.5,
   "diff": -23,
   "ppg": 16.5,
   "leagueRank": 149,
   "rating": -1.3,
   "ratingGames": 13,
   "confidence": 75,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.6,
   "playerId": "f03105d3-576a-4955-909a-24c18a087d1e"
  },
  {
   "name": "Lynette Pil",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 6,
   "losses": 10,
   "pointsWon": 287,
   "totalPointsAgainst": 322,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 10,
   "clutchWins": 5,
   "clutchLosses": 2,
   "winPct": 37.5,
   "diff": -35,
   "ppg": 17.9,
   "leagueRank": 142,
   "rating": -1.2,
   "ratingGames": 16,
   "confidence": 77,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.1,
   "playerId": "92b709b8-b68c-436f-95e5-d9db2908cc3c"
  },
  {
   "name": "Linda Johns",
   "gender": "Female",
   "team": "PKLD",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 86,
   "wins": 31,
   "losses": 55,
   "pointsWon": 1434,
   "totalPointsAgainst": 1627,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 31,
   "genderLosses": 55,
   "clutchWins": 12,
   "clutchLosses": 13,
   "winPct": 36,
   "diff": -193,
   "ppg": 16.7,
   "leagueRank": 117,
   "rating": -2.5,
   "ratingGames": 91,
   "confidence": 95,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -0.3,
   "playerId": "36cebb3b-4b08-456f-91f6-6fcdf4262e73"
  },
  {
   "name": "Lynne Silber",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 60,
   "wins": 21,
   "losses": 39,
   "pointsWon": 1001,
   "totalPointsAgainst": 1154,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 21,
   "genderLosses": 39,
   "clutchWins": 9,
   "clutchLosses": 5,
   "winPct": 35,
   "diff": -153,
   "ppg": 16.7,
   "leagueRank": 118,
   "rating": -2.1,
   "ratingGames": 60,
   "confidence": 92,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0,
   "playerId": "58252bb7-5aa1-4dbd-85ba-e7ccbc56d64c"
  },
  {
   "name": "Kara Chubrik",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 77,
   "wins": 26,
   "losses": 51,
   "pointsWon": 1301,
   "totalPointsAgainst": 1482,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 26,
   "genderLosses": 51,
   "clutchWins": 7,
   "clutchLosses": 13,
   "winPct": 33.8,
   "diff": -181,
   "ppg": 16.9,
   "leagueRank": 115,
   "rating": -1.1,
   "ratingGames": 77,
   "confidence": 94,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.4,
   "playerId": "6848f02a-1acc-47f8-8743-3525311031a9"
  },
  {
   "name": "Carolyn Mako",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 3,
   "wins": 1,
   "losses": 2,
   "pointsWon": 52,
   "totalPointsAgainst": 60,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -8,
   "ppg": 17.3,
   "leagueRank": 160,
   "rating": -1,
   "ratingGames": 3,
   "confidence": 41,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.3,
   "playerId": "6f657f47-8452-4fa9-90fd-b63ed4f41a0b"
  },
  {
   "name": "Brogann Bowden",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 110,
   "totalPointsAgainst": 118,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -8,
   "ppg": 18.3,
   "leagueRank": 152,
   "rating": 1.6,
   "ratingGames": 6,
   "confidence": 55,
   "strengthOfPartners": 2.7,
   "strengthOfOpponents": 3.3,
   "playerId": "996f277e-53e6-42b3-b2a1-0ad51949e64b"
  },
  {
   "name": "Karen Kelly",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 4,
   "losses": 8,
   "pointsWon": 202,
   "totalPointsAgainst": 239,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -37,
   "ppg": 16.8,
   "leagueRank": 153,
   "rating": -1.2,
   "ratingGames": 12,
   "confidence": 73,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 1.7,
   "playerId": "07767191-9167-4314-973d-3798ae6265a9"
  },
  {
   "name": "Jenna Haas",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 59,
   "wins": 19,
   "losses": 40,
   "pointsWon": 1002,
   "totalPointsAgainst": 1116,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 19,
   "genderLosses": 40,
   "clutchWins": 2,
   "clutchLosses": 10,
   "winPct": 32.2,
   "diff": -114,
   "ppg": 17,
   "leagueRank": 112,
   "rating": 0.1,
   "ratingGames": 59,
   "confidence": 92,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0.2,
   "playerId": "b5c2a59a-34f6-4b86-ac00-0a2d46082870"
  },
  {
   "name": "Suzi French",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 73,
   "wins": 23,
   "losses": 50,
   "pointsWon": 1279,
   "totalPointsAgainst": 1398,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 23,
   "genderLosses": 50,
   "clutchWins": 7,
   "clutchLosses": 19,
   "winPct": 31.5,
   "diff": -119,
   "ppg": 17.5,
   "leagueRank": 114,
   "rating": -3,
   "ratingGames": 73,
   "confidence": 93,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.9,
   "playerId": "0f84aab6-2ae2-4a0b-ba2f-cd31c57fa7d7"
  },
  {
   "name": "Olga Turova",
   "gender": "Female",
   "team": "PKLD",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 74,
   "wins": 23,
   "losses": 51,
   "pointsWon": 1213,
   "totalPointsAgainst": 1439,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 23,
   "genderLosses": 51,
   "clutchWins": 10,
   "clutchLosses": 13,
   "winPct": 31.1,
   "diff": -226,
   "ppg": 16.4,
   "leagueRank": 123,
   "rating": -2,
   "ratingGames": 80,
   "confidence": 94,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.4,
   "playerId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f"
  },
  {
   "name": "Tanyalak Sawangpak",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 69,
   "wins": 21,
   "losses": 48,
   "pointsWon": 1141,
   "totalPointsAgainst": 1352,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 21,
   "genderLosses": 48,
   "clutchWins": 8,
   "clutchLosses": 13,
   "winPct": 30.4,
   "diff": -211,
   "ppg": 16.5,
   "leagueRank": 122,
   "rating": -2.3,
   "ratingGames": 69,
   "confidence": 93,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.2,
   "playerId": "97f8761c-a825-4f89-9d92-0c8dea9d0065"
  },
  {
   "name": "Christine Steigerwalt",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 53,
   "wins": 16,
   "losses": 37,
   "pointsWon": 850,
   "totalPointsAgainst": 992,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 16,
   "genderLosses": 37,
   "clutchWins": 5,
   "clutchLosses": 8,
   "winPct": 30.2,
   "diff": -142,
   "ppg": 16,
   "leagueRank": 120,
   "rating": 0,
   "ratingGames": 53,
   "confidence": 91,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": 0.4,
   "playerId": "33f1ae41-08db-4067-b5f5-f9324faf93f0"
  },
  {
   "name": "Eileen Clark",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 86,
   "wins": 25,
   "losses": 61,
   "pointsWon": 1431,
   "totalPointsAgainst": 1641,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 25,
   "genderLosses": 61,
   "clutchWins": 5,
   "clutchLosses": 13,
   "winPct": 29.1,
   "diff": -210,
   "ppg": 16.6,
   "leagueRank": 113,
   "rating": -0.5,
   "ratingGames": 86,
   "confidence": 94,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.6,
   "playerId": "2abe95e2-0e73-49b6-aca8-689041f98b94"
  },
  {
   "name": "Jenny Lin",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 113,
   "totalPointsAgainst": 132,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 28.6,
   "diff": -19,
   "ppg": 16.1,
   "leagueRank": 171,
   "rating": -2.4,
   "ratingGames": 7,
   "confidence": 60,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": -1.4,
   "playerId": "d45c0c05-5f76-4025-a4e6-8442591e88ab"
  },
  {
   "name": "Barbara Mccarron",
   "gender": "Female",
   "team": "Flemington Green",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 1,
   "losses": 3,
   "pointsWon": 71,
   "totalPointsAgainst": 80,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 25,
   "diff": -9,
   "ppg": 17.8,
   "leagueRank": 166,
   "rating": 0.5,
   "ratingGames": 4,
   "confidence": 48,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 1.5,
   "playerId": "9179cc04-34f4-48f4-b30d-69ec894d05f4"
  },
  {
   "name": "Sultane Cosaj",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 4,
   "losses": 12,
   "pointsWon": 257,
   "totalPointsAgainst": 328,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 12,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 25,
   "diff": -71,
   "ppg": 16.1,
   "leagueRank": 157,
   "rating": -2.7,
   "ratingGames": 16,
   "confidence": 77,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0,
   "playerId": "c80624a6-0c31-4792-bc8d-c9f1d2153dca"
  },
  {
   "name": "Kathleen Rex",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 49,
   "wins": 12,
   "losses": 37,
   "pointsWon": 759,
   "totalPointsAgainst": 954,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 37,
   "clutchWins": 3,
   "clutchLosses": 8,
   "winPct": 24.5,
   "diff": -195,
   "ppg": 15.5,
   "leagueRank": 127,
   "rating": -1.5,
   "ratingGames": 49,
   "confidence": 91,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": 0.3,
   "playerId": "fce6db61-c25e-4d8c-a774-6d32b85c92d8"
  },
  {
   "name": "Ghada Abraham",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 58,
   "wins": 14,
   "losses": 44,
   "pointsWon": 936,
   "totalPointsAgainst": 1160,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 14,
   "genderLosses": 44,
   "clutchWins": 7,
   "clutchLosses": 7,
   "winPct": 24.1,
   "diff": -224,
   "ppg": 16.1,
   "leagueRank": 126,
   "rating": -0.9,
   "ratingGames": 58,
   "confidence": 92,
   "strengthOfPartners": -1.7,
   "strengthOfOpponents": 0.6,
   "playerId": "2ff1b895-1513-4eba-bfb9-3fc61a2d106a"
  },
  {
   "name": "Susan Hughes",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 55,
   "wins": 13,
   "losses": 42,
   "pointsWon": 828,
   "totalPointsAgainst": 1027,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 42,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 23.6,
   "diff": -199,
   "ppg": 15.1,
   "leagueRank": 129,
   "rating": -1.4,
   "ratingGames": 55,
   "confidence": 92,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0.3,
   "playerId": "e204f8ea-5c0b-4182-8af0-f372a67c2132"
  },
  {
   "name": "Stacey Cohen",
   "gender": "Female",
   "team": "Premiere",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 60,
   "wins": 14,
   "losses": 46,
   "pointsWon": 910,
   "totalPointsAgainst": 1196,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 14,
   "genderLosses": 46,
   "clutchWins": 5,
   "clutchLosses": 10,
   "winPct": 23.3,
   "diff": -286,
   "ppg": 15.2,
   "leagueRank": 131,
   "rating": 0,
   "ratingGames": 60,
   "confidence": 92,
   "strengthOfPartners": -4.1,
   "strengthOfOpponents": 0.3,
   "playerId": "da4d615a-2d9f-4939-be52-1760fb37eb60"
  },
  {
   "name": "Sherry Sili",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 22,
   "wins": 5,
   "losses": 17,
   "pointsWon": 352,
   "totalPointsAgainst": 427,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 17,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 22.7,
   "diff": -75,
   "ppg": 16,
   "leagueRank": 146,
   "rating": -3.2,
   "ratingGames": 22,
   "confidence": 83,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.2,
   "playerId": "e3874889-50a3-472f-aada-20f41ce1bc3f"
  },
  {
   "name": "Megan Curren",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 5,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 40,
   "wins": 9,
   "losses": 31,
   "pointsWon": 625,
   "totalPointsAgainst": 761,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 31,
   "clutchWins": 1,
   "clutchLosses": 7,
   "winPct": 22.5,
   "diff": -136,
   "ppg": 15.6,
   "leagueRank": 130,
   "rating": -2.3,
   "ratingGames": 40,
   "confidence": 89,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.4,
   "playerId": "6764cb03-b6a2-4b85-95c7-f6ab7d00f203"
  },
  {
   "name": "Darlene Fusco",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 58,
   "wins": 13,
   "losses": 45,
   "pointsWon": 902,
   "totalPointsAgainst": 1142,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 45,
   "clutchWins": 5,
   "clutchLosses": 10,
   "winPct": 22.4,
   "diff": -240,
   "ppg": 15.6,
   "leagueRank": 132,
   "rating": -2,
   "ratingGames": 58,
   "confidence": 92,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.4,
   "playerId": "0b40bb1c-5eb7-4684-a979-bb55ba7cf3e4"
  },
  {
   "name": "Jodi De Waal",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 11,
   "pointsWon": 255,
   "totalPointsAgainst": 280,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 11,
   "clutchWins": 0,
   "clutchLosses": 5,
   "winPct": 21.4,
   "diff": -25,
   "ppg": 18.2,
   "leagueRank": 155,
   "rating": -0.9,
   "ratingGames": 14,
   "confidence": 76,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.3,
   "playerId": "029d9ce1-1951-4439-8ec5-4792ecf1e957"
  },
  {
   "name": "Nami Huang",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 47,
   "wins": 10,
   "losses": 37,
   "pointsWon": 735,
   "totalPointsAgainst": 946,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 37,
   "clutchWins": 5,
   "clutchLosses": 5,
   "winPct": 21.3,
   "diff": -211,
   "ppg": 15.6,
   "leagueRank": 135,
   "rating": -2,
   "ratingGames": 47,
   "confidence": 91,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": 0.2,
   "playerId": "481c21f0-8481-47e8-9eba-9ab21c167cf4"
  },
  {
   "name": "Mary Marger",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 54,
   "wins": 11,
   "losses": 43,
   "pointsWon": 828,
   "totalPointsAgainst": 1071,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 43,
   "clutchWins": 3,
   "clutchLosses": 8,
   "winPct": 20.4,
   "diff": -243,
   "ppg": 15.3,
   "leagueRank": 137,
   "rating": -2.6,
   "ratingGames": 54,
   "confidence": 91,
   "strengthOfPartners": -1.7,
   "strengthOfOpponents": 0,
   "playerId": "4f9985c1-7c99-4816-9ddf-c45dc6dd9d7c"
  },
  {
   "name": "Karen Veninger",
   "gender": "Female",
   "team": "Flemington Blue",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 1,
   "losses": 4,
   "pointsWon": 87,
   "totalPointsAgainst": 103,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 20,
   "diff": -16,
   "ppg": 17.4,
   "leagueRank": 170,
   "rating": -0.7,
   "ratingGames": 5,
   "confidence": 54,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 1.6,
   "playerId": "9057a78b-0136-4bb6-92e9-508f621b51e1"
  },
  {
   "name": "Denise Stevens",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 56,
   "wins": 11,
   "losses": 45,
   "pointsWon": 877,
   "totalPointsAgainst": 1111,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 45,
   "clutchWins": 4,
   "clutchLosses": 7,
   "winPct": 19.6,
   "diff": -234,
   "ppg": 15.7,
   "leagueRank": 136,
   "rating": -1.6,
   "ratingGames": 56,
   "confidence": 92,
   "strengthOfPartners": -1.9,
   "strengthOfOpponents": 0.3,
   "playerId": "fc2f208d-f6cc-4d5c-98d8-3f40e5856576"
  },
  {
   "name": "Trena Hahn",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 53,
   "wins": 10,
   "losses": 43,
   "pointsWon": 814,
   "totalPointsAgainst": 1056,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 43,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 18.9,
   "diff": -242,
   "ppg": 15.4,
   "leagueRank": 138,
   "rating": -1.7,
   "ratingGames": 53,
   "confidence": 92,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0.6,
   "playerId": "c40f8a3d-21b9-45d0-bbdc-1b1ca6f5a15a"
  },
  {
   "name": "Lynn Hauth",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 53,
   "wins": 10,
   "losses": 43,
   "pointsWon": 739,
   "totalPointsAgainst": 1059,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 43,
   "clutchWins": 4,
   "clutchLosses": 5,
   "winPct": 18.9,
   "diff": -320,
   "ppg": 13.9,
   "leagueRank": 143,
   "rating": -4.1,
   "ratingGames": 53,
   "confidence": 91,
   "strengthOfPartners": -2.1,
   "strengthOfOpponents": -0.2,
   "playerId": "fc6e0ba7-6a7d-4303-89a7-0d56a6905e11"
  },
  {
   "name": "Jean Dalstad",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 54,
   "wins": 10,
   "losses": 44,
   "pointsWon": 825,
   "totalPointsAgainst": 1098,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 44,
   "clutchWins": 5,
   "clutchLosses": 7,
   "winPct": 18.5,
   "diff": -273,
   "ppg": 15.3,
   "leagueRank": 140,
   "rating": -1.3,
   "ratingGames": 54,
   "confidence": 92,
   "strengthOfPartners": -1.9,
   "strengthOfOpponents": 0.9,
   "playerId": "eb91adfb-2dda-4f7d-b4d5-8c2dfc075087"
  },
  {
   "name": "Roe Palermo",
   "gender": "Female",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 23,
   "wins": 4,
   "losses": 19,
   "pointsWon": 346,
   "totalPointsAgainst": 460,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 19,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 17.4,
   "diff": -114,
   "ppg": 15,
   "leagueRank": 151,
   "rating": -1.4,
   "ratingGames": 23,
   "confidence": 83,
   "strengthOfPartners": -3.9,
   "strengthOfOpponents": -0.3,
   "playerId": "d86280ad-5733-417d-af40-42a66c14b874"
  },
  {
   "name": "Charlie Trapasso",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 53,
   "wins": 9,
   "losses": 44,
   "pointsWon": 808,
   "totalPointsAgainst": 1084,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 44,
   "clutchWins": 5,
   "clutchLosses": 5,
   "winPct": 17,
   "diff": -276,
   "ppg": 15.2,
   "leagueRank": 141,
   "rating": -1.9,
   "ratingGames": 53,
   "confidence": 92,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 0.9,
   "playerId": "2a233243-51cc-4a54-aaab-1297a41ce67a"
  },
  {
   "name": "Sharon Fang",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 2,
   "losses": 10,
   "pointsWon": 197,
   "totalPointsAgainst": 245,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 10,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 16.7,
   "diff": -48,
   "ppg": 16.4,
   "leagueRank": 168,
   "rating": -0.3,
   "ratingGames": 12,
   "confidence": 73,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 1.2,
   "playerId": "b2e9ed41-91f2-4443-b7b9-d10e5716e63e"
  },
  {
   "name": "Maureen Murphy",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 55,
   "wins": 9,
   "losses": 46,
   "pointsWon": 849,
   "totalPointsAgainst": 1105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 46,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 16.4,
   "diff": -256,
   "ppg": 15.4,
   "leagueRank": 139,
   "rating": -1.6,
   "ratingGames": 55,
   "confidence": 91,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": 0.7,
   "playerId": "294d9682-5231-4d0b-ab16-cf9f8bfb99bc"
  },
  {
   "name": "Suzanne Leon",
   "gender": "Female",
   "team": "Premiere",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 46,
   "wins": 4,
   "losses": 42,
   "pointsWon": 580,
   "totalPointsAgainst": 957,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 42,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 8.7,
   "diff": -377,
   "ppg": 12.6,
   "leagueRank": 150,
   "rating": -3.5,
   "ratingGames": 46,
   "confidence": 91,
   "strengthOfPartners": -3.9,
   "strengthOfOpponents": 0.2,
   "playerId": "d895a1b4-ebbc-4f93-bca7-4e8b01b40635"
  },
  {
   "name": "Sabrina Trunzo Dinkle",
   "gender": "Female",
   "team": "Premiere",
   "matches": 13,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 99,
   "wins": 6,
   "losses": 93,
   "pointsWon": 1187,
   "totalPointsAgainst": 2051,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 93,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 6.1,
   "diff": -864,
   "ppg": 12,
   "leagueRank": 154,
   "rating": -4.3,
   "ratingGames": 99,
   "confidence": 95,
   "strengthOfPartners": -3.6,
   "strengthOfOpponents": 0.4,
   "playerId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "name": "Linda Iacono",
   "gender": "Female",
   "team": "Premiere",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 50,
   "wins": 3,
   "losses": 47,
   "pointsWon": 602,
   "totalPointsAgainst": 1042,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 47,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 6,
   "diff": -440,
   "ppg": 12,
   "leagueRank": 156,
   "rating": -4.2,
   "ratingGames": 50,
   "confidence": 91,
   "strengthOfPartners": -3.9,
   "strengthOfOpponents": 0.2,
   "playerId": "de5f989a-61bd-45ff-8be9-1168a4ec65e7"
  },
  {
   "name": "Diana Macri",
   "gender": "Female",
   "team": "Premiere",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 50,
   "wins": 3,
   "losses": 47,
   "pointsWon": 454,
   "totalPointsAgainst": 1042,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 47,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 6,
   "diff": -588,
   "ppg": 9.1,
   "leagueRank": 161,
   "rating": -4.8,
   "ratingGames": 50,
   "confidence": 91,
   "strengthOfPartners": -4.6,
   "strengthOfOpponents": 1,
   "playerId": "288693fd-92c5-429d-8f1f-96206a0eb640"
  },
  {
   "name": "Sandy Hess",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 51,
   "wins": 3,
   "losses": 48,
   "pointsWon": 719,
   "totalPointsAgainst": 1064,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 48,
   "clutchWins": 2,
   "clutchLosses": 8,
   "winPct": 5.9,
   "diff": -345,
   "ppg": 14.1,
   "leagueRank": 148,
   "rating": -4.1,
   "ratingGames": 51,
   "confidence": 91,
   "strengthOfPartners": -2.2,
   "strengthOfOpponents": 0.1,
   "playerId": "bec84964-d6ad-4c96-8abb-2f204bd1e64b"
  },
  {
   "name": "Nancy Ciappina",
   "gender": "Female",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 1,
   "losses": 19,
   "pointsWon": 200,
   "totalPointsAgainst": 418,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 19,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 5,
   "diff": -218,
   "ppg": 10,
   "leagueRank": 174,
   "rating": -4.6,
   "ratingGames": 20,
   "confidence": 82,
   "strengthOfPartners": -5,
   "strengthOfOpponents": 0.1,
   "playerId": "02318afc-9bde-4df3-a7b3-7f1d1da3186c"
  },
  {
   "name": "Lenore David",
   "gender": "Female",
   "team": "Premiere",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 42,
   "wins": 2,
   "losses": 40,
   "pointsWon": 474,
   "totalPointsAgainst": 878,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 40,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 4.8,
   "diff": -404,
   "ppg": 11.3,
   "leagueRank": 158,
   "rating": -3.1,
   "ratingGames": 42,
   "confidence": 90,
   "strengthOfPartners": -4.9,
   "strengthOfOpponents": 0.6,
   "playerId": "c5c674c6-e1c9-4f4b-96bf-873e84931042"
  },
  {
   "name": "Dawn Dalessio",
   "gender": "Female",
   "team": "Premiere",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 75,
   "wins": 2,
   "losses": 73,
   "pointsWon": 780,
   "totalPointsAgainst": 1570,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 73,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 2.7,
   "diff": -790,
   "ppg": 10.4,
   "leagueRank": 162,
   "rating": -5.6,
   "ratingGames": 75,
   "confidence": 94,
   "strengthOfPartners": -4.1,
   "strengthOfOpponents": 0.3,
   "playerId": "aecabaca-f05b-489f-87d6-afacfd32295c"
  },
  {
   "name": "Paula De Nisc",
   "gender": "Female",
   "team": "Premiere",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 40,
   "wins": 1,
   "losses": 39,
   "pointsWon": 394,
   "totalPointsAgainst": 835,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 39,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 2.5,
   "diff": -441,
   "ppg": 9.9,
   "leagueRank": 163,
   "rating": -5.6,
   "ratingGames": 40,
   "confidence": 89,
   "strengthOfPartners": -4.2,
   "strengthOfOpponents": 0.4,
   "playerId": "069b6990-9fae-4294-bf0a-2e428a9f763e"
  },
  {
   "name": "Eileen Moore",
   "gender": "Female",
   "team": "Flemington Blue",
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
   "leagueRank": 197,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "13baa9f0-6b36-49e8-b085-c8933cb044b2"
  },
  {
   "name": "Theresa Harris",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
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
   "leagueRank": 193,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "38944e1a-d33f-4b2f-8d9c-41a0fdd273cd"
  },
  {
   "name": "Amanda Anastasiou",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "matches": 0,
   "outsideSub": true,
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
   "leagueRank": 189,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "f901ac16-5928-440c-97fd-a7521c4f38c6"
  },
  {
   "name": "Jenny Miller",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 0,
   "losses": 5,
   "pointsWon": 78,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -27,
   "ppg": 15.6,
   "leagueRank": 175,
   "rating": -1.1,
   "ratingGames": 5,
   "confidence": 53,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 1.8,
   "playerId": "d014337a-9f8c-4b82-832f-76a3b66856fa"
  },
  {
   "name": "Edie Kwasnoski",
   "gender": "Female",
   "team": "Picklr Newtown",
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
   "clutchLosses": 3,
   "winPct": 0,
   "diff": -29,
   "ppg": 16.2,
   "leagueRank": 176,
   "rating": -3.5,
   "ratingGames": 6,
   "confidence": 56,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.7,
   "playerId": "2b4dc294-9f7a-40c5-978e-59adf81286d7"
  },
  {
   "name": "Robin Aiello",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 93,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -33,
   "ppg": 15.5,
   "leagueRank": 178,
   "rating": -3.7,
   "ratingGames": 6,
   "confidence": 57,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": -1,
   "playerId": "45790302-b906-4a8b-8a2d-08fbfaf6cbad"
  },
  {
   "name": "Randee Schneeberg-Pomerantz",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 0,
   "losses": 5,
   "pointsWon": 62,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -43,
   "ppg": 12.4,
   "leagueRank": 188,
   "rating": -4.5,
   "ratingGames": 5,
   "confidence": 54,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.9,
   "playerId": "e8b48f4f-6d2d-4db7-a4c1-69ff3de72688"
  },
  {
   "name": "Irene Guile",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 0,
   "losses": 7,
   "pointsWon": 94,
   "totalPointsAgainst": 147,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -53,
   "ppg": 13.4,
   "leagueRank": 183,
   "rating": -5.1,
   "ratingGames": 7,
   "confidence": 60,
   "strengthOfPartners": -2.5,
   "strengthOfOpponents": -1.4,
   "playerId": "ee2b1370-05ac-455a-8be6-d2adf00a4f98"
  },
  {
   "name": "Beverly D'Angelo",
   "gender": "Female",
   "team": "Premiere",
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
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -58,
   "ppg": 13.8,
   "leagueRank": 181,
   "rating": -3.6,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": -4.5,
   "strengthOfOpponents": -1.3,
   "playerId": "b3913bf1-60c7-45b5-b69b-fb7df945ce07"
  },
  {
   "name": "Esther Yoon",
   "gender": "Female",
   "team": "PKLD",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 105,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -63,
   "ppg": 13.1,
   "leagueRank": 180,
   "rating": -0.7,
   "ratingGames": 8,
   "confidence": 63,
   "strengthOfPartners": 2,
   "strengthOfOpponents": 4.4,
   "playerId": "7d70ad57-c02f-47cc-bdd2-e330a7fed56e"
  },
  {
   "name": "Lori Lewis",
   "gender": "Female",
   "team": "Premiere",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 103,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -65,
   "ppg": 12.9,
   "leagueRank": 179,
   "rating": -1.3,
   "ratingGames": 8,
   "confidence": 61,
   "strengthOfPartners": -3.3,
   "strengthOfOpponents": 1.5,
   "playerId": "b2bcfdb7-8887-4edd-b2a8-4a64d1bf1b86"
  },
  {
   "name": "Stacey Nusser",
   "gender": "Female",
   "team": "Premiere",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 0,
   "losses": 7,
   "pointsWon": 80,
   "totalPointsAgainst": 147,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -67,
   "ppg": 11.4,
   "leagueRank": 185,
   "rating": -3.9,
   "ratingGames": 7,
   "confidence": 62,
   "strengthOfPartners": -3.6,
   "strengthOfOpponents": 0,
   "playerId": "24f324f0-f821-45ef-8278-4b65de08b7b5"
  },
  {
   "name": "Dace Rinkis",
   "gender": "Female",
   "team": "Premiere",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 97,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -71,
   "ppg": 12.1,
   "leagueRank": 182,
   "rating": -2,
   "ratingGames": 8,
   "confidence": 65,
   "strengthOfPartners": -4.4,
   "strengthOfOpponents": 0.8,
   "playerId": "48b33563-664a-462a-9bc6-9d07a9ac932e"
  },
  {
   "name": "Joyce Chedid",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 92,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -76,
   "ppg": 11.5,
   "leagueRank": 184,
   "rating": -3.9,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": -2,
   "strengthOfOpponents": 0.8,
   "playerId": "3a16c2ca-7182-4a2c-bef7-fe9eea5fc33a"
  },
  {
   "name": "Barbara Markoglu",
   "gender": "Female",
   "team": "Premiere",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 85,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -83,
   "ppg": 10.6,
   "leagueRank": 187,
   "rating": -3.4,
   "ratingGames": 8,
   "confidence": 63,
   "strengthOfPartners": -5,
   "strengthOfOpponents": 0.1,
   "playerId": "4ca325bd-f0d7-4b18-b570-c6ef241d2ff5"
  },
  {
   "name": "Deborah Agugliaro",
   "gender": "Female",
   "team": "Premiere",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 81,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -87,
   "ppg": 10.1,
   "leagueRank": 186,
   "rating": -3,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": -3,
   "strengthOfOpponents": 1.7,
   "playerId": "c5ed98db-36e2-4106-8f1e-67ec97fead81"
  },
  {
   "name": "Elizabeth Damico",
   "gender": "Female",
   "team": "Premiere",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 26,
   "wins": 0,
   "losses": 26,
   "pointsWon": 266,
   "totalPointsAgainst": 546,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 26,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -280,
   "ppg": 10.2,
   "leagueRank": 172,
   "rating": -3.9,
   "ratingGames": 26,
   "confidence": 85,
   "strengthOfPartners": -5.2,
   "strengthOfOpponents": 0.5,
   "playerId": "0b2f3e61-0d02-418c-8f96-b5238748091e"
  },
  {
   "name": "Christine Pisapia",
   "gender": "Female",
   "team": "Premiere",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 43,
   "wins": 0,
   "losses": 43,
   "pointsWon": 438,
   "totalPointsAgainst": 903,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 43,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -465,
   "ppg": 10.2,
   "leagueRank": 165,
   "rating": -4.3,
   "ratingGames": 43,
   "confidence": 90,
   "strengthOfPartners": -4.8,
   "strengthOfOpponents": 0.7,
   "playerId": "3f0fc558-80e9-4e47-8ba7-95968d3c336e"
  },
  {
   "name": "Karen Pisano",
   "gender": "Female",
   "team": "Premiere",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 41,
   "wins": 0,
   "losses": 41,
   "pointsWon": 365,
   "totalPointsAgainst": 861,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 41,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -496,
   "ppg": 8.9,
   "leagueRank": 169,
   "rating": -6.4,
   "ratingGames": 41,
   "confidence": 89,
   "strengthOfPartners": -4.5,
   "strengthOfOpponents": 0.3,
   "playerId": "3665068b-4c6d-49b2-9cd4-e3148c984ec7"
  },
  {
   "name": "Sally Sitro",
   "gender": "Female",
   "team": "Premiere",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 72,
   "wins": 0,
   "losses": 72,
   "pointsWon": 699,
   "totalPointsAgainst": 1512,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 72,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -813,
   "ppg": 9.7,
   "leagueRank": 167,
   "rating": -6.2,
   "ratingGames": 72,
   "confidence": 93,
   "strengthOfPartners": -4.3,
   "strengthOfOpponents": 0.2,
   "playerId": "977d5afb-cd69-4327-9e27-4887259d384b"
  },
  {
   "name": "Denise Bonagura",
   "gender": "Female",
   "team": "Premiere",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 90,
   "wins": 0,
   "losses": 90,
   "pointsWon": 963,
   "totalPointsAgainst": 1890,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 90,
   "clutchWins": 0,
   "clutchLosses": 5,
   "winPct": 0,
   "diff": -927,
   "ppg": 10.7,
   "leagueRank": 164,
   "rating": -5.1,
   "ratingGames": 90,
   "confidence": 95,
   "strengthOfPartners": -4.3,
   "strengthOfOpponents": 0.4,
   "playerId": "a188ab11-2879-4292-95dd-6bdd7858b7b9"
  }
 ],
 "teams": [
  {
   "name": "Flemington Green",
   "w": 12,
   "l": 1,
   "pf": 8181,
   "pa": 6972,
   "gw": 286,
   "gl": 130,
   "diff": 1209,
   "gameDiff": 156,
   "power": 1.7,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "West",
   "podName": "East / West",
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
     286,
     130
    ]
   }
  },
  {
   "name": "Montville",
   "w": 11,
   "l": 2,
   "pf": 8410,
   "pa": 6611,
   "gw": 309,
   "gl": 107,
   "diff": 1799,
   "gameDiff": 202,
   "power": 2.4,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "West",
   "podName": "East / West",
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
     309,
     107
    ]
   }
  },
  {
   "name": "Pickleball Kingdom Tinton Falls",
   "w": 10,
   "l": 3,
   "pf": 8166,
   "pa": 7140,
   "gw": 280,
   "gl": 136,
   "diff": 1026,
   "gameDiff": 144,
   "power": 1.2,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "East",
   "podName": "East / West",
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
     280,
     136
    ]
   }
  },
  {
   "name": "Life Time Red Bank",
   "w": 9,
   "l": 4,
   "pf": 7479,
   "pa": 6536,
   "gw": 273,
   "gl": 143,
   "diff": 943,
   "gameDiff": 130,
   "power": 1.2,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "East",
   "podName": "East / West",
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
     273,
     143
    ]
   }
  },
  {
   "name": "Flemington Blue",
   "w": 9,
   "l": 4,
   "pf": 8201,
   "pa": 7243,
   "gw": 269,
   "gl": 147,
   "diff": 958,
   "gameDiff": 122,
   "power": 1.2,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": "West",
   "podName": "East / West",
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
     269,
     147
    ]
   }
  },
  {
   "name": "PKLD",
   "w": 5,
   "l": 8,
   "pf": 7597,
   "pa": 7631,
   "gw": 203,
   "gl": 213,
   "diff": -34,
   "gameDiff": -10,
   "power": 0,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": "East",
   "podName": "East / West",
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
     203,
     213
    ]
   }
  },
  {
   "name": "Picklr Newtown",
   "w": 4,
   "l": 9,
   "pf": 7783,
   "pa": 7667,
   "gw": 193,
   "gl": 223,
   "diff": 116,
   "gameDiff": -30,
   "power": 0,
   "powerRank": 4,
   "pod": 1,
   "reportedPod": "East",
   "podName": "East / West",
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
     193,
     223
    ]
   }
  },
  {
   "name": "Pickleball Lehigh Valley",
   "w": 3,
   "l": 10,
   "pf": 6417,
   "pa": 8160,
   "gw": 87,
   "gl": 321,
   "diff": -1743,
   "gameDiff": -234,
   "power": -1.7,
   "powerRank": 5,
   "pod": 1,
   "reportedPod": "West",
   "podName": "East / West",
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
     87,
     321
    ]
   }
  },
  {
   "name": "Pickleball Kingdom Hillsborough",
   "w": 2,
   "l": 11,
   "pf": 6854,
   "pa": 7133,
   "gw": 152,
   "gl": 256,
   "diff": -279,
   "gameDiff": -104,
   "power": -0.2,
   "powerRank": 4,
   "pod": 1,
   "reportedPod": "West",
   "podName": "East / West",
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
     152,
     256
    ]
   }
  },
  {
   "name": "Premiere",
   "w": 0,
   "l": 13,
   "pf": 4707,
   "pa": 8702,
   "gw": 20,
   "gl": 396,
   "diff": -3995,
   "gameDiff": -376,
   "power": -4.3,
   "powerRank": 5,
   "pod": 1,
   "reportedPod": "East",
   "podName": "East / West",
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
     20,
     396
    ]
   }
  }
 ],
 "duos": [
  {
   "a": "Marie Chen",
   "b": "Vilayvanh Sysounthone",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 3,
   "avgActual": 13,
   "avgExpected": 5.9,
   "aId": "66df26d7-8f8c-44ee-8294-7501f7ce0760",
   "bId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b"
  },
  {
   "a": "Ly Kim",
   "b": "San Yang",
   "team": "Montville",
   "n": 6,
   "w": 6,
   "l": 0,
   "synergy": 2.7,
   "avgActual": 8,
   "avgExpected": 3.5,
   "aId": "749aa09d-25ff-4bd4-b7f1-e1253413a3e6",
   "bId": "ea172a5a-d930-4f15-af1d-d792c4bd37a8"
  },
  {
   "a": "Marie Chen",
   "b": "Kelly Lopinto",
   "team": "Montville",
   "n": 5,
   "w": 5,
   "l": 0,
   "synergy": 2.7,
   "avgActual": 8,
   "avgExpected": 3.2,
   "aId": "66df26d7-8f8c-44ee-8294-7501f7ce0760",
   "bId": "8a1482a3-791c-4ec9-9fae-f9f4f9820296"
  },
  {
   "a": "Sara Mizrahi",
   "b": "Wendi Wolanske",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 2.5,
   "avgActual": 5.3,
   "avgExpected": 0.3,
   "aId": "c190d722-7f9c-49a7-88ae-cbba5f19e7d0",
   "bId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045"
  },
  {
   "a": "Heather Waters",
   "b": "Sulyn Kulick",
   "team": "Picklr Newtown",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 2.4,
   "avgActual": 7.5,
   "avgExpected": 2.7,
   "aId": "406e8166-48fc-410b-99b2-5cbc3534fee3",
   "bId": "d5bb6605-5ea8-42e6-8c85-03402664956d"
  },
  {
   "a": "Christine Steigerwalt",
   "b": "Susan Hughes",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 2.4,
   "avgActual": 8.3,
   "avgExpected": 2.7,
   "aId": "33f1ae41-08db-4067-b5f5-f9324faf93f0",
   "bId": "e204f8ea-5c0b-4182-8af0-f372a67c2132"
  },
  {
   "a": "Kathleen Lynch",
   "b": "Virginia Kenny",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 2.3,
   "avgActual": 3,
   "avgExpected": -1.5,
   "aId": "892b68ae-7d54-456c-82f6-f2514e107d16",
   "bId": "92deb15a-86c4-4f82-8e0e-d95f7bb6cb68"
  },
  {
   "a": "Kara Chubrik",
   "b": "Rani Borusu",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 7,
   "w": 6,
   "l": 1,
   "synergy": 2.3,
   "avgActual": 4.6,
   "avgExpected": 0.9,
   "aId": "6848f02a-1acc-47f8-8743-3525311031a9",
   "bId": "6a8bbc75-9016-4f35-95f5-0e681d1e25e4"
  },
  {
   "a": "Christine Ziegler",
   "b": "Johanna Kreilick",
   "team": "Flemington Blue",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 2.3,
   "avgActual": 7.3,
   "avgExpected": 1.9,
   "aId": "63946930-2dca-489e-8158-028722c045f5",
   "bId": "ccd0807d-67ac-4dbc-a7c7-4b4df3dea598"
  },
  {
   "a": "Ronnie Kostak",
   "b": "Sarah Law",
   "team": "Montville",
   "n": 10,
   "w": 10,
   "l": 0,
   "synergy": 2.3,
   "avgActual": 10.4,
   "avgExpected": 7.1,
   "aId": "1a34ae87-9a09-4766-bdeb-dc8638846f24",
   "bId": "b0666637-423b-42ed-b2a4-02a6d12164c2"
  },
  {
   "a": "Holly Ferguson",
   "b": "Nancy Cook",
   "team": "Flemington Blue",
   "n": 13,
   "w": 9,
   "l": 4,
   "synergy": 2.2,
   "avgActual": 3.7,
   "avgExpected": 0.8,
   "aId": "a1b6d08e-816a-4e07-84f2-616a7050b00b",
   "bId": "c3649296-108a-4a74-ad2a-e045d2fdee4c"
  },
  {
   "a": "Marina Berger",
   "b": "Jasmine Ho",
   "team": "PKLD",
   "n": 9,
   "w": 8,
   "l": 1,
   "synergy": 2.2,
   "avgActual": 5,
   "avgExpected": 1.8,
   "aId": "18052e12-bbc5-4535-b93b-0e11242c27d7",
   "bId": "681fe702-3295-4dba-98a2-15e8aedc2873"
  },
  {
   "a": "Rachel Baluyot",
   "b": "Debi Mcdonald",
   "team": "Montville",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 2.1,
   "avgActual": 9.8,
   "avgExpected": 5.5,
   "aId": "5e265a90-558b-4564-acd8-f358bab162a9",
   "bId": "9d83f1a4-547c-43e9-85b3-cb5fa8391bff"
  },
  {
   "a": "Suzanne Leon",
   "b": "Stacey Cohen",
   "team": "Premiere",
   "n": 9,
   "w": 4,
   "l": 5,
   "synergy": 2.1,
   "avgActual": -1.3,
   "avgExpected": -4.4,
   "aId": "d895a1b4-ebbc-4f93-bca7-4e8b01b40635",
   "bId": "da4d615a-2d9f-4939-be52-1760fb37eb60"
  },
  {
   "a": "Debi Mcdonald",
   "b": "Joanne Rim",
   "team": "Montville",
   "n": 6,
   "w": 6,
   "l": 0,
   "synergy": 2.1,
   "avgActual": 6,
   "avgExpected": 2.5,
   "aId": "9d83f1a4-547c-43e9-85b3-cb5fa8391bff",
   "bId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833"
  },
  {
   "a": "Susan Goeckeler",
   "b": "Julia Hollman",
   "team": "Flemington Green",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.9,
   "avgActual": 8,
   "avgExpected": 4.3,
   "aId": "201e264e-23da-435d-a4b5-0fea908d1098",
   "bId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f"
  },
  {
   "a": "Charlie Trapasso",
   "b": "Ghada Abraham",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 1.9,
   "avgActual": -1.7,
   "avgExpected": -6.1,
   "aId": "2a233243-51cc-4a54-aaab-1297a41ce67a",
   "bId": "2ff1b895-1513-4eba-bfb9-3fc61a2d106a"
  },
  {
   "a": "Maureen Dazzo",
   "b": "Karen Waldon",
   "team": "Flemington Blue",
   "n": 10,
   "w": 9,
   "l": 1,
   "synergy": 1.8,
   "avgActual": 5.2,
   "avgExpected": 2.7,
   "aId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "bId": "c9f10502-3413-4189-87c9-d05ec7accae3"
  },
  {
   "a": "Tammy Dragon",
   "b": "Jamie Levin",
   "team": "Flemington Green",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.8,
   "avgActual": 6.7,
   "avgExpected": 2.4,
   "aId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f",
   "bId": "ff2e2bfb-12b9-4b51-abbd-8b868ce0f78e"
  },
  {
   "a": "Ani Stone",
   "b": "Kelly Lopinto",
   "team": "Montville",
   "n": 11,
   "w": 9,
   "l": 2,
   "synergy": 1.8,
   "avgActual": 7.2,
   "avgExpected": 4.7,
   "aId": "13b0bf6b-9978-4ec3-bfa2-2ea173d47e56",
   "bId": "8a1482a3-791c-4ec9-9fae-f9f4f9820296"
  },
  {
   "a": "Jess Cox",
   "b": "Janine Thompson",
   "team": "Montville",
   "n": 7,
   "w": 7,
   "l": 0,
   "synergy": 1.7,
   "avgActual": 8.4,
   "avgExpected": 5.8,
   "aId": "e8a46252-99c1-405e-857c-d52d9550717a",
   "bId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae"
  },
  {
   "a": "Jacqueline Ho",
   "b": "Rachel Mcgowan",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1.7,
   "avgActual": 3.4,
   "avgExpected": 0.4,
   "aId": "7317ce16-29ce-4976-ae0f-e8af7440ec7b",
   "bId": "f1291bb6-abec-48c1-9730-68eaeead8426"
  },
  {
   "a": "Kimberley Levins",
   "b": "Shanasia Bagnol",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.7,
   "avgActual": 8.8,
   "avgExpected": 5.4,
   "aId": "c132bfd5-ae12-478d-86bc-e483f85cb26a",
   "bId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07"
  },
  {
   "a": "Eileen Clark",
   "b": "Tanyalak Sawangpak",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 1.7,
   "avgActual": -0.2,
   "avgExpected": -3.7,
   "aId": "2abe95e2-0e73-49b6-aca8-689041f98b94",
   "bId": "97f8761c-a825-4f89-9d92-0c8dea9d0065"
  },
  {
   "a": "Kumi Dalton",
   "b": "San Yang",
   "team": "Montville",
   "n": 7,
   "w": 7,
   "l": 0,
   "synergy": 1.7,
   "avgActual": 8.4,
   "avgExpected": 5.7,
   "aId": "0b60e384-c0c5-4859-883c-1183e79437e3",
   "bId": "ea172a5a-d930-4f15-af1d-d792c4bd37a8"
  },
  {
   "a": "Jacqueline Ho",
   "b": "Esha Gajjar",
   "team": "Picklr Newtown",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": 1.6,
   "avgActual": 4.6,
   "avgExpected": 2.2,
   "aId": "7317ce16-29ce-4976-ae0f-e8af7440ec7b",
   "bId": "947cf956-08c0-44d2-9bae-2458fd24c9d0"
  },
  {
   "a": "Lynda Levan",
   "b": "Tammy Dragon",
   "team": "Flemington Green",
   "n": 7,
   "w": 7,
   "l": 0,
   "synergy": 1.6,
   "avgActual": 7.3,
   "avgExpected": 4.7,
   "aId": "ca92ce54-a58c-4bf2-a49b-125be4b376ba",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Holli Lish",
   "b": "Virginie Boutin",
   "team": "Picklr Newtown",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 1.6,
   "avgActual": 4.5,
   "avgExpected": 1.8,
   "aId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "bId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf"
  },
  {
   "a": "Tina Cros",
   "b": "Kimberley Levins",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 11,
   "w": 11,
   "l": 0,
   "synergy": 1.6,
   "avgActual": 9.6,
   "avgExpected": 7.4,
   "aId": "56a497f1-828c-4bec-ad2f-1ed1add39788",
   "bId": "c132bfd5-ae12-478d-86bc-e483f85cb26a"
  },
  {
   "a": "Gina Faccone",
   "b": "Jackie Coneeny",
   "team": "Life Time Red Bank",
   "n": 9,
   "w": 7,
   "l": 2,
   "synergy": 1.6,
   "avgActual": 4.2,
   "avgExpected": 1.9,
   "aId": "9278b092-c3e6-4c05-a09a-998cbde410be",
   "bId": "cee0559f-0285-4e86-9254-128f836efee8"
  },
  {
   "a": "Sulyn Kulick",
   "b": "Jacqueline Hillgrube",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1.6,
   "avgActual": 5.4,
   "avgExpected": 2.6,
   "aId": "d5bb6605-5ea8-42e6-8c85-03402664956d",
   "bId": "d74868c1-242c-4230-8117-fbbd3c41e250"
  },
  {
   "a": "Kayla Gipson",
   "b": "Marina Volpe",
   "team": "PKLD",
   "n": 8,
   "w": 3,
   "l": 5,
   "synergy": 1.6,
   "avgActual": 0.3,
   "avgExpected": -2.2,
   "aId": "cac68244-9c27-49bf-9354-1e9282427426",
   "bId": "cb063892-906f-4769-8815-2a87da5bf426"
  },
  {
   "a": "Kara Chubrik",
   "b": "Sushma Rayapudi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": 1.6,
   "avgActual": 2.5,
   "avgExpected": -0.2,
   "aId": "6848f02a-1acc-47f8-8743-3525311031a9",
   "bId": "ea658d89-a540-405d-9819-9c98a0484f60"
  },
  {
   "a": "Kelly Bowers",
   "b": "Jo Marie Holzhammer",
   "team": "Flemington Blue",
   "n": 7,
   "w": 6,
   "l": 1,
   "synergy": 1.5,
   "avgActual": 4.3,
   "avgExpected": 1.9,
   "aId": "25c2cf33-ede0-4610-85d6-e08cddc05484",
   "bId": "f4af59de-c7a2-4aa4-a3db-1e3856181ffe"
  },
  {
   "a": "Corinne Palma",
   "b": "Virginia Kenny",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 1.5,
   "avgActual": 4.9,
   "avgExpected": 2.5,
   "aId": "84dfc5ee-8326-4420-8d93-6a7ae1b81e15",
   "bId": "92deb15a-86c4-4f82-8e0e-d95f7bb6cb68"
  },
  {
   "a": "Caroline Kinlin",
   "b": "Kathy Baker",
   "team": "Life Time Red Bank",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 1.5,
   "avgActual": 6.7,
   "avgExpected": 4.1,
   "aId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6",
   "bId": "e84d93a0-c527-4a44-a896-ccc20d0ac474"
  },
  {
   "a": "Julia Hollman",
   "b": "Jamie Levin",
   "team": "Flemington Green",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": 1.5,
   "avgActual": 3.9,
   "avgExpected": 1.7,
   "aId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f",
   "bId": "ff2e2bfb-12b9-4b51-abbd-8b868ce0f78e"
  },
  {
   "a": "Karyn Jarmer",
   "b": "Darragh Odonnell",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": 1.5,
   "avgActual": 3.2,
   "avgExpected": 0.7,
   "aId": "301def1b-f1d0-410c-aba8-13c15d2e091e",
   "bId": "3e72d2ad-b218-4f3e-b362-4286543ac449"
  },
  {
   "a": "Holli Lish",
   "b": "Jacqueline Hillgrube",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 1.5,
   "avgActual": 1.4,
   "avgExpected": -1.2,
   "aId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "bId": "d74868c1-242c-4230-8117-fbbd3c41e250"
  },
  {
   "a": "Melissa Mcconnell",
   "b": "Toni Demaio",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.4,
   "avgActual": 8.3,
   "avgExpected": 5.1,
   "aId": "16e36ab6-5591-4a2f-97cf-23be0e69c5ef",
   "bId": "db4adc99-5a82-4911-90f5-3624fda60ee3"
  },
  {
   "a": "Kayla Gipson",
   "b": "Maureen Bruno",
   "team": "PKLD",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": 1.4,
   "avgActual": 1.5,
   "avgExpected": -0.8,
   "aId": "cac68244-9c27-49bf-9354-1e9282427426",
   "bId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7"
  },
  {
   "a": "Chiti Joshi",
   "b": "Virginie Boutin",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 5,
   "l": 0,
   "synergy": 1.4,
   "avgActual": 7.8,
   "avgExpected": 5.2,
   "aId": "86d3ef72-f614-40a4-994d-836a87d21e9e",
   "bId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf"
  },
  {
   "a": "Donna Facconerusin",
   "b": "Kathy Baker",
   "team": "Life Time Red Bank",
   "n": 7,
   "w": 6,
   "l": 1,
   "synergy": 1.4,
   "avgActual": 6.9,
   "avgExpected": 4.6,
   "aId": "e81f3561-3e91-48aa-8430-f177ad30248b",
   "bId": "e84d93a0-c527-4a44-a896-ccc20d0ac474"
  },
  {
   "a": "Denise Bonagura",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": 1.4,
   "avgActual": -8.8,
   "avgExpected": -11.1,
   "aId": "a188ab11-2879-4292-95dd-6bdd7858b7b9",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Rachel Levkov",
   "b": "Marie Walsh Mccarty",
   "team": "Life Time Red Bank",
   "n": 9,
   "w": 8,
   "l": 1,
   "synergy": 1.4,
   "avgActual": 6.4,
   "avgExpected": 4.4,
   "aId": "067afbd0-d803-4eb0-b467-3af2930f18af",
   "bId": "f7f80e1e-cebe-432b-9862-1120daaba26e"
  },
  {
   "a": "Stephanie Ho",
   "b": "Paula Cushing",
   "team": "PKLD",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.4,
   "avgActual": 6.5,
   "avgExpected": 3.7,
   "aId": "815aa4ab-dc28-4202-bd71-c0209705cf1a",
   "bId": "f8a42c6f-43b2-4769-b0ed-a1d648353e04"
  },
  {
   "a": "Angie Ratkowitz",
   "b": "Joanne Rim",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 6.3,
   "avgExpected": 3.3,
   "aId": "2912d9de-09e7-4b21-b93e-ae84f2f8fe93",
   "bId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833"
  },
  {
   "a": "Christine Pisapia",
   "b": "Sally Sitro",
   "team": "Premiere",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": 1.3,
   "avgActual": -12,
   "avgExpected": -14.3,
   "aId": "3f0fc558-80e9-4e47-8ba7-95968d3c336e",
   "bId": "977d5afb-cd69-4327-9e27-4887259d384b"
  },
  {
   "a": "Roe Palermo",
   "b": "Stacey Cohen",
   "team": "Premiere",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 2.3,
   "avgExpected": -0.3,
   "aId": "d86280ad-5733-417d-af40-42a66c14b874",
   "bId": "da4d615a-2d9f-4939-be52-1760fb37eb60"
  },
  {
   "a": "Dawn Dalessio",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 9,
   "w": 1,
   "l": 8,
   "synergy": 1.3,
   "avgActual": -8.2,
   "avgExpected": -10,
   "aId": "aecabaca-f05b-489f-87d6-afacfd32295c",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Darlene Fusco",
   "b": "Ghada Abraham",
   "team": "Pickleball Lehigh Valley",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": 1.3,
   "avgActual": -2.7,
   "avgExpected": -4.8,
   "aId": "0b40bb1c-5eb7-4684-a979-bb55ba7cf3e4",
   "bId": "2ff1b895-1513-4eba-bfb9-3fc61a2d106a"
  },
  {
   "a": "Mary Brashier",
   "b": "Johanna Kreilick",
   "team": "Flemington Blue",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 2.7,
   "avgExpected": -0.4,
   "aId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45",
   "bId": "ccd0807d-67ac-4dbc-a7c7-4b4df3dea598"
  },
  {
   "a": "Grace Brennan",
   "b": "Tammy Dragon",
   "team": "Flemington Green",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.3,
   "avgActual": 9,
   "avgExpected": 6.1,
   "aId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Vera Wong",
   "b": "Janine Thompson",
   "team": "Montville",
   "n": 10,
   "w": 8,
   "l": 2,
   "synergy": 1.2,
   "avgActual": 4.7,
   "avgExpected": 3,
   "aId": "09ff18df-a4f9-4af7-808b-d8ceca5d1c57",
   "bId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae"
  },
  {
   "a": "Maureen Murphy",
   "b": "Jenna Haas",
   "team": "Pickleball Lehigh Valley",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": 1.2,
   "avgActual": 0,
   "avgExpected": -1.9,
   "aId": "294d9682-5231-4d0b-ab16-cf9f8bfb99bc",
   "bId": "b5c2a59a-34f6-4b86-ac00-0a2d46082870"
  },
  {
   "a": "Virginie Boutin",
   "b": "Jacqueline Hillgrube",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 1.2,
   "avgActual": 5.6,
   "avgExpected": 3.5,
   "aId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf",
   "bId": "d74868c1-242c-4230-8117-fbbd3c41e250"
  },
  {
   "a": "Linda Johns",
   "b": "Linda Seemann",
   "team": "PKLD",
   "n": 9,
   "w": 4,
   "l": 5,
   "synergy": 1.2,
   "avgActual": -0.4,
   "avgExpected": -2.2,
   "aId": "36cebb3b-4b08-456f-91f6-6fcdf4262e73",
   "bId": "7ae5ec6e-df01-41bd-b4e7-85522efbbd2c"
  },
  {
   "a": "Marianne Rosato",
   "b": "Tammy Dragon",
   "team": "Flemington Green",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": 1.2,
   "avgActual": 8,
   "avgExpected": 6.2,
   "aId": "c6fa0543-ddb2-46bf-83dc-f08f731c3eb3",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Meghan Klein",
   "b": "Monika Torbus",
   "team": "Flemington Blue",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1.2,
   "avgActual": 4.6,
   "avgExpected": 2.4,
   "aId": "0b21bd3b-0ab8-4dc8-9b09-5c47b57d5909",
   "bId": "8f56fb31-09f6-4c12-aa46-6b2f56433f3d"
  },
  {
   "a": "Karen Waldon",
   "b": "Jo Marie Holzhammer",
   "team": "Flemington Blue",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 1.2,
   "avgActual": 4.5,
   "avgExpected": 2.5,
   "aId": "c9f10502-3413-4189-87c9-d05ec7accae3",
   "bId": "f4af59de-c7a2-4aa4-a3db-1e3856181ffe"
  },
  {
   "a": "Paula De Nisc",
   "b": "Denise Bonagura",
   "team": "Premiere",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 1.2,
   "avgActual": -8,
   "avgExpected": -10.4,
   "aId": "069b6990-9fae-4294-bf0a-2e428a9f763e",
   "bId": "a188ab11-2879-4292-95dd-6bdd7858b7b9"
  },
  {
   "a": "Annette Marsh",
   "b": "Elizabeth Biehl",
   "team": "Flemington Green",
   "n": 8,
   "w": 5,
   "l": 3,
   "synergy": 1.2,
   "avgActual": 2.9,
   "avgExpected": 1.2,
   "aId": "5db7fb50-d1a1-4c3f-8d61-34ca1947300c",
   "bId": "a10029d9-c75f-4a33-98cd-6173faa99ddc"
  },
  {
   "a": "Julia Hollman",
   "b": "Diane Bracco",
   "team": "Flemington Green",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": 1.2,
   "avgActual": 6.4,
   "avgExpected": 4.6,
   "aId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f",
   "bId": "c7dd526f-b8fe-4172-977d-912044350954"
  },
  {
   "a": "Annette Marsh",
   "b": "Sheila Curran",
   "team": "Flemington Green",
   "n": 9,
   "w": 7,
   "l": 2,
   "synergy": 1.2,
   "avgActual": 3.6,
   "avgExpected": 1.9,
   "aId": "5db7fb50-d1a1-4c3f-8d61-34ca1947300c",
   "bId": "bbb3cbbd-edc3-4fa6-adef-800076f97402"
  },
  {
   "a": "Esha Gajjar",
   "b": "Rachel Mcgowan",
   "team": "Picklr Newtown",
   "n": 16,
   "w": 12,
   "l": 4,
   "synergy": 1.1,
   "avgActual": 3.9,
   "avgExpected": 2.6,
   "aId": "947cf956-08c0-44d2-9bae-2458fd24c9d0",
   "bId": "f1291bb6-abec-48c1-9730-68eaeead8426"
  },
  {
   "a": "Marianne Rosato",
   "b": "Lynda Levan",
   "team": "Flemington Green",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 1.1,
   "avgActual": 4,
   "avgExpected": 2.2,
   "aId": "c6fa0543-ddb2-46bf-83dc-f08f731c3eb3",
   "bId": "ca92ce54-a58c-4bf2-a49b-125be4b376ba"
  },
  {
   "a": "Lynne Silber",
   "b": "Sherry Sili",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 1.1,
   "avgActual": 1.3,
   "avgExpected": -1.3,
   "aId": "58252bb7-5aa1-4dbd-85ba-e7ccbc56d64c",
   "bId": "e3874889-50a3-472f-aada-20f41ce1bc3f"
  },
  {
   "a": "Johanna Kreilick",
   "b": "Peggy Matzen",
   "team": "Flemington Blue",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.1,
   "avgActual": 1.8,
   "avgExpected": -0.4,
   "aId": "ccd0807d-67ac-4dbc-a7c7-4b4df3dea598",
   "bId": "d64631c2-5086-4d28-b93e-26c8661af87b"
  },
  {
   "a": "Virginie Boutin",
   "b": "Lori Wild",
   "team": "Picklr Newtown",
   "n": 19,
   "w": 12,
   "l": 7,
   "synergy": 1.1,
   "avgActual": 2.1,
   "avgExpected": 0.8,
   "aId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf",
   "bId": "b1066a81-7537-4512-939d-5acbf11ef9aa"
  },
  {
   "a": "Jackie Coneeny",
   "b": "Caroline Kinlin",
   "team": "Life Time Red Bank",
   "n": 20,
   "w": 11,
   "l": 9,
   "synergy": 1.1,
   "avgActual": 1.6,
   "avgExpected": 0.3,
   "aId": "cee0559f-0285-4e86-9254-128f836efee8",
   "bId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6"
  },
  {
   "a": "Jeannine Calhoun",
   "b": "Tammy Dragon",
   "team": "Flemington Green",
   "n": 10,
   "w": 9,
   "l": 1,
   "synergy": 1.1,
   "avgActual": 9.4,
   "avgExpected": 7.9,
   "aId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Janice Aliberti",
   "b": "Annette Marsh",
   "team": "Flemington Green",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": 1.1,
   "avgActual": 1.8,
   "avgExpected": 0.2,
   "aId": "078bc1a3-2897-4dc0-ae17-26b349108047",
   "bId": "5db7fb50-d1a1-4c3f-8d61-34ca1947300c"
  },
  {
   "a": "Olga Kim",
   "b": "Kayla Gipson",
   "team": "PKLD",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": 1.1,
   "avgActual": 0.5,
   "avgExpected": -1.3,
   "aId": "4f6ef7ac-2fb1-4903-9ebe-29391c3bab81",
   "bId": "cac68244-9c27-49bf-9354-1e9282427426"
  },
  {
   "a": "Grace Brennan",
   "b": "Jeannine Calhoun",
   "team": "Flemington Green",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.1,
   "avgActual": 5.7,
   "avgExpected": 3.2,
   "aId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "bId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc"
  },
  {
   "a": "Nami Huang",
   "b": "Denise Stevens",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.1,
   "avgActual": -1.3,
   "avgExpected": -3.9,
   "aId": "481c21f0-8481-47e8-9eba-9ab21c167cf4",
   "bId": "fc2f208d-f6cc-4d5c-98d8-3f40e5856576"
  },
  {
   "a": "Brittany Messing",
   "b": "Kathy Baker",
   "team": "Life Time Red Bank",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.1,
   "avgActual": 2,
   "avgExpected": -0.1,
   "aId": "233811c2-7a6f-48f1-beb9-35c581eaf9d5",
   "bId": "e84d93a0-c527-4a44-a896-ccc20d0ac474"
  },
  {
   "a": "Joanne Rim",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 12,
   "w": 9,
   "l": 3,
   "synergy": 1,
   "avgActual": 4.3,
   "avgExpected": 3,
   "aId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Kelly Bowers",
   "b": "Jessica Wormeck",
   "team": "Flemington Blue",
   "n": 15,
   "w": 10,
   "l": 5,
   "synergy": 1,
   "avgActual": 3.6,
   "avgExpected": 2.3,
   "aId": "25c2cf33-ede0-4610-85d6-e08cddc05484",
   "bId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9"
  },
  {
   "a": "Kelly Bowers",
   "b": "Peggy Matzen",
   "team": "Flemington Blue",
   "n": 8,
   "w": 5,
   "l": 3,
   "synergy": 1,
   "avgActual": 2.6,
   "avgExpected": 1.2,
   "aId": "25c2cf33-ede0-4610-85d6-e08cddc05484",
   "bId": "d64631c2-5086-4d28-b93e-26c8661af87b"
  },
  {
   "a": "Nikki Nigro",
   "b": "Lay Wassana",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 1,
   "avgActual": 0.4,
   "avgExpected": -1.4,
   "aId": "01c2e4d1-3738-4ee6-8878-4a2559ec006a",
   "bId": "875dfc40-0613-428f-8bb7-0e9f29e7ee78"
  },
  {
   "a": "Tina Cros",
   "b": "Amy Wondrack",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 8,
   "w": 6,
   "l": 2,
   "synergy": 1,
   "avgActual": 2.9,
   "avgExpected": 1.3,
   "aId": "56a497f1-828c-4bec-ad2f-1ed1add39788",
   "bId": "fa858fcb-0eed-4ab9-94ea-efec4132e791"
  },
  {
   "a": "Toni Demaio",
   "b": "Susana Palumbo",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1,
   "avgActual": 4.2,
   "avgExpected": 2.5,
   "aId": "db4adc99-5a82-4911-90f5-3624fda60ee3",
   "bId": "fa88f51d-14cc-4f01-ace6-505565019abb"
  },
  {
   "a": "Elizabeth Damico",
   "b": "Linda Iacono",
   "team": "Premiere",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 1,
   "avgActual": -9.5,
   "avgExpected": -11.4,
   "aId": "0b2f3e61-0d02-418c-8f96-b5238748091e",
   "bId": "de5f989a-61bd-45ff-8be9-1168a4ec65e7"
  },
  {
   "a": "Janice Aliberti",
   "b": "Elizabeth Biehl",
   "team": "Flemington Green",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1,
   "avgActual": 5.3,
   "avgExpected": 3.2,
   "aId": "078bc1a3-2897-4dc0-ae17-26b349108047",
   "bId": "a10029d9-c75f-4a33-98cd-6173faa99ddc"
  },
  {
   "a": "Gina Faccone",
   "b": "Kathleen Nitti",
   "team": "Life Time Red Bank",
   "n": 19,
   "w": 13,
   "l": 6,
   "synergy": 1,
   "avgActual": 3.3,
   "avgExpected": 2,
   "aId": "9278b092-c3e6-4c05-a09a-998cbde410be",
   "bId": "e6d3fe0a-88ab-4a56-8461-fc162ab5d308"
  },
  {
   "a": "Nami Huang",
   "b": "Sandy Hess",
   "team": "Pickleball Lehigh Valley",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": 1,
   "avgActual": -4.6,
   "avgExpected": -6.3,
   "aId": "481c21f0-8481-47e8-9eba-9ab21c167cf4",
   "bId": "bec84964-d6ad-4c96-8abb-2f204bd1e64b"
  },
  {
   "a": "Rachel Levkov",
   "b": "Marian Kingston",
   "team": "Life Time Red Bank",
   "n": 12,
   "w": 8,
   "l": 4,
   "synergy": 1,
   "avgActual": 4.3,
   "avgExpected": 2.9,
   "aId": "067afbd0-d803-4eb0-b467-3af2930f18af",
   "bId": "0e5a80ef-a9db-4089-841d-f3083efff2a6"
  },
  {
   "a": "Stacey Cohen",
   "b": "Linda Iacono",
   "team": "Premiere",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 1,
   "avgActual": -0.6,
   "avgExpected": -2.5,
   "aId": "da4d615a-2d9f-4939-be52-1760fb37eb60",
   "bId": "de5f989a-61bd-45ff-8be9-1168a4ec65e7"
  },
  {
   "a": "Eileen Clark",
   "b": "Megan Curren",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 8,
   "w": 1,
   "l": 7,
   "synergy": 1,
   "avgActual": -4.4,
   "avgExpected": -5.9,
   "aId": "2abe95e2-0e73-49b6-aca8-689041f98b94",
   "bId": "6764cb03-b6a2-4b85-95c7-f6ab7d00f203"
  },
  {
   "a": "Jenna Haas",
   "b": "Susan Hughes",
   "team": "Pickleball Lehigh Valley",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 1,
   "avgActual": 2.2,
   "avgExpected": 0.3,
   "aId": "b5c2a59a-34f6-4b86-ac00-0a2d46082870",
   "bId": "e204f8ea-5c0b-4182-8af0-f372a67c2132"
  },
  {
   "a": "Maria Borges",
   "b": "Ly Kim",
   "team": "Montville",
   "n": 7,
   "w": 6,
   "l": 1,
   "synergy": 1,
   "avgActual": 4.4,
   "avgExpected": 2.9,
   "aId": "6bb662c7-ff1f-44b2-ad03-07a4c87eb51a",
   "bId": "749aa09d-25ff-4bd4-b7f1-e1253413a3e6"
  },
  {
   "a": "Lenore David",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": 1,
   "avgActual": -8.7,
   "avgExpected": -10.3,
   "aId": "c5c674c6-e1c9-4f4b-96bf-873e84931042",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Hope Lo",
   "b": "Kelly Lopinto",
   "team": "Montville",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1,
   "avgActual": 5.2,
   "avgExpected": 3.3,
   "aId": "5f062913-9951-481b-8e1d-fee0093e68f2",
   "bId": "8a1482a3-791c-4ec9-9fae-f9f4f9820296"
  },
  {
   "a": "Lay Wassana",
   "b": "Sushma Rayapudi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 3.5,
   "avgExpected": 2,
   "aId": "875dfc40-0613-428f-8bb7-0e9f29e7ee78",
   "bId": "ea658d89-a540-405d-9819-9c98a0484f60"
  },
  {
   "a": "Jacqueline Ho",
   "b": "Pam Mcdannell",
   "team": "Picklr Newtown",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 1.5,
   "avgExpected": -0.2,
   "aId": "7317ce16-29ce-4976-ae0f-e8af7440ec7b",
   "bId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "a": "Sally Sitro",
   "b": "Lenore David",
   "team": "Premiere",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": 0.9,
   "avgActual": -8.8,
   "avgExpected": -10.4,
   "aId": "977d5afb-cd69-4327-9e27-4887259d384b",
   "bId": "c5c674c6-e1c9-4f4b-96bf-873e84931042"
  },
  {
   "a": "Mary Marger",
   "b": "Denise Stevens",
   "team": "Pickleball Lehigh Valley",
   "n": 11,
   "w": 2,
   "l": 9,
   "synergy": 0.9,
   "avgActual": -2.7,
   "avgExpected": -4,
   "aId": "4f9985c1-7c99-4816-9ddf-c45dc6dd9d7c",
   "bId": "fc2f208d-f6cc-4d5c-98d8-3f40e5856576"
  },
  {
   "a": "Kim Allaga",
   "b": "Rani Borusu",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 0.6,
   "avgExpected": -1,
   "aId": "4986f918-309d-4d39-abde-336bc27ae79d",
   "bId": "6a8bbc75-9016-4f35-95f5-0e681d1e25e4"
  },
  {
   "a": "Elizabeth Biehl",
   "b": "Diane Bracco",
   "team": "Flemington Green",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 3.8,
   "avgExpected": 1.9,
   "aId": "a10029d9-c75f-4a33-98cd-6173faa99ddc",
   "bId": "c7dd526f-b8fe-4172-977d-912044350954"
  },
  {
   "a": "Sally Sitro",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0.9,
   "avgActual": -10.2,
   "avgExpected": -12,
   "aId": "977d5afb-cd69-4327-9e27-4887259d384b",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Diana Macri",
   "b": "Sally Sitro",
   "team": "Premiere",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": 0.9,
   "avgActual": -12.2,
   "avgExpected": -13.8,
   "aId": "288693fd-92c5-429d-8f1f-96206a0eb640",
   "bId": "977d5afb-cd69-4327-9e27-4887259d384b"
  },
  {
   "a": "Kathleen Nitti",
   "b": "Marie Walsh Mccarty",
   "team": "Life Time Red Bank",
   "n": 13,
   "w": 9,
   "l": 4,
   "synergy": 0.9,
   "avgActual": 1.3,
   "avgExpected": 0.2,
   "aId": "e6d3fe0a-88ab-4a56-8461-fc162ab5d308",
   "bId": "f7f80e1e-cebe-432b-9862-1120daaba26e"
  },
  {
   "a": "Donna Finn",
   "b": "Toni Demaio",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 4.8,
   "avgExpected": 3,
   "aId": "beb3bf0b-c34b-4687-a7d4-a66dca81e5b6",
   "bId": "db4adc99-5a82-4911-90f5-3624fda60ee3"
  },
  {
   "a": "Maureen Dazzo",
   "b": "Nancy Cook",
   "team": "Flemington Blue",
   "n": 7,
   "w": 7,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 7.6,
   "avgExpected": 6.2,
   "aId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "bId": "c3649296-108a-4a74-ad2a-e045d2fdee4c"
  },
  {
   "a": "Olga Kim",
   "b": "Maureen Bruno",
   "team": "PKLD",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.9,
   "avgActual": -1.2,
   "avgExpected": -2.7,
   "aId": "4f6ef7ac-2fb1-4903-9ebe-29391c3bab81",
   "bId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7"
  },
  {
   "a": "Olga Kim",
   "b": "Linda Seemann",
   "team": "PKLD",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 2.2,
   "avgExpected": 0.5,
   "aId": "4f6ef7ac-2fb1-4903-9ebe-29391c3bab81",
   "bId": "7ae5ec6e-df01-41bd-b4e7-85522efbbd2c"
  },
  {
   "a": "Megan Curren",
   "b": "Sushma Rayapudi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 5,
   "avgExpected": 3.2,
   "aId": "6764cb03-b6a2-4b85-95c7-f6ab7d00f203",
   "bId": "ea658d89-a540-405d-9819-9c98a0484f60"
  },
  {
   "a": "Theresa Corderi",
   "b": "Debi Mcdonald",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 5.7,
   "avgExpected": 3.7,
   "aId": "5a35b4ac-7b94-48d4-bd8f-d9c327751821",
   "bId": "9d83f1a4-547c-43e9-85b3-cb5fa8391bff"
  },
  {
   "a": "Maria Borges",
   "b": "San Yang",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 10.3,
   "avgExpected": 8.3,
   "aId": "6bb662c7-ff1f-44b2-ad03-07a4c87eb51a",
   "bId": "ea172a5a-d930-4f15-af1d-d792c4bd37a8"
  },
  {
   "a": "Holli Lish",
   "b": "Kathy Chisholm",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 8,
   "avgExpected": 5.8,
   "aId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "bId": "cb9d90de-b0eb-41d0-a16c-241d3ffe53a0"
  },
  {
   "a": "Kathy Chisholm",
   "b": "Rachel Mcgowan",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 7.3,
   "avgExpected": 5.2,
   "aId": "cb9d90de-b0eb-41d0-a16c-241d3ffe53a0",
   "bId": "f1291bb6-abec-48c1-9730-68eaeead8426"
  },
  {
   "a": "Sulyn Kulick",
   "b": "Lisa Yuskevich",
   "team": "Picklr Newtown",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 0.5,
   "avgExpected": -1.2,
   "aId": "d5bb6605-5ea8-42e6-8c85-03402664956d",
   "bId": "f03105d3-576a-4955-909a-24c18a087d1e"
  },
  {
   "a": "Theresa Corderi",
   "b": "Ly Kim",
   "team": "Montville",
   "n": 12,
   "w": 9,
   "l": 3,
   "synergy": 0.8,
   "avgActual": 4.4,
   "avgExpected": 3.3,
   "aId": "5a35b4ac-7b94-48d4-bd8f-d9c327751821",
   "bId": "749aa09d-25ff-4bd4-b7f1-e1253413a3e6"
  },
  {
   "a": "Meghan Klein",
   "b": "Jessica Wormeck",
   "team": "Flemington Blue",
   "n": 15,
   "w": 10,
   "l": 5,
   "synergy": 0.8,
   "avgActual": 3.1,
   "avgExpected": 2.1,
   "aId": "0b21bd3b-0ab8-4dc8-9b09-5c47b57d5909",
   "bId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9"
  },
  {
   "a": "Karen Waldon",
   "b": "Peggy Matzen",
   "team": "Flemington Blue",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": 0.8,
   "avgActual": 2.5,
   "avgExpected": 1.2,
   "aId": "c9f10502-3413-4189-87c9-d05ec7accae3",
   "bId": "d64631c2-5086-4d28-b93e-26c8661af87b"
  },
  {
   "a": "Ani Stone",
   "b": "Hope Lo",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 3,
   "avgExpected": 1.2,
   "aId": "13b0bf6b-9978-4ec3-bfa2-2ea173d47e56",
   "bId": "5f062913-9951-481b-8e1d-fee0093e68f2"
  },
  {
   "a": "Nikki Nigro",
   "b": "Tanyalak Sawangpak",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 10,
   "w": 3,
   "l": 7,
   "synergy": 0.8,
   "avgActual": -1.1,
   "avgExpected": -2.3,
   "aId": "01c2e4d1-3738-4ee6-8878-4a2559ec006a",
   "bId": "97f8761c-a825-4f89-9d92-0c8dea9d0065"
  },
  {
   "a": "Mary Marger",
   "b": "Kathleen Rex",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 0.7,
   "avgExpected": -1.1,
   "aId": "4f9985c1-7c99-4816-9ddf-c45dc6dd9d7c",
   "bId": "fce6db61-c25e-4d8c-a774-6d32b85c92d8"
  },
  {
   "a": "Corinne Palma",
   "b": "Amy Wondrack",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 1.8,
   "avgExpected": 0.1,
   "aId": "84dfc5ee-8326-4420-8d93-6a7ae1b81e15",
   "bId": "fa858fcb-0eed-4ab9-94ea-efec4132e791"
  },
  {
   "a": "Olga Turova",
   "b": "Kayla Gipson",
   "team": "PKLD",
   "n": 11,
   "w": 3,
   "l": 8,
   "synergy": 0.8,
   "avgActual": -3,
   "avgExpected": -4.1,
   "aId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f",
   "bId": "cac68244-9c27-49bf-9354-1e9282427426"
  },
  {
   "a": "Kumi Dalton",
   "b": "Joanne Rim",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 5,
   "avgExpected": 3.1,
   "aId": "0b60e384-c0c5-4859-883c-1183e79437e3",
   "bId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833"
  },
  {
   "a": "Nikki Nigro",
   "b": "Kim Allaga",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": 0.8,
   "avgActual": 2.4,
   "avgExpected": 1.1,
   "aId": "01c2e4d1-3738-4ee6-8878-4a2559ec006a",
   "bId": "4986f918-309d-4d39-abde-336bc27ae79d"
  },
  {
   "a": "Kumi Dalton",
   "b": "Janine Thompson",
   "team": "Montville",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.8,
   "avgActual": 3.3,
   "avgExpected": 2,
   "aId": "0b60e384-c0c5-4859-883c-1183e79437e3",
   "bId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae"
  },
  {
   "a": "Darragh Odonnell",
   "b": "Donna Finn",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.8,
   "avgActual": 4.7,
   "avgExpected": 3.4,
   "aId": "3e72d2ad-b218-4f3e-b362-4286543ac449",
   "bId": "beb3bf0b-c34b-4687-a7d4-a66dca81e5b6"
  },
  {
   "a": "Sandy Hess",
   "b": "Trena Hahn",
   "team": "Pickleball Lehigh Valley",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": 0.8,
   "avgActual": -6.2,
   "avgExpected": -7.5,
   "aId": "bec84964-d6ad-4c96-8abb-2f204bd1e64b",
   "bId": "c40f8a3d-21b9-45d0-bbdc-1b1ca6f5a15a"
  },
  {
   "a": "Mary Brashier",
   "b": "Holly Ferguson",
   "team": "Flemington Blue",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.8,
   "avgActual": -3,
   "avgExpected": -4.9,
   "aId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45",
   "bId": "a1b6d08e-816a-4e07-84f2-616a7050b00b"
  },
  {
   "a": "Sally Webb",
   "b": "Sara Mizrahi",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 4.3,
   "avgExpected": 2.7,
   "aId": "3f572d6d-ebf9-407f-a3e0-999a7b995802",
   "bId": "c190d722-7f9c-49a7-88ae-cbba5f19e7d0"
  },
  {
   "a": "Sulyn Kulick",
   "b": "Pam Mcdannell",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.8,
   "avgActual": 2.8,
   "avgExpected": 1.4,
   "aId": "d5bb6605-5ea8-42e6-8c85-03402664956d",
   "bId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "a": "Maria Borges",
   "b": "Vilayvanh Sysounthone",
   "team": "Montville",
   "n": 7,
   "w": 7,
   "l": 0,
   "synergy": 0.8,
   "avgActual": 5.7,
   "avgExpected": 4.4,
   "aId": "6bb662c7-ff1f-44b2-ad03-07a4c87eb51a",
   "bId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b"
  },
  {
   "a": "Sally Webb",
   "b": "Corinne Palma",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.8,
   "avgActual": 7.3,
   "avgExpected": 5.6,
   "aId": "3f572d6d-ebf9-407f-a3e0-999a7b995802",
   "bId": "84dfc5ee-8326-4420-8d93-6a7ae1b81e15"
  },
  {
   "a": "Kathleen Lynch",
   "b": "Amy Wondrack",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 13,
   "w": 8,
   "l": 5,
   "synergy": 0.7,
   "avgActual": 1.2,
   "avgExpected": 0.3,
   "aId": "892b68ae-7d54-456c-82f6-f2514e107d16",
   "bId": "fa858fcb-0eed-4ab9-94ea-efec4132e791"
  },
  {
   "a": "Karyn Jarmer",
   "b": "Wendi Wolanske",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 9,
   "avgExpected": 7.4,
   "aId": "301def1b-f1d0-410c-aba8-13c15d2e091e",
   "bId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045"
  },
  {
   "a": "Nikki Nigro",
   "b": "Eileen Clark",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": 0.7,
   "avgActual": 0.3,
   "avgExpected": -0.7,
   "aId": "01c2e4d1-3738-4ee6-8878-4a2559ec006a",
   "bId": "2abe95e2-0e73-49b6-aca8-689041f98b94"
  },
  {
   "a": "Marina Berger",
   "b": "Paula Cushing",
   "team": "PKLD",
   "n": 22,
   "w": 14,
   "l": 8,
   "synergy": 0.7,
   "avgActual": 2.3,
   "avgExpected": 1.5,
   "aId": "18052e12-bbc5-4535-b93b-0e11242c27d7",
   "bId": "f8a42c6f-43b2-4769-b0ed-a1d648353e04"
  },
  {
   "a": "Kelly Bowers",
   "b": "Monika Torbus",
   "team": "Flemington Blue",
   "n": 9,
   "w": 7,
   "l": 2,
   "synergy": 0.7,
   "avgActual": 5.4,
   "avgExpected": 4.4,
   "aId": "25c2cf33-ede0-4610-85d6-e08cddc05484",
   "bId": "8f56fb31-09f6-4c12-aa46-6b2f56433f3d"
  },
  {
   "a": "Ghada Abraham",
   "b": "Jenna Haas",
   "team": "Pickleball Lehigh Valley",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": 0.7,
   "avgActual": 0.9,
   "avgExpected": -0.1,
   "aId": "2ff1b895-1513-4eba-bfb9-3fc61a2d106a",
   "bId": "b5c2a59a-34f6-4b86-ac00-0a2d46082870"
  },
  {
   "a": "Jasmine Ho",
   "b": "Marina Volpe",
   "team": "PKLD",
   "n": 13,
   "w": 9,
   "l": 4,
   "synergy": 0.7,
   "avgActual": 1.5,
   "avgExpected": 0.6,
   "aId": "681fe702-3295-4dba-98a2-15e8aedc2873",
   "bId": "cb063892-906f-4769-8815-2a87da5bf426"
  },
  {
   "a": "Janice Aliberti",
   "b": "Marianne Rosato",
   "team": "Flemington Green",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 3.8,
   "avgExpected": 2.5,
   "aId": "078bc1a3-2897-4dc0-ae17-26b349108047",
   "bId": "c6fa0543-ddb2-46bf-83dc-f08f731c3eb3"
  },
  {
   "a": "Trena Hahn",
   "b": "Jean Dalstad",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0.7,
   "avgActual": -5.3,
   "avgExpected": -7,
   "aId": "c40f8a3d-21b9-45d0-bbdc-1b1ca6f5a15a",
   "bId": "eb91adfb-2dda-4f7d-b4d5-8c2dfc075087"
  },
  {
   "a": "Kimberley Levins",
   "b": "Wendi Wolanske",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 8,
   "w": 8,
   "l": 0,
   "synergy": 0.7,
   "avgActual": 8.1,
   "avgExpected": 7,
   "aId": "c132bfd5-ae12-478d-86bc-e483f85cb26a",
   "bId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045"
  },
  {
   "a": "Lori Wild",
   "b": "Rachel Mcgowan",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.7,
   "avgActual": 0.6,
   "avgExpected": -0.7,
   "aId": "b1066a81-7537-4512-939d-5acbf11ef9aa",
   "bId": "f1291bb6-abec-48c1-9730-68eaeead8426"
  },
  {
   "a": "Ronnie Kostak",
   "b": "Vilayvanh Sysounthone",
   "team": "Montville",
   "n": 11,
   "w": 11,
   "l": 0,
   "synergy": 0.7,
   "avgActual": 5.8,
   "avgExpected": 4.9,
   "aId": "1a34ae87-9a09-4766-bdeb-dc8638846f24",
   "bId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b"
  },
  {
   "a": "Karen Kelly",
   "b": "Kimberley Levins",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 1.3,
   "avgExpected": -0.2,
   "aId": "07767191-9167-4314-973d-3798ae6265a9",
   "bId": "c132bfd5-ae12-478d-86bc-e483f85cb26a"
  },
  {
   "a": "Jeanmarie Farkouh",
   "b": "Virginia Kenny",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.7,
   "avgActual": 3.7,
   "avgExpected": 2,
   "aId": "24c2ba9d-4af9-41c8-9a2c-ad9631349481",
   "bId": "92deb15a-86c4-4f82-8e0e-d95f7bb6cb68"
  },
  {
   "a": "Charlie Trapasso",
   "b": "Jean Dalstad",
   "team": "Pickleball Lehigh Valley",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": 0.7,
   "avgActual": -3.8,
   "avgExpected": -5.1,
   "aId": "2a233243-51cc-4a54-aaab-1297a41ce67a",
   "bId": "eb91adfb-2dda-4f7d-b4d5-8c2dfc075087"
  },
  {
   "a": "Vera Wong",
   "b": "Maria Borges",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.7,
   "avgActual": 11,
   "avgExpected": 9.4,
   "aId": "09ff18df-a4f9-4af7-808b-d8ceca5d1c57",
   "bId": "6bb662c7-ff1f-44b2-ad03-07a4c87eb51a"
  },
  {
   "a": "Denise Stevens",
   "b": "Kathleen Rex",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0.6,
   "avgActual": -2.2,
   "avgExpected": -3.5,
   "aId": "fc2f208d-f6cc-4d5c-98d8-3f40e5856576",
   "bId": "fce6db61-c25e-4d8c-a774-6d32b85c92d8"
  },
  {
   "a": "Ly Kim",
   "b": "Cheryl Brodsky",
   "team": "Montville",
   "n": 12,
   "w": 9,
   "l": 3,
   "synergy": 0.6,
   "avgActual": 4.5,
   "avgExpected": 3.8,
   "aId": "749aa09d-25ff-4bd4-b7f1-e1253413a3e6",
   "bId": "aca67666-3f71-498b-9ef7-c24729d89030"
  },
  {
   "a": "Jeannine Calhoun",
   "b": "Diane Bracco",
   "team": "Flemington Green",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 3.8,
   "avgExpected": 2.5,
   "aId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc",
   "bId": "c7dd526f-b8fe-4172-977d-912044350954"
  },
  {
   "a": "Kelly Bowers",
   "b": "Holly Ferguson",
   "team": "Flemington Blue",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 4.2,
   "avgExpected": 3.1,
   "aId": "25c2cf33-ede0-4610-85d6-e08cddc05484",
   "bId": "a1b6d08e-816a-4e07-84f2-616a7050b00b"
  },
  {
   "a": "Diana Macri",
   "b": "Denise Bonagura",
   "team": "Premiere",
   "n": 9,
   "w": 0,
   "l": 9,
   "synergy": 0.6,
   "avgActual": -11.1,
   "avgExpected": -11.9,
   "aId": "288693fd-92c5-429d-8f1f-96206a0eb640",
   "bId": "a188ab11-2879-4292-95dd-6bdd7858b7b9"
  },
  {
   "a": "Marian Kingston",
   "b": "Brittany Messing",
   "team": "Life Time Red Bank",
   "n": 20,
   "w": 12,
   "l": 8,
   "synergy": 0.6,
   "avgActual": 1.7,
   "avgExpected": 1,
   "aId": "0e5a80ef-a9db-4089-841d-f3083efff2a6",
   "bId": "233811c2-7a6f-48f1-beb9-35c581eaf9d5"
  },
  {
   "a": "Melissa Mcconnell",
   "b": "Wendi Wolanske",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.6,
   "avgActual": 2.4,
   "avgExpected": 1.4,
   "aId": "16e36ab6-5591-4a2f-97cf-23be0e69c5ef",
   "bId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045"
  },
  {
   "a": "Karen Pisano",
   "b": "Suzanne Leon",
   "team": "Premiere",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0.6,
   "avgActual": -10.7,
   "avgExpected": -11.9,
   "aId": "3665068b-4c6d-49b2-9cd4-e3148c984ec7",
   "bId": "d895a1b4-ebbc-4f93-bca7-4e8b01b40635"
  },
  {
   "a": "Dawn Dalessio",
   "b": "Roe Palermo",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0.6,
   "avgActual": -7,
   "avgExpected": -8.5,
   "aId": "aecabaca-f05b-489f-87d6-afacfd32295c",
   "bId": "d86280ad-5733-417d-af40-42a66c14b874"
  },
  {
   "a": "Meghan Klein",
   "b": "Maureen Dazzo",
   "team": "Flemington Blue",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 6,
   "avgExpected": 4.5,
   "aId": "0b21bd3b-0ab8-4dc8-9b09-5c47b57d5909",
   "bId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0"
  },
  {
   "a": "Olga Turova",
   "b": "Olga Kim",
   "team": "PKLD",
   "n": 7,
   "w": 2,
   "l": 5,
   "synergy": 0.6,
   "avgActual": -3.1,
   "avgExpected": -4,
   "aId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f",
   "bId": "4f6ef7ac-2fb1-4903-9ebe-29391c3bab81"
  },
  {
   "a": "Josephine Catanzaro",
   "b": "Eileen Clark",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 1.8,
   "avgExpected": 0.5,
   "aId": "1bdd162f-17d6-43a3-bbbc-f7ad3337908a",
   "bId": "2abe95e2-0e73-49b6-aca8-689041f98b94"
  },
  {
   "a": "Christine Ziegler",
   "b": "Holly Ferguson",
   "team": "Flemington Blue",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0.6,
   "avgActual": -1.2,
   "avgExpected": -2.4,
   "aId": "63946930-2dca-489e-8158-028722c045f5",
   "bId": "a1b6d08e-816a-4e07-84f2-616a7050b00b"
  },
  {
   "a": "Darlene Fusco",
   "b": "Kathleen Rex",
   "team": "Pickleball Lehigh Valley",
   "n": 7,
   "w": 2,
   "l": 5,
   "synergy": 0.6,
   "avgActual": -3.4,
   "avgExpected": -4.3,
   "aId": "0b40bb1c-5eb7-4684-a979-bb55ba7cf3e4",
   "bId": "fce6db61-c25e-4d8c-a774-6d32b85c92d8"
  },
  {
   "a": "Kumi Dalton",
   "b": "Sarah Law",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 6.8,
   "avgExpected": 5.6,
   "aId": "0b60e384-c0c5-4859-883c-1183e79437e3",
   "bId": "b0666637-423b-42ed-b2a4-02a6d12164c2"
  },
  {
   "a": "Jerzie-Ann Coppola",
   "b": "Kathy Baker",
   "team": "Life Time Red Bank",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.6,
   "avgActual": 4.2,
   "avgExpected": 3.2,
   "aId": "d324c1b4-fb13-47d4-b380-f8427448308a",
   "bId": "e84d93a0-c527-4a44-a896-ccc20d0ac474"
  },
  {
   "a": "Marina Berger",
   "b": "Linda Johns",
   "team": "PKLD",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": 0.6,
   "avgActual": 2.3,
   "avgExpected": 1.4,
   "aId": "18052e12-bbc5-4535-b93b-0e11242c27d7",
   "bId": "36cebb3b-4b08-456f-91f6-6fcdf4262e73"
  },
  {
   "a": "Sally Webb",
   "b": "Amy Wondrack",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 8,
   "w": 6,
   "l": 2,
   "synergy": 0.6,
   "avgActual": 4.9,
   "avgExpected": 4,
   "aId": "3f572d6d-ebf9-407f-a3e0-999a7b995802",
   "bId": "fa858fcb-0eed-4ab9-94ea-efec4132e791"
  },
  {
   "a": "Lori Wild",
   "b": "Sulyn Kulick",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0.6,
   "avgActual": -3.7,
   "avgExpected": -5.1,
   "aId": "b1066a81-7537-4512-939d-5acbf11ef9aa",
   "bId": "d5bb6605-5ea8-42e6-8c85-03402664956d"
  },
  {
   "a": "Theresa Corderi",
   "b": "Maria Borges",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.6,
   "avgActual": 5,
   "avgExpected": 3.5,
   "aId": "5a35b4ac-7b94-48d4-bd8f-d9c327751821",
   "bId": "6bb662c7-ff1f-44b2-ad03-07a4c87eb51a"
  },
  {
   "a": "Maureen Dazzo",
   "b": "Jo Marie Holzhammer",
   "team": "Flemington Blue",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.5,
   "avgActual": 0.7,
   "avgExpected": -0.4,
   "aId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "bId": "f4af59de-c7a2-4aa4-a3db-1e3856181ffe"
  },
  {
   "a": "Nancy Cook",
   "b": "Peggy Matzen",
   "team": "Flemington Blue",
   "n": 8,
   "w": 5,
   "l": 3,
   "synergy": 0.5,
   "avgActual": 1.4,
   "avgExpected": 0.6,
   "aId": "c3649296-108a-4a74-ad2a-e045d2fdee4c",
   "bId": "d64631c2-5086-4d28-b93e-26c8661af87b"
  },
  {
   "a": "Maureen Murphy",
   "b": "Susan Hughes",
   "team": "Pickleball Lehigh Valley",
   "n": 16,
   "w": 3,
   "l": 13,
   "synergy": 0.5,
   "avgActual": -4.4,
   "avgExpected": -5.1,
   "aId": "294d9682-5231-4d0b-ab16-cf9f8bfb99bc",
   "bId": "e204f8ea-5c0b-4182-8af0-f372a67c2132"
  },
  {
   "a": "Trena Hahn",
   "b": "Susan Hughes",
   "team": "Pickleball Lehigh Valley",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": 0.5,
   "avgActual": -1.2,
   "avgExpected": -2,
   "aId": "c40f8a3d-21b9-45d0-bbdc-1b1ca6f5a15a",
   "bId": "e204f8ea-5c0b-4182-8af0-f372a67c2132"
  },
  {
   "a": "Lynne Silber",
   "b": "Sushma Rayapudi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 8,
   "w": 5,
   "l": 3,
   "synergy": 0.5,
   "avgActual": 1.4,
   "avgExpected": 0.6,
   "aId": "58252bb7-5aa1-4dbd-85ba-e7ccbc56d64c",
   "bId": "ea658d89-a540-405d-9819-9c98a0484f60"
  },
  {
   "a": "Jenna Haas",
   "b": "Kathleen Rex",
   "team": "Pickleball Lehigh Valley",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.5,
   "avgActual": 1,
   "avgExpected": 0.1,
   "aId": "b5c2a59a-34f6-4b86-ac00-0a2d46082870",
   "bId": "fce6db61-c25e-4d8c-a774-6d32b85c92d8"
  },
  {
   "a": "Suzi French",
   "b": "Jacqueline Hillgrube",
   "team": "Picklr Newtown",
   "n": 19,
   "w": 5,
   "l": 14,
   "synergy": 0.5,
   "avgActual": -0.9,
   "avgExpected": -1.5,
   "aId": "0f84aab6-2ae2-4a0b-ba2f-cd31c57fa7d7",
   "bId": "d74868c1-242c-4230-8117-fbbd3c41e250"
  },
  {
   "a": "Lori Wild",
   "b": "Pam Mcdannell",
   "team": "Picklr Newtown",
   "n": 14,
   "w": 7,
   "l": 7,
   "synergy": 0.5,
   "avgActual": 0.6,
   "avgExpected": 0.1,
   "aId": "b1066a81-7537-4512-939d-5acbf11ef9aa",
   "bId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "a": "Marian Kingston",
   "b": "Sara Hylan",
   "team": "Life Time Red Bank",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.5,
   "avgActual": -1,
   "avgExpected": -1.8,
   "aId": "0e5a80ef-a9db-4089-841d-f3083efff2a6",
   "bId": "153fa815-ce9c-4c36-8fce-c525887f05b1"
  },
  {
   "a": "Janice Aliberti",
   "b": "Julia Hollman",
   "team": "Flemington Green",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.5,
   "avgActual": 4.7,
   "avgExpected": 3.9,
   "aId": "078bc1a3-2897-4dc0-ae17-26b349108047",
   "bId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f"
  },
  {
   "a": "Diane Bracco",
   "b": "Lynda Levan",
   "team": "Flemington Green",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 3.4,
   "avgExpected": 2.5,
   "aId": "c7dd526f-b8fe-4172-977d-912044350954",
   "bId": "ca92ce54-a58c-4bf2-a49b-125be4b376ba"
  },
  {
   "a": "Jerzie-Ann Coppola",
   "b": "Caroline Kinlin",
   "team": "Life Time Red Bank",
   "n": 14,
   "w": 7,
   "l": 7,
   "synergy": 0.5,
   "avgActual": 2.2,
   "avgExpected": 1.5,
   "aId": "d324c1b4-fb13-47d4-b380-f8427448308a",
   "bId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6"
  },
  {
   "a": "Olga Kim",
   "b": "Paula Cushing",
   "team": "PKLD",
   "n": 10,
   "w": 6,
   "l": 4,
   "synergy": 0.5,
   "avgActual": 1.4,
   "avgExpected": 0.8,
   "aId": "4f6ef7ac-2fb1-4903-9ebe-29391c3bab81",
   "bId": "f8a42c6f-43b2-4769-b0ed-a1d648353e04"
  },
  {
   "a": "Grace Brennan",
   "b": "Julia Hollman",
   "team": "Flemington Green",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.5,
   "avgActual": 6,
   "avgExpected": 4.9,
   "aId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "bId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f"
  },
  {
   "a": "Olga Kim",
   "b": "Marina Volpe",
   "team": "PKLD",
   "n": 10,
   "w": 6,
   "l": 4,
   "synergy": 0.5,
   "avgActual": 2.2,
   "avgExpected": 1.5,
   "aId": "4f6ef7ac-2fb1-4903-9ebe-29391c3bab81",
   "bId": "cb063892-906f-4769-8815-2a87da5bf426"
  },
  {
   "a": "Tina Cros",
   "b": "Shanasia Bagnol",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 6,
   "avgExpected": 4.7,
   "aId": "56a497f1-828c-4bec-ad2f-1ed1add39788",
   "bId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07"
  },
  {
   "a": "Virginia Kenny",
   "b": "Deborah Muschio",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 2,
   "avgExpected": 0.8,
   "aId": "92deb15a-86c4-4f82-8e0e-d95f7bb6cb68",
   "bId": "cc2a9e08-b163-4553-856f-c20895cb9930"
  },
  {
   "a": "Annette Marsh",
   "b": "Diane Bracco",
   "team": "Flemington Green",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 5.4,
   "avgExpected": 4.5,
   "aId": "5db7fb50-d1a1-4c3f-8d61-34ca1947300c",
   "bId": "c7dd526f-b8fe-4172-977d-912044350954"
  },
  {
   "a": "Nicole Tarallo",
   "b": "Donna Facconerusin",
   "team": "Life Time Red Bank",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.5,
   "avgActual": 9.3,
   "avgExpected": 8.1,
   "aId": "d16138ba-5e8f-4f9e-9464-478ba4320c11",
   "bId": "e81f3561-3e91-48aa-8430-f177ad30248b"
  },
  {
   "a": "Megan Curren",
   "b": "Tanyalak Sawangpak",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0.5,
   "avgActual": -6.5,
   "avgExpected": -7.4,
   "aId": "6764cb03-b6a2-4b85-95c7-f6ab7d00f203",
   "bId": "97f8761c-a825-4f89-9d92-0c8dea9d0065"
  },
  {
   "a": "Meghan Klein",
   "b": "Kelly Bowers",
   "team": "Flemington Blue",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.4,
   "avgActual": 3.5,
   "avgExpected": 2.9,
   "aId": "0b21bd3b-0ab8-4dc8-9b09-5c47b57d5909",
   "bId": "25c2cf33-ede0-4610-85d6-e08cddc05484"
  },
  {
   "a": "Jessica Wormeck",
   "b": "Karen Waldon",
   "team": "Flemington Blue",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.4,
   "avgActual": 1.7,
   "avgExpected": 1,
   "aId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9",
   "bId": "c9f10502-3413-4189-87c9-d05ec7accae3"
  },
  {
   "a": "Chiti Joshi",
   "b": "Lori Wild",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.4,
   "avgActual": -1.3,
   "avgExpected": -2.4,
   "aId": "86d3ef72-f614-40a4-994d-836a87d21e9e",
   "bId": "b1066a81-7537-4512-939d-5acbf11ef9aa"
  },
  {
   "a": "Heather Waters",
   "b": "Pam Mcdannell",
   "team": "Picklr Newtown",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": 0.4,
   "avgActual": -0.5,
   "avgExpected": -1.2,
   "aId": "406e8166-48fc-410b-99b2-5cbc3534fee3",
   "bId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "a": "Marina Volpe",
   "b": "Paula Cushing",
   "team": "PKLD",
   "n": 19,
   "w": 11,
   "l": 8,
   "synergy": 0.4,
   "avgActual": 2.2,
   "avgExpected": 1.7,
   "aId": "cb063892-906f-4769-8815-2a87da5bf426",
   "bId": "f8a42c6f-43b2-4769-b0ed-a1d648353e04"
  },
  {
   "a": "Elizabeth Damico",
   "b": "Sally Sitro",
   "team": "Premiere",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0.4,
   "avgActual": -10,
   "avgExpected": -10.9,
   "aId": "0b2f3e61-0d02-418c-8f96-b5238748091e",
   "bId": "977d5afb-cd69-4327-9e27-4887259d384b"
  },
  {
   "a": "Linda Seemann",
   "b": "Maureen Bruno",
   "team": "PKLD",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": 0.4,
   "avgActual": 0,
   "avgExpected": -0.6,
   "aId": "7ae5ec6e-df01-41bd-b4e7-85522efbbd2c",
   "bId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7"
  },
  {
   "a": "Elizabeth Damico",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0.4,
   "avgActual": -8.7,
   "avgExpected": -9.5,
   "aId": "0b2f3e61-0d02-418c-8f96-b5238748091e",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Angie Ratkowitz",
   "b": "Janine Thompson",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.4,
   "avgActual": 8,
   "avgExpected": 7.3,
   "aId": "2912d9de-09e7-4b21-b93e-ae84f2f8fe93",
   "bId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae"
  },
  {
   "a": "Ghada Abraham",
   "b": "Trena Hahn",
   "team": "Pickleball Lehigh Valley",
   "n": 7,
   "w": 2,
   "l": 5,
   "synergy": 0.4,
   "avgActual": -2.7,
   "avgExpected": -3.4,
   "aId": "2ff1b895-1513-4eba-bfb9-3fc61a2d106a",
   "bId": "c40f8a3d-21b9-45d0-bbdc-1b1ca6f5a15a"
  },
  {
   "a": "Grace Brennan",
   "b": "Lynda Levan",
   "team": "Flemington Green",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 0.4,
   "avgActual": 2.8,
   "avgExpected": 2.1,
   "aId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "bId": "ca92ce54-a58c-4bf2-a49b-125be4b376ba"
  },
  {
   "a": "Nikki Nigro",
   "b": "Beth Pardilla",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.4,
   "avgActual": -1,
   "avgExpected": -2,
   "aId": "01c2e4d1-3738-4ee6-8878-4a2559ec006a",
   "bId": "8c91a1ca-2f64-4dc4-a33c-44e8c6f08eee"
  },
  {
   "a": "Grace Brennan",
   "b": "Marianne Rosato",
   "team": "Flemington Green",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": 0.4,
   "avgActual": 0.7,
   "avgExpected": 0.1,
   "aId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "bId": "c6fa0543-ddb2-46bf-83dc-f08f731c3eb3"
  },
  {
   "a": "Marina Berger",
   "b": "Linda Seemann",
   "team": "PKLD",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 3.6,
   "avgExpected": 2.9,
   "aId": "18052e12-bbc5-4535-b93b-0e11242c27d7",
   "bId": "7ae5ec6e-df01-41bd-b4e7-85522efbbd2c"
  },
  {
   "a": "Marian Kingston",
   "b": "Marie Walsh Mccarty",
   "team": "Life Time Red Bank",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 0.4,
   "avgExpected": -0.2,
   "aId": "0e5a80ef-a9db-4089-841d-f3083efff2a6",
   "bId": "f7f80e1e-cebe-432b-9862-1120daaba26e"
  },
  {
   "a": "Shanasia Bagnol",
   "b": "Amy Wondrack",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 3.6,
   "avgExpected": 2.9,
   "aId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07",
   "bId": "fa858fcb-0eed-4ab9-94ea-efec4132e791"
  },
  {
   "a": "Brittany Messing",
   "b": "Gina Faccone",
   "team": "Life Time Red Bank",
   "n": 20,
   "w": 13,
   "l": 7,
   "synergy": 0.4,
   "avgActual": 2.9,
   "avgExpected": 2.3,
   "aId": "233811c2-7a6f-48f1-beb9-35c581eaf9d5",
   "bId": "9278b092-c3e6-4c05-a09a-998cbde410be"
  },
  {
   "a": "Jackie Coneeny",
   "b": "Kathy Baker",
   "team": "Life Time Red Bank",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": 0.4,
   "avgActual": 1.3,
   "avgExpected": 0.8,
   "aId": "cee0559f-0285-4e86-9254-128f836efee8",
   "bId": "e84d93a0-c527-4a44-a896-ccc20d0ac474"
  },
  {
   "a": "Eileen Clark",
   "b": "Sushma Rayapudi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 8,
   "w": 6,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 5.3,
   "avgExpected": 4.7,
   "aId": "2abe95e2-0e73-49b6-aca8-689041f98b94",
   "bId": "ea658d89-a540-405d-9819-9c98a0484f60"
  },
  {
   "a": "Rachel Levkov",
   "b": "Kathy Baker",
   "team": "Life Time Red Bank",
   "n": 15,
   "w": 12,
   "l": 3,
   "synergy": 0.4,
   "avgActual": 4.5,
   "avgExpected": 4,
   "aId": "067afbd0-d803-4eb0-b467-3af2930f18af",
   "bId": "e84d93a0-c527-4a44-a896-ccc20d0ac474"
  },
  {
   "a": "Jerzie-Ann Coppola",
   "b": "Kathleen Nitti",
   "team": "Life Time Red Bank",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 3,
   "avgExpected": 2.3,
   "aId": "d324c1b4-fb13-47d4-b380-f8427448308a",
   "bId": "e6d3fe0a-88ab-4a56-8461-fc162ab5d308"
  },
  {
   "a": "Christine Steigerwalt",
   "b": "Jean Dalstad",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.4,
   "avgActual": -1.5,
   "avgExpected": -2.2,
   "aId": "33f1ae41-08db-4067-b5f5-f9324faf93f0",
   "bId": "eb91adfb-2dda-4f7d-b4d5-8c2dfc075087"
  },
  {
   "a": "Sara Hylan",
   "b": "Jerzie-Ann Coppola",
   "team": "Life Time Red Bank",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0.4,
   "avgActual": -4,
   "avgExpected": -4.7,
   "aId": "153fa815-ce9c-4c36-8fce-c525887f05b1",
   "bId": "d324c1b4-fb13-47d4-b380-f8427448308a"
  },
  {
   "a": "Sheila Curran",
   "b": "Marianne Rosato",
   "team": "Flemington Green",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 0.6,
   "avgExpected": -0.2,
   "aId": "bbb3cbbd-edc3-4fa6-adef-800076f97402",
   "bId": "c6fa0543-ddb2-46bf-83dc-f08f731c3eb3"
  },
  {
   "a": "Sharon Fang",
   "b": "Pam Mcdannell",
   "team": "Picklr Newtown",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0.4,
   "avgActual": -3.7,
   "avgExpected": -4.5,
   "aId": "b2e9ed41-91f2-4443-b7b9-d10e5716e63e",
   "bId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "a": "Olga Turova",
   "b": "Maureen Bruno",
   "team": "PKLD",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": 0.4,
   "avgActual": -4,
   "avgExpected": -4.7,
   "aId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f",
   "bId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7"
  },
  {
   "a": "Hope Lo",
   "b": "Vilayvanh Sysounthone",
   "team": "Montville",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.3,
   "avgActual": 3.2,
   "avgExpected": 2.7,
   "aId": "5f062913-9951-481b-8e1d-fee0093e68f2",
   "bId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b"
  },
  {
   "a": "Vera Wong",
   "b": "San Yang",
   "team": "Montville",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 5.6,
   "avgExpected": 5.1,
   "aId": "09ff18df-a4f9-4af7-808b-d8ceca5d1c57",
   "bId": "ea172a5a-d930-4f15-af1d-d792c4bd37a8"
  },
  {
   "a": "Darlene Fusco",
   "b": "Christine Steigerwalt",
   "team": "Pickleball Lehigh Valley",
   "n": 17,
   "w": 5,
   "l": 12,
   "synergy": 0.3,
   "avgActual": -2.8,
   "avgExpected": -3.2,
   "aId": "0b40bb1c-5eb7-4684-a979-bb55ba7cf3e4",
   "bId": "33f1ae41-08db-4067-b5f5-f9324faf93f0"
  },
  {
   "a": "Rani Borusu",
   "b": "Lay Wassana",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 10,
   "w": 6,
   "l": 4,
   "synergy": 0.3,
   "avgActual": 3.3,
   "avgExpected": 2.9,
   "aId": "6a8bbc75-9016-4f35-95f5-0e681d1e25e4",
   "bId": "875dfc40-0613-428f-8bb7-0e9f29e7ee78"
  },
  {
   "a": "Deborah Muschio",
   "b": "Toni Demaio",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.3,
   "avgActual": 1.9,
   "avgExpected": 1.4,
   "aId": "cc2a9e08-b163-4553-856f-c20895cb9930",
   "bId": "db4adc99-5a82-4911-90f5-3624fda60ee3"
  },
  {
   "a": "Virginia Kenny",
   "b": "Wendi Wolanske",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 3.4,
   "avgExpected": 2.8,
   "aId": "92deb15a-86c4-4f82-8e0e-d95f7bb6cb68",
   "bId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045"
  },
  {
   "a": "Deborah Muschio",
   "b": "Susana Palumbo",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 3.7,
   "avgExpected": 2.9,
   "aId": "cc2a9e08-b163-4553-856f-c20895cb9930",
   "bId": "fa88f51d-14cc-4f01-ace6-505565019abb"
  },
  {
   "a": "Debi Mcdonald",
   "b": "Cheryl Brodsky",
   "team": "Montville",
   "n": 16,
   "w": 12,
   "l": 4,
   "synergy": 0.3,
   "avgActual": 4.6,
   "avgExpected": 4.2,
   "aId": "9d83f1a4-547c-43e9-85b3-cb5fa8391bff",
   "bId": "aca67666-3f71-498b-9ef7-c24729d89030"
  },
  {
   "a": "Charlie Trapasso",
   "b": "Sandy Hess",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0.3,
   "avgActual": -8,
   "avgExpected": -8.7,
   "aId": "2a233243-51cc-4a54-aaab-1297a41ce67a",
   "bId": "bec84964-d6ad-4c96-8abb-2f204bd1e64b"
  },
  {
   "a": "Sandy Hess",
   "b": "Lynn Hauth",
   "team": "Pickleball Lehigh Valley",
   "n": 14,
   "w": 2,
   "l": 12,
   "synergy": 0.3,
   "avgActual": -6.9,
   "avgExpected": -7.3,
   "aId": "bec84964-d6ad-4c96-8abb-2f204bd1e64b",
   "bId": "fc6e0ba7-6a7d-4303-89a7-0d56a6905e11"
  },
  {
   "a": "Theresa Corderi",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 5.5,
   "avgExpected": 5,
   "aId": "5a35b4ac-7b94-48d4-bd8f-d9c327751821",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Elizabeth Biehl",
   "b": "Lynda Levan",
   "team": "Flemington Green",
   "n": 8,
   "w": 5,
   "l": 3,
   "synergy": 0.3,
   "avgActual": 3.4,
   "avgExpected": 3,
   "aId": "a10029d9-c75f-4a33-98cd-6173faa99ddc",
   "bId": "ca92ce54-a58c-4bf2-a49b-125be4b376ba"
  },
  {
   "a": "Eileen Clark",
   "b": "Beth Pardilla",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.3,
   "avgActual": 0.3,
   "avgExpected": -0.3,
   "aId": "2abe95e2-0e73-49b6-aca8-689041f98b94",
   "bId": "8c91a1ca-2f64-4dc4-a33c-44e8c6f08eee"
  },
  {
   "a": "Eileen Clark",
   "b": "Rani Borusu",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.3,
   "avgActual": -1,
   "avgExpected": -1.6,
   "aId": "2abe95e2-0e73-49b6-aca8-689041f98b94",
   "bId": "6a8bbc75-9016-4f35-95f5-0e681d1e25e4"
  },
  {
   "a": "Ghada Abraham",
   "b": "Sandy Hess",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.3,
   "avgActual": -5,
   "avgExpected": -5.7,
   "aId": "2ff1b895-1513-4eba-bfb9-3fc61a2d106a",
   "bId": "bec84964-d6ad-4c96-8abb-2f204bd1e64b"
  },
  {
   "a": "Jasmine Ho",
   "b": "Maureen Bruno",
   "team": "PKLD",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 0.7,
   "avgExpected": 0,
   "aId": "681fe702-3295-4dba-98a2-15e8aedc2873",
   "bId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7"
  },
  {
   "a": "Diane Bracco",
   "b": "Jamie Levin",
   "team": "Flemington Green",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.3,
   "avgActual": 1.5,
   "avgExpected": 1,
   "aId": "c7dd526f-b8fe-4172-977d-912044350954",
   "bId": "ff2e2bfb-12b9-4b51-abbd-8b868ce0f78e"
  },
  {
   "a": "Melissa Mcconnell",
   "b": "Deborah Muschio",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0.3,
   "avgActual": 1.3,
   "avgExpected": 0.6,
   "aId": "16e36ab6-5591-4a2f-97cf-23be0e69c5ef",
   "bId": "cc2a9e08-b163-4553-856f-c20895cb9930"
  },
  {
   "a": "Rachel Levkov",
   "b": "Caroline Kinlin",
   "team": "Life Time Red Bank",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.3,
   "avgActual": 5.6,
   "avgExpected": 5.1,
   "aId": "067afbd0-d803-4eb0-b467-3af2930f18af",
   "bId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6"
  },
  {
   "a": "Monika Torbus",
   "b": "Nancy Cook",
   "team": "Flemington Blue",
   "n": 9,
   "w": 8,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 7.3,
   "avgExpected": 6.9,
   "aId": "8f56fb31-09f6-4c12-aa46-6b2f56433f3d",
   "bId": "c3649296-108a-4a74-ad2a-e045d2fdee4c"
  },
  {
   "a": "Monika Torbus",
   "b": "Karen Waldon",
   "team": "Flemington Blue",
   "n": 6,
   "w": 6,
   "l": 0,
   "synergy": 0.3,
   "avgActual": 7.7,
   "avgExpected": 7.1,
   "aId": "8f56fb31-09f6-4c12-aa46-6b2f56433f3d",
   "bId": "c9f10502-3413-4189-87c9-d05ec7accae3"
  },
  {
   "a": "Diana Macri",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 8,
   "w": 1,
   "l": 7,
   "synergy": 0.3,
   "avgActual": -9.6,
   "avgExpected": -10.1,
   "aId": "288693fd-92c5-429d-8f1f-96206a0eb640",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Susan Hughes",
   "b": "Lynn Hauth",
   "team": "Pickleball Lehigh Valley",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": 0.3,
   "avgActual": -4.2,
   "avgExpected": -4.8,
   "aId": "e204f8ea-5c0b-4182-8af0-f372a67c2132",
   "bId": "fc6e0ba7-6a7d-4303-89a7-0d56a6905e11"
  },
  {
   "a": "Jasmine Ho",
   "b": "Stephanie Ho",
   "team": "PKLD",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 2.8,
   "avgExpected": 2.1,
   "aId": "681fe702-3295-4dba-98a2-15e8aedc2873",
   "bId": "815aa4ab-dc28-4202-bd71-c0209705cf1a"
  },
  {
   "a": "Gina Faccone",
   "b": "Jerzie-Ann Coppola",
   "team": "Life Time Red Bank",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.3,
   "avgActual": 7.5,
   "avgExpected": 6.9,
   "aId": "9278b092-c3e6-4c05-a09a-998cbde410be",
   "bId": "d324c1b4-fb13-47d4-b380-f8427448308a"
  },
  {
   "a": "Julia Hollman",
   "b": "Sheila Curran",
   "team": "Flemington Green",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.3,
   "avgActual": 3,
   "avgExpected": 2.5,
   "aId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f",
   "bId": "bbb3cbbd-edc3-4fa6-adef-800076f97402"
  },
  {
   "a": "Sally Webb",
   "b": "Shanasia Bagnol",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 2.4,
   "avgExpected": 1.8,
   "aId": "3f572d6d-ebf9-407f-a3e0-999a7b995802",
   "bId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07"
  },
  {
   "a": "Jackie Coneeny",
   "b": "Nicole Tarallo",
   "team": "Life Time Red Bank",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 4.8,
   "avgExpected": 4.3,
   "aId": "cee0559f-0285-4e86-9254-128f836efee8",
   "bId": "d16138ba-5e8f-4f9e-9464-478ba4320c11"
  },
  {
   "a": "Angie Ratkowitz",
   "b": "Vilayvanh Sysounthone",
   "team": "Montville",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 5.2,
   "avgExpected": 4.8,
   "aId": "2912d9de-09e7-4b21-b93e-ae84f2f8fe93",
   "bId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b"
  },
  {
   "a": "Maureen Dazzo",
   "b": "Peggy Matzen",
   "team": "Flemington Blue",
   "n": 13,
   "w": 9,
   "l": 4,
   "synergy": 0.2,
   "avgActual": 1.5,
   "avgExpected": 1.3,
   "aId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "bId": "d64631c2-5086-4d28-b93e-26c8661af87b"
  },
  {
   "a": "Nikki Nigro",
   "b": "Sushma Rayapudi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 11,
   "w": 7,
   "l": 4,
   "synergy": 0.2,
   "avgActual": 3,
   "avgExpected": 2.7,
   "aId": "01c2e4d1-3738-4ee6-8878-4a2559ec006a",
   "bId": "ea658d89-a540-405d-9819-9c98a0484f60"
  },
  {
   "a": "Grace Brennan",
   "b": "Diane Bracco",
   "team": "Flemington Green",
   "n": 10,
   "w": 4,
   "l": 6,
   "synergy": 0.2,
   "avgActual": -1,
   "avgExpected": -1.3,
   "aId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "bId": "c7dd526f-b8fe-4172-977d-912044350954"
  },
  {
   "a": "Kelly Bowers",
   "b": "Johanna Kreilick",
   "team": "Flemington Blue",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 3,
   "avgExpected": 2.6,
   "aId": "25c2cf33-ede0-4610-85d6-e08cddc05484",
   "bId": "ccd0807d-67ac-4dbc-a7c7-4b4df3dea598"
  },
  {
   "a": "Sally Sitro",
   "b": "Dawn Dalessio",
   "team": "Premiere",
   "n": 11,
   "w": 0,
   "l": 11,
   "synergy": 0.2,
   "avgActual": -11.5,
   "avgExpected": -11.8,
   "aId": "977d5afb-cd69-4327-9e27-4887259d384b",
   "bId": "aecabaca-f05b-489f-87d6-afacfd32295c"
  },
  {
   "a": "Christine Pisapia",
   "b": "Dawn Dalessio",
   "team": "Premiere",
   "n": 8,
   "w": 0,
   "l": 8,
   "synergy": 0.2,
   "avgActual": -10.6,
   "avgExpected": -10.9,
   "aId": "3f0fc558-80e9-4e47-8ba7-95968d3c336e",
   "bId": "aecabaca-f05b-489f-87d6-afacfd32295c"
  },
  {
   "a": "Karyn Jarmer",
   "b": "Shanasia Bagnol",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 2.8,
   "avgExpected": 2.4,
   "aId": "301def1b-f1d0-410c-aba8-13c15d2e091e",
   "bId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07"
  },
  {
   "a": "Donna Finn",
   "b": "Amy Wondrack",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": 0.2,
   "avgActual": 1.9,
   "avgExpected": 1.6,
   "aId": "beb3bf0b-c34b-4687-a7d4-a66dca81e5b6",
   "bId": "fa858fcb-0eed-4ab9-94ea-efec4132e791"
  },
  {
   "a": "Hope Lo",
   "b": "Janine Thompson",
   "team": "Montville",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 5.8,
   "avgExpected": 5.6,
   "aId": "5f062913-9951-481b-8e1d-fee0093e68f2",
   "bId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae"
  },
  {
   "a": "Nancy Cook",
   "b": "Johanna Kreilick",
   "team": "Flemington Blue",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.2,
   "avgActual": 1.5,
   "avgExpected": 1.1,
   "aId": "c3649296-108a-4a74-ad2a-e045d2fdee4c",
   "bId": "ccd0807d-67ac-4dbc-a7c7-4b4df3dea598"
  },
  {
   "a": "Diana Macri",
   "b": "Linda Iacono",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0.2,
   "avgActual": -11.7,
   "avgExpected": -12.1,
   "aId": "288693fd-92c5-429d-8f1f-96206a0eb640",
   "bId": "de5f989a-61bd-45ff-8be9-1168a4ec65e7"
  },
  {
   "a": "Virginie Boutin",
   "b": "Pam Mcdannell",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.2,
   "avgActual": -1.4,
   "avgExpected": -1.7,
   "aId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf",
   "bId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "a": "Lynne Silber",
   "b": "Sultane Cosaj",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.2,
   "avgActual": -3.7,
   "avgExpected": -4.2,
   "aId": "58252bb7-5aa1-4dbd-85ba-e7ccbc56d64c",
   "bId": "c80624a6-0c31-4792-bc8d-c9f1d2153dca"
  },
  {
   "a": "Joanne Rim",
   "b": "Sarah Law",
   "team": "Montville",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": 0.2,
   "avgActual": 4.3,
   "avgExpected": 4.1,
   "aId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833",
   "bId": "b0666637-423b-42ed-b2a4-02a6d12164c2"
  },
  {
   "a": "Stephanie Ho",
   "b": "Marina Volpe",
   "team": "PKLD",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 3.7,
   "avgExpected": 3.3,
   "aId": "815aa4ab-dc28-4202-bd71-c0209705cf1a",
   "bId": "cb063892-906f-4769-8815-2a87da5bf426"
  },
  {
   "a": "Christine Ziegler",
   "b": "Mary Brashier",
   "team": "Flemington Blue",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0.2,
   "avgActual": -1.2,
   "avgExpected": -1.6,
   "aId": "63946930-2dca-489e-8158-028722c045f5",
   "bId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45"
  },
  {
   "a": "Elizabeth Biehl",
   "b": "Julia Hollman",
   "team": "Flemington Green",
   "n": 10,
   "w": 8,
   "l": 2,
   "synergy": 0.2,
   "avgActual": 3.3,
   "avgExpected": 3.1,
   "aId": "a10029d9-c75f-4a33-98cd-6173faa99ddc",
   "bId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f"
  },
  {
   "a": "Sheila Curran",
   "b": "Tammy Dragon",
   "team": "Flemington Green",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.2,
   "avgActual": 2.4,
   "avgExpected": 2,
   "aId": "bbb3cbbd-edc3-4fa6-adef-800076f97402",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Ani Stone",
   "b": "Sarah Law",
   "team": "Montville",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 5.4,
   "avgExpected": 5.1,
   "aId": "13b0bf6b-9978-4ec3-bfa2-2ea173d47e56",
   "bId": "b0666637-423b-42ed-b2a4-02a6d12164c2"
  },
  {
   "a": "Maureen Dazzo",
   "b": "Mary Brashier",
   "team": "Flemington Blue",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.2,
   "avgActual": -0.7,
   "avgExpected": -1.2,
   "aId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "bId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45"
  },
  {
   "a": "Charlie Trapasso",
   "b": "Trena Hahn",
   "team": "Pickleball Lehigh Valley",
   "n": 7,
   "w": 2,
   "l": 5,
   "synergy": 0.1,
   "avgActual": -3.4,
   "avgExpected": -3.6,
   "aId": "2a233243-51cc-4a54-aaab-1297a41ce67a",
   "bId": "c40f8a3d-21b9-45d0-bbdc-1b1ca6f5a15a"
  },
  {
   "a": "Mary Marger",
   "b": "Lynn Hauth",
   "team": "Pickleball Lehigh Valley",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": 0.1,
   "avgActual": -7.5,
   "avgExpected": -7.6,
   "aId": "4f9985c1-7c99-4816-9ddf-c45dc6dd9d7c",
   "bId": "fc6e0ba7-6a7d-4303-89a7-0d56a6905e11"
  },
  {
   "a": "Holli Lish",
   "b": "Sulyn Kulick",
   "team": "Picklr Newtown",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": 0.1,
   "avgActual": 1.5,
   "avgExpected": 1.3,
   "aId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "bId": "d5bb6605-5ea8-42e6-8c85-03402664956d"
  },
  {
   "a": "Olga Turova",
   "b": "Linda Johns",
   "team": "PKLD",
   "n": 16,
   "w": 6,
   "l": 10,
   "synergy": 0.1,
   "avgActual": -4,
   "avgExpected": -4.1,
   "aId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f",
   "bId": "36cebb3b-4b08-456f-91f6-6fcdf4262e73"
  },
  {
   "a": "Karen Pisano",
   "b": "Denise Bonagura",
   "team": "Premiere",
   "n": 8,
   "w": 0,
   "l": 8,
   "synergy": 0.1,
   "avgActual": -13.4,
   "avgExpected": -13.5,
   "aId": "3665068b-4c6d-49b2-9cd4-e3148c984ec7",
   "bId": "a188ab11-2879-4292-95dd-6bdd7858b7b9"
  },
  {
   "a": "Christine Pisapia",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": 0.1,
   "avgActual": -10.6,
   "avgExpected": -10.8,
   "aId": "3f0fc558-80e9-4e47-8ba7-95968d3c336e",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Eileen Clark",
   "b": "Sherry Sili",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0.1,
   "avgActual": -5.5,
   "avgExpected": -5.7,
   "aId": "2abe95e2-0e73-49b6-aca8-689041f98b94",
   "bId": "e3874889-50a3-472f-aada-20f41ce1bc3f"
  },
  {
   "a": "Janice Aliberti",
   "b": "Lynda Levan",
   "team": "Flemington Green",
   "n": 14,
   "w": 8,
   "l": 6,
   "synergy": 0.1,
   "avgActual": 1.3,
   "avgExpected": 1.2,
   "aId": "078bc1a3-2897-4dc0-ae17-26b349108047",
   "bId": "ca92ce54-a58c-4bf2-a49b-125be4b376ba"
  },
  {
   "a": "Nancy Ciappina",
   "b": "Karen Pisano",
   "team": "Premiere",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0.1,
   "avgActual": -12.2,
   "avgExpected": -12.4,
   "aId": "02318afc-9bde-4df3-a7b3-7f1d1da3186c",
   "bId": "3665068b-4c6d-49b2-9cd4-e3148c984ec7"
  },
  {
   "a": "Rachel Levkov",
   "b": "Gina Faccone",
   "team": "Life Time Red Bank",
   "n": 21,
   "w": 13,
   "l": 8,
   "synergy": 0.1,
   "avgActual": 2.9,
   "avgExpected": 2.8,
   "aId": "067afbd0-d803-4eb0-b467-3af2930f18af",
   "bId": "9278b092-c3e6-4c05-a09a-998cbde410be"
  },
  {
   "a": "Karyn Jarmer",
   "b": "Kathleen Lynch",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.1,
   "avgActual": 0.7,
   "avgExpected": 0.4,
   "aId": "301def1b-f1d0-410c-aba8-13c15d2e091e",
   "bId": "892b68ae-7d54-456c-82f6-f2514e107d16"
  },
  {
   "a": "Denise Bonagura",
   "b": "Dawn Dalessio",
   "team": "Premiere",
   "n": 12,
   "w": 0,
   "l": 12,
   "synergy": 0.1,
   "avgActual": -11.2,
   "avgExpected": -11.4,
   "aId": "a188ab11-2879-4292-95dd-6bdd7858b7b9",
   "bId": "aecabaca-f05b-489f-87d6-afacfd32295c"
  },
  {
   "a": "Brittany Messing",
   "b": "Marie Walsh Mccarty",
   "team": "Life Time Red Bank",
   "n": 12,
   "w": 7,
   "l": 5,
   "synergy": 0.1,
   "avgActual": 1.2,
   "avgExpected": 1,
   "aId": "233811c2-7a6f-48f1-beb9-35c581eaf9d5",
   "bId": "f7f80e1e-cebe-432b-9862-1120daaba26e"
  },
  {
   "a": "Jerzie-Ann Coppola",
   "b": "Donna Facconerusin",
   "team": "Life Time Red Bank",
   "n": 7,
   "w": 2,
   "l": 5,
   "synergy": 0.1,
   "avgActual": -2.9,
   "avgExpected": -3,
   "aId": "d324c1b4-fb13-47d4-b380-f8427448308a",
   "bId": "e81f3561-3e91-48aa-8430-f177ad30248b"
  },
  {
   "a": "Olga Turova",
   "b": "Jasmine Ho",
   "team": "PKLD",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.1,
   "avgActual": -1.8,
   "avgExpected": -2,
   "aId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f",
   "bId": "681fe702-3295-4dba-98a2-15e8aedc2873"
  },
  {
   "a": "Suzi French",
   "b": "Virginie Boutin",
   "team": "Picklr Newtown",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": 0.1,
   "avgActual": -0.5,
   "avgExpected": -0.6,
   "aId": "0f84aab6-2ae2-4a0b-ba2f-cd31c57fa7d7",
   "bId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf"
  },
  {
   "a": "Annette Marsh",
   "b": "Julia Hollman",
   "team": "Flemington Green",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.1,
   "avgActual": 3.3,
   "avgExpected": 3.1,
   "aId": "5db7fb50-d1a1-4c3f-8d61-34ca1947300c",
   "bId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f"
  },
  {
   "a": "Kimberley Levins",
   "b": "Susana Palumbo",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 9,
   "w": 8,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 6.4,
   "avgExpected": 6.3,
   "aId": "c132bfd5-ae12-478d-86bc-e483f85cb26a",
   "bId": "fa88f51d-14cc-4f01-ace6-505565019abb"
  },
  {
   "a": "Cheryl Brodsky",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 5,
   "avgExpected": 4.7,
   "aId": "aca67666-3f71-498b-9ef7-c24729d89030",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Christine Ziegler",
   "b": "Monika Torbus",
   "team": "Flemington Blue",
   "n": 11,
   "w": 7,
   "l": 4,
   "synergy": 0.1,
   "avgActual": 2.3,
   "avgExpected": 2.1,
   "aId": "63946930-2dca-489e-8158-028722c045f5",
   "bId": "8f56fb31-09f6-4c12-aa46-6b2f56433f3d"
  },
  {
   "a": "Darlene Fusco",
   "b": "Jenna Haas",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.1,
   "avgActual": -5,
   "avgExpected": -5.3,
   "aId": "0b40bb1c-5eb7-4684-a979-bb55ba7cf3e4",
   "bId": "b5c2a59a-34f6-4b86-ac00-0a2d46082870"
  },
  {
   "a": "Monika Torbus",
   "b": "Mary Brashier",
   "team": "Flemington Blue",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 2.7,
   "avgExpected": 2.4,
   "aId": "8f56fb31-09f6-4c12-aa46-6b2f56433f3d",
   "bId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45"
  },
  {
   "a": "Sally Webb",
   "b": "Kimberley Levins",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 5.9,
   "avgExpected": 5.7,
   "aId": "3f572d6d-ebf9-407f-a3e0-999a7b995802",
   "bId": "c132bfd5-ae12-478d-86bc-e483f85cb26a"
  },
  {
   "a": "Sally Webb",
   "b": "Wendi Wolanske",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 4,
   "avgExpected": 3.8,
   "aId": "3f572d6d-ebf9-407f-a3e0-999a7b995802",
   "bId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045"
  },
  {
   "a": "Paula De Nisc",
   "b": "Lenore David",
   "team": "Premiere",
   "n": 7,
   "w": 0,
   "l": 7,
   "synergy": 0.1,
   "avgActual": -10.3,
   "avgExpected": -10.5,
   "aId": "069b6990-9fae-4294-bf0a-2e428a9f763e",
   "bId": "c5c674c6-e1c9-4f4b-96bf-873e84931042"
  },
  {
   "a": "Denise Bonagura",
   "b": "Lenore David",
   "team": "Premiere",
   "n": 7,
   "w": 0,
   "l": 7,
   "synergy": 0.1,
   "avgActual": -9.3,
   "avgExpected": -9.5,
   "aId": "a188ab11-2879-4292-95dd-6bdd7858b7b9",
   "bId": "c5c674c6-e1c9-4f4b-96bf-873e84931042"
  },
  {
   "a": "Marian Kingston",
   "b": "Kathleen Nitti",
   "team": "Life Time Red Bank",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.1,
   "avgActual": 6.3,
   "avgExpected": 6.2,
   "aId": "0e5a80ef-a9db-4089-841d-f3083efff2a6",
   "bId": "e6d3fe0a-88ab-4a56-8461-fc162ab5d308"
  },
  {
   "a": "Melissa Mcconnell",
   "b": "Karyn Jarmer",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 20,
   "w": 12,
   "l": 8,
   "synergy": 0,
   "avgActual": 2,
   "avgExpected": 2,
   "aId": "16e36ab6-5591-4a2f-97cf-23be0e69c5ef",
   "bId": "301def1b-f1d0-410c-aba8-13c15d2e091e"
  },
  {
   "a": "Sandy Hess",
   "b": "Denise Stevens",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0,
   "avgActual": -7.7,
   "avgExpected": -7.6,
   "aId": "bec84964-d6ad-4c96-8abb-2f204bd1e64b",
   "bId": "fc2f208d-f6cc-4d5c-98d8-3f40e5856576"
  },
  {
   "a": "Christine Steigerwalt",
   "b": "Lynn Hauth",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0,
   "avgActual": -5.2,
   "avgExpected": -5.3,
   "aId": "33f1ae41-08db-4067-b5f5-f9324faf93f0",
   "bId": "fc6e0ba7-6a7d-4303-89a7-0d56a6905e11"
  },
  {
   "a": "Nami Huang",
   "b": "Mary Marger",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0,
   "avgActual": -5.5,
   "avgExpected": -5.5,
   "aId": "481c21f0-8481-47e8-9eba-9ab21c167cf4",
   "bId": "4f9985c1-7c99-4816-9ddf-c45dc6dd9d7c"
  },
  {
   "a": "Rachel Baluyot",
   "b": "Hope Lo",
   "team": "Montville",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0,
   "avgActual": 1.8,
   "avgExpected": 1.8,
   "aId": "5e265a90-558b-4564-acd8-f358bab162a9",
   "bId": "5f062913-9951-481b-8e1d-fee0093e68f2"
  },
  {
   "a": "Monika Torbus",
   "b": "Peggy Matzen",
   "team": "Flemington Blue",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": 0,
   "avgActual": 5.5,
   "avgExpected": 5.5,
   "aId": "8f56fb31-09f6-4c12-aa46-6b2f56433f3d",
   "bId": "d64631c2-5086-4d28-b93e-26c8661af87b"
  },
  {
   "a": "Kathleen Nitti",
   "b": "Kathy Baker",
   "team": "Life Time Red Bank",
   "n": 24,
   "w": 16,
   "l": 8,
   "synergy": 0,
   "avgActual": 2.5,
   "avgExpected": 2.5,
   "aId": "e6d3fe0a-88ab-4a56-8461-fc162ab5d308",
   "bId": "e84d93a0-c527-4a44-a896-ccc20d0ac474"
  },
  {
   "a": "Kelly Bowers",
   "b": "Christine Ziegler",
   "team": "Flemington Blue",
   "n": 8,
   "w": 5,
   "l": 3,
   "synergy": 0,
   "avgActual": -0.1,
   "avgExpected": -0.1,
   "aId": "25c2cf33-ede0-4610-85d6-e08cddc05484",
   "bId": "63946930-2dca-489e-8158-028722c045f5"
  },
  {
   "a": "Jasmine Ho",
   "b": "Paula Cushing",
   "team": "PKLD",
   "n": 18,
   "w": 13,
   "l": 5,
   "synergy": 0,
   "avgActual": 3.1,
   "avgExpected": 3.1,
   "aId": "681fe702-3295-4dba-98a2-15e8aedc2873",
   "bId": "f8a42c6f-43b2-4769-b0ed-a1d648353e04"
  },
  {
   "a": "Darragh Odonnell",
   "b": "Wendi Wolanske",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 8,
   "w": 6,
   "l": 2,
   "synergy": 0,
   "avgActual": 2.3,
   "avgExpected": 2.3,
   "aId": "3e72d2ad-b218-4f3e-b362-4286543ac449",
   "bId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045"
  },
  {
   "a": "Kimberley Levins",
   "b": "Deborah Muschio",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": 0,
   "avgActual": 4.2,
   "avgExpected": 4.1,
   "aId": "c132bfd5-ae12-478d-86bc-e483f85cb26a",
   "bId": "cc2a9e08-b163-4553-856f-c20895cb9930"
  },
  {
   "a": "Mary Brashier",
   "b": "Karen Waldon",
   "team": "Flemington Blue",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0,
   "avgActual": -1,
   "avgExpected": -1.1,
   "aId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45",
   "bId": "c9f10502-3413-4189-87c9-d05ec7accae3"
  },
  {
   "a": "Jeannine Calhoun",
   "b": "Sheila Curran",
   "team": "Flemington Green",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0,
   "avgActual": 4.3,
   "avgExpected": 4.2,
   "aId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc",
   "bId": "bbb3cbbd-edc3-4fa6-adef-800076f97402"
  },
  {
   "a": "Janice Aliberti",
   "b": "Jamie Levin",
   "team": "Flemington Green",
   "n": 7,
   "w": 3,
   "l": 4,
   "synergy": 0,
   "avgActual": 0,
   "avgExpected": 0,
   "aId": "078bc1a3-2897-4dc0-ae17-26b349108047",
   "bId": "ff2e2bfb-12b9-4b51-abbd-8b868ce0f78e"
  },
  {
   "a": "Sharon Fang",
   "b": "Jacqueline Hillgrube",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0,
   "avgActual": -3,
   "avgExpected": -3,
   "aId": "b2e9ed41-91f2-4443-b7b9-d10e5716e63e",
   "bId": "d74868c1-242c-4230-8117-fbbd3c41e250"
  },
  {
   "a": "Grace Brennan",
   "b": "Sheila Curran",
   "team": "Flemington Green",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0,
   "avgActual": -0.5,
   "avgExpected": -0.5,
   "aId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "bId": "bbb3cbbd-edc3-4fa6-adef-800076f97402"
  },
  {
   "a": "Sally Webb",
   "b": "Tina Cros",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 6,
   "w": 6,
   "l": 0,
   "synergy": 0,
   "avgActual": 5.5,
   "avgExpected": 5.4,
   "aId": "3f572d6d-ebf9-407f-a3e0-999a7b995802",
   "bId": "56a497f1-828c-4bec-ad2f-1ed1add39788"
  },
  {
   "a": "Holli Lish",
   "b": "Pam Mcdannell",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0,
   "avgActual": -0.2,
   "avgExpected": -0.3,
   "aId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "bId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "a": "Paula De Nisc",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": 0,
   "avgActual": -9.6,
   "avgExpected": -9.6,
   "aId": "069b6990-9fae-4294-bf0a-2e428a9f763e",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Sarah Law",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0,
   "avgActual": 5.7,
   "avgExpected": 5.6,
   "aId": "b0666637-423b-42ed-b2a4-02a6d12164c2",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Ani Stone",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 3.6,
   "avgExpected": 3.7,
   "aId": "13b0bf6b-9978-4ec3-bfa2-2ea173d47e56",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Angie Ratkowitz",
   "b": "Ly Kim",
   "team": "Montville",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 2.7,
   "avgExpected": 2.8,
   "aId": "2912d9de-09e7-4b21-b93e-ae84f2f8fe93",
   "bId": "749aa09d-25ff-4bd4-b7f1-e1253413a3e6"
  },
  {
   "a": "Vilayvanh Sysounthone",
   "b": "Janine Thompson",
   "team": "Montville",
   "n": 16,
   "w": 14,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 5.1,
   "avgExpected": 5.2,
   "aId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b",
   "bId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae"
  },
  {
   "a": "Jenna Haas",
   "b": "Jean Dalstad",
   "team": "Pickleball Lehigh Valley",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -0.1,
   "avgActual": -4.4,
   "avgExpected": -4.2,
   "aId": "b5c2a59a-34f6-4b86-ac00-0a2d46082870",
   "bId": "eb91adfb-2dda-4f7d-b4d5-8c2dfc075087"
  },
  {
   "a": "Suzi French",
   "b": "Heather Waters",
   "team": "Picklr Newtown",
   "n": 20,
   "w": 8,
   "l": 12,
   "synergy": -0.1,
   "avgActual": -1.4,
   "avgExpected": -1.3,
   "aId": "0f84aab6-2ae2-4a0b-ba2f-cd31c57fa7d7",
   "bId": "406e8166-48fc-410b-99b2-5cbc3534fee3"
  },
  {
   "a": "Suzi French",
   "b": "Lori Wild",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.1,
   "avgActual": -1.3,
   "avgExpected": -1.1,
   "aId": "0f84aab6-2ae2-4a0b-ba2f-cd31c57fa7d7",
   "bId": "b1066a81-7537-4512-939d-5acbf11ef9aa"
  },
  {
   "a": "Holli Lish",
   "b": "Heather Waters",
   "team": "Picklr Newtown",
   "n": 13,
   "w": 6,
   "l": 7,
   "synergy": -0.1,
   "avgActual": 0.5,
   "avgExpected": 0.7,
   "aId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "bId": "406e8166-48fc-410b-99b2-5cbc3534fee3"
  },
  {
   "a": "Maureen Murphy",
   "b": "Denise Stevens",
   "team": "Pickleball Lehigh Valley",
   "n": 7,
   "w": 2,
   "l": 5,
   "synergy": -0.1,
   "avgActual": -4.6,
   "avgExpected": -4.4,
   "aId": "294d9682-5231-4d0b-ab16-cf9f8bfb99bc",
   "bId": "fc2f208d-f6cc-4d5c-98d8-3f40e5856576"
  },
  {
   "a": "Rachel Baluyot",
   "b": "Vilayvanh Sysounthone",
   "team": "Montville",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 1,
   "avgExpected": 1.3,
   "aId": "5e265a90-558b-4564-acd8-f358bab162a9",
   "bId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b"
  },
  {
   "a": "Janice Aliberti",
   "b": "Grace Brennan",
   "team": "Flemington Green",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -0.1,
   "avgActual": 2.7,
   "avgExpected": 2.9,
   "aId": "078bc1a3-2897-4dc0-ae17-26b349108047",
   "bId": "15778391-96b7-4888-9d08-d63b96e104ca"
  },
  {
   "a": "Jeannine Calhoun",
   "b": "Elizabeth Biehl",
   "team": "Flemington Green",
   "n": 10,
   "w": 8,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 4.4,
   "avgExpected": 4.5,
   "aId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc",
   "bId": "a10029d9-c75f-4a33-98cd-6173faa99ddc"
  },
  {
   "a": "Janice Aliberti",
   "b": "Diane Bracco",
   "team": "Flemington Green",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 1.5,
   "avgExpected": 1.7,
   "aId": "078bc1a3-2897-4dc0-ae17-26b349108047",
   "bId": "c7dd526f-b8fe-4172-977d-912044350954"
  },
  {
   "a": "Julia Hollman",
   "b": "Marianne Rosato",
   "team": "Flemington Green",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 5.8,
   "avgExpected": 5.9,
   "aId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f",
   "bId": "c6fa0543-ddb2-46bf-83dc-f08f731c3eb3"
  },
  {
   "a": "Jeannine Calhoun",
   "b": "Lynda Levan",
   "team": "Flemington Green",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 2.6,
   "avgExpected": 2.7,
   "aId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc",
   "bId": "ca92ce54-a58c-4bf2-a49b-125be4b376ba"
  },
  {
   "a": "Janice Aliberti",
   "b": "Jeannine Calhoun",
   "team": "Flemington Green",
   "n": 5,
   "w": 5,
   "l": 0,
   "synergy": -0.1,
   "avgActual": 5.2,
   "avgExpected": 5.4,
   "aId": "078bc1a3-2897-4dc0-ae17-26b349108047",
   "bId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc"
  },
  {
   "a": "Sara Hylan",
   "b": "Caroline Kinlin",
   "team": "Life Time Red Bank",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 0,
   "avgExpected": 0.1,
   "aId": "153fa815-ce9c-4c36-8fce-c525887f05b1",
   "bId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6"
  },
  {
   "a": "Elizabeth Biehl",
   "b": "Marianne Rosato",
   "team": "Flemington Green",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": -0.1,
   "avgActual": 1.4,
   "avgExpected": 1.6,
   "aId": "a10029d9-c75f-4a33-98cd-6173faa99ddc",
   "bId": "c6fa0543-ddb2-46bf-83dc-f08f731c3eb3"
  },
  {
   "a": "Kara Chubrik",
   "b": "Tanyalak Sawangpak",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 9,
   "w": 3,
   "l": 6,
   "synergy": -0.1,
   "avgActual": -2.4,
   "avgExpected": -2.4,
   "aId": "6848f02a-1acc-47f8-8743-3525311031a9",
   "bId": "97f8761c-a825-4f89-9d92-0c8dea9d0065"
  },
  {
   "a": "Suzanne Leon",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 8,
   "w": 0,
   "l": 8,
   "synergy": -0.1,
   "avgActual": -8.2,
   "avgExpected": -8.1,
   "aId": "d895a1b4-ebbc-4f93-bca7-4e8b01b40635",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Christine Ziegler",
   "b": "Jessica Wormeck",
   "team": "Flemington Blue",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": -0.1,
   "avgActual": 2.7,
   "avgExpected": 2.7,
   "aId": "63946930-2dca-489e-8158-028722c045f5",
   "bId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9"
  },
  {
   "a": "Olga Turova",
   "b": "Marina Volpe",
   "team": "PKLD",
   "n": 9,
   "w": 1,
   "l": 8,
   "synergy": -0.1,
   "avgActual": -5.1,
   "avgExpected": -5,
   "aId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f",
   "bId": "cb063892-906f-4769-8815-2a87da5bf426"
  },
  {
   "a": "Melissa Mcconnell",
   "b": "Amy Wondrack",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": -0.1,
   "avgActual": 5.5,
   "avgExpected": 5.8,
   "aId": "16e36ab6-5591-4a2f-97cf-23be0e69c5ef",
   "bId": "fa858fcb-0eed-4ab9-94ea-efec4132e791"
  },
  {
   "a": "Dawn Dalessio",
   "b": "Linda Iacono",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.1,
   "avgActual": -10.3,
   "avgExpected": -10.1,
   "aId": "aecabaca-f05b-489f-87d6-afacfd32295c",
   "bId": "de5f989a-61bd-45ff-8be9-1168a4ec65e7"
  },
  {
   "a": "Virginia Kenny",
   "b": "Susana Palumbo",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 1.8,
   "avgExpected": 1.9,
   "aId": "92deb15a-86c4-4f82-8e0e-d95f7bb6cb68",
   "bId": "fa88f51d-14cc-4f01-ace6-505565019abb"
  },
  {
   "a": "Maureen Murphy",
   "b": "Kathleen Rex",
   "team": "Pickleball Lehigh Valley",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -0.1,
   "avgActual": -7,
   "avgExpected": -6.8,
   "aId": "294d9682-5231-4d0b-ab16-cf9f8bfb99bc",
   "bId": "fce6db61-c25e-4d8c-a774-6d32b85c92d8"
  },
  {
   "a": "Maureen Murphy",
   "b": "Nami Huang",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.1,
   "avgActual": -5.2,
   "avgExpected": -5.1,
   "aId": "294d9682-5231-4d0b-ab16-cf9f8bfb99bc",
   "bId": "481c21f0-8481-47e8-9eba-9ab21c167cf4"
  },
  {
   "a": "Dawn Dalessio",
   "b": "Lenore David",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.1,
   "avgActual": -10,
   "avgExpected": -9.8,
   "aId": "aecabaca-f05b-489f-87d6-afacfd32295c",
   "bId": "c5c674c6-e1c9-4f4b-96bf-873e84931042"
  },
  {
   "a": "Virginie Boutin",
   "b": "Lisa Yuskevich",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 1,
   "avgExpected": 1.3,
   "aId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf",
   "bId": "f03105d3-576a-4955-909a-24c18a087d1e"
  },
  {
   "a": "Ani Stone",
   "b": "San Yang",
   "team": "Montville",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": -0.2,
   "avgActual": 3.4,
   "avgExpected": 3.7,
   "aId": "13b0bf6b-9978-4ec3-bfa2-2ea173d47e56",
   "bId": "ea172a5a-d930-4f15-af1d-d792c4bd37a8"
  },
  {
   "a": "Lay Wassana",
   "b": "Tanyalak Sawangpak",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 13,
   "w": 6,
   "l": 7,
   "synergy": -0.2,
   "avgActual": -2.5,
   "avgExpected": -2.3,
   "aId": "875dfc40-0613-428f-8bb7-0e9f29e7ee78",
   "bId": "97f8761c-a825-4f89-9d92-0c8dea9d0065"
  },
  {
   "a": "Jean Dalstad",
   "b": "Denise Stevens",
   "team": "Pickleball Lehigh Valley",
   "n": 7,
   "w": 2,
   "l": 5,
   "synergy": -0.2,
   "avgActual": -4.1,
   "avgExpected": -3.8,
   "aId": "eb91adfb-2dda-4f7d-b4d5-8c2dfc075087",
   "bId": "fc2f208d-f6cc-4d5c-98d8-3f40e5856576"
  },
  {
   "a": "Wendi Wolanske",
   "b": "Susana Palumbo",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 7,
   "w": 6,
   "l": 1,
   "synergy": -0.2,
   "avgActual": 5.7,
   "avgExpected": 6,
   "aId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045",
   "bId": "fa88f51d-14cc-4f01-ace6-505565019abb"
  },
  {
   "a": "Holli Lish",
   "b": "Rachel Mcgowan",
   "team": "Picklr Newtown",
   "n": 13,
   "w": 6,
   "l": 7,
   "synergy": -0.2,
   "avgActual": 1.1,
   "avgExpected": 1.3,
   "aId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "bId": "f1291bb6-abec-48c1-9730-68eaeead8426"
  },
  {
   "a": "Linda Seemann",
   "b": "Kayla Gipson",
   "team": "PKLD",
   "n": 11,
   "w": 6,
   "l": 5,
   "synergy": -0.2,
   "avgActual": 0.1,
   "avgExpected": 0.4,
   "aId": "7ae5ec6e-df01-41bd-b4e7-85522efbbd2c",
   "bId": "cac68244-9c27-49bf-9354-1e9282427426"
  },
  {
   "a": "Rachel Baluyot",
   "b": "Janine Thompson",
   "team": "Montville",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.2,
   "avgActual": 3.8,
   "avgExpected": 4.2,
   "aId": "5e265a90-558b-4564-acd8-f358bab162a9",
   "bId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae"
  },
  {
   "a": "Maureen Murphy",
   "b": "Jean Dalstad",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.2,
   "avgActual": -5.3,
   "avgExpected": -4.8,
   "aId": "294d9682-5231-4d0b-ab16-cf9f8bfb99bc",
   "bId": "eb91adfb-2dda-4f7d-b4d5-8c2dfc075087"
  },
  {
   "a": "Jeannine Calhoun",
   "b": "Julia Hollman",
   "team": "Flemington Green",
   "n": 12,
   "w": 10,
   "l": 2,
   "synergy": -0.2,
   "avgActual": 4.6,
   "avgExpected": 4.8,
   "aId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc",
   "bId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f"
  },
  {
   "a": "Nikki Nigro",
   "b": "Kara Chubrik",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 7,
   "w": 3,
   "l": 4,
   "synergy": -0.2,
   "avgActual": -2.3,
   "avgExpected": -2,
   "aId": "01c2e4d1-3738-4ee6-8878-4a2559ec006a",
   "bId": "6848f02a-1acc-47f8-8743-3525311031a9"
  },
  {
   "a": "Julia Hollman",
   "b": "Lynda Levan",
   "team": "Flemington Green",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": -0.2,
   "avgActual": 2,
   "avgExpected": 2.4,
   "aId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f",
   "bId": "ca92ce54-a58c-4bf2-a49b-125be4b376ba"
  },
  {
   "a": "Holli Lish",
   "b": "Chiti Joshi",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.2,
   "avgActual": 2.3,
   "avgExpected": 2.9,
   "aId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "bId": "86d3ef72-f614-40a4-994d-836a87d21e9e"
  },
  {
   "a": "Sara Hylan",
   "b": "Jackie Coneeny",
   "team": "Life Time Red Bank",
   "n": 10,
   "w": 5,
   "l": 5,
   "synergy": -0.2,
   "avgActual": -0.7,
   "avgExpected": -0.4,
   "aId": "153fa815-ce9c-4c36-8fce-c525887f05b1",
   "bId": "cee0559f-0285-4e86-9254-128f836efee8"
  },
  {
   "a": "Corinne Palma",
   "b": "Shanasia Bagnol",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.2,
   "avgActual": -1.7,
   "avgExpected": -1.2,
   "aId": "84dfc5ee-8326-4420-8d93-6a7ae1b81e15",
   "bId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07"
  },
  {
   "a": "Denise Bonagura",
   "b": "Linda Iacono",
   "team": "Premiere",
   "n": 7,
   "w": 0,
   "l": 7,
   "synergy": -0.2,
   "avgActual": -10,
   "avgExpected": -9.7,
   "aId": "a188ab11-2879-4292-95dd-6bdd7858b7b9",
   "bId": "de5f989a-61bd-45ff-8be9-1168a4ec65e7"
  },
  {
   "a": "Karen Waldon",
   "b": "Johanna Kreilick",
   "team": "Flemington Blue",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.2,
   "avgActual": 0.3,
   "avgExpected": 0.6,
   "aId": "c9f10502-3413-4189-87c9-d05ec7accae3",
   "bId": "ccd0807d-67ac-4dbc-a7c7-4b4df3dea598"
  },
  {
   "a": "Melissa Mcconnell",
   "b": "Kimberley Levins",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.2,
   "avgActual": 6.5,
   "avgExpected": 6.8,
   "aId": "16e36ab6-5591-4a2f-97cf-23be0e69c5ef",
   "bId": "c132bfd5-ae12-478d-86bc-e483f85cb26a"
  },
  {
   "a": "Kelly Bowers",
   "b": "Mary Brashier",
   "team": "Flemington Blue",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.2,
   "avgActual": -0.4,
   "avgExpected": -0.1,
   "aId": "25c2cf33-ede0-4610-85d6-e08cddc05484",
   "bId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45"
  },
  {
   "a": "Sheila Curran",
   "b": "Jamie Levin",
   "team": "Flemington Green",
   "n": 8,
   "w": 2,
   "l": 6,
   "synergy": -0.2,
   "avgActual": -2.5,
   "avgExpected": -2.2,
   "aId": "bbb3cbbd-edc3-4fa6-adef-800076f97402",
   "bId": "ff2e2bfb-12b9-4b51-abbd-8b868ce0f78e"
  },
  {
   "a": "Darragh Odonnell",
   "b": "Virginia Kenny",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -0.2,
   "avgActual": 4.7,
   "avgExpected": 5.1,
   "aId": "3e72d2ad-b218-4f3e-b362-4286543ac449",
   "bId": "92deb15a-86c4-4f82-8e0e-d95f7bb6cb68"
  },
  {
   "a": "Joanne Rim",
   "b": "Vilayvanh Sysounthone",
   "team": "Montville",
   "n": 15,
   "w": 11,
   "l": 4,
   "synergy": -0.3,
   "avgActual": 3.1,
   "avgExpected": 3.5,
   "aId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833",
   "bId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b"
  },
  {
   "a": "Lynne Silber",
   "b": "Rani Borusu",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": -0.3,
   "avgActual": 3,
   "avgExpected": 3.6,
   "aId": "58252bb7-5aa1-4dbd-85ba-e7ccbc56d64c",
   "bId": "6a8bbc75-9016-4f35-95f5-0e681d1e25e4"
  },
  {
   "a": "Charlie Trapasso",
   "b": "Denise Stevens",
   "team": "Pickleball Lehigh Valley",
   "n": 8,
   "w": 1,
   "l": 7,
   "synergy": -0.3,
   "avgActual": -5.2,
   "avgExpected": -4.8,
   "aId": "2a233243-51cc-4a54-aaab-1297a41ce67a",
   "bId": "fc2f208d-f6cc-4d5c-98d8-3f40e5856576"
  },
  {
   "a": "Nikki Nigro",
   "b": "Rani Borusu",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 10,
   "w": 4,
   "l": 6,
   "synergy": -0.3,
   "avgActual": -1.5,
   "avgExpected": -1.1,
   "aId": "01c2e4d1-3738-4ee6-8878-4a2559ec006a",
   "bId": "6a8bbc75-9016-4f35-95f5-0e681d1e25e4"
  },
  {
   "a": "Corinne Palma",
   "b": "Kathleen Lynch",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.3,
   "avgActual": -2.7,
   "avgExpected": -2.1,
   "aId": "84dfc5ee-8326-4420-8d93-6a7ae1b81e15",
   "bId": "892b68ae-7d54-456c-82f6-f2514e107d16"
  },
  {
   "a": "Nami Huang",
   "b": "Lynn Hauth",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.3,
   "avgActual": -1.7,
   "avgExpected": -1,
   "aId": "481c21f0-8481-47e8-9eba-9ab21c167cf4",
   "bId": "fc6e0ba7-6a7d-4303-89a7-0d56a6905e11"
  },
  {
   "a": "Monika Torbus",
   "b": "Jo Marie Holzhammer",
   "team": "Flemington Blue",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": -0.3,
   "avgActual": 3.3,
   "avgExpected": 3.9,
   "aId": "8f56fb31-09f6-4c12-aa46-6b2f56433f3d",
   "bId": "f4af59de-c7a2-4aa4-a3db-1e3856181ffe"
  },
  {
   "a": "Monika Torbus",
   "b": "Holly Ferguson",
   "team": "Flemington Blue",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.3,
   "avgActual": 3,
   "avgExpected": 3.7,
   "aId": "8f56fb31-09f6-4c12-aa46-6b2f56433f3d",
   "bId": "a1b6d08e-816a-4e07-84f2-616a7050b00b"
  },
  {
   "a": "Diana Macri",
   "b": "Karen Pisano",
   "team": "Premiere",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.3,
   "avgActual": -13.5,
   "avgExpected": -12.9,
   "aId": "288693fd-92c5-429d-8f1f-96206a0eb640",
   "bId": "3665068b-4c6d-49b2-9cd4-e3148c984ec7"
  },
  {
   "a": "Roe Palermo",
   "b": "Suzanne Leon",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -6,
   "avgExpected": -5.4,
   "aId": "d86280ad-5733-417d-af40-42a66c14b874",
   "bId": "d895a1b4-ebbc-4f93-bca7-4e8b01b40635"
  },
  {
   "a": "Kathy Baker",
   "b": "Marie Walsh Mccarty",
   "team": "Life Time Red Bank",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.3,
   "avgActual": 4.4,
   "avgExpected": 4.9,
   "aId": "e84d93a0-c527-4a44-a896-ccc20d0ac474",
   "bId": "f7f80e1e-cebe-432b-9862-1120daaba26e"
  },
  {
   "a": "Maureen Dazzo",
   "b": "Christine Ziegler",
   "team": "Flemington Blue",
   "n": 13,
   "w": 8,
   "l": 5,
   "synergy": -0.3,
   "avgActual": 2.4,
   "avgExpected": 2.7,
   "aId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "bId": "63946930-2dca-489e-8158-028722c045f5"
  },
  {
   "a": "Linda Johns",
   "b": "Jasmine Ho",
   "team": "PKLD",
   "n": 11,
   "w": 3,
   "l": 8,
   "synergy": -0.3,
   "avgActual": -1.3,
   "avgExpected": -0.8,
   "aId": "36cebb3b-4b08-456f-91f6-6fcdf4262e73",
   "bId": "681fe702-3295-4dba-98a2-15e8aedc2873"
  },
  {
   "a": "Darragh Odonnell",
   "b": "Deborah Muschio",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.3,
   "avgActual": 2,
   "avgExpected": 2.5,
   "aId": "3e72d2ad-b218-4f3e-b362-4286543ac449",
   "bId": "cc2a9e08-b163-4553-856f-c20895cb9930"
  },
  {
   "a": "Holly Ferguson",
   "b": "Jessica Wormeck",
   "team": "Flemington Blue",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.3,
   "avgActual": 0.5,
   "avgExpected": 1.2,
   "aId": "a1b6d08e-816a-4e07-84f2-616a7050b00b",
   "bId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9"
  },
  {
   "a": "Susan Hughes",
   "b": "Kathleen Rex",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.3,
   "avgActual": -3,
   "avgExpected": -2.3,
   "aId": "e204f8ea-5c0b-4182-8af0-f372a67c2132",
   "bId": "fce6db61-c25e-4d8c-a774-6d32b85c92d8"
  },
  {
   "a": "Marie Chen",
   "b": "Ly Kim",
   "team": "Montville",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": -0.3,
   "avgActual": 5.3,
   "avgExpected": 5.8,
   "aId": "66df26d7-8f8c-44ee-8294-7501f7ce0760",
   "bId": "749aa09d-25ff-4bd4-b7f1-e1253413a3e6"
  },
  {
   "a": "Tina Cros",
   "b": "Corinne Palma",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 7,
   "w": 2,
   "l": 5,
   "synergy": -0.3,
   "avgActual": -0.7,
   "avgExpected": -0.3,
   "aId": "56a497f1-828c-4bec-ad2f-1ed1add39788",
   "bId": "84dfc5ee-8326-4420-8d93-6a7ae1b81e15"
  },
  {
   "a": "Ani Stone",
   "b": "Ronnie Kostak",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -0.3,
   "avgActual": 6.7,
   "avgExpected": 7.4,
   "aId": "13b0bf6b-9978-4ec3-bfa2-2ea173d47e56",
   "bId": "1a34ae87-9a09-4766-bdeb-dc8638846f24"
  },
  {
   "a": "Nancy Cook",
   "b": "Karen Waldon",
   "team": "Flemington Blue",
   "n": 12,
   "w": 7,
   "l": 5,
   "synergy": -0.4,
   "avgActual": -0.5,
   "avgExpected": 0.1,
   "aId": "c3649296-108a-4a74-ad2a-e045d2fdee4c",
   "bId": "c9f10502-3413-4189-87c9-d05ec7accae3"
  },
  {
   "a": "Vera Wong",
   "b": "Hope Lo",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.4,
   "avgActual": 1.3,
   "avgExpected": 2.3,
   "aId": "09ff18df-a4f9-4af7-808b-d8ceca5d1c57",
   "bId": "5f062913-9951-481b-8e1d-fee0093e68f2"
  },
  {
   "a": "Vera Wong",
   "b": "Angie Ratkowitz",
   "team": "Montville",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.4,
   "avgActual": 3,
   "avgExpected": 3.6,
   "aId": "09ff18df-a4f9-4af7-808b-d8ceca5d1c57",
   "bId": "2912d9de-09e7-4b21-b93e-ae84f2f8fe93"
  },
  {
   "a": "Lynn Hauth",
   "b": "Kathleen Rex",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.4,
   "avgActual": -9,
   "avgExpected": -8.1,
   "aId": "fc6e0ba7-6a7d-4303-89a7-0d56a6905e11",
   "bId": "fce6db61-c25e-4d8c-a774-6d32b85c92d8"
  },
  {
   "a": "Linda Iacono",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 7,
   "w": 0,
   "l": 7,
   "synergy": -0.4,
   "avgActual": -10.1,
   "avgExpected": -9.4,
   "aId": "de5f989a-61bd-45ff-8be9-1168a4ec65e7",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Elizabeth Damico",
   "b": "Denise Bonagura",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.4,
   "avgActual": -9,
   "avgExpected": -8.1,
   "aId": "0b2f3e61-0d02-418c-8f96-b5238748091e",
   "bId": "a188ab11-2879-4292-95dd-6bdd7858b7b9"
  },
  {
   "a": "Ghada Abraham",
   "b": "Lynn Hauth",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.4,
   "avgActual": -9.3,
   "avgExpected": -8.4,
   "aId": "2ff1b895-1513-4eba-bfb9-3fc61a2d106a",
   "bId": "fc6e0ba7-6a7d-4303-89a7-0d56a6905e11"
  },
  {
   "a": "Jenna Haas",
   "b": "Trena Hahn",
   "team": "Pickleball Lehigh Valley",
   "n": 8,
   "w": 1,
   "l": 7,
   "synergy": -0.4,
   "avgActual": -4.5,
   "avgExpected": -4,
   "aId": "b5c2a59a-34f6-4b86-ac00-0a2d46082870",
   "bId": "c40f8a3d-21b9-45d0-bbdc-1b1ca6f5a15a"
  },
  {
   "a": "Lynne Silber",
   "b": "Kara Chubrik",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 10,
   "w": 1,
   "l": 9,
   "synergy": -0.4,
   "avgActual": -5.3,
   "avgExpected": -4.7,
   "aId": "58252bb7-5aa1-4dbd-85ba-e7ccbc56d64c",
   "bId": "6848f02a-1acc-47f8-8743-3525311031a9"
  },
  {
   "a": "Elizabeth Biehl",
   "b": "Tammy Dragon",
   "team": "Flemington Green",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": -0.4,
   "avgActual": 4.7,
   "avgExpected": 5.3,
   "aId": "a10029d9-c75f-4a33-98cd-6173faa99ddc",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Rani Borusu",
   "b": "Tanyalak Sawangpak",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.4,
   "avgActual": -1.3,
   "avgExpected": -0.7,
   "aId": "6a8bbc75-9016-4f35-95f5-0e681d1e25e4",
   "bId": "97f8761c-a825-4f89-9d92-0c8dea9d0065"
  },
  {
   "a": "Eileen Clark",
   "b": "Lynne Silber",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -0.4,
   "avgActual": -6.4,
   "avgExpected": -5.7,
   "aId": "2abe95e2-0e73-49b6-aca8-689041f98b94",
   "bId": "58252bb7-5aa1-4dbd-85ba-e7ccbc56d64c"
  },
  {
   "a": "Marian Kingston",
   "b": "Caroline Kinlin",
   "team": "Life Time Red Bank",
   "n": 9,
   "w": 4,
   "l": 5,
   "synergy": -0.4,
   "avgActual": -0.1,
   "avgExpected": 0.5,
   "aId": "0e5a80ef-a9db-4089-841d-f3083efff2a6",
   "bId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6"
  },
  {
   "a": "Kathleen Lynch",
   "b": "Donna Finn",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": -0.4,
   "avgActual": -2.2,
   "avgExpected": -1.6,
   "aId": "892b68ae-7d54-456c-82f6-f2514e107d16",
   "bId": "beb3bf0b-c34b-4687-a7d4-a66dca81e5b6"
  },
  {
   "a": "Brittany Messing",
   "b": "Kathleen Nitti",
   "team": "Life Time Red Bank",
   "n": 12,
   "w": 7,
   "l": 5,
   "synergy": -0.4,
   "avgActual": 2.8,
   "avgExpected": 3.3,
   "aId": "233811c2-7a6f-48f1-beb9-35c581eaf9d5",
   "bId": "e6d3fe0a-88ab-4a56-8461-fc162ab5d308"
  },
  {
   "a": "Christine Ziegler",
   "b": "Jo Marie Holzhammer",
   "team": "Flemington Blue",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.4,
   "avgActual": 0.7,
   "avgExpected": 1.7,
   "aId": "63946930-2dca-489e-8158-028722c045f5",
   "bId": "f4af59de-c7a2-4aa4-a3db-1e3856181ffe"
  },
  {
   "a": "Kelly Lopinto",
   "b": "Joanne Rim",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.4,
   "avgActual": 3.5,
   "avgExpected": 4.3,
   "aId": "8a1482a3-791c-4ec9-9fae-f9f4f9820296",
   "bId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833"
  },
  {
   "a": "Marian Kingston",
   "b": "Jackie Coneeny",
   "team": "Life Time Red Bank",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.4,
   "avgActual": -1,
   "avgExpected": -0.4,
   "aId": "0e5a80ef-a9db-4089-841d-f3083efff2a6",
   "bId": "cee0559f-0285-4e86-9254-128f836efee8"
  },
  {
   "a": "Christine Steigerwalt",
   "b": "Kathleen Rex",
   "team": "Pickleball Lehigh Valley",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -0.4,
   "avgActual": -3.2,
   "avgExpected": -2.5,
   "aId": "33f1ae41-08db-4067-b5f5-f9324faf93f0",
   "bId": "fce6db61-c25e-4d8c-a774-6d32b85c92d8"
  },
  {
   "a": "Vilayvanh Sysounthone",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 10,
   "w": 9,
   "l": 1,
   "synergy": -0.4,
   "avgActual": 5.4,
   "avgExpected": 6,
   "aId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Mary Brashier",
   "b": "Jessica Wormeck",
   "team": "Flemington Blue",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.4,
   "avgActual": 0.3,
   "avgExpected": 1.2,
   "aId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45",
   "bId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9"
  },
  {
   "a": "Lynne Silber",
   "b": "Tanyalak Sawangpak",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.4,
   "avgActual": -4.2,
   "avgExpected": -3.4,
   "aId": "58252bb7-5aa1-4dbd-85ba-e7ccbc56d64c",
   "bId": "97f8761c-a825-4f89-9d92-0c8dea9d0065"
  },
  {
   "a": "Vera Wong",
   "b": "Amanda Collins",
   "team": "Montville",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.4,
   "avgActual": 0.3,
   "avgExpected": 1.3,
   "aId": "09ff18df-a4f9-4af7-808b-d8ceca5d1c57",
   "bId": "2a59237c-117d-426c-b266-1b968c1a56c0"
  },
  {
   "a": "Maria Borges",
   "b": "Cheryl Brodsky",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -0.4,
   "avgActual": 9.7,
   "avgExpected": 10.6,
   "aId": "6bb662c7-ff1f-44b2-ad03-07a4c87eb51a",
   "bId": "aca67666-3f71-498b-9ef7-c24729d89030"
  },
  {
   "a": "Linda Johns",
   "b": "Kayla Gipson",
   "team": "PKLD",
   "n": 11,
   "w": 4,
   "l": 7,
   "synergy": -0.5,
   "avgActual": -2.5,
   "avgExpected": -1.8,
   "aId": "36cebb3b-4b08-456f-91f6-6fcdf4262e73",
   "bId": "cac68244-9c27-49bf-9354-1e9282427426"
  },
  {
   "a": "Linda Johns",
   "b": "Maureen Bruno",
   "team": "PKLD",
   "n": 11,
   "w": 3,
   "l": 8,
   "synergy": -0.5,
   "avgActual": -4.9,
   "avgExpected": -4.2,
   "aId": "36cebb3b-4b08-456f-91f6-6fcdf4262e73",
   "bId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7"
  },
  {
   "a": "Karen Pisano",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.5,
   "avgActual": -11.7,
   "avgExpected": -10.6,
   "aId": "3665068b-4c6d-49b2-9cd4-e3148c984ec7",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Linda Johns",
   "b": "Marina Volpe",
   "team": "PKLD",
   "n": 11,
   "w": 3,
   "l": 8,
   "synergy": -0.5,
   "avgActual": -2.4,
   "avgExpected": -1.6,
   "aId": "36cebb3b-4b08-456f-91f6-6fcdf4262e73",
   "bId": "cb063892-906f-4769-8815-2a87da5bf426"
  },
  {
   "a": "Hope Lo",
   "b": "Joanne Rim",
   "team": "Montville",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.5,
   "avgActual": 1.6,
   "avgExpected": 2.4,
   "aId": "5f062913-9951-481b-8e1d-fee0093e68f2",
   "bId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833"
  },
  {
   "a": "Janice Aliberti",
   "b": "Tammy Dragon",
   "team": "Flemington Green",
   "n": 11,
   "w": 6,
   "l": 5,
   "synergy": -0.5,
   "avgActual": 1.6,
   "avgExpected": 2.4,
   "aId": "078bc1a3-2897-4dc0-ae17-26b349108047",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Jessica Wormeck",
   "b": "Johanna Kreilick",
   "team": "Flemington Blue",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.5,
   "avgActual": 2.7,
   "avgExpected": 3.9,
   "aId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9",
   "bId": "ccd0807d-67ac-4dbc-a7c7-4b4df3dea598"
  },
  {
   "a": "Marina Berger",
   "b": "Olga Turova",
   "team": "PKLD",
   "n": 11,
   "w": 3,
   "l": 8,
   "synergy": -0.5,
   "avgActual": -3.9,
   "avgExpected": -3.2,
   "aId": "18052e12-bbc5-4535-b93b-0e11242c27d7",
   "bId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f"
  },
  {
   "a": "Meghan Klein",
   "b": "Karen Waldon",
   "team": "Flemington Blue",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": -0.5,
   "avgActual": 2.9,
   "avgExpected": 3.6,
   "aId": "0b21bd3b-0ab8-4dc8-9b09-5c47b57d5909",
   "bId": "c9f10502-3413-4189-87c9-d05ec7accae3"
  },
  {
   "a": "Nancy Ciappina",
   "b": "Dawn Dalessio",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.5,
   "avgActual": -11.7,
   "avgExpected": -10.4,
   "aId": "02318afc-9bde-4df3-a7b3-7f1d1da3186c",
   "bId": "aecabaca-f05b-489f-87d6-afacfd32295c"
  },
  {
   "a": "Meghan Klein",
   "b": "Christine Ziegler",
   "team": "Flemington Blue",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.5,
   "avgActual": 4.4,
   "avgExpected": 5.3,
   "aId": "0b21bd3b-0ab8-4dc8-9b09-5c47b57d5909",
   "bId": "63946930-2dca-489e-8158-028722c045f5"
  },
  {
   "a": "Jacqueline Ho",
   "b": "Virginie Boutin",
   "team": "Picklr Newtown",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.5,
   "avgActual": -0.5,
   "avgExpected": 0.5,
   "aId": "7317ce16-29ce-4976-ae0f-e8af7440ec7b",
   "bId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf"
  },
  {
   "a": "Jackie Coneeny",
   "b": "Jerzie-Ann Coppola",
   "team": "Life Time Red Bank",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.5,
   "avgActual": -4,
   "avgExpected": -3.1,
   "aId": "cee0559f-0285-4e86-9254-128f836efee8",
   "bId": "d324c1b4-fb13-47d4-b380-f8427448308a"
  },
  {
   "a": "Ronnie Kostak",
   "b": "Marie Chen",
   "team": "Montville",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": -0.5,
   "avgActual": 5.9,
   "avgExpected": 6.7,
   "aId": "1a34ae87-9a09-4766-bdeb-dc8638846f24",
   "bId": "66df26d7-8f8c-44ee-8294-7501f7ce0760"
  },
  {
   "a": "Elizabeth Biehl",
   "b": "Sheila Curran",
   "team": "Flemington Green",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": -0.5,
   "avgActual": 1.8,
   "avgExpected": 2.6,
   "aId": "a10029d9-c75f-4a33-98cd-6173faa99ddc",
   "bId": "bbb3cbbd-edc3-4fa6-adef-800076f97402"
  },
  {
   "a": "Jeanmarie Farkouh",
   "b": "Wendi Wolanske",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.5,
   "avgActual": -1,
   "avgExpected": 0.1,
   "aId": "24c2ba9d-4af9-41c8-9a2c-ad9631349481",
   "bId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045"
  },
  {
   "a": "Theresa Corderi",
   "b": "Joanne Rim",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 1.3,
   "avgExpected": 2.7,
   "aId": "5a35b4ac-7b94-48d4-bd8f-d9c327751821",
   "bId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833"
  },
  {
   "a": "Charlie Trapasso",
   "b": "Christine Steigerwalt",
   "team": "Pickleball Lehigh Valley",
   "n": 8,
   "w": 1,
   "l": 7,
   "synergy": -0.6,
   "avgActual": -5.2,
   "avgExpected": -4.3,
   "aId": "2a233243-51cc-4a54-aaab-1297a41ce67a",
   "bId": "33f1ae41-08db-4067-b5f5-f9324faf93f0"
  },
  {
   "a": "Christine Steigerwalt",
   "b": "Jenna Haas",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.6,
   "avgActual": -2,
   "avgExpected": -0.8,
   "aId": "33f1ae41-08db-4067-b5f5-f9324faf93f0",
   "bId": "b5c2a59a-34f6-4b86-ac00-0a2d46082870"
  },
  {
   "a": "Darlene Fusco",
   "b": "Charlie Trapasso",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.6,
   "avgActual": -9,
   "avgExpected": -7.6,
   "aId": "0b40bb1c-5eb7-4684-a979-bb55ba7cf3e4",
   "bId": "2a233243-51cc-4a54-aaab-1297a41ce67a"
  },
  {
   "a": "Chiti Joshi",
   "b": "Pam Mcdannell",
   "team": "Picklr Newtown",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.6,
   "avgActual": 0.3,
   "avgExpected": 1.3,
   "aId": "86d3ef72-f614-40a4-994d-836a87d21e9e",
   "bId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "a": "Melissa Mcconnell",
   "b": "Virginia Kenny",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.6,
   "avgActual": 1.8,
   "avgExpected": 2.8,
   "aId": "16e36ab6-5591-4a2f-97cf-23be0e69c5ef",
   "bId": "92deb15a-86c4-4f82-8e0e-d95f7bb6cb68"
  },
  {
   "a": "Kara Chubrik",
   "b": "Lay Wassana",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -0.6,
   "avgActual": -1.8,
   "avgExpected": -0.8,
   "aId": "6848f02a-1acc-47f8-8743-3525311031a9",
   "bId": "875dfc40-0613-428f-8bb7-0e9f29e7ee78"
  },
  {
   "a": "Stacey Cohen",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 14,
   "w": 2,
   "l": 12,
   "synergy": -0.6,
   "avgActual": -5.8,
   "avgExpected": -5,
   "aId": "da4d615a-2d9f-4939-be52-1760fb37eb60",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Rachel Levkov",
   "b": "Brittany Messing",
   "team": "Life Time Red Bank",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 3.8,
   "avgExpected": 4.6,
   "aId": "067afbd0-d803-4eb0-b467-3af2930f18af",
   "bId": "233811c2-7a6f-48f1-beb9-35c581eaf9d5"
  },
  {
   "a": "Denise Bonagura",
   "b": "Suzanne Leon",
   "team": "Premiere",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -0.6,
   "avgActual": -10,
   "avgExpected": -8.9,
   "aId": "a188ab11-2879-4292-95dd-6bdd7858b7b9",
   "bId": "d895a1b4-ebbc-4f93-bca7-4e8b01b40635"
  },
  {
   "a": "Sulyn Kulick",
   "b": "Rachel Mcgowan",
   "team": "Picklr Newtown",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": -0.6,
   "avgActual": 0.1,
   "avgExpected": 1,
   "aId": "d5bb6605-5ea8-42e6-8c85-03402664956d",
   "bId": "f1291bb6-abec-48c1-9730-68eaeead8426"
  },
  {
   "a": "Linda Johns",
   "b": "Olga Kim",
   "team": "PKLD",
   "n": 12,
   "w": 4,
   "l": 8,
   "synergy": -0.6,
   "avgActual": -4.5,
   "avgExpected": -3.7,
   "aId": "36cebb3b-4b08-456f-91f6-6fcdf4262e73",
   "bId": "4f6ef7ac-2fb1-4903-9ebe-29391c3bab81"
  },
  {
   "a": "Darlene Fusco",
   "b": "Susan Hughes",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.6,
   "avgActual": -4.7,
   "avgExpected": -3.2,
   "aId": "0b40bb1c-5eb7-4684-a979-bb55ba7cf3e4",
   "bId": "e204f8ea-5c0b-4182-8af0-f372a67c2132"
  },
  {
   "a": "Cheryl Brodsky",
   "b": "Janine Thompson",
   "team": "Montville",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 4.4,
   "avgExpected": 5.4,
   "aId": "aca67666-3f71-498b-9ef7-c24729d89030",
   "bId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae"
  },
  {
   "a": "Kim Allaga",
   "b": "Sushma Rayapudi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 7.3,
   "avgExpected": 8.4,
   "aId": "4986f918-309d-4d39-abde-336bc27ae79d",
   "bId": "ea658d89-a540-405d-9819-9c98a0484f60"
  },
  {
   "a": "Kim Allaga",
   "b": "Megan Curren",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.6,
   "avgActual": -0.2,
   "avgExpected": 0.9,
   "aId": "4986f918-309d-4d39-abde-336bc27ae79d",
   "bId": "6764cb03-b6a2-4b85-95c7-f6ab7d00f203"
  },
  {
   "a": "Marian Kingston",
   "b": "Gina Faccone",
   "team": "Life Time Red Bank",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 1.3,
   "avgExpected": 2.8,
   "aId": "0e5a80ef-a9db-4089-841d-f3083efff2a6",
   "bId": "9278b092-c3e6-4c05-a09a-998cbde410be"
  },
  {
   "a": "Marian Kingston",
   "b": "Donna Facconerusin",
   "team": "Life Time Red Bank",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.6,
   "avgActual": -1,
   "avgExpected": 0.4,
   "aId": "0e5a80ef-a9db-4089-841d-f3083efff2a6",
   "bId": "e81f3561-3e91-48aa-8430-f177ad30248b"
  },
  {
   "a": "Ghada Abraham",
   "b": "Kathleen Rex",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.6,
   "avgActual": -4,
   "avgExpected": -2.7,
   "aId": "2ff1b895-1513-4eba-bfb9-3fc61a2d106a",
   "bId": "fce6db61-c25e-4d8c-a774-6d32b85c92d8"
  },
  {
   "a": "Paula De Nisc",
   "b": "Sally Sitro",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.6,
   "avgActual": -15,
   "avgExpected": -13.6,
   "aId": "069b6990-9fae-4294-bf0a-2e428a9f763e",
   "bId": "977d5afb-cd69-4327-9e27-4887259d384b"
  },
  {
   "a": "Hope Lo",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.7,
   "avgActual": 0.6,
   "avgExpected": 1.9,
   "aId": "5f062913-9951-481b-8e1d-fee0093e68f2",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Rani Borusu",
   "b": "Sushma Rayapudi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 16,
   "w": 10,
   "l": 6,
   "synergy": -0.7,
   "avgActual": 2.5,
   "avgExpected": 3.4,
   "aId": "6a8bbc75-9016-4f35-95f5-0e681d1e25e4",
   "bId": "ea658d89-a540-405d-9819-9c98a0484f60"
  },
  {
   "a": "Esha Gajjar",
   "b": "Virginie Boutin",
   "team": "Picklr Newtown",
   "n": 13,
   "w": 5,
   "l": 8,
   "synergy": -0.7,
   "avgActual": 0.2,
   "avgExpected": 1.1,
   "aId": "947cf956-08c0-44d2-9bae-2458fd24c9d0",
   "bId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf"
  },
  {
   "a": "Corinne Palma",
   "b": "Deborah Muschio",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 11,
   "w": 5,
   "l": 6,
   "synergy": -0.7,
   "avgActual": -0.6,
   "avgExpected": 0.3,
   "aId": "84dfc5ee-8326-4420-8d93-6a7ae1b81e15",
   "bId": "cc2a9e08-b163-4553-856f-c20895cb9930"
  },
  {
   "a": "Esha Gajjar",
   "b": "Lori Wild",
   "team": "Picklr Newtown",
   "n": 15,
   "w": 7,
   "l": 8,
   "synergy": -0.7,
   "avgActual": -0.3,
   "avgExpected": 0.6,
   "aId": "947cf956-08c0-44d2-9bae-2458fd24c9d0",
   "bId": "b1066a81-7537-4512-939d-5acbf11ef9aa"
  },
  {
   "a": "Marina Volpe",
   "b": "Maureen Bruno",
   "team": "PKLD",
   "n": 9,
   "w": 3,
   "l": 6,
   "synergy": -0.7,
   "avgActual": -1.7,
   "avgExpected": -0.7,
   "aId": "cb063892-906f-4769-8815-2a87da5bf426",
   "bId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7"
  },
  {
   "a": "Lenore David",
   "b": "Linda Iacono",
   "team": "Premiere",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -9,
   "avgExpected": -7.6,
   "aId": "c5c674c6-e1c9-4f4b-96bf-873e84931042",
   "bId": "de5f989a-61bd-45ff-8be9-1168a4ec65e7"
  },
  {
   "a": "Ghada Abraham",
   "b": "Nami Huang",
   "team": "Pickleball Lehigh Valley",
   "n": 13,
   "w": 2,
   "l": 11,
   "synergy": -0.7,
   "avgActual": -5.5,
   "avgExpected": -4.7,
   "aId": "2ff1b895-1513-4eba-bfb9-3fc61a2d106a",
   "bId": "481c21f0-8481-47e8-9eba-9ab21c167cf4"
  },
  {
   "a": "Kumi Dalton",
   "b": "Vilayvanh Sysounthone",
   "team": "Montville",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.7,
   "avgActual": 1,
   "avgExpected": 2.1,
   "aId": "0b60e384-c0c5-4859-883c-1183e79437e3",
   "bId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b"
  },
  {
   "a": "Diane Bracco",
   "b": "Tammy Dragon",
   "team": "Flemington Green",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -0.5,
   "avgExpected": 1,
   "aId": "c7dd526f-b8fe-4172-977d-912044350954",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Marina Berger",
   "b": "Maureen Bruno",
   "team": "PKLD",
   "n": 7,
   "w": 1,
   "l": 6,
   "synergy": -0.7,
   "avgActual": -2.9,
   "avgExpected": -1.8,
   "aId": "18052e12-bbc5-4535-b93b-0e11242c27d7",
   "bId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7"
  },
  {
   "a": "Holly Ferguson",
   "b": "Jo Marie Holzhammer",
   "team": "Flemington Blue",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -0.2,
   "avgExpected": 1.1,
   "aId": "a1b6d08e-816a-4e07-84f2-616a7050b00b",
   "bId": "f4af59de-c7a2-4aa4-a3db-1e3856181ffe"
  },
  {
   "a": "Jessica Wormeck",
   "b": "Peggy Matzen",
   "team": "Flemington Blue",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": -0.7,
   "avgActual": -1,
   "avgExpected": 0,
   "aId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9",
   "bId": "d64631c2-5086-4d28-b93e-26c8661af87b"
  },
  {
   "a": "Sara Hylan",
   "b": "Donna Facconerusin",
   "team": "Life Time Red Bank",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": -0.7,
   "avgActual": -7.8,
   "avgExpected": -6.6,
   "aId": "153fa815-ce9c-4c36-8fce-c525887f05b1",
   "bId": "e81f3561-3e91-48aa-8430-f177ad30248b"
  },
  {
   "a": "Nancy Ciappina",
   "b": "Denise Bonagura",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -13,
   "avgExpected": -11.4,
   "aId": "02318afc-9bde-4df3-a7b3-7f1d1da3186c",
   "bId": "a188ab11-2879-4292-95dd-6bdd7858b7b9"
  },
  {
   "a": "Rachel Levkov",
   "b": "Jackie Coneeny",
   "team": "Life Time Red Bank",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.7,
   "avgActual": 3,
   "avgExpected": 4.2,
   "aId": "067afbd0-d803-4eb0-b467-3af2930f18af",
   "bId": "cee0559f-0285-4e86-9254-128f836efee8"
  },
  {
   "a": "Ani Stone",
   "b": "Joanne Rim",
   "team": "Montville",
   "n": 11,
   "w": 8,
   "l": 3,
   "synergy": -0.7,
   "avgActual": 2.5,
   "avgExpected": 3.4,
   "aId": "13b0bf6b-9978-4ec3-bfa2-2ea173d47e56",
   "bId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833"
  },
  {
   "a": "Kelly Lopinto",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": -0.7,
   "avgActual": 1.3,
   "avgExpected": 2.4,
   "aId": "8a1482a3-791c-4ec9-9fae-f9f4f9820296",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Mary Marger",
   "b": "Tracey Klemick",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -0.5,
   "avgExpected": 0.9,
   "aId": "4f9985c1-7c99-4816-9ddf-c45dc6dd9d7c",
   "bId": "ee0ab5ac-db12-47f7-bcdb-1a9d452e0ff0"
  },
  {
   "a": "Janice Aliberti",
   "b": "Laura Govan",
   "team": "Flemington Green",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": 1.3,
   "avgExpected": 3.1,
   "aId": "078bc1a3-2897-4dc0-ae17-26b349108047",
   "bId": "110b981a-77ae-42b0-8200-4e30e9ce157a"
  },
  {
   "a": "Maureen Dazzo",
   "b": "Jessica Wormeck",
   "team": "Flemington Blue",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.7,
   "avgActual": 3,
   "avgExpected": 4.7,
   "aId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "bId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9"
  },
  {
   "a": "Grace Brennan",
   "b": "Jamie Levin",
   "team": "Flemington Green",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -2.3,
   "avgExpected": -0.6,
   "aId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "bId": "ff2e2bfb-12b9-4b51-abbd-8b868ce0f78e"
  },
  {
   "a": "Nicole Tarallo",
   "b": "Jerzie-Ann Coppola",
   "team": "Life Time Red Bank",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.7,
   "avgActual": 8.3,
   "avgExpected": 9.9,
   "aId": "d16138ba-5e8f-4f9e-9464-478ba4320c11",
   "bId": "d324c1b4-fb13-47d4-b380-f8427448308a"
  },
  {
   "a": "Corinne Palma",
   "b": "Wendi Wolanske",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.7,
   "avgActual": 0.3,
   "avgExpected": 2,
   "aId": "84dfc5ee-8326-4420-8d93-6a7ae1b81e15",
   "bId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045"
  },
  {
   "a": "Mary Marger",
   "b": "Jean Dalstad",
   "team": "Pickleball Lehigh Valley",
   "n": 14,
   "w": 2,
   "l": 12,
   "synergy": -0.8,
   "avgActual": -6.1,
   "avgExpected": -5.2,
   "aId": "4f9985c1-7c99-4816-9ddf-c45dc6dd9d7c",
   "bId": "eb91adfb-2dda-4f7d-b4d5-8c2dfc075087"
  },
  {
   "a": "Karyn Jarmer",
   "b": "Toni Demaio",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": -0.8,
   "avgActual": 1.7,
   "avgExpected": 2.9,
   "aId": "301def1b-f1d0-410c-aba8-13c15d2e091e",
   "bId": "db4adc99-5a82-4911-90f5-3624fda60ee3"
  },
  {
   "a": "Elizabeth Damico",
   "b": "Karen Pisano",
   "team": "Premiere",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.8,
   "avgActual": -11.2,
   "avgExpected": -9.7,
   "aId": "0b2f3e61-0d02-418c-8f96-b5238748091e",
   "bId": "3665068b-4c6d-49b2-9cd4-e3148c984ec7"
  },
  {
   "a": "Angie Ratkowitz",
   "b": "Debi Mcdonald",
   "team": "Montville",
   "n": 12,
   "w": 7,
   "l": 5,
   "synergy": -0.8,
   "avgActual": 2.4,
   "avgExpected": 3.5,
   "aId": "2912d9de-09e7-4b21-b93e-ae84f2f8fe93",
   "bId": "9d83f1a4-547c-43e9-85b3-cb5fa8391bff"
  },
  {
   "a": "Rachel Baluyot",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.8,
   "avgActual": 0.7,
   "avgExpected": 2,
   "aId": "5e265a90-558b-4564-acd8-f358bab162a9",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Eileen Clark",
   "b": "Kara Chubrik",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 15,
   "w": 2,
   "l": 13,
   "synergy": -0.8,
   "avgActual": -4.9,
   "avgExpected": -3.9,
   "aId": "2abe95e2-0e73-49b6-aca8-689041f98b94",
   "bId": "6848f02a-1acc-47f8-8743-3525311031a9"
  },
  {
   "a": "Marina Berger",
   "b": "Marina Volpe",
   "team": "PKLD",
   "n": 17,
   "w": 10,
   "l": 7,
   "synergy": -0.8,
   "avgActual": 1.2,
   "avgExpected": 2.1,
   "aId": "18052e12-bbc5-4535-b93b-0e11242c27d7",
   "bId": "cb063892-906f-4769-8815-2a87da5bf426"
  },
  {
   "a": "Nancy Ciappina",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.8,
   "avgActual": -12.3,
   "avgExpected": -10.4,
   "aId": "02318afc-9bde-4df3-a7b3-7f1d1da3186c",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Rani Borusu",
   "b": "Sherry Sili",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.8,
   "avgActual": 0,
   "avgExpected": 1.9,
   "aId": "6a8bbc75-9016-4f35-95f5-0e681d1e25e4",
   "bId": "e3874889-50a3-472f-aada-20f41ce1bc3f"
  },
  {
   "a": "Rachel Levkov",
   "b": "Sara Hylan",
   "team": "Life Time Red Bank",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.8,
   "avgActual": 5,
   "avgExpected": 6.5,
   "aId": "067afbd0-d803-4eb0-b467-3af2930f18af",
   "bId": "153fa815-ce9c-4c36-8fce-c525887f05b1"
  },
  {
   "a": "Rachel Levkov",
   "b": "Jerzie-Ann Coppola",
   "team": "Life Time Red Bank",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.8,
   "avgActual": 5.5,
   "avgExpected": 7.1,
   "aId": "067afbd0-d803-4eb0-b467-3af2930f18af",
   "bId": "d324c1b4-fb13-47d4-b380-f8427448308a"
  },
  {
   "a": "Darlene Fusco",
   "b": "Nami Huang",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.8,
   "avgActual": -6.3,
   "avgExpected": -4.5,
   "aId": "0b40bb1c-5eb7-4684-a979-bb55ba7cf3e4",
   "bId": "481c21f0-8481-47e8-9eba-9ab21c167cf4"
  },
  {
   "a": "Sally Sitro",
   "b": "Linda Iacono",
   "team": "Premiere",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -0.8,
   "avgActual": -10.2,
   "avgExpected": -8.8,
   "aId": "977d5afb-cd69-4327-9e27-4887259d384b",
   "bId": "de5f989a-61bd-45ff-8be9-1168a4ec65e7"
  },
  {
   "a": "Holly Ferguson",
   "b": "Peggy Matzen",
   "team": "Flemington Blue",
   "n": 9,
   "w": 2,
   "l": 7,
   "synergy": -0.8,
   "avgActual": -2.1,
   "avgExpected": -1,
   "aId": "a1b6d08e-816a-4e07-84f2-616a7050b00b",
   "bId": "d64631c2-5086-4d28-b93e-26c8661af87b"
  },
  {
   "a": "Diana Macri",
   "b": "Stacey Cohen",
   "team": "Premiere",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.8,
   "avgActual": -9,
   "avgExpected": -7.2,
   "aId": "288693fd-92c5-429d-8f1f-96206a0eb640",
   "bId": "da4d615a-2d9f-4939-be52-1760fb37eb60"
  },
  {
   "a": "Diana Macri",
   "b": "Christine Pisapia",
   "team": "Premiere",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.8,
   "avgActual": -13.7,
   "avgExpected": -12.1,
   "aId": "288693fd-92c5-429d-8f1f-96206a0eb640",
   "bId": "3f0fc558-80e9-4e47-8ba7-95968d3c336e"
  },
  {
   "a": "Maria Borges",
   "b": "Debi Mcdonald",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.8,
   "avgActual": 4,
   "avgExpected": 5.6,
   "aId": "6bb662c7-ff1f-44b2-ad03-07a4c87eb51a",
   "bId": "9d83f1a4-547c-43e9-85b3-cb5fa8391bff"
  },
  {
   "a": "Jenna Haas",
   "b": "Sandy Hess",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.8,
   "avgActual": -6.3,
   "avgExpected": -4.4,
   "aId": "b5c2a59a-34f6-4b86-ac00-0a2d46082870",
   "bId": "bec84964-d6ad-4c96-8abb-2f204bd1e64b"
  },
  {
   "a": "Jessica Wormeck",
   "b": "Jo Marie Holzhammer",
   "team": "Flemington Blue",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.9,
   "avgActual": 0,
   "avgExpected": 1.5,
   "aId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9",
   "bId": "f4af59de-c7a2-4aa4-a3db-1e3856181ffe"
  },
  {
   "a": "Virginie Boutin",
   "b": "Sulyn Kulick",
   "team": "Picklr Newtown",
   "n": 15,
   "w": 8,
   "l": 7,
   "synergy": -0.9,
   "avgActual": 0.7,
   "avgExpected": 1.9,
   "aId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf",
   "bId": "d5bb6605-5ea8-42e6-8c85-03402664956d"
  },
  {
   "a": "Maureen Bruno",
   "b": "Paula Cushing",
   "team": "PKLD",
   "n": 12,
   "w": 8,
   "l": 4,
   "synergy": -0.9,
   "avgActual": 0.8,
   "avgExpected": 2,
   "aId": "e94c3831-b63f-4858-a2a1-94c0c10ee4e7",
   "bId": "f8a42c6f-43b2-4769-b0ed-a1d648353e04"
  },
  {
   "a": "Mary Marger",
   "b": "Trena Hahn",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.9,
   "avgActual": -7.7,
   "avgExpected": -5.9,
   "aId": "4f9985c1-7c99-4816-9ddf-c45dc6dd9d7c",
   "bId": "c40f8a3d-21b9-45d0-bbdc-1b1ca6f5a15a"
  },
  {
   "a": "Jeannine Calhoun",
   "b": "Marianne Rosato",
   "team": "Flemington Green",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": -0.9,
   "avgActual": 1.7,
   "avgExpected": 3.1,
   "aId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc",
   "bId": "c6fa0543-ddb2-46bf-83dc-f08f731c3eb3"
  },
  {
   "a": "Denise Bonagura",
   "b": "Stacey Cohen",
   "team": "Premiere",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -0.9,
   "avgActual": -8.2,
   "avgExpected": -6.6,
   "aId": "a188ab11-2879-4292-95dd-6bdd7858b7b9",
   "bId": "da4d615a-2d9f-4939-be52-1760fb37eb60"
  },
  {
   "a": "Donna Facconerusin",
   "b": "Marie Walsh Mccarty",
   "team": "Life Time Red Bank",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -4.7,
   "avgExpected": -2.9,
   "aId": "e81f3561-3e91-48aa-8430-f177ad30248b",
   "bId": "f7f80e1e-cebe-432b-9862-1120daaba26e"
  },
  {
   "a": "Annette Marsh",
   "b": "Tammy Dragon",
   "team": "Flemington Green",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": -0.9,
   "avgActual": 1.7,
   "avgExpected": 3.1,
   "aId": "5db7fb50-d1a1-4c3f-8d61-34ca1947300c",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Caroline Kinlin",
   "b": "Marie Walsh Mccarty",
   "team": "Life Time Red Bank",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.9,
   "avgActual": 2.3,
   "avgExpected": 4.1,
   "aId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6",
   "bId": "f7f80e1e-cebe-432b-9862-1120daaba26e"
  },
  {
   "a": "Sally Sitro",
   "b": "Denise Bonagura",
   "team": "Premiere",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -0.9,
   "avgActual": -13.2,
   "avgExpected": -11.6,
   "aId": "977d5afb-cd69-4327-9e27-4887259d384b",
   "bId": "a188ab11-2879-4292-95dd-6bdd7858b7b9"
  },
  {
   "a": "Darlene Fusco",
   "b": "Lynn Hauth",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -4.7,
   "avgExpected": -2.9,
   "aId": "0b40bb1c-5eb7-4684-a979-bb55ba7cf3e4",
   "bId": "fc6e0ba7-6a7d-4303-89a7-0d56a6905e11"
  },
  {
   "a": "Vilayvanh Sysounthone",
   "b": "San Yang",
   "team": "Montville",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": -0.9,
   "avgActual": 4,
   "avgExpected": 5.5,
   "aId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b",
   "bId": "ea172a5a-d930-4f15-af1d-d792c4bd37a8"
  },
  {
   "a": "Marie Chen",
   "b": "Joanne Rim",
   "team": "Montville",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": -0.9,
   "avgActual": 3.6,
   "avgExpected": 4.9,
   "aId": "66df26d7-8f8c-44ee-8294-7501f7ce0760",
   "bId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833"
  },
  {
   "a": "Brittany Messing",
   "b": "Caroline Kinlin",
   "team": "Life Time Red Bank",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -1,
   "avgExpected": 0.6,
   "aId": "233811c2-7a6f-48f1-beb9-35c581eaf9d5",
   "bId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6"
  },
  {
   "a": "Sheila Curran",
   "b": "Diane Bracco",
   "team": "Flemington Green",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -0.5,
   "avgExpected": 1,
   "aId": "bbb3cbbd-edc3-4fa6-adef-800076f97402",
   "bId": "c7dd526f-b8fe-4172-977d-912044350954"
  },
  {
   "a": "Megan Curren",
   "b": "Kara Chubrik",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -0.9,
   "avgActual": -6.7,
   "avgExpected": -5.2,
   "aId": "6764cb03-b6a2-4b85-95c7-f6ab7d00f203",
   "bId": "6848f02a-1acc-47f8-8743-3525311031a9"
  },
  {
   "a": "Kelly Lopinto",
   "b": "Sarah Law",
   "team": "Montville",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": -0.9,
   "avgActual": 6,
   "avgExpected": 7.8,
   "aId": "8a1482a3-791c-4ec9-9fae-f9f4f9820296",
   "bId": "b0666637-423b-42ed-b2a4-02a6d12164c2"
  },
  {
   "a": "Peggy Matzen",
   "b": "Jo Marie Holzhammer",
   "team": "Flemington Blue",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1,
   "avgActual": -5,
   "avgExpected": -2.7,
   "aId": "d64631c2-5086-4d28-b93e-26c8661af87b",
   "bId": "f4af59de-c7a2-4aa4-a3db-1e3856181ffe"
  },
  {
   "a": "Jean Dalstad",
   "b": "Lynn Hauth",
   "team": "Pickleball Lehigh Valley",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -1,
   "avgActual": -8.2,
   "avgExpected": -6.4,
   "aId": "eb91adfb-2dda-4f7d-b4d5-8c2dfc075087",
   "bId": "fc6e0ba7-6a7d-4303-89a7-0d56a6905e11"
  },
  {
   "a": "Darlene Fusco",
   "b": "Trena Hahn",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1,
   "avgActual": -5.5,
   "avgExpected": -3.4,
   "aId": "0b40bb1c-5eb7-4684-a979-bb55ba7cf3e4",
   "bId": "c40f8a3d-21b9-45d0-bbdc-1b1ca6f5a15a"
  },
  {
   "a": "Heather Waters",
   "b": "Jacqueline Hillgrube",
   "team": "Picklr Newtown",
   "n": 12,
   "w": 3,
   "l": 9,
   "synergy": -1,
   "avgActual": -2.1,
   "avgExpected": -0.7,
   "aId": "406e8166-48fc-410b-99b2-5cbc3534fee3",
   "bId": "d74868c1-242c-4230-8117-fbbd3c41e250"
  },
  {
   "a": "Olga Turova",
   "b": "Linda Seemann",
   "team": "PKLD",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -1,
   "avgActual": -4.3,
   "avgExpected": -2.7,
   "aId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f",
   "bId": "7ae5ec6e-df01-41bd-b4e7-85522efbbd2c"
  },
  {
   "a": "Jerzie-Ann Coppola",
   "b": "Marie Walsh Mccarty",
   "team": "Life Time Red Bank",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1,
   "avgActual": -2,
   "avgExpected": 0.4,
   "aId": "d324c1b4-fb13-47d4-b380-f8427448308a",
   "bId": "f7f80e1e-cebe-432b-9862-1120daaba26e"
  },
  {
   "a": "Christine Ziegler",
   "b": "Peggy Matzen",
   "team": "Flemington Blue",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1,
   "avgActual": -1,
   "avgExpected": 1.2,
   "aId": "63946930-2dca-489e-8158-028722c045f5",
   "bId": "d64631c2-5086-4d28-b93e-26c8661af87b"
  },
  {
   "a": "Linda Seemann",
   "b": "Paula Cushing",
   "team": "PKLD",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -1,
   "avgActual": -1.2,
   "avgExpected": 0.6,
   "aId": "7ae5ec6e-df01-41bd-b4e7-85522efbbd2c",
   "bId": "f8a42c6f-43b2-4769-b0ed-a1d648353e04"
  },
  {
   "a": "Sara Hylan",
   "b": "Kathy Baker",
   "team": "Life Time Red Bank",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -1,
   "avgActual": 5,
   "avgExpected": 7.4,
   "aId": "153fa815-ce9c-4c36-8fce-c525887f05b1",
   "bId": "e84d93a0-c527-4a44-a896-ccc20d0ac474"
  },
  {
   "a": "Pam Mcdannell",
   "b": "Rachel Mcgowan",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -1,
   "avgActual": -3.6,
   "avgExpected": -1.8,
   "aId": "da7ce23d-f915-469e-9ec1-d820d55b3b22",
   "bId": "f1291bb6-abec-48c1-9730-68eaeead8426"
  },
  {
   "a": "Tanyalak Sawangpak",
   "b": "Sushma Rayapudi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.1,
   "avgActual": -0.2,
   "avgExpected": 1.9,
   "aId": "97f8761c-a825-4f89-9d92-0c8dea9d0065",
   "bId": "ea658d89-a540-405d-9819-9c98a0484f60"
  },
  {
   "a": "Maureen Murphy",
   "b": "Charlie Trapasso",
   "team": "Pickleball Lehigh Valley",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -1.1,
   "avgActual": -5.2,
   "avgExpected": -3.2,
   "aId": "294d9682-5231-4d0b-ab16-cf9f8bfb99bc",
   "bId": "2a233243-51cc-4a54-aaab-1297a41ce67a"
  },
  {
   "a": "Jacqueline Ho",
   "b": "Lori Wild",
   "team": "Picklr Newtown",
   "n": 7,
   "w": 0,
   "l": 7,
   "synergy": -1.1,
   "avgActual": -4.7,
   "avgExpected": -3,
   "aId": "7317ce16-29ce-4976-ae0f-e8af7440ec7b",
   "bId": "b1066a81-7537-4512-939d-5acbf11ef9aa"
  },
  {
   "a": "Karen Pisano",
   "b": "Sally Sitro",
   "team": "Premiere",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -1.1,
   "avgActual": -13,
   "avgExpected": -11.1,
   "aId": "3665068b-4c6d-49b2-9cd4-e3148c984ec7",
   "bId": "977d5afb-cd69-4327-9e27-4887259d384b"
  },
  {
   "a": "Monika Torbus",
   "b": "Jessica Wormeck",
   "team": "Flemington Blue",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": -1.1,
   "avgActual": 2.6,
   "avgExpected": 4.4,
   "aId": "8f56fb31-09f6-4c12-aa46-6b2f56433f3d",
   "bId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9"
  },
  {
   "a": "Paula De Nisc",
   "b": "Diana Macri",
   "team": "Premiere",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -1.1,
   "avgActual": -13.6,
   "avgExpected": -11.6,
   "aId": "069b6990-9fae-4294-bf0a-2e428a9f763e",
   "bId": "288693fd-92c5-429d-8f1f-96206a0eb640"
  },
  {
   "a": "Rachel Levkov",
   "b": "Kathleen Nitti",
   "team": "Life Time Red Bank",
   "n": 11,
   "w": 6,
   "l": 5,
   "synergy": -1.1,
   "avgActual": 0.5,
   "avgExpected": 2,
   "aId": "067afbd0-d803-4eb0-b467-3af2930f18af",
   "bId": "e6d3fe0a-88ab-4a56-8461-fc162ab5d308"
  },
  {
   "a": "Jasmine Ho",
   "b": "Kayla Gipson",
   "team": "PKLD",
   "n": 9,
   "w": 4,
   "l": 5,
   "synergy": -1.1,
   "avgActual": -0.3,
   "avgExpected": 1.3,
   "aId": "681fe702-3295-4dba-98a2-15e8aedc2873",
   "bId": "cac68244-9c27-49bf-9354-1e9282427426"
  },
  {
   "a": "Marian Kingston",
   "b": "Kathy Baker",
   "team": "Life Time Red Bank",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -1.1,
   "avgActual": -0.8,
   "avgExpected": 1.1,
   "aId": "0e5a80ef-a9db-4089-841d-f3083efff2a6",
   "bId": "e84d93a0-c527-4a44-a896-ccc20d0ac474"
  },
  {
   "a": "Suzanne Leon",
   "b": "Linda Iacono",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.1,
   "avgActual": -9.3,
   "avgExpected": -6.7,
   "aId": "d895a1b4-ebbc-4f93-bca7-4e8b01b40635",
   "bId": "de5f989a-61bd-45ff-8be9-1168a4ec65e7"
  },
  {
   "a": "Elizabeth Biehl",
   "b": "Jamie Levin",
   "team": "Flemington Green",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": -1.1,
   "avgActual": -2.5,
   "avgExpected": -0.7,
   "aId": "a10029d9-c75f-4a33-98cd-6173faa99ddc",
   "bId": "ff2e2bfb-12b9-4b51-abbd-8b868ce0f78e"
  },
  {
   "a": "Gina Faccone",
   "b": "Marie Walsh Mccarty",
   "team": "Life Time Red Bank",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -1.1,
   "avgActual": 3.7,
   "avgExpected": 6.3,
   "aId": "9278b092-c3e6-4c05-a09a-998cbde410be",
   "bId": "f7f80e1e-cebe-432b-9862-1120daaba26e"
  },
  {
   "a": "Darlene Fusco",
   "b": "Denise Stevens",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.2,
   "avgActual": -8.3,
   "avgExpected": -5.5,
   "aId": "0b40bb1c-5eb7-4684-a979-bb55ba7cf3e4",
   "bId": "fc2f208d-f6cc-4d5c-98d8-3f40e5856576"
  },
  {
   "a": "Chiti Joshi",
   "b": "Rachel Mcgowan",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.2,
   "avgActual": -2.3,
   "avgExpected": 0.4,
   "aId": "86d3ef72-f614-40a4-994d-836a87d21e9e",
   "bId": "f1291bb6-abec-48c1-9730-68eaeead8426"
  },
  {
   "a": "Holly Ferguson",
   "b": "Karen Waldon",
   "team": "Flemington Blue",
   "n": 11,
   "w": 7,
   "l": 4,
   "synergy": -1.2,
   "avgActual": 1.1,
   "avgExpected": 2.8,
   "aId": "a1b6d08e-816a-4e07-84f2-616a7050b00b",
   "bId": "c9f10502-3413-4189-87c9-d05ec7accae3"
  },
  {
   "a": "Esha Gajjar",
   "b": "Sulyn Kulick",
   "team": "Picklr Newtown",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": -1.2,
   "avgActual": 1,
   "avgExpected": 2.8,
   "aId": "947cf956-08c0-44d2-9bae-2458fd24c9d0",
   "bId": "d5bb6605-5ea8-42e6-8c85-03402664956d"
  },
  {
   "a": "Jackie Coneeny",
   "b": "Donna Facconerusin",
   "team": "Life Time Red Bank",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -1.2,
   "avgActual": -5.8,
   "avgExpected": -3.7,
   "aId": "cee0559f-0285-4e86-9254-128f836efee8",
   "bId": "e81f3561-3e91-48aa-8430-f177ad30248b"
  },
  {
   "a": "Dawn Dalessio",
   "b": "Stacey Cohen",
   "team": "Premiere",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -1.2,
   "avgActual": -7.2,
   "avgExpected": -5,
   "aId": "aecabaca-f05b-489f-87d6-afacfd32295c",
   "bId": "da4d615a-2d9f-4939-be52-1760fb37eb60"
  },
  {
   "a": "Ghada Abraham",
   "b": "Susan Hughes",
   "team": "Pickleball Lehigh Valley",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -1.2,
   "avgActual": -8.2,
   "avgExpected": -5.8,
   "aId": "2ff1b895-1513-4eba-bfb9-3fc61a2d106a",
   "bId": "e204f8ea-5c0b-4182-8af0-f372a67c2132"
  },
  {
   "a": "Suzi French",
   "b": "Sulyn Kulick",
   "team": "Picklr Newtown",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1.2,
   "avgActual": -5,
   "avgExpected": -2.7,
   "aId": "0f84aab6-2ae2-4a0b-ba2f-cd31c57fa7d7",
   "bId": "d5bb6605-5ea8-42e6-8c85-03402664956d"
  },
  {
   "a": "Annette Marsh",
   "b": "Lynda Levan",
   "team": "Flemington Green",
   "n": 7,
   "w": 3,
   "l": 4,
   "synergy": -1.2,
   "avgActual": -1.6,
   "avgExpected": 0.4,
   "aId": "5db7fb50-d1a1-4c3f-8d61-34ca1947300c",
   "bId": "ca92ce54-a58c-4bf2-a49b-125be4b376ba"
  },
  {
   "a": "Sally Sitro",
   "b": "Suzanne Leon",
   "team": "Premiere",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -1.2,
   "avgActual": -12.3,
   "avgExpected": -10.3,
   "aId": "977d5afb-cd69-4327-9e27-4887259d384b",
   "bId": "d895a1b4-ebbc-4f93-bca7-4e8b01b40635"
  },
  {
   "a": "Debi Mcdonald",
   "b": "San Yang",
   "team": "Montville",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.2,
   "avgActual": -0.7,
   "avgExpected": 2,
   "aId": "9d83f1a4-547c-43e9-85b3-cb5fa8391bff",
   "bId": "ea172a5a-d930-4f15-af1d-d792c4bd37a8"
  },
  {
   "a": "Kimberley Levins",
   "b": "Sara Mizrahi",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -1.2,
   "avgActual": 1.7,
   "avgExpected": 3.7,
   "aId": "c132bfd5-ae12-478d-86bc-e483f85cb26a",
   "bId": "c190d722-7f9c-49a7-88ae-cbba5f19e7d0"
  },
  {
   "a": "Kathleen Lynch",
   "b": "Toni Demaio",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.2,
   "avgActual": -5.3,
   "avgExpected": -2.5,
   "aId": "892b68ae-7d54-456c-82f6-f2514e107d16",
   "bId": "db4adc99-5a82-4911-90f5-3624fda60ee3"
  },
  {
   "a": "Karen Pisano",
   "b": "Lenore David",
   "team": "Premiere",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.3,
   "avgActual": -12,
   "avgExpected": -8.9,
   "aId": "3665068b-4c6d-49b2-9cd4-e3148c984ec7",
   "bId": "c5c674c6-e1c9-4f4b-96bf-873e84931042"
  },
  {
   "a": "Marianne Rosato",
   "b": "Diane Bracco",
   "team": "Flemington Green",
   "n": 7,
   "w": 2,
   "l": 5,
   "synergy": -1.3,
   "avgActual": -4.9,
   "avgExpected": -2.7,
   "aId": "c6fa0543-ddb2-46bf-83dc-f08f731c3eb3",
   "bId": "c7dd526f-b8fe-4172-977d-912044350954"
  },
  {
   "a": "Kayla Gipson",
   "b": "Paula Cushing",
   "team": "PKLD",
   "n": 11,
   "w": 5,
   "l": 6,
   "synergy": -1.3,
   "avgActual": -0.3,
   "avgExpected": 1.5,
   "aId": "cac68244-9c27-49bf-9354-1e9282427426",
   "bId": "f8a42c6f-43b2-4769-b0ed-a1d648353e04"
  },
  {
   "a": "Holli Lish",
   "b": "Suzi French",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -1.3,
   "avgActual": 0,
   "avgExpected": 2.3,
   "aId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "bId": "0f84aab6-2ae2-4a0b-ba2f-cd31c57fa7d7"
  },
  {
   "a": "Gina Faccone",
   "b": "Kathy Baker",
   "team": "Life Time Red Bank",
   "n": 18,
   "w": 11,
   "l": 7,
   "synergy": -1.3,
   "avgActual": 0.2,
   "avgExpected": 1.8,
   "aId": "9278b092-c3e6-4c05-a09a-998cbde410be",
   "bId": "e84d93a0-c527-4a44-a896-ccc20d0ac474"
  },
  {
   "a": "Kimberley Levins",
   "b": "Amy Wondrack",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": -1.3,
   "avgActual": 2.4,
   "avgExpected": 4.7,
   "aId": "c132bfd5-ae12-478d-86bc-e483f85cb26a",
   "bId": "fa858fcb-0eed-4ab9-94ea-efec4132e791"
  },
  {
   "a": "Roe Palermo",
   "b": "Sabrina Trunzo Dinkle",
   "team": "Premiere",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": -1.3,
   "avgActual": -6.2,
   "avgExpected": -4,
   "aId": "d86280ad-5733-417d-af40-42a66c14b874",
   "bId": "e61fbd7e-0b43-42a1-b2ae-03f4279ca2a1"
  },
  {
   "a": "Ghada Abraham",
   "b": "Denise Stevens",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.3,
   "avgActual": -6,
   "avgExpected": -2.9,
   "aId": "2ff1b895-1513-4eba-bfb9-3fc61a2d106a",
   "bId": "fc2f208d-f6cc-4d5c-98d8-3f40e5856576"
  },
  {
   "a": "Christine Ziegler",
   "b": "Nancy Cook",
   "team": "Flemington Blue",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -1.3,
   "avgActual": -4.6,
   "avgExpected": -2.2,
   "aId": "63946930-2dca-489e-8158-028722c045f5",
   "bId": "c3649296-108a-4a74-ad2a-e045d2fdee4c"
  },
  {
   "a": "Theresa Corderi",
   "b": "Marie Chen",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -1.3,
   "avgActual": 2.3,
   "avgExpected": 4.8,
   "aId": "5a35b4ac-7b94-48d4-bd8f-d9c327751821",
   "bId": "66df26d7-8f8c-44ee-8294-7501f7ce0760"
  },
  {
   "a": "Caroline Kinlin",
   "b": "Kathleen Nitti",
   "team": "Life Time Red Bank",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.3,
   "avgActual": 0,
   "avgExpected": 3,
   "aId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6",
   "bId": "e6d3fe0a-88ab-4a56-8461-fc162ab5d308"
  },
  {
   "a": "Meghan Klein",
   "b": "Nancy Cook",
   "team": "Flemington Blue",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -1.4,
   "avgActual": 0.7,
   "avgExpected": 3,
   "aId": "0b21bd3b-0ab8-4dc8-9b09-5c47b57d5909",
   "bId": "c3649296-108a-4a74-ad2a-e045d2fdee4c"
  },
  {
   "a": "Kelly Bowers",
   "b": "Maureen Dazzo",
   "team": "Flemington Blue",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -0.6,
   "avgExpected": 1.9,
   "aId": "25c2cf33-ede0-4610-85d6-e08cddc05484",
   "bId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0"
  },
  {
   "a": "Christine Pisapia",
   "b": "Denise Bonagura",
   "team": "Premiere",
   "n": 7,
   "w": 0,
   "l": 7,
   "synergy": -1.4,
   "avgActual": -10.7,
   "avgExpected": -8.4,
   "aId": "3f0fc558-80e9-4e47-8ba7-95968d3c336e",
   "bId": "a188ab11-2879-4292-95dd-6bdd7858b7b9"
  },
  {
   "a": "Olga Turova",
   "b": "Paula Cushing",
   "team": "PKLD",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.4,
   "avgActual": 1.8,
   "avgExpected": 4.5,
   "aId": "1aeb5726-1c67-4c13-8884-b35f0c5c854f",
   "bId": "f8a42c6f-43b2-4769-b0ed-a1d648353e04"
  },
  {
   "a": "Lori Wild",
   "b": "Jacqueline Hillgrube",
   "team": "Picklr Newtown",
   "n": 9,
   "w": 4,
   "l": 5,
   "synergy": -1.4,
   "avgActual": -1.6,
   "avgExpected": 0.5,
   "aId": "b1066a81-7537-4512-939d-5acbf11ef9aa",
   "bId": "d74868c1-242c-4230-8117-fbbd3c41e250"
  },
  {
   "a": "Marina Berger",
   "b": "Olga Kim",
   "team": "PKLD",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -6.7,
   "avgExpected": -3.5,
   "aId": "18052e12-bbc5-4535-b93b-0e11242c27d7",
   "bId": "4f6ef7ac-2fb1-4903-9ebe-29391c3bab81"
  },
  {
   "a": "Holli Lish",
   "b": "Sharon Fang",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -6.3,
   "avgExpected": -3.1,
   "aId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "bId": "b2e9ed41-91f2-4443-b7b9-d10e5716e63e"
  },
  {
   "a": "Annette Marsh",
   "b": "Jeannine Calhoun",
   "team": "Flemington Green",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -1.4,
   "avgActual": 0.7,
   "avgExpected": 3.1,
   "aId": "5db7fb50-d1a1-4c3f-8d61-34ca1947300c",
   "bId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc"
  },
  {
   "a": "Kumi Dalton",
   "b": "Ly Kim",
   "team": "Montville",
   "n": 8,
   "w": 3,
   "l": 5,
   "synergy": -1.5,
   "avgActual": -3,
   "avgExpected": -0.8,
   "aId": "0b60e384-c0c5-4859-883c-1183e79437e3",
   "bId": "749aa09d-25ff-4bd4-b7f1-e1253413a3e6"
  },
  {
   "a": "Marina Berger",
   "b": "Kayla Gipson",
   "team": "PKLD",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -1.5,
   "avgActual": -2,
   "avgExpected": 0.7,
   "aId": "18052e12-bbc5-4535-b93b-0e11242c27d7",
   "bId": "cac68244-9c27-49bf-9354-1e9282427426"
  },
  {
   "a": "Dawn Dalessio",
   "b": "Suzanne Leon",
   "team": "Premiere",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -1.5,
   "avgActual": -11.3,
   "avgExpected": -8.8,
   "aId": "aecabaca-f05b-489f-87d6-afacfd32295c",
   "bId": "d895a1b4-ebbc-4f93-bca7-4e8b01b40635"
  },
  {
   "a": "Maureen Dazzo",
   "b": "Holly Ferguson",
   "team": "Flemington Blue",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -1.5,
   "avgActual": -2,
   "avgExpected": 0.6,
   "aId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "bId": "a1b6d08e-816a-4e07-84f2-616a7050b00b"
  },
  {
   "a": "Kelly Lopinto",
   "b": "San Yang",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -1.5,
   "avgActual": 4.7,
   "avgExpected": 8.2,
   "aId": "8a1482a3-791c-4ec9-9fae-f9f4f9820296",
   "bId": "ea172a5a-d930-4f15-af1d-d792c4bd37a8"
  },
  {
   "a": "Nancy Luyando",
   "b": "Kayla Gipson",
   "team": "PKLD",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.5,
   "avgActual": -5.7,
   "avgExpected": -2.1,
   "aId": "9d3e1b63-681f-4bd7-a450-332b1f375a29",
   "bId": "cac68244-9c27-49bf-9354-1e9282427426"
  },
  {
   "a": "Julia Hollman",
   "b": "Tammy Dragon",
   "team": "Flemington Green",
   "n": 13,
   "w": 9,
   "l": 4,
   "synergy": -1.6,
   "avgActual": 1.9,
   "avgExpected": 4,
   "aId": "ab244dd7-ca2a-4e68-befd-b60c8fbad96f",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Kelly Bowers",
   "b": "Nancy Cook",
   "team": "Flemington Blue",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -1.6,
   "avgActual": -1.7,
   "avgExpected": 1,
   "aId": "25c2cf33-ede0-4610-85d6-e08cddc05484",
   "bId": "c3649296-108a-4a74-ad2a-e045d2fdee4c"
  },
  {
   "a": "Lynda Levan",
   "b": "Jamie Levin",
   "team": "Flemington Green",
   "n": 7,
   "w": 3,
   "l": 4,
   "synergy": -1.6,
   "avgActual": -2.9,
   "avgExpected": -0.3,
   "aId": "ca92ce54-a58c-4bf2-a49b-125be4b376ba",
   "bId": "ff2e2bfb-12b9-4b51-abbd-8b868ce0f78e"
  },
  {
   "a": "Suzi French",
   "b": "Pam Mcdannell",
   "team": "Picklr Newtown",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -1.6,
   "avgActual": -6.6,
   "avgExpected": -3.8,
   "aId": "0f84aab6-2ae2-4a0b-ba2f-cd31c57fa7d7",
   "bId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "a": "Kelly Bowers",
   "b": "Karen Waldon",
   "team": "Flemington Blue",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": -1.6,
   "avgActual": 1,
   "avgExpected": 3.4,
   "aId": "25c2cf33-ede0-4610-85d6-e08cddc05484",
   "bId": "c9f10502-3413-4189-87c9-d05ec7accae3"
  },
  {
   "a": "Theresa Corderi",
   "b": "Kelly Lopinto",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -1.6,
   "avgActual": 0.3,
   "avgExpected": 4.1,
   "aId": "5a35b4ac-7b94-48d4-bd8f-d9c327751821",
   "bId": "8a1482a3-791c-4ec9-9fae-f9f4f9820296"
  },
  {
   "a": "Grace Brennan",
   "b": "Elizabeth Biehl",
   "team": "Flemington Green",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -1.7,
   "avgActual": -5.2,
   "avgExpected": -2.1,
   "aId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "bId": "a10029d9-c75f-4a33-98cd-6173faa99ddc"
  },
  {
   "a": "Tanyalak Sawangpak",
   "b": "Sherry Sili",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.7,
   "avgActual": -9.7,
   "avgExpected": -5.8,
   "aId": "97f8761c-a825-4f89-9d92-0c8dea9d0065",
   "bId": "e3874889-50a3-472f-aada-20f41ce1bc3f"
  },
  {
   "a": "Caroline Kinlin",
   "b": "Donna Facconerusin",
   "team": "Life Time Red Bank",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -1.7,
   "avgActual": -3.2,
   "avgExpected": -0.4,
   "aId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6",
   "bId": "e81f3561-3e91-48aa-8430-f177ad30248b"
  },
  {
   "a": "Gina Faccone",
   "b": "Caroline Kinlin",
   "team": "Life Time Red Bank",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.7,
   "avgActual": -1.5,
   "avgExpected": 1.9,
   "aId": "9278b092-c3e6-4c05-a09a-998cbde410be",
   "bId": "d5933ee7-ffb8-4b4a-92cd-1a28579372d6"
  },
  {
   "a": "Jenna Haas",
   "b": "Denise Stevens",
   "team": "Pickleball Lehigh Valley",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.7,
   "avgActual": -6,
   "avgExpected": -2,
   "aId": "b5c2a59a-34f6-4b86-ac00-0a2d46082870",
   "bId": "fc2f208d-f6cc-4d5c-98d8-3f40e5856576"
  },
  {
   "a": "Linda Seemann",
   "b": "Marina Volpe",
   "team": "PKLD",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -1.8,
   "avgActual": -2.5,
   "avgExpected": 0.5,
   "aId": "7ae5ec6e-df01-41bd-b4e7-85522efbbd2c",
   "bId": "cb063892-906f-4769-8815-2a87da5bf426"
  },
  {
   "a": "Kumi Dalton",
   "b": "Hope Lo",
   "team": "Montville",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.8,
   "avgActual": -4.3,
   "avgExpected": 0,
   "aId": "0b60e384-c0c5-4859-883c-1183e79437e3",
   "bId": "5f062913-9951-481b-8e1d-fee0093e68f2"
  },
  {
   "a": "Jacqueline Hillgrube",
   "b": "Pam Mcdannell",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.8,
   "avgActual": -5.7,
   "avgExpected": -1.4,
   "aId": "d74868c1-242c-4230-8117-fbbd3c41e250",
   "bId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "a": "Eileen Clark",
   "b": "Lay Wassana",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -1.9,
   "avgActual": -4.8,
   "avgExpected": -1.4,
   "aId": "2abe95e2-0e73-49b6-aca8-689041f98b94",
   "bId": "875dfc40-0613-428f-8bb7-0e9f29e7ee78"
  },
  {
   "a": "Eileen Clark",
   "b": "Sultane Cosaj",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -1.9,
   "avgActual": -7.2,
   "avgExpected": -3.5,
   "aId": "2abe95e2-0e73-49b6-aca8-689041f98b94",
   "bId": "c80624a6-0c31-4792-bc8d-c9f1d2153dca"
  },
  {
   "a": "Tina Cros",
   "b": "Wendi Wolanske",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -2,
   "avgActual": -6,
   "avgExpected": -1.3,
   "aId": "56a497f1-828c-4bec-ad2f-1ed1add39788",
   "bId": "e4d09d13-0fd5-4686-ac53-f4eb160b2045"
  },
  {
   "a": "Jackie Coneeny",
   "b": "Marie Walsh Mccarty",
   "team": "Life Time Red Bank",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -2,
   "avgActual": -5.3,
   "avgExpected": -0.7,
   "aId": "cee0559f-0285-4e86-9254-128f836efee8",
   "bId": "f7f80e1e-cebe-432b-9862-1120daaba26e"
  },
  {
   "a": "Charlie Trapasso",
   "b": "Susan Hughes",
   "team": "Pickleball Lehigh Valley",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -2.1,
   "avgActual": -9.4,
   "avgExpected": -5.6,
   "aId": "2a233243-51cc-4a54-aaab-1297a41ce67a",
   "bId": "e204f8ea-5c0b-4182-8af0-f372a67c2132"
  },
  {
   "a": "Meghan Klein",
   "b": "Peggy Matzen",
   "team": "Flemington Blue",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -2.2,
   "avgActual": -1.2,
   "avgExpected": 2.7,
   "aId": "0b21bd3b-0ab8-4dc8-9b09-5c47b57d5909",
   "bId": "d64631c2-5086-4d28-b93e-26c8661af87b"
  },
  {
   "a": "Grace Brennan",
   "b": "Annette Marsh",
   "team": "Flemington Green",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -2.2,
   "avgActual": -7.7,
   "avgExpected": -3.4,
   "aId": "15778391-96b7-4888-9d08-d63b96e104ca",
   "bId": "5db7fb50-d1a1-4c3f-8d61-34ca1947300c"
  },
  {
   "a": "Sandy Hess",
   "b": "Kathleen Rex",
   "team": "Pickleball Lehigh Valley",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -2.4,
   "avgActual": -10.2,
   "avgExpected": -6,
   "aId": "bec84964-d6ad-4c96-8abb-2f204bd1e64b",
   "bId": "fce6db61-c25e-4d8c-a774-6d32b85c92d8"
  },
  {
   "a": "Nikki Nigro",
   "b": "Megan Curren",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -2.6,
   "avgActual": -9.3,
   "avgExpected": -4.9,
   "aId": "01c2e4d1-3738-4ee6-8878-4a2559ec006a",
   "bId": "6764cb03-b6a2-4b85-95c7-f6ab7d00f203"
  },
  {
   "a": "Olga Kim",
   "b": "Jasmine Ho",
   "team": "PKLD",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -2.7,
   "avgActual": -7.4,
   "avgExpected": -2.5,
   "aId": "4f6ef7ac-2fb1-4903-9ebe-29391c3bab81",
   "bId": "681fe702-3295-4dba-98a2-15e8aedc2873"
  }
 ],
 "matches": [
  {
   "result": "home",
   "week": 1,
   "home": "Montville",
   "away": "Flemington Blue",
   "time": "2026-08-27T10:30:00",
   "complete": true,
   "homePoints": 643,
   "awayPoints": 559,
   "homeGW": 23,
   "awayGW": 9,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Vera Wong",
      "Janine Thompson"
     ],
     "a": [
      "Kelly Bowers",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jess Cox",
      "Joanne Rim"
     ],
     "a": [
      "Jo Marie Holzhammer",
      "Karen Veninger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ani Stone",
      "Sonu Munshi"
     ],
     "a": [
      "Jessica Wormeck",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Vilayvanh Sysounthone",
      "Hope Lo"
     ],
     "a": [
      "Karen Waldon",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ani Stone",
      "Jess Cox"
     ],
     "a": [
      "Nancy Cook",
      "Jo Marie Holzhammer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ],
     "a": [
      "Jessica Wormeck",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "San Yang",
      "Sonu Munshi"
     ],
     "a": [
      "Karen Waldon",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ly Kim",
      "Angie Ratkowitz"
     ],
     "a": [
      "Meghan Klein",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jess Cox",
      "Sonu Munshi"
     ],
     "a": [
      "Maureen Dazzo",
      "Jo Marie Holzhammer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Vilayvanh Sysounthone",
      "Hope Lo"
     ],
     "a": [
      "Kelly Bowers",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Vera Wong",
      "Theresa Corderi"
     ],
     "a": [
      "Nancy Cook",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ly Kim",
      "Angie Ratkowitz"
     ],
     "a": [
      "Peggy Matzen",
      "Karen Veninger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Ani Stone",
      "San Yang"
     ],
     "a": [
      "Karen Waldon",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Hope Lo",
      "Sonu Munshi"
     ],
     "a": [
      "Karen Veninger",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jess Cox",
      "Janine Thompson"
     ],
     "a": [
      "Peggy Matzen",
      "Jo Marie Holzhammer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Theresa Corderi",
      "Ly Kim"
     ],
     "a": [
      "Jessica Wormeck",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Joanne Rim",
      "Sonu Munshi"
     ],
     "a": [
      "Nancy Cook",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Vera Wong",
      "San Yang"
     ],
     "a": [
      "Karen Veninger",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jess Cox",
      "Hope Lo"
     ],
     "a": [
      "Jessica Wormeck",
      "Jo Marie Holzhammer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Vilayvanh Sysounthone",
      "Angie Ratkowitz"
     ],
     "a": [
      "Peggy Matzen",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ly Kim",
      "Janine Thompson"
     ],
     "a": [
      "Jessica Wormeck",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jess Cox",
      "Ani Stone"
     ],
     "a": [
      "Maureen Dazzo",
      "Jo Marie Holzhammer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Hope Lo",
      "Vera Wong"
     ],
     "a": [
      "Peggy Matzen",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Theresa Corderi",
      "Joanne Rim"
     ],
     "a": [
      "Kelly Bowers",
      "Karen Veninger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Janine Thompson",
      "Vilayvanh Sysounthone"
     ],
     "a": [
      "Karen Waldon",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Theresa Corderi",
      "Ly Kim"
     ],
     "a": [
      "Peggy Matzen",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ani Stone",
      "San Yang"
     ],
     "a": [
      "Kelly Bowers",
      "Jo Marie Holzhammer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Joanne Rim",
      "Angie Ratkowitz"
     ],
     "a": [
      "Nancy Cook",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Hope Lo",
      "Ani Stone"
     ],
     "a": [
      "Kelly Bowers",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Janine Thompson",
      "San Yang"
     ],
     "a": [
      "Jo Marie Holzhammer",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Vera Wong",
      "Angie Ratkowitz"
     ],
     "a": [
      "Nancy Cook",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ],
     "a": [
      "Jessica Wormeck",
      "Karen Waldon"
     ]
    }
   ],
   "subs": [
    "Sonu Munshi"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Pickleball Lehigh Valley",
   "time": "2026-08-27T11:00:00",
   "complete": true,
   "homePoints": 573,
   "awayPoints": 560,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Rani Borusu",
      "Sushma Rayapudi"
     ],
     "a": [
      "Maureen Murphy",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Robin Aiello"
     ],
     "a": [
      "Christine Steigerwalt",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jenny Lin",
      "Lay Wassana"
     ],
     "a": [
      "Darlene Fusco",
      "Denise Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Nikki Nigro",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Jean Dalstad",
      "Mary Marger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Robin Aiello",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Jenna Haas",
      "Christine Steigerwalt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Rani Borusu",
      "Sushma Rayapudi"
     ],
     "a": [
      "Lynn Hauth",
      "Kathleen Rex"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Irene Guile",
      "Jenny Lin"
     ],
     "a": [
      "Trena Hahn",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Lay Wassana",
      "Nikki Nigro"
     ],
     "a": [
      "Darlene Fusco",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Nikki Nigro",
      "Sushma Rayapudi"
     ],
     "a": [
      "Denise Stevens",
      "Kathleen Rex"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Tanyalak Sawangpak",
      "Lay Wassana"
     ],
     "a": [
      "Charlie Trapasso",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Rani Borusu"
     ],
     "a": [
      "Mary Marger",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Irene Guile",
      "Robin Aiello"
     ],
     "a": [
      "Maureen Murphy",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Tanyalak Sawangpak",
      "Sushma Rayapudi"
     ],
     "a": [
      "Lynn Hauth",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jenny Lin",
      "Robin Aiello"
     ],
     "a": [
      "Darlene Fusco",
      "Christine Steigerwalt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Lay Wassana",
      "Rani Borusu"
     ],
     "a": [
      "Denise Stevens",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Irene Guile"
     ],
     "a": [
      "Mary Marger",
      "Kathleen Rex"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Robin Aiello",
      "Lay Wassana"
     ],
     "a": [
      "Jean Dalstad",
      "Mary Marger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Jenny Lin"
     ],
     "a": [
      "Trena Hahn",
      "Christine Steigerwalt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sushma Rayapudi",
      "Lynne Silber"
     ],
     "a": [
      "Maureen Murphy",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Irene Guile",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Charlie Trapasso",
      "Denise Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Lay Wassana",
      "Robin Aiello"
     ],
     "a": [
      "Maureen Murphy",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Nikki Nigro",
      "Rani Borusu"
     ],
     "a": [
      "Kathleen Rex",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Irene Guile"
     ],
     "a": [
      "Trena Hahn",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jenny Lin",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Jean Dalstad",
      "Denise Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Lynne Silber",
      "Sushma Rayapudi"
     ],
     "a": [
      "Mary Marger",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Lay Wassana",
      "Rani Borusu"
     ],
     "a": [
      "Jean Dalstad",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Nikki Nigro"
     ],
     "a": [
      "Christine Steigerwalt",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Jenny Lin",
      "Irene Guile"
     ],
     "a": [
      "Trena Hahn",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Nikki Nigro"
     ],
     "a": [
      "Maureen Murphy",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Rani Borusu",
      "Jenny Lin"
     ],
     "a": [
      "Denise Stevens",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Lay Wassana",
      "Sushma Rayapudi"
     ],
     "a": [
      "Christine Steigerwalt",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Irene Guile"
     ],
     "a": [
      "Kathleen Rex",
      "Jenna Haas"
     ]
    }
   ],
   "subs": [
    "Robin Aiello",
    "Jenny Lin",
    "Irene Guile"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Picklr Newtown",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2026-08-27T12:00:00",
   "complete": true,
   "homePoints": 608,
   "awayPoints": 641,
   "homeGW": 11,
   "awayGW": 21,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Esha Gajjar",
      "Rachel Mcgowan"
     ],
     "a": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Lori Wild",
      "Jacqueline Ho"
     ],
     "a": [
      "Corinne Palma",
      "Virginia Kenny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Pam Mcdannell",
      "Chiti Joshi"
     ],
     "a": [
      "Melissa Mcconnell",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Suzi French",
      "Heather Waters"
     ],
     "a": [
      "Susana Palumbo",
      "Debbie Pall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Esha Gajjar",
      "Rachel Mcgowan"
     ],
     "a": [
      "Corinne Palma",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lori Wild",
      "Jacqueline Ho"
     ],
     "a": [
      "Virginia Kenny",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Virginie Boutin",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Tina Cros",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Chiti Joshi",
      "Pam Mcdannell"
     ],
     "a": [
      "Deborah Muschio",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Virginie Boutin",
      "Sulyn Kulick"
     ],
     "a": [
      "Amy Wondrack",
      "Tina Cros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Jacqueline Ho",
      "Pam Mcdannell"
     ],
     "a": [
      "Wendi Wolanske",
      "Susana Palumbo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Debbie Pall",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Holli Lish",
      "Rachel Mcgowan"
     ],
     "a": [
      "Deborah Muschio",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Chiti Joshi",
      "Lori Wild"
     ],
     "a": [
      "Amy Wondrack",
      "Debbie Pall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Virginie Boutin",
      "Esha Gajjar"
     ],
     "a": [
      "Corinne Palma",
      "Deborah Muschio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sulyn Kulick",
      "Holli Lish"
     ],
     "a": [
      "Tina Cros",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Heather Waters"
     ],
     "a": [
      "Toni Demaio",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Virginie Boutin",
      "Sulyn Kulick"
     ],
     "a": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Jacqueline Ho"
     ],
     "a": [
      "Melissa Mcconnell",
      "Virginia Kenny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Lori Wild",
      "Chiti Joshi"
     ],
     "a": [
      "Wendi Wolanske",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Toni Demaio",
      "Susana Palumbo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Virginie Boutin"
     ],
     "a": [
      "Corinne Palma",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Rachel Mcgowan",
      "Chiti Joshi"
     ],
     "a": [
      "Wendi Wolanske",
      "Virginia Kenny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lori Wild",
      "Suzi French"
     ],
     "a": [
      "Toni Demaio",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Heather Waters",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Deborah Muschio",
      "Susana Palumbo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jacqueline Ho",
      "Pam Mcdannell"
     ],
     "a": [
      "Amy Wondrack",
      "Debbie Pall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Esha Gajjar",
      "Lori Wild"
     ],
     "a": [
      "Corinne Palma",
      "Virginia Kenny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Suzi French",
      "Heather Waters"
     ],
     "a": [
      "Wendi Wolanske",
      "Susana Palumbo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Virginie Boutin",
      "Rachel Mcgowan"
     ],
     "a": [
      "Tina Cros",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lori Wild",
      "Pam Mcdannell"
     ],
     "a": [
      "Amy Wondrack",
      "Corinne Palma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rachel Mcgowan",
      "Chiti Joshi"
     ],
     "a": [
      "Kathleen Lynch",
      "Virginia Kenny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jacqueline Ho",
      "Esha Gajjar"
     ],
     "a": [
      "Wendi Wolanske",
      "Tina Cros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Holli Lish",
      "Heather Waters"
     ],
     "a": [
      "Deborah Muschio",
      "Debbie Pall"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 1,
   "home": "Premiere",
   "away": "PKLD",
   "time": "2026-08-27T12:00:00",
   "complete": true,
   "homePoints": 421,
   "awayPoints": 682,
   "homeGW": 1,
   "awayGW": 31,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Linda Iacono",
      "Eileen Clark"
     ],
     "a": [
      "Paula Cushing",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sally Sitro",
      "Elizabeth Damico"
     ],
     "a": [
      "Kayla Gipson",
      "Filomena Rega"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Karen Pisano",
      "Lenore David"
     ],
     "a": [
      "Linda Seemann",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Christine Pisapia"
     ],
     "a": [
      "Olga Turova",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Karen Pisano",
      "Lenore David"
     ],
     "a": [
      "Linda Johns",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sally Sitro",
      "Christine Pisapia"
     ],
     "a": [
      "Paula Cushing",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Linda Iacono"
     ],
     "a": [
      "Linda Seemann",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Eileen Clark"
     ],
     "a": [
      "Filomena Rega",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sally Sitro",
      "Lenore David"
     ],
     "a": [
      "Linda Seemann",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Christine Pisapia"
     ],
     "a": [
      "Linda Johns",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Linda Iacono",
      "Eileen Clark"
     ],
     "a": [
      "Filomena Rega",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Elizabeth Damico"
     ],
     "a": [
      "Olga Turova",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Elizabeth Damico"
     ],
     "a": [
      "Kayla Gipson",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Sally Sitro",
      "Lenore David"
     ],
     "a": [
      "Marina Volpe",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Linda Iacono"
     ],
     "a": [
      "Paula Cushing",
      "Filomena Rega"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Karen Pisano",
      "Eileen Clark"
     ],
     "a": [
      "Linda Johns",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Karen Pisano"
     ],
     "a": [
      "Kayla Gipson",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sally Sitro",
      "Elizabeth Damico"
     ],
     "a": [
      "Marina Volpe",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Christine Pisapia",
      "Eileen Clark"
     ],
     "a": [
      "Paula Cushing",
      "Filomena Rega"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 29,
     "as": 27,
     "h": [
      "Linda Iacono",
      "Lenore David"
     ],
     "a": [
      "Olga Turova",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Elizabeth Damico",
      "Linda Iacono"
     ],
     "a": [
      "Kayla Gipson",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sally Sitro",
      "Christine Pisapia"
     ],
     "a": [
      "Paula Cushing",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Eileen Clark"
     ],
     "a": [
      "Marina Volpe",
      "Filomena Rega"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Karen Pisano",
      "Denise Bonagura"
     ],
     "a": [
      "Linda Johns",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Denise Bonagura",
      "Eileen Clark"
     ],
     "a": [
      "Maureen Bruno",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Linda Iacono",
      "Lenore David"
     ],
     "a": [
      "Linda Seemann",
      "Filomena Rega"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Karen Pisano",
      "Elizabeth Damico"
     ],
     "a": [
      "Linda Johns",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Christine Pisapia",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Paula Cushing",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Eileen Clark"
     ],
     "a": [
      "Paula Cushing",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Elizabeth Damico"
     ],
     "a": [
      "Olga Turova",
      "Filomena Rega"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Karen Pisano",
      "Sally Sitro"
     ],
     "a": [
      "Maureen Bruno",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Lenore David",
      "Christine Pisapia"
     ],
     "a": [
      "Linda Seemann",
      "Kayla Gipson"
     ]
    }
   ],
   "subs": [
    "Eileen Clark"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Pickleball Lehigh Valley",
   "away": "Montville",
   "time": "2026-09-03T11:00:00",
   "complete": true,
   "homePoints": 436,
   "awayPoints": 669,
   "homeGW": 2,
   "awayGW": 30,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Christine Steigerwalt",
      "Charlie Trapasso"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Maureen Murphy",
      "Denise Stevens"
     ],
     "a": [
      "Jess Cox",
      "Hope Lo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jean Dalstad",
      "Mary Marger"
     ],
     "a": [
      "Theresa Corderi",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Lynn Hauth"
     ],
     "a": [
      "Janine Thompson",
      "Angie Ratkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Maureen Murphy",
      "Christine Steigerwalt"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Rachel Baluyot"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Denise Stevens",
      "Sandy Hess"
     ],
     "a": [
      "Jess Cox",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jenna Haas",
      "Trena Hahn"
     ],
     "a": [
      "Theresa Corderi",
      "Angie Ratkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Nami Huang",
      "Ghada Abraham"
     ],
     "a": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Maureen Murphy",
      "Jenna Haas"
     ],
     "a": [
      "Joanne Rim",
      "Hope Lo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Charlie Trapasso",
      "Sandy Hess"
     ],
     "a": [
      "Jess Cox",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Trena Hahn",
      "Mary Marger"
     ],
     "a": [
      "Kumi Dalton",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Lynn Hauth",
      "Nami Huang"
     ],
     "a": [
      "Angie Ratkowitz",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Jenna Haas",
      "Jean Dalstad"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Hope Lo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Mary Marger",
      "Denise Stevens"
     ],
     "a": [
      "Jess Cox",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Sandy Hess",
      "Christine Steigerwalt"
     ],
     "a": [
      "Rachel Baluyot",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Lynn Hauth"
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
      "Denise Stevens",
      "Charlie Trapasso"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Angie Ratkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Maureen Murphy",
      "Trena Hahn"
     ],
     "a": [
      "Joanne Rim",
      "Hope Lo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Nami Huang",
      "Ghada Abraham"
     ],
     "a": [
      "Theresa Corderi",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Lynn Hauth",
      "Christine Steigerwalt"
     ],
     "a": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Maureen Murphy",
      "Jean Dalstad"
     ],
     "a": [
      "Joanne Rim",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Mary Marger",
      "Jenna Haas"
     ],
     "a": [
      "Jess Cox",
      "Rachel Baluyot"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Lynn Hauth",
      "Sandy Hess"
     ],
     "a": [
      "Cheryl Brodsky",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Nami Huang",
      "Trena Hahn"
     ],
     "a": [
      "Angie Ratkowitz",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jenna Haas",
      "Jean Dalstad"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Charlie Trapasso",
      "Sandy Hess"
     ],
     "a": [
      "Jess Cox",
      "Theresa Corderi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Trena Hahn",
      "Ghada Abraham"
     ],
     "a": [
      "Hope Lo",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Mary Marger",
      "Nami Huang"
     ],
     "a": [
      "Rachel Baluyot",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Maureen Murphy",
      "Denise Stevens"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Mary Marger",
      "Jean Dalstad"
     ],
     "a": [
      "Hope Lo",
      "Rachel Baluyot"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Christine Steigerwalt",
      "Charlie Trapasso"
     ],
     "a": [
      "Joanne Rim",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Trena Hahn",
      "Jenna Haas"
     ],
     "a": [
      "Theresa Corderi",
      "Cheryl Brodsky"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 2,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Flemington Green",
   "time": "2026-09-03T11:00:00",
   "complete": true,
   "homePoints": 509,
   "awayPoints": 630,
   "homeGW": 9,
   "awayGW": 23,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Rani Borusu",
      "Sushma Rayapudi"
     ],
     "a": [
      "Tammy Dragon",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Kara Chubrik"
     ],
     "a": [
      "Elizabeth Biehl",
      "Susan Goeckeler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Kim Allaga"
     ],
     "a": [
      "Janice Aliberti",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Lay Wassana"
     ],
     "a": [
      "Diane Bracco",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Lynne Silber"
     ],
     "a": [
      "Jeannine Calhoun",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Lay Wassana",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Tammy Dragon",
      "Susan Goeckeler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Beth Pardilla",
      "Kim Allaga"
     ],
     "a": [
      "Elizabeth Biehl",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sherry Sili",
      "Eileen Clark"
     ],
     "a": [
      "Lynda Levan",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sushma Rayapudi",
      "Lay Wassana"
     ],
     "a": [
      "Elizabeth Biehl",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Nikki Nigro",
      "Eileen Clark"
     ],
     "a": [
      "Janice Aliberti",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Rani Borusu",
      "Beth Pardilla"
     ],
     "a": [
      "Susan Goeckeler",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Kim Allaga",
      "Sherry Sili"
     ],
     "a": [
      "Diane Bracco",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sherry Sili",
      "Lynne Silber"
     ],
     "a": [
      "Janice Aliberti",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sushma Rayapudi",
      "Lay Wassana"
     ],
     "a": [
      "Elizabeth Biehl",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Rani Borusu",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Jeannine Calhoun",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Nikki Nigro"
     ],
     "a": [
      "Grace Brennan",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Beth Pardilla",
      "Kim Allaga"
     ],
     "a": [
      "Tammy Dragon",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Lynne Silber",
      "Nikki Nigro"
     ],
     "a": [
      "Janice Aliberti",
      "Susan Goeckeler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Sherry Sili",
      "Eileen Clark"
     ],
     "a": [
      "Julia Hollman",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Tanyalak Sawangpak",
      "Sushma Rayapudi"
     ],
     "a": [
      "Diane Bracco",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sushma Rayapudi",
      "Beth Pardilla"
     ],
     "a": [
      "Janice Aliberti",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Rani Borusu",
      "Kim Allaga"
     ],
     "a": [
      "Diane Bracco",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lay Wassana",
      "Kara Chubrik"
     ],
     "a": [
      "Jeannine Calhoun",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Lynne Silber"
     ],
     "a": [
      "Susan Goeckeler",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Rani Borusu",
      "Sushma Rayapudi"
     ],
     "a": [
      "Grace Brennan",
      "Susan Goeckeler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Beth Pardilla",
      "Nikki Nigro"
     ],
     "a": [
      "Elizabeth Biehl",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Sherry Sili",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Tammy Dragon",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Lynne Silber"
     ],
     "a": [
      "Janice Aliberti",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sherry Sili",
      "Sushma Rayapudi"
     ],
     "a": [
      "Janice Aliberti",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Rani Borusu"
     ],
     "a": [
      "Julia Hollman",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Lay Wassana",
      "Kim Allaga"
     ],
     "a": [
      "Elizabeth Biehl",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Eileen Clark",
      "Beth Pardilla"
     ],
     "a": [
      "Grace Brennan",
      "Marianne Rosato"
     ]
    }
   ],
   "subs": [
    "Susan Goeckeler",
    "Beth Pardilla"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Flemington Blue",
   "away": "PKLD",
   "time": "2026-09-03T11:00:00",
   "complete": true,
   "homePoints": 646,
   "awayPoints": 527,
   "homeGW": 24,
   "awayGW": 8,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Johanna Kreilick",
      "Peggy Matzen"
     ],
     "a": [
      "Kayla Gipson",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jessica Wormeck",
      "Jo Marie Holzhammer"
     ],
     "a": [
      "Marina Volpe",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Meghan Klein",
      "Monika Torbus"
     ],
     "a": [
      "Paula Cushing",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kelly Bowers",
      "Holly Ferguson"
     ],
     "a": [
      "Linda Johns",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Johanna Kreilick",
      "Jessica Wormeck"
     ],
     "a": [
      "Paula Cushing",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Monika Torbus",
      "Kelly Bowers"
     ],
     "a": [
      "Kayla Gipson",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Meghan Klein",
      "Peggy Matzen"
     ],
     "a": [
      "Linda Seemann",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Jo Marie Holzhammer",
      "Karen Waldon"
     ],
     "a": [
      "Olga Turova",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Johanna Kreilick",
      "Holly Ferguson"
     ],
     "a": [
      "Linda Johns",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jo Marie Holzhammer",
      "Kelly Bowers"
     ],
     "a": [
      "Paula Cushing",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Karen Waldon",
      "Peggy Matzen"
     ],
     "a": [
      "Linda Seemann",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Monika Torbus",
      "Jessica Wormeck"
     ],
     "a": [
      "Marina Berger",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Johanna Kreilick",
      "Kelly Bowers"
     ],
     "a": [
      "Linda Johns",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Holly Ferguson",
      "Karen Waldon"
     ],
     "a": [
      "Olga Turova",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Meghan Klein",
      "Jessica Wormeck"
     ],
     "a": [
      "Marina Berger",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Monika Torbus",
      "Jo Marie Holzhammer"
     ],
     "a": [
      "Kayla Gipson",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Monika Torbus",
      "Peggy Matzen"
     ],
     "a": [
      "Kayla Gipson",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jo Marie Holzhammer",
      "Holly Ferguson"
     ],
     "a": [
      "Paula Cushing",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kelly Bowers",
      "Jessica Wormeck"
     ],
     "a": [
      "Marina Volpe",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Meghan Klein",
      "Karen Waldon"
     ],
     "a": [
      "Linda Johns",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Jo Marie Holzhammer",
      "Jessica Wormeck"
     ],
     "a": [
      "Maureen Bruno",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Monika Torbus",
      "Holly Ferguson"
     ],
     "a": [
      "Linda Seemann",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Meghan Klein",
      "Kelly Bowers"
     ],
     "a": [
      "Linda Johns",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Peggy Matzen",
      "Karen Waldon"
     ],
     "a": [
      "Paula Cushing",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Jo Marie Holzhammer",
      "Peggy Matzen"
     ],
     "a": [
      "Paula Cushing",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Jessica Wormeck",
      "Karen Waldon"
     ],
     "a": [
      "Olga Turova",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Monika Torbus",
      "Kelly Bowers"
     ],
     "a": [
      "Maureen Bruno",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Meghan Klein",
      "Holly Ferguson"
     ],
     "a": [
      "Linda Seemann",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kelly Bowers",
      "Jo Marie Holzhammer"
     ],
     "a": [
      "Kayla Gipson",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Holly Ferguson",
      "Karen Waldon"
     ],
     "a": [
      "Marina Volpe",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Meghan Klein",
      "Monika Torbus"
     ],
     "a": [
      "Paula Cushing",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Peggy Matzen",
      "Jessica Wormeck"
     ],
     "a": [
      "Olga Turova",
      "Linda Seemann"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 2,
   "home": "Picklr Newtown",
   "away": "Premiere",
   "time": "2026-09-03T12:00:00",
   "complete": true,
   "homePoints": 666,
   "awayPoints": 375,
   "homeGW": 30,
   "awayGW": 2,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 3,
     "h": [
      "Virginie Boutin",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Holli Lish",
      "Suzi French"
     ],
     "a": [
      "Nancy Ciappina",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Esha Gajjar",
      "Sulyn Kulick"
     ],
     "a": [
      "Denise Bonagura",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Pam Mcdannell",
      "Heather Waters"
     ],
     "a": [
      "Stacey Nusser",
      "Christine Pisapia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Esha Gajjar",
      "Sulyn Kulick"
     ],
     "a": [
      "Diana Macri",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lori Wild",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Nancy Ciappina",
      "Christine Pisapia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Pam Mcdannell",
      "Chiti Joshi"
     ],
     "a": [
      "Karen Pisano",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Virginie Boutin",
      "Holli Lish"
     ],
     "a": [
      "Stacey Nusser",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Pam Mcdannell",
      "Jacqueline Ho"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Stacey Nusser"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Virginie Boutin",
      "Lori Wild"
     ],
     "a": [
      "Karen Pisano",
      "Nancy Ciappina"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Suzi French",
      "Heather Waters"
     ],
     "a": [
      "Paula De Nisc",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Holli Lish",
      "Sulyn Kulick"
     ],
     "a": [
      "Sally Sitro",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Esha Gajjar",
      "Jacqueline Ho"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Virginie Boutin",
      "Sulyn Kulick"
     ],
     "a": [
      "Diana Macri",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Pam Mcdannell",
      "Lori Wild"
     ],
     "a": [
      "Karen Pisano",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Holli Lish",
      "Chiti Joshi"
     ],
     "a": [
      "Nancy Ciappina",
      "Christine Pisapia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Esha Gajjar",
      "Lori Wild"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Stacey Nusser"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Sulyn Kulick",
      "Heather Waters"
     ],
     "a": [
      "Christine Pisapia",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Suzi French",
      "Jacqueline Ho"
     ],
     "a": [
      "Stacey Cohen",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Virginie Boutin",
      "Chiti Joshi"
     ],
     "a": [
      "Karen Pisano",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Esha Gajjar",
      "Jacqueline Ho"
     ],
     "a": [
      "Stacey Cohen",
      "Stacey Nusser"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Holli Lish",
      "Heather Waters"
     ],
     "a": [
      "Diana Macri",
      "Nancy Ciappina"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Paula De Nisc",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Sulyn Kulick",
      "Chiti Joshi"
     ],
     "a": [
      "Dawn Dalessio",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Virginie Boutin",
      "Chiti Joshi"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Nancy Ciappina"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Christine Pisapia",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Pam Mcdannell",
      "Lori Wild"
     ],
     "a": [
      "Stacey Nusser",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Holli Lish",
      "Heather Waters"
     ],
     "a": [
      "Paula De Nisc",
      "Diana Macri"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jacqueline Hillgrube",
      "Jacqueline Ho"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Pam Mcdannell",
      "Chiti Joshi"
     ],
     "a": [
      "Diana Macri",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Esha Gajjar",
      "Lori Wild"
     ],
     "a": [
      "Stacey Nusser",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Suzi French",
      "Heather Waters"
     ],
     "a": [
      "Denise Bonagura",
      "Christine Pisapia"
     ]
    }
   ],
   "subs": [
    "Stacey Nusser"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Life Time Red Bank",
   "time": "2026-09-03T12:00:00",
   "complete": true,
   "homePoints": 614,
   "awayPoints": 577,
   "homeGW": 18,
   "awayGW": 14,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Amy Wondrack",
      "Jill Collins"
     ],
     "a": [
      "Gina Faccone",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Wendi Wolanske",
      "Julie Biondi"
     ],
     "a": [
      "Sara Hylan",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ],
     "a": [
      "Donna Facconerusin",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kathleen Lynch",
      "Corinne Palma"
     ],
     "a": [
      "Marian Kingston",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Virginia Kenny",
      "Corinne Palma"
     ],
     "a": [
      "Sara Hylan",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Shanasia Bagnol",
      "Karyn Jarmer"
     ],
     "a": [
      "Rachel Levkov",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Julie Biondi",
      "Donna Finn"
     ],
     "a": [
      "Jackie Coneeny",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Wendi Wolanske",
      "Toni Demaio"
     ],
     "a": [
      "Donna Facconerusin",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Melissa Mcconnell",
      "Karyn Jarmer"
     ],
     "a": [
      "Donna Facconerusin",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Corinne Palma",
      "Julie Biondi"
     ],
     "a": [
      "Jackie Coneeny",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Amy Wondrack",
      "Shanasia Bagnol"
     ],
     "a": [
      "Kathy Baker",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Virginia Kenny",
      "Jill Collins"
     ],
     "a": [
      "Marian Kingston",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ],
     "a": [
      "Kathleen Nitti",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Shanasia Bagnol",
      "Melissa Mcconnell"
     ],
     "a": [
      "Rachel Levkov",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Wendi Wolanske",
      "Jill Collins"
     ],
     "a": [
      "Marian Kingston",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Toni Demaio",
      "Karyn Jarmer"
     ],
     "a": [
      "Jackie Coneeny",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Wendi Wolanske",
      "Toni Demaio"
     ],
     "a": [
      "Gina Faccone",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jill Collins",
      "Shanasia Bagnol"
     ],
     "a": [
      "Kathleen Nitti",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Corinne Palma",
      "Virginia Kenny"
     ],
     "a": [
      "Kathy Baker",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kathleen Lynch",
      "Donna Finn"
     ],
     "a": [
      "Jackie Coneeny",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Karyn Jarmer",
      "Julie Biondi"
     ],
     "a": [
      "Caroline Kinlin",
      "Sara Hylan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Wendi Wolanske",
      "Melissa Mcconnell"
     ],
     "a": [
      "Gina Faccone",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Shanasia Bagnol",
      "Jill Collins"
     ],
     "a": [
      "Kathleen Nitti",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Donna Finn",
      "Amy Wondrack"
     ],
     "a": [
      "Jackie Coneeny",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ],
     "a": [
      "Kathleen Nitti",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Shanasia Bagnol",
      "Corinne Palma"
     ],
     "a": [
      "Rachel Levkov",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Toni Demaio",
      "Donna Finn"
     ],
     "a": [
      "Sara Hylan",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Virginia Kenny",
      "Melissa Mcconnell"
     ],
     "a": [
      "Kathy Baker",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Amy Wondrack",
      "Shanasia Bagnol"
     ],
     "a": [
      "Kathy Baker",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Virginia Kenny",
      "Jill Collins"
     ],
     "a": [
      "Marian Kingston",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Donna Finn",
      "Kathleen Lynch"
     ],
     "a": [
      "Gina Faccone",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Toni Demaio",
      "Julie Biondi"
     ],
     "a": [
      "Sara Hylan",
      "Marie Walsh Mccarty"
     ]
    }
   ],
   "subs": [
    "Jill Collins"
   ]
  },
  {
   "result": "home",
   "week": 3,
   "home": "Flemington Green",
   "away": "Montville",
   "time": "2026-09-10T11:00:00",
   "complete": true,
   "homePoints": 641,
   "awayPoints": 602,
   "homeGW": 21,
   "awayGW": 11,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Julia Hollman",
      "Jeannine Calhoun"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Susan Goeckeler",
      "Tammy Dragon"
     ],
     "a": [
      "Jess Cox",
      "Hope Lo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Janice Aliberti",
      "Diane Bracco"
     ],
     "a": [
      "Theresa Corderi",
      "Amanda Gardiner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Marianne Rosato",
      "Lynda Levan"
     ],
     "a": [
      "Debi Mcdonald",
      "Angie Ratkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Julia Hollman",
      "Susan Goeckeler"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Hope Lo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Janice Aliberti",
      "Lynda Levan"
     ],
     "a": [
      "Jess Cox",
      "Amanda Gardiner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Annette Marsh",
      "Elizabeth Biehl"
     ],
     "a": [
      "Theresa Corderi",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Marianne Rosato",
      "Grace Brennan"
     ],
     "a": [
      "Janine Thompson",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jeannine Calhoun",
      "Elizabeth Biehl"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Angie Ratkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Susan Goeckeler",
      "Julia Hollman"
     ],
     "a": [
      "Hope Lo",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Annette Marsh",
      "Tammy Dragon"
     ],
     "a": [
      "Kumi Dalton",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Grace Brennan",
      "Diane Bracco"
     ],
     "a": [
      "Debi Mcdonald",
      "Cheryl Brodsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Tammy Dragon",
      "Jeannine Calhoun"
     ],
     "a": [
      "Kumi Dalton",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Janice Aliberti",
      "Julia Hollman"
     ],
     "a": [
      "Jess Cox",
      "Theresa Corderi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lynda Levan",
      "Elizabeth Biehl"
     ],
     "a": [
      "Hope Lo",
      "Amanda Gardiner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Marianne Rosato",
      "Diane Bracco"
     ],
     "a": [
      "Ly Kim",
      "Cheryl Brodsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lynda Levan",
      "Susan Goeckeler"
     ],
     "a": [
      "Kumi Dalton",
      "Vilayvanh Sysounthone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jeannine Calhoun",
      "Janice Aliberti"
     ],
     "a": [
      "Joanne Rim",
      "Hope Lo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marianne Rosato",
      "Tammy Dragon"
     ],
     "a": [
      "Angie Ratkowitz",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Grace Brennan",
      "Annette Marsh"
     ],
     "a": [
      "Debi Mcdonald",
      "Cheryl Brodsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jeannine Calhoun",
      "Julia Hollman"
     ],
     "a": [
      "Theresa Corderi",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Janice Aliberti",
      "Annette Marsh"
     ],
     "a": [
      "Jess Cox",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marianne Rosato",
      "Elizabeth Biehl"
     ],
     "a": [
      "Hope Lo",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Diane Bracco",
      "Grace Brennan"
     ],
     "a": [
      "Debi Mcdonald",
      "Angie Ratkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Tammy Dragon",
      "Julia Hollman"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Susan Goeckeler",
      "Annette Marsh"
     ],
     "a": [
      "Jess Cox",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lynda Levan",
      "Diane Bracco"
     ],
     "a": [
      "Amanda Gardiner",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Elizabeth Biehl",
      "Grace Brennan"
     ],
     "a": [
      "Ly Kim",
      "Cheryl Brodsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Annette Marsh",
      "Elizabeth Biehl"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lynda Levan",
      "Jeannine Calhoun"
     ],
     "a": [
      "Jess Cox",
      "Amanda Gardiner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Janice Aliberti",
      "Tammy Dragon"
     ],
     "a": [
      "Theresa Corderi",
      "Angie Ratkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Susan Goeckeler",
      "Marianne Rosato"
     ],
     "a": [
      "Debi Mcdonald",
      "Kumi Dalton"
     ]
    }
   ],
   "subs": [
    "Susan Goeckeler",
    "Amanda Gardiner"
   ]
  },
  {
   "result": "away",
   "week": 3,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2026-09-10T11:00:00",
   "complete": true,
   "homePoints": 728,
   "awayPoints": 604,
   "homeGW": 10,
   "awayGW": 22,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Eileen Clark",
      "Sherry Sili"
     ],
     "a": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Nikki Nigro"
     ],
     "a": [
      "Kimberley Levins",
      "Tina Cros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Rani Borusu",
      "Sushma Rayapudi"
     ],
     "a": [
      "Deborah Muschio",
      "Randee Schneeberg-Pomerantz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Lay Wassana"
     ],
     "a": [
      "Karyn Jarmer",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Sushma Rayapudi",
      "Rani Borusu"
     ],
     "a": [
      "Tina Cros",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Nikki Nigro"
     ],
     "a": [
      "Corinne Palma",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Lay Wassana"
     ],
     "a": [
      "Amy Wondrack",
      "Julie Biondi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Sherry Sili"
     ],
     "a": [
      "Virginia Kenny",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Rani Borusu",
      "Lay Wassana"
     ],
     "a": [
      "Julie Biondi",
      "Randee Schneeberg-Pomerantz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Nikki Nigro"
     ],
     "a": [
      "Toni Demaio",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sushma Rayapudi",
      "Eileen Clark"
     ],
     "a": [
      "Virginia Kenny",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sherry Sili",
      "Kara Chubrik"
     ],
     "a": [
      "Corinne Palma",
      "Deborah Muschio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Sherry Sili",
      "Kara Chubrik"
     ],
     "a": [
      "Kimberley Levins",
      "Tina Cros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Sushma Rayapudi"
     ],
     "a": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Tanyalak Sawangpak",
      "Nikki Nigro"
     ],
     "a": [
      "Randee Schneeberg-Pomerantz",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Rani Borusu",
      "Lay Wassana"
     ],
     "a": [
      "Corinne Palma",
      "Deborah Muschio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Rani Borusu",
      "Kara Chubrik"
     ],
     "a": [
      "Kimberley Levins",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Tanyalak Sawangpak",
      "Sushma Rayapudi"
     ],
     "a": [
      "Amy Wondrack",
      "Corinne Palma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lay Wassana",
      "Eileen Clark"
     ],
     "a": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Sherry Sili"
     ],
     "a": [
      "Virginia Kenny",
      "Julie Biondi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Kara Chubrik"
     ],
     "a": [
      "Amy Wondrack",
      "Tina Cros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rani Borusu",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Kimberley Levins",
      "Randee Schneeberg-Pomerantz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Sushma Rayapudi",
      "Lay Wassana"
     ],
     "a": [
      "Julie Biondi",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Sherry Sili"
     ],
     "a": [
      "Deborah Muschio",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Sushma Rayapudi",
      "Sherry Sili"
     ],
     "a": [
      "Randee Schneeberg-Pomerantz",
      "Tina Cros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Lay Wassana"
     ],
     "a": [
      "Kimberley Levins",
      "Amy Wondrack"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Rani Borusu",
      "Eileen Clark"
     ],
     "a": [
      "Corinne Palma",
      "Virginia Kenny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Sushma Rayapudi",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Deborah Muschio",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sherry Sili",
      "Rani Borusu"
     ],
     "a": [
      "Karyn Jarmer",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Nikki Nigro",
      "Lay Wassana"
     ],
     "a": [
      "Virginia Kenny",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Eileen Clark"
     ],
     "a": [
      "Corinne Palma",
      "Julie Biondi"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 3,
   "home": "Premiere",
   "away": "Life Time Red Bank",
   "time": "2026-09-10T12:00:00",
   "complete": true,
   "homePoints": 376,
   "awayPoints": 670,
   "homeGW": 4,
   "awayGW": 28,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Karen Pisano"
     ],
     "a": [
      "Rachel Levkov",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Nancy Ciappina"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Suzanne Leon",
      "Roe Palermo"
     ],
     "a": [
      "Gina Faccone",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Stacey Cohen",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Sara Hylan",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Roe Palermo"
     ],
     "a": [
      "Kathy Baker",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Denise Bonagura"
     ],
     "a": [
      "Kathleen Nitti",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Karen Pisano",
      "Nancy Ciappina"
     ],
     "a": [
      "Brittany Messing",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Stacey Cohen",
      "Suzanne Leon"
     ],
     "a": [
      "Jackie Coneeny",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Nancy Ciappina",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Kathy Baker",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Karen Pisano",
      "Suzanne Leon"
     ],
     "a": [
      "Sara Hylan",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Dawn Dalessio"
     ],
     "a": [
      "Brittany Messing",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Roe Palermo",
      "Stacey Cohen"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Suzanne Leon",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Kathleen Nitti",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Karen Pisano"
     ],
     "a": [
      "Kathy Baker",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Nancy Ciappina"
     ],
     "a": [
      "Sara Hylan",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Stacey Cohen",
      "Roe Palermo"
     ],
     "a": [
      "Donna Facconerusin",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Suzanne Leon",
      "Stacey Cohen"
     ],
     "a": [
      "Rachel Levkov",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Karen Pisano"
     ],
     "a": [
      "Donna Facconerusin",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Roe Palermo"
     ],
     "a": [
      "Brittany Messing",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Nancy Ciappina"
     ],
     "a": [
      "Kathy Baker",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Stacey Cohen"
     ],
     "a": [
      "Brittany Messing",
      "Sara Hylan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Roe Palermo",
      "Suzanne Leon"
     ],
     "a": [
      "Gina Faccone",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Karen Pisano",
      "Nancy Ciappina"
     ],
     "a": [
      "Rachel Levkov",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Denise Bonagura"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Suzanne Leon"
     ],
     "a": [
      "Brittany Messing",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Nancy Ciappina",
      "Stacey Cohen"
     ],
     "a": [
      "Sara Hylan",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Karen Pisano",
      "Roe Palermo"
     ],
     "a": [
      "Gina Faccone",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Dawn Dalessio"
     ],
     "a": [
      "Rachel Levkov",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Karen Pisano",
      "Suzanne Leon"
     ],
     "a": [
      "Gina Faccone",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Stacey Cohen",
      "Dawn Dalessio"
     ],
     "a": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Nancy Ciappina",
      "Denise Bonagura"
     ],
     "a": [
      "Sara Hylan",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Roe Palermo",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Donna Facconerusin",
      "Jerzie-Ann Coppola"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 3,
   "home": "Pickleball Lehigh Valley",
   "away": "Flemington Blue",
   "time": "2026-09-10T12:00:00",
   "complete": true,
   "homePoints": 546,
   "awayPoints": 661,
   "homeGW": 6,
   "awayGW": 26,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Darlene Fusco",
      "Christine Steigerwalt"
     ],
     "a": [
      "Christine Ziegler",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jean Dalstad",
      "Denise Stevens"
     ],
     "a": [
      "Jessica Wormeck",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Charlie Trapasso",
      "Trena Hahn"
     ],
     "a": [
      "Peggy Matzen",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Maureen Murphy",
      "Susan Hughes"
     ],
     "a": [
      "Meghan Klein",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Nami Huang",
      "Ghada Abraham"
     ],
     "a": [
      "Nancy Cook",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Susan Hughes",
      "Trena Hahn"
     ],
     "a": [
      "Suzanne Bauer",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Christine Steigerwalt",
      "Jenna Haas"
     ],
     "a": [
      "Meghan Klein",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Darlene Fusco",
      "Sandy Hess"
     ],
     "a": [
      "Maureen Dazzo",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Denise Stevens",
      "Jean Dalstad"
     ],
     "a": [
      "Meghan Klein",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sandy Hess",
      "Nami Huang"
     ],
     "a": [
      "Peggy Matzen",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Ghada Abraham",
      "Jenna Haas"
     ],
     "a": [
      "Kelly Bowers",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Maureen Murphy",
      "Charlie Trapasso"
     ],
     "a": [
      "Christine Ziegler",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jenna Haas",
      "Trena Hahn"
     ],
     "a": [
      "Kelly Bowers",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Susan Hughes",
      "Ghada Abraham"
     ],
     "a": [
      "Christine Ziegler",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Christine Steigerwalt",
      "Jean Dalstad"
     ],
     "a": [
      "Nancy Cook",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Nami Huang",
      "Darlene Fusco"
     ],
     "a": [
      "Meghan Klein",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Christine Steigerwalt",
      "Charlie Trapasso"
     ],
     "a": [
      "Christine Ziegler",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Darlene Fusco",
      "Trena Hahn"
     ],
     "a": [
      "Maureen Dazzo",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sandy Hess",
      "Jean Dalstad"
     ],
     "a": [
      "Peggy Matzen",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Denise Stevens",
      "Maureen Murphy"
     ],
     "a": [
      "Nancy Cook",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Susan Hughes",
      "Nami Huang"
     ],
     "a": [
      "Jessica Wormeck",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ghada Abraham",
      "Sandy Hess"
     ],
     "a": [
      "Peggy Matzen",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jean Dalstad",
      "Jenna Haas"
     ],
     "a": [
      "Suzanne Bauer",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Charlie Trapasso",
      "Denise Stevens"
     ],
     "a": [
      "Meghan Klein",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jean Dalstad",
      "Nami Huang"
     ],
     "a": [
      "Kelly Bowers",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Denise Stevens",
      "Maureen Murphy"
     ],
     "a": [
      "Jessica Wormeck",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Susan Hughes"
     ],
     "a": [
      "Christine Ziegler",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Charlie Trapasso",
      "Trena Hahn"
     ],
     "a": [
      "Peggy Matzen",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Darlene Fusco",
      "Christine Steigerwalt"
     ],
     "a": [
      "Meghan Klein",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jenna Haas",
      "Ghada Abraham"
     ],
     "a": [
      "Christine Ziegler",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Susan Hughes",
      "Maureen Murphy"
     ],
     "a": [
      "Jessica Wormeck",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Nami Huang",
      "Sandy Hess"
     ],
     "a": [
      "Maureen Dazzo",
      "Nancy Cook"
     ]
    }
   ],
   "subs": [
    "Suzanne Bauer"
   ]
  },
  {
   "result": "away",
   "week": 3,
   "home": "Picklr Newtown",
   "away": "PKLD",
   "time": "2026-09-10T13:00:00",
   "complete": true,
   "homePoints": 635,
   "awayPoints": 630,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jacqueline Hillgrube",
      "Sulyn Kulick"
     ],
     "a": [
      "Olga Kim",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Holli Lish",
      "Chiti Joshi"
     ],
     "a": [
      "Marina Volpe",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Lori Wild",
      "Jacqueline Ho"
     ],
     "a": [
      "Paula Cushing",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Suzi French",
      "Heather Waters"
     ],
     "a": [
      "Linda Johns",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lori Wild",
      "Jacqueline Ho"
     ],
     "a": [
      "Marina Volpe",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rachel Mcgowan",
      "Sulyn Kulick"
     ],
     "a": [
      "Olga Kim",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Chiti Joshi",
      "Holli Lish"
     ],
     "a": [
      "Jasmine Ho",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Suzi French",
      "Heather Waters"
     ],
     "a": [
      "Linda Johns",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Sulyn Kulick",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Linda Johns",
      "Olga Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Heather Waters",
      "Holli Lish"
     ],
     "a": [
      "Paula Cushing",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Virginie Boutin",
      "Lori Wild"
     ],
     "a": [
      "Jasmine Ho",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Rachel Mcgowan",
      "Jacqueline Ho"
     ],
     "a": [
      "Marina Berger",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Sulyn Kulick",
      "Suzi French"
     ],
     "a": [
      "Linda Johns",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jacqueline Hillgrube",
      "Heather Waters"
     ],
     "a": [
      "Olga Turova",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Virginie Boutin",
      "Jacqueline Ho"
     ],
     "a": [
      "Marina Berger",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Lori Wild",
      "Esha Gajjar"
     ],
     "a": [
      "Olga Kim",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Virginie Boutin",
      "Sulyn Kulick"
     ],
     "a": [
      "Olga Kim",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Rachel Mcgowan",
      "Chiti Joshi"
     ],
     "a": [
      "Paula Cushing",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Heather Waters",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Marina Volpe",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Holli Lish",
      "Suzi French"
     ],
     "a": [
      "Linda Johns",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Virginie Boutin",
      "Chiti Joshi"
     ],
     "a": [
      "Marina Berger",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Holli Lish",
      "Jacqueline Ho"
     ],
     "a": [
      "Marina Volpe",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sulyn Kulick",
      "Heather Waters"
     ],
     "a": [
      "Linda Johns",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Rachel Mcgowan",
      "Esha Gajjar"
     ],
     "a": [
      "Olga Kim",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Chiti Joshi",
      "Virginie Boutin"
     ],
     "a": [
      "Marina Volpe",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Holli Lish",
      "Rachel Mcgowan"
     ],
     "a": [
      "Olga Turova",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Lori Wild"
     ],
     "a": [
      "Maureen Bruno",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Jasmine Ho",
      "Olga Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Lori Wild",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Olga Kim",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Virginie Boutin",
      "Suzi French"
     ],
     "a": [
      "Marina Volpe",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Rachel Mcgowan",
      "Esha Gajjar"
     ],
     "a": [
      "Paula Cushing",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Chiti Joshi",
      "Jacqueline Ho"
     ],
     "a": [
      "Olga Turova",
      "Jasmine Ho"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 4,
   "home": "PKLD",
   "away": "Flemington Green",
   "time": "2026-09-17T11:00:00",
   "complete": true,
   "homePoints": 541,
   "awayPoints": 654,
   "homeGW": 9,
   "awayGW": 23,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Olga Turova",
      "Linda Seemann"
     ],
     "a": [
      "Janice Aliberti",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Olga Kim",
      "Linda Johns"
     ],
     "a": [
      "Julia Hollman",
      "Grace Brennan"
     ]
    },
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
      "Tammy Dragon",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Paula Cushing",
      "Jasmine Ho"
     ],
     "a": [
      "Diane Bracco",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Linda Seemann",
      "Olga Turova"
     ],
     "a": [
      "Julia Hollman",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Olga Kim",
      "Kayla Gipson"
     ],
     "a": [
      "Janice Aliberti",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Paula Cushing",
      "Marina Volpe"
     ],
     "a": [
      "Marianne Rosato",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Linda Johns",
      "Jasmine Ho"
     ],
     "a": [
      "Lynda Levan",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Linda Seemann"
     ],
     "a": [
      "Lynda Levan",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Linda Johns",
      "Olga Turova"
     ],
     "a": [
      "Diane Bracco",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Olga Kim",
      "Kayla Gipson"
     ],
     "a": [
      "Marianne Rosato",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jasmine Ho",
      "Paula Cushing"
     ],
     "a": [
      "Grace Brennan",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Jasmine Ho",
      "Olga Turova"
     ],
     "a": [
      "Jamie Levin",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Linda Seemann",
      "Linda Johns"
     ],
     "a": [
      "Lynda Levan",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Olga Kim",
      "Marina Volpe"
     ],
     "a": [
      "Janice Aliberti",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Paula Cushing",
      "Kayla Gipson"
     ],
     "a": [
      "Marianne Rosato",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Linda Johns",
      "Kayla Gipson"
     ],
     "a": [
      "Lynda Levan",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Paula Cushing",
      "Olga Kim"
     ],
     "a": [
      "Annette Marsh",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Olga Turova"
     ],
     "a": [
      "Janice Aliberti",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 30,
     "as": 32,
     "h": [
      "Linda Seemann",
      "Jasmine Ho"
     ],
     "a": [
      "Diane Bracco",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Olga Kim",
      "Jasmine Ho"
     ],
     "a": [
      "Janice Aliberti",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Kayla Gipson",
      "Olga Turova"
     ],
     "a": [
      "Julia Hollman",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Paula Cushing",
      "Linda Seemann"
     ],
     "a": [
      "Jamie Levin",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Linda Johns"
     ],
     "a": [
      "Marianne Rosato",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Linda Johns"
     ],
     "a": [
      "Julia Hollman",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Paula Cushing",
      "Olga Kim"
     ],
     "a": [
      "Diane Bracco",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Olga Turova",
      "Kayla Gipson"
     ],
     "a": [
      "Grace Brennan",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Linda Seemann",
      "Jasmine Ho"
     ],
     "a": [
      "Annette Marsh",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marina Volpe",
      "Paula Cushing"
     ],
     "a": [
      "Janice Aliberti",
      "Suzanne Bauer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Olga Kim",
      "Linda Seemann"
     ],
     "a": [
      "Julia Hollman",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Linda Johns",
      "Olga Turova"
     ],
     "a": [
      "Lynda Levan",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jasmine Ho",
      "Kayla Gipson"
     ],
     "a": [
      "Diane Bracco",
      "Jamie Levin"
     ]
    }
   ],
   "subs": [
    "Suzanne Bauer"
   ]
  },
  {
   "result": "home",
   "week": 4,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Pickleball Lehigh Valley",
   "time": "2026-09-17T11:00:00",
   "complete": true,
   "homePoints": 674,
   "awayPoints": 429,
   "homeGW": 30,
   "awayGW": 2,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Deborah Muschio",
      "Susana Palumbo"
     ],
     "a": [
      "Darlene Fusco",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Amy Wondrack",
      "Shanasia Bagnol"
     ],
     "a": [
      "Charlie Trapasso",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Tina Cros",
      "Kimberley Levins"
     ],
     "a": [
      "Denise Stevens",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ],
     "a": [
      "Maureen Murphy",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Shanasia Bagnol",
      "Wendi Wolanske"
     ],
     "a": [
      "Darlene Fusco",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Kathleen Lynch",
      "Karyn Jarmer"
     ],
     "a": [
      "Denise Stevens",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Donna Finn",
      "Darragh Odonnell"
     ],
     "a": [
      "Sandy Hess",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Tina Cros",
      "Deborah Muschio"
     ],
     "a": [
      "Jean Dalstad",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Tina Cros",
      "Donna Finn"
     ],
     "a": [
      "Denise Stevens",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Amy Wondrack",
      "Kimberley Levins"
     ],
     "a": [
      "Darlene Fusco",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Shanasia Bagnol",
      "Susana Palumbo"
     ],
     "a": [
      "Mary Marger",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Kathleen Lynch",
      "Melissa Mcconnell"
     ],
     "a": [
      "Jean Dalstad",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Wendi Wolanske",
      "Darragh Odonnell"
     ],
     "a": [
      "Denise Stevens",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kimberley Levins",
      "Deborah Muschio"
     ],
     "a": [
      "Maureen Murphy",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ],
     "a": [
      "Ghada Abraham",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Amy Wondrack",
      "Donna Finn"
     ],
     "a": [
      "Mary Marger",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Shanasia Bagnol",
      "Kimberley Levins"
     ],
     "a": [
      "Susan Hughes",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Amy Wondrack",
      "Tina Cros"
     ],
     "a": [
      "Darlene Fusco",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Wendi Wolanske",
      "Susana Palumbo"
     ],
     "a": [
      "Mary Marger",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kathleen Lynch",
      "Donna Finn"
     ],
     "a": [
      "Jean Dalstad",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Karyn Jarmer",
      "Darragh Odonnell"
     ],
     "a": [
      "Denise Stevens",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Kimberley Levins",
      "Susana Palumbo"
     ],
     "a": [
      "Maureen Murphy",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kathleen Lynch",
      "Shanasia Bagnol"
     ],
     "a": [
      "Jean Dalstad",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Deborah Muschio",
      "Melissa Mcconnell"
     ],
     "a": [
      "Mary Marger",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Amy Wondrack",
      "Melissa Mcconnell"
     ],
     "a": [
      "Charlie Trapasso",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Shanasia Bagnol",
      "Tina Cros"
     ],
     "a": [
      "Darlene Fusco",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Wendi Wolanske",
      "Susana Palumbo"
     ],
     "a": [
      "Mary Marger",
      "Denise Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Donna Finn",
      "Darragh Odonnell"
     ],
     "a": [
      "Sandy Hess",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Shanasia Bagnol",
      "Karyn Jarmer"
     ],
     "a": [
      "Darlene Fusco",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Deborah Muschio",
      "Darragh Odonnell"
     ],
     "a": [
      "Charlie Trapasso",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ],
     "a": [
      "Mary Marger",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kimberley Levins",
      "Wendi Wolanske"
     ],
     "a": [
      "Sandy Hess",
      "Trena Hahn"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 4,
   "home": "Montville",
   "away": "Life Time Red Bank",
   "time": "2026-09-17T11:30:00",
   "complete": true,
   "homePoints": 628,
   "awayPoints": 543,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jess Cox",
      "Janine Thompson"
     ],
     "a": [
      "Marian Kingston",
      "Sara Hylan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Joanne Rim",
      "Vilayvanh Sysounthone"
     ],
     "a": [
      "Kathleen Nitti",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Debi Mcdonald",
      "Cheryl Brodsky"
     ],
     "a": [
      "Kathy Baker",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ani Stone",
      "Hope Lo"
     ],
     "a": [
      "Brittany Messing",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Joanne Rim",
      "Jess Cox"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Vilayvanh Sysounthone",
      "Rachel Baluyot"
     ],
     "a": [
      "Kathleen Nitti",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Ly Kim",
      "Angie Ratkowitz"
     ],
     "a": [
      "Jackie Coneeny",
      "Sara Hylan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Ani Stone",
      "Hope Lo"
     ],
     "a": [
      "Marian Kingston",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Joanne Rim",
      "Kumi Dalton"
     ],
     "a": [
      "Jackie Coneeny",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Debi Mcdonald",
      "Angie Ratkowitz"
     ],
     "a": [
      "Brittany Messing",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Janine Thompson",
      "Cheryl Brodsky"
     ],
     "a": [
      "Kathy Baker",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Vilayvanh Sysounthone",
      "Hope Lo"
     ],
     "a": [
      "Caroline Kinlin",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ani Stone",
      "Kumi Dalton"
     ],
     "a": [
      "Rachel Levkov",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Debi Mcdonald",
      "Rachel Baluyot"
     ],
     "a": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jess Cox",
      "Hope Lo"
     ],
     "a": [
      "Kathleen Nitti",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Ly Kim",
      "Cheryl Brodsky"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Vilayvanh Sysounthone",
      "Kumi Dalton"
     ],
     "a": [
      "Jackie Coneeny",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Ly Kim",
      "Angie Ratkowitz"
     ],
     "a": [
      "Brittany Messing",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Rachel Baluyot",
      "Janine Thompson"
     ],
     "a": [
      "Sara Hylan",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ani Stone",
      "Jess Cox"
     ],
     "a": [
      "Kathy Baker",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Janine Thompson",
      "Joanne Rim"
     ],
     "a": [
      "Rachel Levkov",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rachel Baluyot",
      "Hope Lo"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Debi Mcdonald",
      "Angie Ratkowitz"
     ],
     "a": [
      "Kathy Baker",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Ani Stone",
      "Jess Cox"
     ],
     "a": [
      "Brittany Messing",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Joanne Rim",
      "Angie Ratkowitz"
     ],
     "a": [
      "Sara Hylan",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Ly Kim",
      "Kumi Dalton"
     ],
     "a": [
      "Kathy Baker",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ],
     "a": [
      "Kathleen Nitti",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Debi Mcdonald",
      "Cheryl Brodsky"
     ],
     "a": [
      "Rachel Levkov",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ly Kim",
      "Cheryl Brodsky"
     ],
     "a": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ],
     "a": [
      "Kathleen Nitti",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jess Cox",
      "Rachel Baluyot"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ani Stone",
      "Kumi Dalton"
     ],
     "a": [
      "Marian Kingston",
      "Sara Hylan"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 4,
   "home": "Premiere",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-09-17T12:00:00",
   "complete": true,
   "homePoints": 406,
   "awayPoints": 662,
   "homeGW": 3,
   "awayGW": 29,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Denise Bonagura"
     ],
     "a": [
      "Sushma Rayapudi",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Stacey Cohen",
      "Suzanne Leon"
     ],
     "a": [
      "Kim Allaga",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Linda Iacono",
      "Sally Sitro"
     ],
     "a": [
      "Jaime Luongo",
      "Eileen Clark"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Roe Palermo",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Josephine Catanzaro",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Dawn Dalessio"
     ],
     "a": [
      "Kim Allaga",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Stacey Cohen",
      "Roe Palermo"
     ],
     "a": [
      "Sushma Rayapudi",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Suzanne Leon",
      "Linda Iacono"
     ],
     "a": [
      "Josephine Catanzaro",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Sally Sitro",
      "Denise Bonagura"
     ],
     "a": [
      "Jaime Luongo",
      "Eileen Clark"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Stacey Cohen",
      "Suzanne Leon"
     ],
     "a": [
      "Jaime Luongo",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Linda Iacono",
      "Sally Sitro"
     ],
     "a": [
      "Eileen Clark",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 3,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Denise Bonagura"
     ],
     "a": [
      "Kim Allaga",
      "Sushma Rayapudi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Roe Palermo",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Josephine Catanzaro",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Suzanne Leon",
      "Linda Iacono"
     ],
     "a": [
      "Josephine Catanzaro",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Stacey Cohen",
      "Roe Palermo"
     ],
     "a": [
      "Jaime Luongo",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Dawn Dalessio"
     ],
     "a": [
      "Eileen Clark",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Sally Sitro",
      "Denise Bonagura"
     ],
     "a": [
      "Kim Allaga",
      "Sushma Rayapudi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Linda Iacono",
      "Denise Bonagura"
     ],
     "a": [
      "Eileen Clark",
      "Sushma Rayapudi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Stacey Cohen"
     ],
     "a": [
      "Josephine Catanzaro",
      "Jaime Luongo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Suzanne Leon",
      "Roe Palermo"
     ],
     "a": [
      "Kara Chubrik",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Sally Sitro"
     ],
     "a": [
      "Kim Allaga",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Kim Allaga",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Suzanne Leon",
      "Dawn Dalessio"
     ],
     "a": [
      "Eileen Clark",
      "Sushma Rayapudi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Roe Palermo",
      "Sally Sitro"
     ],
     "a": [
      "Josephine Catanzaro",
      "Jaime Luongo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Stacey Cohen",
      "Linda Iacono"
     ],
     "a": [
      "Kara Chubrik",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Stacey Cohen"
     ],
     "a": [
      "Eileen Clark",
      "Josephine Catanzaro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Sally Sitro"
     ],
     "a": [
      "Kim Allaga",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Suzanne Leon",
      "Denise Bonagura"
     ],
     "a": [
      "Sushma Rayapudi",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Roe Palermo",
      "Linda Iacono"
     ],
     "a": [
      "Kara Chubrik",
      "Jaime Luongo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Stacey Cohen",
      "Linda Iacono"
     ],
     "a": [
      "Jaime Luongo",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Roe Palermo",
      "Dawn Dalessio"
     ],
     "a": [
      "Eileen Clark",
      "Josephine Catanzaro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Kim Allaga",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Suzanne Leon",
      "Sally Sitro"
     ],
     "a": [
      "Sushma Rayapudi",
      "Megan Curren"
     ]
    }
   ],
   "subs": [
    "Josephine Catanzaro",
    "Jaime Luongo"
   ]
  },
  {
   "result": "away",
   "week": 4,
   "home": "Picklr Newtown",
   "away": "Flemington Blue",
   "time": "2026-09-17T13:00:00",
   "complete": true,
   "homePoints": 564,
   "awayPoints": 650,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Sulyn Kulick",
      "Virginie Boutin"
     ],
     "a": [
      "Johanna Kreilick",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Heather Waters",
      "Chiti Joshi"
     ],
     "a": [
      "Meghan Klein",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Lori Wild"
     ],
     "a": [
      "Jessica Wormeck",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Peggy Matzen",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sulyn Kulick",
      "Esha Gajjar"
     ],
     "a": [
      "Johanna Kreilick",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Virginie Boutin",
      "Lori Wild"
     ],
     "a": [
      "Jo Marie Holzhammer",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Suzi French",
      "Heather Waters"
     ],
     "a": [
      "Holly Ferguson",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Chiti Joshi"
     ],
     "a": [
      "Meghan Klein",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Lori Wild",
      "Esha Gajjar"
     ],
     "a": [
      "Johanna Kreilick",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Virginie Boutin",
      "Sulyn Kulick"
     ],
     "a": [
      "Jo Marie Holzhammer",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Nancy Cook",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 29,
     "as": 27,
     "h": [
      "Pam Mcdannell",
      "Chiti Joshi"
     ],
     "a": [
      "Christine Ziegler",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sulyn Kulick",
      "Heather Waters"
     ],
     "a": [
      "Johanna Kreilick",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Lori Wild",
      "Virginie Boutin"
     ],
     "a": [
      "Jessica Wormeck",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Esha Gajjar",
      "Chiti Joshi"
     ],
     "a": [
      "Christine Ziegler",
      "Jo Marie Holzhammer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Suzi French"
     ],
     "a": [
      "Nancy Cook",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Virginie Boutin"
     ],
     "a": [
      "Johanna Kreilick",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Lori Wild",
      "Chiti Joshi"
     ],
     "a": [
      "Christine Ziegler",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Heather Waters",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Nancy Cook",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Suzi French"
     ],
     "a": [
      "Jo Marie Holzhammer",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Heather Waters",
      "Chiti Joshi"
     ],
     "a": [
      "Johanna Kreilick",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Virginie Boutin",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Holly Ferguson",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Suzi French",
      "Esha Gajjar"
     ],
     "a": [
      "Jessica Wormeck",
      "Jo Marie Holzhammer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Pam Mcdannell",
      "Lori Wild"
     ],
     "a": [
      "Christine Ziegler",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Chiti Joshi",
      "Virginie Boutin"
     ],
     "a": [
      "Christine Ziegler",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Lori Wild"
     ],
     "a": [
      "Jo Marie Holzhammer",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Peggy Matzen",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Suzi French",
      "Heather Waters"
     ],
     "a": [
      "Holly Ferguson",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Esha Gajjar",
      "Virginie Boutin"
     ],
     "a": [
      "Jessica Wormeck",
      "Jo Marie Holzhammer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Suzi French",
      "Chiti Joshi"
     ],
     "a": [
      "Meghan Klein",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Lori Wild"
     ],
     "a": [
      "Christine Ziegler",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Heather Waters",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Maureen Dazzo",
      "Nancy Cook"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 5,
   "home": "Montville",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-09-24T10:30:00",
   "complete": true,
   "homePoints": 647,
   "awayPoints": 526,
   "homeGW": 22,
   "awayGW": 10,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ani Stone",
      "San Yang"
     ],
     "a": [
      "Sushma Rayapudi",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Joanne Rim",
      "Vilayvanh Sysounthone"
     ],
     "a": [
      "Kim Allaga",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jess Cox",
      "Rachel Baluyot"
     ],
     "a": [
      "Eileen Clark",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Debi Mcdonald",
      "Angie Ratkowitz"
     ],
     "a": [
      "Kara Chubrik",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Vilayvanh Sysounthone",
      "Rachel Baluyot"
     ],
     "a": [
      "Sushma Rayapudi",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ani Stone",
      "Jess Cox"
     ],
     "a": [
      "Kim Allaga",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Joanne Rim",
      "Kelly Lopinto"
     ],
     "a": [
      "Eileen Clark",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Cheryl Brodsky",
      "Janine Thompson"
     ],
     "a": [
      "Kara Chubrik",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Janine Thompson",
      "Vera Wong"
     ],
     "a": [
      "Eileen Clark",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Debi Mcdonald",
      "Joanne Rim"
     ],
     "a": [
      "Sushma Rayapudi",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "San Yang",
      "Kelly Lopinto"
     ],
     "a": [
      "Kim Allaga",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Jess Cox",
      "Cheryl Brodsky"
     ],
     "a": [
      "Nikki Nigro",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Debi Mcdonald",
      "Rachel Baluyot"
     ],
     "a": [
      "Eileen Clark",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Vilayvanh Sysounthone",
      "Angie Ratkowitz"
     ],
     "a": [
      "Sushma Rayapudi",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ani Stone",
      "Kelly Lopinto"
     ],
     "a": [
      "Kim Allaga",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "San Yang",
      "Vera Wong"
     ],
     "a": [
      "Nikki Nigro",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ani Stone",
      "Joanne Rim"
     ],
     "a": [
      "Kim Allaga",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Janine Thompson",
      "Vera Wong"
     ],
     "a": [
      "Eileen Clark",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Debi Mcdonald",
      "Angie Ratkowitz"
     ],
     "a": [
      "Rani Borusu",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jess Cox",
      "Rachel Baluyot"
     ],
     "a": [
      "Sushma Rayapudi",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ],
     "a": [
      "Kim Allaga",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "San Yang",
      "Vera Wong"
     ],
     "a": [
      "Eileen Clark",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ],
     "a": [
      "Rani Borusu",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jess Cox",
      "Kelly Lopinto"
     ],
     "a": [
      "Sushma Rayapudi",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ani Stone",
      "San Yang"
     ],
     "a": [
      "Rani Borusu",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Janine Thompson",
      "Cheryl Brodsky"
     ],
     "a": [
      "Kim Allaga",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Vilayvanh Sysounthone",
      "Rachel Baluyot"
     ],
     "a": [
      "Sushma Rayapudi",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Angie Ratkowitz",
      "Vera Wong"
     ],
     "a": [
      "Kara Chubrik",
      "Eileen Clark"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jess Cox",
      "Joanne Rim"
     ],
     "a": [
      "Rani Borusu",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Vilayvanh Sysounthone",
      "Angie Ratkowitz"
     ],
     "a": [
      "Kim Allaga",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ani Stone",
      "Kelly Lopinto"
     ],
     "a": [
      "Sushma Rayapudi",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Debi Mcdonald",
      "Cheryl Brodsky"
     ],
     "a": [
      "Kara Chubrik",
      "Eileen Clark"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 5,
   "home": "Flemington Green",
   "away": "Flemington Blue",
   "time": "2026-09-24T11:00:00",
   "complete": true,
   "homePoints": 571,
   "awayPoints": 568,
   "homeGW": 17,
   "awayGW": 15,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Janice Aliberti",
      "Brogann Bowden"
     ],
     "a": [
      "Johanna Kreilick",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Tammy Dragon",
      "Julia Hollman"
     ],
     "a": [
      "Christine Ziegler",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Lynda Levan",
      "Jeannine Calhoun"
     ],
     "a": [
      "Meghan Klein",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Diane Bracco",
      "Barbara Mccarron"
     ],
     "a": [
      "Nancy Cook",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lynda Levan",
      "Brogann Bowden"
     ],
     "a": [
      "Johanna Kreilick",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Julia Hollman",
      "Janice Aliberti"
     ],
     "a": [
      "Meghan Klein",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Tammy Dragon",
      "Jeannine Calhoun"
     ],
     "a": [
      "Nancy Cook",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Marianne Rosato",
      "Grace Brennan"
     ],
     "a": [
      "Kelly Bowers",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Brogann Bowden",
      "Julia Hollman"
     ],
     "a": [
      "Johanna Kreilick",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Diane Bracco",
      "Grace Brennan"
     ],
     "a": [
      "Jessica Wormeck",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Barbara Mccarron",
      "Marianne Rosato"
     ],
     "a": [
      "Nancy Cook",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lynda Levan",
      "Janice Aliberti"
     ],
     "a": [
      "Meghan Klein",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Brogann Bowden",
      "Julia Hollman"
     ],
     "a": [
      "Johanna Kreilick",
      "Meghan Klein"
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
      "Monika Torbus",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Diane Bracco",
      "Barbara Mccarron"
     ],
     "a": [
      "Nancy Cook",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Tammy Dragon",
      "Jeannine Calhoun"
     ],
     "a": [
      "Jessica Wormeck",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Brogann Bowden",
      "Lynda Levan"
     ],
     "a": [
      "Johanna Kreilick",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Tammy Dragon",
      "Janice Aliberti"
     ],
     "a": [
      "Kelly Bowers",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Jeannine Calhoun",
      "Julia Hollman"
     ],
     "a": [
      "Nancy Cook",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Diane Bracco",
      "Marianne Rosato"
     ],
     "a": [
      "Meghan Klein",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Brogann Bowden",
      "Janice Aliberti"
     ],
     "a": [
      "Johanna Kreilick",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Julia Hollman",
      "Tammy Dragon"
     ],
     "a": [
      "Meghan Klein",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 9,
     "h": [
      "Jeannine Calhoun",
      "Grace Brennan"
     ],
     "a": [
      "Karen Waldon",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lynda Levan",
      "Barbara Mccarron"
     ],
     "a": [
      "Kelly Bowers",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Diane Bracco",
      "Grace Brennan"
     ],
     "a": [
      "Johanna Kreilick",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Tammy Dragon",
      "Lynda Levan"
     ],
     "a": [
      "Karen Waldon",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Julia Hollman",
      "Jeannine Calhoun"
     ],
     "a": [
      "Kelly Bowers",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Janice Aliberti",
      "Marianne Rosato"
     ],
     "a": [
      "Jessica Wormeck",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Julia Hollman",
      "Diane Bracco"
     ],
     "a": [
      "Johanna Kreilick",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Janice Aliberti",
      "Barbara Mccarron"
     ],
     "a": [
      "Jessica Wormeck",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Jeannine Calhoun",
      "Marianne Rosato"
     ],
     "a": [
      "Meghan Klein",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Tammy Dragon",
      "Lynda Levan"
     ],
     "a": [
      "Kelly Bowers",
      "Karen Waldon"
     ]
    }
   ],
   "subs": [
    "Barbara Mccarron",
    "Brogann Bowden"
   ]
  },
  {
   "result": "home",
   "week": 5,
   "home": "Life Time Red Bank",
   "away": "PKLD",
   "time": "2026-09-24T11:30:00",
   "complete": true,
   "homePoints": 606,
   "awayPoints": 535,
   "homeGW": 21,
   "awayGW": 11,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jerzie-Ann Coppola",
      "Donna Facconerusin"
     ],
     "a": [
      "Kayla Gipson",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Marian Kingston",
      "Caroline Kinlin"
     ],
     "a": [
      "Marina Volpe",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Rachel Levkov",
      "Kathy Baker"
     ],
     "a": [
      "Paula Cushing",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Brittany Messing",
      "Gina Faccone"
     ],
     "a": [
      "Olga Kim",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Rachel Levkov",
      "Marian Kingston"
     ],
     "a": [
      "Paula Cushing",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kathleen Nitti",
      "Gina Faccone"
     ],
     "a": [
      "Olga Turova",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jackie Coneeny",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Linda Seemann",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Jerzie-Ann Coppola",
      "Sara Hylan"
     ],
     "a": [
      "Linda Johns",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Caroline Kinlin",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Kayla Gipson",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Marie Walsh Mccarty",
      "Kathleen Nitti"
     ],
     "a": [
      "Paula Cushing",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Gina Faccone",
      "Marian Kingston"
     ],
     "a": [
      "Olga Kim",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sara Hylan",
      "Jackie Coneeny"
     ],
     "a": [
      "Linda Johns",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Marie Walsh Mccarty",
      "Brittany Messing"
     ],
     "a": [
      "Maureen Bruno",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marian Kingston",
      "Donna Facconerusin"
     ],
     "a": [
      "Linda Seemann",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jerzie-Ann Coppola",
      "Caroline Kinlin"
     ],
     "a": [
      "Olga Turova",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Kathy Baker",
      "Sara Hylan"
     ],
     "a": [
      "Olga Kim",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kathleen Nitti",
      "Brittany Messing"
     ],
     "a": [
      "Marina Volpe",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Rachel Levkov",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Kayla Gipson",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Gina Faccone",
      "Kathy Baker"
     ],
     "a": [
      "Marina Berger",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Donna Facconerusin",
      "Jackie Coneeny"
     ],
     "a": [
      "Paula Cushing",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Marie Walsh Mccarty",
      "Donna Facconerusin"
     ],
     "a": [
      "Olga Kim",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Rachel Levkov",
      "Gina Faccone"
     ],
     "a": [
      "Paula Cushing",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Kathy Baker",
      "Caroline Kinlin"
     ],
     "a": [
      "Marina Volpe",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Marian Kingston",
      "Brittany Messing"
     ],
     "a": [
      "Jasmine Ho",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Sara Hylan",
      "Jackie Coneeny"
     ],
     "a": [
      "Linda Johns",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kathleen Nitti",
      "Kathy Baker"
     ],
     "a": [
      "Marina Volpe",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Gina Faccone",
      "Rachel Levkov"
     ],
     "a": [
      "Olga Kim",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Donna Facconerusin",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Paula Cushing",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Brittany Messing",
      "Kathleen Nitti"
     ],
     "a": [
      "Maureen Bruno",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marian Kingston",
      "Jackie Coneeny"
     ],
     "a": [
      "Kayla Gipson",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Caroline Kinlin",
      "Sara Hylan"
     ],
     "a": [
      "Paula Cushing",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Rachel Levkov",
      "Kathy Baker"
     ],
     "a": [
      "Olga Kim",
      "Jasmine Ho"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 5,
   "home": "Premiere",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2026-09-24T12:00:00",
   "complete": true,
   "homePoints": 382,
   "awayPoints": 654,
   "homeGW": 4,
   "awayGW": 28,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Christine Pisapia",
      "Denise Bonagura"
     ],
     "a": [
      "Deborah Muschio",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Diana Macri",
      "Linda Iacono"
     ],
     "a": [
      "Amy Wondrack",
      "Donna Finn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Sally Sitro"
     ],
     "a": [
      "Jeanmarie Farkouh",
      "Vanessa Tortorice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Stacey Cohen",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Susana Palumbo",
      "Wendi Wolanske"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Sally Sitro",
      "Denise Bonagura"
     ],
     "a": [
      "Vanessa Tortorice",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Christine Pisapia"
     ],
     "a": [
      "Amy Wondrack",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Stacey Cohen",
      "Diana Macri"
     ],
     "a": [
      "Karyn Jarmer",
      "Darragh Odonnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Linda Iacono",
      "Dawn Dalessio"
     ],
     "a": [
      "Donna Finn",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Diana Macri"
     ],
     "a": [
      "Wendi Wolanske",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Dawn Dalessio"
     ],
     "a": [
      "Jeanmarie Farkouh",
      "Deborah Muschio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 4,
     "as": 21,
     "h": [
      "Christine Pisapia",
      "Sally Sitro"
     ],
     "a": [
      "Kimberley Levins",
      "Susana Palumbo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Stacey Cohen",
      "Linda Iacono"
     ],
     "a": [
      "Donna Finn",
      "Darragh Odonnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Diana Macri",
      "Denise Bonagura"
     ],
     "a": [
      "Jeanmarie Farkouh",
      "Susana Palumbo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Linda Iacono"
     ],
     "a": [
      "Amy Wondrack",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Stacey Cohen",
      "Sally Sitro"
     ],
     "a": [
      "Vanessa Tortorice",
      "Wendi Wolanske"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Christine Pisapia"
     ],
     "a": [
      "Deborah Muschio",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Stacey Cohen",
      "Denise Bonagura"
     ],
     "a": [
      "Kimberley Levins",
      "Susana Palumbo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Christine Pisapia"
     ],
     "a": [
      "Donna Finn",
      "Wendi Wolanske"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Diana Macri",
      "Sally Sitro"
     ],
     "a": [
      "Vanessa Tortorice",
      "Darragh Odonnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Linda Iacono",
      "Dawn Dalessio"
     ],
     "a": [
      "Toni Demaio",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Diana Macri"
     ],
     "a": [
      "Kimberley Levins",
      "Wendi Wolanske"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Christine Pisapia",
      "Sally Sitro"
     ],
     "a": [
      "Amy Wondrack",
      "Jeanmarie Farkouh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Linda Iacono",
      "Denise Bonagura"
     ],
     "a": [
      "Deborah Muschio",
      "Darragh Odonnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Stacey Cohen",
      "Dawn Dalessio"
     ],
     "a": [
      "Karyn Jarmer",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Sally Sitro"
     ],
     "a": [
      "Donna Finn",
      "Jeanmarie Farkouh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Stacey Cohen",
      "Denise Bonagura"
     ],
     "a": [
      "Deborah Muschio",
      "Vanessa Tortorice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Linda Iacono"
     ],
     "a": [
      "Susana Palumbo",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Diana Macri",
      "Christine Pisapia"
     ],
     "a": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Christine Pisapia",
      "Dawn Dalessio"
     ],
     "a": [
      "Kimberley Levins",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Linda Iacono",
      "Denise Bonagura"
     ],
     "a": [
      "Amy Wondrack",
      "Donna Finn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Diana Macri",
      "Sally Sitro"
     ],
     "a": [
      "Karyn Jarmer",
      "Wendi Wolanske"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Stacey Cohen",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Susana Palumbo",
      "Darragh Odonnell"
     ]
    }
   ],
   "subs": [
    "Vanessa Tortorice"
   ]
  },
  {
   "result": "away",
   "week": 5,
   "home": "Pickleball Lehigh Valley",
   "away": "Picklr Newtown",
   "time": "2026-09-24T12:00:00",
   "complete": true,
   "homePoints": 518,
   "awayPoints": 666,
   "homeGW": 7,
   "awayGW": 25,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Darlene Fusco",
      "Christine Steigerwalt"
     ],
     "a": [
      "Esha Gajjar",
      "Rachel Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Charlie Trapasso",
      "Denise Stevens"
     ],
     "a": [
      "Sulyn Kulick",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jenna Haas",
      "Susan Hughes"
     ],
     "a": [
      "Pam Mcdannell",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ghada Abraham",
      "Nami Huang"
     ],
     "a": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Jenna Haas",
      "Darlene Fusco"
     ],
     "a": [
      "Sulyn Kulick",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Charlie Trapasso",
      "Mary Marger"
     ],
     "a": [
      "Esha Gajjar",
      "Rachel Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Trena Hahn"
     ],
     "a": [
      "Holli Lish",
      "Heather Waters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Lynn Hauth",
      "Sandy Hess"
     ],
     "a": [
      "Suzi French",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Nami Huang",
      "Sandy Hess"
     ],
     "a": [
      "Virginie Boutin",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Susan Hughes",
      "Lynn Hauth"
     ],
     "a": [
      "Pam Mcdannell",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Denise Stevens",
      "Mary Marger"
     ],
     "a": [
      "Sulyn Kulick",
      "Heather Waters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Charlie Trapasso",
      "Christine Steigerwalt"
     ],
     "a": [
      "Holli Lish",
      "Rachel Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Denise Stevens",
      "Nami Huang"
     ],
     "a": [
      "Holli Lish",
      "Heather Waters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Jenna Haas",
      "Susan Hughes"
     ],
     "a": [
      "Pam Mcdannell",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Christine Steigerwalt",
      "Ghada Abraham"
     ],
     "a": [
      "Sulyn Kulick",
      "Esha Gajjar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Trena Hahn",
      "Mary Marger"
     ],
     "a": [
      "Lori Wild",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Darlene Fusco"
     ],
     "a": [
      "Rachel Mcgowan",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Charlie Trapasso",
      "Susan Hughes"
     ],
     "a": [
      "Esha Gajjar",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Lynn Hauth",
      "Christine Steigerwalt"
     ],
     "a": [
      "Jacqueline Hillgrube",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jenna Haas",
      "Trena Hahn"
     ],
     "a": [
      "Suzi French",
      "Heather Waters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jenna Haas",
      "Christine Steigerwalt"
     ],
     "a": [
      "Lori Wild",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Nami Huang",
      "Mary Marger"
     ],
     "a": [
      "Rachel Mcgowan",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Lynn Hauth",
      "Sandy Hess"
     ],
     "a": [
      "Holli Lish",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Susan Hughes",
      "Charlie Trapasso"
     ],
     "a": [
      "Esha Gajjar",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Susan Hughes",
      "Denise Stevens"
     ],
     "a": [
      "Rachel Mcgowan",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Trena Hahn",
      "Ghada Abraham"
     ],
     "a": [
      "Esha Gajjar",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sandy Hess",
      "Nami Huang"
     ],
     "a": [
      "Holli Lish",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Darlene Fusco",
      "Lynn Hauth"
     ],
     "a": [
      "Suzi French",
      "Heather Waters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ghada Abraham",
      "Jenna Haas"
     ],
     "a": [
      "Holli Lish",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Denise Stevens",
      "Mary Marger"
     ],
     "a": [
      "Lori Wild",
      "Rachel Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Christine Steigerwalt",
      "Darlene Fusco"
     ],
     "a": [
      "Esha Gajjar",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Trena Hahn",
      "Sandy Hess"
     ],
     "a": [
      "Pam Mcdannell",
      "Heather Waters"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 5,
   "home": "Pickleball Lehigh Valley",
   "away": "Premiere",
   "time": "2026-09-26T12:00:00",
   "complete": true,
   "homePoints": 663,
   "awayPoints": 433,
   "homeGW": 29,
   "awayGW": 3,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ghada Abraham",
      "Jenna Haas"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Beverly D'Angelo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Darlene Fusco",
      "Christine Steigerwalt"
     ],
     "a": [
      "Stacey Cohen",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Denise Stevens",
      "Kathleen Rex"
     ],
     "a": [
      "Suzanne Leon",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Susan Hughes",
      "Lynn Hauth"
     ],
     "a": [
      "Dawn Dalessio",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Nami Huang",
      "Lynn Hauth"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Beverly D'Angelo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Denise Stevens",
      "Ghada Abraham"
     ],
     "a": [
      "Stacey Cohen",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jenna Haas",
      "Susan Hughes"
     ],
     "a": [
      "Suzanne Leon",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Tracey Klemick",
      "Mary Marger"
     ],
     "a": [
      "Dawn Dalessio",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Susan Hughes",
      "Darlene Fusco"
     ],
     "a": [
      "Suzanne Leon",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Christine Steigerwalt",
      "Kathleen Rex"
     ],
     "a": [
      "Stacey Cohen",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Denise Stevens",
      "Mary Marger"
     ],
     "a": [
      "Linda Iacono",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jenna Haas",
      "Nami Huang"
     ],
     "a": [
      "Beverly D'Angelo",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Susan Hughes",
      "Christine Steigerwalt"
     ],
     "a": [
      "Suzanne Leon",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kathleen Rex",
      "Darlene Fusco"
     ],
     "a": [
      "Stacey Cohen",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jenna Haas",
      "Lynn Hauth"
     ],
     "a": [
      "Linda Iacono",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Tracey Klemick",
      "Mary Marger"
     ],
     "a": [
      "Dawn Dalessio",
      "Beverly D'Angelo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Nami Huang",
      "Ghada Abraham"
     ],
     "a": [
      "Stacey Cohen",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Kathleen Rex",
      "Susan Hughes"
     ],
     "a": [
      "Linda Iacono",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Darlene Fusco",
      "Tracey Klemick"
     ],
     "a": [
      "Beverly D'Angelo",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Lynn Hauth",
      "Denise Stevens"
     ],
     "a": [
      "Suzanne Leon",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Denise Stevens",
      "Jenna Haas"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Nami Huang",
      "Lynn Hauth"
     ],
     "a": [
      "Linda Iacono",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ghada Abraham",
      "Mary Marger"
     ],
     "a": [
      "Beverly D'Angelo",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Christine Steigerwalt",
      "Tracey Klemick"
     ],
     "a": [
      "Suzanne Leon",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Darlene Fusco",
      "Lynn Hauth"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Denise Stevens",
      "Nami Huang"
     ],
     "a": [
      "Stacey Cohen",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ghada Abraham",
      "Kathleen Rex"
     ],
     "a": [
      "Linda Iacono",
      "Beverly D'Angelo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 1,
     "h": [
      "Susan Hughes",
      "Christine Steigerwalt"
     ],
     "a": [
      "Sally Sitro",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Denise Stevens",
      "Mary Marger"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Darlene Fusco",
      "Christine Steigerwalt"
     ],
     "a": [
      "Stacey Cohen",
      "Beverly D'Angelo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Nami Huang",
      "Kathleen Rex"
     ],
     "a": [
      "Suzanne Leon",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ghada Abraham",
      "Jenna Haas"
     ],
     "a": [
      "Dawn Dalessio",
      "Sally Sitro"
     ]
    }
   ],
   "subs": [
    "Beverly D'Angelo",
    "Tracey Klemick"
   ]
  },
  {
   "result": "away",
   "week": 5,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Picklr Newtown",
   "time": "2026-09-27T12:00:00",
   "complete": true,
   "homePoints": 606,
   "awayPoints": 639,
   "homeGW": 14,
   "awayGW": 18,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Josephine Catanzaro",
      "Eileen Clark"
     ],
     "a": [
      "Esha Gajjar",
      "Rachel Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Nikki Nigro",
      "Beth Pardilla"
     ],
     "a": [
      "Virginie Boutin",
      "Jacqueline Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Charlene De Lara",
      "Sultane Cosaj"
     ],
     "a": [
      "Sulyn Kulick",
      "Edie Kwasnoski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Lynne Silber",
      "Lynette Pil"
     ],
     "a": [
      "Heather Waters",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Eileen Clark",
      "Josephine Catanzaro"
     ],
     "a": [
      "Virginie Boutin",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Beth Pardilla"
     ],
     "a": [
      "Esha Gajjar",
      "Rachel Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Lynette Pil",
      "Lynne Silber"
     ],
     "a": [
      "Holli Lish",
      "Jodi De Waal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sultane Cosaj",
      "Charlene De Lara"
     ],
     "a": [
      "Heather Waters",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sultane Cosaj",
      "Josephine Catanzaro"
     ],
     "a": [
      "Virginie Boutin",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Eileen Clark"
     ],
     "a": [
      "Rachel Mcgowan",
      "Jacqueline Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Charlene De Lara",
      "Lynette Pil"
     ],
     "a": [
      "Sulyn Kulick",
      "Edie Kwasnoski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Beth Pardilla",
      "Lynne Silber"
     ],
     "a": [
      "Jodi De Waal",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sultane Cosaj",
      "Josephine Catanzaro"
     ],
     "a": [
      "Virginie Boutin",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Eileen Clark"
     ],
     "a": [
      "Esha Gajjar",
      "Jacqueline Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Lynne Silber",
      "Beth Pardilla"
     ],
     "a": [
      "Rachel Mcgowan",
      "Edie Kwasnoski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Charlene De Lara",
      "Lynette Pil"
     ],
     "a": [
      "Heather Waters",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Beth Pardilla",
      "Eileen Clark"
     ],
     "a": [
      "Esha Gajjar",
      "Jacqueline Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Charlene De Lara"
     ],
     "a": [
      "Virginie Boutin",
      "Jodi De Waal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Josephine Catanzaro",
      "Lynette Pil"
     ],
     "a": [
      "Heather Waters",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sultane Cosaj",
      "Lynne Silber"
     ],
     "a": [
      "Suzi French",
      "Edie Kwasnoski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Charlene De Lara"
     ],
     "a": [
      "Rachel Mcgowan",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Beth Pardilla",
      "Eileen Clark"
     ],
     "a": [
      "Virginie Boutin",
      "Jacqueline Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Sultane Cosaj"
     ],
     "a": [
      "Heather Waters",
      "Jodi De Waal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Josephine Catanzaro",
      "Lynette Pil"
     ],
     "a": [
      "Edie Kwasnoski",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Charlene De Lara",
      "Beth Pardilla"
     ],
     "a": [
      "Esha Gajjar",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Lynette Pil"
     ],
     "a": [
      "Rachel Mcgowan",
      "Jodi De Waal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Sultane Cosaj"
     ],
     "a": [
      "Holli Lish",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Josephine Catanzaro",
      "Lynne Silber"
     ],
     "a": [
      "Heather Waters",
      "Edie Kwasnoski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Josephine Catanzaro"
     ],
     "a": [
      "Rachel Mcgowan",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Charlene De Lara",
      "Beth Pardilla"
     ],
     "a": [
      "Esha Gajjar",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Lynette Pil"
     ],
     "a": [
      "Heather Waters",
      "Jodi De Waal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Sultane Cosaj"
     ],
     "a": [
      "Suzi French",
      "Virginie Boutin"
     ]
    }
   ],
   "subs": [
    "Jodi De Waal",
    "Charlene De Lara",
    "Josephine Catanzaro",
    "Edie Kwasnoski",
    "Beth Pardilla",
    "Lynette Pil",
    "Sultane Cosaj"
   ]
  },
  {
   "result": "home",
   "week": 5,
   "home": "Montville",
   "away": "PKLD",
   "time": "2026-09-27T15:00:00",
   "complete": true,
   "homePoints": 645,
   "awayPoints": 483,
   "homeGW": 25,
   "awayGW": 7,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Theresa Corderi",
      "Ly Kim"
     ],
     "a": [
      "Nancy Luyando",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Joanne Rim",
      "Vilayvanh Sysounthone"
     ],
     "a": [
      "Paula Cushing",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Sarah Law",
      "Ronnie Kostak"
     ],
     "a": [
      "Stephanie Ho",
      "Esther Yoon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "San Yang",
      "Debi Mcdonald"
     ],
     "a": [
      "Jasmine Ho",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Marie Chen",
      "Kumi Dalton"
     ],
     "a": [
      "Olga Turova",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Theresa Corderi",
      "Debi Mcdonald"
     ],
     "a": [
      "Nancy Luyando",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Sarah Law",
      "Joanne Rim"
     ],
     "a": [
      "Esther Yoon",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Vilayvanh Sysounthone",
      "Ronnie Kostak"
     ],
     "a": [
      "Jasmine Ho",
      "Stephanie Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Ly Kim",
      "Marie Chen"
     ],
     "a": [
      "Kayla Gipson",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kumi Dalton",
      "Debi Mcdonald"
     ],
     "a": [
      "Marina Volpe",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Vilayvanh Sysounthone",
      "San Yang"
     ],
     "a": [
      "Esther Yoon",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ronnie Kostak",
      "Maria Borges"
     ],
     "a": [
      "Paula Cushing",
      "Stephanie Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Joanne Rim",
      "Debi Mcdonald"
     ],
     "a": [
      "Nancy Luyando",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "San Yang",
      "Ly Kim"
     ],
     "a": [
      "Marina Volpe",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marie Chen",
      "Theresa Corderi"
     ],
     "a": [
      "Paula Cushing",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Sarah Law",
      "Ronnie Kostak"
     ],
     "a": [
      "Stephanie Ho",
      "Esther Yoon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Theresa Corderi",
      "Ly Kim"
     ],
     "a": [
      "Marina Berger",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "San Yang",
      "Maria Borges"
     ],
     "a": [
      "Jasmine Ho",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Joanne Rim",
      "Marie Chen"
     ],
     "a": [
      "Esther Yoon",
      "Nancy Luyando"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sarah Law",
      "Kumi Dalton"
     ],
     "a": [
      "Paula Cushing",
      "Stephanie Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ly Kim",
      "Maria Borges"
     ],
     "a": [
      "Olga Turova",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "San Yang",
      "Debi Mcdonald"
     ],
     "a": [
      "Nancy Luyando",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Joanne Rim",
      "Ronnie Kostak"
     ],
     "a": [
      "Paula Cushing",
      "Esther Yoon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Vilayvanh Sysounthone",
      "Kumi Dalton"
     ],
     "a": [
      "Stephanie Ho",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Marie Chen",
      "Theresa Corderi"
     ],
     "a": [
      "Olga Turova",
      "Nancy Luyando"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Debi Mcdonald",
      "Maria Borges"
     ],
     "a": [
      "Marina Volpe",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ronnie Kostak",
      "Vilayvanh Sysounthone"
     ],
     "a": [
      "Jasmine Ho",
      "Esther Yoon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Sarah Law",
      "Kumi Dalton"
     ],
     "a": [
      "Marina Berger",
      "Stephanie Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "San Yang",
      "Ly Kim"
     ],
     "a": [
      "Kayla Gipson",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Marie Chen",
      "Ronnie Kostak"
     ],
     "a": [
      "Paula Cushing",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Sarah Law",
      "Joanne Rim"
     ],
     "a": [
      "Esther Yoon",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Vilayvanh Sysounthone",
      "Kumi Dalton"
     ],
     "a": [
      "Stephanie Ho",
      "Marina Volpe"
     ]
    }
   ],
   "subs": [
    "Esther Yoon",
    "Stephanie Ho",
    "Nancy Luyando"
   ]
  },
  {
   "result": "home",
   "week": 5,
   "home": "Flemington Blue",
   "away": "Life Time Red Bank",
   "time": "2026-09-27T16:00:00",
   "complete": true,
   "homePoints": 685,
   "awayPoints": 645,
   "homeGW": 23,
   "awayGW": 9,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Karen Waldon",
      "Nancy Cook"
     ],
     "a": [
      "Kathy Baker",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kelly Bowers",
      "Monika Torbus"
     ],
     "a": [
      "Brittany Messing",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jo Marie Holzhammer",
      "Christine Ziegler"
     ],
     "a": [
      "Marian Kingston",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Johanna Kreilick",
      "Mary Brashier"
     ],
     "a": [
      "Rachel Levkov",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Mary Brashier",
      "Kelly Bowers"
     ],
     "a": [
      "Gina Faccone",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Johanna Kreilick",
      "Monika Torbus"
     ],
     "a": [
      "Brittany Messing",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Nancy Cook",
      "Peggy Matzen"
     ],
     "a": [
      "Caroline Kinlin",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Jo Marie Holzhammer",
      "Christine Ziegler"
     ],
     "a": [
      "Kathy Baker",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kelly Bowers",
      "Peggy Matzen"
     ],
     "a": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Mary Brashier",
      "Christine Ziegler"
     ],
     "a": [
      "Kathleen Nitti",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Monika Torbus",
      "Jo Marie Holzhammer"
     ],
     "a": [
      "Brittany Messing",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Karen Waldon",
      "Johanna Kreilick"
     ],
     "a": [
      "Rachel Levkov",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Karen Waldon",
      "Nancy Cook"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jo Marie Holzhammer",
      "Monika Torbus"
     ],
     "a": [
      "Marian Kingston",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Peggy Matzen",
      "Mary Brashier"
     ],
     "a": [
      "Brittany Messing",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kelly Bowers",
      "Johanna Kreilick"
     ],
     "a": [
      "Gina Faccone",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Mary Brashier",
      "Christine Ziegler"
     ],
     "a": [
      "Kathy Baker",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Kelly Bowers",
      "Karen Waldon"
     ],
     "a": [
      "Gina Faccone",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Monika Torbus",
      "Peggy Matzen"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Johanna Kreilick",
      "Nancy Cook"
     ],
     "a": [
      "Rachel Levkov",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Johanna Kreilick",
      "Peggy Matzen"
     ],
     "a": [
      "Rachel Levkov",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jo Marie Holzhammer",
      "Karen Waldon"
     ],
     "a": [
      "Caroline Kinlin",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Monika Torbus",
      "Christine Ziegler"
     ],
     "a": [
      "Brittany Messing",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Mary Brashier",
      "Nancy Cook"
     ],
     "a": [
      "Gina Faccone",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 28,
     "h": [
      "Monika Torbus",
      "Kelly Bowers"
     ],
     "a": [
      "Kathleen Nitti",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Johanna Kreilick",
      "Karen Waldon"
     ],
     "a": [
      "Rachel Levkov",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Christine Ziegler",
      "Nancy Cook"
     ],
     "a": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Mary Brashier",
      "Jo Marie Holzhammer"
     ],
     "a": [
      "Marian Kingston",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Johanna Kreilick",
      "Peggy Matzen"
     ],
     "a": [
      "Rachel Levkov",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Karen Waldon",
      "Mary Brashier"
     ],
     "a": [
      "Kathleen Nitti",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Monika Torbus",
      "Christine Ziegler"
     ],
     "a": [
      "Gina Faccone",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 28,
     "h": [
      "Kelly Bowers",
      "Nancy Cook"
     ],
     "a": [
      "Brittany Messing",
      "Marian Kingston"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 5,
   "home": "Flemington Green",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2026-09-27T16:00:00",
   "complete": true,
   "homePoints": 641,
   "awayPoints": 528,
   "homeGW": 24,
   "awayGW": 8,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jeannine Calhoun",
      "Elizabeth Biehl"
     ],
     "a": [
      "Deborah Muschio",
      "Virginia Kenny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Julia Hollman",
      "Janice Aliberti"
     ],
     "a": [
      "Amy Wondrack",
      "Donna Finn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Tammy Dragon",
      "Grace Brennan"
     ],
     "a": [
      "Karen Kelly",
      "Jenny Miller"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Laura Govan",
      "Diane Bracco"
     ],
     "a": [
      "Kimberley Levins",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Julia Hollman",
      "Janice Aliberti"
     ],
     "a": [
      "Karen Kelly",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Tammy Dragon",
      "Laura Govan"
     ],
     "a": [
      "Kimberley Levins",
      "Jenny Miller"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jeannine Calhoun",
      "Diane Bracco"
     ],
     "a": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Elizabeth Biehl",
      "Marianne Rosato"
     ],
     "a": [
      "Virginia Kenny",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Tammy Dragon",
      "Laura Govan"
     ],
     "a": [
      "Deborah Muschio",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Julia Hollman",
      "Diane Bracco"
     ],
     "a": [
      "Amy Wondrack",
      "Donna Finn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Elizabeth Biehl",
      "Jeannine Calhoun"
     ],
     "a": [
      "Virginia Kenny",
      "Susana Palumbo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Janice Aliberti",
      "Grace Brennan"
     ],
     "a": [
      "Karyn Jarmer",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Julia Hollman",
      "Jeannine Calhoun"
     ],
     "a": [
      "Deborah Muschio",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Janice Aliberti",
      "Elizabeth Biehl"
     ],
     "a": [
      "Karen Kelly",
      "Jenny Miller"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Grace Brennan",
      "Diane Bracco"
     ],
     "a": [
      "Karyn Jarmer",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Laura Govan",
      "Marianne Rosato"
     ],
     "a": [
      "Melissa Mcconnell",
      "Susana Palumbo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Laura Govan",
      "Grace Brennan"
     ],
     "a": [
      "Amy Wondrack",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Julia Hollman",
      "Jeannine Calhoun"
     ],
     "a": [
      "Kimberley Levins",
      "Karen Kelly"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Diane Bracco",
      "Elizabeth Biehl"
     ],
     "a": [
      "Melissa Mcconnell",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Tammy Dragon",
      "Marianne Rosato"
     ],
     "a": [
      "Kathleen Lynch",
      "Donna Finn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jeannine Calhoun",
      "Tammy Dragon"
     ],
     "a": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Grace Brennan",
      "Elizabeth Biehl"
     ],
     "a": [
      "Deborah Muschio",
      "Susana Palumbo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Laura Govan",
      "Janice Aliberti"
     ],
     "a": [
      "Karen Kelly",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Diane Bracco",
      "Julia Hollman"
     ],
     "a": [
      "Virginia Kenny",
      "Jenny Miller"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Elizabeth Biehl",
      "Julia Hollman"
     ],
     "a": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Jeannine Calhoun",
      "Tammy Dragon"
     ],
     "a": [
      "Deborah Muschio",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Janice Aliberti",
      "Laura Govan"
     ],
     "a": [
      "Susana Palumbo",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Marianne Rosato",
      "Diane Bracco"
     ],
     "a": [
      "Jenny Miller",
      "Donna Finn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Laura Govan",
      "Elizabeth Biehl"
     ],
     "a": [
      "Deborah Muschio",
      "Amy Wondrack"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jeannine Calhoun",
      "Diane Bracco"
     ],
     "a": [
      "Kimberley Levins",
      "Karen Kelly"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Julia Hollman",
      "Tammy Dragon"
     ],
     "a": [
      "Susana Palumbo",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Janice Aliberti",
      "Marianne Rosato"
     ],
     "a": [
      "Virginia Kenny",
      "Donna Finn"
     ]
    }
   ],
   "subs": [
    "Karen Kelly",
    "Laura Govan",
    "Jenny Miller"
   ]
  },
  {
   "result": "home",
   "week": 6,
   "home": "PKLD",
   "away": "Premiere",
   "time": "2026-10-01T11:00:00",
   "complete": true,
   "homePoints": 674,
   "awayPoints": 374,
   "homeGW": 32,
   "awayGW": 0,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Paula Cushing",
      "Marina Berger"
     ],
     "a": [
      "Roe Palermo",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Linda Johns",
      "Jasmine Ho"
     ],
     "a": [
      "Suzanne Leon",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Marina Volpe",
      "Olga Kim"
     ],
     "a": [
      "Sally Sitro",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Linda Seemann",
      "Kayla Gipson"
     ],
     "a": [
      "Christine Pisapia",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jasmine Ho",
      "Kayla Gipson"
     ],
     "a": [
      "Roe Palermo",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Linda Johns",
      "Linda Seemann"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Marina Volpe",
      "Marina Berger"
     ],
     "a": [
      "Sally Sitro",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Paula Cushing",
      "Olga Kim"
     ],
     "a": [
      "Christine Pisapia",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Paula Cushing",
      "Jasmine Ho"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Linda Seemann",
      "Marina Berger"
     ],
     "a": [
      "Suzanne Leon",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Marina Volpe",
      "Linda Johns"
     ],
     "a": [
      "Sally Sitro",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Olga Kim",
      "Kayla Gipson"
     ],
     "a": [
      "Christine Pisapia",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Olga Kim",
      "Linda Seemann"
     ],
     "a": [
      "Roe Palermo",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Marina Volpe",
      "Marina Berger"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Linda Johns",
      "Jasmine Ho"
     ],
     "a": [
      "Suzanne Leon",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Paula Cushing",
      "Kayla Gipson"
     ],
     "a": [
      "Christine Pisapia",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Olga Kim",
      "Linda Johns"
     ],
     "a": [
      "Roe Palermo",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Linda Seemann",
      "Kayla Gipson"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Paula Cushing",
      "Marina Berger"
     ],
     "a": [
      "Suzanne Leon",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Marina Volpe",
      "Jasmine Ho"
     ],
     "a": [
      "Linda Iacono",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kayla Gipson",
      "Linda Johns"
     ],
     "a": [
      "Roe Palermo",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Jasmine Ho",
      "Marina Berger"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Linda Seemann",
      "Paula Cushing"
     ],
     "a": [
      "Suzanne Leon",
      "Christine Pisapia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Marina Volpe",
      "Olga Kim"
     ],
     "a": [
      "Linda Iacono",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Olga Kim",
      "Linda Johns"
     ],
     "a": [
      "Roe Palermo",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Marina Volpe",
      "Kayla Gipson"
     ],
     "a": [
      "Linda Iacono",
      "Christine Pisapia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Linda Seemann",
      "Marina Berger"
     ],
     "a": [
      "Sally Sitro",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 4,
     "h": [
      "Paula Cushing",
      "Jasmine Ho"
     ],
     "a": [
      "Karen Pisano",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Olga Kim",
      "Linda Seemann"
     ],
     "a": [
      "Roe Palermo",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Marina Berger",
      "Linda Johns"
     ],
     "a": [
      "Suzanne Leon",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Paula Cushing",
      "Marina Volpe"
     ],
     "a": [
      "Linda Iacono",
      "Christine Pisapia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Kayla Gipson",
      "Jasmine Ho"
     ],
     "a": [
      "Karen Pisano",
      "Denise Bonagura"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 6,
   "home": "Flemington Blue",
   "away": "Montville",
   "time": "2026-10-01T11:00:00",
   "complete": true,
   "homePoints": 642,
   "awayPoints": 581,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Christine Ziegler",
      "Kelly Bowers"
     ],
     "a": [
      "Jess Cox",
      "Vilayvanh Sysounthone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Monika Torbus",
      "Karen Waldon"
     ],
     "a": [
      "Rachel Baluyot",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Mary Brashier",
      "Nancy Cook"
     ],
     "a": [
      "Debi Mcdonald",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Meghan Klein",
      "Jessica Wormeck"
     ],
     "a": [
      "Hope Lo",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Mary Brashier",
      "Holly Ferguson"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Monika Torbus",
      "Karen Waldon"
     ],
     "a": [
      "Janine Thompson",
      "Rachel Baluyot"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Meghan Klein",
      "Jessica Wormeck"
     ],
     "a": [
      "Joanne Rim",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kelly Bowers",
      "Christine Ziegler"
     ],
     "a": [
      "Hope Lo",
      "Vera Wong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Mary Brashier",
      "Meghan Klein"
     ],
     "a": [
      "Janine Thompson",
      "Vilayvanh Sysounthone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jessica Wormeck",
      "Kelly Bowers"
     ],
     "a": [
      "Jess Cox",
      "Cheryl Brodsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Monika Torbus",
      "Holly Ferguson"
     ],
     "a": [
      "Angie Ratkowitz",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Karen Waldon",
      "Nancy Cook"
     ],
     "a": [
      "Ly Kim",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Monika Torbus",
      "Meghan Klein"
     ],
     "a": [
      "Joanne Rim",
      "Cheryl Brodsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Mary Brashier",
      "Christine Ziegler"
     ],
     "a": [
      "Rachel Baluyot",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Holly Ferguson",
      "Nancy Cook"
     ],
     "a": [
      "Ly Kim",
      "Angie Ratkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jessica Wormeck",
      "Kelly Bowers"
     ],
     "a": [
      "Kumi Dalton",
      "Hope Lo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Mary Brashier",
      "Jessica Wormeck"
     ],
     "a": [
      "Joanne Rim",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Meghan Klein",
      "Karen Waldon"
     ],
     "a": [
      "Hope Lo",
      "Rachel Baluyot"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Holly Ferguson",
      "Nancy Cook"
     ],
     "a": [
      "Janine Thompson",
      "Vera Wong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Christine Ziegler",
      "Monika Torbus"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Kelly Bowers",
      "Mary Brashier"
     ],
     "a": [
      "Joanne Rim",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Meghan Klein",
      "Nancy Cook"
     ],
     "a": [
      "Hope Lo",
      "Rachel Baluyot"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Holly Ferguson",
      "Karen Waldon"
     ],
     "a": [
      "Angie Ratkowitz",
      "Vera Wong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Monika Torbus",
      "Christine Ziegler"
     ],
     "a": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Mary Brashier",
      "Monika Torbus"
     ],
     "a": [
      "Jess Cox",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Karen Waldon",
      "Nancy Cook"
     ],
     "a": [
      "Janine Thompson",
      "Vera Wong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Holly Ferguson",
      "Christine Ziegler"
     ],
     "a": [
      "Ly Kim",
      "Angie Ratkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Kelly Bowers",
      "Meghan Klein"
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
     "as": 19,
     "h": [
      "Mary Brashier",
      "Karen Waldon"
     ],
     "a": [
      "Joanne Rim",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Meghan Klein",
      "Kelly Bowers"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Holly Ferguson",
      "Christine Ziegler"
     ],
     "a": [
      "Angie Ratkowitz",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Monika Torbus",
      "Nancy Cook"
     ],
     "a": [
      "Ly Kim",
      "Cheryl Brodsky"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 6,
   "home": "Life Time Red Bank",
   "away": "Flemington Green",
   "time": "2026-10-01T11:30:00",
   "complete": true,
   "homePoints": 561,
   "awayPoints": 604,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gina Faccone",
      "Rachel Levkov"
     ],
     "a": [
      "Tammy Dragon",
      "Janice Aliberti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kathy Baker",
      "Kathleen Nitti"
     ],
     "a": [
      "Marianne Rosato",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Donna Facconerusin",
      "Brittany Messing"
     ],
     "a": [
      "Elizabeth Biehl",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Sara Hylan",
      "Marian Kingston"
     ],
     "a": [
      "Jamie Levin",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Jerzie-Ann Coppola",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Julia Hollman",
      "Janice Aliberti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Brittany Messing",
      "Kathleen Nitti"
     ],
     "a": [
      "Elizabeth Biehl",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Gina Faccone",
      "Rachel Levkov"
     ],
     "a": [
      "Tammy Dragon",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kathy Baker",
      "Marian Kingston"
     ],
     "a": [
      "Diane Bracco",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Donna Facconerusin",
      "Sara Hylan"
     ],
     "a": [
      "Julia Hollman",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Brittany Messing",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Elizabeth Biehl",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jerzie-Ann Coppola",
      "Kathleen Nitti"
     ],
     "a": [
      "Marianne Rosato",
      "Janice Aliberti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kathy Baker",
      "Gina Faccone"
     ],
     "a": [
      "Jeannine Calhoun",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sara Hylan",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Jeannine Calhoun",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Jerzie-Ann Coppola",
      "Donna Facconerusin"
     ],
     "a": [
      "Tammy Dragon",
      "Janice Aliberti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kathy Baker",
      "Kathleen Nitti"
     ],
     "a": [
      "Diane Bracco",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Marian Kingston",
      "Rachel Levkov"
     ],
     "a": [
      "Elizabeth Biehl",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Brittany Messing",
      "Kathleen Nitti"
     ],
     "a": [
      "Jeannine Calhoun",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Donna Facconerusin",
      "Sara Hylan"
     ],
     "a": [
      "Jamie Levin",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jerzie-Ann Coppola",
      "Gina Faccone"
     ],
     "a": [
      "Sheila Curran",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Marian Kingston",
      "Rachel Levkov"
     ],
     "a": [
      "Tammy Dragon",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Marian Kingston",
      "Brittany Messing"
     ],
     "a": [
      "Tammy Dragon",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kathy Baker",
      "Gina Faccone"
     ],
     "a": [
      "Janice Aliberti",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jerzie-Ann Coppola",
      "Sara Hylan"
     ],
     "a": [
      "Jeannine Calhoun",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Rachel Levkov",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Julia Hollman",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jerzie-Ann Coppola",
      "Donna Facconerusin"
     ],
     "a": [
      "Janice Aliberti",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Brittany Messing",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Julia Hollman",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kathy Baker",
      "Rachel Levkov"
     ],
     "a": [
      "Marianne Rosato",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Gina Faccone",
      "Kathleen Nitti"
     ],
     "a": [
      "Sheila Curran",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kathy Baker",
      "Rachel Levkov"
     ],
     "a": [
      "Janice Aliberti",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Gina Faccone",
      "Brittany Messing"
     ],
     "a": [
      "Julia Hollman",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Jerzie-Ann Coppola",
      "Sara Hylan"
     ],
     "a": [
      "Tammy Dragon",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 3,
     "h": [
      "Kathleen Nitti",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Diane Bracco",
      "Marianne Rosato"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 6,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Picklr Newtown",
   "time": "2026-10-01T12:00:00",
   "complete": true,
   "homePoints": 658,
   "awayPoints": 562,
   "homeGW": 24,
   "awayGW": 8,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Shanasia Bagnol",
      "Tina Cros"
     ],
     "a": [
      "Rachel Mcgowan",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Kimberley Levins",
      "Melissa Mcconnell"
     ],
     "a": [
      "Virginie Boutin",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jeanmarie Farkouh",
      "Darragh Odonnell"
     ],
     "a": [
      "Pam Mcdannell",
      "Sharon Fang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Virginia Kenny",
      "Wendi Wolanske"
     ],
     "a": [
      "Jacqueline Hillgrube",
      "Jodi De Waal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jeanmarie Farkouh",
      "Virginia Kenny"
     ],
     "a": [
      "Virginie Boutin",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Amy Wondrack",
      "Sally Webb"
     ],
     "a": [
      "Rachel Mcgowan",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Shanasia Bagnol",
      "Karyn Jarmer"
     ],
     "a": [
      "Holli Lish",
      "Jodi De Waal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Susana Palumbo",
      "Wendi Wolanske"
     ],
     "a": [
      "Pam Mcdannell",
      "Sharon Fang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Melissa Mcconnell",
      "Kimberley Levins"
     ],
     "a": [
      "Lori Wild",
      "Rachel Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Amy Wondrack",
      "Tina Cros"
     ],
     "a": [
      "Sulyn Kulick",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Sally Webb",
      "Darragh Odonnell"
     ],
     "a": [
      "Pam Mcdannell",
      "Jodi De Waal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Susana Palumbo",
      "Shanasia Bagnol"
     ],
     "a": [
      "Jacqueline Hillgrube",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Shanasia Bagnol",
      "Kimberley Levins"
     ],
     "a": [
      "Virginie Boutin",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Amy Wondrack",
      "Virginia Kenny"
     ],
     "a": [
      "Rachel Mcgowan",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sally Webb",
      "Karyn Jarmer"
     ],
     "a": [
      "Holli Lish",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jeanmarie Farkouh",
      "Wendi Wolanske"
     ],
     "a": [
      "Jodi De Waal",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Susana Palumbo",
      "Tina Cros"
     ],
     "a": [
      "Lori Wild",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Sally Webb",
      "Kimberley Levins"
     ],
     "a": [
      "Rachel Mcgowan",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Amy Wondrack",
      "Melissa Mcconnell"
     ],
     "a": [
      "Virginie Boutin",
      "Jodi De Waal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Wendi Wolanske",
      "Darragh Odonnell"
     ],
     "a": [
      "Jacqueline Hillgrube",
      "Sharon Fang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Shanasia Bagnol",
      "Sally Webb"
     ],
     "a": [
      "Rachel Mcgowan",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kimberley Levins",
      "Susana Palumbo"
     ],
     "a": [
      "Pam Mcdannell",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ],
     "a": [
      "Jacqueline Hillgrube",
      "Jodi De Waal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Jeanmarie Farkouh",
      "Virginia Kenny"
     ],
     "a": [
      "Sharon Fang",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Karyn Jarmer",
      "Susana Palumbo"
     ],
     "a": [
      "Jodi De Waal",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Tina Cros",
      "Kimberley Levins"
     ],
     "a": [
      "Virginie Boutin",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Amy Wondrack",
      "Sally Webb"
     ],
     "a": [
      "Rachel Mcgowan",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Wendi Wolanske",
      "Darragh Odonnell"
     ],
     "a": [
      "Sharon Fang",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Shanasia Bagnol",
      "Amy Wondrack"
     ],
     "a": [
      "Virginie Boutin",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Virginia Kenny",
      "Darragh Odonnell"
     ],
     "a": [
      "Lori Wild",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Tina Cros",
      "Jeanmarie Farkouh"
     ],
     "a": [
      "Rachel Mcgowan",
      "Jodi De Waal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Melissa Mcconnell",
      "Karyn Jarmer"
     ],
     "a": [
      "Holli Lish",
      "Sharon Fang"
     ]
    }
   ],
   "subs": [
    "Jodi De Waal",
    "Sharon Fang"
   ]
  },
  {
   "result": "home",
   "week": 6,
   "home": "Pickleball Lehigh Valley",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-10-01T12:00:00",
   "complete": true,
   "homePoints": 425,
   "awayPoints": 473,
   "homeGW": 8,
   "awayGW": 16,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Charlie Trapasso",
      "Jean Dalstad"
     ],
     "a": [
      "Kara Chubrik",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ghada Abraham",
      "Jenna Haas"
     ],
     "a": [
      "Sherry Sili",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Kathleen Rex",
      "Sandy Hess"
     ],
     "a": [
      "Rani Borusu",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Trena Hahn"
     ],
     "a": [
      "Rani Borusu",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Nami Huang",
      "Mary Marger"
     ],
     "a": [
      "Kara Chubrik",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Lynn Hauth",
      "Sandy Hess"
     ],
     "a": [
      "Sherry Sili",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Darlene Fusco",
      "Nami Huang"
     ],
     "a": [
      "Rani Borusu",
      "Sherry Sili"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Charlie Trapasso",
      "Trena Hahn"
     ],
     "a": [
      "Kara Chubrik",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Lynn Hauth",
      "Mary Marger"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kathleen Rex",
      "Darlene Fusco"
     ],
     "a": [
      "Rani Borusu",
      "Sherry Sili"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Nami Huang",
      "Jenna Haas"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Christine Steigerwalt",
      "Lynn Hauth"
     ],
     "a": [
      "Kara Chubrik",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Nami Huang"
     ],
     "a": [
      "Rani Borusu",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jean Dalstad",
      "Christine Steigerwalt"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Sherry Sili"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Mary Marger",
      "Charlie Trapasso"
     ],
     "a": [
      "Kara Chubrik",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Christine Steigerwalt",
      "Charlie Trapasso"
     ],
     "a": [
      "Rani Borusu",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Darlene Fusco",
      "Trena Hahn"
     ],
     "a": [
      "Lynne Silber",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kathleen Rex",
      "Jenna Haas"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Sherry Sili"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Trena Hahn"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Jean Dalstad",
      "Mary Marger"
     ],
     "a": [
      "Rani Borusu",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lynn Hauth",
      "Sandy Hess"
     ],
     "a": [
      "Lynne Silber",
      "Sherry Sili"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Christine Steigerwalt",
      "Darlene Fusco"
     ],
     "a": [
      "Rani Borusu",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jenna Haas",
      "Jean Dalstad"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Kathleen Rex",
      "Sandy Hess"
     ],
     "a": [
      "Lynne Silber",
      "Sherry Sili"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 7,
   "home": "Flemington Blue",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-10-08T11:00:00",
   "complete": true,
   "homePoints": 631,
   "awayPoints": 570,
   "homeGW": 22,
   "awayGW": 10,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jessica Wormeck",
      "Meghan Klein"
     ],
     "a": [
      "Sushma Rayapudi",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Jo Marie Holzhammer",
      "Holly Ferguson"
     ],
     "a": [
      "Kim Allaga",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kelly Bowers",
      "Monika Torbus"
     ],
     "a": [
      "Eileen Clark",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Karen Waldon",
      "Peggy Matzen"
     ],
     "a": [
      "Lynne Silber",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Monika Torbus",
      "Kelly Bowers"
     ],
     "a": [
      "Sushma Rayapudi",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jessica Wormeck",
      "Meghan Klein"
     ],
     "a": [
      "Kim Allaga",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Holly Ferguson",
      "Jo Marie Holzhammer"
     ],
     "a": [
      "Eileen Clark",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Karen Waldon",
      "Maureen Dazzo"
     ],
     "a": [
      "Lynne Silber",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jo Marie Holzhammer",
      "Karen Waldon"
     ],
     "a": [
      "Sushma Rayapudi",
      "Kim Allaga"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jessica Wormeck",
      "Kelly Bowers"
     ],
     "a": [
      "Rani Borusu",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Meghan Klein",
      "Maureen Dazzo"
     ],
     "a": [
      "Kara Chubrik",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Monika Torbus",
      "Peggy Matzen"
     ],
     "a": [
      "Eileen Clark",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Maureen Dazzo",
      "Meghan Klein"
     ],
     "a": [
      "Sushma Rayapudi",
      "Kim Allaga"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jo Marie Holzhammer",
      "Karen Waldon"
     ],
     "a": [
      "Rani Borusu",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kelly Bowers",
      "Holly Ferguson"
     ],
     "a": [
      "Kara Chubrik",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Monika Torbus",
      "Peggy Matzen"
     ],
     "a": [
      "Eileen Clark",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kelly Bowers",
      "Jo Marie Holzhammer"
     ],
     "a": [
      "Sushma Rayapudi",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Karen Waldon",
      "Meghan Klein"
     ],
     "a": [
      "Rani Borusu",
      "Kim Allaga"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Peggy Matzen",
      "Maureen Dazzo"
     ],
     "a": [
      "Kara Chubrik",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Holly Ferguson",
      "Jessica Wormeck"
     ],
     "a": [
      "Lynne Silber",
      "Eileen Clark"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Meghan Klein",
      "Karen Waldon"
     ],
     "a": [
      "Sushma Rayapudi",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Monika Torbus",
      "Jessica Wormeck"
     ],
     "a": [
      "Rani Borusu",
      "Kim Allaga"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Holly Ferguson",
      "Peggy Matzen"
     ],
     "a": [
      "Kara Chubrik",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jo Marie Holzhammer",
      "Kelly Bowers"
     ],
     "a": [
      "Lynne Silber",
      "Eileen Clark"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Maureen Dazzo",
      "Kelly Bowers"
     ],
     "a": [
      "Nikki Nigro",
      "Eileen Clark"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Jessica Wormeck",
      "Peggy Matzen"
     ],
     "a": [
      "Kim Allaga",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Monika Torbus",
      "Jo Marie Holzhammer"
     ],
     "a": [
      "Sushma Rayapudi",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Holly Ferguson",
      "Karen Waldon"
     ],
     "a": [
      "Rani Borusu",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Maureen Dazzo",
      "Jessica Wormeck"
     ],
     "a": [
      "Nikki Nigro",
      "Eileen Clark"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Peggy Matzen",
      "Karen Waldon"
     ],
     "a": [
      "Kim Allaga",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Monika Torbus",
      "Meghan Klein"
     ],
     "a": [
      "Sushma Rayapudi",
      "Lynne Silber"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Holly Ferguson",
      "Kelly Bowers"
     ],
     "a": [
      "Rani Borusu",
      "Kara Chubrik"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 7,
   "home": "Pickleball Lehigh Valley",
   "away": "Flemington Green",
   "time": "2026-10-08T12:00:00",
   "complete": true,
   "homePoints": 528,
   "awayPoints": 671,
   "homeGW": 3,
   "awayGW": 29,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Jenna Haas"
     ],
     "a": [
      "Lynda Levan",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Christine Steigerwalt",
      "Darlene Fusco"
     ],
     "a": [
      "Diane Bracco",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Susan Hughes",
      "Trena Hahn"
     ],
     "a": [
      "Jamie Levin",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jean Dalstad",
      "Mary Marger"
     ],
     "a": [
      "Sheila Curran",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Nami Huang",
      "Trena Hahn"
     ],
     "a": [
      "Elizabeth Biehl",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jean Dalstad",
      "Denise Stevens"
     ],
     "a": [
      "Marianne Rosato",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Kathleen Rex",
      "Jenna Haas"
     ],
     "a": [
      "Jamie Levin",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Darlene Fusco",
      "Maureen Murphy"
     ],
     "a": [
      "Annette Marsh",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Denise Stevens",
      "Mary Marger"
     ],
     "a": [
      "Julia Hollman",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Christine Steigerwalt",
      "Kathleen Rex"
     ],
     "a": [
      "Elizabeth Biehl",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Nami Huang",
      "Ghada Abraham"
     ],
     "a": [
      "Diane Bracco",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Susan Hughes",
      "Maureen Murphy"
     ],
     "a": [
      "Tammy Dragon",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Christine Steigerwalt",
      "Nami Huang"
     ],
     "a": [
      "Lynda Levan",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jean Dalstad",
      "Trena Hahn"
     ],
     "a": [
      "Tammy Dragon",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Kathleen Rex",
      "Darlene Fusco"
     ],
     "a": [
      "Julia Hollman",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Jenna Haas",
      "Maureen Murphy"
     ],
     "a": [
      "Diane Bracco",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jean Dalstad",
      "Denise Stevens"
     ],
     "a": [
      "Sheila Curran",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Darlene Fusco"
     ],
     "a": [
      "Diane Bracco",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Jenna Haas",
      "Trena Hahn"
     ],
     "a": [
      "Elizabeth Biehl",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Mary Marger",
      "Kathleen Rex"
     ],
     "a": [
      "Marianne Rosato",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Nami Huang"
     ],
     "a": [
      "Julia Hollman",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Susan Hughes",
      "Trena Hahn"
     ],
     "a": [
      "Lynda Levan",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Mary Marger",
      "Kathleen Rex"
     ],
     "a": [
      "Diane Bracco",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Christine Steigerwalt",
      "Jean Dalstad"
     ],
     "a": [
      "Sheila Curran",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Christine Steigerwalt",
      "Darlene Fusco"
     ],
     "a": [
      "Annette Marsh",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Susan Hughes",
      "Maureen Murphy"
     ],
     "a": [
      "Jamie Levin",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Trena Hahn",
      "Denise Stevens"
     ],
     "a": [
      "Marianne Rosato",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jean Dalstad",
      "Mary Marger"
     ],
     "a": [
      "Lynda Levan",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Denise Stevens",
      "Mary Marger"
     ],
     "a": [
      "Lynda Levan",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Kathleen Rex",
      "Maureen Murphy"
     ],
     "a": [
      "Julia Hollman",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Ghada Abraham",
      "Jenna Haas"
     ],
     "a": [
      "Marianne Rosato",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Susan Hughes",
      "Nami Huang"
     ],
     "a": [
      "Diane Bracco",
      "Sheila Curran"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 7,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "PKLD",
   "time": "2026-10-08T12:00:00",
   "complete": true,
   "homePoints": 672,
   "awayPoints": 482,
   "homeGW": 30,
   "awayGW": 2,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Amy Wondrack",
      "Donna Finn"
     ],
     "a": [
      "Kayla Gipson",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sally Webb",
      "Sara Mizrahi"
     ],
     "a": [
      "Marina Berger",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Jeanmarie Farkouh",
      "Corinne Palma"
     ],
     "a": [
      "Marina Volpe",
      "Olga Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Tina Cros",
      "Kimberley Levins"
     ],
     "a": [
      "Linda Seemann",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Tina Cros",
      "Jeanmarie Farkouh"
     ],
     "a": [
      "Jasmine Ho",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Virginia Kenny",
      "Wendi Wolanske"
     ],
     "a": [
      "Linda Johns",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ],
     "a": [
      "Marina Volpe",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Deborah Muschio",
      "Sara Mizrahi"
     ],
     "a": [
      "Olga Kim",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sally Webb",
      "Kimberley Levins"
     ],
     "a": [
      "Paula Cushing",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Deborah Muschio",
      "Corinne Palma"
     ],
     "a": [
      "Maureen Bruno",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Virginia Kenny",
      "Kathleen Lynch"
     ],
     "a": [
      "Linda Seemann",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sara Mizrahi",
      "Donna Finn"
     ],
     "a": [
      "Olga Kim",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Sara Mizrahi",
      "Kimberley Levins"
     ],
     "a": [
      "Olga Kim",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Sally Webb",
      "Wendi Wolanske"
     ],
     "a": [
      "Marina Volpe",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jeanmarie Farkouh",
      "Donna Finn"
     ],
     "a": [
      "Linda Johns",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Amy Wondrack",
      "Tina Cros"
     ],
     "a": [
      "Paula Cushing",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Tina Cros",
      "Corinne Palma"
     ],
     "a": [
      "Maureen Bruno",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ],
     "a": [
      "Linda Seemann",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Sally Webb",
      "Sara Mizrahi"
     ],
     "a": [
      "Marina Berger",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Deborah Muschio",
      "Virginia Kenny"
     ],
     "a": [
      "Marina Volpe",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kathleen Lynch",
      "Donna Finn"
     ],
     "a": [
      "Kayla Gipson",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jeanmarie Farkouh",
      "Wendi Wolanske"
     ],
     "a": [
      "Maureen Bruno",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Sally Webb",
      "Tina Cros"
     ],
     "a": [
      "Linda Seemann",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sara Mizrahi",
      "Kimberley Levins"
     ],
     "a": [
      "Marina Volpe",
      "Olga Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jeanmarie Farkouh",
      "Virginia Kenny"
     ],
     "a": [
      "Olga Kim",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Deborah Muschio",
      "Wendi Wolanske"
     ],
     "a": [
      "Marina Volpe",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kimberley Levins",
      "Corinne Palma"
     ],
     "a": [
      "Linda Seemann",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Sally Webb",
      "Amy Wondrack"
     ],
     "a": [
      "Paula Cushing",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Virginia Kenny",
      "Wendi Wolanske"
     ],
     "a": [
      "Olga Kim",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kathleen Lynch",
      "Donna Finn"
     ],
     "a": [
      "Kayla Gipson",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sally Webb",
      "Amy Wondrack"
     ],
     "a": [
      "Marina Volpe",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Deborah Muschio",
      "Corinne Palma"
     ],
     "a": [
      "Marina Berger",
      "Jasmine Ho"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 7,
   "home": "Picklr Newtown",
   "away": "Life Time Red Bank",
   "time": "2026-10-08T13:00:00",
   "complete": true,
   "homePoints": 593,
   "awayPoints": 622,
   "homeGW": 14,
   "awayGW": 18,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sulyn Kulick",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Caroline Kinlin",
      "Sara Hylan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Virginie Boutin",
      "Pam Mcdannell"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Rachel Mcgowan",
      "Esha Gajjar"
     ],
     "a": [
      "Marian Kingston",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Jacqueline Ho",
      "Lori Wild"
     ],
     "a": [
      "Kathy Baker",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sulyn Kulick",
      "Holli Lish"
     ],
     "a": [
      "Marian Kingston",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Virginie Boutin",
      "Jacqueline Ho"
     ],
     "a": [
      "Gina Faccone",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Rachel Mcgowan",
      "Esha Gajjar"
     ],
     "a": [
      "Kathy Baker",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Lori Wild",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Jackie Coneeny",
      "Sara Hylan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Holli Lish",
      "Suzi French"
     ],
     "a": [
      "Kathy Baker",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Virginie Boutin",
      "Lori Wild"
     ],
     "a": [
      "Kathleen Nitti",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sulyn Kulick",
      "Rachel Mcgowan"
     ],
     "a": [
      "Rachel Levkov",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Sulyn Kulick",
      "Pam Mcdannell"
     ],
     "a": [
      "Donna Facconerusin",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Virginie Boutin"
     ],
     "a": [
      "Rachel Levkov",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Suzi French",
      "Holli Lish"
     ],
     "a": [
      "Jackie Coneeny",
      "Sara Hylan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Lori Wild",
      "Jacqueline Ho"
     ],
     "a": [
      "Gina Faccone",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Rachel Mcgowan",
      "Holli Lish"
     ],
     "a": [
      "Sara Hylan",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Suzi French"
     ],
     "a": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jacqueline Ho",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Gina Faccone",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Esha Gajjar",
      "Lori Wild"
     ],
     "a": [
      "Kathy Baker",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jacqueline Ho",
      "Pam Mcdannell"
     ],
     "a": [
      "Caroline Kinlin",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Rachel Mcgowan",
      "Holli Lish"
     ],
     "a": [
      "Kathy Baker",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Virginie Boutin",
      "Lori Wild"
     ],
     "a": [
      "Gina Faccone",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jacqueline Hillgrube",
      "Suzi French"
     ],
     "a": [
      "Sara Hylan",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Esha Gajjar",
      "Virginie Boutin"
     ],
     "a": [
      "Marian Kingston",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Rachel Mcgowan",
      "Jacqueline Ho"
     ],
     "a": [
      "Rachel Levkov",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Pam Mcdannell",
      "Holli Lish"
     ],
     "a": [
      "Kathleen Nitti",
      "Sara Hylan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jacqueline Hillgrube",
      "Suzi French"
     ],
     "a": [
      "Jackie Coneeny",
      "Donna Facconerusin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Virginie Boutin",
      "Suzi French"
     ],
     "a": [
      "Jackie Coneeny",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Rachel Mcgowan",
      "Jacqueline Ho"
     ],
     "a": [
      "Rachel Levkov",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Lori Wild"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Holli Lish",
      "Esha Gajjar"
     ],
     "a": [
      "Gina Faccone",
      "Kathleen Nitti"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 8,
   "home": "Life Time Red Bank",
   "away": "Pickleball Lehigh Valley",
   "time": "2026-10-15T11:00:00",
   "complete": true,
   "homePoints": 655,
   "awayPoints": 466,
   "homeGW": 29,
   "awayGW": 3,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kathleen Nitti",
      "Kathy Baker"
     ],
     "a": [
      "Ghada Abraham",
      "Nami Huang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gina Faccone",
      "Brittany Messing"
     ],
     "a": [
      "Jenna Haas",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Caroline Kinlin",
      "Nicole Tarallo"
     ],
     "a": [
      "Christine Steigerwalt",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jerzie-Ann Coppola",
      "Rachel Levkov"
     ],
     "a": [
      "Charlie Trapasso",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Rachel Levkov",
      "Gina Faccone"
     ],
     "a": [
      "Christine Steigerwalt",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kathy Baker",
      "Donna Facconerusin"
     ],
     "a": [
      "Kathleen Rex",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kathleen Nitti",
      "Brittany Messing"
     ],
     "a": [
      "Trena Hahn",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Jackie Coneeny",
      "Nicole Tarallo"
     ],
     "a": [
      "Darlene Fusco",
      "Nami Huang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Kathy Baker",
      "Jackie Coneeny"
     ],
     "a": [
      "Maureen Murphy",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kathleen Nitti",
      "Caroline Kinlin"
     ],
     "a": [
      "Sandy Hess",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Brittany Messing",
      "Rachel Levkov"
     ],
     "a": [
      "Kathleen Rex",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jerzie-Ann Coppola",
      "Nicole Tarallo"
     ],
     "a": [
      "Charlie Trapasso",
      "Nami Huang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Donna Facconerusin",
      "Caroline Kinlin"
     ],
     "a": [
      "Ghada Abraham",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gina Faccone",
      "Jackie Coneeny"
     ],
     "a": [
      "Christine Steigerwalt",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kathy Baker",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Kathleen Rex",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kathleen Nitti",
      "Nicole Tarallo"
     ],
     "a": [
      "Maureen Murphy",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Donna Facconerusin",
      "Nicole Tarallo"
     ],
     "a": [
      "Nami Huang",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Brittany Messing",
      "Caroline Kinlin"
     ],
     "a": [
      "Charlie Trapasso",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kathleen Nitti",
      "Gina Faccone"
     ],
     "a": [
      "Kathleen Rex",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Rachel Levkov",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Christine Steigerwalt",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kathy Baker",
      "Caroline Kinlin"
     ],
     "a": [
      "Trena Hahn",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Gina Faccone",
      "Jackie Coneeny"
     ],
     "a": [
      "Nami Huang",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Brittany Messing",
      "Nicole Tarallo"
     ],
     "a": [
      "Sandy Hess",
      "Kathleen Rex"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Rachel Levkov",
      "Donna Facconerusin"
     ],
     "a": [
      "Susan Hughes",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kathy Baker",
      "Jackie Coneeny"
     ],
     "a": [
      "Susan Hughes",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Caroline Kinlin",
      "Rachel Levkov"
     ],
     "a": [
      "Jean Dalstad",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jerzie-Ann Coppola",
      "Kathleen Nitti"
     ],
     "a": [
      "Nami Huang",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Brittany Messing",
      "Gina Faccone"
     ],
     "a": [
      "Sandy Hess",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Brittany Messing",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Jean Dalstad",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Rachel Levkov",
      "Donna Facconerusin"
     ],
     "a": [
      "Christine Steigerwalt",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jackie Coneeny",
      "Nicole Tarallo"
     ],
     "a": [
      "Kathleen Rex",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kathleen Nitti",
      "Kathy Baker"
     ],
     "a": [
      "Jenna Haas",
      "Ghada Abraham"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 8,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "PKLD",
   "time": "2026-10-15T11:00:00",
   "complete": true,
   "homePoints": 602,
   "awayPoints": 624,
   "homeGW": 17,
   "awayGW": 15,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Nikki Nigro"
     ],
     "a": [
      "Kathy Hemphill",
      "Nancy Luyando"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Eileen Clark",
      "Megan Curren"
     ],
     "a": [
      "Marina Volpe",
      "Olga Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Lynne Silber"
     ],
     "a": [
      "Kayla Gipson",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rani Borusu",
      "Sushma Rayapudi"
     ],
     "a": [
      "Marina Berger",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Lynne Silber"
     ],
     "a": [
      "Jasmine Ho",
      "Kathy Hemphill"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Tanyalak Sawangpak",
      "Nikki Nigro"
     ],
     "a": [
      "Linda Johns",
      "Nancy Luyando"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Eileen Clark",
      "Megan Curren"
     ],
     "a": [
      "Marina Volpe",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rani Borusu",
      "Sushma Rayapudi"
     ],
     "a": [
      "Olga Kim",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Megan Curren",
      "Lynne Silber"
     ],
     "a": [
      "Olga Kim",
      "Nancy Luyando"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Kara Chubrik",
      "Eileen Clark"
     ],
     "a": [
      "Marina Volpe",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Rani Borusu",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Linda Johns",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Sushma Rayapudi",
      "Nikki Nigro"
     ],
     "a": [
      "Paula Cushing",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rani Borusu",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Olga Kim",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Megan Curren",
      "Lynne Silber"
     ],
     "a": [
      "Kathy Hemphill",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sushma Rayapudi",
      "Nikki Nigro"
     ],
     "a": [
      "Marina Berger",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kara Chubrik",
      "Eileen Clark"
     ],
     "a": [
      "Marina Volpe",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Eileen Clark",
      "Sushma Rayapudi"
     ],
     "a": [
      "Kayla Gipson",
      "Kathy Hemphill"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Jasmine Ho",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Megan Curren"
     ],
     "a": [
      "Nancy Luyando",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rani Borusu",
      "Lynne Silber"
     ],
     "a": [
      "Marina Volpe",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Kara Chubrik"
     ],
     "a": [
      "Kathy Hemphill",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Eileen Clark",
      "Sushma Rayapudi"
     ],
     "a": [
      "Marina Volpe",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Megan Curren",
      "Nikki Nigro"
     ],
     "a": [
      "Nancy Luyando",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rani Borusu",
      "Lynne Silber"
     ],
     "a": [
      "Paula Cushing",
      "Olga Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Rani Borusu",
      "Nikki Nigro"
     ],
     "a": [
      "Paula Cushing",
      "Jasmine Ho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Nancy Luyando",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Sushma Rayapudi",
      "Lynne Silber"
     ],
     "a": [
      "Kayla Gipson",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Megan Curren"
     ],
     "a": [
      "Olga Kim",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Eileen Clark",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Olga Kim",
      "Kathy Hemphill"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Megan Curren"
     ],
     "a": [
      "Kayla Gipson",
      "Nancy Luyando"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rani Borusu",
      "Nikki Nigro"
     ],
     "a": [
      "Paula Cushing",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sushma Rayapudi",
      "Lynne Silber"
     ],
     "a": [
      "Linda Johns",
      "Marina Berger"
     ]
    }
   ],
   "subs": [
    "Kathy Hemphill",
    "Nancy Luyando"
   ]
  },
  {
   "result": "home",
   "week": 8,
   "home": "Flemington Green",
   "away": "Premiere",
   "time": "2026-10-15T11:00:00",
   "complete": true,
   "homePoints": 670,
   "awayPoints": 334,
   "homeGW": 31,
   "awayGW": 1,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Jeannine Calhoun",
      "Elizabeth Biehl"
     ],
     "a": [
      "Stacey Cohen",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Tammy Dragon",
      "Rebecca Printz"
     ],
     "a": [
      "Deborah Agugliaro",
      "Lori Lewis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Annette Marsh",
      "Diane Bracco"
     ],
     "a": [
      "Dawn Dalessio",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Marianne Rosato",
      "Sheila Curran"
     ],
     "a": [
      "Lenore David",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Tammy Dragon",
      "Jeannine Calhoun"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Julia Hollman",
      "Sheila Curran"
     ],
     "a": [
      "Sally Sitro",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Marianne Rosato",
      "Elizabeth Biehl"
     ],
     "a": [
      "Dawn Dalessio",
      "Lori Lewis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Diane Bracco",
      "Rebecca Printz"
     ],
     "a": [
      "Deborah Agugliaro",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Annette Marsh",
      "Elizabeth Biehl"
     ],
     "a": [
      "Deborah Agugliaro",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Julia Hollman",
      "Diane Bracco"
     ],
     "a": [
      "Lori Lewis",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Tammy Dragon",
      "Marianne Rosato"
     ],
     "a": [
      "Sally Sitro",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Sheila Curran",
      "Jeannine Calhoun"
     ],
     "a": [
      "Dawn Dalessio",
      "Lenore David"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Julia Hollman",
      "Elizabeth Biehl"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Tammy Dragon",
      "Rebecca Printz"
     ],
     "a": [
      "Lori Lewis",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Annette Marsh",
      "Sheila Curran"
     ],
     "a": [
      "Deborah Agugliaro",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Jeannine Calhoun",
      "Marianne Rosato"
     ],
     "a": [
      "Dawn Dalessio",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jeannine Calhoun",
      "Annette Marsh"
     ],
     "a": [
      "Lori Lewis",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sheila Curran",
      "Elizabeth Biehl"
     ],
     "a": [
      "Deborah Agugliaro",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Marianne Rosato",
      "Rebecca Printz"
     ],
     "a": [
      "Lenore David",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Julia Hollman",
      "Diane Bracco"
     ],
     "a": [
      "Dawn Dalessio",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Annette Marsh",
      "Rebecca Printz"
     ],
     "a": [
      "Lori Lewis",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Jeannine Calhoun",
      "Tammy Dragon"
     ],
     "a": [
      "Deborah Agugliaro",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Julia Hollman",
      "Marianne Rosato"
     ],
     "a": [
      "Paula De Nisc",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Sheila Curran",
      "Diane Bracco"
     ],
     "a": [
      "Dawn Dalessio",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Julia Hollman",
      "Jeannine Calhoun"
     ],
     "a": [
      "Lenore David",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Annette Marsh",
      "Diane Bracco"
     ],
     "a": [
      "Stacey Cohen",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Marianne Rosato",
      "Rebecca Printz"
     ],
     "a": [
      "Lori Lewis",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Tammy Dragon",
      "Elizabeth Biehl"
     ],
     "a": [
      "Dawn Dalessio",
      "Deborah Agugliaro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 4,
     "h": [
      "Tammy Dragon",
      "Marianne Rosato"
     ],
     "a": [
      "Paula De Nisc",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Julia Hollman",
      "Annette Marsh"
     ],
     "a": [
      "Stacey Cohen",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Diane Bracco",
      "Elizabeth Biehl"
     ],
     "a": [
      "Deborah Agugliaro",
      "Lori Lewis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 4,
     "h": [
      "Sheila Curran",
      "Rebecca Printz"
     ],
     "a": [
      "Dawn Dalessio",
      "Sally Sitro"
     ]
    }
   ],
   "subs": [
    "Rebecca Printz",
    "Lori Lewis",
    "Deborah Agugliaro"
   ]
  },
  {
   "result": "away",
   "week": 8,
   "home": "Picklr Newtown",
   "away": "Montville",
   "time": "2026-10-15T11:00:00",
   "complete": true,
   "homePoints": 465,
   "awayPoints": 671,
   "homeGW": 2,
   "awayGW": 30,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sulyn Kulick",
      "Pam Mcdannell"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Lori Wild"
     ],
     "a": [
      "Ani Stone",
      "San Yang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Holli Lish",
      "Virginie Boutin"
     ],
     "a": [
      "Joanne Rim",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Heather Waters",
      "Suzi French"
     ],
     "a": [
      "Debi Mcdonald",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Virginie Boutin",
      "Sulyn Kulick"
     ],
     "a": [
      "Joanne Rim",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Heather Waters",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Vera Wong",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Lori Wild"
     ],
     "a": [
      "Ani Stone",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Sharon Fang"
     ],
     "a": [
      "Cheryl Brodsky",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Sulyn Kulick"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Holli Lish",
      "Pam Mcdannell"
     ],
     "a": [
      "San Yang",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Virginie Boutin",
      "Lori Wild"
     ],
     "a": [
      "Joanne Rim",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sharon Fang",
      "Suzi French"
     ],
     "a": [
      "Vera Wong",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Sulyn Kulick"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sharon Fang",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Vera Wong",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Virginie Boutin",
      "Lori Wild"
     ],
     "a": [
      "Ani Stone",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Heather Waters"
     ],
     "a": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Heather Waters",
      "Holli Lish"
     ],
     "a": [
      "Joanne Rim",
      "Ani Stone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Lori Wild",
      "Pam Mcdannell"
     ],
     "a": [
      "Cheryl Brodsky",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Virginie Boutin"
     ],
     "a": [
      "Kelly Lopinto",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sulyn Kulick",
      "Suzi French"
     ],
     "a": [
      "Maria Borges",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Holli Lish",
      "Sulyn Kulick"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "San Yang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Heather Waters",
      "Suzi French"
     ],
     "a": [
      "Vera Wong",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Pam Mcdannell",
      "Sharon Fang"
     ],
     "a": [
      "Kelly Lopinto",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Lori Wild",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Cheryl Brodsky",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Holli Lish",
      "Sharon Fang"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Jacqueline Hillgrube",
      "Suzi French"
     ],
     "a": [
      "Vera Wong",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Virginie Boutin"
     ],
     "a": [
      "Joanne Rim",
      "Ani Stone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sulyn Kulick",
      "Lori Wild"
     ],
     "a": [
      "San Yang",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Virginie Boutin",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Heather Waters",
      "Holli Lish"
     ],
     "a": [
      "Ani Stone",
      "San Yang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Esha Gajjar",
      "Pam Mcdannell"
     ],
     "a": [
      "Joanne Rim",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sharon Fang",
      "Suzi French"
     ],
     "a": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ]
    }
   ],
   "subs": [
    "Sharon Fang"
   ]
  },
  {
   "result": "home",
   "week": 8,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Flemington Blue",
   "time": "2026-10-15T12:00:00",
   "complete": true,
   "homePoints": 645,
   "awayPoints": 567,
   "homeGW": 22,
   "awayGW": 10,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Sally Webb",
      "Shanasia Bagnol"
     ],
     "a": [
      "Susan Goeckeler",
      "Ryann Lambert"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Amy Wondrack",
      "Kimberley Levins"
     ],
     "a": [
      "Jo Marie Holzhammer",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Wendi Wolanske",
      "Darragh Odonnell"
     ],
     "a": [
      "Kelly Bowers",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Corinne Palma",
      "Deborah Muschio"
     ],
     "a": [
      "Maureen Dazzo",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jeanmarie Farkouh",
      "Sally Webb"
     ],
     "a": [
      "Kelly Bowers",
      "Ryann Lambert"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Shanasia Bagnol",
      "Amy Wondrack"
     ],
     "a": [
      "Susan Goeckeler",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Deborah Muschio",
      "Corinne Palma"
     ],
     "a": [
      "Karen Waldon",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ],
     "a": [
      "Holly Ferguson",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Amy Wondrack",
      "Deborah Muschio"
     ],
     "a": [
      "Jessica Wormeck",
      "Susan Goeckeler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Kimberley Levins",
      "Shanasia Bagnol"
     ],
     "a": [
      "Kelly Bowers",
      "Jo Marie Holzhammer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Darragh Odonnell",
      "Karyn Jarmer"
     ],
     "a": [
      "Maureen Dazzo",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Wendi Wolanske",
      "Melissa Mcconnell"
     ],
     "a": [
      "Karen Waldon",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Wendi Wolanske",
      "Jeanmarie Farkouh"
     ],
     "a": [
      "Holly Ferguson",
      "Jo Marie Holzhammer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sally Webb",
      "Melissa Mcconnell"
     ],
     "a": [
      "Maureen Dazzo",
      "Ryann Lambert"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Deborah Muschio",
      "Kimberley Levins"
     ],
     "a": [
      "Peggy Matzen",
      "Susan Goeckeler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Corinne Palma",
      "Amy Wondrack"
     ],
     "a": [
      "Jessica Wormeck",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Corinne Palma",
      "Sally Webb"
     ],
     "a": [
      "Kelly Bowers",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jeanmarie Farkouh",
      "Darragh Odonnell"
     ],
     "a": [
      "Peggy Matzen",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kimberley Levins",
      "Wendi Wolanske"
     ],
     "a": [
      "Jo Marie Holzhammer",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Karyn Jarmer",
      "Shanasia Bagnol"
     ],
     "a": [
      "Maureen Dazzo",
      "Ryann Lambert"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sally Webb",
      "Amy Wondrack"
     ],
     "a": [
      "Jo Marie Holzhammer",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Corinne Palma",
      "Shanasia Bagnol"
     ],
     "a": [
      "Maureen Dazzo",
      "Susan Goeckeler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kimberley Levins",
      "Melissa Mcconnell"
     ],
     "a": [
      "Holly Ferguson",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Darragh Odonnell",
      "Deborah Muschio"
     ],
     "a": [
      "Peggy Matzen",
      "Ryann Lambert"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Wendi Wolanske",
      "Shanasia Bagnol"
     ],
     "a": [
      "Jessica Wormeck",
      "Ryann Lambert"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Sally Webb",
      "Kimberley Levins"
     ],
     "a": [
      "Jo Marie Holzhammer",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Karyn Jarmer",
      "Darragh Odonnell"
     ],
     "a": [
      "Maureen Dazzo",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Jeanmarie Farkouh",
      "Corinne Palma"
     ],
     "a": [
      "Peggy Matzen",
      "Susan Goeckeler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sally Webb",
      "Shanasia Bagnol"
     ],
     "a": [
      "Susan Goeckeler",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kimberley Levins",
      "Amy Wondrack"
     ],
     "a": [
      "Ryann Lambert",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jeanmarie Farkouh",
      "Wendi Wolanske"
     ],
     "a": [
      "Jo Marie Holzhammer",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ],
     "a": [
      "Holly Ferguson",
      "Maureen Dazzo"
     ]
    }
   ],
   "subs": [
    "Ryann Lambert",
    "Susan Goeckeler"
   ]
  },
  {
   "result": "home",
   "week": 9,
   "home": "Montville",
   "away": "Pickleball Lehigh Valley",
   "time": "2026-10-22T11:00:00",
   "complete": true,
   "homePoints": 674,
   "awayPoints": 427,
   "homeGW": 32,
   "awayGW": 0,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Vilayvanh Sysounthone",
      "Jess Cox"
     ],
     "a": [
      "Denise Stevens",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Hope Lo",
      "Janine Thompson"
     ],
     "a": [
      "Charlie Trapasso",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ],
     "a": [
      "Ghada Abraham",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Joanne Rim",
      "Theresa Corderi"
     ],
     "a": [
      "Susan Hughes",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Joanne Rim",
      "Debi Mcdonald"
     ],
     "a": [
      "Kathleen Rex",
      "Denise Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Amanda Collins",
      "Angie Ratkowitz"
     ],
     "a": [
      "Lynn Hauth",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Jess Cox",
      "Theresa Corderi"
     ],
     "a": [
      "Mary Marger",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Vilayvanh Sysounthone",
      "Ly Kim"
     ],
     "a": [
      "Ghada Abraham",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Hope Lo",
      "Janine Thompson"
     ],
     "a": [
      "Susan Hughes",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Vera Wong",
      "Amanda Collins"
     ],
     "a": [
      "Charlie Trapasso",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Theresa Corderi",
      "Ly Kim"
     ],
     "a": [
      "Kathleen Rex",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Vilayvanh Sysounthone",
      "Angie Ratkowitz"
     ],
     "a": [
      "Lynn Hauth",
      "Mary Marger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Hope Lo",
      "Vera Wong"
     ],
     "a": [
      "Ghada Abraham",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Janine Thompson",
      "Angie Ratkowitz"
     ],
     "a": [
      "Denise Stevens",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Joanne Rim",
      "Jess Cox"
     ],
     "a": [
      "Susan Hughes",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ],
     "a": [
      "Mary Marger",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ],
     "a": [
      "Maureen Murphy",
      "Kathleen Rex"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Theresa Corderi",
      "Debi Mcdonald"
     ],
     "a": [
      "Darlene Fusco",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jess Cox",
      "Hope Lo"
     ],
     "a": [
      "Denise Stevens",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Amanda Collins",
      "Ly Kim"
     ],
     "a": [
      "Sandy Hess",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Angie Ratkowitz",
      "Vera Wong"
     ],
     "a": [
      "Charlie Trapasso",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Cheryl Brodsky",
      "Amanda Collins"
     ],
     "a": [
      "Darlene Fusco",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Joanne Rim",
      "Hope Lo"
     ],
     "a": [
      "Kathleen Rex",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Ly Kim",
      "Theresa Corderi"
     ],
     "a": [
      "Denise Stevens",
      "Mary Marger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Amanda Collins",
      "Ly Kim"
     ],
     "a": [
      "Sandy Hess",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Jess Cox",
      "Cheryl Brodsky"
     ],
     "a": [
      "Jean Dalstad",
      "Mary Marger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ],
     "a": [
      "Susan Hughes",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Joanne Rim",
      "Angie Ratkowitz"
     ],
     "a": [
      "Kathleen Rex",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Hope Lo",
      "Debi Mcdonald"
     ],
     "a": [
      "Denise Stevens",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Jess Cox",
      "Theresa Corderi"
     ],
     "a": [
      "Maureen Murphy",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ],
     "a": [
      "Ghada Abraham",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Cheryl Brodsky",
      "Ly Kim"
     ],
     "a": [
      "Trena Hahn",
      "Lynn Hauth"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 9,
   "home": "Flemington Green",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-10-22T11:00:00",
   "complete": true,
   "homePoints": 625,
   "awayPoints": 574,
   "homeGW": 23,
   "awayGW": 9,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Julia Hollman",
      "Lynda Levan"
     ],
     "a": [
      "Sushma Rayapudi",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jeannine Calhoun",
      "Janice Aliberti"
     ],
     "a": [
      "Nikki Nigro",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Sheila Curran",
      "Marianne Rosato"
     ],
     "a": [
      "Eileen Clark",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Annette Marsh",
      "Grace Brennan"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Julia Hollman",
      "Jeannine Calhoun"
     ],
     "a": [
      "Sushma Rayapudi",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Annette Marsh",
      "Janice Aliberti"
     ],
     "a": [
      "Nikki Nigro",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jamie Levin",
      "Sheila Curran"
     ],
     "a": [
      "Eileen Clark",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Marianne Rosato",
      "Grace Brennan"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Tammy Dragon",
      "Julia Hollman"
     ],
     "a": [
      "Rani Borusu",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Lynda Levan",
      "Janice Aliberti"
     ],
     "a": [
      "Sushma Rayapudi",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jeannine Calhoun",
      "Grace Brennan"
     ],
     "a": [
      "Eileen Clark",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Sheila Curran",
      "Jamie Levin"
     ],
     "a": [
      "Kara Chubrik",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jeannine Calhoun",
      "Annette Marsh"
     ],
     "a": [
      "Rani Borusu",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Lynda Levan",
      "Sheila Curran"
     ],
     "a": [
      "Sushma Rayapudi",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Tammy Dragon",
      "Marianne Rosato"
     ],
     "a": [
      "Eileen Clark",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Janice Aliberti",
      "Jamie Levin"
     ],
     "a": [
      "Kara Chubrik",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Sheila Curran",
      "Grace Brennan"
     ],
     "a": [
      "Kara Chubrik",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Julia Hollman",
      "Marianne Rosato"
     ],
     "a": [
      "Lay Wassana",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Annette Marsh",
      "Lynda Levan"
     ],
     "a": [
      "Sushma Rayapudi",
      "Eileen Clark"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Tammy Dragon",
      "Jeannine Calhoun"
     ],
     "a": [
      "Rani Borusu",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Tammy Dragon",
      "Sheila Curran"
     ],
     "a": [
      "Kara Chubrik",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Lynda Levan",
      "Grace Brennan"
     ],
     "a": [
      "Lay Wassana",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Julia Hollman",
      "Annette Marsh"
     ],
     "a": [
      "Sushma Rayapudi",
      "Eileen Clark"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Janice Aliberti",
      "Jamie Levin"
     ],
     "a": [
      "Rani Borusu",
      "Nikki Nigro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jamie Levin",
      "Grace Brennan"
     ],
     "a": [
      "Sushma Rayapudi",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Tammy Dragon",
      "Annette Marsh"
     ],
     "a": [
      "Nikki Nigro",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jeannine Calhoun",
      "Marianne Rosato"
     ],
     "a": [
      "Eileen Clark",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Lynda Levan",
      "Janice Aliberti"
     ],
     "a": [
      "Lay Wassana",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Julia Hollman",
      "Marianne Rosato"
     ],
     "a": [
      "Sushma Rayapudi",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Annette Marsh",
      "Sheila Curran"
     ],
     "a": [
      "Nikki Nigro",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Tammy Dragon",
      "Janice Aliberti"
     ],
     "a": [
      "Eileen Clark",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Lynda Levan",
      "Jamie Levin"
     ],
     "a": [
      "Lay Wassana",
      "Megan Curren"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 9,
   "home": "Life Time Red Bank",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2026-10-22T11:30:00",
   "complete": true,
   "homePoints": 622,
   "awayPoints": 618,
   "homeGW": 16,
   "awayGW": 16,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kathy Baker",
      "Rachel Levkov"
     ],
     "a": [
      "Sally Webb",
      "Sara Mizrahi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 28,
     "h": [
      "Caroline Kinlin",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Kimberley Levins",
      "Karen Kelly"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gina Faccone",
      "Kathleen Nitti"
     ],
     "a": [
      "Tina Cros",
      "Corinne Palma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Brittany Messing",
      "Marian Kingston"
     ],
     "a": [
      "Wendi Wolanske",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jackie Coneeny",
      "Marian Kingston"
     ],
     "a": [
      "Sally Webb",
      "Tina Cros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Kathleen Nitti",
      "Kathy Baker"
     ],
     "a": [
      "Sara Mizrahi",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Brittany Messing",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Deborah Muschio",
      "Darragh Odonnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gina Faccone",
      "Rachel Levkov"
     ],
     "a": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jerzie-Ann Coppola",
      "Kathy Baker"
     ],
     "a": [
      "Sally Webb",
      "Corinne Palma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Brittany Messing",
      "Caroline Kinlin"
     ],
     "a": [
      "Sara Mizrahi",
      "Wendi Wolanske"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Gina Faccone",
      "Jackie Coneeny"
     ],
     "a": [
      "Kimberley Levins",
      "Karen Kelly"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Marie Walsh Mccarty",
      "Kathleen Nitti"
     ],
     "a": [
      "Deborah Muschio",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kathy Baker",
      "Caroline Kinlin"
     ],
     "a": [
      "Tina Cros",
      "Sally Webb"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Kathleen Nitti",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Wendi Wolanske",
      "Sara Mizrahi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rachel Levkov",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Corinne Palma",
      "Deborah Muschio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Marian Kingston",
      "Jackie Coneeny"
     ],
     "a": [
      "Darragh Odonnell",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ],
     "a": [
      "Sally Webb",
      "Sara Mizrahi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Kathy Baker",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Wendi Wolanske",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Gina Faccone",
      "Brittany Messing"
     ],
     "a": [
      "Karen Kelly",
      "Tina Cros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rachel Levkov",
      "Marian Kingston"
     ],
     "a": [
      "Melissa Mcconnell",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Caroline Kinlin",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Sally Webb",
      "Karen Kelly"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kathleen Nitti",
      "Gina Faccone"
     ],
     "a": [
      "Corinne Palma",
      "Deborah Muschio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Rachel Levkov",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Kimberley Levins",
      "Sara Mizrahi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Brittany Messing",
      "Marian Kingston"
     ],
     "a": [
      "Wendi Wolanske",
      "Darragh Odonnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Marie Walsh Mccarty",
      "Brittany Messing"
     ],
     "a": [
      "Sally Webb",
      "Karen Kelly"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Gina Faccone",
      "Jackie Coneeny"
     ],
     "a": [
      "Tina Cros",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Rachel Levkov",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Deborah Muschio",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kathleen Nitti",
      "Kathy Baker"
     ],
     "a": [
      "Karyn Jarmer",
      "Darragh Odonnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Rachel Levkov",
      "Kathy Baker"
     ],
     "a": [
      "Sally Webb",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Caroline Kinlin",
      "Marian Kingston"
     ],
     "a": [
      "Corinne Palma",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kathleen Nitti",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Tina Cros",
      "Karen Kelly"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Brittany Messing",
      "Gina Faccone"
     ],
     "a": [
      "Wendi Wolanske",
      "Darragh Odonnell"
     ]
    }
   ],
   "subs": [
    "Karen Kelly"
   ]
  },
  {
   "result": "away",
   "week": 9,
   "home": "Premiere",
   "away": "Picklr Newtown",
   "time": "2026-10-22T12:00:00",
   "complete": true,
   "homePoints": 368,
   "awayPoints": 674,
   "homeGW": 1,
   "awayGW": 31,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Christine Pisapia"
     ],
     "a": [
      "Rachel Mcgowan",
      "Esha Gajjar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Lenore David",
      "Paula De Nisc"
     ],
     "a": [
      "Virginie Boutin",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Barbara Markoglu"
     ],
     "a": [
      "Pam Mcdannell",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Diana Macri"
     ],
     "a": [
      "Suzi French",
      "Heather Waters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Lenore David",
      "Paula De Nisc"
     ],
     "a": [
      "Holli Lish",
      "Heather Waters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Barbara Markoglu",
      "Dawn Dalessio"
     ],
     "a": [
      "Rachel Mcgowan",
      "Esha Gajjar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Christine Pisapia"
     ],
     "a": [
      "Pam Mcdannell",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Diana Macri"
     ],
     "a": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Lenore David"
     ],
     "a": [
      "Esha Gajjar",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Christine Pisapia"
     ],
     "a": [
      "Virginie Boutin",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Barbara Markoglu",
      "Paula De Nisc"
     ],
     "a": [
      "Pam Mcdannell",
      "Kathy Chisholm"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Diana Macri"
     ],
     "a": [
      "Holli Lish",
      "Heather Waters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Christine Pisapia"
     ],
     "a": [
      "Rachel Mcgowan",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Barbara Markoglu",
      "Paula De Nisc"
     ],
     "a": [
      "Holli Lish",
      "Kathy Chisholm"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Lenore David"
     ],
     "a": [
      "Virginie Boutin",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Diana Macri"
     ],
     "a": [
      "Esha Gajjar",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Dawn Dalessio"
     ],
     "a": [
      "Kathy Chisholm",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Christine Pisapia",
      "Lenore David"
     ],
     "a": [
      "Rachel Mcgowan",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Diana Macri",
      "Paula De Nisc"
     ],
     "a": [
      "Lori Wild",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Barbara Markoglu"
     ],
     "a": [
      "Jacqueline Hillgrube",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Barbara Markoglu",
      "Christine Pisapia"
     ],
     "a": [
      "Kathy Chisholm",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Lenore David"
     ],
     "a": [
      "Esha Gajjar",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Diana Macri",
      "Dawn Dalessio"
     ],
     "a": [
      "Rachel Mcgowan",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Paula De Nisc"
     ],
     "a": [
      "Suzi French",
      "Heather Waters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Barbara Markoglu",
      "Dawn Dalessio"
     ],
     "a": [
      "Kathy Chisholm",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 3,
     "as": 21,
     "h": [
      "Christine Pisapia",
      "Diana Macri"
     ],
     "a": [
      "Esha Gajjar",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Paula De Nisc"
     ],
     "a": [
      "Lori Wild",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Lenore David"
     ],
     "a": [
      "Heather Waters",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Paula De Nisc"
     ],
     "a": [
      "Rachel Mcgowan",
      "Kathy Chisholm"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Dawn Dalessio",
      "Lenore David"
     ],
     "a": [
      "Holli Lish",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Diana Macri",
      "Christine Pisapia"
     ],
     "a": [
      "Heather Waters",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Barbara Markoglu"
     ],
     "a": [
      "Lori Wild",
      "Suzi French"
     ]
    }
   ],
   "subs": [
    "Barbara Markoglu",
    "Kathy Chisholm"
   ]
  },
  {
   "result": "home",
   "week": 9,
   "home": "Life Time Red Bank",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-10-25T09:00:00",
   "complete": true,
   "homePoints": 32,
   "awayPoints": 0,
   "homeGW": 32,
   "awayGW": 0,
   "games": [
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Gina Faccone",
      "Caroline Kinlin"
     ],
     "a": [
      "Kara Chubrik",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Rachel Levkov",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Lay Wassana",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Brittany Messing",
      "Kathleen Nitti"
     ],
     "a": [
      "Megan Curren",
      "Lynette Pil"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Sara Hylan",
      "Jackie Coneeny"
     ],
     "a": [
      "Sherry Sili",
      "Irene Guile"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Amanda Anastasiou",
      "Jackie Coneeny"
     ],
     "a": [
      "Sherry Sili",
      "Irene Guile"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Brittany Messing",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Caroline Kinlin",
      "Rachel Levkov"
     ],
     "a": [
      "Megan Curren",
      "Lynette Pil"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Gina Faccone",
      "Kathleen Nitti"
     ],
     "a": [
      "Rani Borusu",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Rachel Levkov",
      "Sara Hylan"
     ],
     "a": [
      "Lay Wassana",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Kathleen Nitti",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Kara Chubrik",
      "Sherry Sili"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Gina Faccone",
      "Jackie Coneeny"
     ],
     "a": [
      "Rani Borusu",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Amanda Anastasiou",
      "Caroline Kinlin"
     ],
     "a": [
      "Lynette Pil",
      "Irene Guile"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Amanda Anastasiou",
      "Brittany Messing"
     ],
     "a": [
      "Kara Chubrik",
      "Sherry Sili"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Caroline Kinlin",
      "Kathleen Nitti"
     ],
     "a": [
      "Lay Wassana",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Gina Faccone",
      "Rachel Levkov"
     ],
     "a": [
      "Rani Borusu",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Jackie Coneeny",
      "Sara Hylan"
     ],
     "a": [
      "Lynette Pil",
      "Irene Guile"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Sara Hylan",
      "Amanda Anastasiou"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Irene Guile"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Brittany Messing",
      "Gina Faccone"
     ],
     "a": [
      "Megan Curren",
      "Kara Chubrik"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Jackie Coneeny",
      "Rachel Levkov"
     ],
     "a": [
      "Lay Wassana",
      "Lynette Pil"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Kathleen Nitti",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Sherry Sili",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Amanda Anastasiou",
      "Brittany Messing"
     ],
     "a": [
      "Kara Chubrik",
      "Megan Curren"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Caroline Kinlin",
      "Sara Hylan"
     ],
     "a": [
      "Tanyalak Sawangpak",
      "Irene Guile"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Rachel Levkov",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Lay Wassana",
      "Lynette Pil"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Gina Faccone",
      "Kathleen Nitti"
     ],
     "a": [
      "Sherry Sili",
      "Rani Borusu"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Amanda Anastasiou",
      "Sara Hylan"
     ],
     "a": [
      "Megan Curren",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Rachel Levkov",
      "Jackie Coneeny"
     ],
     "a": [
      "Kara Chubrik",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Caroline Kinlin",
      "Gina Faccone"
     ],
     "a": [
      "Rani Borusu",
      "Irene Guile"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Kathleen Nitti",
      "Brittany Messing"
     ],
     "a": [
      "Lynette Pil",
      "Sherry Sili"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Jackie Coneeny",
      "Gina Faccone"
     ],
     "a": [
      "Kara Chubrik",
      "Lay Wassana"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Amanda Anastasiou",
      "Caroline Kinlin"
     ],
     "a": [
      "Megan Curren",
      "Tanyalak Sawangpak"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Sara Hylan",
      "Rachel Levkov"
     ],
     "a": [
      "Rani Borusu",
      "Irene Guile"
     ]
    },
    {
     "t": "female",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Brittany Messing",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Sherry Sili",
      "Lynette Pil"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 9,
   "home": "PKLD",
   "away": "Pickleball Lehigh Valley",
   "time": "2026-10-25T09:00:00",
   "complete": true,
   "homePoints": 653,
   "awayPoints": 523,
   "homeGW": 25,
   "awayGW": 7,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kayla Gipson",
      "Jasmine Ho"
     ],
     "a": [
      "Kathleen Rex",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Kathy Hemphill",
      "Olga Turova"
     ],
     "a": [
      "Susan Hughes",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Stephanie Ho",
      "Marina Volpe"
     ],
     "a": [
      "Darlene Fusco",
      "Tracey Klemick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Marina Berger",
      "Paula Cushing"
     ],
     "a": [
      "Christine Steigerwalt",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Jasmine Ho"
     ],
     "a": [
      "Jean Dalstad",
      "Mary Marger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Marina Berger",
      "Olga Turova"
     ],
     "a": [
      "Jenna Haas",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kathy Hemphill",
      "Linda Johns"
     ],
     "a": [
      "Lynn Hauth",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Stephanie Ho",
      "Paula Cushing"
     ],
     "a": [
      "Christine Steigerwalt",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jasmine Ho",
      "Stephanie Ho"
     ],
     "a": [
      "Jean Dalstad",
      "Tracey Klemick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Marina Volpe",
      "Paula Cushing"
     ],
     "a": [
      "Kathleen Rex",
      "Christine Steigerwalt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Kayla Gipson",
      "Marina Berger"
     ],
     "a": [
      "Susan Hughes",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Olga Turova",
      "Linda Johns"
     ],
     "a": [
      "Mary Marger",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Marina Berger",
      "Kathy Hemphill"
     ],
     "a": [
      "Maureen Murphy",
      "Mary Marger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jasmine Ho",
      "Paula Cushing"
     ],
     "a": [
      "Kathleen Rex",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Stephanie Ho"
     ],
     "a": [
      "Jenna Haas",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Kayla Gipson",
      "Linda Johns"
     ],
     "a": [
      "Sandy Hess",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jasmine Ho",
      "Kathy Hemphill"
     ],
     "a": [
      "Maureen Murphy",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Olga Turova",
      "Kayla Gipson"
     ],
     "a": [
      "Lynn Hauth",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Marina Berger",
      "Stephanie Ho"
     ],
     "a": [
      "Jenna Haas",
      "Christine Steigerwalt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Marina Volpe",
      "Paula Cushing"
     ],
     "a": [
      "Kathleen Rex",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Olga Turova",
      "Marina Volpe"
     ],
     "a": [
      "Jean Dalstad",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Jasmine Ho",
      "Paula Cushing"
     ],
     "a": [
      "Kathleen Rex",
      "Christine Steigerwalt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Linda Johns",
      "Marina Berger"
     ],
     "a": [
      "Lynn Hauth",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Stephanie Ho",
      "Kayla Gipson"
     ],
     "a": [
      "Tracey Klemick",
      "Mary Marger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Olga Turova",
      "Linda Johns"
     ],
     "a": [
      "Sandy Hess",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Marina Berger",
      "Marina Volpe"
     ],
     "a": [
      "Lynn Hauth",
      "Susan Hughes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jasmine Ho",
      "Stephanie Ho"
     ],
     "a": [
      "Mary Marger",
      "Tracey Klemick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kayla Gipson",
      "Paula Cushing"
     ],
     "a": [
      "Jenna Haas",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jasmine Ho",
      "Marina Volpe"
     ],
     "a": [
      "Kathleen Rex",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Stephanie Ho",
      "Paula Cushing"
     ],
     "a": [
      "Darlene Fusco",
      "Christine Steigerwalt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kayla Gipson",
      "Marina Berger"
     ],
     "a": [
      "Jean Dalstad",
      "Mary Marger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kathy Hemphill",
      "Olga Turova"
     ],
     "a": [
      "Sandy Hess",
      "Susan Hughes"
     ]
    }
   ],
   "subs": [
    "Kathy Hemphill",
    "Stephanie Ho",
    "Tracey Klemick"
   ]
  },
  {
   "result": "away",
   "week": 9,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Montville",
   "time": "2026-10-25T12:00:00",
   "complete": true,
   "homePoints": 569,
   "awayPoints": 670,
   "homeGW": 10,
   "awayGW": 22,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 30,
     "as": 28,
     "h": [
      "Sara Mizrahi",
      "Wendi Wolanske"
     ],
     "a": [
      "Ani Stone",
      "San Yang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Amy Wondrack",
      "Tina Cros"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Deborah Muschio",
      "Kimberley Levins"
     ],
     "a": [
      "Joanne Rim",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Virginia Kenny",
      "Toni Demaio"
     ],
     "a": [
      "Theresa Corderi",
      "Marie Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Amy Wondrack",
      "Sara Mizrahi"
     ],
     "a": [
      "Ani Stone",
      "San Yang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Virginia Kenny",
      "Kathleen Lynch"
     ],
     "a": [
      "Marie Chen",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Wendi Wolanske",
      "Corinne Palma"
     ],
     "a": [
      "Joanne Rim",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Darragh Odonnell",
      "Donna Finn"
     ],
     "a": [
      "Debi Mcdonald",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Deborah Muschio",
      "Toni Demaio"
     ],
     "a": [
      "San Yang",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kimberley Levins",
      "Tina Cros"
     ],
     "a": [
      "Joanne Rim",
      "Marie Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Wendi Wolanske",
      "Sara Mizrahi"
     ],
     "a": [
      "Theresa Corderi",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Amy Wondrack",
      "Sara Mizrahi"
     ],
     "a": [
      "Ani Stone",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Corinne Palma",
      "Virginia Kenny"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Wendi Wolanske",
      "Kimberley Levins"
     ],
     "a": [
      "Theresa Corderi",
      "Marie Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Darragh Odonnell",
      "Donna Finn"
     ],
     "a": [
      "Debi Mcdonald",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Kathleen Lynch",
      "Toni Demaio"
     ],
     "a": [
      "Theresa Corderi",
      "Debi Mcdonald"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Wendi Wolanske",
      "Deborah Muschio"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "San Yang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Tina Cros",
      "Amy Wondrack"
     ],
     "a": [
      "Ronnie Kostak",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kimberley Levins",
      "Sara Mizrahi"
     ],
     "a": [
      "Ly Kim",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 28,
     "as": 30,
     "h": [
      "Sara Mizrahi",
      "Kimberley Levins"
     ],
     "a": [
      "Ani Stone",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Kathleen Lynch",
      "Donna Finn"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Tina Cros",
      "Corinne Palma"
     ],
     "a": [
      "Marie Chen",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Darragh Odonnell",
      "Virginia Kenny"
     ],
     "a": [
      "Ly Kim",
      "Kumi Dalton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Amy Wondrack",
      "Corinne Palma"
     ],
     "a": [
      "Ani Stone",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Deborah Muschio",
      "Kimberley Levins"
     ],
     "a": [
      "Debi Mcdonald",
      "San Yang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Tina Cros",
      "Wendi Wolanske"
     ],
     "a": [
      "Joanne Rim",
      "Marie Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Darragh Odonnell",
      "Toni Demaio"
     ],
     "a": [
      "Ly Kim",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Deborah Muschio",
      "Darragh Odonnell"
     ],
     "a": [
      "Ani Stone",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Amy Wondrack",
      "Donna Finn"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "San Yang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Tina Cros",
      "Corinne Palma"
     ],
     "a": [
      "Ronnie Kostak",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Virginia Kenny",
      "Toni Demaio"
     ],
     "a": [
      "Theresa Corderi",
      "Maria Borges"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 9,
   "home": "Picklr Newtown",
   "away": "Flemington Green",
   "time": "2026-10-25T15:00:00",
   "complete": true,
   "homePoints": 582,
   "awayPoints": 650,
   "homeGW": 11,
   "awayGW": 21,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Rachel Mcgowan"
     ],
     "a": [
      "Julia Hollman",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 32,
     "as": 34,
     "h": [
      "Kathy Chisholm",
      "Holli Lish"
     ],
     "a": [
      "Jeannine Calhoun",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sulyn Kulick",
      "Carolyn Mako"
     ],
     "a": [
      "Janice Aliberti",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Virginie Boutin",
      "Lori Wild"
     ],
     "a": [
      "Sheila Curran",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Esha Gajjar",
      "Rachel Mcgowan"
     ],
     "a": [
      "Janice Aliberti",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Heather Waters",
      "Suzi French"
     ],
     "a": [
      "Julia Hollman",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Lori Wild",
      "Jacqueline Ho"
     ],
     "a": [
      "Diane Bracco",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sulyn Kulick",
      "Holli Lish"
     ],
     "a": [
      "Jeannine Calhoun",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Kathy Chisholm"
     ],
     "a": [
      "Janice Aliberti",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Rachel Mcgowan",
      "Holli Lish"
     ],
     "a": [
      "Lynda Levan",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jacqueline Ho",
      "Carolyn Mako"
     ],
     "a": [
      "Annette Marsh",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Virginie Boutin",
      "Sulyn Kulick"
     ],
     "a": [
      "Julia Hollman",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Esha Gajjar",
      "Kathy Chisholm"
     ],
     "a": [
      "Jeannine Calhoun",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Virginie Boutin",
      "Lori Wild"
     ],
     "a": [
      "Jamie Levin",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sulyn Kulick",
      "Suzi French"
     ],
     "a": [
      "Lynda Levan",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jacqueline Hillgrube",
      "Heather Waters"
     ],
     "a": [
      "Diane Bracco",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Esha Gajjar",
      "Virginie Boutin"
     ],
     "a": [
      "Julia Hollman",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kathy Chisholm",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Janice Aliberti",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Suzi French",
      "Heather Waters"
     ],
     "a": [
      "Grace Brennan",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lori Wild",
      "Carolyn Mako"
     ],
     "a": [
      "Diane Bracco",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Heather Waters",
      "Holli Lish"
     ],
     "a": [
      "Jeannine Calhoun",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Rachel Mcgowan",
      "Jacqueline Ho"
     ],
     "a": [
      "Julia Hollman",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Lori Wild",
      "Sulyn Kulick"
     ],
     "a": [
      "Janice Aliberti",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Lynda Levan",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Esha Gajjar",
      "Jacqueline Ho"
     ],
     "a": [
      "Lynda Levan",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Diane Bracco",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rachel Mcgowan",
      "Kathy Chisholm"
     ],
     "a": [
      "Jeannine Calhoun",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Virginie Boutin",
      "Holli Lish"
     ],
     "a": [
      "Jamie Levin",
      "Grace Brennan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 3,
     "as": 21,
     "h": [
      "Heather Waters",
      "Jacqueline Hillgrube"
     ],
     "a": [
      "Jamie Levin",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Esha Gajjar",
      "Jacqueline Ho"
     ],
     "a": [
      "Lynda Levan",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Virginie Boutin",
      "Sulyn Kulick"
     ],
     "a": [
      "Jeannine Calhoun",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Rachel Mcgowan",
      "Kathy Chisholm"
     ],
     "a": [
      "Grace Brennan",
      "Elizabeth Biehl"
     ]
    }
   ],
   "subs": [
    "Carolyn Mako",
    "Kathy Chisholm"
   ]
  },
  {
   "result": "away",
   "week": 9,
   "home": "Premiere",
   "away": "Flemington Blue",
   "time": "2026-10-25T15:00:00",
   "complete": true,
   "homePoints": 347,
   "awayPoints": 672,
   "homeGW": 0,
   "awayGW": 32,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Dace Rinkis"
     ],
     "a": [
      "Jessica Wormeck",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Sally Sitro",
      "Paula De Nisc"
     ],
     "a": [
      "Karen Waldon",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Diana Macri"
     ],
     "a": [
      "Monika Torbus",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lenore David",
      "Stacey Cohen"
     ],
     "a": [
      "Kelly Bowers",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Kelly Bowers",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Lenore David",
      "Sally Sitro"
     ],
     "a": [
      "Christine Ziegler",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Dace Rinkis",
      "Paula De Nisc"
     ],
     "a": [
      "Peggy Matzen",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Stacey Cohen",
      "Diana Macri"
     ],
     "a": [
      "Monika Torbus",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Dace Rinkis",
      "Lenore David"
     ],
     "a": [
      "Kelly Bowers",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Stacey Cohen",
      "Denise Bonagura"
     ],
     "a": [
      "Peggy Matzen",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Sally Sitro",
      "Diana Macri"
     ],
     "a": [
      "Christine Ziegler",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Paula De Nisc"
     ],
     "a": [
      "Karen Waldon",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Dace Rinkis",
      "Stacey Cohen"
     ],
     "a": [
      "Maureen Dazzo",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Diana Macri",
      "Lenore David"
     ],
     "a": [
      "Holly Ferguson",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Paula De Nisc",
      "Denise Bonagura"
     ],
     "a": [
      "Kelly Bowers",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Sally Sitro"
     ],
     "a": [
      "Peggy Matzen",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Dace Rinkis",
      "Diana Macri"
     ],
     "a": [
      "Monika Torbus",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Paula De Nisc",
      "Stacey Cohen"
     ],
     "a": [
      "Kelly Bowers",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Lenore David"
     ],
     "a": [
      "Maureen Dazzo",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Sally Sitro"
     ],
     "a": [
      "Peggy Matzen",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Lenore David",
      "Paula De Nisc"
     ],
     "a": [
      "Nancy Cook",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 4,
     "as": 21,
     "h": [
      "Dace Rinkis",
      "Denise Bonagura"
     ],
     "a": [
      "Christine Ziegler",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Diana Macri"
     ],
     "a": [
      "Jessica Wormeck",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Stacey Cohen",
      "Sally Sitro"
     ],
     "a": [
      "Kelly Bowers",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Stacey Cohen",
      "Sabrina Trunzo Dinkle"
     ],
     "a": [
      "Jessica Wormeck",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Diana Macri",
      "Paula De Nisc"
     ],
     "a": [
      "Karen Waldon",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Lenore David"
     ],
     "a": [
      "Peggy Matzen",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Dace Rinkis",
      "Sally Sitro"
     ],
     "a": [
      "Holly Ferguson",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Sabrina Trunzo Dinkle",
      "Stacey Cohen"
     ],
     "a": [
      "Kelly Bowers",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Diana Macri",
      "Paula De Nisc"
     ],
     "a": [
      "Jessica Wormeck",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Denise Bonagura",
      "Lenore David"
     ],
     "a": [
      "Karen Waldon",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sally Sitro",
      "Dace Rinkis"
     ],
     "a": [
      "Maureen Dazzo",
      "Nancy Cook"
     ]
    }
   ],
   "subs": [
    "Dace Rinkis"
   ]
  },
  {
   "result": "home",
   "week": 10,
   "home": "Montville",
   "away": "Flemington Green",
   "time": "2026-10-29T10:30:00",
   "complete": true,
   "homePoints": 665,
   "awayPoints": 514,
   "homeGW": 28,
   "awayGW": 4,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Joanne Rim",
      "Sarah Law"
     ],
     "a": [
      "Julia Hollman",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Marie Chen",
      "Ronnie Kostak"
     ],
     "a": [
      "Tammy Dragon",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Vilayvanh Sysounthone",
      "Jess Cox"
     ],
     "a": [
      "Janice Aliberti",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Ani Stone",
      "Kelly Lopinto"
     ],
     "a": [
      "Lynda Levan",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Marie Chen",
      "Kelly Lopinto"
     ],
     "a": [
      "Julia Hollman",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Sarah Law",
      "Ronnie Kostak"
     ],
     "a": [
      "Tammy Dragon",
      "Janice Aliberti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ani Stone",
      "Joanne Rim"
     ],
     "a": [
      "Elizabeth Biehl",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Vilayvanh Sysounthone",
      "Maria Borges"
     ],
     "a": [
      "Lynda Levan",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Ronnie Kostak",
      "Sarah Law"
     ],
     "a": [
      "Tammy Dragon",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Marie Chen",
      "Kelly Lopinto"
     ],
     "a": [
      "Janice Aliberti",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jess Cox",
      "Vilayvanh Sysounthone"
     ],
     "a": [
      "Jamie Levin",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Maria Borges",
      "Ly Kim"
     ],
     "a": [
      "Marianne Rosato",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Marie Chen",
      "Joanne Rim"
     ],
     "a": [
      "Lynda Levan",
      "Janice Aliberti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ani Stone",
      "Kelly Lopinto"
     ],
     "a": [
      "Julia Hollman",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Vilayvanh Sysounthone",
      "Ronnie Kostak"
     ],
     "a": [
      "Tammy Dragon",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Janine Thompson",
      "Kumi Dalton"
     ],
     "a": [
      "Sheila Curran",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Marie Chen",
      "Joanne Rim"
     ],
     "a": [
      "Julia Hollman",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ronnie Kostak",
      "Kelly Lopinto"
     ],
     "a": [
      "Janice Aliberti",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Sarah Law",
      "Jess Cox"
     ],
     "a": [
      "Tammy Dragon",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Maria Borges",
      "Ly Kim"
     ],
     "a": [
      "Elizabeth Biehl",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Joanne Rim",
      "Jess Cox"
     ],
     "a": [
      "Lynda Levan",
      "Janice Aliberti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Sarah Law",
      "Janine Thompson"
     ],
     "a": [
      "Annette Marsh",
      "Julia Hollman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marie Chen",
      "Ronnie Kostak"
     ],
     "a": [
      "Tammy Dragon",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Kumi Dalton",
      "Ly Kim"
     ],
     "a": [
      "Marianne Rosato",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Vilayvanh Sysounthone",
      "Ronnie Kostak"
     ],
     "a": [
      "Julia Hollman",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Sarah Law",
      "Ani Stone"
     ],
     "a": [
      "Janice Aliberti",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Joanne Rim",
      "Kelly Lopinto"
     ],
     "a": [
      "Lynda Levan",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kumi Dalton",
      "Janine Thompson"
     ],
     "a": [
      "Jamie Levin",
      "Marianne Rosato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Sarah Law",
      "Ani Stone"
     ],
     "a": [
      "Julia Hollman",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jess Cox",
      "Kelly Lopinto"
     ],
     "a": [
      "Lynda Levan",
      "Janice Aliberti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Kumi Dalton",
      "Ly Kim"
     ],
     "a": [
      "Jamie Levin",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ],
     "a": [
      "Sheila Curran",
      "Annette Marsh"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 10,
   "home": "PKLD",
   "away": "Picklr Newtown",
   "time": "2026-10-29T11:00:00",
   "complete": true,
   "homePoints": 643,
   "awayPoints": 597,
   "homeGW": 22,
   "awayGW": 10,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jasmine Ho",
      "Marina Berger"
     ],
     "a": [
      "Rachel Mcgowan",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Linda Johns",
      "Marina Volpe"
     ],
     "a": [
      "Virginie Boutin",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Olga Kim",
      "Olga Turova"
     ],
     "a": [
      "Lori Wild",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Paula Cushing",
      "Kayla Gipson"
     ],
     "a": [
      "Heather Waters",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jasmine Ho",
      "Marina Berger"
     ],
     "a": [
      "Rachel Mcgowan",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Linda Johns",
      "Marina Volpe"
     ],
     "a": [
      "Virginie Boutin",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Paula Cushing",
      "Kayla Gipson"
     ],
     "a": [
      "Pam Mcdannell",
      "Heather Waters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Maureen Bruno",
      "Linda Seemann"
     ],
     "a": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Paula Cushing",
      "Jasmine Ho"
     ],
     "a": [
      "Rachel Mcgowan",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Marina Berger",
      "Marina Volpe"
     ],
     "a": [
      "Virginie Boutin",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Linda Seemann"
     ],
     "a": [
      "Sulyn Kulick",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Olga Kim",
      "Olga Turova"
     ],
     "a": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Paula Cushing",
      "Maureen Bruno"
     ],
     "a": [
      "Rachel Mcgowan",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Marina Berger",
      "Olga Turova"
     ],
     "a": [
      "Virginie Boutin",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Kayla Gipson",
      "Linda Johns"
     ],
     "a": [
      "Sulyn Kulick",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Olga Kim",
      "Linda Seemann"
     ],
     "a": [
      "Heather Waters",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Marina Volpe",
      "Jasmine Ho"
     ],
     "a": [
      "Rachel Mcgowan",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Maureen Bruno",
      "Olga Turova"
     ],
     "a": [
      "Virginie Boutin",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Paula Cushing",
      "Linda Seemann"
     ],
     "a": [
      "Sulyn Kulick",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Olga Kim",
      "Linda Johns"
     ],
     "a": [
      "Heather Waters",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jasmine Ho",
      "Paula Cushing"
     ],
     "a": [
      "Virginie Boutin",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Marina Volpe",
      "Marina Berger"
     ],
     "a": [
      "Heather Waters",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Olga Kim",
      "Kayla Gipson"
     ],
     "a": [
      "Lori Wild",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Linda Johns",
      "Olga Turova"
     ],
     "a": [
      "Sulyn Kulick",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Marina Berger",
      "Paula Cushing"
     ],
     "a": [
      "Rachel Mcgowan",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Marina Volpe",
      "Jasmine Ho"
     ],
     "a": [
      "Virginie Boutin",
      "Heather Waters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Kayla Gipson"
     ],
     "a": [
      "Sulyn Kulick",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Linda Seemann",
      "Linda Johns"
     ],
     "a": [
      "Lori Wild",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Marina Berger",
      "Paula Cushing"
     ],
     "a": [
      "Rachel Mcgowan",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jasmine Ho",
      "Kayla Gipson"
     ],
     "a": [
      "Virginie Boutin",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Olga Kim",
      "Maureen Bruno"
     ],
     "a": [
      "Lori Wild",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Linda Seemann",
      "Olga Turova"
     ],
     "a": [
      "Heather Waters",
      "Suzi French"
     ]
    }
   ],
   "subs": [
    "Lisa Yuskevich"
   ]
  },
  {
   "result": "home",
   "week": 10,
   "home": "Flemington Blue",
   "away": "Pickleball Lehigh Valley",
   "time": "2026-10-29T11:00:00",
   "complete": true,
   "homePoints": 681,
   "awayPoints": 489,
   "homeGW": 29,
   "awayGW": 3,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Maureen Dazzo",
      "Christine Ziegler"
     ],
     "a": [
      "Christine Steigerwalt",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Jessica Wormeck",
      "Peggy Matzen"
     ],
     "a": [
      "Maureen Murphy",
      "Kathleen Rex"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kelly Bowers",
      "Monika Torbus"
     ],
     "a": [
      "Jenna Haas",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Nancy Cook",
      "Holly Ferguson"
     ],
     "a": [
      "Sandy Hess",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Maureen Dazzo",
      "Christine Ziegler"
     ],
     "a": [
      "Denise Stevens",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kelly Bowers",
      "Jessica Wormeck"
     ],
     "a": [
      "Kathleen Rex",
      "Christine Steigerwalt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Nancy Cook",
      "Holly Ferguson"
     ],
     "a": [
      "Lynn Hauth",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Karen Waldon",
      "Monika Torbus"
     ],
     "a": [
      "Nami Huang",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Monika Torbus",
      "Karen Waldon"
     ],
     "a": [
      "Denise Stevens",
      "Nami Huang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Nancy Cook",
      "Christine Ziegler"
     ],
     "a": [
      "Charlie Trapasso",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Kelly Bowers",
      "Jessica Wormeck"
     ],
     "a": [
      "Trena Hahn",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Maureen Dazzo",
      "Peggy Matzen"
     ],
     "a": [
      "Sandy Hess",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Karen Waldon",
      "Holly Ferguson"
     ],
     "a": [
      "Maureen Murphy",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kelly Bowers",
      "Nancy Cook"
     ],
     "a": [
      "Darlene Fusco",
      "Christine Steigerwalt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Monika Torbus",
      "Christine Ziegler"
     ],
     "a": [
      "Trena Hahn",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Maureen Dazzo",
      "Peggy Matzen"
     ],
     "a": [
      "Lynn Hauth",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kelly Bowers",
      "Karen Waldon"
     ],
     "a": [
      "Nami Huang",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Peggy Matzen",
      "Christine Ziegler"
     ],
     "a": [
      "Denise Stevens",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jessica Wormeck",
      "Holly Ferguson"
     ],
     "a": [
      "Kathleen Rex",
      "Darlene Fusco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Monika Torbus",
      "Nancy Cook"
     ],
     "a": [
      "Ghada Abraham",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Jessica Wormeck",
      "Holly Ferguson"
     ],
     "a": [
      "Trena Hahn",
      "Christine Steigerwalt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Kelly Bowers",
      "Peggy Matzen"
     ],
     "a": [
      "Charlie Trapasso",
      "Denise Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Maureen Dazzo",
      "Karen Waldon"
     ],
     "a": [
      "Kathleen Rex",
      "Nami Huang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Monika Torbus",
      "Nancy Cook"
     ],
     "a": [
      "Jenna Haas",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kelly Bowers",
      "Christine Ziegler"
     ],
     "a": [
      "Ghada Abraham",
      "Nami Huang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Peggy Matzen",
      "Holly Ferguson"
     ],
     "a": [
      "Trena Hahn",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Monika Torbus",
      "Jessica Wormeck"
     ],
     "a": [
      "Maureen Murphy",
      "Kathleen Rex"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Karen Waldon",
      "Maureen Dazzo"
     ],
     "a": [
      "Jenna Haas",
      "Denise Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Jessica Wormeck",
      "Christine Ziegler"
     ],
     "a": [
      "Darlene Fusco",
      "Christine Steigerwalt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Maureen Dazzo",
      "Holly Ferguson"
     ],
     "a": [
      "Maureen Murphy",
      "Denise Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Peggy Matzen",
      "Monika Torbus"
     ],
     "a": [
      "Jenna Haas",
      "Trena Hahn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Karen Waldon",
      "Nancy Cook"
     ],
     "a": [
      "Kathleen Rex",
      "Lynn Hauth"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 10,
   "home": "Life Time Red Bank",
   "away": "Premiere",
   "time": "2026-10-29T11:30:00",
   "complete": true,
   "homePoints": 672,
   "awayPoints": 327,
   "homeGW": 32,
   "awayGW": 0,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Caroline Kinlin",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Karen Pisano",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Jerzie-Ann Coppola",
      "Kathy Baker"
     ],
     "a": [
      "Diana Macri",
      "Elizabeth Damico"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jackie Coneeny",
      "Nicole Tarallo"
     ],
     "a": [
      "Suzanne Leon",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Gina Faccone",
      "Donna Facconerusin"
     ],
     "a": [
      "Nancy Ciappina",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Gina Faccone",
      "Kathy Baker"
     ],
     "a": [
      "Stacey Cohen",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Sara Hylan",
      "Jackie Coneeny"
     ],
     "a": [
      "Sally Sitro",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Nicole Tarallo",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Dawn Dalessio",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Caroline Kinlin",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Denise Bonagura",
      "Nancy Ciappina"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Sara Hylan",
      "Caroline Kinlin"
     ],
     "a": [
      "Diana Macri",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Nicole Tarallo",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Gina Faccone",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Elizabeth Damico",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Donna Facconerusin",
      "Kathy Baker"
     ],
     "a": [
      "Sally Sitro",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 3,
     "h": [
      "Jerzie-Ann Coppola",
      "Caroline Kinlin"
     ],
     "a": [
      "Nancy Ciappina",
      "Diana Macri"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Donna Facconerusin",
      "Nicole Tarallo"
     ],
     "a": [
      "Suzanne Leon",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Kathy Baker",
      "Sara Hylan"
     ],
     "a": [
      "Sally Sitro",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Gina Faccone",
      "Jackie Coneeny"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Nicole Tarallo",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Stacey Cohen",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Sara Hylan",
      "Caroline Kinlin"
     ],
     "a": [
      "Dawn Dalessio",
      "Nancy Ciappina"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Marie Walsh Mccarty",
      "Kathy Baker"
     ],
     "a": [
      "Karen Pisano",
      "Elizabeth Damico"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Gina Faccone",
      "Jackie Coneeny"
     ],
     "a": [
      "Diana Macri",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Nicole Tarallo",
      "Donna Facconerusin"
     ],
     "a": [
      "Elizabeth Damico",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Kathy Baker",
      "Caroline Kinlin"
     ],
     "a": [
      "Diana Macri",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gina Faccone",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Suzanne Leon",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Sara Hylan",
      "Jackie Coneeny"
     ],
     "a": [
      "Denise Bonagura",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Gina Faccone",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Suzanne Leon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kathy Baker",
      "Donna Facconerusin"
     ],
     "a": [
      "Denise Bonagura",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 3,
     "h": [
      "Nicole Tarallo",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Karen Pisano",
      "Diana Macri"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Jackie Coneeny",
      "Caroline Kinlin"
     ],
     "a": [
      "Nancy Ciappina",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Nicole Tarallo",
      "Jackie Coneeny"
     ],
     "a": [
      "Dawn Dalessio",
      "Stacey Cohen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kathy Baker",
      "Sara Hylan"
     ],
     "a": [
      "Nancy Ciappina",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Marie Walsh Mccarty",
      "Caroline Kinlin"
     ],
     "a": [
      "Suzanne Leon",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Gina Faccone",
      "Jerzie-Ann Coppola"
     ],
     "a": [
      "Elizabeth Damico",
      "Sally Sitro"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 11,
   "home": "Montville",
   "away": "Premiere",
   "time": "2026-11-05T10:30:00",
   "complete": true,
   "homePoints": 671,
   "awayPoints": 257,
   "homeGW": 31,
   "awayGW": 1,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 3,
     "h": [
      "Sarah Law",
      "Hope Lo"
     ],
     "a": [
      "Christine Pisapia",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kelly Lopinto",
      "Maria Borges"
     ],
     "a": [
      "Denise Bonagura",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Rachel Baluyot",
      "Kumi Dalton"
     ],
     "a": [
      "Karen Pisano",
      "Elizabeth Damico"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "San Yang",
      "Vera Wong"
     ],
     "a": [
      "Lenore David",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 3,
     "h": [
      "Kelly Lopinto",
      "Hope Lo"
     ],
     "a": [
      "Christine Pisapia",
      "Elizabeth Damico"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Sarah Law",
      "Angie Ratkowitz"
     ],
     "a": [
      "Denise Bonagura",
      "Diana Macri"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Maria Borges",
      "Vera Wong"
     ],
     "a": [
      "Lenore David",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Cheryl Brodsky",
      "Janine Thompson"
     ],
     "a": [
      "Linda Iacono",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Rachel Baluyot",
      "Hope Lo"
     ],
     "a": [
      "Christine Pisapia",
      "Elizabeth Damico"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "San Yang",
      "Maria Borges"
     ],
     "a": [
      "Denise Bonagura",
      "Diana Macri"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 1,
     "h": [
      "Janine Thompson",
      "Vera Wong"
     ],
     "a": [
      "Karen Pisano",
      "Lenore David"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ],
     "a": [
      "Sabrina Trunzo Dinkle",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Sarah Law",
      "Kelly Lopinto"
     ],
     "a": [
      "Christine Pisapia",
      "Diana Macri"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Rachel Baluyot",
      "Janine Thompson"
     ],
     "a": [
      "Denise Bonagura",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Debi Mcdonald",
      "Angie Ratkowitz"
     ],
     "a": [
      "Lenore David",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 1,
     "h": [
      "San Yang",
      "Kumi Dalton"
     ],
     "a": [
      "Paula De Nisc",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Angie Ratkowitz",
      "Vera Wong"
     ],
     "a": [
      "Christine Pisapia",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Cheryl Brodsky",
      "Maria Borges"
     ],
     "a": [
      "Denise Bonagura",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 2,
     "h": [
      "Sarah Law",
      "Janine Thompson"
     ],
     "a": [
      "Diana Macri",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Debi Mcdonald",
      "Rachel Baluyot"
     ],
     "a": [
      "Elizabeth Damico",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Kumi Dalton",
      "Kelly Lopinto"
     ],
     "a": [
      "Christine Pisapia",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Cheryl Brodsky",
      "Maria Borges"
     ],
     "a": [
      "Diana Macri",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Debi Mcdonald",
      "Angie Ratkowitz"
     ],
     "a": [
      "Lenore David",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "San Yang",
      "Hope Lo"
     ],
     "a": [
      "Elizabeth Damico",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Sarah Law",
      "Kumi Dalton"
     ],
     "a": [
      "Christine Pisapia",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Hope Lo",
      "Janine Thompson"
     ],
     "a": [
      "Denise Bonagura",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Maria Borges",
      "Vera Wong"
     ],
     "a": [
      "Diana Macri",
      "Karen Pisano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kelly Lopinto",
      "San Yang"
     ],
     "a": [
      "Lenore David",
      "Sally Sitro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 4,
     "h": [
      "Sarah Law",
      "Rachel Baluyot"
     ],
     "a": [
      "Denise Bonagura",
      "Lenore David"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Cheryl Brodsky",
      "Debi Mcdonald"
     ],
     "a": [
      "Diana Macri",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Janine Thompson",
      "Angie Ratkowitz"
     ],
     "a": [
      "Karen Pisano",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "San Yang",
      "Kumi Dalton"
     ],
     "a": [
      "Elizabeth Damico",
      "Sally Sitro"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 11,
   "home": "Flemington Green",
   "away": "Pickleball Lehigh Valley",
   "time": "2026-11-05T11:00:00",
   "complete": true,
   "homePoints": 677,
   "awayPoints": 407,
   "homeGW": 32,
   "awayGW": 0,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Tammy Dragon",
      "Annette Marsh"
     ],
     "a": [
      "Susan Hughes",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Elizabeth Biehl",
      "Marianne Rosato"
     ],
     "a": [
      "Ghada Abraham",
      "Kathleen Rex"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lynda Levan",
      "Diane Bracco"
     ],
     "a": [
      "Jean Dalstad",
      "Denise Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Janice Aliberti",
      "Grace Brennan"
     ],
     "a": [
      "Charlie Trapasso",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Elizabeth Biehl",
      "Lynda Levan"
     ],
     "a": [
      "Mary Marger",
      "Nami Huang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Tammy Dragon",
      "Grace Brennan"
     ],
     "a": [
      "Lynn Hauth",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jeannine Calhoun",
      "Marianne Rosato"
     ],
     "a": [
      "Ghada Abraham",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Annette Marsh",
      "Sheila Curran"
     ],
     "a": [
      "Maureen Murphy",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Tammy Dragon",
      "Jeannine Calhoun"
     ],
     "a": [
      "Jean Dalstad",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Diane Bracco",
      "Grace Brennan"
     ],
     "a": [
      "Nami Huang",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Janice Aliberti",
      "Lynda Levan"
     ],
     "a": [
      "Susan Hughes",
      "Kathleen Rex"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Elizabeth Biehl",
      "Sheila Curran"
     ],
     "a": [
      "Mary Marger",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Janice Aliberti",
      "Marianne Rosato"
     ],
     "a": [
      "Denise Stevens",
      "Mary Marger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jeannine Calhoun",
      "Sheila Curran"
     ],
     "a": [
      "Sandy Hess",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Tammy Dragon",
      "Diane Bracco"
     ],
     "a": [
      "Susan Hughes",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Elizabeth Biehl",
      "Annette Marsh"
     ],
     "a": [
      "Nami Huang",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Lynda Levan",
      "Elizabeth Biehl"
     ],
     "a": [
      "Kathleen Rex",
      "Denise Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Grace Brennan",
      "Marianne Rosato"
     ],
     "a": [
      "Lynn Hauth",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Janice Aliberti",
      "Sheila Curran"
     ],
     "a": [
      "Nami Huang",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Annette Marsh",
      "Diane Bracco"
     ],
     "a": [
      "Jean Dalstad",
      "Mary Marger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Lynda Levan",
      "Marianne Rosato"
     ],
     "a": [
      "Jean Dalstad",
      "Sandy Hess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Tammy Dragon",
      "Elizabeth Biehl"
     ],
     "a": [
      "Charlie Trapasso",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jeannine Calhoun",
      "Annette Marsh"
     ],
     "a": [
      "Susan Hughes",
      "Ghada Abraham"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Grace Brennan",
      "Diane Bracco"
     ],
     "a": [
      "Lynn Hauth",
      "Kathleen Rex"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Janice Aliberti",
      "Annette Marsh"
     ],
     "a": [
      "Denise Stevens",
      "Jenna Haas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Tammy Dragon",
      "Sheila Curran"
     ],
     "a": [
      "Susan Hughes",
      "Lynn Hauth"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Grace Brennan",
      "Marianne Rosato"
     ],
     "a": [
      "Sandy Hess",
      "Charlie Trapasso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Elizabeth Biehl",
      "Jeannine Calhoun"
     ],
     "a": [
      "Mary Marger",
      "Jean Dalstad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Tammy Dragon",
      "Janice Aliberti"
     ],
     "a": [
      "Ghada Abraham",
      "Kathleen Rex"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Jeannine Calhoun",
      "Diane Bracco"
     ],
     "a": [
      "Susan Hughes",
      "Maureen Murphy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Annette Marsh",
      "Sheila Curran"
     ],
     "a": [
      "Charlie Trapasso",
      "Nami Huang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lynda Levan",
      "Marianne Rosato"
     ],
     "a": [
      "Mary Marger",
      "Denise Stevens"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 11,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Flemington Blue",
   "time": "2026-11-05T11:00:00",
   "complete": true,
   "homePoints": 482,
   "awayPoints": 666,
   "homeGW": 4,
   "awayGW": 28,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lay Wassana",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Jessica Wormeck",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Eileen Clark",
      "Kara Chubrik"
     ],
     "a": [
      "Meghan Klein",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lynette Pil",
      "Sultane Cosaj"
     ],
     "a": [
      "Monika Torbus",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Joyce Chedid"
     ],
     "a": [
      "Maureen Dazzo",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Joyce Chedid"
     ],
     "a": [
      "Jessica Wormeck",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Lay Wassana",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Maureen Dazzo",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Kara Chubrik"
     ],
     "a": [
      "Karen Waldon",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Lynette Pil",
      "Sultane Cosaj"
     ],
     "a": [
      "Peggy Matzen",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Lynette Pil"
     ],
     "a": [
      "Jessica Wormeck",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Karen Waldon",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Lay Wassana",
      "Kara Chubrik"
     ],
     "a": [
      "Monika Torbus",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Joyce Chedid",
      "Sultane Cosaj"
     ],
     "a": [
      "Nancy Cook",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lynne Silber",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Jessica Wormeck",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Lynette Pil"
     ],
     "a": [
      "Peggy Matzen",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Joyce Chedid",
      "Sultane Cosaj"
     ],
     "a": [
      "Monika Torbus",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lay Wassana",
      "Kara Chubrik"
     ],
     "a": [
      "Karen Waldon",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lay Wassana",
      "Eileen Clark"
     ],
     "a": [
      "Christine Ziegler",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Lynette Pil",
      "Kara Chubrik"
     ],
     "a": [
      "Jessica Wormeck",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Sultane Cosaj"
     ],
     "a": [
      "Monika Torbus",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Joyce Chedid"
     ],
     "a": [
      "Holly Ferguson",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Lynne Silber",
      "Sultane Cosaj"
     ],
     "a": [
      "Monika Torbus",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Lynette Pil",
      "Kara Chubrik"
     ],
     "a": [
      "Maureen Dazzo",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Lay Wassana",
      "Eileen Clark"
     ],
     "a": [
      "Jessica Wormeck",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Joyce Chedid"
     ],
     "a": [
      "Christine Ziegler",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Joyce Chedid"
     ],
     "a": [
      "Maureen Dazzo",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Lynette Pil",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Jessica Wormeck",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Sultane Cosaj"
     ],
     "a": [
      "Meghan Klein",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Lay Wassana",
      "Lynne Silber"
     ],
     "a": [
      "Holly Ferguson",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lynette Pil",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Jessica Wormeck",
      "Monika Torbus"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kara Chubrik",
      "Joyce Chedid"
     ],
     "a": [
      "Christine Ziegler",
      "Meghan Klein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Eileen Clark",
      "Sultane Cosaj"
     ],
     "a": [
      "Karen Waldon",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Lay Wassana",
      "Lynne Silber"
     ],
     "a": [
      "Maureen Dazzo",
      "Nancy Cook"
     ]
    }
   ],
   "subs": [
    "Joyce Chedid",
    "Lynette Pil",
    "Sultane Cosaj"
   ]
  },
  {
   "result": "away",
   "week": 11,
   "home": "PKLD",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2026-11-05T11:00:00",
   "complete": true,
   "homePoints": 565,
   "awayPoints": 617,
   "homeGW": 13,
   "awayGW": 19,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Linda Johns"
     ],
     "a": [
      "Sally Webb",
      "Amy Wondrack"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Olga Kim",
      "Olga Turova"
     ],
     "a": [
      "Tina Cros",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Marina Berger",
      "Marina Volpe"
     ],
     "a": [
      "Melissa Mcconnell",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kayla Gipson",
      "Paula Cushing"
     ],
     "a": [
      "Corinne Palma",
      "Donna Finn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Linda Johns"
     ],
     "a": [
      "Sally Webb",
      "Wendi Wolanske"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Marina Berger",
      "Marina Volpe"
     ],
     "a": [
      "Kathleen Lynch",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Olga Turova",
      "Olga Kim"
     ],
     "a": [
      "Susana Palumbo",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Paula Cushing",
      "Kayla Gipson"
     ],
     "a": [
      "Amy Wondrack",
      "Donna Finn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 3,
     "as": 21,
     "h": [
      "Linda Johns",
      "Olga Turova"
     ],
     "a": [
      "Sally Webb",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Olga Kim",
      "Maureen Bruno"
     ],
     "a": [
      "Amy Wondrack",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Marina Berger",
      "Paula Cushing"
     ],
     "a": [
      "Tina Cros",
      "Corinne Palma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Marina Volpe",
      "Kayla Gipson"
     ],
     "a": [
      "Karyn Jarmer",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Olga Kim",
      "Maureen Bruno"
     ],
     "a": [
      "Sally Webb",
      "Susana Palumbo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Linda Johns",
      "Olga Turova"
     ],
     "a": [
      "Tina Cros",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Marina Berger",
      "Paula Cushing"
     ],
     "a": [
      "Wendi Wolanske",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Marina Volpe",
      "Kayla Gipson"
     ],
     "a": [
      "Donna Finn",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Linda Johns",
      "Olga Kim"
     ],
     "a": [
      "Sally Webb",
      "Corinne Palma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Olga Turova"
     ],
     "a": [
      "Amy Wondrack",
      "Tina Cros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Paula Cushing",
      "Marina Volpe"
     ],
     "a": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Marina Berger",
      "Kayla Gipson"
     ],
     "a": [
      "Susana Palumbo",
      "Toni Demaio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Paula Cushing",
      "Marina Volpe"
     ],
     "a": [
      "Amy Wondrack",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 3,
     "as": 21,
     "h": [
      "Linda Johns",
      "Olga Kim"
     ],
     "a": [
      "Wendi Wolanske",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Maureen Bruno",
      "Olga Turova"
     ],
     "a": [
      "Susana Palumbo",
      "Karyn Jarmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Marina Berger",
      "Kayla Gipson"
     ],
     "a": [
      "Toni Demaio",
      "Donna Finn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Olga Turova"
     ],
     "a": [
      "Sally Webb",
      "Tina Cros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Kayla Gipson",
      "Maureen Bruno"
     ],
     "a": [
      "Wendi Wolanske",
      "Corinne Palma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marina Berger",
      "Linda Johns"
     ],
     "a": [
      "Karyn Jarmer",
      "Donna Finn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Paula Cushing",
      "Olga Kim"
     ],
     "a": [
      "Melissa Mcconnell",
      "Kathleen Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Olga Kim",
      "Kayla Gipson"
     ],
     "a": [
      "Sally Webb",
      "Amy Wondrack"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Marina Berger",
      "Linda Johns"
     ],
     "a": [
      "Susana Palumbo",
      "Corinne Palma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Olga Turova"
     ],
     "a": [
      "Wendi Wolanske",
      "Kimberley Levins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Paula Cushing",
      "Maureen Bruno"
     ],
     "a": [
      "Kathleen Lynch",
      "Toni Demaio"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 11,
   "home": "Life Time Red Bank",
   "away": "Picklr Newtown",
   "time": "2026-11-05T11:30:00",
   "complete": true,
   "homePoints": 635,
   "awayPoints": 532,
   "homeGW": 26,
   "awayGW": 6,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gina Faccone",
      "Rachel Levkov"
     ],
     "a": [
      "Rachel Mcgowan",
      "Esha Gajjar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kathy Baker",
      "Caroline Kinlin"
     ],
     "a": [
      "Lori Wild",
      "Virginie Boutin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jackie Coneeny",
      "Donna Facconerusin"
     ],
     "a": [
      "Pam Mcdannell",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kathleen Nitti",
      "Brittany Messing"
     ],
     "a": [
      "Sulyn Kulick",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Rachel Levkov",
      "Caroline Kinlin"
     ],
     "a": [
      "Esha Gajjar",
      "Rachel Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Jackie Coneeny",
      "Sara Hylan"
     ],
     "a": [
      "Virginie Boutin",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gina Faccone",
      "Brittany Messing"
     ],
     "a": [
      "Sulyn Kulick",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kathleen Nitti",
      "Marian Kingston"
     ],
     "a": [
      "Pam Mcdannell",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Caroline Kinlin",
      "Donna Facconerusin"
     ],
     "a": [
      "Rachel Mcgowan",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kathy Baker",
      "Kathleen Nitti"
     ],
     "a": [
      "Virginie Boutin",
      "Esha Gajjar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Rachel Levkov",
      "Brittany Messing"
     ],
     "a": [
      "Lori Wild",
      "Sulyn Kulick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Marian Kingston",
      "Sara Hylan"
     ],
     "a": [
      "Pam Mcdannell",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Gina Faccone",
      "Kathy Baker"
     ],
     "a": [
      "Virginie Boutin",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sara Hylan",
      "Rachel Levkov"
     ],
     "a": [
      "Lori Wild",
      "Esha Gajjar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Brittany Messing",
      "Marian Kingston"
     ],
     "a": [
      "Pam Mcdannell",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ],
     "a": [
      "Suzi French",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Marian Kingston",
      "Donna Facconerusin"
     ],
     "a": [
      "Sulyn Kulick",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kathleen Nitti",
      "Gina Faccone"
     ],
     "a": [
      "Rachel Mcgowan",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Rachel Levkov",
      "Brittany Messing"
     ],
     "a": [
      "Virginie Boutin",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kathy Baker",
      "Jackie Coneeny"
     ],
     "a": [
      "Pam Mcdannell",
      "Holli Lish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kathleen Nitti",
      "Kathy Baker"
     ],
     "a": [
      "Pam Mcdannell",
      "Rachel Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Gina Faccone",
      "Brittany Messing"
     ],
     "a": [
      "Virginie Boutin",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sara Hylan",
      "Caroline Kinlin"
     ],
     "a": [
      "Lisa Yuskevich",
      "Esha Gajjar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Marian Kingston",
      "Jackie Coneeny"
     ],
     "a": [
      "Holli Lish",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kathleen Nitti",
      "Gina Faccone"
     ],
     "a": [
      "Rachel Mcgowan",
      "Pam Mcdannell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Rachel Levkov",
      "Marian Kingston"
     ],
     "a": [
      "Esha Gajjar",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kathy Baker",
      "Donna Facconerusin"
     ],
     "a": [
      "Holli Lish",
      "Jacqueline Hillgrube"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ],
     "a": [
      "Lori Wild",
      "Suzi French"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sara Hylan",
      "Donna Facconerusin"
     ],
     "a": [
      "Esha Gajjar",
      "Lori Wild"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kathleen Nitti",
      "Rachel Levkov"
     ],
     "a": [
      "Holli Lish",
      "Rachel Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Gina Faccone",
      "Kathy Baker"
     ],
     "a": [
      "Virginie Boutin",
      "Lisa Yuskevich"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Marian Kingston",
      "Brittany Messing"
     ],
     "a": [
      "Jacqueline Hillgrube",
      "Suzi French"
     ]
    }
   ],
   "subs": [
    "Lisa Yuskevich"
   ]
  },
  {
   "result": "away",
   "week": 12,
   "home": "PKLD",
   "away": "Life Time Red Bank",
   "time": "2026-11-12T11:00:00",
   "complete": true,
   "homePoints": 558,
   "awayPoints": 639,
   "homeGW": 11,
   "awayGW": 21,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Maureen Bruno",
      "Olga Kim"
     ],
     "a": [
      "Caroline Kinlin",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Olga Turova",
      "Linda Johns"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jasmine Ho",
      "Marina Volpe"
     ],
     "a": [
      "Nicole Tarallo",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Marina Berger",
      "Paula Cushing"
     ],
     "a": [
      "Brittany Messing",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Olga Turova",
      "Linda Johns"
     ],
     "a": [
      "Rachel Levkov",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Marina Berger",
      "Paula Cushing"
     ],
     "a": [
      "Nicole Tarallo",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Jasmine Ho"
     ],
     "a": [
      "Gina Faccone",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Marina Volpe",
      "Olga Kim"
     ],
     "a": [
      "Kathleen Nitti",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Olga Kim",
      "Olga Turova"
     ],
     "a": [
      "Marian Kingston",
      "Nicole Tarallo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Paula Cushing"
     ],
     "a": [
      "Gina Faccone",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Linda Johns"
     ],
     "a": [
      "Rachel Levkov",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Jasmine Ho",
      "Marina Berger"
     ],
     "a": [
      "Brittany Messing",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Marina Volpe",
      "Paula Cushing"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Marina Berger",
      "Jasmine Ho"
     ],
     "a": [
      "Marian Kingston",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Linda Johns"
     ],
     "a": [
      "Gina Faccone",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Olga Kim",
      "Olga Turova"
     ],
     "a": [
      "Rachel Levkov",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Olga Kim",
      "Linda Johns"
     ],
     "a": [
      "Brittany Messing",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Jasmine Ho",
      "Paula Cushing"
     ],
     "a": [
      "Jackie Coneeny",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Maureen Bruno",
      "Olga Turova"
     ],
     "a": [
      "Rachel Levkov",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Marina Volpe",
      "Marina Berger"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Marina Berger"
     ],
     "a": [
      "Kathy Baker",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Olga Kim",
      "Linda Johns"
     ],
     "a": [
      "Rachel Levkov",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jasmine Ho",
      "Paula Cushing"
     ],
     "a": [
      "Marian Kingston",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Maureen Bruno",
      "Olga Turova"
     ],
     "a": [
      "Gina Faccone",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jasmine Ho",
      "Linda Johns"
     ],
     "a": [
      "Rachel Levkov",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Marina Berger",
      "Olga Turova"
     ],
     "a": [
      "Marian Kingston",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Marina Volpe",
      "Olga Kim"
     ],
     "a": [
      "Jackie Coneeny",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Maureen Bruno",
      "Paula Cushing"
     ],
     "a": [
      "Brittany Messing",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Paula Cushing",
      "Olga Kim"
     ],
     "a": [
      "Caroline Kinlin",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Marina Berger",
      "Maureen Bruno"
     ],
     "a": [
      "Brittany Messing",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Marina Volpe",
      "Olga Turova"
     ],
     "a": [
      "Rachel Levkov",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jasmine Ho",
      "Linda Johns"
     ],
     "a": [
      "Gina Faccone",
      "Kathleen Nitti"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 12,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Montville",
   "time": "2026-11-12T11:00:00",
   "complete": true,
   "homePoints": 549,
   "awayPoints": 644,
   "homeGW": 9,
   "awayGW": 23,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "San Yang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sushma Rayapudi",
      "Rani Borusu"
     ],
     "a": [
      "Janine Thompson",
      "Vera Wong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Megan Curren",
      "Kara Chubrik"
     ],
     "a": [
      "Jess Cox",
      "Theresa Corderi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lay Wassana",
      "Eileen Clark"
     ],
     "a": [
      "Hope Lo",
      "Rachel Baluyot"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Lay Wassana",
      "Eileen Clark"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Sushma Rayapudi",
      "Rani Borusu"
     ],
     "a": [
      "Hope Lo",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Megan Curren",
      "Kara Chubrik"
     ],
     "a": [
      "Jess Cox",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Nikki Nigro",
      "Tanyalak Sawangpak"
     ],
     "a": [
      "Theresa Corderi",
      "Rachel Baluyot"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Lay Wassana"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Megan Curren"
     ],
     "a": [
      "San Yang",
      "Vera Wong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Kara Chubrik",
      "Sushma Rayapudi"
     ],
     "a": [
      "Ly Kim",
      "Rachel Baluyot"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Rani Borusu",
      "Eileen Clark"
     ],
     "a": [
      "Maria Borges",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Megan Curren"
     ],
     "a": [
      "Amanda Collins",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kara Chubrik",
      "Sushma Rayapudi"
     ],
     "a": [
      "Hope Lo",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Rani Borusu"
     ],
     "a": [
      "Jess Cox",
      "Rachel Baluyot"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Tanyalak Sawangpak",
      "Lay Wassana"
     ],
     "a": [
      "Theresa Corderi",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Rani Borusu"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Lay Wassana",
      "Sushma Rayapudi"
     ],
     "a": [
      "San Yang",
      "Hope Lo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Nikki Nigro",
      "Kara Chubrik"
     ],
     "a": [
      "Amanda Collins",
      "Vera Wong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Megan Curren"
     ],
     "a": [
      "Theresa Corderi",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Megan Curren"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Nikki Nigro",
      "Kara Chubrik"
     ],
     "a": [
      "Hope Lo",
      "Amanda Collins"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Tanyalak Sawangpak",
      "Rani Borusu"
     ],
     "a": [
      "Janine Thompson",
      "Rachel Baluyot"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sushma Rayapudi",
      "Lay Wassana"
     ],
     "a": [
      "Maria Borges",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Rani Borusu",
      "Lay Wassana"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Maria Borges"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Megan Curren"
     ],
     "a": [
      "San Yang",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sushma Rayapudi",
      "Nikki Nigro"
     ],
     "a": [
      "Janine Thompson",
      "Vera Wong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Kara Chubrik"
     ],
     "a": [
      "Theresa Corderi",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Tanyalak Sawangpak",
      "Megan Curren"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Rani Borusu",
      "Lay Wassana"
     ],
     "a": [
      "San Yang",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Eileen Clark",
      "Kara Chubrik"
     ],
     "a": [
      "Jess Cox",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Sushma Rayapudi",
      "Nikki Nigro"
     ],
     "a": [
      "Amanda Collins",
      "Vera Wong"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 12,
   "home": "Flemington Blue",
   "away": "Flemington Green",
   "time": "2026-11-12T11:00:00",
   "complete": true,
   "homePoints": 573,
   "awayPoints": 633,
   "homeGW": 11,
   "awayGW": 21,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kelly Bowers",
      "Mary Brashier"
     ],
     "a": [
      "Julia Hollman",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Maureen Dazzo",
      "Christine Ziegler"
     ],
     "a": [
      "Janice Aliberti",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Monika Torbus",
      "Jessica Wormeck"
     ],
     "a": [
      "Annette Marsh",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Nancy Cook",
      "Peggy Matzen"
     ],
     "a": [
      "Jamie Levin",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Maureen Dazzo",
      "Christine Ziegler"
     ],
     "a": [
      "Jeannine Calhoun",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jessica Wormeck",
      "Monika Torbus"
     ],
     "a": [
      "Annette Marsh",
      "Laura Govan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Mary Brashier",
      "Kelly Bowers"
     ],
     "a": [
      "Julia Hollman",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Holly Ferguson",
      "Nancy Cook"
     ],
     "a": [
      "Jamie Levin",
      "Janice Aliberti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Mary Brashier",
      "Monika Torbus"
     ],
     "a": [
      "Julia Hollman",
      "Laura Govan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kelly Bowers",
      "Jessica Wormeck"
     ],
     "a": [
      "Janice Aliberti",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Nancy Cook",
      "Holly Ferguson"
     ],
     "a": [
      "Jeannine Calhoun",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Peggy Matzen",
      "Maureen Dazzo"
     ],
     "a": [
      "Sheila Curran",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Monika Torbus",
      "Mary Brashier"
     ],
     "a": [
      "Elizabeth Biehl",
      "Laura Govan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kelly Bowers",
      "Jessica Wormeck"
     ],
     "a": [
      "Julia Hollman",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Maureen Dazzo",
      "Holly Ferguson"
     ],
     "a": [
      "Janice Aliberti",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Christine Ziegler",
      "Nancy Cook"
     ],
     "a": [
      "Jeannine Calhoun",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kelly Bowers",
      "Christine Ziegler"
     ],
     "a": [
      "Jeannine Calhoun",
      "Laura Govan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Monika Torbus",
      "Maureen Dazzo"
     ],
     "a": [
      "Julia Hollman",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Mary Brashier",
      "Jessica Wormeck"
     ],
     "a": [
      "Elizabeth Biehl",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Holly Ferguson",
      "Peggy Matzen"
     ],
     "a": [
      "Annette Marsh",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Christine Ziegler",
      "Monika Torbus"
     ],
     "a": [
      "Julia Hollman",
      "Janice Aliberti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Kelly Bowers",
      "Nancy Cook"
     ],
     "a": [
      "Jamie Levin",
      "Laura Govan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jessica Wormeck",
      "Mary Brashier"
     ],
     "a": [
      "Lynda Levan",
      "Annette Marsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Peggy Matzen",
      "Holly Ferguson"
     ],
     "a": [
      "Diane Bracco",
      "Sheila Curran"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Maureen Dazzo",
      "Mary Brashier"
     ],
     "a": [
      "Janice Aliberti",
      "Laura Govan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Monika Torbus",
      "Nancy Cook"
     ],
     "a": [
      "Julia Hollman",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kelly Bowers",
      "Christine Ziegler"
     ],
     "a": [
      "Elizabeth Biehl",
      "Jamie Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Jessica Wormeck",
      "Peggy Matzen"
     ],
     "a": [
      "Lynda Levan",
      "Diane Bracco"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Mary Brashier",
      "Maureen Dazzo"
     ],
     "a": [
      "Julia Hollman",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Christine Ziegler",
      "Monika Torbus"
     ],
     "a": [
      "Janice Aliberti",
      "Lynda Levan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jessica Wormeck",
      "Peggy Matzen"
     ],
     "a": [
      "Sheila Curran",
      "Laura Govan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Kelly Bowers",
      "Holly Ferguson"
     ],
     "a": [
      "Jeannine Calhoun",
      "Annette Marsh"
     ]
    }
   ],
   "subs": [
    "Laura Govan"
   ]
  },
  {
   "result": "home",
   "week": 12,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Premiere",
   "time": "2026-11-12T12:00:00",
   "complete": true,
   "homePoints": 672,
   "awayPoints": 307,
   "homeGW": 32,
   "awayGW": 0,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Susana Palumbo",
      "Toni Demaio"
     ],
     "a": [
      "Dawn Dalessio",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Donna Finn",
      "Corinne Palma"
     ],
     "a": [
      "Denise Bonagura",
      "Lenore David"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 4,
     "h": [
      "Melissa Mcconnell",
      "Kimberley Levins"
     ],
     "a": [
      "Diana Macri",
      "Elizabeth Damico"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 3,
     "h": [
      "Sally Webb",
      "Tina Cros"
     ],
     "a": [
      "Linda Iacono",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Toni Demaio",
      "Donna Finn"
     ],
     "a": [
      "Denise Bonagura",
      "Dawn Dalessio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 4,
     "h": [
      "Sally Webb",
      "Karyn Jarmer"
     ],
     "a": [
      "Diana Macri",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Wendi Wolanske",
      "Darragh Odonnell"
     ],
     "a": [
      "Lenore David",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Virginia Kenny",
      "Kimberley Levins"
     ],
     "a": [
      "Elizabeth Damico",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Tina Cros",
      "Susana Palumbo"
     ],
     "a": [
      "Dawn Dalessio",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Melissa Mcconnell",
      "Karyn Jarmer"
     ],
     "a": [
      "Denise Bonagura",
      "Elizabeth Damico"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Sally Webb",
      "Corinne Palma"
     ],
     "a": [
      "Diana Macri",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Kimberley Levins",
      "Wendi Wolanske"
     ],
     "a": [
      "Lenore David",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Donna Finn",
      "Darragh Odonnell"
     ],
     "a": [
      "Paula De Nisc",
      "Elizabeth Damico"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Sally Webb",
      "Toni Demaio"
     ],
     "a": [
      "Dawn Dalessio",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Susana Palumbo",
      "Virginia Kenny"
     ],
     "a": [
      "Denise Bonagura",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 4,
     "h": [
      "Tina Cros",
      "Kimberley Levins"
     ],
     "a": [
      "Diana Macri",
      "Lenore David"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Wendi Wolanske",
      "Karyn Jarmer"
     ],
     "a": [
      "Lenore David",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Tina Cros",
      "Corinne Palma"
     ],
     "a": [
      "Dawn Dalessio",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Melissa Mcconnell",
      "Virginia Kenny"
     ],
     "a": [
      "Denise Bonagura",
      "Diana Macri"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sally Webb",
      "Donna Finn"
     ],
     "a": [
      "Elizabeth Damico",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Susana Palumbo",
      "Kimberley Levins"
     ],
     "a": [
      "Linda Iacono",
      "Diana Macri"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Virginia Kenny",
      "Darragh Odonnell"
     ],
     "a": [
      "Dawn Dalessio",
      "Denise Bonagura"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Wendi Wolanske",
      "Corinne Palma"
     ],
     "a": [
      "Lenore David",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Karyn Jarmer",
      "Toni Demaio"
     ],
     "a": [
      "Elizabeth Damico",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 1,
     "h": [
      "Tina Cros",
      "Kimberley Levins"
     ],
     "a": [
      "Diana Macri",
      "Paula De Nisc"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Donna Finn",
      "Darragh Odonnell"
     ],
     "a": [
      "Dawn Dalessio",
      "Elizabeth Damico"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Corinne Palma",
      "Virginia Kenny"
     ],
     "a": [
      "Denise Bonagura",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Sally Webb",
      "Melissa Mcconnell"
     ],
     "a": [
      "Lenore David",
      "Sabrina Trunzo Dinkle"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Sally Webb",
      "Kimberley Levins"
     ],
     "a": [
      "Elizabeth Damico",
      "Linda Iacono"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 4,
     "h": [
      "Toni Demaio",
      "Darragh Odonnell"
     ],
     "a": [
      "Dawn Dalessio",
      "Diana Macri"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Karyn Jarmer",
      "Melissa Mcconnell"
     ],
     "a": [
      "Denise Bonagura",
      "Lenore David"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Susana Palumbo",
      "Wendi Wolanske"
     ],
     "a": [
      "Paula De Nisc",
      "Sabrina Trunzo Dinkle"
     ]
    }
   ],
   "subs": []
  }
 ],
 "playoffs": [
  {
   "result": "home",
   "round": 1,
   "home": "Montville",
   "away": "Flemington Blue",
   "time": "2026-11-19T10:30:00",
   "complete": true,
   "homeSeed": 2,
   "awaySeed": 3,
   "game": 4,
   "homePoints": 659,
   "awayPoints": 553,
   "homeGW": 25,
   "awayGW": 7,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Sarah Law",
      "Ronnie Kostak"
     ],
     "a": [
      "Johanna Kreilick",
      "Mary Brashier"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ],
     "a": [
      "Karen Waldon",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Ani Stone",
      "Kelly Lopinto"
     ],
     "a": [
      "Maureen Dazzo",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jess Cox",
      "Janine Thompson"
     ],
     "a": [
      "Nancy Cook",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sarah Law",
      "Joanne Rim"
     ],
     "a": [
      "Johanna Kreilick",
      "Mary Brashier"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ronnie Kostak",
      "Vilayvanh Sysounthone"
     ],
     "a": [
      "Karen Waldon",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "San Yang",
      "Kumi Dalton"
     ],
     "a": [
      "Nancy Cook",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jess Cox",
      "Theresa Corderi"
     ],
     "a": [
      "Maureen Dazzo",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jess Cox",
      "Kelly Lopinto"
     ],
     "a": [
      "Kelly Bowers",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ani Stone",
      "Ronnie Kostak"
     ],
     "a": [
      "Mary Brashier",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ],
     "a": [
      "Karen Waldon",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Janine Thompson",
      "Kumi Dalton"
     ],
     "a": [
      "Peggy Matzen",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ani Stone",
      "Sarah Law"
     ],
     "a": [
      "Johanna Kreilick",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jess Cox",
      "Kelly Lopinto"
     ],
     "a": [
      "Maureen Dazzo",
      "Mary Brashier"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ronnie Kostak",
      "Maria Borges"
     ],
     "a": [
      "Karen Waldon",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kumi Dalton",
      "San Yang"
     ],
     "a": [
      "Peggy Matzen",
      "Holly Ferguson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ani Stone",
      "San Yang"
     ],
     "a": [
      "Johanna Kreilick",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Ronnie Kostak",
      "Sarah Law"
     ],
     "a": [
      "Karen Waldon",
      "Mary Brashier"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Vilayvanh Sysounthone",
      "Maria Borges"
     ],
     "a": [
      "Maureen Dazzo",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Theresa Corderi",
      "Kelly Lopinto"
     ],
     "a": [
      "Holly Ferguson",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ronnie Kostak",
      "Vilayvanh Sysounthone"
     ],
     "a": [
      "Mary Brashier",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kelly Lopinto",
      "Theresa Corderi"
     ],
     "a": [
      "Karen Waldon",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Janine Thompson",
      "Kumi Dalton"
     ],
     "a": [
      "Kelly Bowers",
      "Peggy Matzen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jess Cox",
      "Joanne Rim"
     ],
     "a": [
      "Nancy Cook",
      "Johanna Kreilick"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jess Cox",
      "Sarah Law"
     ],
     "a": [
      "Johanna Kreilick",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ani Stone",
      "Joanne Rim"
     ],
     "a": [
      "Mary Brashier",
      "Kelly Bowers"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 29,
     "as": 27,
     "h": [
      "Vilayvanh Sysounthone",
      "San Yang"
     ],
     "a": [
      "Karen Waldon",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Theresa Corderi",
      "Maria Borges"
     ],
     "a": [
      "Holly Ferguson",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Joanne Rim",
      "Sarah Law"
     ],
     "a": [
      "Johanna Kreilick",
      "Karen Waldon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Ani Stone",
      "Kelly Lopinto"
     ],
     "a": [
      "Kelly Bowers",
      "Nancy Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Janine Thompson",
      "San Yang"
     ],
     "a": [
      "Holly Ferguson",
      "Mary Brashier"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Maria Borges",
      "Theresa Corderi"
     ],
     "a": [
      "Maureen Dazzo",
      "Peggy Matzen"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": null,
   "round": 1,
   "home": "Flemington Green",
   "away": "Bye",
   "time": "2026-11-19T11:00:00",
   "complete": false,
   "homeSeed": 1,
   "awaySeed": null,
   "game": 3
  },
  {
   "result": "home",
   "round": 1,
   "home": "Life Time Red Bank",
   "away": "PKLD",
   "time": "2026-11-19T11:30:00",
   "complete": true,
   "homeSeed": 2,
   "awaySeed": 3,
   "game": 2,
   "homePoints": 655,
   "awayPoints": 524,
   "homeGW": 23,
   "awayGW": 9,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Rachel Levkov",
      "Gina Faccone"
     ],
     "a": [
      "Jasmine Ho",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Marian Kingston",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Marina Berger",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Kathy Baker",
      "Kathleen Nitti"
     ],
     "a": [
      "Marina Volpe",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Brittany Messing",
      "Caroline Kinlin"
     ],
     "a": [
      "Maureen Bruno",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Gina Faccone",
      "Kathleen Nitti"
     ],
     "a": [
      "Kayla Gipson",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Caroline Kinlin",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Jasmine Ho",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kathy Baker",
      "Brittany Messing"
     ],
     "a": [
      "Marina Berger",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Rachel Levkov",
      "Jackie Coneeny"
     ],
     "a": [
      "Maureen Bruno",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Gina Faccone",
      "Kathy Baker"
     ],
     "a": [
      "Paula Cushing",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Brittany Messing",
      "Marian Kingston"
     ],
     "a": [
      "Jasmine Ho",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Rachel Levkov",
      "Caroline Kinlin"
     ],
     "a": [
      "Maureen Bruno",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kathleen Nitti",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Kayla Gipson",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rachel Levkov",
      "Kathy Baker"
     ],
     "a": [
      "Marina Berger",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gina Faccone",
      "Kathleen Nitti"
     ],
     "a": [
      "Jasmine Ho",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Brittany Messing",
      "Marian Kingston"
     ],
     "a": [
      "Maureen Bruno",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jackie Coneeny",
      "Caroline Kinlin"
     ],
     "a": [
      "Kayla Gipson",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gina Faccone",
      "Kathy Baker"
     ],
     "a": [
      "Paula Cushing",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Rachel Levkov",
      "Jackie Coneeny"
     ],
     "a": [
      "Jasmine Ho",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kathleen Nitti",
      "Marian Kingston"
     ],
     "a": [
      "Marina Berger",
      "Olga Turova"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Brittany Messing",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Maureen Bruno",
      "Kayla Gipson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kathy Baker",
      "Jackie Coneeny"
     ],
     "a": [
      "Olga Turova",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Gina Faccone",
      "Marian Kingston"
     ],
     "a": [
      "Jasmine Ho",
      "Marina Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kathleen Nitti",
      "Brittany Messing"
     ],
     "a": [
      "Marina Volpe",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Rachel Levkov",
      "Caroline Kinlin"
     ],
     "a": [
      "Maureen Bruno",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Rachel Levkov",
      "Kathleen Nitti"
     ],
     "a": [
      "Jasmine Ho",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Marie Walsh Mccarty",
      "Jackie Coneeny"
     ],
     "a": [
      "Marina Berger",
      "Linda Johns"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Marian Kingston",
      "Caroline Kinlin"
     ],
     "a": [
      "Marina Volpe",
      "Maureen Bruno"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 4,
     "h": [
      "Gina Faccone",
      "Brittany Messing"
     ],
     "a": [
      "Kayla Gipson",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Rachel Levkov",
      "Gina Faccone"
     ],
     "a": [
      "Maureen Bruno",
      "Paula Cushing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Kathy Baker",
      "Kathleen Nitti"
     ],
     "a": [
      "Jasmine Ho",
      "Marina Volpe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Brittany Messing",
      "Marie Walsh Mccarty"
     ],
     "a": [
      "Marina Berger",
      "Linda Seemann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ],
     "a": [
      "Kayla Gipson",
      "Olga Turova"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": null,
   "round": 1,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Bye",
   "time": "2026-11-19T12:00:00",
   "complete": false,
   "homeSeed": 1,
   "awaySeed": null,
   "game": 1
  },
  {
   "result": "away",
   "round": 2,
   "home": "Flemington Green",
   "away": "Montville",
   "time": "2026-12-03T11:00:00",
   "complete": true,
   "homeSeed": 1,
   "awaySeed": 2,
   "game": 2,
   "homePoints": 494,
   "awayPoints": 660,
   "homeGW": 7,
   "awayGW": 25,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Tammy Dragon",
      "Julia Hollman"
     ],
     "a": [
      "Kelly Lopinto",
      "Marie Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Janice Aliberti",
      "Lynda Levan"
     ],
     "a": [
      "Sarah Law",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Elizabeth Biehl",
      "Annette Marsh"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sheila Curran",
      "Jamie Levin"
     ],
     "a": [
      "Ani Stone",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lynda Levan",
      "Annette Marsh"
     ],
     "a": [
      "Maria Borges",
      "Vilayvanh Sysounthone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Janice Aliberti",
      "Jamie Levin"
     ],
     "a": [
      "Ronnie Kostak",
      "Marie Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Julia Hollman",
      "Elizabeth Biehl"
     ],
     "a": [
      "Ani Stone",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Tammy Dragon",
      "Grace Brennan"
     ],
     "a": [
      "Jess Cox",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Elizabeth Biehl",
      "Jamie Levin"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Annette Marsh",
      "Sheila Curran"
     ],
     "a": [
      "Maria Borges",
      "Cheryl Brodsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Julia Hollman",
      "Janice Aliberti"
     ],
     "a": [
      "Ly Kim",
      "Marie Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Tammy Dragon",
      "Lynda Levan"
     ],
     "a": [
      "Ani Stone",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Tammy Dragon",
      "Julia Hollman"
     ],
     "a": [
      "Jess Cox",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Sheila Curran",
      "Grace Brennan"
     ],
     "a": [
      "Sarah Law",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Lynda Levan",
      "Jamie Levin"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Janice Aliberti",
      "Elizabeth Biehl"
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
     "as": 19,
     "h": [
      "Tammy Dragon",
      "Annette Marsh"
     ],
     "a": [
      "Joanne Rim",
      "Marie Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Julia Hollman",
      "Lynda Levan"
     ],
     "a": [
      "Jess Cox",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Janice Aliberti",
      "Sheila Curran"
     ],
     "a": [
      "Cheryl Brodsky",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Elizabeth Biehl",
      "Grace Brennan"
     ],
     "a": [
      "Sarah Law",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Julia Hollman",
      "Jamie Levin"
     ],
     "a": [
      "Ani Stone",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Janice Aliberti",
      "Annette Marsh"
     ],
     "a": [
      "Kelly Lopinto",
      "Marie Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Lynda Levan",
      "Grace Brennan"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Tammy Dragon",
      "Elizabeth Biehl"
     ],
     "a": [
      "Cheryl Brodsky",
      "Ly Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jamie Levin",
      "Sheila Curran"
     ],
     "a": [
      "Sarah Law",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Tammy Dragon",
      "Janice Aliberti"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Elizabeth Biehl",
      "Lynda Levan"
     ],
     "a": [
      "Ani Stone",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Annette Marsh",
      "Grace Brennan"
     ],
     "a": [
      "Joanne Rim",
      "Marie Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Elizabeth Biehl",
      "Sheila Curran"
     ],
     "a": [
      "Jess Cox",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Lynda Levan",
      "Jamie Levin"
     ],
     "a": [
      "Ani Stone",
      "Joanne Rim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Tammy Dragon",
      "Janice Aliberti"
     ],
     "a": [
      "Sarah Law",
      "Kelly Lopinto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Grace Brennan",
      "Annette Marsh"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Marie Chen"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "round": 2,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Life Time Red Bank",
   "time": "2026-12-03T12:00:00",
   "complete": true,
   "homeSeed": 1,
   "awaySeed": 2,
   "game": 1,
   "homePoints": 611,
   "awayPoints": 654,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Deborah Muschio",
      "Corinne Palma"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Shanasia Bagnol",
      "Sally Webb"
     ],
     "a": [
      "Gina Faccone",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Kimberley Levins",
      "Susana Palumbo"
     ],
     "a": [
      "Brittany Messing",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Amy Wondrack",
      "Wendi Wolanske"
     ],
     "a": [
      "Kathy Baker",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Corinne Palma",
      "Darragh Odonnell"
     ],
     "a": [
      "Marian Kingston",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Deborah Muschio",
      "Virginia Kenny"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Shanasia Bagnol",
      "Amy Wondrack"
     ],
     "a": [
      "Kathy Baker",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Sally Webb",
      "Tina Cros"
     ],
     "a": [
      "Gina Faccone",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Shanasia Bagnol",
      "Tina Cros"
     ],
     "a": [
      "Brittany Messing",
      "Jerzie-Ann Coppola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Amy Wondrack",
      "Wendi Wolanske"
     ],
     "a": [
      "Kathleen Nitti",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Sally Webb",
      "Kimberley Levins"
     ],
     "a": [
      "Gina Faccone",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Susana Palumbo",
      "Virginia Kenny"
     ],
     "a": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Shanasia Bagnol",
      "Kimberley Levins"
     ],
     "a": [
      "Jackie Coneeny",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Tina Cros",
      "Corinne Palma"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Amy Wondrack",
      "Sally Webb"
     ],
     "a": [
      "Kathy Baker",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Deborah Muschio",
      "Darragh Odonnell"
     ],
     "a": [
      "Gina Faccone",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Amy Wondrack",
      "Virginia Kenny"
     ],
     "a": [
      "Marian Kingston",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Wendi Wolanske",
      "Tina Cros"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Sally Webb",
      "Kimberley Levins"
     ],
     "a": [
      "Gina Faccone",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Susana Palumbo",
      "Darragh Odonnell"
     ],
     "a": [
      "Kathleen Nitti",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Shanasia Bagnol",
      "Corinne Palma"
     ],
     "a": [
      "Marian Kingston",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sally Webb",
      "Deborah Muschio"
     ],
     "a": [
      "Jackie Coneeny",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Kimberley Levins",
      "Susana Palumbo"
     ],
     "a": [
      "Brittany Messing",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Wendi Wolanske",
      "Virginia Kenny"
     ],
     "a": [
      "Kathleen Nitti",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Tina Cros",
      "Darragh Odonnell"
     ],
     "a": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sally Webb",
      "Wendi Wolanske"
     ],
     "a": [
      "Brittany Messing",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Shanasia Bagnol",
      "Amy Wondrack"
     ],
     "a": [
      "Rachel Levkov",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Deborah Muschio",
      "Corinne Palma"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Wendi Wolanske",
      "Darragh Odonnell"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Shanasia Bagnol",
      "Sally Webb"
     ],
     "a": [
      "Kathy Baker",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kimberley Levins",
      "Amy Wondrack"
     ],
     "a": [
      "Kathleen Nitti",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Susana Palumbo",
      "Virginia Kenny"
     ],
     "a": [
      "Marian Kingston",
      "Caroline Kinlin"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "round": 3,
   "home": "Montville",
   "away": "Life Time Red Bank",
   "time": "2026-12-05T11:00:00",
   "complete": true,
   "homeSeed": 2,
   "awaySeed": 2,
   "game": 1,
   "homePoints": 664,
   "awayPoints": 513,
   "homeGW": 25,
   "awayGW": 7,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ronnie Kostak",
      "Marie Chen"
     ],
     "a": [
      "Brittany Messing",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ],
     "a": [
      "Kathy Baker",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kelly Lopinto",
      "Hope Lo"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Ani Stone",
      "Sarah Law"
     ],
     "a": [
      "Kathleen Nitti",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "San Yang",
      "Kumi Dalton"
     ],
     "a": [
      "Jackie Coneeny",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Ly Kim",
      "Marie Chen"
     ],
     "a": [
      "Marie Walsh Mccarty",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Vilayvanh Sysounthone",
      "Ronnie Kostak"
     ],
     "a": [
      "Rachel Levkov",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kelly Lopinto",
      "Sarah Law"
     ],
     "a": [
      "Gina Faccone",
      "Brittany Messing"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Janine Thompson",
      "Kumi Dalton"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kelly Lopinto",
      "Marie Chen"
     ],
     "a": [
      "Kathy Baker",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Ani Stone",
      "Sarah Law"
     ],
     "a": [
      "Kathleen Nitti",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Vilayvanh Sysounthone",
      "Joanne Rim"
     ],
     "a": [
      "Brittany Messing",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Ani Stone",
      "Joanne Rim"
     ],
     "a": [
      "Brittany Messing",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Hope Lo",
      "Janine Thompson"
     ],
     "a": [
      "Marian Kingston",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "San Yang",
      "Ly Kim"
     ],
     "a": [
      "Gina Faccone",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Vilayvanh Sysounthone",
      "Ronnie Kostak"
     ],
     "a": [
      "Kathy Baker",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Hope Lo",
      "Janine Thompson"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "San Yang",
      "Kumi Dalton"
     ],
     "a": [
      "Caroline Kinlin",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kelly Lopinto",
      "Sarah Law"
     ],
     "a": [
      "Brittany Messing",
      "Kathy Baker"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Ronnie Kostak",
      "Marie Chen"
     ],
     "a": [
      "Gina Faccone",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ani Stone",
      "Kelly Lopinto"
     ],
     "a": [
      "Caroline Kinlin",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 2,
     "h": [
      "Vilayvanh Sysounthone",
      "Marie Chen"
     ],
     "a": [
      "Kathy Baker",
      "Gina Faccone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Sarah Law",
      "Joanne Rim"
     ],
     "a": [
      "Kathleen Nitti",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "San Yang",
      "Ly Kim"
     ],
     "a": [
      "Brittany Messing",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Janine Thompson",
      "Kumi Dalton"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Jackie Coneeny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ly Kim",
      "Marie Chen"
     ],
     "a": [
      "Marian Kingston",
      "Marie Walsh Mccarty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sarah Law",
      "Hope Lo"
     ],
     "a": [
      "Kathy Baker",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ani Stone",
      "Kelly Lopinto"
     ],
     "a": [
      "Gina Faccone",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Hope Lo",
      "Kelly Lopinto"
     ],
     "a": [
      "Jerzie-Ann Coppola",
      "Caroline Kinlin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Sarah Law",
      "Kumi Dalton"
     ],
     "a": [
      "Jackie Coneeny",
      "Kathleen Nitti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ani Stone",
      "Joanne Rim"
     ],
     "a": [
      "Brittany Messing",
      "Marian Kingston"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Vilayvanh Sysounthone",
      "Marie Chen"
     ],
     "a": [
      "Gina Faccone",
      "Rachel Levkov"
     ]
    }
   ],
   "subs": []
  }
 ],
 "extraPlayerIds": {
  "Carmen Ford": "03a2d697-767c-43c3-8d2f-5791c538cf1f",
  "Janice Corpora": "0b75a96c-be49-4dbb-967f-bd6459b0f3bc",
  "Maggie Jiang": "16ba0acf-68e2-4649-8da3-05ef2f3cb1f0",
  "Beth Urbanski": "36c90242-18df-4017-a44f-1ec26b2732b4",
  "Katty Taylor": "473f352b-9646-45d8-b949-2a17561a7ba2",
  "Esther Dayon": "487f97a4-05cd-4825-a2b9-d733741a8115",
  "Love Roa": "5278c4bb-2d3a-4b18-bcb4-f073aac0f9ff",
  "Heidi Lipton": "7fbaae89-bf6e-441a-b713-9b1db817dc5c",
  "Renee Peel": "9e346d92-597a-49ef-af58-665667c75c82",
  "Danielle Nitti": "c87dbf47-5507-470c-b006-71eb4e859389",
  "Cara Marcoux": "fa1b17b7-edc0-4281-b66d-587b9eb73062"
 },
 "availableSubs": [
  {
   "name": "Ryann Lambert",
   "playerId": "00004afc-69bc-481b-a160-d80ae2f56746",
   "gender": "Female",
   "team": "Flemington Blue",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jodi De Waal",
   "playerId": "029d9ce1-1951-4439-8ec5-4792ecf1e957",
   "gender": "Female",
   "team": "Picklr Newtown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Carmen Ford",
   "playerId": "03a2d697-767c-43c3-8d2f-5791c538cf1f",
   "gender": "Female",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Karen Kelly",
   "playerId": "07767191-9167-4314-973d-3798ae6265a9",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Janice Corpora",
   "playerId": "0b75a96c-be49-4dbb-967f-bd6459b0f3bc",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Laura Govan",
   "playerId": "110b981a-77ae-42b0-8200-4e30e9ce157a",
   "gender": "Female",
   "team": "Flemington Green",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Suzanne Bauer",
   "playerId": "129227bd-dad6-4c63-9d24-d3c6a34e9621",
   "gender": "Female",
   "team": "Flemington Blue",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Maggie Jiang",
   "playerId": "16ba0acf-68e2-4649-8da3-05ef2f3cb1f0",
   "gender": "Female",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Charlene De Lara",
   "playerId": "16f9fddd-e9cd-4e65-9090-2764c44fc74a",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Josephine Catanzaro",
   "playerId": "1bdd162f-17d6-43a3-bbbc-f7ad3337908a",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Susan Goeckeler",
   "playerId": "201e264e-23da-435d-a4b5-0fea908d1098",
   "gender": "Female",
   "team": "Flemington Green",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Stacey Nusser",
   "playerId": "24f324f0-f821-45ef-8278-4b65de08b7b5",
   "gender": "Female",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jaime Luongo",
   "playerId": "27908231-74bb-4956-adc4-5429e16e55ea",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Eileen Clark",
   "playerId": "2abe95e2-0e73-49b6-aca8-689041f98b94",
   "gender": "Female",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": false
  },
  {
   "name": "Edie Kwasnoski",
   "playerId": "2b4dc294-9f7a-40c5-978e-59adf81286d7",
   "gender": "Female",
   "team": "Picklr Newtown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Beth Urbanski",
   "playerId": "36c90242-18df-4017-a44f-1ec26b2732b4",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Joyce Chedid",
   "playerId": "3a16c2ca-7182-4a2c-bef7-fe9eea5fc33a",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Robin Aiello",
   "playerId": "45790302-b906-4a8b-8a2d-08fbfaf6cbad",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Katty Taylor",
   "playerId": "473f352b-9646-45d8-b949-2a17561a7ba2",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Esther Dayon",
   "playerId": "487f97a4-05cd-4825-a2b9-d733741a8115",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Dace Rinkis",
   "playerId": "48b33563-664a-462a-9bc6-9d07a9ac932e",
   "gender": "Female",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Barbara Markoglu",
   "playerId": "4ca325bd-f0d7-4b18-b570-c6ef241d2ff5",
   "gender": "Female",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Kathy Hemphill",
   "playerId": "4fb3622b-f66a-4788-bed9-a9dfc0814b5e",
   "gender": "Female",
   "team": "PKLD",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Love Roa",
   "playerId": "5278c4bb-2d3a-4b18-bcb4-f073aac0f9ff",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Amanda Gardiner",
   "playerId": "5fe0b62e-e4be-4dc3-9f9c-46123a17f754",
   "gender": "Female",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Carolyn Mako",
   "playerId": "6f657f47-8452-4fa9-90fd-b63ed4f41a0b",
   "gender": "Female",
   "team": "Picklr Newtown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Esther Yoon",
   "playerId": "7d70ad57-c02f-47cc-bdd2-e330a7fed56e",
   "gender": "Female",
   "team": "PKLD",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Heidi Lipton",
   "playerId": "7fbaae89-bf6e-441a-b713-9b1db817dc5c",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Stephanie Ho",
   "playerId": "815aa4ab-dc28-4202-bd71-c0209705cf1a",
   "gender": "Female",
   "team": "PKLD",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Vanessa Tortorice",
   "playerId": "818811e5-0eb6-4611-8ac3-f65c10316305",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Rebecca Printz",
   "playerId": "870b1163-513e-4625-af47-e154f02dacbc",
   "gender": "Female",
   "team": "Flemington Green",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Beth Pardilla",
   "playerId": "8c91a1ca-2f64-4dc4-a33c-44e8c6f08eee",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Barbara Mccarron",
   "playerId": "9179cc04-34f4-48f4-b30d-69ec894d05f4",
   "gender": "Female",
   "team": "Flemington Green",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Lynette Pil",
   "playerId": "92b709b8-b68c-436f-95e5-d9db2908cc3c",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Brogann Bowden",
   "playerId": "996f277e-53e6-42b3-b2a1-0ad51949e64b",
   "gender": "Female",
   "team": "Flemington Green",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Nancy Luyando",
   "playerId": "9d3e1b63-681f-4bd7-a450-332b1f375a29",
   "gender": "Female",
   "team": "PKLD",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Renee Peel",
   "playerId": "9e346d92-597a-49ef-af58-665667c75c82",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Lori Lewis",
   "playerId": "b2bcfdb7-8887-4edd-b2a8-4a64d1bf1b86",
   "gender": "Female",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Sharon Fang",
   "playerId": "b2e9ed41-91f2-4443-b7b9-d10e5716e63e",
   "gender": "Female",
   "team": "Picklr Newtown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Beverly D'Angelo",
   "playerId": "b3913bf1-60c7-45b5-b69b-fb7df945ce07",
   "gender": "Female",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Sonu Munshi",
   "playerId": "ba9daa05-9d48-4c05-bd86-cf7314cf243e",
   "gender": "Female",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Deborah Agugliaro",
   "playerId": "c5ed98db-36e2-4106-8f1e-67ec97fead81",
   "gender": "Female",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jill Collins",
   "playerId": "c6f2f563-b1ea-41c3-bb5a-745e45f78cc6",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Sultane Cosaj",
   "playerId": "c80624a6-0c31-4792-bc8d-c9f1d2153dca",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Danielle Nitti",
   "playerId": "c87dbf47-5507-470c-b006-71eb4e859389",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Kathy Chisholm",
   "playerId": "cb9d90de-b0eb-41d0-a16c-241d3ffe53a0",
   "gender": "Female",
   "team": "Picklr Newtown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jenny Miller",
   "playerId": "d014337a-9f8c-4b82-832f-76a3b66856fa",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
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
   "name": "Tracey Klemick",
   "playerId": "ee0ab5ac-db12-47f7-bcdb-1a9d452e0ff0",
   "gender": "Female",
   "team": "Pickleball Lehigh Valley",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Irene Guile",
   "playerId": "ee2b1370-05ac-455a-8be6-d2adf00a4f98",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Lisa Yuskevich",
   "playerId": "f03105d3-576a-4955-909a-24c18a087d1e",
   "gender": "Female",
   "team": "Picklr Newtown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Amanda Anastasiou",
   "playerId": "f901ac16-5928-440c-97fd-a7521c4f38c6",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Cara Marcoux",
   "playerId": "fa1b17b7-edc0-4281-b66d-587b9eb73062",
   "gender": "Female",
   "team": "Life Time Red Bank",
   "isCaptain": false,
   "outsideSub": true
  }
 ],
 "meta": {
  "matchesPlayed": 65,
  "provisionalMatches": 0,
  "weeks": "1-12",
  "totalPlayers": 188,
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
   },
   {
    "week": 3,
    "label": "3",
    "seq": 2
   },
   {
    "week": 4,
    "label": "4",
    "seq": 3
   },
   {
    "week": 5,
    "label": "5a",
    "seq": 4
   },
   {
    "week": 5,
    "label": "5b",
    "seq": 5
   },
   {
    "week": 5,
    "label": "5c",
    "seq": 6
   },
   {
    "week": 6,
    "label": "6",
    "seq": 7
   },
   {
    "week": 7,
    "label": "7",
    "seq": 8
   },
   {
    "week": 8,
    "label": "8",
    "seq": 9
   },
   {
    "week": 9,
    "label": "9a",
    "seq": 10
   },
   {
    "week": 9,
    "label": "9b",
    "seq": 11
   },
   {
    "week": 10,
    "label": "10",
    "seq": 12
   },
   {
    "week": 11,
    "label": "11",
    "seq": 13
   },
   {
    "week": 12,
    "label": "12",
    "seq": 14
   },
   {
    "playoffRound": 1,
    "label": "P1",
    "seq": 15
   },
   {
    "playoffRound": 2,
    "label": "P2",
    "seq": 16
   },
   {
    "playoffRound": 3,
    "label": "P3",
    "seq": 17
   }
  ],
  "divisionSlug": "ad44e3bd",
  "hasPlayoffs": true,
  "typicalDay": "Thursdays",
  "detailFile": "compiled/detail-ad44e3bd.js",
  "clubName": "",
  "divisionName": "3.25 Womens",
  "leagueType": "travel",
  "seasonSlug": "2026-fall",
  "seasonLabel": "Fall 2026",
  "seasonStatus": "archived",
  "singleGender": "Female",
  "podCount": 1,
  "podNames": [
   "East / West"
  ],
  "podSource": "api",
  "reportedPods": [
   "East",
   "West"
  ],
  "podMismatch": {
   "crossPodMatchups": 25,
   "totalMatchups": 65,
   "reported": {
    "West": [
     "Flemington Blue",
     "Flemington Green",
     "Montville",
     "Pickleball Kingdom Hillsborough",
     "Pickleball Lehigh Valley"
    ],
    "East": [
     "Life Time Red Bank",
     "Pickleball Kingdom Tinton Falls",
     "Picklr Newtown",
     "PKLD",
     "Premiere"
    ]
   },
   "schedule": {
    "Pod 1": [
     "Flemington Blue",
     "Flemington Green",
     "Life Time Red Bank",
     "Montville",
     "Pickleball Kingdom Hillsborough",
     "Pickleball Kingdom Tinton Falls",
     "Pickleball Lehigh Valley",
     "Picklr Newtown",
     "PKLD",
     "Premiere"
    ]
   }
  }
 }
};
  DATA.meta.asOf = "2026-12-06T02:48:40.985Z";
  window.DATA = DATA;
  window.CPL_DATASETS = window.CPL_DATASETS || {};
  window.CPL_DATASETS["ad44e3bd"] = DATA;
})();
