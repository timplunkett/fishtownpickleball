(function () {
  const DATA = {
 "players": [
  {
   "name": "Taina Wesner",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 7,
   "losses": 0,
   "pointsWon": 147,
   "totalPointsAgainst": 95,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 52,
   "ppg": 21,
   "leagueRank": 1,
   "rating": 2.7,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.5,
   "playerId": "583c5e68-0868-4a21-b1f0-0e68b9559476",
   "ratingStart": 0.7
  },
  {
   "name": "Daisy Zhang",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 7,
   "losses": 0,
   "pointsWon": 147,
   "totalPointsAgainst": 106,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 0,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 41,
   "ppg": 21,
   "leagueRank": 2,
   "rating": 2.2,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.8,
   "playerId": "5c9816a6-756b-4d45-803c-e38339915b28",
   "ratingStart": 1.2
  },
  {
   "name": "Vicki Main",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 5,
   "losses": 0,
   "pointsWon": 105,
   "totalPointsAgainst": 83,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 22,
   "ppg": 21,
   "leagueRank": 3,
   "rating": 0.8,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -0.9,
   "playerId": "89bdcff6-2fba-4bde-b831-872bf9ce7843",
   "ratingStart": 0.2
  },
  {
   "name": "Amalia Ditrapani",
   "gender": "Female",
   "team": "The Club at Marlboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 7,
   "losses": 1,
   "pointsWon": 166,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 87.5,
   "diff": 40,
   "ppg": 20.8,
   "leagueRank": 13,
   "rating": 2.9,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -0.5,
   "playerId": "32ac3308-4ddd-496b-8942-ca2422322c06",
   "ratingStart": 0.7
  },
  {
   "name": "Kerrin Maurer",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 7,
   "losses": 1,
   "pointsWon": 164,
   "totalPointsAgainst": 135,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 87.5,
   "diff": 29,
   "ppg": 20.5,
   "leagueRank": 9,
   "rating": 3.4,
   "ratingGames": 8,
   "confidence": 36,
   "strengthOfPartners": 2.6,
   "strengthOfOpponents": 1.2,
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
   "wins": 6,
   "losses": 1,
   "pointsWon": 145,
   "totalPointsAgainst": 86,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 85.7,
   "diff": 59,
   "ppg": 20.7,
   "leagueRank": 7,
   "rating": 3.1,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": -1.5,
   "playerId": "40579892-d9bf-4d1d-9417-5830d5d45093",
   "ratingStart": 2.7
  },
  {
   "name": "Nam Barsh",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 134,
   "totalPointsAgainst": 113,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 21,
   "ppg": 19.1,
   "leagueRank": 17,
   "rating": 1.4,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.3,
   "playerId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517",
   "ratingStart": 1.2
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
   "leagueRank": 8,
   "rating": 0.5,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.6,
   "playerId": "842397fe-88e6-4e5b-b0c1-4a84c7d8006c",
   "ratingStart": -1.2
  },
  {
   "name": "Mara Boast",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 121,
   "totalPointsAgainst": 102,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 19,
   "ppg": 20.2,
   "leagueRank": 14,
   "rating": 0,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -1.1,
   "playerId": "75a01ddc-a43e-4853-bff8-5f88628c2204",
   "ratingStart": 0
  },
  {
   "name": "Lindsay Henzes",
   "gender": "Female",
   "team": "Bounce Malvern",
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
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 11,
   "ppg": 19.7,
   "leagueRank": 19,
   "rating": 0.6,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -0.2,
   "playerId": "5cd6231d-1bb7-4228-8d90-4a7c90a41d15",
   "ratingStart": 0.4
  },
  {
   "name": "Emily Babinsky",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 16,
   "wins": 13,
   "losses": 1,
   "pointsWon": 292,
   "totalPointsAgainst": 193,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 81.3,
   "diff": 99,
   "ppg": 18.3,
   "leagueRank": 5,
   "rating": 4.1,
   "ratingGames": 14,
   "confidence": 54,
   "strengthOfPartners": 2,
   "strengthOfOpponents": -0.1,
   "playerId": "d0e2c1ea-529d-4364-b521-cb205ecdded3",
   "ratingStart": 2.6
  },
  {
   "name": "Caitlin Hall",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 103,
   "totalPointsAgainst": 78,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 80,
   "diff": 25,
   "ppg": 20.6,
   "leagueRank": 10,
   "rating": -0.2,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 2.8,
   "strengthOfOpponents": -1.3,
   "playerId": "6774a445-ef5d-478f-a7ca-d77c9217d1aa",
   "ratingStart": 0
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
   "leagueRank": 21,
   "rating": -0.5,
   "ratingGames": 5,
   "confidence": 29,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -1.2,
   "playerId": "d6b1f30d-fc49-4927-9868-73955559d98a",
   "ratingStart": -1.9
  },
  {
   "name": "Lindsey Allumbaugh",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 1,
   "pointsWon": 250,
   "totalPointsAgainst": 148,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 78.6,
   "diff": 102,
   "ppg": 17.9,
   "leagueRank": 4,
   "rating": 3.5,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": -0.8,
   "playerId": "6c8e2373-9549-4f25-9cbf-4264745eda64",
   "ratingStart": 1.1
  },
  {
   "name": "Lauren Mammano",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 1,
   "pointsWon": 248,
   "totalPointsAgainst": 162,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 78.6,
   "diff": 86,
   "ppg": 17.7,
   "leagueRank": 6,
   "rating": 1.9,
   "ratingGames": 12,
   "confidence": 51,
   "strengthOfPartners": 2,
   "strengthOfOpponents": -1.3,
   "playerId": "8d896637-2c2a-4541-9155-257bf5a37055",
   "ratingStart": 0.9
  },
  {
   "name": "Sara Synn",
   "gender": "Female",
   "team": "The Club at Marlboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 6,
   "losses": 2,
   "pointsWon": 156,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 75,
   "diff": 30,
   "ppg": 19.5,
   "leagueRank": 28,
   "rating": 0.7,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.8,
   "playerId": "37acfc18-a8d1-4ea0-8c21-0d830c9f4f90",
   "ratingStart": -0.3
  },
  {
   "name": "Angela Luo",
   "gender": "Female",
   "team": "The Club at Marlboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 6,
   "losses": 2,
   "pointsWon": 159,
   "totalPointsAgainst": 133,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 75,
   "diff": 26,
   "ppg": 19.9,
   "leagueRank": 22,
   "rating": 1.6,
   "ratingGames": 8,
   "confidence": 40,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -1.2,
   "playerId": "0cb538a5-0d5d-47a7-b854-38394ac9652f",
   "ratingStart": 1.1
  },
  {
   "name": "Rachel Berger",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 10,
   "losses": 3,
   "pointsWon": 266,
   "totalPointsAgainst": 195,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 71.4,
   "diff": 71,
   "ppg": 19,
   "leagueRank": 12,
   "rating": 1,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": 2.8,
   "strengthOfOpponents": -0.8,
   "playerId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3",
   "ratingStart": 1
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
   "leagueRank": 11,
   "rating": 2.3,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.3,
   "playerId": "b4c834a7-feed-4d26-8cef-2ae27c643ec4",
   "ratingStart": -0.1
  },
  {
   "name": "Emily Ocasio",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 141,
   "totalPointsAgainst": 128,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 13,
   "ppg": 20.1,
   "leagueRank": 24,
   "rating": 2.1,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 1,
   "playerId": "12584e84-045d-4de1-8edc-7ccbcb1ee27a",
   "ratingStart": 1.7
  },
  {
   "name": "Lizz Dunn",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 1,
   "pointsWon": 99,
   "totalPointsAgainst": 75,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 24,
   "ppg": 16.5,
   "leagueRank": 16,
   "rating": -1.2,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": -1.8,
   "playerId": "26d1dea5-a222-41e0-b8eb-152de6a397fc",
   "ratingStart": -1.6
  },
  {
   "name": "Kathleen Dougherty",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 113,
   "totalPointsAgainst": 95,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 18,
   "ppg": 18.8,
   "leagueRank": 30,
   "rating": 0.7,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.5,
   "playerId": "c929f42d-6fd4-4034-888e-ad456cda3063",
   "ratingStart": 0.7
  },
  {
   "name": "Paige Metzler",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 119,
   "totalPointsAgainst": 101,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 18,
   "ppg": 19.8,
   "leagueRank": 27,
   "rating": 1.4,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.2,
   "playerId": "fbbe5ed6-1d46-48b3-9461-5922944a1016",
   "ratingStart": 1.2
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
   "leagueRank": 33,
   "rating": 0.3,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.2,
   "playerId": "97afd4ef-139b-43d3-bc43-1e8f4a50ef89",
   "ratingStart": 0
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
   "leagueRank": 41,
   "rating": -0.8,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.3,
   "playerId": "09b3935e-a52d-4472-b540-b80f3ba54518",
   "ratingStart": -0.2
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
   "leagueRank": 26,
   "rating": -1,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.5,
   "playerId": "b0666637-423b-42ed-b2a4-02a6d12164c2",
   "ratingStart": 0
  },
  {
   "name": "Lissa Eagles",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 9,
   "losses": 3,
   "pointsWon": 240,
   "totalPointsAgainst": 180,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 64.3,
   "diff": 60,
   "ppg": 17.1,
   "leagueRank": 18,
   "rating": 1.6,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": 2.6,
   "strengthOfOpponents": -0.6,
   "playerId": "9ec39678-a120-45de-b8a5-897b8cf900cd",
   "ratingStart": 2.2
  },
  {
   "name": "Alyssa Boyle",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 10,
   "losses": 4,
   "pointsWon": 283,
   "totalPointsAgainst": 216,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 62.5,
   "diff": 67,
   "ppg": 17.7,
   "leagueRank": 20,
   "rating": 2.6,
   "ratingGames": 14,
   "confidence": 54,
   "strengthOfPartners": 2.5,
   "strengthOfOpponents": 0.1,
   "playerId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "ratingStart": 2.9
  },
  {
   "name": "Emily Reckenbeil",
   "gender": "Female",
   "team": "The Club at Marlboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 154,
   "totalPointsAgainst": 132,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 62.5,
   "diff": 22,
   "ppg": 19.3,
   "leagueRank": 42,
   "rating": 0.9,
   "ratingGames": 8,
   "confidence": 41,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": -1,
   "playerId": "47191c01-c627-48e1-aeae-9745695957d9",
   "ratingStart": -0.4
  },
  {
   "name": "Taylor Hartman",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 1,
   "pointsWon": 122,
   "totalPointsAgainst": 104,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 62.5,
   "diff": 18,
   "ppg": 15.3,
   "leagueRank": 15,
   "rating": 1.5,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.7,
   "playerId": "3bf2f55b-b253-4d2a-b1b9-d5953ef1b8ec",
   "ratingStart": 2.2
  },
  {
   "name": "Serena Martz",
   "gender": "Female",
   "team": "The Club at Marlboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 155,
   "totalPointsAgainst": 143,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 62.5,
   "diff": 12,
   "ppg": 19.4,
   "leagueRank": 32,
   "rating": -1.4,
   "ratingGames": 8,
   "confidence": 41,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": -0.8,
   "playerId": "2db0eb6d-a738-4daa-9be3-8e7a535330ba",
   "ratingStart": -1.4
  },
  {
   "name": "Morgan Fishman",
   "gender": "Female",
   "team": "The Club at Marlboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 145,
   "totalPointsAgainst": 142,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 62.5,
   "diff": 3,
   "ppg": 18.1,
   "leagueRank": 38,
   "rating": -0.2,
   "ratingGames": 8,
   "confidence": 42,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.8,
   "playerId": "5ccee070-0af8-4363-9ddb-6ce8ebce098f",
   "ratingStart": 1.2
  },
  {
   "name": "Allyssa Perez",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 140,
   "totalPointsAgainst": 117,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 23,
   "ppg": 20,
   "leagueRank": 25,
   "rating": 0.7,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -1,
   "playerId": "2935d0db-6050-4349-9c2e-a4adf18e32f0",
   "ratingStart": -0.5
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
   "losses": 3,
   "pointsWon": 139,
   "totalPointsAgainst": 117,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 22,
   "ppg": 19.9,
   "leagueRank": 23,
   "rating": 2,
   "ratingGames": 7,
   "confidence": 35,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.8,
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
   "leagueRank": 31,
   "rating": 1.2,
   "ratingGames": 7,
   "confidence": 35,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.2,
   "playerId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e",
   "ratingStart": 0.7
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
   "leagueRank": 29,
   "rating": 1.6,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.9,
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
   "leagueRank": 39,
   "rating": 0.1,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.4,
   "playerId": "1dc544a2-42b1-41ed-b06d-d53cb2068d2f",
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
   "wins": 4,
   "losses": 3,
   "pointsWon": 125,
   "totalPointsAgainst": 134,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 57.1,
   "diff": -9,
   "ppg": 17.9,
   "leagueRank": 47,
   "rating": -0.3,
   "ratingGames": 7,
   "confidence": 36,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.6,
   "playerId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161",
   "ratingStart": 0.9
  },
  {
   "name": "Amanda Kahriman",
   "gender": "Female",
   "team": "The Club at Marlboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 4,
   "losses": 4,
   "pointsWon": 147,
   "totalPointsAgainst": 138,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": 9,
   "ppg": 18.4,
   "leagueRank": 44,
   "rating": 0.3,
   "ratingGames": 8,
   "confidence": 40,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.6,
   "playerId": "2138af89-34bc-4ee2-9955-ff16f0997031",
   "ratingStart": 0.9
  },
  {
   "name": "Molly Mae Almora",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 115,
   "totalPointsAgainst": 106,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 9,
   "ppg": 19.2,
   "leagueRank": 37,
   "rating": 0.3,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.7,
   "playerId": "8be66311-db78-4041-ae94-42ca6f53d77d",
   "ratingStart": -0.2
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
   "leagueRank": 34,
   "rating": 0.4,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.3,
   "playerId": "50c55e9f-2b0a-49f0-bbf8-6b8e3eab9c82",
   "ratingStart": 0.1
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
   "leagueRank": 36,
   "rating": -0.4,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.2,
   "playerId": "afe42b67-1af8-4977-8bfa-893c9543536d",
   "ratingStart": -0.6
  },
  {
   "name": "Allison Sobieski",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 110,
   "totalPointsAgainst": 117,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -7,
   "ppg": 18.3,
   "leagueRank": 45,
   "rating": -0.8,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.1,
   "playerId": "7a2cb26b-6e52-4dbd-bab4-83536f4500bb",
   "ratingStart": -1.2
  },
  {
   "name": "Cj Pineda",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 100,
   "totalPointsAgainst": 111,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -11,
   "ppg": 16.7,
   "leagueRank": 50,
   "rating": -0.4,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0.7,
   "playerId": "ac5e76e4-8200-438e-b915-ee397f9af45c",
   "ratingStart": -1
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
   "leagueRank": 40,
   "rating": 2.1,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.1,
   "playerId": "ebcb4134-e369-436b-bc38-2cdaadb381c6",
   "ratingStart": 2.5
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
   "leagueRank": 48,
   "rating": 1.4,
   "ratingGames": 7,
   "confidence": 36,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 1.1,
   "playerId": "4c7145a7-915b-43f7-8c65-c2752a9077eb",
   "ratingStart": 1.1
  },
  {
   "name": "Kelsey Miller",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 114,
   "totalPointsAgainst": 127,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 42.9,
   "diff": -13,
   "ppg": 16.3,
   "leagueRank": 57,
   "rating": -1.1,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -0.3,
   "playerId": "218e6e5d-e016-4509-9642-c40f2304d76b",
   "ratingStart": -0.5
  },
  {
   "name": "Lynda Tomaru",
   "gender": "Female",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 126,
   "totalPointsAgainst": 139,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": -13,
   "ppg": 18,
   "leagueRank": 46,
   "rating": 2.1,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 2.5,
   "playerId": "2b001a36-d13c-42fa-ae50-c9cc2f1aeb4e",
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
   "leagueRank": 56,
   "rating": -1.3,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.6,
   "playerId": "33692212-f6ed-47f3-bac2-e19da564c0c6",
   "ratingStart": -0.5
  },
  {
   "name": "Maeve Mcgowan",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 7,
   "pointsWon": 226,
   "totalPointsAgainst": 226,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 35.7,
   "diff": 0,
   "ppg": 16.1,
   "leagueRank": 43,
   "rating": 3,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 1.9,
   "playerId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c",
   "ratingStart": 1.6
  },
  {
   "name": "Melissa Dardani",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 2,
   "pointsWon": 74,
   "totalPointsAgainst": 66,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": 8,
   "ppg": 12.3,
   "leagueRank": 54,
   "rating": -0.3,
   "ratingGames": 4,
   "confidence": 28,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -1.7,
   "playerId": "ef423f8a-5c2c-4a12-9f37-b41ff6d6c530",
   "ratingStart": 0.8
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
   "leagueRank": 51,
   "rating": -0.6,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -0.5,
   "playerId": "77d20dd0-823c-474e-b470-12f69db5a588",
   "ratingStart": -0.9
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
   "leagueRank": 55,
   "rating": -1.1,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.4,
   "playerId": "3d7e1245-6f10-41b4-97e2-e3488ff364e3",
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
   "losses": 4,
   "pointsWon": 108,
   "totalPointsAgainst": 113,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -5,
   "ppg": 18,
   "leagueRank": 52,
   "rating": -0.1,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.6,
   "playerId": "b312fbd5-22d1-4445-bff8-9bf18d762438",
   "ratingStart": -0.6
  },
  {
   "name": "Julianna Rodrigues",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 108,
   "totalPointsAgainst": 120,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": -12,
   "ppg": 18,
   "leagueRank": 59,
   "rating": -2.4,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -1,
   "playerId": "77c32d66-d466-4308-9c45-1639e1925b70",
   "ratingStart": -1.7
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
   "leagueRank": 49,
   "rating": 0,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.7,
   "playerId": "77e3724e-9979-440b-ba68-dcc41c6db7e7",
   "ratingStart": 0.4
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
   "leagueRank": 58,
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
   "leagueRank": 61,
   "rating": -1,
   "ratingGames": 6,
   "confidence": 30,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 1,
   "playerId": "c8ac8e7a-70ea-4c88-bf49-e3769c4e73ed",
   "ratingStart": -0.2
  },
  {
   "name": "Brittney Lew",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 86,
   "totalPointsAgainst": 119,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -33,
   "ppg": 14.3,
   "leagueRank": 66,
   "rating": -0.7,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": 2,
   "playerId": "57fabc8d-1a33-4757-b7f4-e3a161b65008",
   "ratingStart": -1.1
  },
  {
   "name": "Mickey Ma",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 4,
   "losses": 7,
   "pointsWon": 198,
   "totalPointsAgainst": 217,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 30.8,
   "diff": -19,
   "ppg": 15.2,
   "leagueRank": 53,
   "rating": 0.4,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 1.4,
   "playerId": "3bb1ed96-5e87-4701-9a91-35464c003b6f",
   "ratingStart": -0.2
  },
  {
   "name": "Lauren Gnapp",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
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
   "leagueRank": 64,
   "rating": -1.1,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0.5,
   "playerId": "be531df0-e305-4ae2-b203-becfa490f719",
   "ratingStart": -0.5
  },
  {
   "name": "Chelsea Convissar",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 110,
   "totalPointsAgainst": 137,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 28.6,
   "diff": -27,
   "ppg": 15.7,
   "leagueRank": 67,
   "rating": -0.9,
   "ratingGames": 7,
   "confidence": 35,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.6,
   "playerId": "981135da-5a2e-412e-8027-db5a4fdf09c0",
   "ratingStart": -0.2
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
   "losses": 6,
   "pointsWon": 141,
   "totalPointsAgainst": 162,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 25,
   "diff": -21,
   "ppg": 17.6,
   "leagueRank": 60,
   "rating": 1.9,
   "ratingGames": 8,
   "confidence": 41,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 2.7,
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
   "leagueRank": 82,
   "rating": -0.9,
   "ratingGames": 4,
   "confidence": 28,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.1,
   "playerId": "03f89e0d-8f5e-4ec7-980b-24f0c6ee9b7a",
   "ratingStart": 1
  },
  {
   "name": "Jodie Bennett",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 25,
   "diff": -32,
   "ppg": 16.3,
   "leagueRank": 73,
   "rating": -5.1,
   "ratingGames": 8,
   "confidence": 38,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -0.7,
   "playerId": "44a54409-964b-44ae-a670-c69f7edf9600",
   "ratingStart": -3.5
  },
  {
   "name": "Kristin Hui",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 9,
   "pointsWon": 176,
   "totalPointsAgainst": 241,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 21.4,
   "diff": -65,
   "ppg": 12.6,
   "leagueRank": 70,
   "rating": -1,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 2.1,
   "playerId": "38b77cba-a727-446f-a587-bf2e41412fe6",
   "ratingStart": 0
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
   "leagueRank": 68,
   "rating": -2.9,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.6,
   "playerId": "1fc2dd51-135b-46d6-91ef-9291b573e78a",
   "ratingStart": -1.5
  },
  {
   "name": "Beth Osipowitz",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 96,
   "totalPointsAgainst": 117,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 16.7,
   "diff": -21,
   "ppg": 16,
   "leagueRank": 71,
   "rating": -1.9,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": -0.2,
   "playerId": "3a71fcfb-81a0-45b4-b3fa-f52cc9cba49d",
   "ratingStart": -1.2
  },
  {
   "name": "Gabby Gonzalez",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 94,
   "totalPointsAgainst": 122,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 16.7,
   "diff": -28,
   "ppg": 15.7,
   "leagueRank": 74,
   "rating": -0.7,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 1.1,
   "playerId": "957ef2de-1e80-4ec9-b5cd-96d11bef6383",
   "ratingStart": 0.2
  },
  {
   "name": "Hada Solorzano",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 4,
   "pointsWon": 67,
   "totalPointsAgainst": 102,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -35,
   "ppg": 11.2,
   "leagueRank": 77,
   "rating": -0.4,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 2.8,
   "playerId": "18f5ee39-59cc-458d-8080-a296d6c15364",
   "ratingStart": 0.3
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
   "losses": 5,
   "pointsWon": 82,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -42,
   "ppg": 13.7,
   "leagueRank": 76,
   "rating": -2.6,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 2,
   "playerId": "1be61a78-e9d0-4b67-9c1b-0c9fe2a0e0f6",
   "ratingStart": -3
  },
  {
   "name": "Sarina Manetta",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 2,
   "losses": 9,
   "pointsWon": 164,
   "totalPointsAgainst": 221,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 9,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 16.7,
   "diff": -57,
   "ppg": 13.7,
   "leagueRank": 72,
   "rating": -1.4,
   "ratingGames": 11,
   "confidence": 48,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0.8,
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
   "wins": 1,
   "losses": 6,
   "pointsWon": 115,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 14.3,
   "diff": -30,
   "ppg": 16.4,
   "leagueRank": 69,
   "rating": -0.3,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 2.1,
   "playerId": "81aa351b-a41c-4bed-9678-59a55c35b0a4",
   "ratingStart": -0.6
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
   "losses": 6,
   "pointsWon": 96,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 14.3,
   "diff": -49,
   "ppg": 13.7,
   "leagueRank": 79,
   "rating": -0.5,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 2.3,
   "playerId": "762e975c-b3df-450e-a9c9-e502fcb2870e",
   "ratingStart": 0.5
  },
  {
   "name": "Gianna Medeiros",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 1,
   "losses": 9,
   "pointsWon": 154,
   "totalPointsAgainst": 204,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 9,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 8.3,
   "diff": -50,
   "ppg": 12.8,
   "leagueRank": 75,
   "rating": -2.2,
   "ratingGames": 10,
   "confidence": 47,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.8,
   "playerId": "b63ec8b5-b659-4404-92b0-8e577c87534a",
   "ratingStart": -2.1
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
   "leagueRank": 135,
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
   "leagueRank": 93,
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
   "leagueRank": 112,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "067afbd0-d803-4eb0-b467-3af2930f18af"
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
   "leagueRank": 120,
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
   "leagueRank": 136,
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
   "leagueRank": 129,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "15beb650-644a-4445-ae84-86c0cdeaa1bc"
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
   "leagueRank": 96,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "34ae5ecc-b6b2-44a4-b0a6-b8e59437a32c"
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
   "leagueRank": 100,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "462f3a15-22ed-4fa3-b698-78678a5d6966"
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
   "leagueRank": 97,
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
   "leagueRank": 123,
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
   "leagueRank": 89,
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
   "leagueRank": 133,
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
   "leagueRank": 98,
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
   "leagueRank": 110,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "709f64c3-318a-4615-8026-34fff221d79a"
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
   "leagueRank": 92,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "78d7b1d3-6b6c-4dde-a94f-5d4056b33ee7"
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
   "leagueRank": 95,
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
   "leagueRank": 99,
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
   "leagueRank": 121,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "87358255-41e8-42ed-a7bd-97cf151f43c8"
  },
  {
   "name": "Elizabeth Marvin",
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
   "leagueRank": 118,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "88adc962-baf6-49aa-a8f2-47cbd933d1a9"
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
   "leagueRank": 90,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "8fd0c63a-29f9-463e-baf6-fd48281231dc"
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
   "leagueRank": 119,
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
   "leagueRank": 115,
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
   "leagueRank": 106,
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
   "leagueRank": 109,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "9eba6702-22e5-4b53-b6f0-acc44ac2034d"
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
   "leagueRank": 111,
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
   "leagueRank": 117,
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
   "leagueRank": 108,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "bbaf3def-a87b-4537-8701-4f5ae0108b1f"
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
   "leagueRank": 107,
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
   "leagueRank": 126,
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
   "leagueRank": 62,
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
   "leagueRank": 127,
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
   "leagueRank": 125,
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
   "leagueRank": 103,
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
   "leagueRank": 130,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "dc2026ad-428a-4822-ae40-889727c35b10"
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
   "leagueRank": 128,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "f73639c7-39ff-4cb8-b5a1-09c073c5c7b3"
  },
  {
   "name": "Chanda Mccoy",
   "gender": "Female",
   "team": "Montville",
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
   "leagueRank": 35,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "30cb78cb-f962-40f9-bd02-78d336920431"
  },
  {
   "name": "Kim Batistoni",
   "gender": "Female",
   "team": "Allstar Pickler",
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
   "leagueRank": 91,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "53019cc2-8e6a-4807-88d1-10d1fb0a480d"
  },
  {
   "name": "Amy Chrebet",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 63,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "6f511e98-567a-4b33-8831-ed123f01f952"
  },
  {
   "name": "Christa Phillips",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "leagueRank": 65,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "7477b471-93f8-438f-9266-69bad2054cd9"
  },
  {
   "name": "Lily Liu",
   "gender": "Female",
   "team": "Allstar Pickler",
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
   "leagueRank": 114,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "91f78b3d-a1b7-44a8-a804-6035152bf1a2"
  },
  {
   "name": "Yufei Wu",
   "gender": "Female",
   "team": "Allstar Pickler",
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
   "leagueRank": 137,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "9307461c-c0db-4ca0-bd88-fee91de52460"
  },
  {
   "name": "Sarah Dente",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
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
   "leagueRank": 101,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "95d554c7-4cd5-4e2a-8502-46479d0b1e8f"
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
   "losses": 6,
   "pointsWon": 102,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -24,
   "ppg": 17,
   "leagueRank": 78,
   "rating": -0.6,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 1.4,
   "playerId": "f23a564b-06a9-455a-ad50-357e1b195991",
   "ratingStart": 0.4
  },
  {
   "name": "Julia Manetta",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 4,
   "pointsWon": 50,
   "totalPointsAgainst": 84,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -34,
   "ppg": 8.3,
   "leagueRank": 87,
   "rating": -2.4,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": -2.1,
   "strengthOfOpponents": 1,
   "playerId": "4977544e-0c7f-4151-815c-51f68473862f",
   "ratingStart": -1.4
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
   "losses": 7,
   "pointsWon": 105,
   "totalPointsAgainst": 147,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -42,
   "ppg": 15,
   "leagueRank": 81,
   "rating": -0.7,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 1.6,
   "playerId": "3478a097-ab58-413c-b90e-aef96e00fbfa",
   "ratingStart": 0
  },
  {
   "name": "Paula Cuerquis",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 4,
   "pointsWon": 41,
   "totalPointsAgainst": 84,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -43,
   "ppg": 6.8,
   "leagueRank": 88,
   "rating": -3.3,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 1.4,
   "playerId": "ac412cd9-bd0a-4f98-8253-9c8c12911465",
   "ratingStart": -1.7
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
   "losses": 8,
   "pointsWon": 122,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -46,
   "ppg": 15.3,
   "leagueRank": 80,
   "rating": 1.5,
   "ratingGames": 8,
   "confidence": 41,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 3.1,
   "playerId": "1c7e9745-06f1-4486-9b14-5f4205128867",
   "ratingStart": 1.7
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
   "losses": 6,
   "pointsWon": 77,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -49,
   "ppg": 12.8,
   "leagueRank": 84,
   "rating": -2.4,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": 2,
   "playerId": "f0ced78a-591c-415f-9839-a538a6cb0d2c",
   "ratingStart": -2.2
  },
  {
   "name": "Cait Kearney",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 13,
   "wins": 0,
   "losses": 11,
   "pointsWon": 162,
   "totalPointsAgainst": 231,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 11,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 0,
   "diff": -69,
   "ppg": 12.5,
   "leagueRank": 83,
   "rating": -1.9,
   "ratingGames": 11,
   "confidence": 51,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 1.4,
   "playerId": "b104bb38-14f6-40b1-8666-faf327d5f415",
   "ratingStart": -0.6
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
   "leagueRank": 85,
   "rating": -0.9,
   "ratingGames": 8,
   "confidence": 44,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 3,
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
   "losses": 7,
   "pointsWon": 68,
   "totalPointsAgainst": 147,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -79,
   "ppg": 9.7,
   "leagueRank": 86,
   "rating": -3.8,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 2.2,
   "playerId": "988636eb-4604-44d6-af70-2732b787ec2a",
   "ratingStart": -1.9
  }
 ],
 "teams": [
  {
   "name": "Pickle House",
   "w": 2,
   "l": 0,
   "pf": 1161,
   "pa": 837,
   "gw": 46,
   "gl": 10,
   "diff": 324,
   "gameDiff": 36,
   "power": 2.1,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "South",
   "podName": "Central / North / South",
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
     46,
     10
    ]
   }
  },
  {
   "name": "Bounce Malvern",
   "w": 1,
   "l": 0,
   "pf": 646,
   "pa": 543,
   "gw": 26,
   "gl": 6,
   "diff": 103,
   "gameDiff": 20,
   "power": 1.2,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "South",
   "podName": "Central / North / South",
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
     26,
     6
    ]
   }
  },
  {
   "name": "The Club at Marlboro",
   "w": 1,
   "l": 0,
   "pf": 609,
   "pa": 554,
   "gw": 20,
   "gl": 12,
   "diff": 55,
   "gameDiff": 8,
   "power": 0,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "Central",
   "podName": "Central / North / South",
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
     12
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
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "North",
   "podName": "Central / North / South",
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
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "North",
   "podName": "Central / North / South",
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
   "name": "Pickleball Kingdom Tinton Falls",
   "w": 0,
   "l": 1,
   "pf": 554,
   "pa": 609,
   "gw": 12,
   "gl": 20,
   "diff": -55,
   "gameDiff": -8,
   "power": -0.8,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "Central",
   "podName": "Central / North / South",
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
     12,
     20
    ]
   }
  },
  {
   "name": "Bounce Philly",
   "w": 0,
   "l": 2,
   "pf": 903,
   "pa": 1130,
   "gw": 12,
   "gl": 44,
   "diff": -227,
   "gameDiff": -32,
   "power": -0.5,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": "South",
   "podName": "Central / North / South",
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
     12,
     44
    ]
   }
  },
  {
   "name": "Allstar Pickler",
   "w": 0,
   "l": 1,
   "pf": 477,
   "pa": 677,
   "gw": 4,
   "gl": 28,
   "diff": -200,
   "gameDiff": -24,
   "power": -0.4,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": "North",
   "podName": "Central / North / South",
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
     4,
     28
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
   "reportedPod": "Central",
   "podName": "Central / North / South",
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
 "duos": [
  {
   "a": "Maeve Mcgowan",
   "b": "Kristin Hui",
   "team": "Bounce Philly",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 1,
   "avgExpected": -2.1,
   "aId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c",
   "bId": "38b77cba-a727-446f-a587-bf2e41412fe6"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Lindsey Allumbaugh",
   "team": "Pickle House",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.2,
   "avgActual": 9.3,
   "avgExpected": 6.5,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "6c8e2373-9549-4f25-9cbf-4264745eda64"
  },
  {
   "a": "Lindsey Allumbaugh",
   "b": "Lauren Mammano",
   "team": "Pickle House",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.1,
   "avgActual": 9.3,
   "avgExpected": 6.8,
   "aId": "6c8e2373-9549-4f25-9cbf-4264745eda64",
   "bId": "8d896637-2c2a-4541-9155-257bf5a37055"
  },
  {
   "a": "Maeve Mcgowan",
   "b": "Mickey Ma",
   "team": "Bounce Philly",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 0.7,
   "avgExpected": -1,
   "aId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c",
   "bId": "3bb1ed96-5e87-4701-9a91-35464c003b6f"
  },
  {
   "a": "Sarina Manetta",
   "b": "Gianna Medeiros",
   "team": "Bounce Philly",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0,
   "avgActual": -4.3,
   "avgExpected": -4.4,
   "aId": "55ccbdaa-8f11-4c08-abb5-6e71438471b1",
   "bId": "b63ec8b5-b659-4404-92b0-8e577c87534a"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Emily Babinsky",
   "team": "Pickle House",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 6,
   "avgExpected": 6.2,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "a": "Lauren Mammano",
   "b": "Emily Babinsky",
   "team": "Pickle House",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -0.2,
   "avgActual": 7,
   "avgExpected": 7.4,
   "aId": "8d896637-2c2a-4541-9155-257bf5a37055",
   "bId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Rachel Berger",
   "team": "Pickle House",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.4,
   "avgActual": 3,
   "avgExpected": 3.8,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3"
  },
  {
   "a": "Lindsey Allumbaugh",
   "b": "Rachel Berger",
   "team": "Pickle House",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 5.3,
   "avgExpected": 6.8,
   "aId": "6c8e2373-9549-4f25-9cbf-4264745eda64",
   "bId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Lissa Eagles",
   "team": "Pickle House",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -1.2,
   "avgActual": 1,
   "avgExpected": 3.7,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "9ec39678-a120-45de-b8a5-897b8cf900cd"
  }
 ],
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
   "result": "home",
   "week": 1,
   "home": "The Club at Marlboro",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2026-12-10T19:30:00",
   "complete": true,
   "homePoints": 609,
   "awayPoints": 554,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 21,
     "as": 13,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 21,
     "as": 10,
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
     "ff": 0,
     "hs": 20,
     "as": 22,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 8,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 12,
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
     "ff": 0,
     "hs": 21,
     "as": 12,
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
     "ff": 0,
     "hs": 21,
     "as": 10,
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
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 14,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 14,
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
     "ff": 0,
     "hs": 13,
     "as": 21,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 12,
     "as": 21,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 12,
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
     "ff": 0,
     "hs": 21,
     "as": 14,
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
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Emily Reckenbeil",
      "Serena Martz"
     ],
     "a": [
      "Lauren Gnapp",
      "Kelsey Miller"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 1,
   "home": "Bounce Philly",
   "away": "Bounce Malvern",
   "time": "2026-12-10T19:30:00",
   "complete": true,
   "homePoints": 543,
   "awayPoints": 646,
   "homeGW": 6,
   "awayGW": 26,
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
     "ff": 0,
     "hs": 9,
     "as": 21,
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
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 14,
     "as": 21,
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
     "ff": 0,
     "hs": 22,
     "as": 24,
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
     "ff": 0,
     "hs": 20,
     "as": 22,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 5,
     "as": 21,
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
   "homePoints": 677,
   "awayPoints": 477,
   "homeGW": 28,
   "awayGW": 4,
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
     "ff": 0,
     "hs": 24,
     "as": 22,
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
     "ff": 0,
     "hs": 25,
     "as": 27,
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
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 21,
     "as": 17,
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
     "ff": 0,
     "hs": 21,
     "as": 7,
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
    "Ariana Rizvani",
    "Kerrin Maurer",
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
   "complete": false,
   "games": [
    {
     "t": "female",
     "h": [
      "Gabrielle Padilla",
      "Tara Lombardo"
     ],
     "a": [
      "Jennifer Hansen",
      "Alyssa Latham"
     ]
    },
    {
     "t": "female",
     "h": [
      "Sophia Kaufmann",
      "Kaylee Ritchie"
     ],
     "a": [
      "Ronnie Yin",
      "Lily Liu"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Taylor Regenwether",
      "Michelle Sciarillo"
     ],
     "a": [
      "Dana Sun",
      "Kim Batistoni"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Alyssa Krenek",
      "Olivia Iacono"
     ],
     "a": [
      "Yufei Wu",
      "Nicole Niver"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Olivia Iacono",
      "Michelle Sciarillo"
     ],
     "a": [
      "Jennifer Hansen",
      "Yufei Wu"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Kaylee Ritchie",
      "Sophia Kaufmann"
     ],
     "a": [
      "Ronnie Yin",
      "Lily Liu"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Tara Lombardo",
      "Alyssa Krenek"
     ],
     "a": [
      "Alyssa Latham",
      "Dana Sun"
     ]
    },
    {
     "t": "female",
     "h": [
      "Taylor Regenwether",
      "Cameron Barraco"
     ],
     "a": [
      "Nicole Niver",
      "Kim Batistoni"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Hayley Yandoli",
      "Michelle Sciarillo"
     ],
     "a": [
      "Alyssa Latham",
      "Dana Sun"
     ]
    },
    {
     "t": "female",
     "h": [
      "Cameron Barraco",
      "Gabrielle Padilla"
     ],
     "a": [
      "Lily Liu",
      "Yufei Wu"
     ],
     "aSub": [
      1,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Alyssa Krenek",
      "Tara Lombardo"
     ],
     "a": [
      "Jennifer Hansen",
      "Ronnie Yin"
     ]
    },
    {
     "t": "female",
     "h": [
      "Taylor Regenwether",
      "Kaylee Ritchie"
     ],
     "a": [
      "Nicole Niver",
      "Kim Batistoni"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Taylor Regenwether",
      "Cameron Barraco"
     ],
     "a": [
      "Lily Liu",
      "Kim Batistoni"
     ],
     "aSub": [
      1,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Olivia Iacono",
      "Kaylee Ritchie"
     ],
     "a": [
      "Jennifer Hansen",
      "Alyssa Latham"
     ]
    },
    {
     "t": "female",
     "h": [
      "Sophia Kaufmann",
      "Alyssa Krenek"
     ],
     "a": [
      "Dana Sun",
      "Nicole Niver"
     ]
    },
    {
     "t": "female",
     "h": [
      "Hayley Yandoli",
      "Tara Lombardo"
     ],
     "a": [
      "Ronnie Yin",
      "Yufei Wu"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Michelle Sciarillo",
      "Tara Lombardo"
     ],
     "a": [
      "Yufei Wu",
      "Kim Batistoni"
     ],
     "aSub": [
      1,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Cameron Barraco",
      "Gabrielle Padilla"
     ],
     "a": [
      "Alyssa Latham",
      "Nicole Niver"
     ]
    },
    {
     "t": "female",
     "h": [
      "Hayley Yandoli",
      "Alyssa Krenek"
     ],
     "a": [
      "Ronnie Yin",
      "Dana Sun"
     ]
    },
    {
     "t": "female",
     "h": [
      "Olivia Iacono",
      "Sophia Kaufmann"
     ],
     "a": [
      "Jennifer Hansen",
      "Lily Liu"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Sophia Kaufmann",
      "Cameron Barraco"
     ],
     "a": [
      "Jennifer Hansen",
      "Lily Liu"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Olivia Iacono",
      "Tara Lombardo"
     ],
     "a": [
      "Yufei Wu",
      "Dana Sun"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Gabrielle Padilla",
      "Kaylee Ritchie"
     ],
     "a": [
      "Alyssa Latham",
      "Nicole Niver"
     ]
    },
    {
     "t": "female",
     "h": [
      "Taylor Regenwether",
      "Hayley Yandoli"
     ],
     "a": [
      "Ronnie Yin",
      "Kim Batistoni"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Gabrielle Padilla",
      "Kaylee Ritchie"
     ],
     "a": [
      "Nicole Niver",
      "Lily Liu"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Cameron Barraco",
      "Michelle Sciarillo"
     ],
     "a": [
      "Alyssa Latham",
      "Kim Batistoni"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Sophia Kaufmann",
      "Alyssa Krenek"
     ],
     "a": [
      "Ronnie Yin",
      "Yufei Wu"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Hayley Yandoli",
      "Olivia Iacono"
     ],
     "a": [
      "Jennifer Hansen",
      "Dana Sun"
     ]
    },
    {
     "t": "female",
     "h": [
      "Kaylee Ritchie",
      "Olivia Iacono"
     ],
     "a": [
      "Jennifer Hansen",
      "Ronnie Yin"
     ]
    },
    {
     "t": "female",
     "h": [
      "Sophia Kaufmann",
      "Cameron Barraco"
     ],
     "a": [
      "Alyssa Latham",
      "Lily Liu"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Michelle Sciarillo",
      "Gabrielle Padilla"
     ],
     "a": [
      "Yufei Wu",
      "Nicole Niver"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Hayley Yandoli",
      "Taylor Regenwether"
     ],
     "a": [
      "Dana Sun",
      "Kim Batistoni"
     ],
     "aSub": [
      0,
      1
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 2,
   "home": "The Club at Marlboro",
   "away": "Montville",
   "time": "2026-12-17T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Emily Reckenbeil"
     ],
     "a": [
      "Alexa Laniado",
      "Jill Delpozzo"
     ]
    },
    {
     "t": "female",
     "h": [
      "Christa Phillips",
      "Morgan Fishman"
     ],
     "a": [
      "Mackenzi Furlong",
      "Joanne Na"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Sara Synn"
     ],
     "a": [
      "Chanda Mccoy",
      "Kelly Sacchetti"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Jodie Bennett"
     ],
     "a": [
      "Danielle Burgess",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "h": [
      "Christa Phillips",
      "Erica Rosenberg"
     ],
     "a": [
      "Alexa Laniado",
      "Jill Delpozzo"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Morgan Fishman"
     ],
     "a": [
      "Mackenzi Furlong",
      "Joanne Na"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Jodie Bennett"
     ],
     "a": [
      "Chanda Mccoy",
      "Kelly Sacchetti"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Amy Chrebet",
      "Angela Luo"
     ],
     "a": [
      "Danielle Burgess",
      "Sarah Law"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Morgan Fishman"
     ],
     "a": [
      "Alexa Laniado",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amy Chrebet",
      "Erica Rosenberg"
     ],
     "a": [
      "Mackenzi Furlong",
      "Jill Delpozzo"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Emily Reckenbeil",
      "Sara Synn"
     ],
     "a": [
      "Danielle Burgess",
      "Joanne Na"
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Jodie Bennett"
     ],
     "a": [
      "Chanda Mccoy",
      "Joreen Sun"
     ],
     "aSub": [
      1,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Christa Phillips"
     ],
     "a": [
      "Alexa Laniado",
      "Sarah Law"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Erica Rosenberg"
     ],
     "a": [
      "Mackenzi Furlong",
      "Kaleigh Tierney"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amy Chrebet",
      "Emily Reckenbeil"
     ],
     "a": [
      "Danielle Burgess",
      "Jill Delpozzo"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Sara Synn"
     ],
     "a": [
      "Chanda Mccoy",
      "Joreen Sun"
     ],
     "aSub": [
      1,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Christa Phillips"
     ],
     "a": [
      "Alexa Laniado",
      "Chanda Mccoy"
     ],
     "hSub": [
      0,
      1
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Morgan Fishman"
     ],
     "a": [
      "Mackenzi Furlong",
      "Danielle Burgess"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amy Chrebet",
      "Jodie Bennett"
     ],
     "a": [
      "Kaleigh Tierney",
      "Joanne Na"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Emily Reckenbeil",
      "Sara Synn"
     ],
     "a": [
      "Sarah Law",
      "Kelly Sacchetti"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Erica Rosenberg"
     ],
     "a": [
      "Alexa Laniado",
      "Kelly Sacchetti"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amy Chrebet",
      "Christa Phillips"
     ],
     "a": [
      "Mackenzi Furlong",
      "Danielle Burgess"
     ],
     "hSub": [
      1,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Emily Reckenbeil",
      "Jodie Bennett"
     ],
     "a": [
      "Chanda Mccoy",
      "Jill Delpozzo"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Morgan Fishman"
     ],
     "a": [
      "Joanne Na",
      "Kaleigh Tierney"
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Erica Rosenberg"
     ],
     "a": [
      "Alexa Laniado",
      "Mackenzi Furlong"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Jodie Bennett"
     ],
     "a": [
      "Joanne Na",
      "Joreen Sun"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Morgan Fishman",
      "Sara Synn"
     ],
     "a": [
      "Danielle Burgess",
      "Kelly Sacchetti"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kahriman",
      "Emily Reckenbeil"
     ],
     "a": [
      "Chanda Mccoy",
      "Kaleigh Tierney"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ],
     "a": [
      "Alexa Laniado",
      "Mackenzi Furlong"
     ]
    },
    {
     "t": "female",
     "h": [
      "Amy Chrebet",
      "Christa Phillips"
     ],
     "a": [
      "Joanne Na",
      "Joreen Sun"
     ],
     "hSub": [
      1,
      1
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Angela Luo",
      "Sara Synn"
     ],
     "a": [
      "Sarah Law",
      "Kelly Sacchetti"
     ]
    },
    {
     "t": "female",
     "h": [
      "Erica Rosenberg",
      "Morgan Fishman"
     ],
     "a": [
      "Chanda Mccoy",
      "Kaleigh Tierney"
     ],
     "aSub": [
      1,
      0
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 2,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Jersey Pickleball Club",
   "time": "2026-12-17T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "female",
     "h": [
      "Gabby Gonzalez",
      "Kelsey Miller"
     ],
     "a": [
      "Joey Angelson",
      "Eva Danieli"
     ]
    },
    {
     "t": "female",
     "h": [
      "Sarah Dente",
      "Allison Sobieski"
     ],
     "a": [
      "Sarah Nazario",
      "Natasha De Carvalho"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Lauren Gnapp",
      "Julianna Rodrigues"
     ],
     "a": [
      "Perri Goldstein",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "h": [
      "Cj Pineda",
      "Allyssa Perez"
     ],
     "a": [
      "Ali Fordyce",
      "Janet Bellaran"
     ]
    },
    {
     "t": "female",
     "h": [
      "Allison Sobieski",
      "Sarah Dente"
     ],
     "a": [
      "Joey Angelson",
      "Sarah Nazario"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Lauren Gnapp",
      "Julianna Rodrigues"
     ],
     "a": [
      "Eva Danieli",
      "Natasha De Carvalho"
     ]
    },
    {
     "t": "female",
     "h": [
      "Kelsey Miller",
      "Gabby Gonzalez"
     ],
     "a": [
      "Perri Goldstein",
      "Ali Fordyce"
     ]
    },
    {
     "t": "female",
     "h": [
      "Cj Pineda",
      "Allyssa Perez"
     ],
     "a": [
      "Janet Bellaran",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "h": [
      "Allyssa Perez",
      "Lauren Gnapp"
     ],
     "a": [
      "Joey Angelson",
      "Perri Goldstein"
     ]
    },
    {
     "t": "female",
     "h": [
      "Allison Sobieski",
      "Julianna Rodrigues"
     ],
     "a": [
      "Sarah Nazario",
      "Ali Fordyce"
     ]
    },
    {
     "t": "female",
     "h": [
      "Kelsey Miller",
      "Cj Pineda"
     ],
     "a": [
      "Natasha De Carvalho",
      "Janet Bellaran"
     ]
    },
    {
     "t": "female",
     "h": [
      "Gabby Gonzalez",
      "Sarah Dente"
     ],
     "a": [
      "Eva Danieli",
      "Rachel Levkov"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Chelsea Convissar",
      "Sarah Dente"
     ],
     "a": [
      "Joey Angelson",
      "Eva Danieli"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Kelsey Miller",
      "Cj Pineda"
     ],
     "a": [
      "Sarah Nazario",
      "Natasha De Carvalho"
     ]
    },
    {
     "t": "female",
     "h": [
      "Allison Sobieski",
      "Julianna Rodrigues"
     ],
     "a": [
      "Perri Goldstein",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "h": [
      "Allyssa Perez",
      "Lauren Gnapp"
     ],
     "a": [
      "Ali Fordyce",
      "Janet Bellaran"
     ]
    },
    {
     "t": "female",
     "h": [
      "Cj Pineda",
      "Allison Sobieski"
     ],
     "a": [
      "Joey Angelson",
      "Sarah Nazario"
     ]
    },
    {
     "t": "female",
     "h": [
      "Chelsea Convissar",
      "Lauren Gnapp"
     ],
     "a": [
      "Eva Danieli",
      "Natasha De Carvalho"
     ]
    },
    {
     "t": "female",
     "h": [
      "Kelsey Miller",
      "Julianna Rodrigues"
     ],
     "a": [
      "Perri Goldstein",
      "Ali Fordyce"
     ]
    },
    {
     "t": "female",
     "h": [
      "Allyssa Perez",
      "Gabby Gonzalez"
     ],
     "a": [
      "Janet Bellaran",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "h": [
      "Lauren Gnapp",
      "Chelsea Convissar"
     ],
     "a": [
      "Joey Angelson",
      "Perri Goldstein"
     ]
    },
    {
     "t": "female",
     "h": [
      "Allison Sobieski",
      "Cj Pineda"
     ],
     "a": [
      "Sarah Nazario",
      "Ali Fordyce"
     ]
    },
    {
     "t": "female",
     "h": [
      "Sarah Dente",
      "Julianna Rodrigues"
     ],
     "a": [
      "Natasha De Carvalho",
      "Janet Bellaran"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Kelsey Miller",
      "Allyssa Perez"
     ],
     "a": [
      "Eva Danieli",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "h": [
      "Allison Sobieski",
      "Kelsey Miller"
     ],
     "a": [
      "Joey Angelson",
      "Natasha De Carvalho"
     ]
    },
    {
     "t": "female",
     "h": [
      "Gabby Gonzalez",
      "Lauren Gnapp"
     ],
     "a": [
      "Eva Danieli",
      "Sarah Nazario"
     ]
    },
    {
     "t": "female",
     "h": [
      "Cj Pineda",
      "Chelsea Convissar"
     ],
     "a": [
      "Ali Fordyce",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "h": [
      "Julianna Rodrigues",
      "Allyssa Perez"
     ],
     "a": [
      "Perri Goldstein",
      "Janet Bellaran"
     ]
    },
    {
     "t": "female",
     "h": [
      "Chelsea Convissar",
      "Sarah Dente"
     ],
     "a": [
      "Joey Angelson",
      "Natasha De Carvalho"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Allison Sobieski",
      "Kelsey Miller"
     ],
     "a": [
      "Eva Danieli",
      "Sarah Nazario"
     ]
    },
    {
     "t": "female",
     "h": [
      "Allyssa Perez",
      "Julianna Rodrigues"
     ],
     "a": [
      "Ali Fordyce",
      "Rachel Levkov"
     ]
    },
    {
     "t": "female",
     "h": [
      "Cj Pineda",
      "Lauren Gnapp"
     ],
     "a": [
      "Perri Goldstein",
      "Janet Bellaran"
     ]
    }
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Pickle House",
   "away": "Bounce Philly",
   "time": "2026-12-17T19:30:00",
   "complete": true,
   "provisional": true,
   "homePoints": 484,
   "awayPoints": 360,
   "homeGW": 18,
   "awayGW": 6,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Emily Babinsky",
      "Alyssa Boyle"
     ],
     "a": [
      "Maeve Mcgowan",
      "Kristin Hui"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Taylor Hartman"
     ],
     "a": [
      "Mickey Ma",
      "Sarina Manetta"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Lauren Mammano",
      "Lizz Dunn"
     ],
     "a": [
      "Cait Kearney",
      "Gianna Medeiros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Lindsey Allumbaugh",
      "Rachel Berger"
     ],
     "a": [
      "Paula Cuerquis",
      "Brittney Lew"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Lissa Eagles",
      "Lizz Dunn"
     ],
     "a": [
      "Sarina Manetta",
      "Julia Manetta"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Emily Babinsky",
      "Taylor Hartman"
     ],
     "a": [
      "Maeve Mcgowan",
      "Hada Solorzano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Melissa Dardani",
      "Lauren Mammano"
     ],
     "a": [
      "Mickey Ma",
      "Brittney Lew"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Alyssa Boyle",
      "Rachel Berger"
     ],
     "a": [
      "Kristin Hui",
      "Cait Kearney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Taylor Hartman",
      "Lizz Dunn"
     ],
     "a": [
      "Sarina Manetta",
      "Paula Cuerquis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Emily Babinsky",
      "Lauren Mammano"
     ],
     "a": [
      "Hada Solorzano",
      "Brittney Lew"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Lindsey Allumbaugh",
      "Rachel Berger"
     ],
     "a": [
      "Gianna Medeiros",
      "Julia Manetta"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Alyssa Boyle",
      "Lissa Eagles"
     ],
     "a": [
      "Mickey Ma",
      "Maeve Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Emily Babinsky",
      "Lizz Dunn"
     ],
     "a": [
      "Mickey Ma",
      "Gianna Medeiros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Melissa Dardani",
      "Lauren Mammano"
     ],
     "a": [
      "Julia Manetta",
      "Paula Cuerquis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Alyssa Boyle",
      "Lindsey Allumbaugh"
     ],
     "a": [
      "Kristin Hui",
      "Hada Solorzano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Taylor Hartman",
      "Rachel Berger"
     ],
     "a": [
      "Cait Kearney",
      "Brittney Lew"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Lissa Eagles",
      "Lindsey Allumbaugh"
     ],
     "a": [
      "Paula Cuerquis",
      "Brittney Lew"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Alyssa Boyle",
      "Emily Babinsky"
     ],
     "a": [
      "Kristin Hui",
      "Hada Solorzano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lizz Dunn",
      "Melissa Dardani"
     ],
     "a": [
      "Sarina Manetta",
      "Gianna Medeiros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Taylor Hartman",
      "Rachel Berger"
     ],
     "a": [
      "Cait Kearney",
      "Maeve Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Alyssa Boyle",
      "Rachel Berger"
     ],
     "a": [
      "Hada Solorzano",
      "Brittney Lew"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Taylor Hartman",
      "Melissa Dardani"
     ],
     "a": [
      "Sarina Manetta",
      "Julia Manetta"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lindsey Allumbaugh",
      "Lauren Mammano"
     ],
     "a": [
      "Maeve Mcgowan",
      "Mickey Ma"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Emily Babinsky",
      "Lissa Eagles"
     ],
     "a": [
      "Cait Kearney",
      "Kristin Hui"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Lindsey Allumbaugh",
      "Lizz Dunn"
     ],
     "a": [
      "Paula Cuerquis",
      "Julia Manetta"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Emily Babinsky",
      "Lauren Mammano"
     ],
     "a": [
      "Maeve Mcgowan",
      "Hada Solorzano"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Alyssa Boyle",
      "Melissa Dardani"
     ],
     "a": [
      "Cait Kearney",
      "Gianna Medeiros"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Lissa Eagles",
      "Taylor Hartman"
     ],
     "a": [
      "Kristin Hui",
      "Mickey Ma"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Alyssa Boyle",
      "Lissa Eagles"
     ],
     "a": [
      "Sarina Manetta",
      "Mickey Ma"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Emily Babinsky",
      "Taylor Hartman"
     ],
     "a": [
      "Maeve Mcgowan",
      "Kristin Hui"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Lauren Mammano",
      "Lindsey Allumbaugh"
     ],
     "a": [
      "Julia Manetta",
      "Gianna Medeiros"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Rachel Berger",
      "Melissa Dardani"
     ],
     "a": [
      "Cait Kearney",
      "Paula Cuerquis"
     ]
    }
   ],
   "subs": [
    "Taylor Hartman",
    "Julia Manetta",
    "Hada Solorzano"
   ]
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
   "home": "Bounce Malvern",
   "away": "Pickle House",
   "time": "2027-01-14T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Premiere",
   "away": "Bounce Philly",
   "time": "2027-01-14T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "The Club at Marlboro",
   "away": "Jersey Pickleball Club",
   "time": "2027-01-14T19:30:00",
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
   "week": 7,
   "home": "Allstar Pickler",
   "away": "Premiere",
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
   "week": 7,
   "home": "Jersey Pickleball Club",
   "away": "The Club at Marlboro",
   "time": "2027-01-21T19:45:00",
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
  "Hien Do": "5fe741a3-6764-46ca-a3c4-6130303ab075",
  "Alexandra Sierer": "7d8c7d39-daa6-486b-9439-c19d71815565",
  "Raneeta Sawhney-Rigby": "8ee2191e-34c1-4f6b-b366-5a1bbc5bcb36",
  "Meryl Nadler": "90987b97-d181-4c15-9c7c-e0bebff4e9b0",
  "Christine Sandella": "bd30e236-1c20-4fa1-b9ad-f56c8613d22b",
  "Maggie Malloy": "c1251904-fef6-4eb5-9b49-06c8335e3546",
  "Sara Mizrahi": "c190d722-7f9c-49a7-88ae-cbba5f19e7d0",
  "Christine Ferraez": "ffe0a04b-eb97-4dda-8bc0-0ebe0fd1089e"
 },
 "availableSubs": [
  {
   "name": "Hada Solorzano",
   "playerId": "18f5ee39-59cc-458d-8080-a296d6c15364",
   "gender": "Female",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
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
   "name": "Chanda Mccoy",
   "playerId": "30cb78cb-f962-40f9-bd02-78d336920431",
   "gender": "Female",
   "team": "Montville",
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
   "name": "Taylor Hartman",
   "playerId": "3bf2f55b-b253-4d2a-b1b9-d5953ef1b8ec",
   "gender": "Female",
   "team": "Pickle House",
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
   "name": "Kim Batistoni",
   "playerId": "53019cc2-8e6a-4807-88d1-10d1fb0a480d",
   "gender": "Female",
   "team": "Allstar Pickler",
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
   "name": "Amy Chrebet",
   "playerId": "6f511e98-567a-4b33-8831-ed123f01f952",
   "gender": "Female",
   "team": "The Club at Marlboro",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Christa Phillips",
   "playerId": "7477b471-93f8-438f-9266-69bad2054cd9",
   "gender": "Female",
   "team": "The Club at Marlboro",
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
   "name": "Lily Liu",
   "playerId": "91f78b3d-a1b7-44a8-a804-6035152bf1a2",
   "gender": "Female",
   "team": "Allstar Pickler",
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
   "name": "Sarah Dente",
   "playerId": "95d554c7-4cd5-4e2a-8502-46479d0b1e8f",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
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
  "matchesPlayed": 5,
  "provisionalMatches": 1,
  "weeks": "1-2",
  "totalPlayers": 126,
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
  "podNames": [
   "Central / North / South"
  ],
  "podSource": "api",
  "reportedPods": [
   "Central",
   "North",
   "South"
  ],
  "podMismatch": {
   "crossPodMatchups": 9,
   "totalMatchups": 36,
   "reported": {
    "South": [
     "Bounce Malvern",
     "Bounce Philly",
     "Pickle House"
    ],
    "Central": [
     "Jersey Pickleball Club",
     "Pickleball Kingdom Tinton Falls",
     "The Club at Marlboro"
    ],
    "North": [
     "Allstar Pickler",
     "Montville",
     "Premiere"
    ]
   },
   "schedule": {
    "Pod 1": [
     "Allstar Pickler",
     "Bounce Malvern",
     "Bounce Philly",
     "Jersey Pickleball Club",
     "Montville",
     "Pickle House",
     "Pickleball Kingdom Tinton Falls",
     "Premiere",
     "The Club at Marlboro"
    ]
   }
  }
 }
};
  DATA.meta.asOf = "2026-12-18T02:41:35.765Z";
  window.DATA = DATA;
  window.CPL_DATASETS = window.CPL_DATASETS || {};
  window.CPL_DATASETS["a0d5ca8d"] = DATA;
})();
