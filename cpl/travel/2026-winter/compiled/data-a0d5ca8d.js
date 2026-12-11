(function () {
  const DATA = {
 "players": [
  {
   "name": "Emily Babinsky",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 8,
   "wins": 7,
   "losses": 0,
   "pointsWon": 147,
   "totalPointsAgainst": 94,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 87.5,
   "diff": 53,
   "ppg": 18.4,
   "leagueRank": 4,
   "rating": 3.6,
   "ratingGames": 7,
   "confidence": 36,
   "strengthOfPartners": 2.3,
   "strengthOfOpponents": -0.3,
   "playerId": "d0e2c1ea-529d-4364-b521-cb205ecdded3",
   "ratingStart": 2.6
  },
  {
   "name": "Lindsey Allumbaugh",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 73,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 53,
   "ppg": 18,
   "leagueRank": 2,
   "rating": 2.7,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 2.2,
   "strengthOfOpponents": -0.9,
   "playerId": "6c8e2373-9549-4f25-9cbf-4264745eda64",
   "ratingStart": 1
  },
  {
   "name": "Joanne Na",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 124,
   "totalPointsAgainst": 102,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 22,
   "ppg": 20.7,
   "leagueRank": 11,
   "rating": 0.5,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.7,
   "playerId": "842397fe-88e6-4e5b-b0c1-4a84c7d8006c",
   "ratingStart": -1.2
  },
  {
   "name": "Joreen Sun",
   "gender": "Female",
   "team": "Montville",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 102,
   "totalPointsAgainst": 83,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 19,
   "ppg": 20.4,
   "leagueRank": 12,
   "rating": -0.5,
   "ratingGames": 5,
   "confidence": 29,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -1.2,
   "playerId": "d6b1f30d-fc49-4927-9868-73955559d98a",
   "ratingStart": -2
  },
  {
   "name": "Vicki Main",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 0,
   "pointsWon": 84,
   "totalPointsAgainst": 66,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 18,
   "ppg": 16.8,
   "leagueRank": 5,
   "rating": 0.9,
   "ratingGames": 4,
   "confidence": 27,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.8,
   "playerId": "89bdcff6-2fba-4bde-b831-872bf9ce7843",
   "ratingStart": 0.2
  },
  {
   "name": "Alyssa Boyle",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 6,
   "losses": 1,
   "pointsWon": 145,
   "totalPointsAgainst": 106,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 39,
   "ppg": 18.1,
   "leagueRank": 10,
   "rating": 3.3,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 2.5,
   "strengthOfOpponents": 0.4,
   "playerId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "ratingStart": 2.9
  },
  {
   "name": "Kerrin Maurer",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 6,
   "losses": 1,
   "pointsWon": 143,
   "totalPointsAgainst": 118,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 75,
   "diff": 25,
   "ppg": 17.9,
   "leagueRank": 13,
   "rating": 3.5,
   "ratingGames": 7,
   "confidence": 33,
   "strengthOfPartners": 2.2,
   "strengthOfOpponents": 1.1,
   "playerId": "1d63ce3d-20c2-40ae-94ca-e8e6e458004e",
   "ratingStart": 3.4
  },
  {
   "name": "Suzi Battison",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 1,
   "pointsWon": 124,
   "totalPointsAgainst": 79,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 45,
   "ppg": 17.7,
   "leagueRank": 8,
   "rating": 2.6,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 2.1,
   "strengthOfOpponents": -1.5,
   "playerId": "40579892-d9bf-4d1d-9417-5830d5d45093",
   "ratingStart": 2.7
  },
  {
   "name": "Rachel Berger",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 1,
   "pointsWon": 124,
   "totalPointsAgainst": 79,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 45,
   "ppg": 17.7,
   "leagueRank": 9,
   "rating": 1.8,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 2.8,
   "strengthOfOpponents": -0.9,
   "playerId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3",
   "ratingStart": 1
  },
  {
   "name": "Lauren Mammano",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 0,
   "pointsWon": 105,
   "totalPointsAgainst": 62,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 71.4,
   "diff": 43,
   "ppg": 15,
   "leagueRank": 3,
   "rating": 1.6,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": 2.5,
   "strengthOfOpponents": -1.7,
   "playerId": "8d896637-2c2a-4541-9155-257bf5a37055",
   "ratingStart": 0.9
  },
  {
   "name": "Taina Wesner",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 0,
   "pointsWon": 105,
   "totalPointsAgainst": 71,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 71.4,
   "diff": 34,
   "ppg": 15,
   "leagueRank": 1,
   "rating": 2.3,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.4,
   "playerId": "583c5e68-0868-4a21-b1f0-0e68b9559476",
   "ratingStart": 0.6
  },
  {
   "name": "Olivia Iacono",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 139,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 34,
   "ppg": 19.9,
   "leagueRank": 15,
   "rating": 2.3,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.3,
   "playerId": "b4c834a7-feed-4d26-8cef-2ae27c643ec4",
   "ratingStart": -0.1
  },
  {
   "name": "Lissa Eagles",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 1,
   "pointsWon": 122,
   "totalPointsAgainst": 94,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 71.4,
   "diff": 28,
   "ppg": 17.4,
   "leagueRank": 14,
   "rating": 1.7,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 3,
   "strengthOfOpponents": -0.3,
   "playerId": "9ec39678-a120-45de-b8a5-897b8cf900cd",
   "ratingStart": 2.2
  },
  {
   "name": "Daisy Zhang",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 0,
   "pointsWon": 105,
   "totalPointsAgainst": 87,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 0,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 71.4,
   "diff": 18,
   "ppg": 15,
   "leagueRank": 6,
   "rating": 1.4,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.5,
   "playerId": "5c9816a6-756b-4d45-803c-e38339915b28",
   "ratingStart": 1.2
  },
  {
   "name": "Mara Boast",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 1,
   "pointsWon": 100,
   "totalPointsAgainst": 88,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 12,
   "ppg": 16.7,
   "leagueRank": 17,
   "rating": -0.1,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -1.1,
   "playerId": "75a01ddc-a43e-4853-bff8-5f88628c2204",
   "ratingStart": 0
  },
  {
   "name": "Kaylee Ritchie",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 104,
   "totalPointsAgainst": 100,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 4,
   "ppg": 17.3,
   "leagueRank": 23,
   "rating": 0.2,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.2,
   "playerId": "97afd4ef-139b-43d3-bc43-1e8f4a50ef89",
   "ratingStart": -0.1
  },
  {
   "name": "Danielle Burgess",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 108,
   "totalPointsAgainst": 114,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": -6,
   "ppg": 18,
   "leagueRank": 27,
   "rating": -0.8,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.3,
   "playerId": "09b3935e-a52d-4472-b540-b80f3ba54518",
   "ratingStart": -0.3
  },
  {
   "name": "Sarah Law",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 110,
   "totalPointsAgainst": 118,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": -8,
   "ppg": 18.3,
   "leagueRank": 28,
   "rating": -1,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.5,
   "playerId": "b0666637-423b-42ed-b2a4-02a6d12164c2",
   "ratingStart": 0
  },
  {
   "name": "Caitlin Hall",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 1,
   "pointsWon": 82,
   "totalPointsAgainst": 59,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 60,
   "diff": 23,
   "ppg": 16.4,
   "leagueRank": 16,
   "rating": 0.1,
   "ratingGames": 4,
   "confidence": 27,
   "strengthOfPartners": 2.6,
   "strengthOfOpponents": -1.5,
   "playerId": "6774a445-ef5d-478f-a7ca-d77c9217d1aa",
   "ratingStart": 0
  },
  {
   "name": "Tessa Arendt",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 1,
   "pointsWon": 101,
   "totalPointsAgainst": 75,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 57.1,
   "diff": 26,
   "ppg": 14.4,
   "leagueRank": 7,
   "rating": 2.2,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.6,
   "playerId": "78d27fdd-25fb-4fe7-8f3e-9ff1f67fb2bc",
   "ratingStart": 0.2
  },
  {
   "name": "Sophia Kaufmann",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 135,
   "totalPointsAgainst": 116,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 19,
   "ppg": 19.3,
   "leagueRank": 20,
   "rating": 1.2,
   "ratingGames": 7,
   "confidence": 35,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -0.3,
   "playerId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e",
   "ratingStart": 0.6
  },
  {
   "name": "Nam Barsh",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 1,
   "pointsWon": 92,
   "totalPointsAgainst": 82,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 57.1,
   "diff": 10,
   "ppg": 13.1,
   "leagueRank": 18,
   "rating": 1.2,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.2,
   "playerId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517",
   "ratingStart": 1.2
  },
  {
   "name": "Alexa Laniado",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 128,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 2,
   "ppg": 18.3,
   "leagueRank": 26,
   "rating": 1.6,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.8,
   "playerId": "5da3615e-9cd4-44f9-9e7d-637e270153ce",
   "ratingStart": 1.4
  },
  {
   "name": "Gabrielle Padilla",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 128,
   "totalPointsAgainst": 132,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": -4,
   "ppg": 18.3,
   "leagueRank": 30,
   "rating": 0.1,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.4,
   "playerId": "1dc544a2-42b1-41ed-b06d-d53cb2068d2f",
   "ratingStart": 0
  },
  {
   "name": "Taylor Regenwether",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 119,
   "totalPointsAgainst": 111,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 8,
   "ppg": 19.8,
   "leagueRank": 24,
   "rating": 0.3,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.4,
   "playerId": "50c55e9f-2b0a-49f0-bbf8-6b8e3eab9c82",
   "ratingStart": 0.1
  },
  {
   "name": "Paige Metzler",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 2,
   "pointsWon": 98,
   "totalPointsAgainst": 92,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 6,
   "ppg": 16.3,
   "leagueRank": 22,
   "rating": 1.1,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.3,
   "playerId": "fbbe5ed6-1d46-48b3-9461-5922944a1016",
   "ratingStart": 1.1
  },
  {
   "name": "Lindsay Henzes",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 1,
   "pointsWon": 76,
   "totalPointsAgainst": 71,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": 5,
   "ppg": 12.7,
   "leagueRank": 19,
   "rating": 0.2,
   "ratingGames": 4,
   "confidence": 27,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.6,
   "playerId": "5cd6231d-1bb7-4228-8d90-4a7c90a41d15",
   "ratingStart": 0.4
  },
  {
   "name": "Kathleen Dougherty",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 2,
   "pointsWon": 92,
   "totalPointsAgainst": 90,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": 2,
   "ppg": 15.3,
   "leagueRank": 29,
   "rating": -0.1,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.5,
   "playerId": "c929f42d-6fd4-4034-888e-ad456cda3063",
   "ratingStart": 0.6
  },
  {
   "name": "Kelly Sacchetti",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 113,
   "totalPointsAgainst": 112,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 1,
   "ppg": 18.8,
   "leagueRank": 31,
   "rating": -0.4,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.3,
   "playerId": "afe42b67-1af8-4977-8bfa-893c9543536d",
   "ratingStart": -0.6
  },
  {
   "name": "Cameron Barraco",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 135,
   "totalPointsAgainst": 125,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": 10,
   "ppg": 19.3,
   "leagueRank": 32,
   "rating": 2.1,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.1,
   "playerId": "ebcb4134-e369-436b-bc38-2cdaadb381c6",
   "ratingStart": 2.4
  },
  {
   "name": "Maeve Mcgowan",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 3,
   "pointsWon": 114,
   "totalPointsAgainst": 106,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 42.9,
   "diff": 8,
   "ppg": 16.3,
   "leagueRank": 25,
   "rating": 2.2,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 1.2,
   "playerId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c",
   "ratingStart": 1.6
  },
  {
   "name": "Emily Ocasio",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 2,
   "pointsWon": 99,
   "totalPointsAgainst": 93,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": 6,
   "ppg": 14.1,
   "leagueRank": 21,
   "rating": 1.8,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 1,
   "playerId": "12584e84-045d-4de1-8edc-7ccbcb1ee27a",
   "ratingStart": 1.7
  },
  {
   "name": "Mackenzi Furlong",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 121,
   "totalPointsAgainst": 125,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 42.9,
   "diff": -4,
   "ppg": 17.3,
   "leagueRank": 34,
   "rating": 1.4,
   "ratingGames": 7,
   "confidence": 36,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 1.1,
   "playerId": "4c7145a7-915b-43f7-8c65-c2752a9077eb",
   "ratingStart": 1.1
  },
  {
   "name": "Ana Bautista",
   "gender": "Female",
   "team": "Montville",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 93,
   "totalPointsAgainst": 101,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": -8,
   "ppg": 18.6,
   "leagueRank": 38,
   "rating": -1.4,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.6,
   "playerId": "33692212-f6ed-47f3-bac2-e19da564c0c6",
   "ratingStart": -0.5
  },
  {
   "name": "Tara Lombardo",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 110,
   "totalPointsAgainst": 107,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": 3,
   "ppg": 18.3,
   "leagueRank": 35,
   "rating": -0.6,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -0.5,
   "playerId": "77d20dd0-823c-474e-b470-12f69db5a588",
   "ratingStart": -1
  },
  {
   "name": "Jingru Du",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 3,
   "pointsWon": 94,
   "totalPointsAgainst": 92,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": 2,
   "ppg": 15.7,
   "leagueRank": 33,
   "rating": -0.1,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.2,
   "playerId": "b312fbd5-22d1-4445-bff8-9bf18d762438",
   "ratingStart": -0.6
  },
  {
   "name": "Michelle Sciarillo",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 109,
   "totalPointsAgainst": 111,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -2,
   "ppg": 18.2,
   "leagueRank": 37,
   "rating": -1.1,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.4,
   "playerId": "3d7e1245-6f10-41b4-97e2-e3488ff364e3",
   "ratingStart": -1.1
  },
  {
   "name": "Jill Delpozzo",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 102,
   "totalPointsAgainst": 115,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -13,
   "ppg": 17,
   "leagueRank": 42,
   "rating": 0,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.7,
   "playerId": "77e3724e-9979-440b-ba68-dcc41c6db7e7",
   "ratingStart": 0.3
  },
  {
   "name": "Alyssa Krenek",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 108,
   "totalPointsAgainst": 121,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": -13,
   "ppg": 18,
   "leagueRank": 41,
   "rating": -1.7,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.4,
   "playerId": "7a8e232f-7cb0-409f-ab0a-75c274ad2727",
   "ratingStart": -1.3
  },
  {
   "name": "Kaleigh Tierney",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 92,
   "totalPointsAgainst": 116,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -24,
   "ppg": 15.3,
   "leagueRank": 45,
   "rating": -1,
   "ratingGames": 6,
   "confidence": 30,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 1,
   "playerId": "c8ac8e7a-70ea-4c88-bf49-e3769c4e73ed",
   "ratingStart": -0.2
  },
  {
   "name": "Kristin Hui",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 3,
   "pointsWon": 90,
   "totalPointsAgainst": 96,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 28.6,
   "diff": -6,
   "ppg": 12.9,
   "leagueRank": 36,
   "rating": -0.1,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 1,
   "playerId": "38b77cba-a727-446f-a587-bf2e41412fe6",
   "ratingStart": 0
  },
  {
   "name": "Megan Harvey",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 3,
   "pointsWon": 83,
   "totalPointsAgainst": 96,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 28.6,
   "diff": -13,
   "ppg": 11.9,
   "leagueRank": 44,
   "rating": -0.4,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.7,
   "playerId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161",
   "ratingStart": 0.9
  },
  {
   "name": "Lynda Tomaru",
   "gender": "Female",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 4,
   "pointsWon": 105,
   "totalPointsAgainst": 120,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 28.6,
   "diff": -15,
   "ppg": 15,
   "leagueRank": 39,
   "rating": 1.7,
   "ratingGames": 6,
   "confidence": 32,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 2.7,
   "playerId": "2b001a36-d13c-42fa-ae50-c9cc2f1aeb4e",
   "ratingStart": 1.1
  },
  {
   "name": "Kelly Hanson Word",
   "gender": "Female",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 2,
   "losses": 5,
   "pointsWon": 124,
   "totalPointsAgainst": 141,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 25,
   "diff": -17,
   "ppg": 15.5,
   "leagueRank": 40,
   "rating": 2,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 2.6,
   "playerId": "ecfbb129-ba7d-4b52-92b9-869fa7487248",
   "ratingStart": 1.3
  },
  {
   "name": "Mel Crane",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 1,
   "losses": 3,
   "pointsWon": 59,
   "totalPointsAgainst": 82,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 25,
   "diff": -23,
   "ppg": 14.8,
   "leagueRank": 47,
   "rating": -0.9,
   "ratingGames": 4,
   "confidence": 28,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.1,
   "playerId": "03f89e0d-8f5e-4ec7-980b-24f0c6ee9b7a",
   "ratingStart": 1
  },
  {
   "name": "Mickey Ma",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 3,
   "pointsWon": 72,
   "totalPointsAgainst": 82,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 16.7,
   "diff": -10,
   "ppg": 12,
   "leagueRank": 43,
   "rating": -0.4,
   "ratingGames": 4,
   "confidence": 27,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.8,
   "playerId": "3bb1ed96-5e87-4701-9a91-35464c003b6f",
   "ratingStart": -0.2
  },
  {
   "name": "Hayley Yandoli",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 107,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 16.7,
   "diff": -17,
   "ppg": 17.8,
   "leagueRank": 46,
   "rating": -3,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.6,
   "playerId": "1fc2dd51-135b-46d6-91ef-9291b573e78a",
   "ratingStart": -1.5
  },
  {
   "name": "Nicole Niver",
   "gender": "Female",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 4,
   "pointsWon": 66,
   "totalPointsAgainst": 103,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -37,
   "ppg": 11,
   "leagueRank": 48,
   "rating": -3,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 1.8,
   "playerId": "1be61a78-e9d0-4b67-9c1b-0c9fe2a0e0f6",
   "ratingStart": -3.1
  },
  {
   "name": "Jennifer Hansen",
   "gender": "Female",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 5,
   "pointsWon": 80,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 14.3,
   "diff": -44,
   "ppg": 11.4,
   "leagueRank": 50,
   "rating": -0.6,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 2.4,
   "playerId": "762e975c-b3df-450e-a9c9-e502fcb2870e",
   "ratingStart": 0.5
  },
  {
   "name": "Allison Tarnoff",
   "gender": "Female",
   "team": "Pickle House",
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
   "leagueRank": 126,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "001bf0ea-f8b1-402f-ab07-88ed85b2b510"
  },
  {
   "name": "Kim Bohrer",
   "gender": "Female",
   "team": "Bounce Malvern",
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
   "leagueRank": 65,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "013a0ee8-d510-472a-b8fb-7d19b1d5dc31"
  },
  {
   "name": "Rachel Levkov",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 92,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "067afbd0-d803-4eb0-b467-3af2930f18af"
  },
  {
   "name": "Angela Luo",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 95,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "0cb538a5-0d5d-47a7-b854-38394ac9652f"
  },
  {
   "name": "Lisa Mctague",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 102,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "0d68c1e4-633a-4b56-bb73-06365cf5bdcb"
  },
  {
   "name": "Carolyn Ward",
   "gender": "Female",
   "team": "Bounce Malvern",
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
   "leagueRank": 127,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "132ce7b0-abfa-4888-bb2f-a0d95019863c"
  },
  {
   "name": "Natalie Ruiz",
   "gender": "Female",
   "team": "Montville",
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
   "leagueRank": 118,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "15beb650-644a-4445-ae84-86c0cdeaa1bc"
  },
  {
   "name": "Amanda Kahriman",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 89,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "2138af89-34bc-4ee2-9955-ff16f0997031"
  },
  {
   "name": "Kelsey Miller",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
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
   "leagueRank": 103,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "218e6e5d-e016-4509-9642-c40f2304d76b"
  },
  {
   "name": "Lizz Dunn",
   "gender": "Female",
   "team": "Pickle House",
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
   "leagueRank": 78,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "26d1dea5-a222-41e0-b8eb-152de6a397fc"
  },
  {
   "name": "Allyssa Perez",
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
   "leagueRank": 112,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "2935d0db-6050-4349-9c2e-a4adf18e32f0"
  },
  {
   "name": "Serena Martz",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 99,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "2db0eb6d-a738-4daa-9be3-8e7a535330ba"
  },
  {
   "name": "Amalia Ditrapani",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 76,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "32ac3308-4ddd-496b-8942-ca2422322c06"
  },
  {
   "name": "Liang Chao",
   "gender": "Female",
   "team": "Allstar Pickler",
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
   "leagueRank": 68,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "34ae5ecc-b6b2-44a4-b0a6-b8e59437a32c"
  },
  {
   "name": "Sara Synn",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 125,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "37acfc18-a8d1-4ea0-8c21-0d830c9f4f90"
  },
  {
   "name": "Beth Osipowitz",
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
   "leagueRank": 111,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "3a71fcfb-81a0-45b4-b3fa-f52cc9cba49d"
  },
  {
   "name": "Jodie Bennett",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 64,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "44a54409-964b-44ae-a670-c69f7edf9600"
  },
  {
   "name": "Natasha De Carvalho",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 75,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "462f3a15-22ed-4fa3-b698-78678a5d6966"
  },
  {
   "name": "Emily Reckenbeil",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 114,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "47191c01-c627-48e1-aeae-9745695957d9"
  },
  {
   "name": "Brittney Lew",
   "gender": "Female",
   "team": "Bounce Philly",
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
   "leagueRank": 93,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "57fabc8d-1a33-4757-b7f4-e3a161b65008"
  },
  {
   "name": "Morgan Fishman",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 82,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "5ccee070-0af8-4363-9ddb-6ce8ebce098f"
  },
  {
   "name": "Elizabeth Cole",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 69,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "5dfa8ff0-1cdf-494d-8ec9-dcf05872344e"
  },
  {
   "name": "Stephanie Moniz",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 106,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "5fd7e152-10cf-4669-bcf2-09a067870bf0"
  },
  {
   "name": "Joey Angelson",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 61,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "6035850e-af27-40db-bb81-f5787f344871"
  },
  {
   "name": "Richa Shah",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 122,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "6b80047c-ca16-4506-a2a4-ed894dc0c37f"
  },
  {
   "name": "Kathy Cripps",
   "gender": "Female",
   "team": "Bounce Malvern",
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
   "leagueRank": 71,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "6fbd0766-6774-4ed3-8fc2-10e7f2330ec0"
  },
  {
   "name": "Alyssa Latham",
   "gender": "Female",
   "team": "Allstar Pickler",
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
   "leagueRank": 90,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "709f64c3-318a-4615-8026-34fff221d79a"
  },
  {
   "name": "Julianna Rodrigues",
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
   "leagueRank": 116,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "77c32d66-d466-4308-9c45-1639e1925b70"
  },
  {
   "name": "Janet Bellaran",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 63,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "78d7b1d3-6b6c-4dde-a94f-5d4056b33ee7"
  },
  {
   "name": "Allison Sobieski",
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
   "leagueRank": 124,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "7a2cb26b-6e52-4dbd-bab4-83536f4500bb"
  },
  {
   "name": "Mary Callaghan",
   "gender": "Female",
   "team": "Bounce Malvern",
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
   "leagueRank": 67,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "7ed1c503-4fef-4347-87c6-f8ca1a4acdd0"
  },
  {
   "name": "Eva Danieli",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 73,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae"
  },
  {
   "name": "Danielle Mironova",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 104,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "87358255-41e8-42ed-a7bd-97cf151f43c8"
  },
  {
   "name": "Molly Mae Almora",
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
   "leagueRank": 60,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "8be66311-db78-4041-ae94-42ca6f53d77d"
  },
  {
   "name": "Brianna B",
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
   "leagueRank": 62,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "8fd0c63a-29f9-463e-baf6-fd48281231dc"
  },
  {
   "name": "Gabby Gonzalez",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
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
   "leagueRank": 86,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "957ef2de-1e80-4ec9-b5cd-96d11bef6383"
  },
  {
   "name": "Chelsea Convissar",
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
   "leagueRank": 70,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "981135da-5a2e-412e-8027-db5a4fdf09c0"
  },
  {
   "name": "Amanda Mcalister",
   "gender": "Female",
   "team": "Pickle House",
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
   "leagueRank": 101,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "9aa220fa-3161-4faa-ac70-8dfaf3ac3192"
  },
  {
   "name": "Kylie Lupica",
   "gender": "Female",
   "team": "Bounce Philly",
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
   "leagueRank": 96,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "9b4b88bf-1f87-46cd-829a-84b82a424b82"
  },
  {
   "name": "Ali Fordyce",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 83,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "9e2cc278-7356-491f-b853-945e33a988d2"
  },
  {
   "name": "Gift Horn",
   "gender": "Female",
   "team": "Allstar Pickler",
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
   "leagueRank": 88,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "9eba6702-22e5-4b53-b6f0-acc44ac2034d"
  },
  {
   "name": "Paula Cuerquis",
   "gender": "Female",
   "team": "Bounce Philly",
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
   "leagueRank": 72,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "ac412cd9-bd0a-4f98-8253-9c8c12911465"
  },
  {
   "name": "Cj Pineda",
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
   "leagueRank": 113,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "ac5e76e4-8200-438e-b915-ee397f9af45c"
  },
  {
   "name": "Harriet Levin",
   "gender": "Female",
   "team": "Bounce Malvern",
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
   "leagueRank": 91,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "aeff8297-a479-4b3b-9a49-72c410ac8e26"
  },
  {
   "name": "Katherine Maruyama",
   "gender": "Female",
   "team": "Bounce Malvern",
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
   "leagueRank": 100,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "b83bd6a7-2706-4a28-af7b-2b5da3d7281a"
  },
  {
   "name": "Charlotte Healey",
   "gender": "Female",
   "team": "Pickle House",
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
   "leagueRank": 87,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "bbaf3def-a87b-4537-8701-4f5ae0108b1f"
  },
  {
   "name": "Lauren Gnapp",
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
   "leagueRank": 84,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "be531df0-e305-4ae2-b203-becfa490f719"
  },
  {
   "name": "Perri Goldstein",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 85,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "c314fe29-19de-4c08-956b-ae10493edcc8"
  },
  {
   "name": "Priya Narahari",
   "gender": "Female",
   "team": "Bounce Malvern",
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
   "leagueRank": 109,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "ca490492-2de9-4f43-a01d-e340d9f34788"
  },
  {
   "name": "Erica Rosenberg",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 117,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "d33c58eb-55e5-4040-ba7a-2d79d463eecd"
  },
  {
   "name": "Sarah Nazario",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 110,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "d457bcf7-383d-4b25-a7a9-a456e5803087"
  },
  {
   "name": "Alice Napolitano",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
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
   "leagueRank": 108,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "d56483b8-a5b8-4c1f-8437-39fcf90a5030"
  },
  {
   "name": "Clarisse Espiritu",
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
   "leagueRank": 79,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "dc1107ce-7076-4251-9bf3-b4a1ee5ac9a9"
  },
  {
   "name": "Liby Saigal",
   "gender": "Female",
   "team": "Allstar Pickler",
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
   "leagueRank": 119,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "dc2026ad-428a-4822-ae40-889727c35b10"
  },
  {
   "name": "Melissa Dardani",
   "gender": "Female",
   "team": "Pickle House",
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
   "leagueRank": 74,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "ef423f8a-5c2c-4a12-9f37-b41ff6d6c530"
  },
  {
   "name": "Scotland Reynolds",
   "gender": "Female",
   "team": "Bounce Malvern",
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
   "leagueRank": 115,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "f73639c7-39ff-4cb8-b5a1-09c073c5c7b3"
  },
  {
   "name": "Angela Tung",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 4,
   "pointsWon": 67,
   "totalPointsAgainst": 84,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -17,
   "ppg": 11.2,
   "leagueRank": 51,
   "rating": -0.5,
   "ratingGames": 4,
   "confidence": 27,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 1,
   "playerId": "f23a564b-06a9-455a-ad50-357e1b195991",
   "ratingStart": 0.4
  },
  {
   "name": "Cait Kearney",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 5,
   "pointsWon": 82,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 0,
   "diff": -23,
   "ppg": 13.7,
   "leagueRank": 49,
   "rating": -1,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 1,
   "playerId": "b104bb38-14f6-40b1-8666-faf327d5f415",
   "ratingStart": -0.7
  },
  {
   "name": "Gianna Medeiros",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 4,
   "pointsWon": 61,
   "totalPointsAgainst": 84,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -23,
   "ppg": 10.2,
   "leagueRank": 56,
   "rating": -2.7,
   "ratingGames": 4,
   "confidence": 26,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.3,
   "playerId": "b63ec8b5-b659-4404-92b0-8e577c87534a",
   "ratingStart": -2.1
  },
  {
   "name": "Anh Nguyen",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 0,
   "losses": 5,
   "pointsWon": 79,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -26,
   "ppg": 11.3,
   "leagueRank": 52,
   "rating": -0.6,
   "ratingGames": 5,
   "confidence": 29,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 1.3,
   "playerId": "3478a097-ab58-413c-b90e-aef96e00fbfa",
   "ratingStart": -0.1
  },
  {
   "name": "Sarina Manetta",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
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
   "ppg": 12.7,
   "leagueRank": 55,
   "rating": -1.6,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 0.7,
   "playerId": "55ccbdaa-8f11-4c08-abb5-6e71438471b1",
   "ratingStart": -0.7
  },
  {
   "name": "Kristin Rinaldi",
   "gender": "Female",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 0,
   "losses": 5,
   "pointsWon": 75,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -30,
   "ppg": 10.7,
   "leagueRank": 54,
   "rating": -0.8,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 2.6,
   "playerId": "81aa351b-a41c-4bed-9678-59a55c35b0a4",
   "ratingStart": -0.6
  },
  {
   "name": "Ariana Rizvani",
   "gender": "Female",
   "team": "Allstar Pickler",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 7,
   "pointsWon": 105,
   "totalPointsAgainst": 147,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -42,
   "ppg": 13.1,
   "leagueRank": 53,
   "rating": 1.4,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 2.8,
   "playerId": "1c7e9745-06f1-4486-9b14-5f4205128867",
   "ratingStart": 1.6
  },
  {
   "name": "Dana Sun",
   "gender": "Female",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 5,
   "pointsWon": 58,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -47,
   "ppg": 9.7,
   "leagueRank": 58,
   "rating": -2.8,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": 2,
   "playerId": "f0ced78a-591c-415f-9839-a538a6cb0d2c",
   "ratingStart": -2.2
  },
  {
   "name": "Elisangela Harrington",
   "gender": "Female",
   "team": "Allstar Pickler",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 7,
   "pointsWon": 90,
   "totalPointsAgainst": 147,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -57,
   "ppg": 11.3,
   "leagueRank": 57,
   "rating": -0.7,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 2.9,
   "playerId": "55bbe71c-1181-4875-b16d-f121f3a133e0",
   "ratingStart": 1.1
  },
  {
   "name": "Ronnie Yin",
   "gender": "Female",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 0,
   "losses": 6,
   "pointsWon": 61,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -65,
   "ppg": 8.7,
   "leagueRank": 59,
   "rating": -3.5,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 2,
   "playerId": "988636eb-4604-44d6-af70-2732b787ec2a",
   "ratingStart": -1.9
  }
 ],
 "teams": [
  {
   "name": "Pickle House",
   "w": 1,
   "l": 0,
   "pf": 565,
   "pa": 388,
   "gw": 24,
   "gl": 3,
   "diff": 177,
   "gameDiff": 21,
   "power": 2.5,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": null,
   "podName": null,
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
     24,
     3
    ]
   }
  },
  {
   "name": "Bounce Malvern",
   "w": 1,
   "l": 0,
   "pf": 474,
   "pa": 425,
   "gw": 18,
   "gl": 6,
   "diff": 49,
   "gameDiff": 12,
   "power": 0.8,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": null,
   "podName": null,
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
     18,
     6
    ]
   }
  },
  {
   "name": "Montville",
   "w": 1,
   "l": 0,
   "pf": 600,
   "pa": 621,
   "gw": 17,
   "gl": 15,
   "diff": -21,
   "gameDiff": 2,
   "power": -0.1,
   "powerRank": 4,
   "pod": 1,
   "reportedPod": null,
   "podName": null,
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
     17,
     15
    ]
   }
  },
  {
   "name": "Premiere",
   "w": 0,
   "l": 1,
   "pf": 621,
   "pa": 600,
   "gw": 15,
   "gl": 17,
   "diff": 21,
   "gameDiff": -2,
   "power": 0.1,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": null,
   "podName": null,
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
     15,
     17
    ]
   }
  },
  {
   "name": "Bounce Philly",
   "w": 0,
   "l": 1,
   "pf": 425,
   "pa": 474,
   "gw": 6,
   "gl": 18,
   "diff": -49,
   "gameDiff": -12,
   "power": -0.1,
   "powerRank": 5,
   "pod": 1,
   "reportedPod": null,
   "podName": null,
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
     6,
     18
    ]
   }
  },
  {
   "name": "Allstar Pickler",
   "w": 0,
   "l": 1,
   "pf": 388,
   "pa": 565,
   "gw": 3,
   "gl": 24,
   "diff": -177,
   "gameDiff": -21,
   "power": -0.5,
   "powerRank": 6,
   "pod": 1,
   "reportedPod": null,
   "podName": null,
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
     3,
     24
    ]
   }
  },
  {
   "name": "Jersey Pickleball Club",
   "w": 0,
   "l": 0,
   "pf": 0,
   "pa": 0,
   "gw": 0,
   "gl": 0,
   "diff": 0,
   "gameDiff": 0,
   "power": null,
   "pod": 1,
   "reportedPod": null,
   "podName": null,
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
     0,
     0
    ]
   }
  },
  {
   "name": "Pickleball Kingdom Tinton Falls",
   "w": 0,
   "l": 0,
   "pf": 0,
   "pa": 0,
   "gw": 0,
   "gl": 0,
   "diff": 0,
   "gameDiff": 0,
   "power": null,
   "pod": 1,
   "reportedPod": null,
   "podName": null,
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
     0,
     0
    ]
   }
  },
  {
   "name": "The Club at Marlboro",
   "w": 0,
   "l": 0,
   "pf": 0,
   "pa": 0,
   "gw": 0,
   "gl": 0,
   "diff": 0,
   "gameDiff": 0,
   "power": null,
   "pod": 1,
   "reportedPod": null,
   "podName": null,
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
     0,
     0
    ]
   }
  }
 ],
 "duos": [],
 "matches": [
  {
   "result": "away",
   "week": 1,
   "home": "Premiere",
   "away": "Montville",
   "time": "2026-12-10T19:00:00",
   "complete": true,
   "homePoints": 621,
   "awayPoints": 600,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kaylee Ritchie",
      "Gabrielle Padilla"
     ],
     "a": [
      "Mackenzi Furlong",
      "Kelly Sacchetti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Olivia Iacono",
      "Sophia Kaufmann"
     ],
     "a": [
      "Alexa Laniado",
      "Jill Delpozzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Cameron Barraco",
      "Taylor Regenwether"
     ],
     "a": [
      "Mel Crane",
      "Kaleigh Tierney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Alyssa Krenek",
      "Hayley Yandoli"
     ],
     "a": [
      "Joanne Na",
      "Joreen Sun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Michelle Sciarillo",
      "Olivia Iacono"
     ],
     "a": [
      "Mackenzi Furlong",
      "Kelly Sacchetti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Gabrielle Padilla",
      "Cameron Barraco"
     ],
     "a": [
      "Alexa Laniado",
      "Jill Delpozzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Tara Lombardo",
      "Taylor Regenwether"
     ],
     "a": [
      "Joanne Na",
      "Ana Bautista"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Sophia Kaufmann",
      "Hayley Yandoli"
     ],
     "a": [
      "Danielle Burgess",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kaylee Ritchie",
      "Olivia Iacono"
     ],
     "a": [
      "Mackenzi Furlong",
      "Danielle Burgess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Gabrielle Padilla",
      "Alyssa Krenek"
     ],
     "a": [
      "Alexa Laniado",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sophia Kaufmann",
      "Hayley Yandoli"
     ],
     "a": [
      "Mel Crane",
      "Kaleigh Tierney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Taylor Regenwether",
      "Michelle Sciarillo"
     ],
     "a": [
      "Ana Bautista",
      "Joreen Sun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Cameron Barraco",
      "Sophia Kaufmann"
     ],
     "a": [
      "Mackenzi Furlong",
      "Kaleigh Tierney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Olivia Iacono",
      "Kaylee Ritchie"
     ],
     "a": [
      "Alexa Laniado",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Tara Lombardo",
      "Michelle Sciarillo"
     ],
     "a": [
      "Mel Crane",
      "Danielle Burgess"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gabrielle Padilla",
      "Taylor Regenwether"
     ],
     "a": [
      "Ana Bautista",
      "Jill Delpozzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Gabrielle Padilla",
      "Taylor Regenwether"
     ],
     "a": [
      "Alexa Laniado",
      "Joanne Na"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Cameron Barraco",
      "Hayley Yandoli"
     ],
     "a": [
      "Danielle Burgess",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Tara Lombardo",
      "Olivia Iacono"
     ],
     "a": [
      "Mel Crane",
      "Kelly Sacchetti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Alyssa Krenek",
      "Michelle Sciarillo"
     ],
     "a": [
      "Ana Bautista",
      "Joreen Sun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Cameron Barraco",
      "Sophia Kaufmann"
     ],
     "a": [
      "Mackenzi Furlong",
      "Kaleigh Tierney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Michelle Sciarillo",
      "Taylor Regenwether"
     ],
     "a": [
      "Danielle Burgess",
      "Joanne Na"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Tara Lombardo",
      "Alyssa Krenek"
     ],
     "a": [
      "Kelly Sacchetti",
      "Joreen Sun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Kaylee Ritchie",
      "Hayley Yandoli"
     ],
     "a": [
      "Ana Bautista",
      "Jill Delpozzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Gabrielle Padilla",
      "Kaylee Ritchie"
     ],
     "a": [
      "Mackenzi Furlong",
      "Alexa Laniado"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Olivia Iacono",
      "Sophia Kaufmann"
     ],
     "a": [
      "Jill Delpozzo",
      "Kaleigh Tierney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Alyssa Krenek",
      "Tara Lombardo"
     ],
     "a": [
      "Sarah Law",
      "Kelly Sacchetti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Cameron Barraco",
      "Hayley Yandoli"
     ],
     "a": [
      "Danielle Burgess",
      "Joanne Na"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Cameron Barraco",
      "Olivia Iacono"
     ],
     "a": [
      "Mackenzi Furlong",
      "Alexa Laniado"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sophia Kaufmann",
      "Kaylee Ritchie"
     ],
     "a": [
      "Jill Delpozzo",
      "Kaleigh Tierney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Alyssa Krenek",
      "Gabrielle Padilla"
     ],
     "a": [
      "Sarah Law",
      "Kelly Sacchetti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Tara Lombardo",
      "Michelle Sciarillo"
     ],
     "a": [
      "Joreen Sun",
      "Joanne Na"
     ]
    }
   ],
   "subs": [
    "Ana Bautista",
    "Joreen Sun"
   ]
  },
  {
   "result": null,
   "week": 1,
   "home": "The Club at Marlboro",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2026-12-10T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Serena Martz"
     ],
     "a": [
      "Kelsey Miller",
      "Cj Pineda"
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Morgan Fishman"
     ],
     "a": [
      "Gabby Gonzalez",
      "Allison Sobieski"
     ]
    },
    {
     "t": "female",
     "h": [
      "Emily Reckenbeil",
      "Sara Synn"
     ],
     "a": [
      "Lauren Gnapp",
      "Chelsea Convissar"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Jodie Bennett"
     ],
     "a": [
      "Molly Mae Almora",
      "Allyssa Perez"
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Sara Synn"
     ],
     "a": [
      "Kelsey Miller",
      "Cj Pineda"
     ]
    },
    {
     "t": "female",
     "h": [
      "Emily Reckenbeil",
      "Jodie Bennett"
     ],
     "a": [
      "Julianna Rodrigues",
      "Allison Sobieski"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Morgan Fishman"
     ],
     "a": [
      "Chelsea Convissar",
      "Lauren Gnapp"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Serena Martz"
     ],
     "a": [
      "Beth Osipowitz",
      "Allyssa Perez"
     ]
    },
    {
     "t": "female",
     "h": [
      "Jodie Bennett",
      "Morgan Fishman"
     ],
     "a": [
      "Molly Mae Almora",
      "Allyssa Perez"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Emily Reckenbeil"
     ],
     "a": [
      "Chelsea Convissar",
      "Cj Pineda"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Sara Synn"
     ],
     "a": [
      "Gabby Gonzalez",
      "Kelsey Miller"
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Serena Martz"
     ],
     "a": [
      "Julianna Rodrigues",
      "Beth Osipowitz"
     ]
    },
    {
     "t": "female",
     "h": [
      "Emily Reckenbeil",
      "Morgan Fishman"
     ],
     "a": [
      "Lauren Gnapp",
      "Allison Sobieski"
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Jodie Bennett"
     ],
     "a": [
      "Julianna Rodrigues",
      "Beth Osipowitz"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ],
     "a": [
      "Gabby Gonzalez",
      "Molly Mae Almora"
     ]
    },
    {
     "t": "female",
     "h": [
      "Sara Synn",
      "Serena Martz"
     ],
     "a": [
      "Allyssa Perez",
      "Cj Pineda"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Emily Reckenbeil"
     ],
     "a": [
      "Gabby Gonzalez",
      "Chelsea Convissar"
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Serena Martz"
     ],
     "a": [
      "Molly Mae Almora",
      "Julianna Rodrigues"
     ]
    },
    {
     "t": "female",
     "h": [
      "Morgan Fishman",
      "Sara Synn"
     ],
     "a": [
      "Lauren Gnapp",
      "Kelsey Miller"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Jodie Bennett"
     ],
     "a": [
      "Allison Sobieski",
      "Allyssa Perez"
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Sara Synn"
     ],
     "a": [
      "Cj Pineda",
      "Allison Sobieski"
     ]
    },
    {
     "t": "female",
     "h": [
      "Emily Reckenbeil",
      "Serena Martz"
     ],
     "a": [
      "Lauren Gnapp",
      "Molly Mae Almora"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Morgan Fishman"
     ],
     "a": [
      "Chelsea Convissar",
      "Beth Osipowitz"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Jodie Bennett"
     ],
     "a": [
      "Allyssa Perez",
      "Kelsey Miller"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Morgan Fishman"
     ],
     "a": [
      "Chelsea Convissar",
      "Gabby Gonzalez"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Angela Luo"
     ],
     "a": [
      "Lauren Gnapp",
      "Cj Pineda"
     ]
    },
    {
     "t": "female",
     "h": [
      "Sara Synn",
      "Serena Martz"
     ],
     "a": [
      "Julianna Rodrigues",
      "Allyssa Perez"
     ]
    },
    {
     "t": "female",
     "h": [
      "Emily Reckenbeil",
      "Jodie Bennett"
     ],
     "a": [
      "Kelsey Miller",
      "Beth Osipowitz"
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Jodie Bennett"
     ],
     "a": [
      "Julianna Rodrigues",
      "Molly Mae Almora"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ],
     "a": [
      "Gabby Gonzalez",
      "Allison Sobieski"
     ]
    },
    {
     "t": "female",
     "h": [
      "Morgan Fishman",
      "Sara Synn"
     ],
     "a": [
      "Chelsea Convissar",
      "Beth Osipowitz"
     ]
    },
    {
     "t": "female",
     "h": [
      "Emily Reckenbeil",
      "Serena Martz"
     ],
     "a": [
      "Lauren Gnapp",
      "Kelsey Miller"
     ]
    }
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Bounce Philly",
   "away": "Bounce Malvern",
   "time": "2026-12-10T19:30:00",
   "complete": true,
   "provisional": true,
   "homePoints": 425,
   "awayPoints": 474,
   "homeGW": 6,
   "awayGW": 18,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Angela Tung",
      "Kristin Hui"
     ],
     "a": [
      "Emily Ocasio",
      "Taina Wesner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Tessa Arendt",
      "Maeve Mcgowan"
     ],
     "a": [
      "Nam Barsh",
      "Megan Harvey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Cait Kearney",
      "Anh Nguyen"
     ],
     "a": [
      "Paige Metzler",
      "Daisy Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Sarina Manetta",
      "Mickey Ma"
     ],
     "a": [
      "Kathleen Dougherty",
      "Lindsay Henzes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Tessa Arendt",
      "Jingru Du"
     ],
     "a": [
      "Mara Boast",
      "Megan Harvey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Maeve Mcgowan",
      "Kristin Hui"
     ],
     "a": [
      "Nam Barsh",
      "Emily Ocasio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Gianna Medeiros",
      "Sarina Manetta"
     ],
     "a": [
      "Kathleen Dougherty",
      "Taina Wesner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Cait Kearney",
      "Mickey Ma"
     ],
     "a": [
      "Daisy Zhang",
      "Vicki Main"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Maeve Mcgowan",
      "Tessa Arendt"
     ],
     "a": [
      "Emily Ocasio",
      "Taina Wesner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sarina Manetta",
      "Gianna Medeiros"
     ],
     "a": [
      "Mara Boast",
      "Lindsay Henzes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jingru Du",
      "Anh Nguyen"
     ],
     "a": [
      "Nam Barsh",
      "Vicki Main"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Kristin Hui",
      "Angela Tung"
     ],
     "a": [
      "Paige Metzler",
      "Megan Harvey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kristin Hui",
      "Tessa Arendt"
     ],
     "a": [
      "Emily Ocasio",
      "Megan Harvey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Cait Kearney",
      "Anh Nguyen"
     ],
     "a": [
      "Taina Wesner",
      "Nam Barsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Maeve Mcgowan",
      "Angela Tung"
     ],
     "a": [
      "Daisy Zhang",
      "Paige Metzler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jingru Du",
      "Gianna Medeiros"
     ],
     "a": [
      "Mara Boast",
      "Kathleen Dougherty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Mickey Ma",
      "Maeve Mcgowan"
     ],
     "a": [
      "Emily Ocasio",
      "Paige Metzler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Cait Kearney",
      "Gianna Medeiros"
     ],
     "a": [
      "Vicki Main",
      "Mara Boast"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jingru Du",
      "Tessa Arendt"
     ],
     "a": [
      "Lindsay Henzes",
      "Kathleen Dougherty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Anh Nguyen",
      "Sarina Manetta"
     ],
     "a": [
      "Nam Barsh",
      "Daisy Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Angela Tung",
      "Cait Kearney"
     ],
     "a": [
      "Megan Harvey",
      "Daisy Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Maeve Mcgowan",
      "Kristin Hui"
     ],
     "a": [
      "Paige Metzler",
      "Kathleen Dougherty"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Anh Nguyen",
      "Sarina Manetta"
     ],
     "a": [
      "Taina Wesner",
      "Mara Boast"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jingru Du",
      "Mickey Ma"
     ],
     "a": [
      "Lindsay Henzes",
      "Vicki Main"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Anh Nguyen",
      "Kristin Hui"
     ],
     "a": [
      "Taina Wesner",
      "Paige Metzler"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Maeve Mcgowan",
      "Angela Tung"
     ],
     "a": [
      "Nam Barsh",
      "Emily Ocasio"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Gianna Medeiros",
      "Jingru Du"
     ],
     "a": [
      "Mara Boast",
      "Daisy Zhang"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Mickey Ma",
      "Tessa Arendt"
     ],
     "a": [
      "Lindsay Henzes",
      "Megan Harvey"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Angela Tung",
      "Tessa Arendt"
     ],
     "a": [
      "Megan Harvey",
      "Emily Ocasio"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Mickey Ma",
      "Kristin Hui"
     ],
     "a": [
      "Nam Barsh",
      "Taina Wesner"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Anh Nguyen",
      "Gianna Medeiros"
     ],
     "a": [
      "Lindsay Henzes",
      "Vicki Main"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Cait Kearney",
      "Sarina Manetta"
     ],
     "a": [
      "Kathleen Dougherty",
      "Daisy Zhang"
     ]
    }
   ],
   "subs": [
    "Tessa Arendt"
   ]
  },
  {
   "result": "home",
   "week": 1,
   "home": "Pickle House",
   "away": "Allstar Pickler",
   "time": "2026-12-10T19:30:00",
   "complete": true,
   "provisional": true,
   "homePoints": 565,
   "awayPoints": 388,
   "homeGW": 24,
   "awayGW": 3,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ],
     "a": [
      "Lynda Tomaru",
      "Kelly Hanson Word"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Alyssa Boyle",
      "Emily Babinsky"
     ],
     "a": [
      "Jennifer Hansen",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Suzi Battison",
      "Rachel Berger"
     ],
     "a": [
      "Kristin Rinaldi",
      "Ronnie Yin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Lindsey Allumbaugh",
      "Lauren Mammano"
     ],
     "a": [
      "Elisangela Harrington",
      "Dana Sun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kerrin Maurer",
      "Emily Babinsky"
     ],
     "a": [
      "Lynda Tomaru",
      "Elisangela Harrington"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Lindsey Allumbaugh",
      "Lauren Mammano"
     ],
     "a": [
      "Jennifer Hansen",
      "Ronnie Yin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Suzi Battison",
      "Caitlin Hall"
     ],
     "a": [
      "Kelly Hanson Word",
      "Nicole Niver"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Alyssa Boyle",
      "Lissa Eagles"
     ],
     "a": [
      "Kristin Rinaldi",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kerrin Maurer",
      "Suzi Battison"
     ],
     "a": [
      "Lynda Tomaru",
      "Elisangela Harrington"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Emily Babinsky",
      "Lauren Mammano"
     ],
     "a": [
      "Dana Sun",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Alyssa Boyle",
      "Rachel Berger"
     ],
     "a": [
      "Kelly Hanson Word",
      "Kristin Rinaldi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Lindsey Allumbaugh",
      "Caitlin Hall"
     ],
     "a": [
      "Nicole Niver",
      "Ronnie Yin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ],
     "a": [
      "Lynda Tomaru",
      "Kelly Hanson Word"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Alyssa Boyle",
      "Lindsey Allumbaugh"
     ],
     "a": [
      "Jennifer Hansen",
      "Elisangela Harrington"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Emily Babinsky",
      "Lauren Mammano"
     ],
     "a": [
      "Ronnie Yin",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Suzi Battison",
      "Rachel Berger"
     ],
     "a": [
      "Dana Sun",
      "Nicole Niver"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Alyssa Boyle",
      "Rachel Berger"
     ],
     "a": [
      "Lynda Tomaru",
      "Jennifer Hansen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Kerrin Maurer",
      "Lindsey Allumbaugh"
     ],
     "a": [
      "Kelly Hanson Word",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Emily Babinsky",
      "Lissa Eagles"
     ],
     "a": [
      "Kristin Rinaldi",
      "Elisangela Harrington"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Caitlin Hall",
      "Lauren Mammano"
     ],
     "a": [
      "Nicole Niver",
      "Dana Sun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kerrin Maurer",
      "Caitlin Hall"
     ],
     "a": [
      "Lynda Tomaru",
      "Jennifer Hansen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Alyssa Boyle",
      "Lindsey Allumbaugh"
     ],
     "a": [
      "Kelly Hanson Word",
      "Kristin Rinaldi"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Emily Babinsky",
      "Rachel Berger"
     ],
     "a": [
      "Ariana Rizvani",
      "Elisangela Harrington"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Lissa Eagles",
      "Suzi Battison"
     ],
     "a": [
      "Ronnie Yin",
      "Dana Sun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Lissa Eagles",
      "Rachel Berger"
     ],
     "a": [
      "Jennifer Hansen",
      "Ronnie Yin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Alyssa Boyle",
      "Kerrin Maurer"
     ],
     "a": [
      "Kelly Hanson Word",
      "Elisangela Harrington"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Lauren Mammano",
      "Caitlin Hall"
     ],
     "a": [
      "Kristin Rinaldi",
      "Dana Sun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Emily Babinsky",
      "Suzi Battison"
     ],
     "a": [
      "Ariana Rizvani",
      "Nicole Niver"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Rachel Berger",
      "Lindsey Allumbaugh"
     ],
     "a": [
      "Lynda Tomaru",
      "Kristin Rinaldi"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Lissa Eagles",
      "Alyssa Boyle"
     ],
     "a": [
      "Jennifer Hansen",
      "Nicole Niver"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Kerrin Maurer",
      "Emily Babinsky"
     ],
     "a": [
      "Kelly Hanson Word",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Suzi Battison",
      "Lauren Mammano"
     ],
     "a": [
      "Ronnie Yin",
      "Elisangela Harrington"
     ]
    }
   ],
   "subs": [
    "Kerrin Maurer",
    "Ariana Rizvani",
    "Elisangela Harrington",
    "Caitlin Hall"
   ]
  },
  {
   "result": null,
   "week": 2,
   "home": "Premiere",
   "away": "Allstar Pickler",
   "time": "2026-12-17T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 2,
   "home": "The Club at Marlboro",
   "away": "Montville",
   "time": "2026-12-17T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 2,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Jersey Pickleball Club",
   "time": "2026-12-17T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 2,
   "home": "Pickle House",
   "away": "Bounce Philly",
   "time": "2026-12-17T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Montville",
   "away": "Premiere",
   "time": "2027-01-07T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "The Club at Marlboro",
   "time": "2027-01-07T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Bounce Philly",
   "away": "Bounce Malvern",
   "time": "2027-01-07T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Jersey Pickleball Club",
   "away": "Pickle House",
   "time": "2027-01-07T19:45:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Premiere",
   "away": "Bounce Philly",
   "time": "2027-01-14T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Bounce Malvern",
   "away": "Pickle House",
   "time": "2027-01-14T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Allstar Pickler",
   "away": "Montville",
   "time": "2027-01-14T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Jersey Pickleball Club",
   "away": "The Club at Marlboro",
   "time": "2027-01-14T19:45:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Allstar Pickler",
   "away": "Premiere",
   "time": "2027-01-21T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "The Club at Marlboro",
   "away": "Jersey Pickleball Club",
   "time": "2027-01-21T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Bounce Philly",
   "away": "Pickle House",
   "time": "2027-01-21T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Bounce Malvern",
   "time": "2027-01-21T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Bounce Malvern",
   "away": "Bounce Philly",
   "time": "2027-01-28T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Allstar Pickler",
   "away": "Jersey Pickleball Club",
   "time": "2027-01-28T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Montville",
   "away": "Premiere",
   "time": "2027-01-28T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "The Club at Marlboro",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2027-01-28T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Bounce Philly",
   "away": "The Club at Marlboro",
   "time": "2027-02-04T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Montville",
   "away": "Allstar Pickler",
   "time": "2027-02-04T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Pickle House",
   "away": "Bounce Malvern",
   "time": "2027-02-04T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Jersey Pickleball Club",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2027-02-04T19:45:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Bounce Malvern",
   "away": "Pickle House",
   "time": "2027-02-11T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Premiere",
   "away": "Allstar Pickler",
   "time": "2027-02-11T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Montville",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2027-02-11T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Jersey Pickleball Club",
   "away": "The Club at Marlboro",
   "time": "2027-02-11T19:45:00",
   "complete": false
  },
  {
   "result": null,
   "week": 11,
   "home": "Bounce Malvern",
   "away": "Premiere",
   "time": "2027-02-18T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 11,
   "home": "Allstar Pickler",
   "away": "Montville",
   "time": "2027-02-18T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 11,
   "home": "Pickle House",
   "away": "Bounce Philly",
   "time": "2027-02-18T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 11,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Jersey Pickleball Club",
   "time": "2027-02-18T19:30:00",
   "complete": false
  }
 ],
 "playoffs": [],
 "extraPlayerIds": {
  "Adrienne Butrymowicz": "279df046-e022-4adf-a5ea-4072a29d9622",
  "Julia Evernham": "3b266168-bee9-42c0-96d0-93ade18a2448",
  "Aurora Lewis": "3fe06711-5561-47b8-ad95-382cd0bcff9a",
  "Julia Manetta": "4977544e-0c7f-4151-815c-51f68473862f",
  "Hien Do": "5fe741a3-6764-46ca-a3c4-6130303ab075",
  "Alexandra Sierer": "7d8c7d39-daa6-486b-9439-c19d71815565",
  "Raneeta Sawhney-Rigby": "8ee2191e-34c1-4f6b-b366-5a1bbc5bcb36",
  "Meryl Nadler": "90987b97-d181-4c15-9c7c-e0bebff4e9b0",
  "Yufei Wu": "9307461c-c0db-4ca0-bd88-fee91de52460",
  "Christine Sandella": "bd30e236-1c20-4fa1-b9ad-f56c8613d22b",
  "Maggie Malloy": "c1251904-fef6-4eb5-9b49-06c8335e3546",
  "Sara Mizrahi": "c190d722-7f9c-49a7-88ae-cbba5f19e7d0",
  "Christine Ferraez": "ffe0a04b-eb97-4dda-8bc0-0ebe0fd1089e"
 },
 "availableSubs": [
  {
   "name": "Ariana Rizvani",
   "playerId": "1c7e9745-06f1-4486-9b14-5f4205128867",
   "gender": "Female",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Kerrin Maurer",
   "playerId": "1d63ce3d-20c2-40ae-94ca-e8e6e458004e",
   "gender": "Female",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Adrienne Butrymowicz",
   "playerId": "279df046-e022-4adf-a5ea-4072a29d9622",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Ana Bautista",
   "playerId": "33692212-f6ed-47f3-bac2-e19da564c0c6",
   "gender": "Female",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Julia Evernham",
   "playerId": "3b266168-bee9-42c0-96d0-93ade18a2448",
   "gender": "Female",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Aurora Lewis",
   "playerId": "3fe06711-5561-47b8-ad95-382cd0bcff9a",
   "gender": "Female",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Julia Manetta",
   "playerId": "4977544e-0c7f-4151-815c-51f68473862f",
   "gender": "Female",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Elisangela Harrington",
   "playerId": "55bbe71c-1181-4875-b16d-f121f3a133e0",
   "gender": "Female",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Hien Do",
   "playerId": "5fe741a3-6764-46ca-a3c4-6130303ab075",
   "gender": "Female",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Caitlin Hall",
   "playerId": "6774a445-ef5d-478f-a7ca-d77c9217d1aa",
   "gender": "Female",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Tessa Arendt",
   "playerId": "78d27fdd-25fb-4fe7-8f3e-9ff1f67fb2bc",
   "gender": "Female",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Alexandra Sierer",
   "playerId": "7d8c7d39-daa6-486b-9439-c19d71815565",
   "gender": "Female",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Raneeta Sawhney-Rigby",
   "playerId": "8ee2191e-34c1-4f6b-b366-5a1bbc5bcb36",
   "gender": "Female",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Meryl Nadler",
   "playerId": "90987b97-d181-4c15-9c7c-e0bebff4e9b0",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Yufei Wu",
   "playerId": "9307461c-c0db-4ca0-bd88-fee91de52460",
   "gender": "Female",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Christine Sandella",
   "playerId": "bd30e236-1c20-4fa1-b9ad-f56c8613d22b",
   "gender": "Male",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Maggie Malloy",
   "playerId": "c1251904-fef6-4eb5-9b49-06c8335e3546",
   "gender": "Female",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Sara Mizrahi",
   "playerId": "c190d722-7f9c-49a7-88ae-cbba5f19e7d0",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Joreen Sun",
   "playerId": "d6b1f30d-fc49-4927-9868-73955559d98a",
   "gender": "Female",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Christine Ferraez",
   "playerId": "ffe0a04b-eb97-4dda-8bc0-0ebe0fd1089e",
   "gender": "Female",
   "team": "The Club at Marlboro",
   "isCaptain": false,
   "outsideSub": true
  }
 ],
 "meta": {
  "matchesPlayed": 3,
  "provisionalMatches": 2,
  "weeks": "1",
  "totalPlayers": 115,
  "ratingHistoryWeeks": [
   {
    "week": 1,
    "label": "1",
    "seq": 0
   }
  ],
  "divisionSlug": "a0d5ca8d",
  "hasPlayoffs": false,
  "typicalDay": "Thursdays",
  "ratingStart": {
   "from": {
    "slug": "2026-fall",
    "label": "Fall 2026"
   },
   "dupr": true
  },
  "detailFile": "compiled/detail-a0d5ca8d.js",
  "clubName": "",
  "divisionName": "4.0 Womens",
  "leagueType": "travel",
  "seasonSlug": "2026-winter",
  "seasonLabel": "Winter 2026",
  "seasonStatus": "current",
  "singleGender": "Female",
  "podCount": 1,
  "podNames": null,
  "podSource": "schedule",
  "reportedPods": null
 }
};
  DATA.meta.asOf = "2026-12-11T02:41:39.129Z";
  window.DATA = DATA;
  window.CPL_DATASETS = window.CPL_DATASETS || {};
  window.CPL_DATASETS["a0d5ca8d"] = DATA;
})();
