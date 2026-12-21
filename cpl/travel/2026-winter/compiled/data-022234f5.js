(function () {
  const DATA = {
 "players": [
  {
   "name": "Paul Perumaly",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 72,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 54,
   "ppg": 21,
   "leagueRank": 4,
   "rating": 1.6,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -1.7,
   "playerId": "9d9eff5c-bb8e-47b7-b1e6-7e4c7055bb8b",
   "ratingStart": -0.8
  },
  {
   "name": "Chris Frangipane",
   "gender": "Male",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 7,
   "losses": 0,
   "pointsWon": 147,
   "totalPointsAgainst": 109,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 38,
   "ppg": 21,
   "leagueRank": 1,
   "rating": 4.3,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.9,
   "playerId": "e8bb81fd-869a-459d-8108-b9ac6bc1b84d",
   "ratingStart": 2.7
  },
  {
   "name": "Bryan Mccourt",
   "gender": "Male",
   "team": "Home Court",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 94,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 32,
   "ppg": 21,
   "leagueRank": 3,
   "rating": 0.8,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.8,
   "playerId": "74f9fe34-f8c5-49dd-b504-939d0b4f5aaa",
   "ratingStart": -0.8
  },
  {
   "name": "Raaj Singh",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 103,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 23,
   "ppg": 21,
   "leagueRank": 2,
   "rating": 3.2,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.9,
   "playerId": "accc50ff-13a1-4349-9c6f-b725f2486931",
   "ratingStart": 1.6
  },
  {
   "name": "Matthew Marletta",
   "gender": "Male",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 14,
   "losses": 1,
   "pointsWon": 313,
   "totalPointsAgainst": 233,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 14,
   "genderLosses": 1,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 93.3,
   "diff": 80,
   "ppg": 20.9,
   "leagueRank": 6,
   "rating": 3.2,
   "ratingGames": 15,
   "confidence": 58,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0,
   "playerId": "c3c6b787-5356-467d-8268-08e5f3cbc450",
   "ratingStart": 1.6
  },
  {
   "name": "Joseph Fortunato",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 7,
   "losses": 1,
   "pointsWon": 166,
   "totalPointsAgainst": 130,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 87.5,
   "diff": 36,
   "ppg": 20.8,
   "leagueRank": 5,
   "rating": 3.6,
   "ratingGames": 8,
   "confidence": 44,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.9,
   "playerId": "39de9a31-d9b0-4377-8be8-e4391ef91bbb",
   "ratingStart": 2.1
  },
  {
   "name": "Ryan Rosen",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 138,
   "totalPointsAgainst": 112,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 26,
   "ppg": 19.7,
   "leagueRank": 7,
   "rating": 2.5,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.4,
   "playerId": "97f2b250-2030-4296-be61-63cffb17043b",
   "ratingStart": 2
  },
  {
   "name": "Xhulio Kola",
   "gender": "Male",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 10,
   "losses": 2,
   "pointsWon": 247,
   "totalPointsAgainst": 190,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 57,
   "ppg": 20.6,
   "leagueRank": 8,
   "rating": 2,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": -0.2,
   "playerId": "765b48a2-1800-4796-9b6e-39f78b3dfe8c",
   "ratingStart": 0.6
  },
  {
   "name": "Gage Cvijic",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 119,
   "totalPointsAgainst": 99,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 20,
   "ppg": 19.8,
   "leagueRank": 10,
   "rating": 0.8,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.3,
   "playerId": "4572bf15-1066-42b7-ae74-94d6175b1b96",
   "ratingStart": -0.2
  },
  {
   "name": "Austin Gow",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 119,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 9,
   "ppg": 19.8,
   "leagueRank": 11,
   "rating": 2.7,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 1.2,
   "playerId": "0e577096-0b13-441d-b087-cc49cb55cfe2",
   "ratingStart": 2.3
  },
  {
   "name": "Austin Williams",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 12,
   "losses": 3,
   "pointsWon": 299,
   "totalPointsAgainst": 240,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 59,
   "ppg": 19.9,
   "leagueRank": 14,
   "rating": 3.8,
   "ratingGames": 15,
   "confidence": 55,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.4,
   "playerId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9",
   "ratingStart": 3
  },
  {
   "name": "Jimmy Ramja",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 12,
   "losses": 3,
   "pointsWon": 297,
   "totalPointsAgainst": 262,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 35,
   "ppg": 19.8,
   "leagueRank": 12,
   "rating": 1.8,
   "ratingGames": 15,
   "confidence": 57,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.3,
   "playerId": "ade57877-7c11-4a46-88bf-789a50906901",
   "ratingStart": -0.6
  },
  {
   "name": "Josh Knupp",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 284,
   "totalPointsAgainst": 212,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 78.6,
   "diff": 72,
   "ppg": 20.3,
   "leagueRank": 9,
   "rating": 3.2,
   "ratingGames": 14,
   "confidence": 53,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.3,
   "playerId": "292c729f-c522-4f41-8208-e1caf7f94498",
   "ratingStart": 2.1
  },
  {
   "name": "Eshan Kanetkar",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 281,
   "totalPointsAgainst": 224,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 78.6,
   "diff": 57,
   "ppg": 20.1,
   "leagueRank": 17,
   "rating": 1.7,
   "ratingGames": 14,
   "confidence": 55,
   "strengthOfPartners": 2,
   "strengthOfOpponents": 0,
   "playerId": "0f8e4988-5c5f-4023-bb2f-a9452618ce52",
   "ratingStart": 1.2
  },
  {
   "name": "Noah Goding",
   "gender": "Male",
   "team": "Home Court",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 286,
   "totalPointsAgainst": 235,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 78.6,
   "diff": 51,
   "ppg": 20.4,
   "leagueRank": 16,
   "rating": 1.4,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": -0.3,
   "playerId": "80138d68-a74a-4f8c-aea1-7d31e682efa8",
   "ratingStart": 0.6
  },
  {
   "name": "Aadhar Rohila",
   "gender": "Male",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 280,
   "totalPointsAgainst": 230,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 78.6,
   "diff": 50,
   "ppg": 20,
   "leagueRank": 18,
   "rating": 1.6,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.2,
   "playerId": "05dac392-82dc-4f06-bfea-39887b921722",
   "ratingStart": 1.2
  },
  {
   "name": "Ernest Kinkel",
   "gender": "Male",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 271,
   "totalPointsAgainst": 232,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 78.6,
   "diff": 39,
   "ppg": 19.4,
   "leagueRank": 23,
   "rating": 1.1,
   "ratingGames": 14,
   "confidence": 55,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -0.5,
   "playerId": "7a1c361f-c7d3-4c22-b956-97042b883e96",
   "ratingStart": -0.8
  },
  {
   "name": "Nicolas Ha",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 10,
   "losses": 3,
   "pointsWon": 262,
   "totalPointsAgainst": 195,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 76.9,
   "diff": 67,
   "ppg": 20.2,
   "leagueRank": 13,
   "rating": 1.9,
   "ratingGames": 13,
   "confidence": 52,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.5,
   "playerId": "78c6db04-57fc-4d21-ada7-80390f74e5c4",
   "ratingStart": 0.2
  },
  {
   "name": "Iassen Christov",
   "gender": "Male",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 10,
   "losses": 3,
   "pointsWon": 247,
   "totalPointsAgainst": 211,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 76.9,
   "diff": 36,
   "ppg": 19,
   "leagueRank": 24,
   "rating": 1.7,
   "ratingGames": 13,
   "confidence": 52,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.1,
   "playerId": "f07038ef-9bd8-4959-8ffd-cc939d3488ee",
   "ratingStart": 1.2
  },
  {
   "name": "Matthew Schwartz",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 10,
   "losses": 3,
   "pointsWon": 263,
   "totalPointsAgainst": 234,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 3,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 76.9,
   "diff": 29,
   "ppg": 20.2,
   "leagueRank": 21,
   "rating": 0.8,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0,
   "playerId": "a432d3e0-17c2-4741-a4b2-7f72b7a81a5f",
   "ratingStart": -0.8
  },
  {
   "name": "David Brandolph",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 9,
   "losses": 3,
   "pointsWon": 242,
   "totalPointsAgainst": 177,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 75,
   "diff": 65,
   "ppg": 20.2,
   "leagueRank": 15,
   "rating": 2.2,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.3,
   "playerId": "be10853a-1f2c-4b56-8fd7-902ddc686401",
   "ratingStart": 0.3
  },
  {
   "name": "Krupesh Ray",
   "gender": "Male",
   "team": "Montville",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 6,
   "losses": 2,
   "pointsWon": 163,
   "totalPointsAgainst": 127,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 36,
   "ppg": 20.4,
   "leagueRank": 19,
   "rating": 0.6,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -1.4,
   "playerId": "313be714-0a3e-4163-9a5d-eb56c17f638d",
   "ratingStart": -0.1
  },
  {
   "name": "Dev Patel",
   "gender": "Male",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 9,
   "losses": 3,
   "pointsWon": 237,
   "totalPointsAgainst": 214,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 23,
   "ppg": 19.8,
   "leagueRank": 26,
   "rating": 0.8,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -0.2,
   "playerId": "db4a522e-d5e2-4244-b527-8ecafa929bc0",
   "ratingStart": -0.8
  },
  {
   "name": "Anuj Mehta",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 10,
   "losses": 4,
   "pointsWon": 284,
   "totalPointsAgainst": 220,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 71.4,
   "diff": 64,
   "ppg": 20.3,
   "leagueRank": 20,
   "rating": 2.4,
   "ratingGames": 14,
   "confidence": 53,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0,
   "playerId": "17ae7f68-32f9-4610-8c29-4ffcad3ff0d8",
   "ratingStart": 1
  },
  {
   "name": "Jake Maske",
   "gender": "Male",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 10,
   "losses": 4,
   "pointsWon": 284,
   "totalPointsAgainst": 222,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 71.4,
   "diff": 62,
   "ppg": 20.3,
   "leagueRank": 22,
   "rating": 1.8,
   "ratingGames": 14,
   "confidence": 55,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": -0.6,
   "playerId": "dae921b5-d9da-47cb-9f22-0b6863940dd5",
   "ratingStart": 1.3
  },
  {
   "name": "Nicholas Como",
   "gender": "Male",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 143,
   "totalPointsAgainst": 125,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 71.4,
   "diff": 18,
   "ppg": 20.4,
   "leagueRank": 25,
   "rating": 2.2,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.5,
   "playerId": "a286a593-65d0-4119-a211-3cd57bba652a",
   "ratingStart": 2.4
  },
  {
   "name": "Hany Ibrahim",
   "gender": "Male",
   "team": "Home Court",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 143,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 71.4,
   "diff": 17,
   "ppg": 20.4,
   "leagueRank": 32,
   "rating": -0.8,
   "ratingGames": 7,
   "confidence": 42,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": -1.2,
   "playerId": "5b439439-36f5-421f-afaa-5d8b1a547954",
   "ratingStart": 0.1
  },
  {
   "name": "Shalin Rawal",
   "gender": "Male",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 140,
   "totalPointsAgainst": 131,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 9,
   "ppg": 20,
   "leagueRank": 27,
   "rating": 1.9,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 1.6,
   "playerId": "08530d21-2dc5-4f71-9d49-9191ec192860",
   "ratingStart": 0.8
  },
  {
   "name": "Jason Feldman",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 9,
   "losses": 4,
   "pointsWon": 247,
   "totalPointsAgainst": 237,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 4,
   "clutchWins": 6,
   "clutchLosses": 0,
   "winPct": 69.2,
   "diff": 10,
   "ppg": 19,
   "leagueRank": 39,
   "rating": 0.1,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0,
   "playerId": "5636cdc5-7a65-4202-abbb-5999eee35ab3",
   "ratingStart": -0.1
  },
  {
   "name": "Davis Kahl",
   "gender": "Male",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 13,
   "wins": 9,
   "losses": 4,
   "pointsWon": 246,
   "totalPointsAgainst": 245,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 4,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 69.2,
   "diff": 1,
   "ppg": 18.9,
   "leagueRank": 50,
   "rating": -0.7,
   "ratingGames": 13,
   "confidence": 53,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -0.5,
   "playerId": "76b19538-3ce3-4569-b273-34c14544ce30",
   "ratingStart": -0.8
  },
  {
   "name": "Elliot Stevens",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 10,
   "losses": 5,
   "pointsWon": 300,
   "totalPointsAgainst": 256,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 66.7,
   "diff": 44,
   "ppg": 20,
   "leagueRank": 30,
   "rating": 1.9,
   "ratingGames": 15,
   "confidence": 58,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.1,
   "playerId": "3c27afe7-2382-44c1-a50d-cf7326aa325a",
   "ratingStart": 1.5
  },
  {
   "name": "Cole Neimetz",
   "gender": "Male",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 8,
   "losses": 4,
   "pointsWon": 242,
   "totalPointsAgainst": 219,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 4,
   "clutchWins": 5,
   "clutchLosses": 3,
   "winPct": 66.7,
   "diff": 23,
   "ppg": 20.2,
   "leagueRank": 33,
   "rating": 0,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -0.9,
   "playerId": "005c1a4c-4d04-4923-baea-1a720a4082ea",
   "ratingStart": -0.7
  },
  {
   "name": "Joseph Lynskey",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 8,
   "losses": 4,
   "pointsWon": 228,
   "totalPointsAgainst": 207,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 21,
   "ppg": 19,
   "leagueRank": 37,
   "rating": 0.2,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0,
   "playerId": "0e8c08b7-0e58-434b-8830-f37779f821dc",
   "ratingStart": -0.2
  },
  {
   "name": "Sree Harsha Konduru",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 8,
   "losses": 4,
   "pointsWon": 230,
   "totalPointsAgainst": 209,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 4,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 21,
   "ppg": 19.2,
   "leagueRank": 31,
   "rating": 1.8,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.6,
   "playerId": "439cf2c1-044c-450c-9dcc-4fdeafbb81cd",
   "ratingStart": -0.4
  },
  {
   "name": "Josh Solan",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 112,
   "totalPointsAgainst": 101,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 11,
   "ppg": 18.7,
   "leagueRank": 34,
   "rating": 0.7,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.3,
   "playerId": "286a6155-78be-44df-ab99-7c2145620efd",
   "ratingStart": 0.7
  },
  {
   "name": "Jim Pagano",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 116,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 6,
   "ppg": 19.3,
   "leagueRank": 38,
   "rating": 0.7,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.1,
   "playerId": "f1012c67-b6ba-4270-8d7a-53a9aa34b7df",
   "ratingStart": 0.9
  },
  {
   "name": "Anushk Gupta",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 120,
   "totalPointsAgainst": 115,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 5,
   "ppg": 20,
   "leagueRank": 29,
   "rating": 2.4,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 1.4,
   "playerId": "1a851b17-0445-4807-b476-575fd261f774",
   "ratingStart": 1.7
  },
  {
   "name": "Neil Ottrando",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 9,
   "losses": 5,
   "pointsWon": 267,
   "totalPointsAgainst": 253,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 64.3,
   "diff": 14,
   "ppg": 19.1,
   "leagueRank": 45,
   "rating": 1.2,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.1,
   "playerId": "4de9fd52-8910-4c2f-9aad-e2e55a0e33a1",
   "ratingStart": 1.6
  },
  {
   "name": "Mike Martellacci",
   "gender": "Male",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 9,
   "losses": 5,
   "pointsWon": 268,
   "totalPointsAgainst": 260,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 5,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 64.3,
   "diff": 8,
   "ppg": 19.1,
   "leagueRank": 51,
   "rating": 0.2,
   "ratingGames": 14,
   "confidence": 55,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -0.4,
   "playerId": "fe5f5565-3a59-4eb6-9857-7dcb007f4900",
   "ratingStart": -0.3
  },
  {
   "name": "Charlie Wood",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 10,
   "losses": 6,
   "pointsWon": 321,
   "totalPointsAgainst": 281,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 62.5,
   "diff": 40,
   "ppg": 20.1,
   "leagueRank": 28,
   "rating": 3.5,
   "ratingGames": 16,
   "confidence": 59,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.7,
   "playerId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3",
   "ratingStart": 2.4
  },
  {
   "name": "Alexander King",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 16,
   "wins": 10,
   "losses": 6,
   "pointsWon": 307,
   "totalPointsAgainst": 292,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 6,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 62.5,
   "diff": 15,
   "ppg": 19.2,
   "leagueRank": 42,
   "rating": 0.6,
   "ratingGames": 16,
   "confidence": 58,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.1,
   "playerId": "08f3645c-2c99-4ed0-9b8b-62b9be1a97a8",
   "ratingStart": 0.5
  },
  {
   "name": "Eden Ksendzovsky",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 8,
   "losses": 5,
   "pointsWon": 245,
   "totalPointsAgainst": 218,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 61.5,
   "diff": 27,
   "ppg": 18.8,
   "leagueRank": 46,
   "rating": -0.5,
   "ratingGames": 13,
   "confidence": 53,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -0.4,
   "playerId": "75496a80-8064-40ae-ba4b-36c156d70885",
   "ratingStart": -1.5
  },
  {
   "name": "Tusharkant Lenka",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 8,
   "losses": 5,
   "pointsWon": 262,
   "totalPointsAgainst": 243,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 5,
   "clutchWins": 4,
   "clutchLosses": 4,
   "winPct": 61.5,
   "diff": 19,
   "ppg": 20.2,
   "leagueRank": 36,
   "rating": 1.2,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0,
   "playerId": "d54e2349-4533-4eae-861d-94842e36fe5c",
   "ratingStart": 0.8
  },
  {
   "name": "Michael Rapaglia",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 9,
   "losses": 6,
   "pointsWon": 295,
   "totalPointsAgainst": 272,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 60,
   "diff": 23,
   "ppg": 19.7,
   "leagueRank": 43,
   "rating": 1.8,
   "ratingGames": 15,
   "confidence": 56,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.4,
   "playerId": "0b84dcdf-2b96-4a9e-9eae-5523bf89c4f6",
   "ratingStart": 1.7
  },
  {
   "name": "Scott Bohrer",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 99,
   "totalPointsAgainst": 96,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 60,
   "diff": 3,
   "ppg": 19.8,
   "leagueRank": 44,
   "rating": 1.6,
   "ratingGames": 5,
   "confidence": 35,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 1.2,
   "playerId": "7c8310a8-1a97-4c04-bbc0-519fe4132685",
   "ratingStart": 1.4
  },
  {
   "name": "Michael Taylor",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 7,
   "losses": 5,
   "pointsWon": 238,
   "totalPointsAgainst": 196,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 58.3,
   "diff": 42,
   "ppg": 19.8,
   "leagueRank": 35,
   "rating": 0.8,
   "ratingGames": 12,
   "confidence": 51,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.3,
   "playerId": "23871699-a12b-4eb6-89cb-62fec790e3fb",
   "ratingStart": -0.3
  },
  {
   "name": "Charley Ma",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 7,
   "losses": 5,
   "pointsWon": 221,
   "totalPointsAgainst": 199,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 58.3,
   "diff": 22,
   "ppg": 18.4,
   "leagueRank": 48,
   "rating": 0.8,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.1,
   "playerId": "14c024ce-7dc7-4c38-8c17-3467871220b6",
   "ratingStart": 0.8
  },
  {
   "name": "Pat Wilson",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 7,
   "losses": 5,
   "pointsWon": 224,
   "totalPointsAgainst": 213,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 58.3,
   "diff": 11,
   "ppg": 18.7,
   "leagueRank": 64,
   "rating": -1.1,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.7,
   "playerId": "2e77eb09-81b2-4cc7-8ed1-4cbf034705f6",
   "ratingStart": -1.2
  },
  {
   "name": "Pranav Tailor",
   "gender": "Male",
   "team": "Montville",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 8,
   "losses": 6,
   "pointsWon": 270,
   "totalPointsAgainst": 244,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 26,
   "ppg": 19.3,
   "leagueRank": 56,
   "rating": 0.6,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.4,
   "playerId": "ca17b2c0-9b3b-47e2-b370-c53ec37675e7",
   "ratingStart": 0.7
  },
  {
   "name": "Eric Markowitz",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 132,
   "totalPointsAgainst": 125,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 57.1,
   "diff": 7,
   "ppg": 18.9,
   "leagueRank": 49,
   "rating": -0.2,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.8,
   "playerId": "5a16df6a-43c6-40a7-bfe7-52e5e2ad1948",
   "ratingStart": -0.6
  },
  {
   "name": "Andrew Lin",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 8,
   "losses": 6,
   "pointsWon": 267,
   "totalPointsAgainst": 261,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 6,
   "ppg": 19.1,
   "leagueRank": 53,
   "rating": 0.6,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.5,
   "playerId": "3bdfa83e-2025-4441-b347-fade413a4179",
   "ratingStart": 0.1
  },
  {
   "name": "Al Mancini",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 8,
   "losses": 6,
   "pointsWon": 263,
   "totalPointsAgainst": 257,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 6,
   "ppg": 18.8,
   "leagueRank": 62,
   "rating": 0.5,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.1,
   "playerId": "51352d99-02ac-4299-abac-a688bfade22f",
   "ratingStart": 0.6
  },
  {
   "name": "Vaughn Mcclelland",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 8,
   "losses": 6,
   "pointsWon": 267,
   "totalPointsAgainst": 264,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 6,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 3,
   "ppg": 19.1,
   "leagueRank": 61,
   "rating": 1.5,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.4,
   "playerId": "c33f3ff1-2c81-4630-8980-64fa03a7b102",
   "ratingStart": 2
  },
  {
   "name": "Xavier Yandoli",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 8,
   "losses": 6,
   "pointsWon": 265,
   "totalPointsAgainst": 270,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 6,
   "clutchWins": 5,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": -5,
   "ppg": 18.9,
   "leagueRank": 65,
   "rating": -0.5,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.1,
   "playerId": "51dd0df2-d833-4037-a26d-5da2eb3d570e",
   "ratingStart": -0.3
  },
  {
   "name": "Jake Anderson",
   "gender": "Male",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 8,
   "losses": 6,
   "pointsWon": 246,
   "totalPointsAgainst": 260,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 6,
   "clutchWins": 5,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": -14,
   "ppg": 17.6,
   "leagueRank": 81,
   "rating": -1.2,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.2,
   "playerId": "41e02aef-d06c-4fda-87a1-61d609cec74f",
   "ratingStart": -0.4
  },
  {
   "name": "Nathan Malhotra",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 9,
   "losses": 7,
   "pointsWon": 308,
   "totalPointsAgainst": 279,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 56.3,
   "diff": 29,
   "ppg": 19.3,
   "leagueRank": 40,
   "rating": 3.5,
   "ratingGames": 16,
   "confidence": 58,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 1.4,
   "playerId": "98bd685a-3161-45fc-941f-3a8c9f4849cf",
   "ratingStart": 2.4
  },
  {
   "name": "Christopher Hendrickson",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 9,
   "losses": 7,
   "pointsWon": 318,
   "totalPointsAgainst": 305,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 7,
   "clutchWins": 4,
   "clutchLosses": 5,
   "winPct": 56.3,
   "diff": 13,
   "ppg": 19.9,
   "leagueRank": 47,
   "rating": 1.8,
   "ratingGames": 16,
   "confidence": 58,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.6,
   "playerId": "7fc1ed1b-4763-49b4-a077-46a92c0df3d6",
   "ratingStart": 1.4
  },
  {
   "name": "Elliott Bauer",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 6,
   "losses": 5,
   "pointsWon": 209,
   "totalPointsAgainst": 177,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 54.5,
   "diff": 32,
   "ppg": 19,
   "leagueRank": 55,
   "rating": 0.6,
   "ratingGames": 11,
   "confidence": 49,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -0.4,
   "playerId": "eea6a616-e242-4a3c-9a46-098432e0ab91",
   "ratingStart": 0.3
  },
  {
   "name": "Daniel Borgia",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 6,
   "losses": 5,
   "pointsWon": 215,
   "totalPointsAgainst": 185,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 54.5,
   "diff": 30,
   "ppg": 19.5,
   "leagueRank": 52,
   "rating": 1,
   "ratingGames": 11,
   "confidence": 51,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.1,
   "playerId": "ae3cd925-c856-44dd-9cf5-3a2bd343adf2",
   "ratingStart": 0.4
  },
  {
   "name": "Michael Finkelstein",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 11,
   "wins": 6,
   "losses": 5,
   "pointsWon": 207,
   "totalPointsAgainst": 205,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 5,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 54.5,
   "diff": 2,
   "ppg": 18.8,
   "leagueRank": 63,
   "rating": -0.2,
   "ratingGames": 11,
   "confidence": 51,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.3,
   "playerId": "861c3f68-2c96-4a96-a75e-645020f73a5c",
   "ratingStart": 0
  },
  {
   "name": "Kyle Korman",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 7,
   "losses": 6,
   "pointsWon": 260,
   "totalPointsAgainst": 235,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 5,
   "winPct": 53.8,
   "diff": 25,
   "ppg": 20,
   "leagueRank": 41,
   "rating": 2.1,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0.4,
   "playerId": "d61a3828-6dfc-480a-b26a-534b0fe58268",
   "ratingStart": 0.1
  },
  {
   "name": "Chris Damato",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 13,
   "wins": 7,
   "losses": 6,
   "pointsWon": 250,
   "totalPointsAgainst": 231,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 53.8,
   "diff": 19,
   "ppg": 19.2,
   "leagueRank": 57,
   "rating": 1.7,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.1,
   "playerId": "445e89c8-a23c-440c-bd3c-7eab366bdd85",
   "ratingStart": 2.2
  },
  {
   "name": "Harvey Mitchell",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 7,
   "losses": 6,
   "pointsWon": 243,
   "totalPointsAgainst": 227,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 53.8,
   "diff": 16,
   "ppg": 18.7,
   "leagueRank": 54,
   "rating": 1.9,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.7,
   "playerId": "c5fa38d0-add2-462c-b3de-5b62dd4d1386",
   "ratingStart": 1.1
  },
  {
   "name": "Jeff Laniado",
   "gender": "Male",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 7,
   "losses": 6,
   "pointsWon": 240,
   "totalPointsAgainst": 228,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 53.8,
   "diff": 12,
   "ppg": 18.5,
   "leagueRank": 71,
   "rating": -0.9,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": -0.1,
   "playerId": "06d52e99-941a-4ced-9968-f56e6075105a",
   "ratingStart": -1.1
  },
  {
   "name": "Jesse Mynahan",
   "gender": "Male",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 7,
   "losses": 6,
   "pointsWon": 244,
   "totalPointsAgainst": 238,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 53.8,
   "diff": 6,
   "ppg": 18.8,
   "leagueRank": 75,
   "rating": -0.9,
   "ratingGames": 13,
   "confidence": 52,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.2,
   "playerId": "66b5f8fe-1456-4ca5-ba6a-9ee4de2052cb",
   "ratingStart": -1.2
  },
  {
   "name": "Dipen Bhatt",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 7,
   "losses": 6,
   "pointsWon": 243,
   "totalPointsAgainst": 241,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 53.8,
   "diff": 2,
   "ppg": 18.7,
   "leagueRank": 72,
   "rating": -0.7,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.5,
   "playerId": "fe8af1d3-ff62-430d-90af-32794cc7b912",
   "ratingStart": 0.6
  },
  {
   "name": "Jordan Demcher",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 7,
   "losses": 6,
   "pointsWon": 242,
   "totalPointsAgainst": 254,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 6,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 53.8,
   "diff": -12,
   "ppg": 18.6,
   "leagueRank": 70,
   "rating": -0.7,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.5,
   "playerId": "6d1beb10-bd5c-456f-95b5-1823752e8c62",
   "ratingStart": 0.4
  },
  {
   "name": "Ryan Johnson",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 231,
   "totalPointsAgainst": 221,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": 10,
   "ppg": 19.3,
   "leagueRank": 69,
   "rating": -0.3,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": -1,
   "strengthOfOpponents": -1,
   "playerId": "62677973-769a-4bbb-a645-06442c103c58",
   "ratingStart": -0.5
  },
  {
   "name": "Jason Van Lieu",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 119,
   "totalPointsAgainst": 112,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 7,
   "ppg": 19.8,
   "leagueRank": 59,
   "rating": -0.9,
   "ratingGames": 6,
   "confidence": 39,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.2,
   "playerId": "2b9bdb08-5299-4462-b2f3-badf1ff81b85",
   "ratingStart": -2.4
  },
  {
   "name": "Jon Wheel",
   "gender": "Male",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 227,
   "totalPointsAgainst": 222,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": 5,
   "ppg": 18.9,
   "leagueRank": 76,
   "rating": -0.3,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.4,
   "playerId": "980c2469-2017-4943-bc0d-5c49f0526f85",
   "ratingStart": -0.8
  },
  {
   "name": "Abhishekh Mehra",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 116,
   "totalPointsAgainst": 112,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 4,
   "ppg": 19.3,
   "leagueRank": 58,
   "rating": 0.9,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.4,
   "playerId": "6e92db16-8465-411e-bc3f-935badc74f47",
   "ratingStart": -0.2
  },
  {
   "name": "Harrison Bohrer",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 226,
   "totalPointsAgainst": 222,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 4,
   "ppg": 18.8,
   "leagueRank": 68,
   "rating": -0.7,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.3,
   "playerId": "8a4095e6-2a3e-4a88-a6d2-8c1da135ce42",
   "ratingStart": -0.6
  },
  {
   "name": "Chris Fratinardo",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 113,
   "totalPointsAgainst": 109,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": 4,
   "ppg": 18.8,
   "leagueRank": 66,
   "rating": 1.4,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 1.4,
   "playerId": "99779531-e32b-47d5-b580-171a74844d91",
   "ratingStart": 0.8
  },
  {
   "name": "Jacob Yoo",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 231,
   "totalPointsAgainst": 229,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 50,
   "diff": 2,
   "ppg": 19.3,
   "leagueRank": 77,
   "rating": -0.8,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.7,
   "playerId": "df0934fe-e584-4b4f-a549-a90499016d33",
   "ratingStart": -0.4
  },
  {
   "name": "Anthony Fallet",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 118,
   "totalPointsAgainst": 119,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -1,
   "ppg": 19.7,
   "leagueRank": 67,
   "rating": 0.8,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.9,
   "playerId": "1949e493-55f0-4373-8c61-6a266543ddbf",
   "ratingStart": 0.5
  },
  {
   "name": "Jim Darcangelo",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 111,
   "totalPointsAgainst": 114,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -3,
   "ppg": 18.5,
   "leagueRank": 79,
   "rating": -0.2,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.4,
   "playerId": "0530512b-466d-4ff7-9e89-7961b4a63110",
   "ratingStart": 0.7
  },
  {
   "name": "Nick Morrissey",
   "gender": "Male",
   "team": "Home Court",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 115,
   "totalPointsAgainst": 119,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -4,
   "ppg": 19.2,
   "leagueRank": 87,
   "rating": -0.5,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -1.1,
   "playerId": "4c6d8c96-cd3a-44b2-98a5-2dcf594c57b8",
   "ratingStart": 0.6
  },
  {
   "name": "Abraham Telechanski",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 8,
   "losses": 8,
   "pointsWon": 281,
   "totalPointsAgainst": 289,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -8,
   "ppg": 17.6,
   "leagueRank": 80,
   "rating": 0,
   "ratingGames": 16,
   "confidence": 60,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.4,
   "playerId": "e022118e-9373-4e2a-94f6-391f4fb84a54",
   "ratingStart": 0.5
  },
  {
   "name": "Varun Gurram",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 7,
   "losses": 7,
   "pointsWon": 266,
   "totalPointsAgainst": 274,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 7,
   "clutchWins": 5,
   "clutchLosses": 4,
   "winPct": 50,
   "diff": -8,
   "ppg": 19,
   "leagueRank": 74,
   "rating": -0.7,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.4,
   "playerId": "44864b51-f901-4470-a6bd-891495ffd132",
   "ratingStart": -0.8
  },
  {
   "name": "Keith Goldberg",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 109,
   "totalPointsAgainst": 119,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -10,
   "ppg": 18.2,
   "leagueRank": 84,
   "rating": -0.2,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 2.2,
   "strengthOfOpponents": 1.6,
   "playerId": "37a0fa2c-df0b-4d92-900b-a9f20f441ad8",
   "ratingStart": 0.2
  },
  {
   "name": "Sagar Punjabi",
   "gender": "Male",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 6,
   "losses": 7,
   "pointsWon": 249,
   "totalPointsAgainst": 251,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 7,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 46.2,
   "diff": -2,
   "ppg": 19.2,
   "leagueRank": 85,
   "rating": -1.1,
   "ratingGames": 13,
   "confidence": 53,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -0.8,
   "playerId": "68c18c2b-7123-40f4-bf13-e795d12a7583",
   "ratingStart": -0.6
  },
  {
   "name": "Al Davies",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 13,
   "wins": 6,
   "losses": 7,
   "pointsWon": 245,
   "totalPointsAgainst": 254,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 46.2,
   "diff": -9,
   "ppg": 18.8,
   "leagueRank": 73,
   "rating": 0.5,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.3,
   "playerId": "0466f02a-bbcd-450c-9e5c-0424ab18cb28",
   "ratingStart": -0.7
  },
  {
   "name": "Graham Heavenrich",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 135,
   "totalPointsAgainst": 118,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": 17,
   "ppg": 19.3,
   "leagueRank": 60,
   "rating": 0.6,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.4,
   "playerId": "27d8a10f-ee9b-467c-bf8c-4872ce63de90",
   "ratingStart": 0
  },
  {
   "name": "Derek Callihan",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 125,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 42.9,
   "diff": -1,
   "ppg": 17.9,
   "leagueRank": 89,
   "rating": 0.5,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.1,
   "playerId": "5eccfff7-0902-4be1-a70e-361ff447bf6a",
   "ratingStart": 1.1
  },
  {
   "name": "Gary White",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 6,
   "losses": 8,
   "pointsWon": 270,
   "totalPointsAgainst": 271,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 8,
   "clutchWins": 4,
   "clutchLosses": 5,
   "winPct": 42.9,
   "diff": -1,
   "ppg": 19.3,
   "leagueRank": 83,
   "rating": 0.2,
   "ratingGames": 14,
   "confidence": 54,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.5,
   "playerId": "9a26eab9-96be-45e1-b380-2845a0e8e668",
   "ratingStart": 0
  },
  {
   "name": "Liangjie Zhu",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 6,
   "losses": 8,
   "pointsWon": 261,
   "totalPointsAgainst": 263,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": -2,
   "ppg": 18.6,
   "leagueRank": 78,
   "rating": 1.6,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 1.1,
   "playerId": "972856ec-207d-4f89-9d97-6fda7c0e083b",
   "ratingStart": 0.8
  },
  {
   "name": "Kevin Lo",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 132,
   "totalPointsAgainst": 139,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": -7,
   "ppg": 18.9,
   "leagueRank": 86,
   "rating": -1.2,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.8,
   "playerId": "55816295-00f5-4b9b-bec7-6192da7c66c2",
   "ratingStart": -1.2
  },
  {
   "name": "Jordan Brochin",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 125,
   "totalPointsAgainst": 136,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": -11,
   "ppg": 17.9,
   "leagueRank": 88,
   "rating": 0.8,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 1.5,
   "playerId": "a4176c65-8252-4eee-b2cb-28b8b7f1f036",
   "ratingStart": 0.3
  },
  {
   "name": "Luc Legaspi",
   "gender": "Male",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 220,
   "totalPointsAgainst": 234,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 41.7,
   "diff": -14,
   "ppg": 18.3,
   "leagueRank": 95,
   "rating": -1.5,
   "ratingGames": 12,
   "confidence": 51,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.5,
   "playerId": "4d20f87d-068f-4cce-806d-6941153e72be",
   "ratingStart": -1.4
  },
  {
   "name": "Matthew Brigle",
   "gender": "Male",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 210,
   "totalPointsAgainst": 227,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 41.7,
   "diff": -17,
   "ppg": 17.5,
   "leagueRank": 99,
   "rating": -0.6,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.2,
   "playerId": "6aa60ea2-e7b6-49d6-80b1-a933dd6c475c",
   "ratingStart": -0.5
  },
  {
   "name": "Kyle Wilson",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 216,
   "totalPointsAgainst": 236,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 41.7,
   "diff": -20,
   "ppg": 18,
   "leagueRank": 102,
   "rating": -2.1,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.7,
   "playerId": "b4df3298-b7ff-41ed-8453-9aa5e64a26de",
   "ratingStart": -1.5
  },
  {
   "name": "Ram Dr",
   "gender": "Male",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 84,
   "totalPointsAgainst": 100,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": -16,
   "ppg": 16.8,
   "leagueRank": 115,
   "rating": -1.9,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.4,
   "playerId": "93280d5d-b0c8-49cd-94fe-0350f3e2dac5",
   "ratingStart": -1
  },
  {
   "name": "Allan Orchard",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 82,
   "totalPointsAgainst": 100,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 40,
   "diff": -18,
   "ppg": 16.4,
   "leagueRank": 111,
   "rating": -0.9,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 1.5,
   "playerId": "4f34c672-f457-467f-98d8-7d5d6c8add16",
   "ratingStart": -0.6
  },
  {
   "name": "Ethan Rosen",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 15,
   "wins": 6,
   "losses": 9,
   "pointsWon": 270,
   "totalPointsAgainst": 293,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 9,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 40,
   "diff": -23,
   "ppg": 18,
   "leagueRank": 93,
   "rating": 0.4,
   "ratingGames": 15,
   "confidence": 57,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 1.2,
   "playerId": "dae9f061-a8d1-4c21-97b1-cf7cd9e60322",
   "ratingStart": 0.6
  },
  {
   "name": "Ethan Le",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 5,
   "losses": 8,
   "pointsWon": 246,
   "totalPointsAgainst": 237,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 38.5,
   "diff": 9,
   "ppg": 18.9,
   "leagueRank": 92,
   "rating": -0.3,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": 2,
   "strengthOfOpponents": 0.1,
   "playerId": "8bfd04ae-7aa7-4373-9302-bd7940a71ebe",
   "ratingStart": 0.9
  },
  {
   "name": "Daniel Antonelli",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 5,
   "losses": 8,
   "pointsWon": 241,
   "totalPointsAgainst": 255,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 5,
   "winPct": 38.5,
   "diff": -14,
   "ppg": 18.5,
   "leagueRank": 96,
   "rating": -0.9,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.3,
   "playerId": "cd0eb94b-4d32-4ba9-bcdc-3fba205d90f0",
   "ratingStart": -0.4
  },
  {
   "name": "Eugene Yudelson",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 5,
   "losses": 8,
   "pointsWon": 232,
   "totalPointsAgainst": 254,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 38.5,
   "diff": -22,
   "ppg": 17.8,
   "leagueRank": 98,
   "rating": -0.9,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.4,
   "playerId": "f902ef24-02e2-46ed-a636-7b347d91e387",
   "ratingStart": -0.5
  },
  {
   "name": "Keith Brown",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 151,
   "totalPointsAgainst": 150,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 37.5,
   "diff": 1,
   "ppg": 18.9,
   "leagueRank": 82,
   "rating": 0.2,
   "ratingGames": 8,
   "confidence": 44,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.2,
   "playerId": "1df6af54-9d20-46ae-91cd-b93f25cbfefc",
   "ratingStart": 0
  },
  {
   "name": "Benjamin Chen",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 146,
   "totalPointsAgainst": 150,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 37.5,
   "diff": -4,
   "ppg": 18.3,
   "leagueRank": 91,
   "rating": -0.6,
   "ratingGames": 8,
   "confidence": 41,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.5,
   "playerId": "7aa9641d-af0f-4a83-b662-4d43a7f6cfe2",
   "ratingStart": -0.5
  },
  {
   "name": "Jacob Rosengarten",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 140,
   "totalPointsAgainst": 150,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 37.5,
   "diff": -10,
   "ppg": 17.5,
   "leagueRank": 100,
   "rating": -0.8,
   "ratingGames": 8,
   "confidence": 42,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.5,
   "playerId": "b2f8ea85-7734-47a2-8ce7-bd968b3a51bc",
   "ratingStart": -0.7
  },
  {
   "name": "Luca Hendrickson",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 6,
   "losses": 10,
   "pointsWon": 303,
   "totalPointsAgainst": 313,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 10,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 37.5,
   "diff": -10,
   "ppg": 18.9,
   "leagueRank": 90,
   "rating": -0.1,
   "ratingGames": 16,
   "confidence": 59,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.7,
   "playerId": "bd14255e-c654-49a4-99a1-26e02c67c7c7",
   "ratingStart": -0.1
  },
  {
   "name": "Brian O'Neill",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 4,
   "losses": 7,
   "pointsWon": 197,
   "totalPointsAgainst": 208,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 36.4,
   "diff": -11,
   "ppg": 17.9,
   "leagueRank": 101,
   "rating": -1.4,
   "ratingGames": 11,
   "confidence": 51,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0,
   "playerId": "a00f55b9-a52a-4982-8ffc-9dbe4e66469e",
   "ratingStart": -0.8
  },
  {
   "name": "Anthony Simonetti",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 250,
   "totalPointsAgainst": 274,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 9,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 35.7,
   "diff": -24,
   "ppg": 17.9,
   "leagueRank": 105,
   "rating": -1.5,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.2,
   "playerId": "3a2b64a1-6eb6-41e4-92fe-8da3d95af11b",
   "ratingStart": -0.3
  },
  {
   "name": "Eric Berlinger",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 245,
   "totalPointsAgainst": 281,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 9,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 35.7,
   "diff": -36,
   "ppg": 17.5,
   "leagueRank": 103,
   "rating": -1,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.3,
   "playerId": "2fda2042-6613-42f8-ad93-c3cff9a58f3e",
   "ratingStart": -1.1
  },
  {
   "name": "Dennis Yap",
   "gender": "Male",
   "team": "Home Court",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 112,
   "totalPointsAgainst": 109,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": 3,
   "ppg": 18.7,
   "leagueRank": 97,
   "rating": -0.6,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -1.3,
   "playerId": "45ea05c6-ef48-4b0a-9f71-a640be038d08",
   "ratingStart": -0.3
  },
  {
   "name": "Ryan Hathaway",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 111,
   "totalPointsAgainst": 115,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": -4,
   "ppg": 18.5,
   "leagueRank": 94,
   "rating": 0,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.3,
   "playerId": "8b8ebfab-9618-4bba-a52b-6aa7679d3390",
   "ratingStart": 0.5
  },
  {
   "name": "Erik Reilly",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 106,
   "totalPointsAgainst": 116,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -10,
   "ppg": 17.7,
   "leagueRank": 109,
   "rating": -1,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.1,
   "playerId": "479815f2-1e14-4b96-9423-d99c15b2fe2b",
   "ratingStart": -1
  },
  {
   "name": "Ryan Ciaccio",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 104,
   "totalPointsAgainst": 116,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -12,
   "ppg": 17.3,
   "leagueRank": 112,
   "rating": -0.2,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.2,
   "playerId": "2fcbca94-6b3e-4ed5-868e-7c1a5090ffa6",
   "ratingStart": 0.9
  },
  {
   "name": "Brandyn Schuchart",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 102,
   "totalPointsAgainst": 114,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -12,
   "ppg": 17,
   "leagueRank": 110,
   "rating": 1.5,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 1.7,
   "playerId": "9d821d34-4af3-4e4a-999d-25308b75ca0f",
   "ratingStart": 1.9
  },
  {
   "name": "Tayon Hart",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 98,
   "totalPointsAgainst": 113,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -15,
   "ppg": 16.3,
   "leagueRank": 116,
   "rating": -2,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.3,
   "playerId": "545f9968-fc0a-420b-ba42-db16c6e1f884",
   "ratingStart": -1.4
  },
  {
   "name": "Matt Enz",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 105,
   "totalPointsAgainst": 120,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -15,
   "ppg": 17.5,
   "leagueRank": 113,
   "rating": -2,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.6,
   "playerId": "683d1fdd-2fa0-4775-a8dd-0f733aa9f1a3",
   "ratingStart": -0.5
  },
  {
   "name": "Juan Millan",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 4,
   "losses": 8,
   "pointsWon": 208,
   "totalPointsAgainst": 225,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -17,
   "ppg": 17.3,
   "leagueRank": 108,
   "rating": -0.7,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.4,
   "playerId": "1e02d437-092e-4a23-92d9-c9a07fc25f2d",
   "ratingStart": -1
  },
  {
   "name": "Saif Mohamed",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 101,
   "totalPointsAgainst": 122,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -21,
   "ppg": 16.8,
   "leagueRank": 117,
   "rating": -2.9,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -0.4,
   "playerId": "78bb852a-3183-4475-bf6c-b615ca87689e",
   "ratingStart": -2
  },
  {
   "name": "Nick Babinsky",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 4,
   "losses": 8,
   "pointsWon": 210,
   "totalPointsAgainst": 239,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 8,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 33.3,
   "diff": -29,
   "ppg": 17.5,
   "leagueRank": 114,
   "rating": -1.8,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.2,
   "playerId": "9790dabb-8be3-48df-9fc4-eecb920ec98c",
   "ratingStart": -0.3
  },
  {
   "name": "Joseph Mizrahi",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 4,
   "losses": 9,
   "pointsWon": 215,
   "totalPointsAgainst": 249,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 9,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 30.8,
   "diff": -34,
   "ppg": 16.5,
   "leagueRank": 118,
   "rating": -0.6,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.4,
   "playerId": "6aa4b196-23d0-4070-8825-2b1d4b80395d",
   "ratingStart": -0.3
  },
  {
   "name": "Matthew Friedman",
   "gender": "Male",
   "team": "Premiere",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 128,
   "totalPointsAgainst": 131,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 28.6,
   "diff": -3,
   "ppg": 18.3,
   "leagueRank": 107,
   "rating": 0.6,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.4,
   "playerId": "259fc7aa-7e69-4830-87d8-b9a758ec7fda",
   "ratingStart": 1
  },
  {
   "name": "Vincent Demarco",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 130,
   "totalPointsAgainst": 140,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 28.6,
   "diff": -10,
   "ppg": 18.6,
   "leagueRank": 104,
   "rating": -0.8,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": -0.6,
   "playerId": "5c88bc5a-3350-4271-8305-114385b45a3d",
   "ratingStart": -0.8
  },
  {
   "name": "Jay Rohatgi",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 4,
   "losses": 10,
   "pointsWon": 250,
   "totalPointsAgainst": 274,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 10,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 28.6,
   "diff": -24,
   "ppg": 17.9,
   "leagueRank": 106,
   "rating": 0.9,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0.5,
   "playerId": "f5831f41-366b-4666-b780-448fc7971ad7",
   "ratingStart": 1.1
  },
  {
   "name": "Daniel Phillips",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 4,
   "losses": 10,
   "pointsWon": 241,
   "totalPointsAgainst": 274,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 10,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 28.6,
   "diff": -33,
   "ppg": 17.2,
   "leagueRank": 119,
   "rating": -0.8,
   "ratingGames": 14,
   "confidence": 55,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.5,
   "playerId": "1ddcd805-f965-4357-9567-35920e191f8c",
   "ratingStart": 0.4
  },
  {
   "name": "Jb Harrington",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 4,
   "losses": 11,
   "pointsWon": 237,
   "totalPointsAgainst": 305,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 11,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 26.7,
   "diff": -68,
   "ppg": 15.8,
   "leagueRank": 123,
   "rating": -0.6,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": 0.6,
   "playerId": "73ed4fb9-ec9c-4203-952a-1a52b70ffc3e",
   "ratingStart": 1.7
  },
  {
   "name": "Steven Perillo",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 1,
   "losses": 3,
   "pointsWon": 75,
   "totalPointsAgainst": 78,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 25,
   "diff": -3,
   "ppg": 18.8,
   "leagueRank": 120,
   "rating": -0.7,
   "ratingGames": 4,
   "confidence": 27,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.3,
   "playerId": "7b88592c-0736-4fd3-b0e8-57ed1b521506",
   "ratingStart": -0.8
  },
  {
   "name": "Nick Lavalette",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 11,
   "pointsWon": 233,
   "totalPointsAgainst": 283,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 11,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 21.4,
   "diff": -50,
   "ppg": 16.6,
   "leagueRank": 121,
   "rating": -1.2,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.4,
   "playerId": "78166efd-32b0-4f51-b7d1-74da45ef9d50",
   "ratingStart": -0.4
  },
  {
   "name": "Josh Fink",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 11,
   "pointsWon": 222,
   "totalPointsAgainst": 284,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 11,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 21.4,
   "diff": -62,
   "ppg": 15.9,
   "leagueRank": 125,
   "rating": -2.2,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 0.3,
   "playerId": "6a70d918-9cd3-47d0-a40a-901a406452b6",
   "ratingStart": -1.9
  },
  {
   "name": "Paul Ricciardi",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 11,
   "pointsWon": 216,
   "totalPointsAgainst": 287,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 11,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 21.4,
   "diff": -71,
   "ppg": 15.4,
   "leagueRank": 126,
   "rating": -2.5,
   "ratingGames": 14,
   "confidence": 59,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.4,
   "playerId": "ee29072a-5c5e-4f43-8589-0d53ee5b5f50",
   "ratingStart": -1.4
  },
  {
   "name": "Michael Vincent",
   "gender": "Male",
   "team": "Home Court",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 1,
   "losses": 4,
   "pointsWon": 74,
   "totalPointsAgainst": 98,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 20,
   "diff": -24,
   "ppg": 14.8,
   "leagueRank": 134,
   "rating": -2.2,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 0.1,
   "playerId": "7f44421c-476c-4857-99ed-3376b32289ca",
   "ratingStart": -1.5
  },
  {
   "name": "Vic Nguyen",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 15,
   "wins": 3,
   "losses": 12,
   "pointsWon": 244,
   "totalPointsAgainst": 307,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 12,
   "clutchWins": 2,
   "clutchLosses": 5,
   "winPct": 20,
   "diff": -63,
   "ppg": 16.3,
   "leagueRank": 124,
   "rating": -1.9,
   "ratingGames": 15,
   "confidence": 58,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.6,
   "playerId": "ff43e224-f380-42ae-ab2d-d135dc7f9905",
   "ratingStart": -1.3
  },
  {
   "name": "John Price",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 99,
   "totalPointsAgainst": 119,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -20,
   "ppg": 16.5,
   "leagueRank": 127,
   "rating": -0.9,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 1.4,
   "playerId": "26bb625f-1de2-4b78-95d6-de6e7b81fe6a",
   "ratingStart": 0.3
  },
  {
   "name": "Craig Frame",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 94,
   "totalPointsAgainst": 114,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -20,
   "ppg": 15.7,
   "leagueRank": 131,
   "rating": -0.4,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.4,
   "playerId": "6043b3e3-217d-4ad3-bd5d-db9667b99bbc",
   "ratingStart": 0.9
  },
  {
   "name": "Roberto Marcillo",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 96,
   "totalPointsAgainst": 120,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -24,
   "ppg": 16,
   "leagueRank": 129,
   "rating": -2.5,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.4,
   "playerId": "4516a66f-67b3-4981-a16d-036deb8db9bc",
   "ratingStart": -1.3
  },
  {
   "name": "Christopher Venuto",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 92,
   "totalPointsAgainst": 121,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -29,
   "ppg": 15.3,
   "leagueRank": 135,
   "rating": -2.5,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.1,
   "playerId": "19d10737-b8cb-4106-9b6d-1c9aced87b19",
   "ratingStart": -0.4
  },
  {
   "name": "Corey Chen",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 2,
   "losses": 11,
   "pointsWon": 228,
   "totalPointsAgainst": 265,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 11,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 15.4,
   "diff": -37,
   "ppg": 17.5,
   "leagueRank": 122,
   "rating": -1.2,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.2,
   "playerId": "b549a93c-acec-4419-9e30-5d8375518d2d",
   "ratingStart": -0.8
  },
  {
   "name": "Jun Zhi Tan",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 2,
   "losses": 11,
   "pointsWon": 205,
   "totalPointsAgainst": 268,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 11,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 15.4,
   "diff": -63,
   "ppg": 15.8,
   "leagueRank": 128,
   "rating": 0.2,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 1.6,
   "playerId": "d0e16b4b-7708-425d-ae9d-e3992c4e7fe2",
   "ratingStart": 0.9
  },
  {
   "name": "Todd Gasparre",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 115,
   "totalPointsAgainst": 141,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 14.3,
   "diff": -26,
   "ppg": 16.4,
   "leagueRank": 132,
   "rating": -1.2,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.2,
   "playerId": "9f205d60-6056-482a-bcca-3dfdbacf1e8d",
   "ratingStart": 1
  },
  {
   "name": "Jeremy Workman",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 92,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 14.3,
   "diff": -53,
   "ppg": 13.1,
   "leagueRank": 137,
   "rating": -2.2,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 1.1,
   "playerId": "5a15e437-7769-4d60-bd0c-b6c48176289c",
   "ratingStart": -0.6
  },
  {
   "name": "Matthew Berman",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 2,
   "losses": 13,
   "pointsWon": 233,
   "totalPointsAgainst": 306,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 13,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 13.3,
   "diff": -73,
   "ppg": 15.5,
   "leagueRank": 130,
   "rating": -1.6,
   "ratingGames": 15,
   "confidence": 58,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.6,
   "playerId": "8eca88a1-06d7-4f85-a5a4-b674c3b813d3",
   "ratingStart": -0.4
  },
  {
   "name": "Mark Bernstein",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 1,
   "losses": 12,
   "pointsWon": 211,
   "totalPointsAgainst": 271,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 12,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 7.7,
   "diff": -60,
   "ppg": 16.2,
   "leagueRank": 133,
   "rating": -0.5,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 1.2,
   "playerId": "ddd8803a-e678-4f57-b6e8-68f011cd7108",
   "ratingStart": 0
  },
  {
   "name": "Charles Evans",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 1,
   "losses": 12,
   "pointsWon": 178,
   "totalPointsAgainst": 271,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 12,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 7.7,
   "diff": -93,
   "ppg": 13.7,
   "leagueRank": 139,
   "rating": -3.1,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": 0.7,
   "playerId": "ebc8788f-79c2-4204-a14a-47b6bc480d5d",
   "ratingStart": -1.3
  },
  {
   "name": "Ritesh Patel",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 1,
   "losses": 13,
   "pointsWon": 213,
   "totalPointsAgainst": 291,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 13,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 7.1,
   "diff": -78,
   "ppg": 15.2,
   "leagueRank": 136,
   "rating": -2.1,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.9,
   "playerId": "e2f86c8b-755e-42a0-8828-f2965f4fbbe7",
   "ratingStart": -1.2
  },
  {
   "name": "Rob Pandolfi",
   "gender": "Male",
   "team": "Premiere",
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
   "leagueRank": 168,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "081fc233-7f01-432d-85f9-c623b0524f49"
  },
  {
   "name": "Sandro Stefanelli",
   "gender": "Male",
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
   "leagueRank": 175,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "1872d8d8-f958-4747-af3a-443d5f88a1c3"
  },
  {
   "name": "Marc Pellicane",
   "gender": "Male",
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
   "leagueRank": 170,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "1c13f01f-aeb7-45db-9faf-a6567d22bb81"
  },
  {
   "name": "James Cooper",
   "gender": "Male",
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
   "leagueRank": 151,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "37355d05-aa6b-42d5-a4a2-874c8774bb5d"
  },
  {
   "name": "Noah Ludwigsen",
   "gender": "Male",
   "team": "Pickleball HQ",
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
   "leagueRank": 161,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "67f9503a-202f-4982-8e97-9b3383a35aee"
  },
  {
   "name": "Marc Kunesch",
   "gender": "Male",
   "team": "Home Court",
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
   "leagueRank": 158,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "aeaef27d-01b3-4fb2-91f3-4be8c7602aa3"
  },
  {
   "name": "Abdullah Osman",
   "gender": "Male",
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
   "leagueRank": 166,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "c8f3b265-67a8-412c-84f5-aee92a913aac"
  },
  {
   "name": "Jordan Clever",
   "gender": "Male",
   "team": "Bounce Philly",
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
   "leagueRank": 150,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "d64db065-87c9-4e7f-989b-6f0ec53240c9"
  },
  {
   "name": "Samuel Levinson",
   "gender": "Male",
   "team": "Pickleball HQ",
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
   "leagueRank": 160,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "e3d7c7c2-6222-4f4d-b6b3-37931f24274b"
  },
  {
   "name": "Joshua Kim",
   "gender": "Male",
   "team": "Bounce Philly",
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
   "leagueRank": 157,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "24c3c526-8dd1-4ed0-adcf-ca7857e8b0ec"
  },
  {
   "name": "Neal Pfeiffenberger",
   "gender": "Male",
   "team": "Pickle Place",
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
   "leagueRank": 172,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "4248e2e1-3057-4235-9c1a-a722f13176b1"
  },
  {
   "name": "Vyas Maddukuri",
   "gender": "Male",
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
   "leagueRank": 162,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "4c208ee3-c374-413b-8941-b1ad278acfb5"
  },
  {
   "name": "Jonathan Goldner",
   "gender": "Male",
   "team": "Pickle Place",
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
   "leagueRank": 140,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "5142be9e-adb4-4f40-8632-1f6daa6d824b"
  },
  {
   "name": "Ricard Benjamin Fuentes",
   "gender": "Male",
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
   "leagueRank": 153,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "6162bdd8-43b3-411d-985f-8cdd4f0a4453"
  },
  {
   "name": "Marc Padre",
   "gender": "Male",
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
   "leagueRank": 167,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "a131a707-f20e-4838-9dcf-7cecb40c2705"
  },
  {
   "name": "William Dyer",
   "gender": "Male",
   "team": "Pickle Place",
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
   "leagueRank": 152,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "b1bae185-5290-437c-a0ff-fb21dda3275b"
  },
  {
   "name": "Brian Barenbaum",
   "gender": "Male",
   "team": "Bounce Philly",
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
   "leagueRank": 148,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "b95f46c6-d374-4e13-a57b-abd171b1c847"
  },
  {
   "name": "Santhosh Kumar Kalipalayam Kandasamy",
   "gender": "Male",
   "team": "Forward",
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
   "leagueRank": 156,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "c04784f5-f05c-4f1e-8e1d-5fbbed7a09a9"
  },
  {
   "name": "Brandon Tsang",
   "gender": "Male",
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
   "leagueRank": 177,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "c80b5964-35f3-46b9-a0fa-9c3c9c673161"
  },
  {
   "name": "Ken Weinstein",
   "gender": "Male",
   "team": "Pickle Place",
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
   "leagueRank": 178,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "d07bda42-9d33-4c03-a7f3-a8a468083bdd"
  },
  {
   "name": "Ryan Gerstel",
   "gender": "Male",
   "team": "Forward",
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
   "leagueRank": 154,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "de47e045-80e3-4209-a32e-d1c8a6de083b"
  },
  {
   "name": "Michael Alfaro",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 0,
   "losses": 4,
   "pointsWon": 56,
   "totalPointsAgainst": 84,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -28,
   "ppg": 14,
   "leagueRank": 145,
   "rating": -3.8,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.8,
   "playerId": "d060c2f3-016e-4260-97fc-d0cbea4415f5",
   "ratingStart": -3
  },
  {
   "name": "Evan Grabowski",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 1,
   "outsideSub": false,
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
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -33,
   "ppg": 15.5,
   "leagueRank": 138,
   "rating": -2.7,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": -0.1,
   "playerId": "e8e0daa2-a3f5-4fb0-a621-b2a5d146c2d4",
   "ratingStart": -1.6
  },
  {
   "name": "Robert Block",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 0,
   "losses": 4,
   "pointsWon": 43,
   "totalPointsAgainst": 84,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -41,
   "ppg": 10.8,
   "leagueRank": 146,
   "rating": -2.4,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 2,
   "playerId": "23d1d322-f31d-46b3-bf95-d86faab58b06",
   "ratingStart": -1.2
  },
  {
   "name": "Matthew Carrington",
   "gender": "Male",
   "team": "Home Court",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 85,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -41,
   "ppg": 14.2,
   "leagueRank": 141,
   "rating": -2.8,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.5,
   "playerId": "6a2f3777-38b2-4f02-b550-ce38395914d2",
   "ratingStart": -1.5
  },
  {
   "name": "John Fallone",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 70,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -56,
   "ppg": 11.7,
   "leagueRank": 144,
   "rating": -3.9,
   "ratingGames": 6,
   "confidence": 39,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0.9,
   "playerId": "5127c0b9-aaf8-49c5-a94f-bf92e7ae60f8",
   "ratingStart": -2.4
  },
  {
   "name": "Kevin Bane",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 0,
   "losses": 7,
   "pointsWon": 81,
   "totalPointsAgainst": 147,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -66,
   "ppg": 11.6,
   "leagueRank": 143,
   "rating": -1.1,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -2.2,
   "strengthOfOpponents": 1.9,
   "playerId": "7d36c311-938a-48ca-b27f-f86ceeed88b5",
   "ratingStart": 0.9
  },
  {
   "name": "Sal Bwint",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 96,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -72,
   "ppg": 12,
   "leagueRank": 142,
   "rating": -2.7,
   "ratingGames": 8,
   "confidence": 40,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 1.9,
   "playerId": "8db75058-7f84-48bc-9a6c-e15a8fa1a71e",
   "ratingStart": -1.5
  }
 ],
 "teams": [
  {
   "name": "Montville",
   "w": 2,
   "l": 0,
   "pf": 1284,
   "pa": 1105,
   "gw": 45,
   "gl": 19,
   "diff": 179,
   "gameDiff": 26,
   "power": 1.1,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     45,
     19
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Premiere",
   "w": 2,
   "l": 0,
   "pf": 1289,
   "pa": 1208,
   "gw": 39,
   "gl": 25,
   "diff": 81,
   "gameDiff": 14,
   "power": 0.7,
   "powerRank": 1,
   "pod": 2,
   "reportedPod": "Central",
   "podName": "Central",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     39,
     25
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Bounce Malvern",
   "w": 2,
   "l": 0,
   "pf": 1248,
   "pa": 1216,
   "gw": 36,
   "gl": 28,
   "diff": 32,
   "gameDiff": 8,
   "power": 0.7,
   "powerRank": 2,
   "pod": 3,
   "reportedPod": "South",
   "podName": "South",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     36,
     28
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Bounce Philly",
   "w": 1,
   "l": 1,
   "pf": 1283,
   "pa": 1039,
   "gw": 42,
   "gl": 22,
   "diff": 244,
   "gameDiff": 20,
   "power": 1.4,
   "powerRank": 1,
   "pod": 3,
   "reportedPod": "South",
   "podName": "South",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     42,
     22
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Forward",
   "w": 1,
   "l": 1,
   "pf": 1246,
   "pa": 1220,
   "gw": 38,
   "gl": 26,
   "diff": 26,
   "gameDiff": 12,
   "power": -0.3,
   "powerRank": 3,
   "pod": 3,
   "reportedPod": "South",
   "podName": "South",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     38,
     26
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Home Court",
   "w": 1,
   "l": 1,
   "pf": 1257,
   "pa": 1187,
   "gw": 37,
   "gl": 27,
   "diff": 70,
   "gameDiff": 10,
   "power": 0.1,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     37,
     27
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Allstar Pickler",
   "w": 1,
   "l": 1,
   "pf": 1224,
   "pa": 1212,
   "gw": 33,
   "gl": 31,
   "diff": 12,
   "gameDiff": 2,
   "power": 0.7,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     33,
     31
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Pickle House",
   "w": 1,
   "l": 1,
   "pf": 1227,
   "pa": 1232,
   "gw": 32,
   "gl": 32,
   "diff": -5,
   "gameDiff": 0,
   "power": 0.2,
   "powerRank": 2,
   "pod": 2,
   "reportedPod": "Central",
   "podName": "Central",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     32,
     32
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Pickleball HQ",
   "w": 1,
   "l": 1,
   "pf": 1229,
   "pa": 1247,
   "gw": 30,
   "gl": 34,
   "diff": -18,
   "gameDiff": -4,
   "power": 0.2,
   "powerRank": 3,
   "pod": 2,
   "reportedPod": "Central",
   "podName": "Central",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     30,
     34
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
   "l": 2,
   "pf": 1211,
   "pa": 1269,
   "gw": 27,
   "gl": 37,
   "diff": -58,
   "gameDiff": -10,
   "power": 0.1,
   "powerRank": 4,
   "pod": 2,
   "reportedPod": "Central",
   "podName": "Central",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     27,
     37
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Pickleball Kingdom Hillsborough",
   "w": 0,
   "l": 2,
   "pf": 1068,
   "pa": 1329,
   "gw": 13,
   "gl": 51,
   "diff": -261,
   "gameDiff": -38,
   "power": -1.3,
   "powerRank": 4,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     13,
     51
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Pickle Place",
   "w": 0,
   "l": 2,
   "pf": 1011,
   "pa": 1313,
   "gw": 12,
   "gl": 52,
   "diff": -302,
   "gameDiff": -40,
   "power": -1.3,
   "powerRank": 4,
   "pod": 3,
   "reportedPod": "South",
   "podName": "South",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     12,
     52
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
   "a": "Sree Harsha Konduru",
   "b": "Brian O'Neill",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.7,
   "avgActual": 3.8,
   "avgExpected": 0.3,
   "aId": "439cf2c1-044c-450c-9dcc-4fdeafbb81cd",
   "bId": "a00f55b9-a52a-4982-8ffc-9dbe4e66469e"
  },
  {
   "a": "Anuj Mehta",
   "b": "David Brandolph",
   "team": "Bounce Philly",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.5,
   "avgActual": 10.3,
   "avgExpected": 6.8,
   "aId": "17ae7f68-32f9-4610-8c29-4ffcad3ff0d8",
   "bId": "be10853a-1f2c-4b56-8fd7-902ddc686401"
  },
  {
   "a": "Matthew Marletta",
   "b": "Iassen Christov",
   "team": "Montville",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.4,
   "avgActual": 9,
   "avgExpected": 6.2,
   "aId": "c3c6b787-5356-467d-8268-08e5f3cbc450",
   "bId": "f07038ef-9bd8-4959-8ffd-cc939d3488ee"
  },
  {
   "a": "Jake Anderson",
   "b": "Dev Patel",
   "team": "Forward",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.4,
   "avgActual": 3.3,
   "avgExpected": 0,
   "aId": "41e02aef-d06c-4fda-87a1-61d609cec74f",
   "bId": "db4a522e-d5e2-4244-b527-8ecafa929bc0"
  },
  {
   "a": "Daniel Borgia",
   "b": "Elliott Bauer",
   "team": "Bounce Philly",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.4,
   "avgActual": 4.3,
   "avgExpected": 1,
   "aId": "ae3cd925-c856-44dd-9cf5-3a2bd343adf2",
   "bId": "eea6a616-e242-4a3c-9a46-098432e0ab91"
  },
  {
   "a": "Michael Taylor",
   "b": "David Brandolph",
   "team": "Bounce Philly",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.4,
   "avgActual": 6,
   "avgExpected": 3.3,
   "aId": "23871699-a12b-4eb6-89cb-62fec790e3fb",
   "bId": "be10853a-1f2c-4b56-8fd7-902ddc686401"
  },
  {
   "a": "Xavier Yandoli",
   "b": "Jimmy Ramja",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.3,
   "avgActual": 4,
   "avgExpected": 1.4,
   "aId": "51dd0df2-d833-4037-a26d-5da2eb3d570e",
   "bId": "ade57877-7c11-4a46-88bf-789a50906901"
  },
  {
   "a": "Ernest Kinkel",
   "b": "Jon Wheel",
   "team": "Forward",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.2,
   "avgActual": 6.3,
   "avgExpected": 3.6,
   "aId": "7a1c361f-c7d3-4c22-b956-97042b883e96",
   "bId": "980c2469-2017-4943-bc0d-5c49f0526f85"
  },
  {
   "a": "Jeff Laniado",
   "b": "Pranav Tailor",
   "team": "Montville",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 1.1,
   "avgActual": 1.5,
   "avgExpected": -0.7,
   "aId": "06d52e99-941a-4ced-9968-f56e6075105a",
   "bId": "ca17b2c0-9b3b-47e2-b370-c53ec37675e7"
  },
  {
   "a": "Davis Kahl",
   "b": "Dev Patel",
   "team": "Forward",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.1,
   "avgActual": 3.3,
   "avgExpected": 0.9,
   "aId": "76b19538-3ce3-4569-b273-34c14544ce30",
   "bId": "db4a522e-d5e2-4244-b527-8ecafa929bc0"
  },
  {
   "a": "Christopher Hendrickson",
   "b": "Jimmy Ramja",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.1,
   "avgActual": 5,
   "avgExpected": 2.9,
   "aId": "7fc1ed1b-4763-49b4-a077-46a92c0df3d6",
   "bId": "ade57877-7c11-4a46-88bf-789a50906901"
  },
  {
   "a": "Eshan Kanetkar",
   "b": "Nicolas Ha",
   "team": "Bounce Philly",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1,
   "avgActual": 6.5,
   "avgExpected": 4.5,
   "aId": "0f8e4988-5c5f-4023-bb2f-a9452618ce52",
   "bId": "78c6db04-57fc-4d21-ada7-80390f74e5c4"
  },
  {
   "a": "Jason Feldman",
   "b": "Eden Ksendzovsky",
   "team": "Premiere",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 2.8,
   "avgExpected": 1,
   "aId": "5636cdc5-7a65-4202-abbb-5999eee35ab3",
   "bId": "75496a80-8064-40ae-ba4b-36c156d70885"
  },
  {
   "a": "Chris Damato",
   "b": "Al Mancini",
   "team": "Pickle House",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 4.3,
   "avgExpected": 2.1,
   "aId": "445e89c8-a23c-440c-bd3c-7eab366bdd85",
   "bId": "51352d99-02ac-4299-abac-a688bfade22f"
  },
  {
   "a": "Pat Wilson",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 5.7,
   "avgExpected": 3.6,
   "aId": "2e77eb09-81b2-4cc7-8ed1-4cbf034705f6",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Andrew Lin",
   "b": "Nathan Malhotra",
   "team": "Allstar Pickler",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 2,
   "avgExpected": -0.1,
   "aId": "3bdfa83e-2025-4441-b347-fade413a4179",
   "bId": "98bd685a-3161-45fc-941f-3a8c9f4849cf"
  },
  {
   "a": "Luc Legaspi",
   "b": "Mike Martellacci",
   "team": "Forward",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 1.7,
   "avgExpected": -0.3,
   "aId": "4d20f87d-068f-4cce-806d-6941153e72be",
   "bId": "fe5f5565-3a59-4eb6-9857-7dcb007f4900"
  },
  {
   "a": "Cole Neimetz",
   "b": "Mike Martellacci",
   "team": "Forward",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 3,
   "avgExpected": 1.4,
   "aId": "005c1a4c-4d04-4923-baea-1a720a4082ea",
   "bId": "fe5f5565-3a59-4eb6-9857-7dcb007f4900"
  },
  {
   "a": "Charlie Wood",
   "b": "Ethan Rosen",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.8,
   "avgActual": 1.5,
   "avgExpected": -0.2,
   "aId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3",
   "bId": "dae9f061-a8d1-4c21-97b1-cf7cd9e60322"
  },
  {
   "a": "Krupesh Ray",
   "b": "Jesse Mynahan",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 3.7,
   "avgExpected": 2,
   "aId": "313be714-0a3e-4163-9a5d-eb56c17f638d",
   "bId": "66b5f8fe-1456-4ca5-ba6a-9ee4de2052cb"
  },
  {
   "a": "Jesse Mynahan",
   "b": "Iassen Christov",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 1.5,
   "avgExpected": 0.2,
   "aId": "66b5f8fe-1456-4ca5-ba6a-9ee4de2052cb",
   "bId": "f07038ef-9bd8-4959-8ffd-cc939d3488ee"
  },
  {
   "a": "Jay Rohatgi",
   "b": "Vic Nguyen",
   "team": "Pickle Place",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.7,
   "avgActual": -0.7,
   "avgExpected": -2.3,
   "aId": "f5831f41-366b-4666-b780-448fc7971ad7",
   "bId": "ff43e224-f380-42ae-ab2d-d135dc7f9905"
  },
  {
   "a": "Cole Neimetz",
   "b": "Sagar Punjabi",
   "team": "Forward",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 1.7,
   "avgExpected": 0.3,
   "aId": "005c1a4c-4d04-4923-baea-1a720a4082ea",
   "bId": "68c18c2b-7123-40f4-bf13-e795d12a7583"
  },
  {
   "a": "Jordan Demcher",
   "b": "Harvey Mitchell",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 1.3,
   "avgExpected": 0.2,
   "aId": "6d1beb10-bd5c-456f-95b5-1823752e8c62",
   "bId": "c5fa38d0-add2-462c-b3de-5b62dd4d1386"
  },
  {
   "a": "Eshan Kanetkar",
   "b": "Anuj Mehta",
   "team": "Bounce Philly",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 4.3,
   "avgExpected": 3.2,
   "aId": "0f8e4988-5c5f-4023-bb2f-a9452618ce52",
   "bId": "17ae7f68-32f9-4610-8c29-4ffcad3ff0d8"
  },
  {
   "a": "Gary White",
   "b": "Daniel Antonelli",
   "team": "Premiere",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0.5,
   "avgActual": -1.2,
   "avgExpected": -2.2,
   "aId": "9a26eab9-96be-45e1-b380-2845a0e8e668",
   "bId": "cd0eb94b-4d32-4ba9-bcdc-3fba205d90f0"
  },
  {
   "a": "Joseph Lynskey",
   "b": "Neil Ottrando",
   "team": "Premiere",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 2.3,
   "avgExpected": 1.2,
   "aId": "0e8c08b7-0e58-434b-8830-f37779f821dc",
   "bId": "4de9fd52-8910-4c2f-9aad-e2e55a0e33a1"
  },
  {
   "a": "Tusharkant Lenka",
   "b": "Dipen Bhatt",
   "team": "Pickle House",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 1,
   "avgExpected": -0.1,
   "aId": "d54e2349-4533-4eae-861d-94842e36fe5c",
   "bId": "fe8af1d3-ff62-430d-90af-32794cc7b912"
  },
  {
   "a": "Elliot Stevens",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 4.8,
   "avgExpected": 3.8,
   "aId": "3c27afe7-2382-44c1-a50d-cf7326aa325a",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Ernest Kinkel",
   "b": "Dev Patel",
   "team": "Forward",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.4,
   "avgActual": 3,
   "avgExpected": 2.1,
   "aId": "7a1c361f-c7d3-4c22-b956-97042b883e96",
   "bId": "db4a522e-d5e2-4244-b527-8ecafa929bc0"
  },
  {
   "a": "Anthony Simonetti",
   "b": "Christopher Hendrickson",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 0.3,
   "avgExpected": -0.5,
   "aId": "3a2b64a1-6eb6-41e4-92fe-8da3d95af11b",
   "bId": "7fc1ed1b-4763-49b4-a077-46a92c0df3d6"
  },
  {
   "a": "Ryan Johnson",
   "b": "Kyle Wilson",
   "team": "Home Court",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 0.5,
   "avgExpected": -0.4,
   "aId": "62677973-769a-4bbb-a645-06442c103c58",
   "bId": "b4df3298-b7ff-41ed-8453-9aa5e64a26de"
  },
  {
   "a": "Noah Goding",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.4,
   "avgActual": 5,
   "avgExpected": 4.2,
   "aId": "80138d68-a74a-4f8c-aea1-7d31e682efa8",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Xhulio Kola",
   "b": "Jake Maske",
   "team": "Montville",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.3,
   "avgActual": 4.8,
   "avgExpected": 4.3,
   "aId": "765b48a2-1800-4796-9b6e-39f78b3dfe8c",
   "bId": "dae921b5-d9da-47cb-9f22-0b6863940dd5"
  },
  {
   "a": "Luca Hendrickson",
   "b": "Kyle Korman",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.3,
   "avgActual": 1.3,
   "avgExpected": 0.7,
   "aId": "bd14255e-c654-49a4-99a1-26e02c67c7c7",
   "bId": "d61a3828-6dfc-480a-b26a-534b0fe58268"
  },
  {
   "a": "Varun Gurram",
   "b": "Ethan Rosen",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.3,
   "avgActual": -1.5,
   "avgExpected": -2.1,
   "aId": "44864b51-f901-4470-a6bd-891495ffd132",
   "bId": "dae9f061-a8d1-4c21-97b1-cf7cd9e60322"
  },
  {
   "a": "Michael Rapaglia",
   "b": "Daniel Antonelli",
   "team": "Premiere",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.2,
   "avgActual": 1.3,
   "avgExpected": 0.8,
   "aId": "0b84dcdf-2b96-4a9e-9eae-5523bf89c4f6",
   "bId": "cd0eb94b-4d32-4ba9-bcdc-3fba205d90f0"
  },
  {
   "a": "Andrew Lin",
   "b": "Abraham Telechanski",
   "team": "Allstar Pickler",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.2,
   "avgActual": -0.3,
   "avgExpected": -0.7,
   "aId": "3bdfa83e-2025-4441-b347-fade413a4179",
   "bId": "e022118e-9373-4e2a-94f6-391f4fb84a54"
  },
  {
   "a": "Eshan Kanetkar",
   "b": "Josh Knupp",
   "team": "Bounce Philly",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.1,
   "avgActual": 7.3,
   "avgExpected": 7.1,
   "aId": "0f8e4988-5c5f-4023-bb2f-a9452618ce52",
   "bId": "292c729f-c522-4f41-8208-e1caf7f94498"
  },
  {
   "a": "Nick Babinsky",
   "b": "Vaughn Mcclelland",
   "team": "Pickle House",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.1,
   "avgActual": -1.7,
   "avgExpected": -1.9,
   "aId": "9790dabb-8be3-48df-9fc4-eecb920ec98c",
   "bId": "c33f3ff1-2c81-4630-8980-64fa03a7b102"
  },
  {
   "a": "Alexander King",
   "b": "Charley Ma",
   "team": "Allstar Pickler",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 2.7,
   "avgExpected": 2.3,
   "aId": "08f3645c-2c99-4ed0-9b8b-62b9be1a97a8",
   "bId": "14c024ce-7dc7-4c38-8c17-3467871220b6"
  },
  {
   "a": "Josh Fink",
   "b": "Nick Lavalette",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0,
   "avgActual": -2,
   "avgExpected": -2.1,
   "aId": "6a70d918-9cd3-47d0-a40a-901a406452b6",
   "bId": "78166efd-32b0-4f51-b7d1-74da45ef9d50"
  },
  {
   "a": "Nicolas Ha",
   "b": "Elliott Bauer",
   "team": "Bounce Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0,
   "avgActual": 3.5,
   "avgExpected": 3.4,
   "aId": "78c6db04-57fc-4d21-ada7-80390f74e5c4",
   "bId": "eea6a616-e242-4a3c-9a46-098432e0ab91"
  },
  {
   "a": "Neil Ottrando",
   "b": "Gary White",
   "team": "Premiere",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0,
   "avgActual": 1.5,
   "avgExpected": 1.5,
   "aId": "4de9fd52-8910-4c2f-9aad-e2e55a0e33a1",
   "bId": "9a26eab9-96be-45e1-b380-2845a0e8e668"
  },
  {
   "a": "Elliot Stevens",
   "b": "Noah Goding",
   "team": "Home Court",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0,
   "avgActual": 3.5,
   "avgExpected": 3.5,
   "aId": "3c27afe7-2382-44c1-a50d-cf7326aa325a",
   "bId": "80138d68-a74a-4f8c-aea1-7d31e682efa8"
  },
  {
   "a": "Aadhar Rohila",
   "b": "Pranav Tailor",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.2,
   "avgActual": 2,
   "avgExpected": 2.4,
   "aId": "05dac392-82dc-4f06-bfea-39887b921722",
   "bId": "ca17b2c0-9b3b-47e2-b370-c53ec37675e7"
  },
  {
   "a": "Jake Anderson",
   "b": "Matthew Brigle",
   "team": "Forward",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.2,
   "avgActual": -2.5,
   "avgExpected": -2.1,
   "aId": "41e02aef-d06c-4fda-87a1-61d609cec74f",
   "bId": "6aa60ea2-e7b6-49d6-80b1-a933dd6c475c"
  },
  {
   "a": "Jb Harrington",
   "b": "Vic Nguyen",
   "team": "Pickle Place",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.2,
   "avgActual": -4.2,
   "avgExpected": -3.8,
   "aId": "73ed4fb9-ec9c-4203-952a-1a52b70ffc3e",
   "bId": "ff43e224-f380-42ae-ab2d-d135dc7f9905"
  },
  {
   "a": "Josh Knupp",
   "b": "Ethan Le",
   "team": "Bounce Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.2,
   "avgActual": 2.5,
   "avgExpected": 3,
   "aId": "292c729f-c522-4f41-8208-e1caf7f94498",
   "bId": "8bfd04ae-7aa7-4373-9302-bd7940a71ebe"
  },
  {
   "a": "Joseph Lynskey",
   "b": "Jason Feldman",
   "team": "Premiere",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.2,
   "avgActual": -0.3,
   "avgExpected": 0.1,
   "aId": "0e8c08b7-0e58-434b-8830-f37779f821dc",
   "bId": "5636cdc5-7a65-4202-abbb-5999eee35ab3"
  },
  {
   "a": "Luc Legaspi",
   "b": "Sagar Punjabi",
   "team": "Forward",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -1.2,
   "avgExpected": -0.6,
   "aId": "4d20f87d-068f-4cce-806d-6941153e72be",
   "bId": "68c18c2b-7123-40f4-bf13-e795d12a7583"
  },
  {
   "a": "Davis Kahl",
   "b": "Mike Martellacci",
   "team": "Forward",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.4,
   "avgActual": -0.2,
   "avgExpected": 0.5,
   "aId": "76b19538-3ce3-4569-b273-34c14544ce30",
   "bId": "fe5f5565-3a59-4eb6-9857-7dcb007f4900"
  },
  {
   "a": "Michael Rapaglia",
   "b": "Jason Feldman",
   "team": "Premiere",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.4,
   "avgActual": 0.3,
   "avgExpected": 1.3,
   "aId": "0b84dcdf-2b96-4a9e-9eae-5523bf89c4f6",
   "bId": "5636cdc5-7a65-4202-abbb-5999eee35ab3"
  },
  {
   "a": "Pranav Tailor",
   "b": "Jake Maske",
   "team": "Montville",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.5,
   "avgActual": 3,
   "avgExpected": 4.1,
   "aId": "ca17b2c0-9b3b-47e2-b370-c53ec37675e7",
   "bId": "dae921b5-d9da-47cb-9f22-0b6863940dd5"
  },
  {
   "a": "Luc Legaspi",
   "b": "Davis Kahl",
   "team": "Forward",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.5,
   "avgActual": -3,
   "avgExpected": -1.9,
   "aId": "4d20f87d-068f-4cce-806d-6941153e72be",
   "bId": "76b19538-3ce3-4569-b273-34c14544ce30"
  },
  {
   "a": "Jake Anderson",
   "b": "Ernest Kinkel",
   "team": "Forward",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.5,
   "avgActual": 0.3,
   "avgExpected": 1.3,
   "aId": "41e02aef-d06c-4fda-87a1-61d609cec74f",
   "bId": "7a1c361f-c7d3-4c22-b956-97042b883e96"
  },
  {
   "a": "Anuj Mehta",
   "b": "Daniel Borgia",
   "team": "Bounce Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.5,
   "avgActual": 1.8,
   "avgExpected": 2.7,
   "aId": "17ae7f68-32f9-4610-8c29-4ffcad3ff0d8",
   "bId": "ae3cd925-c856-44dd-9cf5-3a2bd343adf2"
  },
  {
   "a": "Aadhar Rohila",
   "b": "Matthew Marletta",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 2.8,
   "avgExpected": 3.9,
   "aId": "05dac392-82dc-4f06-bfea-39887b921722",
   "bId": "c3c6b787-5356-467d-8268-08e5f3cbc450"
  },
  {
   "a": "Sree Harsha Konduru",
   "b": "Eugene Yudelson",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.6,
   "avgActual": -4,
   "avgExpected": -2.6,
   "aId": "439cf2c1-044c-450c-9dcc-4fdeafbb81cd",
   "bId": "f902ef24-02e2-46ed-a636-7b347d91e387"
  },
  {
   "a": "Varun Gurram",
   "b": "Charlie Wood",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.8,
   "avgActual": 0.7,
   "avgExpected": 2.6,
   "aId": "44864b51-f901-4470-a6bd-891495ffd132",
   "bId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3"
  },
  {
   "a": "Daniel Phillips",
   "b": "Xavier Yandoli",
   "team": "Pickleball HQ",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.9,
   "avgActual": -4.3,
   "avgExpected": -2.3,
   "aId": "1ddcd805-f965-4357-9567-35920e191f8c",
   "bId": "51dd0df2-d833-4037-a26d-5da2eb3d570e"
  },
  {
   "a": "Michael Rapaglia",
   "b": "Gary White",
   "team": "Premiere",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -1.5,
   "avgExpected": 0.3,
   "aId": "0b84dcdf-2b96-4a9e-9eae-5523bf89c4f6",
   "bId": "9a26eab9-96be-45e1-b380-2845a0e8e668"
  },
  {
   "a": "Christopher Hendrickson",
   "b": "Luca Hendrickson",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1,
   "avgActual": -2,
   "avgExpected": 0.1,
   "aId": "7fc1ed1b-4763-49b4-a077-46a92c0df3d6",
   "bId": "bd14255e-c654-49a4-99a1-26e02c67c7c7"
  },
  {
   "a": "Michael Taylor",
   "b": "Ethan Le",
   "team": "Bounce Philly",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.1,
   "avgActual": -2.3,
   "avgExpected": 0.1,
   "aId": "23871699-a12b-4eb6-89cb-62fec790e3fb",
   "bId": "8bfd04ae-7aa7-4373-9302-bd7940a71ebe"
  },
  {
   "a": "Jeff Laniado",
   "b": "Iassen Christov",
   "team": "Montville",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.4,
   "avgActual": -2.7,
   "avgExpected": 0,
   "aId": "06d52e99-941a-4ced-9968-f56e6075105a",
   "bId": "f07038ef-9bd8-4959-8ffd-cc939d3488ee"
  },
  {
   "a": "Jake Anderson",
   "b": "Jon Wheel",
   "team": "Forward",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -5,
   "avgExpected": -1.8,
   "aId": "41e02aef-d06c-4fda-87a1-61d609cec74f",
   "bId": "980c2469-2017-4943-bc0d-5c49f0526f85"
  },
  {
   "a": "Kevin Bane",
   "b": "Sal Bwint",
   "team": "Pickle Place",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -11,
   "avgExpected": -7.7,
   "aId": "7d36c311-938a-48ca-b27f-f86ceeed88b5",
   "bId": "8db75058-7f84-48bc-9a6c-e15a8fa1a71e"
  }
 ],
 "matches": [
  {
   "result": "away",
   "week": 1,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Montville",
   "time": "2026-12-07T19:30:00",
   "complete": true,
   "homePoints": 492,
   "awayPoints": 668,
   "homeGW": 3,
   "awayGW": 29,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Paul Ricciardi",
      "Josh Fink"
     ],
     "a": [
      "Pranav Tailor",
      "Jake Maske"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ritesh Patel",
      "Jun Zhi Tan"
     ],
     "a": [
      "Matthew Marletta",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "John Fallone",
      "Nick Lavalette"
     ],
     "a": [
      "Krupesh Ray",
      "Jesse Mynahan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Eric Berlinger",
      "Mark Bernstein"
     ],
     "a": [
      "Iassen Christov",
      "Jeff Laniado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Ritesh Patel",
      "Nick Lavalette"
     ],
     "a": [
      "Pranav Tailor",
      "Jake Maske"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Mark Bernstein",
      "Josh Fink"
     ],
     "a": [
      "Matthew Marletta",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Corey Chen",
      "Jun Zhi Tan"
     ],
     "a": [
      "Iassen Christov",
      "Jesse Mynahan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Al Davies",
      "Paul Ricciardi"
     ],
     "a": [
      "Krupesh Ray",
      "Jeff Laniado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Eric Berlinger",
      "John Fallone"
     ],
     "a": [
      "Pranav Tailor",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Al Davies",
      "Nick Lavalette"
     ],
     "a": [
      "Krupesh Ray",
      "Jesse Mynahan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Paul Ricciardi",
      "Ritesh Patel"
     ],
     "a": [
      "Matthew Marletta",
      "Jake Maske"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Corey Chen",
      "Josh Fink"
     ],
     "a": [
      "Iassen Christov",
      "Jeff Laniado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Al Davies",
      "Corey Chen"
     ],
     "a": [
      "Pranav Tailor",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "John Fallone",
      "Mark Bernstein"
     ],
     "a": [
      "Xhulio Kola",
      "Jake Maske"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Eric Berlinger",
      "Josh Fink"
     ],
     "a": [
      "Iassen Christov",
      "Matthew Marletta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jun Zhi Tan",
      "Nick Lavalette"
     ],
     "a": [
      "Krupesh Ray",
      "Jesse Mynahan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Jun Zhi Tan",
      "Paul Ricciardi"
     ],
     "a": [
      "Pranav Tailor",
      "Jeff Laniado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Corey Chen",
      "Eric Berlinger"
     ],
     "a": [
      "Krupesh Ray",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Al Davies",
      "Mark Bernstein"
     ],
     "a": [
      "Iassen Christov",
      "Matthew Marletta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "John Fallone",
      "Ritesh Patel"
     ],
     "a": [
      "Xhulio Kola",
      "Jake Maske"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Mark Bernstein",
      "Ritesh Patel"
     ],
     "a": [
      "Pranav Tailor",
      "Jeff Laniado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Paul Ricciardi",
      "Nick Lavalette"
     ],
     "a": [
      "Krupesh Ray",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Eric Berlinger",
      "Jun Zhi Tan"
     ],
     "a": [
      "Xhulio Kola",
      "Matthew Marletta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Josh Fink",
      "John Fallone"
     ],
     "a": [
      "Iassen Christov",
      "Jesse Mynahan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Josh Fink",
      "Nick Lavalette"
     ],
     "a": [
      "Pranav Tailor",
      "Jesse Mynahan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Al Davies",
      "Jun Zhi Tan"
     ],
     "a": [
      "Jeff Laniado",
      "Matthew Marletta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Corey Chen",
      "Ritesh Patel"
     ],
     "a": [
      "Krupesh Ray",
      "Jake Maske"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Mark Bernstein",
      "Paul Ricciardi"
     ],
     "a": [
      "Xhulio Kola",
      "Iassen Christov"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Al Davies",
      "Eric Berlinger"
     ],
     "a": [
      "Pranav Tailor",
      "Jesse Mynahan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ritesh Patel",
      "Josh Fink"
     ],
     "a": [
      "Krupesh Ray",
      "Jake Maske"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "John Fallone",
      "Paul Ricciardi"
     ],
     "a": [
      "Jeff Laniado",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Corey Chen",
      "Nick Lavalette"
     ],
     "a": [
      "Xhulio Kola",
      "Matthew Marletta"
     ]
    }
   ],
   "subs": [
    "Krupesh Ray",
    "Pranav Tailor"
   ]
  },
  {
   "result": "home",
   "week": 1,
   "home": "Forward",
   "away": "Pickle Place",
   "time": "2026-12-07T19:30:00",
   "complete": true,
   "homePoints": 654,
   "awayPoints": 604,
   "homeGW": 22,
   "awayGW": 10,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jake Anderson",
      "Matthew Brigle"
     ],
     "a": [
      "Charles Evans",
      "Vincent Demarco"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Dev Patel",
      "Sagar Punjabi"
     ],
     "a": [
      "Eric Markowitz",
      "Jay Rohatgi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Ernest Kinkel",
      "Jon Wheel"
     ],
     "a": [
      "Jb Harrington",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Mike Martellacci",
      "Davis Kahl"
     ],
     "a": [
      "Matthew Berman",
      "Keith Brown"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jake Anderson",
      "Jon Wheel"
     ],
     "a": [
      "Jay Rohatgi",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Cole Neimetz",
      "Sagar Punjabi"
     ],
     "a": [
      "Vincent Demarco",
      "Matthew Berman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Dev Patel",
      "Ernest Kinkel"
     ],
     "a": [
      "Jb Harrington",
      "Keith Brown"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Luc Legaspi",
      "Mike Martellacci"
     ],
     "a": [
      "Eric Markowitz",
      "Evan Grabowski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Matthew Brigle",
      "Cole Neimetz"
     ],
     "a": [
      "Keith Brown",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Mike Martellacci",
      "Sagar Punjabi"
     ],
     "a": [
      "Charles Evans",
      "Vincent Demarco"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Davis Kahl",
      "Luc Legaspi"
     ],
     "a": [
      "Jay Rohatgi",
      "Jb Harrington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Jake Anderson",
      "Ernest Kinkel"
     ],
     "a": [
      "Evan Grabowski",
      "Matthew Berman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Luc Legaspi",
      "Sagar Punjabi"
     ],
     "a": [
      "Eric Markowitz",
      "Vincent Demarco"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jon Wheel",
      "Matthew Brigle"
     ],
     "a": [
      "Jay Rohatgi",
      "Keith Brown"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Davis Kahl",
      "Dev Patel"
     ],
     "a": [
      "Charles Evans",
      "Matthew Berman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Cole Neimetz",
      "Mike Martellacci"
     ],
     "a": [
      "Evan Grabowski",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Jake Anderson",
      "Jon Wheel"
     ],
     "a": [
      "Eric Markowitz",
      "Keith Brown"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 30,
     "as": 28,
     "h": [
      "Luc Legaspi",
      "Davis Kahl"
     ],
     "a": [
      "Jb Harrington",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Dev Patel",
      "Ernest Kinkel"
     ],
     "a": [
      "Charles Evans",
      "Jay Rohatgi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 28,
     "as": 26,
     "h": [
      "Matthew Brigle",
      "Cole Neimetz"
     ],
     "a": [
      "Evan Grabowski",
      "Matthew Berman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Matthew Brigle",
      "Jon Wheel"
     ],
     "a": [
      "Jay Rohatgi",
      "Keith Brown"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jake Anderson",
      "Ernest Kinkel"
     ],
     "a": [
      "Charles Evans",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sagar Punjabi",
      "Dev Patel"
     ],
     "a": [
      "Eric Markowitz",
      "Jb Harrington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Davis Kahl",
      "Mike Martellacci"
     ],
     "a": [
      "Evan Grabowski",
      "Vincent Demarco"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sagar Punjabi",
      "Luc Legaspi"
     ],
     "a": [
      "Eric Markowitz",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Cole Neimetz",
      "Mike Martellacci"
     ],
     "a": [
      "Vincent Demarco",
      "Matthew Berman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jake Anderson",
      "Dev Patel"
     ],
     "a": [
      "Jb Harrington",
      "Keith Brown"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ernest Kinkel",
      "Jon Wheel"
     ],
     "a": [
      "Charles Evans",
      "Evan Grabowski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jake Anderson",
      "Matthew Brigle"
     ],
     "a": [
      "Eric Markowitz",
      "Vincent Demarco"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sagar Punjabi",
      "Ernest Kinkel"
     ],
     "a": [
      "Keith Brown",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Davis Kahl",
      "Cole Neimetz"
     ],
     "a": [
      "Charles Evans",
      "Jb Harrington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Luc Legaspi",
      "Mike Martellacci"
     ],
     "a": [
      "Jay Rohatgi",
      "Matthew Berman"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 1,
   "home": "Bounce Malvern",
   "away": "Bounce Philly",
   "time": "2026-12-07T19:30:00",
   "complete": true,
   "homePoints": 632,
   "awayPoints": 624,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Chris Fratinardo",
      "Austin Gow"
     ],
     "a": [
      "Anuj Mehta",
      "John Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Brandyn Schuchart",
      "Keith Goldberg"
     ],
     "a": [
      "Josh Knupp",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 28,
     "as": 26,
     "h": [
      "Scott Bohrer",
      "Jordan Demcher"
     ],
     "a": [
      "Daniel Borgia",
      "Elliott Bauer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Raaj Singh",
      "Michael Finkelstein"
     ],
     "a": [
      "David Brandolph",
      "Michael Taylor"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 33,
     "as": 31,
     "h": [
      "Harvey Mitchell",
      "Jordan Demcher"
     ],
     "a": [
      "Nicolas Ha",
      "Elliott Bauer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anushk Gupta",
      "Austin Gow"
     ],
     "a": [
      "Eshan Kanetkar",
      "Anuj Mehta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Scott Bohrer",
      "Keith Goldberg"
     ],
     "a": [
      "Michael Taylor",
      "Ethan Le"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Brandyn Schuchart",
      "Harrison Bohrer"
     ],
     "a": [
      "Josh Knupp",
      "David Brandolph"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Harvey Mitchell",
      "Michael Finkelstein"
     ],
     "a": [
      "Elliott Bauer",
      "Daniel Borgia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Raaj Singh",
      "Jordan Demcher"
     ],
     "a": [
      "Ethan Le",
      "Michael Taylor"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Austin Gow",
      "Harrison Bohrer"
     ],
     "a": [
      "Josh Knupp",
      "John Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Chris Fratinardo",
      "Anushk Gupta"
     ],
     "a": [
      "Eshan Kanetkar",
      "Anuj Mehta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Brandyn Schuchart",
      "Michael Finkelstein"
     ],
     "a": [
      "Ethan Le",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anushk Gupta",
      "Harrison Bohrer"
     ],
     "a": [
      "Elliott Bauer",
      "John Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Chris Fratinardo",
      "Scott Bohrer"
     ],
     "a": [
      "Anuj Mehta",
      "David Brandolph"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Harvey Mitchell",
      "Keith Goldberg"
     ],
     "a": [
      "Eshan Kanetkar",
      "Josh Knupp"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Raaj Singh",
      "Harrison Bohrer"
     ],
     "a": [
      "John Price",
      "Michael Taylor"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Anushk Gupta",
      "Michael Finkelstein"
     ],
     "a": [
      "Anuj Mehta",
      "Daniel Borgia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Austin Gow",
      "Keith Goldberg"
     ],
     "a": [
      "David Brandolph",
      "Ethan Le"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Brandyn Schuchart",
      "Jordan Demcher"
     ],
     "a": [
      "Eshan Kanetkar",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Raaj Singh",
      "Harvey Mitchell"
     ],
     "a": [
      "Daniel Borgia",
      "Eshan Kanetkar"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Chris Fratinardo",
      "Harrison Bohrer"
     ],
     "a": [
      "David Brandolph",
      "Michael Taylor"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anushk Gupta",
      "Jordan Demcher"
     ],
     "a": [
      "Elliott Bauer",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Brandyn Schuchart",
      "Scott Bohrer"
     ],
     "a": [
      "Josh Knupp",
      "Ethan Le"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Austin Gow",
      "Jordan Demcher"
     ],
     "a": [
      "Daniel Borgia",
      "Eshan Kanetkar"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Harvey Mitchell",
      "Harrison Bohrer"
     ],
     "a": [
      "Anuj Mehta",
      "Michael Taylor"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Chris Fratinardo",
      "Michael Finkelstein"
     ],
     "a": [
      "Elliott Bauer",
      "John Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Raaj Singh",
      "Keith Goldberg"
     ],
     "a": [
      "Josh Knupp",
      "Ethan Le"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Chris Fratinardo",
      "Harvey Mitchell"
     ],
     "a": [
      "Daniel Borgia",
      "Anuj Mehta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Raaj Singh",
      "Scott Bohrer"
     ],
     "a": [
      "Josh Knupp",
      "John Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "Keith Goldberg"
     ],
     "a": [
      "Eshan Kanetkar",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Brandyn Schuchart",
      "Austin Gow"
     ],
     "a": [
      "Ethan Le",
      "David Brandolph"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 1,
   "home": "Pickleball HQ",
   "away": "Premiere",
   "time": "2026-12-07T19:30:00",
   "complete": true,
   "homePoints": 593,
   "awayPoints": 620,
   "homeGW": 13,
   "awayGW": 19,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Christopher Hendrickson",
      "Anthony Simonetti"
     ],
     "a": [
      "Gary White",
      "Daniel Antonelli"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Luca Hendrickson",
      "Xavier Yandoli"
     ],
     "a": [
      "Matthew Schwartz",
      "Neil Ottrando"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kyle Korman",
      "Juan Millan"
     ],
     "a": [
      "Jason Feldman",
      "Eden Ksendzovsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Daniel Phillips",
      "Jacob Rosengarten"
     ],
     "a": [
      "Matthew Friedman",
      "Michael Rapaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Christopher Hendrickson",
      "Anthony Simonetti"
     ],
     "a": [
      "Daniel Antonelli",
      "Gary White"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Luca Hendrickson",
      "Xavier Yandoli"
     ],
     "a": [
      "Eden Ksendzovsky",
      "Jason Feldman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Daniel Phillips",
      "Jacob Rosengarten"
     ],
     "a": [
      "Matthew Friedman",
      "Michael Rapaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jimmy Ramja",
      "Juan Millan"
     ],
     "a": [
      "Neil Ottrando",
      "Matthew Schwartz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Xavier Yandoli",
      "Daniel Phillips"
     ],
     "a": [
      "Gary White",
      "Michael Rapaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Luca Hendrickson",
      "Anthony Simonetti"
     ],
     "a": [
      "Joseph Lynskey",
      "Neil Ottrando"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Christopher Hendrickson",
      "Jimmy Ramja"
     ],
     "a": [
      "Jason Feldman",
      "Matthew Friedman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jacob Rosengarten",
      "Kyle Korman"
     ],
     "a": [
      "Daniel Antonelli",
      "Matthew Schwartz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Xavier Yandoli",
      "Daniel Phillips"
     ],
     "a": [
      "Gary White",
      "Michael Rapaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Jacob Rosengarten",
      "Kyle Korman"
     ],
     "a": [
      "Daniel Antonelli",
      "Neil Ottrando"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Christopher Hendrickson",
      "Jimmy Ramja"
     ],
     "a": [
      "Jason Feldman",
      "Joseph Lynskey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Luca Hendrickson",
      "Anthony Simonetti"
     ],
     "a": [
      "Eden Ksendzovsky",
      "Matthew Schwartz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Daniel Phillips",
      "Anthony Simonetti"
     ],
     "a": [
      "Gary White",
      "Neil Ottrando"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Christopher Hendrickson",
      "Luca Hendrickson"
     ],
     "a": [
      "Daniel Antonelli",
      "Michael Rapaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jimmy Ramja",
      "Xavier Yandoli"
     ],
     "a": [
      "Matthew Friedman",
      "Eden Ksendzovsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jacob Rosengarten",
      "Juan Millan"
     ],
     "a": [
      "Joseph Lynskey",
      "Matthew Schwartz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Daniel Phillips",
      "Kyle Korman"
     ],
     "a": [
      "Gary White",
      "Neil Ottrando"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Christopher Hendrickson",
      "Luca Hendrickson"
     ],
     "a": [
      "Daniel Antonelli",
      "Michael Rapaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Juan Millan",
      "Jacob Rosengarten"
     ],
     "a": [
      "Joseph Lynskey",
      "Jason Feldman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Jimmy Ramja",
      "Xavier Yandoli"
     ],
     "a": [
      "Eden Ksendzovsky",
      "Matthew Friedman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Christopher Hendrickson",
      "Xavier Yandoli"
     ],
     "a": [
      "Michael Rapaglia",
      "Jason Feldman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Luca Hendrickson",
      "Kyle Korman"
     ],
     "a": [
      "Joseph Lynskey",
      "Neil Ottrando"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Juan Millan",
      "Anthony Simonetti"
     ],
     "a": [
      "Eden Ksendzovsky",
      "Matthew Schwartz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jimmy Ramja",
      "Jacob Rosengarten"
     ],
     "a": [
      "Matthew Friedman",
      "Daniel Antonelli"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Christopher Hendrickson",
      "Daniel Phillips"
     ],
     "a": [
      "Gary White",
      "Matthew Schwartz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Juan Millan",
      "Anthony Simonetti"
     ],
     "a": [
      "Eden Ksendzovsky",
      "Neil Ottrando"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jimmy Ramja",
      "Jacob Rosengarten"
     ],
     "a": [
      "Michael Rapaglia",
      "Jason Feldman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Luca Hendrickson",
      "Kyle Korman"
     ],
     "a": [
      "Joseph Lynskey",
      "Matthew Friedman"
     ]
    }
   ],
   "subs": [
    "Matthew Friedman"
   ]
  },
  {
   "result": "home",
   "week": 1,
   "home": "Pickle House",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2026-12-07T19:30:00",
   "complete": true,
   "homePoints": 600,
   "awayPoints": 596,
   "homeGW": 17,
   "awayGW": 15,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Chris Damato",
      "Vaughn Mcclelland"
     ],
     "a": [
      "Ethan Rosen",
      "Varun Gurram"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Gage Cvijic",
      "Al Mancini"
     ],
     "a": [
      "Charlie Wood",
      "Todd Gasparre"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Christopher Venuto",
      "Dipen Bhatt"
     ],
     "a": [
      "Eugene Yudelson",
      "Joseph Mizrahi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Derek Callihan",
      "Craig Frame"
     ],
     "a": [
      "Sree Harsha Konduru",
      "Brian O'Neill"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Vaughn Mcclelland",
      "Craig Frame"
     ],
     "a": [
      "Ethan Rosen",
      "Charlie Wood"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Dipen Bhatt",
      "Chris Damato"
     ],
     "a": [
      "Todd Gasparre",
      "Tayon Hart"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Al Mancini",
      "Christopher Venuto"
     ],
     "a": [
      "Brian O'Neill",
      "Sree Harsha Konduru"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Nick Babinsky",
      "Tusharkant Lenka"
     ],
     "a": [
      "Eugene Yudelson",
      "Varun Gurram"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Tusharkant Lenka",
      "Dipen Bhatt"
     ],
     "a": [
      "Ethan Rosen",
      "Eugene Yudelson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Vaughn Mcclelland",
      "Nick Babinsky"
     ],
     "a": [
      "Charlie Wood",
      "Tayon Hart"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Al Mancini",
      "Christopher Venuto"
     ],
     "a": [
      "Todd Gasparre",
      "Brian O'Neill"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Gage Cvijic",
      "Derek Callihan"
     ],
     "a": [
      "Joseph Mizrahi",
      "Varun Gurram"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Al Mancini",
      "Dipen Bhatt"
     ],
     "a": [
      "Ethan Rosen",
      "Varun Gurram"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Chris Damato",
      "Derek Callihan"
     ],
     "a": [
      "Brian O'Neill",
      "Joseph Mizrahi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Tusharkant Lenka",
      "Gage Cvijic"
     ],
     "a": [
      "Eugene Yudelson",
      "Tayon Hart"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Craig Frame",
      "Nick Babinsky"
     ],
     "a": [
      "Charlie Wood",
      "Sree Harsha Konduru"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Derek Callihan",
      "Chris Damato"
     ],
     "a": [
      "Ethan Rosen",
      "Charlie Wood"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Craig Frame",
      "Christopher Venuto"
     ],
     "a": [
      "Todd Gasparre",
      "Eugene Yudelson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Vaughn Mcclelland",
      "Tusharkant Lenka"
     ],
     "a": [
      "Varun Gurram",
      "Joseph Mizrahi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gage Cvijic",
      "Al Mancini"
     ],
     "a": [
      "Tayon Hart",
      "Sree Harsha Konduru"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gage Cvijic",
      "Tusharkant Lenka"
     ],
     "a": [
      "Ethan Rosen",
      "Eugene Yudelson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Vaughn Mcclelland",
      "Christopher Venuto"
     ],
     "a": [
      "Charlie Wood",
      "Tayon Hart"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Dipen Bhatt",
      "Nick Babinsky"
     ],
     "a": [
      "Todd Gasparre",
      "Varun Gurram"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Derek Callihan",
      "Craig Frame"
     ],
     "a": [
      "Brian O'Neill",
      "Joseph Mizrahi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Derek Callihan",
      "Christopher Venuto"
     ],
     "a": [
      "Charlie Wood",
      "Varun Gurram"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Vaughn Mcclelland",
      "Dipen Bhatt"
     ],
     "a": [
      "Todd Gasparre",
      "Tayon Hart"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Chris Damato",
      "Nick Babinsky"
     ],
     "a": [
      "Eugene Yudelson",
      "Sree Harsha Konduru"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Craig Frame",
      "Al Mancini"
     ],
     "a": [
      "Ethan Rosen",
      "Joseph Mizrahi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Vaughn Mcclelland",
      "Nick Babinsky"
     ],
     "a": [
      "Charlie Wood",
      "Brian O'Neill"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Chris Damato",
      "Al Mancini"
     ],
     "a": [
      "Eugene Yudelson",
      "Joseph Mizrahi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Dipen Bhatt",
      "Tusharkant Lenka"
     ],
     "a": [
      "Sree Harsha Konduru",
      "Varun Gurram"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gage Cvijic",
      "Derek Callihan"
     ],
     "a": [
      "Ethan Rosen",
      "Todd Gasparre"
     ]
    }
   ],
   "subs": [
    "Varun Gurram"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Home Court",
   "away": "Allstar Pickler",
   "time": "2026-12-07T19:30:00",
   "complete": true,
   "homePoints": 596,
   "awayPoints": 611,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Austin Williams",
      "Pat Wilson"
     ],
     "a": [
      "Kevin Lo",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Elliot Stevens",
      "Noah Goding"
     ],
     "a": [
      "Abraham Telechanski",
      "Alexander King"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Kyle Wilson",
      "Matthew Carrington"
     ],
     "a": [
      "Roberto Marcillo",
      "Andrew Lin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Bryan Mccourt",
      "Ryan Johnson"
     ],
     "a": [
      "Liangjie Zhu",
      "Saif Mohamed"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Kyle Wilson",
      "Ryan Johnson"
     ],
     "a": [
      "Kevin Lo",
      "Alexander King"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Austin Williams",
      "Noah Goding"
     ],
     "a": [
      "Abraham Telechanski",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Elliot Stevens",
      "Jacob Yoo"
     ],
     "a": [
      "Liangjie Zhu",
      "Andrew Lin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Bryan Mccourt",
      "Michael Vincent"
     ],
     "a": [
      "Roberto Marcillo",
      "Saif Mohamed"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Austin Williams",
      "Bryan Mccourt"
     ],
     "a": [
      "Kevin Lo",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Matthew Carrington",
      "Pat Wilson"
     ],
     "a": [
      "Charley Ma",
      "Alexander King"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Elliot Stevens",
      "Jacob Yoo"
     ],
     "a": [
      "Abraham Telechanski",
      "Andrew Lin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kyle Wilson",
      "Noah Goding"
     ],
     "a": [
      "Liangjie Zhu",
      "Roberto Marcillo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Bryan Mccourt",
      "Ryan Johnson"
     ],
     "a": [
      "Saif Mohamed",
      "Roberto Marcillo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Pat Wilson",
      "Michael Vincent"
     ],
     "a": [
      "Abraham Telechanski",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Austin Williams",
      "Noah Goding"
     ],
     "a": [
      "Liangjie Zhu",
      "Charley Ma"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Elliot Stevens",
      "Matthew Carrington"
     ],
     "a": [
      "Alexander King",
      "Andrew Lin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kyle Wilson",
      "Ryan Johnson"
     ],
     "a": [
      "Kevin Lo",
      "Alexander King"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Matthew Carrington",
      "Michael Vincent"
     ],
     "a": [
      "Abraham Telechanski",
      "Charley Ma"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Austin Williams",
      "Elliot Stevens"
     ],
     "a": [
      "Liangjie Zhu",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jacob Yoo",
      "Pat Wilson"
     ],
     "a": [
      "Andrew Lin",
      "Saif Mohamed"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Bryan Mccourt",
      "Noah Goding"
     ],
     "a": [
      "Kevin Lo",
      "Andrew Lin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Matthew Carrington",
      "Michael Vincent"
     ],
     "a": [
      "Abraham Telechanski",
      "Alexander King"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Austin Williams",
      "Elliot Stevens"
     ],
     "a": [
      "Liangjie Zhu",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jacob Yoo",
      "Pat Wilson"
     ],
     "a": [
      "Charley Ma",
      "Saif Mohamed"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Bryan Mccourt",
      "Elliot Stevens"
     ],
     "a": [
      "Kevin Lo",
      "Liangjie Zhu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Ryan Johnson",
      "Michael Vincent"
     ],
     "a": [
      "Alexander King",
      "Charley Ma"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Austin Williams",
      "Jacob Yoo"
     ],
     "a": [
      "Andrew Lin",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kyle Wilson",
      "Noah Goding"
     ],
     "a": [
      "Abraham Telechanski",
      "Roberto Marcillo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Elliot Stevens",
      "Noah Goding"
     ],
     "a": [
      "Kevin Lo",
      "Liangjie Zhu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 28,
     "h": [
      "Jacob Yoo",
      "Ryan Johnson"
     ],
     "a": [
      "Alexander King",
      "Saif Mohamed"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Kyle Wilson",
      "Matthew Carrington"
     ],
     "a": [
      "Charley Ma",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Austin Williams",
      "Pat Wilson"
     ],
     "a": [
      "Abraham Telechanski",
      "Roberto Marcillo"
     ]
    }
   ],
   "subs": [
    "Noah Goding"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Premiere",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2026-12-14T19:00:00",
   "complete": true,
   "homePoints": 669,
   "awayPoints": 615,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Gary White",
      "Daniel Antonelli"
     ],
     "a": [
      "Charlie Wood",
      "Varun Gurram"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 27,
     "as": 29,
     "h": [
      "Nicholas Como",
      "Matthew Schwartz"
     ],
     "a": [
      "Ethan Rosen",
      "Jordan Brochin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Michael Rapaglia",
      "Chris Frangipane"
     ],
     "a": [
      "Sree Harsha Konduru",
      "Eugene Yudelson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Neil Ottrando",
      "Joseph Lynskey"
     ],
     "a": [
      "Joseph Mizrahi",
      "Abhishekh Mehra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Chris Frangipane",
      "Michael Rapaglia"
     ],
     "a": [
      "Charlie Wood",
      "Jordan Brochin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Matthew Schwartz",
      "Nicholas Como"
     ],
     "a": [
      "Ethan Rosen",
      "Varun Gurram"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Gary White",
      "Neil Ottrando"
     ],
     "a": [
      "Eugene Yudelson",
      "Abhishekh Mehra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Eden Ksendzovsky",
      "Jason Feldman"
     ],
     "a": [
      "Joseph Mizrahi",
      "Michael Alfaro"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Nicholas Como",
      "Chris Frangipane"
     ],
     "a": [
      "Charlie Wood",
      "Ethan Rosen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Gary White",
      "Neil Ottrando"
     ],
     "a": [
      "Sree Harsha Konduru",
      "Brian O'Neill"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Michael Rapaglia",
      "Daniel Antonelli"
     ],
     "a": [
      "Jordan Brochin",
      "Michael Alfaro"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Joseph Lynskey",
      "Jason Feldman"
     ],
     "a": [
      "Eugene Yudelson",
      "Steven Perillo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Gary White",
      "Michael Rapaglia"
     ],
     "a": [
      "Charlie Wood",
      "Jordan Brochin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jason Feldman",
      "Eden Ksendzovsky"
     ],
     "a": [
      "Varun Gurram",
      "Brian O'Neill"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Chris Frangipane",
      "Joseph Lynskey"
     ],
     "a": [
      "Sree Harsha Konduru",
      "Eugene Yudelson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Matthew Schwartz",
      "Daniel Antonelli"
     ],
     "a": [
      "Joseph Mizrahi",
      "Steven Perillo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Michael Rapaglia",
      "Gary White"
     ],
     "a": [
      "Charlie Wood",
      "Sree Harsha Konduru"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jason Feldman",
      "Neil Ottrando"
     ],
     "a": [
      "Ethan Rosen",
      "Varun Gurram"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Joseph Lynskey",
      "Nicholas Como"
     ],
     "a": [
      "Joseph Mizrahi",
      "Michael Alfaro"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Eden Ksendzovsky",
      "Daniel Antonelli"
     ],
     "a": [
      "Brian O'Neill",
      "Abhishekh Mehra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 30,
     "as": 32,
     "h": [
      "Gary White",
      "Daniel Antonelli"
     ],
     "a": [
      "Charlie Wood",
      "Eugene Yudelson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Chris Frangipane",
      "Eden Ksendzovsky"
     ],
     "a": [
      "Jordan Brochin",
      "Michael Alfaro"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Nicholas Como",
      "Joseph Lynskey"
     ],
     "a": [
      "Ethan Rosen",
      "Joseph Mizrahi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Matthew Schwartz",
      "Jason Feldman"
     ],
     "a": [
      "Abhishekh Mehra",
      "Steven Perillo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Neil Ottrando",
      "Nicholas Como"
     ],
     "a": [
      "Charlie Wood",
      "Varun Gurram"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Chris Frangipane",
      "Eden Ksendzovsky"
     ],
     "a": [
      "Ethan Rosen",
      "Jordan Brochin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Matthew Schwartz",
      "Joseph Lynskey"
     ],
     "a": [
      "Sree Harsha Konduru",
      "Steven Perillo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Michael Rapaglia",
      "Jason Feldman"
     ],
     "a": [
      "Brian O'Neill",
      "Abhishekh Mehra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Nicholas Como",
      "Chris Frangipane"
     ],
     "a": [
      "Charlie Wood",
      "Ethan Rosen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Gary White",
      "Matthew Schwartz"
     ],
     "a": [
      "Sree Harsha Konduru",
      "Brian O'Neill"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Neil Ottrando",
      "Eden Ksendzovsky"
     ],
     "a": [
      "Joseph Mizrahi",
      "Abhishekh Mehra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Michael Rapaglia",
      "Daniel Antonelli"
     ],
     "a": [
      "Jordan Brochin",
      "Varun Gurram"
     ]
    }
   ],
   "subs": [
    "Varun Gurram"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Pickleball HQ",
   "away": "Pickle House",
   "time": "2026-12-14T19:30:00",
   "complete": true,
   "homePoints": 636,
   "awayPoints": 627,
   "homeGW": 17,
   "awayGW": 15,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Christopher Hendrickson",
      "Luca Hendrickson"
     ],
     "a": [
      "Chris Damato",
      "Vaughn Mcclelland"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Daniel Phillips",
      "Juan Millan"
     ],
     "a": [
      "Dipen Bhatt",
      "Ryan Ciaccio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kyle Korman",
      "Xavier Yandoli"
     ],
     "a": [
      "Tusharkant Lenka",
      "Jason Van Lieu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Jimmy Ramja",
      "Anthony Simonetti"
     ],
     "a": [
      "Al Mancini",
      "Nick Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Xavier Yandoli",
      "Erik Reilly"
     ],
     "a": [
      "Tusharkant Lenka",
      "Nick Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jimmy Ramja",
      "Anthony Simonetti"
     ],
     "a": [
      "Chris Damato",
      "Al Mancini"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Daniel Phillips",
      "Juan Millan"
     ],
     "a": [
      "Vaughn Mcclelland",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Christopher Hendrickson",
      "Luca Hendrickson"
     ],
     "a": [
      "Jim Pagano",
      "Anthony Fallet"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Daniel Phillips",
      "Xavier Yandoli"
     ],
     "a": [
      "Jason Van Lieu",
      "Ryan Ciaccio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jimmy Ramja",
      "Christopher Hendrickson"
     ],
     "a": [
      "Tusharkant Lenka",
      "Anthony Fallet"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kyle Korman",
      "Anthony Simonetti"
     ],
     "a": [
      "Dipen Bhatt",
      "Al Mancini"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Luca Hendrickson",
      "Erik Reilly"
     ],
     "a": [
      "Vaughn Mcclelland",
      "Jim Pagano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kyle Korman",
      "Anthony Simonetti"
     ],
     "a": [
      "Al Mancini",
      "Ryan Ciaccio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Luca Hendrickson",
      "Juan Millan"
     ],
     "a": [
      "Chris Damato",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Christopher Hendrickson",
      "Jimmy Ramja"
     ],
     "a": [
      "Anthony Fallet",
      "Jason Van Lieu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Daniel Phillips",
      "Erik Reilly"
     ],
     "a": [
      "Nick Babinsky",
      "Jim Pagano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Erik Reilly",
      "Juan Millan"
     ],
     "a": [
      "Dipen Bhatt",
      "Jim Pagano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Christopher Hendrickson",
      "Anthony Simonetti"
     ],
     "a": [
      "Chris Damato",
      "Tusharkant Lenka"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jimmy Ramja",
      "Xavier Yandoli"
     ],
     "a": [
      "Ryan Ciaccio",
      "Nick Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Luca Hendrickson",
      "Kyle Korman"
     ],
     "a": [
      "Vaughn Mcclelland",
      "Jason Van Lieu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Christopher Hendrickson",
      "Anthony Simonetti"
     ],
     "a": [
      "Tusharkant Lenka",
      "Jim Pagano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jimmy Ramja",
      "Xavier Yandoli"
     ],
     "a": [
      "Chris Damato",
      "Ryan Ciaccio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kyle Korman",
      "Luca Hendrickson"
     ],
     "a": [
      "Vaughn Mcclelland",
      "Anthony Fallet"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Erik Reilly",
      "Daniel Phillips"
     ],
     "a": [
      "Al Mancini",
      "Jason Van Lieu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Christopher Hendrickson",
      "Xavier Yandoli"
     ],
     "a": [
      "Vaughn Mcclelland",
      "Nick Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jimmy Ramja",
      "Luca Hendrickson"
     ],
     "a": [
      "Chris Damato",
      "Jim Pagano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Juan Millan",
      "Erik Reilly"
     ],
     "a": [
      "Al Mancini",
      "Anthony Fallet"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kyle Korman",
      "Daniel Phillips"
     ],
     "a": [
      "Tusharkant Lenka",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kyle Korman",
      "Juan Millan"
     ],
     "a": [
      "Chris Damato",
      "Al Mancini"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Luca Hendrickson",
      "Jimmy Ramja"
     ],
     "a": [
      "Anthony Fallet",
      "Ryan Ciaccio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Christopher Hendrickson",
      "Daniel Phillips"
     ],
     "a": [
      "Vaughn Mcclelland",
      "Tusharkant Lenka"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 30,
     "as": 28,
     "h": [
      "Anthony Simonetti",
      "Xavier Yandoli"
     ],
     "a": [
      "Nick Babinsky",
      "Jason Van Lieu"
     ]
    }
   ],
   "subs": [
    "Anthony Fallet"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Allstar Pickler",
   "away": "Montville",
   "time": "2026-12-14T19:30:00",
   "complete": true,
   "homePoints": 613,
   "awayPoints": 616,
   "homeGW": 16,
   "awayGW": 16,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Andrew Lin",
      "Nathan Malhotra"
     ],
     "a": [
      "Matthew Marletta",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Allan Orchard",
      "Liangjie Zhu"
     ],
     "a": [
      "Pranav Tailor",
      "Jake Maske"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Alexander King",
      "Benjamin Chen"
     ],
     "a": [
      "Xhulio Kola",
      "Shalin Rawal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Joseph Fortunato",
      "Abraham Telechanski"
     ],
     "a": [
      "Iassen Christov",
      "Jeff Laniado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Andrew Lin",
      "Nathan Malhotra"
     ],
     "a": [
      "Matthew Marletta",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Allan Orchard",
      "Liangjie Zhu"
     ],
     "a": [
      "Jake Maske",
      "Pranav Tailor"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Alexander King",
      "Benjamin Chen"
     ],
     "a": [
      "Jesse Mynahan",
      "Xhulio Kola"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Joseph Fortunato",
      "Abraham Telechanski"
     ],
     "a": [
      "Shalin Rawal",
      "Ram Dr"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Abraham Telechanski",
      "Allan Orchard"
     ],
     "a": [
      "Iassen Christov",
      "Matthew Marletta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Joseph Fortunato",
      "Charley Ma"
     ],
     "a": [
      "Xhulio Kola",
      "Jake Maske"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Alexander King",
      "Nathan Malhotra"
     ],
     "a": [
      "Pranav Tailor",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Benjamin Chen",
      "Liangjie Zhu"
     ],
     "a": [
      "Ram Dr",
      "Jesse Mynahan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Abraham Telechanski",
      "Allan Orchard"
     ],
     "a": [
      "Iassen Christov",
      "Matthew Marletta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Nathan Malhotra",
      "Charley Ma"
     ],
     "a": [
      "Jake Maske",
      "Shalin Rawal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Alexander King",
      "Joseph Fortunato"
     ],
     "a": [
      "Pranav Tailor",
      "Jeff Laniado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Benjamin Chen",
      "Andrew Lin"
     ],
     "a": [
      "Jesse Mynahan",
      "Ram Dr"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Abraham Telechanski",
      "Andrew Lin"
     ],
     "a": [
      "Pranav Tailor",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Alexander King",
      "Allan Orchard"
     ],
     "a": [
      "Ram Dr",
      "Xhulio Kola"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Benjamin Chen",
      "Nathan Malhotra"
     ],
     "a": [
      "Shalin Rawal",
      "Jesse Mynahan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Charley Ma",
      "Joseph Fortunato"
     ],
     "a": [
      "Iassen Christov",
      "Jeff Laniado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Nathan Malhotra",
      "Benjamin Chen"
     ],
     "a": [
      "Matthew Marletta",
      "Shalin Rawal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Andrew Lin",
      "Abraham Telechanski"
     ],
     "a": [
      "Aadhar Rohila",
      "Jeff Laniado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Alexander King",
      "Joseph Fortunato"
     ],
     "a": [
      "Jake Maske",
      "Xhulio Kola"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Charley Ma",
      "Liangjie Zhu"
     ],
     "a": [
      "Iassen Christov",
      "Jesse Mynahan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Joseph Fortunato",
      "Nathan Malhotra"
     ],
     "a": [
      "Matthew Marletta",
      "Shalin Rawal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Alexander King",
      "Charley Ma"
     ],
     "a": [
      "Xhulio Kola",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Benjamin Chen",
      "Abraham Telechanski"
     ],
     "a": [
      "Ram Dr",
      "Jake Maske"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Andrew Lin",
      "Liangjie Zhu"
     ],
     "a": [
      "Pranav Tailor",
      "Jeff Laniado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Benjamin Chen",
      "Abraham Telechanski"
     ],
     "a": [
      "Matthew Marletta",
      "Jeff Laniado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Alexander King",
      "Liangjie Zhu"
     ],
     "a": [
      "Xhulio Kola",
      "Aadhar Rohila"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Charley Ma",
      "Andrew Lin"
     ],
     "a": [
      "Jake Maske",
      "Shalin Rawal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Nathan Malhotra",
      "Joseph Fortunato"
     ],
     "a": [
      "Iassen Christov",
      "Jesse Mynahan"
     ]
    }
   ],
   "subs": [
    "Joseph Fortunato",
    "Benjamin Chen",
    "Pranav Tailor"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Home Court",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-12-14T19:30:00",
   "complete": true,
   "homePoints": 661,
   "awayPoints": 576,
   "homeGW": 22,
   "awayGW": 10,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Jacob Yoo",
      "Nick Morrissey"
     ],
     "a": [
      "Corey Chen",
      "Nick Lavalette"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Elliot Stevens",
      "Noah Goding"
     ],
     "a": [
      "Al Davies",
      "Mark Bernstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kyle Wilson",
      "Ryan Johnson"
     ],
     "a": [
      "Eric Berlinger",
      "Ritesh Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Hany Ibrahim",
      "Pat Wilson"
     ],
     "a": [
      "Paul Ricciardi",
      "Josh Fink"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Dennis Yap",
      "Ryan Johnson"
     ],
     "a": [
      "Josh Fink",
      "Nick Lavalette"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Nick Morrissey",
      "Pat Wilson"
     ],
     "a": [
      "Al Davies",
      "Corey Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Austin Williams",
      "Noah Goding"
     ],
     "a": [
      "Eric Berlinger",
      "Jun Zhi Tan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Elliot Stevens",
      "Hany Ibrahim"
     ],
     "a": [
      "Paul Ricciardi",
      "Ritesh Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Hany Ibrahim",
      "Noah Goding"
     ],
     "a": [
      "Al Davies",
      "Nick Lavalette"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kyle Wilson",
      "Ryan Johnson"
     ],
     "a": [
      "Corey Chen",
      "Paul Ricciardi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Dennis Yap",
      "Jacob Yoo"
     ],
     "a": [
      "Eric Berlinger",
      "Josh Fink"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Austin Williams",
      "Elliot Stevens"
     ],
     "a": [
      "Jun Zhi Tan",
      "Mark Bernstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Elliot Stevens",
      "Hany Ibrahim"
     ],
     "a": [
      "Jun Zhi Tan",
      "Josh Fink"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Nick Morrissey",
      "Ryan Johnson"
     ],
     "a": [
      "Al Davies",
      "Paul Ricciardi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jacob Yoo",
      "Kyle Wilson"
     ],
     "a": [
      "Eric Berlinger",
      "Nick Lavalette"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Austin Williams",
      "Pat Wilson"
     ],
     "a": [
      "Mark Bernstein",
      "Ritesh Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Dennis Yap",
      "Kyle Wilson"
     ],
     "a": [
      "Al Davies",
      "Eric Berlinger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Austin Williams",
      "Hany Ibrahim"
     ],
     "a": [
      "Corey Chen",
      "Jun Zhi Tan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jacob Yoo",
      "Nick Morrissey"
     ],
     "a": [
      "Mark Bernstein",
      "Paul Ricciardi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Noah Goding",
      "Pat Wilson"
     ],
     "a": [
      "Ritesh Patel",
      "Josh Fink"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Austin Williams",
      "Noah Goding"
     ],
     "a": [
      "Jun Zhi Tan",
      "Nick Lavalette"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Elliot Stevens",
      "Pat Wilson"
     ],
     "a": [
      "Al Davies",
      "Ritesh Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Nick Morrissey",
      "Ryan Johnson"
     ],
     "a": [
      "Corey Chen",
      "Mark Bernstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Dennis Yap",
      "Jacob Yoo"
     ],
     "a": [
      "Eric Berlinger",
      "Paul Ricciardi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Dennis Yap",
      "Kyle Wilson"
     ],
     "a": [
      "Josh Fink",
      "Nick Lavalette"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Nick Morrissey",
      "Pat Wilson"
     ],
     "a": [
      "Corey Chen",
      "Ritesh Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 28,
     "h": [
      "Hany Ibrahim",
      "Noah Goding"
     ],
     "a": [
      "Eric Berlinger",
      "Mark Bernstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Austin Williams",
      "Elliot Stevens"
     ],
     "a": [
      "Jun Zhi Tan",
      "Paul Ricciardi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 28,
     "h": [
      "Dennis Yap",
      "Ryan Johnson"
     ],
     "a": [
      "Al Davies",
      "Josh Fink"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jacob Yoo",
      "Kyle Wilson"
     ],
     "a": [
      "Corey Chen",
      "Eric Berlinger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Austin Williams",
      "Hany Ibrahim"
     ],
     "a": [
      "Jun Zhi Tan",
      "Ritesh Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Elliot Stevens",
      "Noah Goding"
     ],
     "a": [
      "Mark Bernstein",
      "Nick Lavalette"
     ]
    }
   ],
   "subs": [
    "Hany Ibrahim",
    "Noah Goding"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Pickle Place",
   "away": "Bounce Philly",
   "time": "2026-12-14T19:30:00",
   "complete": true,
   "homePoints": 407,
   "awayPoints": 659,
   "homeGW": 2,
   "awayGW": 30,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Robert Block",
      "Vic Nguyen"
     ],
     "a": [
      "Anuj Mehta",
      "Eshan Kanetkar"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jb Harrington",
      "Kevin Bane"
     ],
     "a": [
      "Josh Knupp",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 1,
     "hs": 1,
     "as": 9,
     "h": [
      "Jay Rohatgi",
      "Jonathan Goldner"
     ],
     "a": [
      "Daniel Borgia",
      "Elliott Bauer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Matthew Berman",
      "Sal Bwint"
     ],
     "a": [
      "David Brandolph",
      "Paul Perumaly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Matthew Berman",
      "Robert Block"
     ],
     "a": [
      "Eshan Kanetkar",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jb Harrington",
      "Vic Nguyen"
     ],
     "a": [
      "Josh Knupp",
      "Ethan Le"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Jay Rohatgi",
      "Sal Bwint"
     ],
     "a": [
      "David Brandolph",
      "Paul Perumaly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Charles Evans",
      "Jeremy Workman"
     ],
     "a": [
      "Anuj Mehta",
      "Michael Taylor"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jay Rohatgi",
      "Robert Block"
     ],
     "a": [
      "Anuj Mehta",
      "Daniel Borgia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kevin Bane",
      "Matthew Berman"
     ],
     "a": [
      "Elliott Bauer",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sal Bwint",
      "Vic Nguyen"
     ],
     "a": [
      "Josh Knupp",
      "Eshan Kanetkar"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Jb Harrington",
      "Jeremy Workman"
     ],
     "a": [
      "Michael Taylor",
      "Ethan Le"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Charles Evans",
      "Robert Block"
     ],
     "a": [
      "Anuj Mehta",
      "David Brandolph"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jay Rohatgi",
      "Jeremy Workman"
     ],
     "a": [
      "Ethan Le",
      "Paul Perumaly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Kevin Bane",
      "Sal Bwint"
     ],
     "a": [
      "Elliott Bauer",
      "Josh Knupp"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jb Harrington",
      "Matthew Berman"
     ],
     "a": [
      "Michael Taylor",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jay Rohatgi",
      "Vic Nguyen"
     ],
     "a": [
      "Anuj Mehta",
      "Eshan Kanetkar"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Matthew Berman",
      "Jb Harrington"
     ],
     "a": [
      "Michael Taylor",
      "David Brandolph"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Sal Bwint",
      "Kevin Bane"
     ],
     "a": [
      "Josh Knupp",
      "Ethan Le"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Charles Evans",
      "Jeremy Workman"
     ],
     "a": [
      "Daniel Borgia",
      "Paul Perumaly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Charles Evans",
      "Kevin Bane"
     ],
     "a": [
      "Anuj Mehta",
      "David Brandolph"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Jeremy Workman",
      "Matthew Berman"
     ],
     "a": [
      "Elliott Bauer",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Jb Harrington",
      "Sal Bwint"
     ],
     "a": [
      "Daniel Borgia",
      "Paul Perumaly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Vic Nguyen",
      "Jay Rohatgi"
     ],
     "a": [
      "Eshan Kanetkar",
      "Ethan Le"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jay Rohatgi",
      "Matthew Berman"
     ],
     "a": [
      "Daniel Borgia",
      "Elliott Bauer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Kevin Bane",
      "Sal Bwint"
     ],
     "a": [
      "Josh Knupp",
      "Eshan Kanetkar"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Charles Evans",
      "Jb Harrington"
     ],
     "a": [
      "Ethan Le",
      "Paul Perumaly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Jeremy Workman",
      "Vic Nguyen"
     ],
     "a": [
      "Michael Taylor",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jay Rohatgi",
      "Jeremy Workman"
     ],
     "a": [
      "Anuj Mehta",
      "Daniel Borgia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jb Harrington",
      "Vic Nguyen"
     ],
     "a": [
      "Eshan Kanetkar",
      "Nicolas Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kevin Bane",
      "Matthew Berman"
     ],
     "a": [
      "David Brandolph",
      "Michael Taylor"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Charles Evans",
      "Sal Bwint"
     ],
     "a": [
      "Josh Knupp",
      "Elliott Bauer"
     ]
    }
   ],
   "subs": [
    "Paul Perumaly"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Forward",
   "away": "Bounce Malvern",
   "time": "2026-12-14T19:30:00",
   "complete": true,
   "homePoints": 592,
   "awayPoints": 616,
   "homeGW": 16,
   "awayGW": 16,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Davis Kahl",
      "Dev Patel"
     ],
     "a": [
      "Graham Heavenrich",
      "Jordan Demcher"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ernest Kinkel",
      "Jon Wheel"
     ],
     "a": [
      "Harvey Mitchell",
      "Matt Enz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Mike Martellacci",
      "Luc Legaspi"
     ],
     "a": [
      "Jim Darcangelo",
      "Josh Solan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Jake Anderson",
      "Matthew Brigle"
     ],
     "a": [
      "Ryan Rosen",
      "Harrison Bohrer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Davis Kahl",
      "Luc Legaspi"
     ],
     "a": [
      "Graham Heavenrich",
      "Harrison Bohrer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jake Anderson",
      "Ernest Kinkel"
     ],
     "a": [
      "Harvey Mitchell",
      "Jordan Demcher"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sagar Punjabi",
      "Jon Wheel"
     ],
     "a": [
      "Ryan Hathaway",
      "Matt Enz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Mike Martellacci",
      "Cole Neimetz"
     ],
     "a": [
      "Ryan Rosen",
      "Michael Finkelstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Jake Anderson",
      "Dev Patel"
     ],
     "a": [
      "Graham Heavenrich",
      "Harrison Bohrer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ernest Kinkel",
      "Matthew Brigle"
     ],
     "a": [
      "Harvey Mitchell",
      "Jordan Demcher"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Cole Neimetz",
      "Sagar Punjabi"
     ],
     "a": [
      "Jim Darcangelo",
      "Michael Finkelstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Davis Kahl",
      "Mike Martellacci"
     ],
     "a": [
      "Ryan Hathaway",
      "Josh Solan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Davis Kahl",
      "Dev Patel"
     ],
     "a": [
      "Harvey Mitchell",
      "Graham Heavenrich"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sagar Punjabi",
      "Luc Legaspi"
     ],
     "a": [
      "Jim Darcangelo",
      "Matt Enz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Jon Wheel",
      "Cole Neimetz"
     ],
     "a": [
      "Ryan Hathaway",
      "Jordan Demcher"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Matthew Brigle",
      "Mike Martellacci"
     ],
     "a": [
      "Ryan Rosen",
      "Josh Solan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Luc Legaspi",
      "Jon Wheel"
     ],
     "a": [
      "Jim Darcangelo",
      "Michael Finkelstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Cole Neimetz",
      "Sagar Punjabi"
     ],
     "a": [
      "Matt Enz",
      "Josh Solan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jake Anderson",
      "Dev Patel"
     ],
     "a": [
      "Ryan Hathaway",
      "Harrison Bohrer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Matthew Brigle",
      "Ernest Kinkel"
     ],
     "a": [
      "Ryan Rosen",
      "Jordan Demcher"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Davis Kahl",
      "Mike Martellacci"
     ],
     "a": [
      "Graham Heavenrich",
      "Michael Finkelstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ernest Kinkel",
      "Dev Patel"
     ],
     "a": [
      "Harvey Mitchell",
      "Josh Solan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sagar Punjabi",
      "Luc Legaspi"
     ],
     "a": [
      "Matt Enz",
      "Jordan Demcher"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jake Anderson",
      "Jon Wheel"
     ],
     "a": [
      "Ryan Rosen",
      "Harrison Bohrer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Jake Anderson",
      "Ernest Kinkel"
     ],
     "a": [
      "Harvey Mitchell",
      "Graham Heavenrich"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Cole Neimetz",
      "Davis Kahl"
     ],
     "a": [
      "Matt Enz",
      "Michael Finkelstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sagar Punjabi",
      "Jon Wheel"
     ],
     "a": [
      "Ryan Hathaway",
      "Harrison Bohrer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Matthew Brigle",
      "Mike Martellacci"
     ],
     "a": [
      "Ryan Rosen",
      "Jim Darcangelo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Davis Kahl",
      "Luc Legaspi"
     ],
     "a": [
      "Graham Heavenrich",
      "Josh Solan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Dev Patel",
      "Ernest Kinkel"
     ],
     "a": [
      "Jim Darcangelo",
      "Jordan Demcher"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Mike Martellacci",
      "Cole Neimetz"
     ],
     "a": [
      "Ryan Hathaway",
      "Michael Finkelstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Jake Anderson",
      "Matthew Brigle"
     ],
     "a": [
      "Ryan Rosen",
      "Harvey Mitchell"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": null,
   "week": 3,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Allstar Pickler",
   "time": "2026-12-21T19:00:00",
   "complete": false,
   "games": [
    {
     "t": "male",
     "h": [
      "Al Davies",
      "Ritesh Patel"
     ],
     "a": [
      "Kevin Lo",
      "Liangjie Zhu"
     ]
    },
    {
     "t": "male",
     "h": [
      "John Fallone",
      "Jun Zhi Tan"
     ],
     "a": [
      "Marc Padre",
      "Allan Orchard"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Eric Berlinger",
      "Mark Bernstein"
     ],
     "a": [
      "Andrew Lin",
      "Saif Mohamed"
     ]
    },
    {
     "t": "male",
     "h": [
      "Nick Lavalette",
      "Josh Fink"
     ],
     "a": [
      "Alexander King",
      "Roberto Marcillo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Al Davies",
      "Eric Berlinger"
     ],
     "a": [
      "Kevin Lo",
      "Liangjie Zhu"
     ]
    },
    {
     "t": "male",
     "h": [
      "Nick Lavalette",
      "Paul Ricciardi"
     ],
     "a": [
      "Marc Padre",
      "Allan Orchard"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Jun Zhi Tan",
      "Mark Bernstein"
     ],
     "a": [
      "Andrew Lin",
      "Saif Mohamed"
     ]
    },
    {
     "t": "male",
     "h": [
      "Josh Fink",
      "John Fallone"
     ],
     "a": [
      "Alexander King",
      "Roberto Marcillo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Al Davies",
      "Jun Zhi Tan"
     ],
     "a": [
      "Kevin Lo",
      "Alexander King"
     ]
    },
    {
     "t": "male",
     "h": [
      "John Fallone",
      "Paul Ricciardi"
     ],
     "a": [
      "Marc Padre",
      "Liangjie Zhu"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Mark Bernstein",
      "Ritesh Patel"
     ],
     "a": [
      "Andrew Lin",
      "Allan Orchard"
     ]
    },
    {
     "t": "male",
     "h": [
      "Eric Berlinger",
      "Nick Lavalette"
     ],
     "a": [
      "Saif Mohamed",
      "Roberto Marcillo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Al Davies",
      "Paul Ricciardi"
     ],
     "a": [
      "Kevin Lo",
      "Alexander King"
     ]
    },
    {
     "t": "male",
     "h": [
      "Eric Berlinger",
      "Ritesh Patel"
     ],
     "a": [
      "Marc Padre",
      "Liangjie Zhu"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "John Fallone",
      "Jun Zhi Tan"
     ],
     "a": [
      "Andrew Lin",
      "Allan Orchard"
     ]
    },
    {
     "t": "male",
     "h": [
      "Josh Fink",
      "Mark Bernstein"
     ],
     "a": [
      "Saif Mohamed",
      "Roberto Marcillo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Al Davies",
      "John Fallone"
     ],
     "a": [
      "Kevin Lo",
      "Andrew Lin"
     ]
    },
    {
     "t": "male",
     "h": [
      "Josh Fink",
      "Jun Zhi Tan"
     ],
     "a": [
      "Marc Padre",
      "Roberto Marcillo"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Mark Bernstein",
      "Paul Ricciardi"
     ],
     "a": [
      "Allan Orchard",
      "Liangjie Zhu"
     ]
    },
    {
     "t": "male",
     "h": [
      "Nick Lavalette",
      "Ritesh Patel"
     ],
     "a": [
      "Alexander King",
      "Saif Mohamed"
     ]
    },
    {
     "t": "male",
     "h": [
      "Eric Berlinger",
      "Mark Bernstein"
     ],
     "a": [
      "Kevin Lo",
      "Andrew Lin"
     ]
    },
    {
     "t": "male",
     "h": [
      "Al Davies",
      "Josh Fink"
     ],
     "a": [
      "Marc Padre",
      "Roberto Marcillo"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Jun Zhi Tan",
      "Nick Lavalette"
     ],
     "a": [
      "Allan Orchard",
      "Liangjie Zhu"
     ]
    },
    {
     "t": "male",
     "h": [
      "Paul Ricciardi",
      "Ritesh Patel"
     ],
     "a": [
      "Alexander King",
      "Saif Mohamed"
     ]
    },
    {
     "t": "male",
     "h": [
      "Al Davies",
      "Nick Lavalette"
     ],
     "a": [
      "Kevin Lo",
      "Allan Orchard"
     ]
    },
    {
     "t": "male",
     "h": [
      "Eric Berlinger",
      "Paul Ricciardi"
     ],
     "a": [
      "Marc Padre",
      "Alexander King"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "John Fallone",
      "Mark Bernstein"
     ],
     "a": [
      "Andrew Lin",
      "Roberto Marcillo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Josh Fink",
      "Ritesh Patel"
     ],
     "a": [
      "Saif Mohamed",
      "Liangjie Zhu"
     ]
    },
    {
     "t": "male",
     "h": [
      "Al Davies",
      "Paul Ricciardi"
     ],
     "a": [
      "Kevin Lo",
      "Allan Orchard"
     ]
    },
    {
     "t": "male",
     "h": [
      "Eric Berlinger",
      "John Fallone"
     ],
     "a": [
      "Marc Padre",
      "Alexander King"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Nick Lavalette",
      "Josh Fink"
     ],
     "a": [
      "Andrew Lin",
      "Roberto Marcillo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jun Zhi Tan",
      "Ritesh Patel"
     ],
     "a": [
      "Saif Mohamed",
      "Liangjie Zhu"
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 3,
   "home": "Bounce Malvern",
   "away": "Pickle Place",
   "time": "2026-12-21T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "male",
     "h": [
      "Ryan Rosen",
      "Austin Gow"
     ],
     "a": [
      "Jb Harrington",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Fratinardo",
      "Jordan Demcher"
     ],
     "a": [
      "Matthew Berman",
      "Evan Grabowski"
     ]
    },
    {
     "t": "male",
     "h": [
      "Raaj Singh",
      "Matt Enz"
     ],
     "a": [
      "Charles Evans",
      "Neal Pfeiffenberger"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Hathaway",
      "Anushk Gupta"
     ],
     "a": [
      "Ken Weinstein",
      "Sal Bwint"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Raaj Singh",
      "Jordan Demcher"
     ],
     "a": [
      "Vincent Demarco",
      "Matthew Berman"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Rosen",
      "Jim Darcangelo"
     ],
     "a": [
      "William Dyer",
      "Neal Pfeiffenberger"
     ],
     "aSub": [
      1,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Fratinardo",
      "Austin Gow"
     ],
     "a": [
      "Charles Evans",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "h": [
      "Matt Enz",
      "Sandro Stefanelli"
     ],
     "a": [
      "Jb Harrington",
      "Ken Weinstein"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Rosen",
      "Anushk Gupta"
     ],
     "a": [
      "William Dyer",
      "Matthew Berman"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Jim Darcangelo",
      "Austin Gow"
     ],
     "a": [
      "Charles Evans",
      "Vincent Demarco"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Fratinardo",
      "Matt Enz"
     ],
     "a": [
      "Jeremy Workman",
      "Sal Bwint"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Hathaway",
      "Sandro Stefanelli"
     ],
     "a": [
      "Evan Grabowski",
      "Neal Pfeiffenberger"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Raaj Singh",
      "Anushk Gupta"
     ],
     "a": [
      "William Dyer",
      "Vic Nguyen"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Hathaway",
      "Austin Gow"
     ],
     "a": [
      "Jb Harrington",
      "Jeremy Workman"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jim Darcangelo",
      "Sandro Stefanelli"
     ],
     "a": [
      "Matthew Berman",
      "Sal Bwint"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Fratinardo",
      "Jordan Demcher"
     ],
     "a": [
      "Evan Grabowski",
      "Ken Weinstein"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Hathaway",
      "Matt Enz"
     ],
     "a": [
      "Matthew Berman",
      "Vincent Demarco"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Rosen",
      "Sandro Stefanelli"
     ],
     "a": [
      "Charles Evans",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "h": [
      "Raaj Singh",
      "Austin Gow"
     ],
     "a": [
      "Ken Weinstein",
      "Sal Bwint"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Jim Darcangelo",
      "Anushk Gupta"
     ],
     "a": [
      "Evan Grabowski",
      "Neal Pfeiffenberger"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Raaj Singh",
      "Matt Enz"
     ],
     "a": [
      "William Dyer",
      "Vic Nguyen"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Rosen",
      "Anushk Gupta"
     ],
     "a": [
      "Charles Evans",
      "Vincent Demarco"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jim Darcangelo",
      "Jordan Demcher"
     ],
     "a": [
      "Jb Harrington",
      "Ken Weinstein"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Fratinardo",
      "Sandro Stefanelli"
     ],
     "a": [
      "Jeremy Workman",
      "Sal Bwint"
     ]
    },
    {
     "t": "male",
     "h": [
      "Anushk Gupta",
      "Austin Gow"
     ],
     "a": [
      "William Dyer",
      "Matthew Berman"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Raaj Singh",
      "Sandro Stefanelli"
     ],
     "a": [
      "Jb Harrington",
      "Jeremy Workman"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Rosen",
      "Matt Enz"
     ],
     "a": [
      "Evan Grabowski",
      "Vincent Demarco"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Hathaway",
      "Jordan Demcher"
     ],
     "a": [
      "Neal Pfeiffenberger",
      "Sal Bwint"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Fratinardo",
      "Austin Gow"
     ],
     "a": [
      "William Dyer",
      "Vincent Demarco"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Hathaway",
      "Anushk Gupta"
     ],
     "a": [
      "Jb Harrington",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Rosen",
      "Jim Darcangelo"
     ],
     "a": [
      "Jeremy Workman",
      "Ken Weinstein"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Raaj Singh",
      "Jordan Demcher"
     ],
     "a": [
      "Charles Evans",
      "Neal Pfeiffenberger"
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
   "week": 3,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Pickleball HQ",
   "time": "2026-12-21T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "male",
     "h": [
      "Eugene Yudelson",
      "Steven Perillo"
     ],
     "a": [
      "Jimmy Ramja",
      "Christopher Hendrickson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ethan Rosen",
      "Charlie Wood"
     ],
     "a": [
      "Daniel Phillips",
      "Samuel Levinson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jordan Brochin",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Kyle Korman",
      "Luca Hendrickson"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Abhishekh Mehra",
      "Sree Harsha Konduru"
     ],
     "a": [
      "Juan Millan",
      "Erik Reilly"
     ]
    },
    {
     "t": "male",
     "h": [
      "Eugene Yudelson",
      "Steven Perillo"
     ],
     "a": [
      "Jimmy Ramja",
      "Christopher Hendrickson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ethan Rosen",
      "Charlie Wood"
     ],
     "a": [
      "Daniel Phillips",
      "Samuel Levinson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jordan Brochin",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Kyle Korman",
      "Luca Hendrickson"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Abhishekh Mehra",
      "Sree Harsha Konduru"
     ],
     "a": [
      "Erik Reilly",
      "Anthony Simonetti"
     ]
    },
    {
     "t": "male",
     "h": [
      "Sree Harsha Konduru",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Christopher Hendrickson",
      "Anthony Simonetti"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Ethan Rosen",
      "Eugene Yudelson"
     ],
     "a": [
      "Daniel Phillips",
      "Jimmy Ramja"
     ]
    },
    {
     "t": "male",
     "h": [
      "Charlie Wood",
      "James Cooper"
     ],
     "a": [
      "Luca Hendrickson",
      "Samuel Levinson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jordan Brochin",
      "Abhishekh Mehra"
     ],
     "a": [
      "Kyle Korman",
      "Erik Reilly"
     ]
    },
    {
     "t": "male",
     "h": [
      "Charlie Wood",
      "James Cooper"
     ],
     "a": [
      "Christopher Hendrickson",
      "Anthony Simonetti"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jordan Brochin",
      "Abhishekh Mehra"
     ],
     "a": [
      "Daniel Phillips",
      "Jimmy Ramja"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ethan Rosen",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Luca Hendrickson",
      "Samuel Levinson"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Sree Harsha Konduru",
      "Steven Perillo"
     ],
     "a": [
      "Kyle Korman",
      "Juan Millan"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ethan Rosen",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Christopher Hendrickson",
      "Daniel Phillips"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Charlie Wood",
      "Jordan Brochin"
     ],
     "a": [
      "Anthony Simonetti",
      "Samuel Levinson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Sree Harsha Konduru",
      "Eugene Yudelson"
     ],
     "a": [
      "Luca Hendrickson",
      "Juan Millan"
     ]
    },
    {
     "t": "male",
     "h": [
      "Abhishekh Mehra",
      "Steven Perillo"
     ],
     "a": [
      "Jimmy Ramja",
      "Erik Reilly"
     ]
    },
    {
     "t": "male",
     "h": [
      "Eugene Yudelson",
      "James Cooper"
     ],
     "a": [
      "Christopher Hendrickson",
      "Daniel Phillips"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ethan Rosen",
      "Jordan Brochin"
     ],
     "a": [
      "Anthony Simonetti",
      "Kyle Korman"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ricard Benjamin Fuentes",
      "Abhishekh Mehra"
     ],
     "a": [
      "Luca Hendrickson",
      "Juan Millan"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Charlie Wood",
      "Sree Harsha Konduru"
     ],
     "a": [
      "Jimmy Ramja",
      "Samuel Levinson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Sree Harsha Konduru",
      "James Cooper"
     ],
     "a": [
      "Christopher Hendrickson",
      "Samuel Levinson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ricard Benjamin Fuentes",
      "Abhishekh Mehra"
     ],
     "a": [
      "Anthony Simonetti",
      "Erik Reilly"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Charlie Wood",
      "Jordan Brochin"
     ],
     "a": [
      "Luca Hendrickson",
      "Jimmy Ramja"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ethan Rosen",
      "Steven Perillo"
     ],
     "a": [
      "Kyle Korman",
      "Juan Millan"
     ]
    },
    {
     "t": "male",
     "h": [
      "Sree Harsha Konduru",
      "Steven Perillo"
     ],
     "a": [
      "Christopher Hendrickson",
      "Luca Hendrickson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ethan Rosen",
      "Jordan Brochin"
     ],
     "a": [
      "Anthony Simonetti",
      "Kyle Korman"
     ]
    },
    {
     "t": "male",
     "h": [
      "Charlie Wood",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Jimmy Ramja",
      "Erik Reilly"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Eugene Yudelson",
      "Abhishekh Mehra"
     ],
     "a": [
      "Daniel Phillips",
      "Juan Millan"
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 3,
   "home": "Montville",
   "away": "Home Court",
   "time": "2026-12-21T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "male",
     "h": [
      "Matthew Marletta",
      "Shalin Rawal"
     ],
     "a": [
      "Austin Williams",
      "Bryan Mccourt"
     ]
    },
    {
     "t": "male",
     "h": [
      "Aadhar Rohila",
      "Iassen Christov"
     ],
     "a": [
      "Kyle Wilson",
      "Ryan Johnson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jake Maske",
      "Abdullah Osman"
     ],
     "a": [
      "Dennis Yap",
      "Jacob Yoo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Brandon Tsang",
      "Ram Dr"
     ],
     "a": [
      "Marc Kunesch",
      "Nick Morrissey"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Shalin Rawal",
      "Jake Maske"
     ],
     "a": [
      "Austin Williams",
      "Jacob Yoo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Matthew Marletta",
      "Brandon Tsang"
     ],
     "a": [
      "Bryan Mccourt",
      "Matthew Carrington"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Iassen Christov",
      "Ram Dr"
     ],
     "a": [
      "Kyle Wilson",
      "Michael Vincent"
     ]
    },
    {
     "t": "male",
     "h": [
      "Vyas Maddukuri",
      "Aadhar Rohila"
     ],
     "a": [
      "Ryan Johnson",
      "Marc Kunesch"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Jake Maske",
      "Shalin Rawal"
     ],
     "a": [
      "Austin Williams",
      "Matthew Carrington"
     ]
    },
    {
     "t": "male",
     "h": [
      "Iassen Christov",
      "Aadhar Rohila"
     ],
     "a": [
      "Ryan Johnson",
      "Nick Morrissey"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jeff Laniado",
      "Matthew Marletta"
     ],
     "a": [
      "Kyle Wilson",
      "Dennis Yap"
     ]
    },
    {
     "t": "male",
     "h": [
      "Vyas Maddukuri",
      "Brandon Tsang"
     ],
     "a": [
      "Michael Vincent",
      "Marc Kunesch"
     ],
     "hSub": [
      1,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Matthew Marletta",
      "Iassen Christov"
     ],
     "a": [
      "Austin Williams",
      "Dennis Yap"
     ]
    },
    {
     "t": "male",
     "h": [
      "Aadhar Rohila",
      "Shalin Rawal"
     ],
     "a": [
      "Bryan Mccourt",
      "Nick Morrissey"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jeff Laniado",
      "Jake Maske"
     ],
     "a": [
      "Jacob Yoo",
      "Kyle Wilson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Abdullah Osman",
      "Vyas Maddukuri"
     ],
     "a": [
      "Matthew Carrington",
      "Michael Vincent"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Matthew Marletta",
      "Aadhar Rohila"
     ],
     "a": [
      "Austin Williams",
      "Jacob Yoo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Shalin Rawal",
      "Abdullah Osman"
     ],
     "a": [
      "Bryan Mccourt",
      "Marc Kunesch"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jake Maske",
      "Ram Dr"
     ],
     "a": [
      "Ryan Johnson",
      "Matthew Carrington"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jeff Laniado",
      "Vyas Maddukuri"
     ],
     "a": [
      "Nick Morrissey",
      "Michael Vincent"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Matthew Marletta",
      "Aadhar Rohila"
     ],
     "a": [
      "Austin Williams",
      "Marc Kunesch"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jake Maske",
      "Abdullah Osman"
     ],
     "a": [
      "Kyle Wilson",
      "Jacob Yoo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Brandon Tsang",
      "Shalin Rawal"
     ],
     "a": [
      "Bryan Mccourt",
      "Dennis Yap"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Iassen Christov",
      "Jeff Laniado"
     ],
     "a": [
      "Matthew Carrington",
      "Michael Vincent"
     ]
    },
    {
     "t": "male",
     "h": [
      "Matthew Marletta",
      "Iassen Christov"
     ],
     "a": [
      "Austin Williams",
      "Matthew Carrington"
     ]
    },
    {
     "t": "male",
     "h": [
      "Aadhar Rohila",
      "Shalin Rawal"
     ],
     "a": [
      "Ryan Johnson",
      "Nick Morrissey"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jeff Laniado",
      "Brandon Tsang"
     ],
     "a": [
      "Kyle Wilson",
      "Dennis Yap"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Ram Dr",
      "Jake Maske"
     ],
     "a": [
      "Bryan Mccourt",
      "Michael Vincent"
     ]
    },
    {
     "t": "male",
     "h": [
      "Matthew Marletta",
      "Shalin Rawal"
     ],
     "a": [
      "Austin Williams",
      "Bryan Mccourt"
     ]
    },
    {
     "t": "male",
     "h": [
      "Aadhar Rohila",
      "Jake Maske"
     ],
     "a": [
      "Kyle Wilson",
      "Ryan Johnson"
     ]
    },
    {
     "t": "male",
     "h": [
      "Iassen Christov",
      "Abdullah Osman"
     ],
     "a": [
      "Dennis Yap",
      "Jacob Yoo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ram Dr",
      "Vyas Maddukuri"
     ],
     "a": [
      "Marc Kunesch",
      "Nick Morrissey"
     ],
     "hSub": [
      0,
      1
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 3,
   "home": "Pickle House",
   "away": "Premiere",
   "time": "2026-12-21T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "male",
     "h": [
      "Tusharkant Lenka",
      "Nick Babinsky"
     ],
     "a": [
      "Chris Frangipane",
      "Michael Rapaglia"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Damato",
      "Jim Pagano"
     ],
     "a": [
      "Matthew Schwartz",
      "Gary White"
     ]
    },
    {
     "t": "male",
     "h": [
      "Derek Callihan",
      "Ryan Ciaccio"
     ],
     "a": [
      "Neil Ottrando",
      "Nicholas Como"
     ]
    },
    {
     "t": "male",
     "h": [
      "Craig Frame",
      "Christopher Venuto"
     ],
     "a": [
      "Joseph Lynskey",
      "Jason Feldman"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jason Van Lieu",
      "Craig Frame"
     ],
     "a": [
      "Nicholas Como",
      "Joseph Lynskey"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Damato",
      "Christopher Venuto"
     ],
     "a": [
      "Jason Feldman",
      "Daniel Antonelli"
     ]
    },
    {
     "t": "male",
     "h": [
      "Marc Pellicane",
      "Ryan Ciaccio"
     ],
     "a": [
      "Chris Frangipane",
      "Michael Rapaglia"
     ]
    },
    {
     "t": "male",
     "h": [
      "Nick Babinsky",
      "Derek Callihan"
     ],
     "a": [
      "Neil Ottrando",
      "Gary White"
     ]
    },
    {
     "t": "male",
     "h": [
      "Derek Callihan",
      "Jim Pagano"
     ],
     "a": [
      "Chris Frangipane",
      "Gary White"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Damato",
      "Jason Van Lieu"
     ],
     "a": [
      "Nicholas Como",
      "Matthew Schwartz"
     ]
    },
    {
     "t": "male",
     "h": [
      "Tusharkant Lenka",
      "Christopher Venuto"
     ],
     "a": [
      "Neil Ottrando",
      "Joseph Lynskey"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Ciaccio",
      "Nick Babinsky"
     ],
     "a": [
      "Daniel Antonelli",
      "Jason Feldman"
     ]
    },
    {
     "t": "male",
     "h": [
      "Derek Callihan",
      "Nick Babinsky"
     ],
     "a": [
      "Chris Frangipane",
      "Jason Feldman"
     ]
    },
    {
     "t": "male",
     "h": [
      "Craig Frame",
      "Jim Pagano"
     ],
     "a": [
      "Gary White",
      "Michael Rapaglia"
     ]
    },
    {
     "t": "male",
     "h": [
      "Tusharkant Lenka",
      "Marc Pellicane"
     ],
     "a": [
      "Neil Ottrando",
      "Joseph Lynskey"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ryan Ciaccio",
      "Jason Van Lieu"
     ],
     "a": [
      "Matthew Schwartz",
      "Daniel Antonelli"
     ]
    },
    {
     "t": "male",
     "h": [
      "Nick Babinsky",
      "Jim Pagano"
     ],
     "a": [
      "Nicholas Como",
      "Joseph Lynskey"
     ]
    },
    {
     "t": "male",
     "h": [
      "Christopher Venuto",
      "Derek Callihan"
     ],
     "a": [
      "Gary White",
      "Daniel Antonelli"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Damato",
      "Craig Frame"
     ],
     "a": [
      "Michael Rapaglia",
      "Chris Frangipane"
     ]
    },
    {
     "t": "male",
     "h": [
      "Tusharkant Lenka",
      "Marc Pellicane"
     ],
     "a": [
      "Jason Feldman",
      "Matthew Schwartz"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jim Pagano",
      "Tusharkant Lenka"
     ],
     "a": [
      "Chris Frangipane",
      "Nicholas Como"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Damato",
      "Marc Pellicane"
     ],
     "a": [
      "Joseph Lynskey",
      "Jason Feldman"
     ]
    },
    {
     "t": "male",
     "h": [
      "Craig Frame",
      "Ryan Ciaccio"
     ],
     "a": [
      "Neil Ottrando",
      "Daniel Antonelli"
     ]
    },
    {
     "t": "male",
     "h": [
      "Christopher Venuto",
      "Jason Van Lieu"
     ],
     "a": [
      "Matthew Schwartz",
      "Gary White"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Damato",
      "Christopher Venuto"
     ],
     "a": [
      "Chris Frangipane",
      "Daniel Antonelli"
     ]
    },
    {
     "t": "male",
     "h": [
      "Nick Babinsky",
      "Tusharkant Lenka"
     ],
     "a": [
      "Nicholas Como",
      "Michael Rapaglia"
     ]
    },
    {
     "t": "male",
     "h": [
      "Craig Frame",
      "Jason Van Lieu"
     ],
     "a": [
      "Matthew Schwartz",
      "Joseph Lynskey"
     ]
    },
    {
     "t": "male",
     "h": [
      "Marc Pellicane",
      "Derek Callihan"
     ],
     "a": [
      "Jason Feldman",
      "Neil Ottrando"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jason Van Lieu",
      "Ryan Ciaccio"
     ],
     "a": [
      "Chris Frangipane",
      "Nicholas Como"
     ]
    },
    {
     "t": "male",
     "h": [
      "Derek Callihan",
      "Marc Pellicane"
     ],
     "a": [
      "Gary White",
      "Michael Rapaglia"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jim Pagano",
      "Christopher Venuto"
     ],
     "a": [
      "Joseph Lynskey",
      "Jason Feldman"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Damato",
      "Tusharkant Lenka"
     ],
     "a": [
      "Matthew Schwartz",
      "Neil Ottrando"
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 3,
   "home": "Bounce Philly",
   "away": "Forward",
   "time": "2026-12-21T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "male",
     "h": [
      "David Brandolph",
      "Paul Perumaly"
     ],
     "a": [
      "Jake Anderson",
      "Dev Patel"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Nicolas Ha",
      "Daniel Borgia"
     ],
     "a": [
      "Ernest Kinkel",
      "Davis Kahl"
     ]
    },
    {
     "t": "male",
     "h": [
      "Josh Knupp",
      "Eshan Kanetkar"
     ],
     "a": [
      "Cole Neimetz",
      "Santhosh Kumar Kalipalayam Kandasamy"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Jordan Clever",
      "Brian Barenbaum"
     ],
     "a": [
      "Mike Martellacci",
      "Luc Legaspi"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "David Brandolph",
      "John Price"
     ],
     "a": [
      "Jake Anderson",
      "Cole Neimetz"
     ]
    },
    {
     "t": "male",
     "h": [
      "Josh Knupp",
      "Jordan Clever"
     ],
     "a": [
      "Dev Patel",
      "Ernest Kinkel"
     ]
    },
    {
     "t": "male",
     "h": [
      "Eshan Kanetkar",
      "Nicolas Ha"
     ],
     "a": [
      "Mike Martellacci",
      "Ryan Gerstel"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Joshua Kim",
      "Brian Barenbaum"
     ],
     "a": [
      "Luc Legaspi",
      "Jon Wheel"
     ],
     "hSub": [
      1,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Joshua Kim",
      "Paul Perumaly"
     ],
     "a": [
      "Luc Legaspi",
      "Ryan Gerstel"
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
     "t": "male",
     "h": [
      "David Brandolph",
      "Daniel Borgia"
     ],
     "a": [
      "Ernest Kinkel",
      "Cole Neimetz"
     ]
    },
    {
     "t": "male",
     "h": [
      "Josh Knupp",
      "Nicolas Ha"
     ],
     "a": [
      "Jake Anderson",
      "Santhosh Kumar Kalipalayam Kandasamy"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Eshan Kanetkar",
      "Brian Barenbaum"
     ],
     "a": [
      "Dev Patel",
      "Davis Kahl"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "David Brandolph",
      "Paul Perumaly"
     ],
     "a": [
      "Davis Kahl",
      "Santhosh Kumar Kalipalayam Kandasamy"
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
     "t": "male",
     "h": [
      "Josh Knupp",
      "John Price"
     ],
     "a": [
      "Mike Martellacci",
      "Cole Neimetz"
     ]
    },
    {
     "t": "male",
     "h": [
      "Joshua Kim",
      "Nicolas Ha"
     ],
     "a": [
      "Jon Wheel",
      "Ryan Gerstel"
     ],
     "hSub": [
      1,
      0
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Jordan Clever",
      "Daniel Borgia"
     ],
     "a": [
      "Jake Anderson",
      "Ernest Kinkel"
     ]
    },
    {
     "t": "male",
     "h": [
      "David Brandolph",
      "Brian Barenbaum"
     ],
     "a": [
      "Ryan Gerstel",
      "Cole Neimetz"
     ],
     "hSub": [
      0,
      1
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Josh Knupp",
      "John Price"
     ],
     "a": [
      "Mike Martellacci",
      "Davis Kahl"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jordan Clever",
      "Paul Perumaly"
     ],
     "a": [
      "Luc Legaspi",
      "Jon Wheel"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Nicolas Ha",
      "Eshan Kanetkar"
     ],
     "a": [
      "Santhosh Kumar Kalipalayam Kandasamy",
      "Dev Patel"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Paul Perumaly",
      "Daniel Borgia"
     ],
     "a": [
      "Jake Anderson",
      "Ernest Kinkel"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Josh Knupp",
      "Eshan Kanetkar"
     ],
     "a": [
      "Dev Patel",
      "Davis Kahl"
     ]
    },
    {
     "t": "male",
     "h": [
      "David Brandolph",
      "John Price"
     ],
     "a": [
      "Santhosh Kumar Kalipalayam Kandasamy",
      "Luc Legaspi"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Joshua Kim",
      "Brian Barenbaum"
     ],
     "a": [
      "Jon Wheel",
      "Ryan Gerstel"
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
     "t": "male",
     "h": [
      "Eshan Kanetkar",
      "Joshua Kim"
     ],
     "a": [
      "Jon Wheel",
      "Santhosh Kumar Kalipalayam Kandasamy"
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
     "t": "male",
     "h": [
      "Paul Perumaly",
      "Daniel Borgia"
     ],
     "a": [
      "Jake Anderson",
      "Cole Neimetz"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Josh Knupp",
      "Nicolas Ha"
     ],
     "a": [
      "Dev Patel",
      "Ernest Kinkel"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jordan Clever",
      "John Price"
     ],
     "a": [
      "Mike Martellacci",
      "Ryan Gerstel"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Eshan Kanetkar",
      "John Price"
     ],
     "a": [
      "Luc Legaspi",
      "Mike Martellacci"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jordan Clever",
      "Daniel Borgia"
     ],
     "a": [
      "Cole Neimetz",
      "Jon Wheel"
     ]
    },
    {
     "t": "male",
     "h": [
      "David Brandolph",
      "Brian Barenbaum"
     ],
     "a": [
      "Jake Anderson",
      "Dev Patel"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Joshua Kim",
      "Nicolas Ha"
     ],
     "a": [
      "Ernest Kinkel",
      "Davis Kahl"
     ],
     "hSub": [
      1,
      0
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 5,
   "home": "Premiere",
   "away": "Pickleball HQ",
   "time": "2027-01-04T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Pickle Place",
   "away": "Forward",
   "time": "2027-01-04T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Bounce Philly",
   "away": "Bounce Malvern",
   "time": "2027-01-04T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Pickle House",
   "time": "2027-01-04T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Montville",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2027-01-04T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Allstar Pickler",
   "away": "Home Court",
   "time": "2027-01-04T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Home Court",
   "time": "2027-01-11T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Montville",
   "away": "Allstar Pickler",
   "time": "2027-01-11T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Bounce Malvern",
   "away": "Forward",
   "time": "2027-01-11T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Premiere",
   "time": "2027-01-11T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Bounce Philly",
   "away": "Pickle Place",
   "time": "2027-01-11T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Pickle House",
   "away": "Pickleball HQ",
   "time": "2027-01-11T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Premiere",
   "away": "Pickle House",
   "time": "2027-01-18T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Pickle Place",
   "away": "Bounce Malvern",
   "time": "2027-01-18T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Pickleball HQ",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2027-01-18T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Home Court",
   "away": "Montville",
   "time": "2027-01-18T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Allstar Pickler",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2027-01-18T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Forward",
   "away": "Bounce Philly",
   "time": "2027-01-18T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Montville",
   "time": "2027-01-25T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Home Court",
   "away": "Allstar Pickler",
   "time": "2027-01-25T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Pickleball HQ",
   "away": "Premiere",
   "time": "2027-01-25T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Pickle House",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2027-01-25T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Forward",
   "away": "Pickle Place",
   "time": "2027-01-25T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Bounce Malvern",
   "away": "Bounce Philly",
   "time": "2027-01-25T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Premiere",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2027-02-01T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Home Court",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2027-02-01T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Allstar Pickler",
   "away": "Montville",
   "time": "2027-02-01T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Forward",
   "away": "Bounce Malvern",
   "time": "2027-02-01T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Pickleball HQ",
   "away": "Pickle House",
   "time": "2027-02-01T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Pickle Place",
   "away": "Bounce Philly",
   "time": "2027-02-01T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Pickle House",
   "away": "Premiere",
   "time": "2027-02-08T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Pickleball HQ",
   "time": "2027-02-08T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Montville",
   "away": "Home Court",
   "time": "2027-02-08T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Allstar Pickler",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2027-02-08T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Bounce Malvern",
   "away": "Pickle Place",
   "time": "2027-02-08T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Bounce Philly",
   "away": "Forward",
   "time": "2027-02-08T19:30:00",
   "complete": false
  }
 ],
 "playoffs": [],
 "extraPlayerIds": {
  "Franklin Yiu": "020affa0-bff4-49cb-94c0-a9eb9ba09b77",
  "Zachary Adler": "1a45849d-879b-40a2-a0df-ec262414d1c3",
  "Sergey Sprikut": "28b4b9e6-0b25-473c-8386-2876bf60efab",
  "Michael Mazzola": "2d37c246-0ab5-45ca-bb7b-c869e24452b5",
  "Umang Pathak": "30ecad69-b82a-45aa-94c5-f0f7869a0d12",
  "Alex Ortiz": "6c8439ce-73d5-4395-aa1f-29224af29b89",
  "Nicholas Lagrua": "6f1df3a0-bfc7-4d3b-a5f5-0ee9f40da488",
  "Ping Peng": "7af65ce9-d7e3-4d00-b19b-653e6d2dc8d9",
  "Rodney Sanchez": "baebeba7-cf9d-47cb-b73b-03849bc01a04",
  "Jacob Yandoli": "be9bc229-2d57-4236-a951-11a2f91a09a3",
  "Robert Theryoung": "c18d25ad-f96b-49ee-a9ec-c2cfaad26c01",
  "Jason Ilkowitz": "dcd4414c-5981-4a70-a4dc-fd943d6d5e17",
  "Andrew Martin": "e8b51e9c-3814-42e1-8413-2c1734514ea1",
  "Nicholas Brow": "fdbf0c0b-a961-47e4-abbe-5a56ad7a7bec"
 },
 "availableSubs": [
  {
   "name": "Franklin Yiu",
   "playerId": "020affa0-bff4-49cb-94c0-a9eb9ba09b77",
   "gender": "Male",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Anthony Fallet",
   "playerId": "1949e493-55f0-4373-8c61-6a266543ddbf",
   "gender": "Male",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Zachary Adler",
   "playerId": "1a45849d-879b-40a2-a0df-ec262414d1c3",
   "gender": "Male",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Joshua Kim",
   "playerId": "24c3c526-8dd1-4ed0-adcf-ca7857e8b0ec",
   "gender": "Male",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Matthew Friedman",
   "playerId": "259fc7aa-7e69-4830-87d8-b9a758ec7fda",
   "gender": "Male",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Sergey Sprikut",
   "playerId": "28b4b9e6-0b25-473c-8386-2876bf60efab",
   "gender": "Male",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Michael Mazzola",
   "playerId": "2d37c246-0ab5-45ca-bb7b-c869e24452b5",
   "gender": "Male",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Umang Pathak",
   "playerId": "30ecad69-b82a-45aa-94c5-f0f7869a0d12",
   "gender": "Male",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Krupesh Ray",
   "playerId": "313be714-0a3e-4163-9a5d-eb56c17f638d",
   "gender": "Male",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Joseph Fortunato",
   "playerId": "39de9a31-d9b0-4377-8be8-e4391ef91bbb",
   "gender": "Male",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Neal Pfeiffenberger",
   "playerId": "4248e2e1-3057-4235-9c1a-a722f13176b1",
   "gender": "Male",
   "team": "Pickle Place",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Varun Gurram",
   "playerId": "44864b51-f901-4470-a6bd-891495ffd132",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Vyas Maddukuri",
   "playerId": "4c208ee3-c374-413b-8941-b1ad278acfb5",
   "gender": "Male",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jonathan Goldner",
   "playerId": "5142be9e-adb4-4f40-8632-1f6daa6d824b",
   "gender": "Male",
   "team": "Pickle Place",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Hany Ibrahim",
   "playerId": "5b439439-36f5-421f-afaa-5d8b1a547954",
   "gender": "Male",
   "team": "Home Court",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Ricard Benjamin Fuentes",
   "playerId": "6162bdd8-43b3-411d-985f-8cdd4f0a4453",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Alex Ortiz",
   "playerId": "6c8439ce-73d5-4395-aa1f-29224af29b89",
   "gender": "Male",
   "team": "Pickle Place",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Nicholas Lagrua",
   "playerId": "6f1df3a0-bfc7-4d3b-a5f5-0ee9f40da488",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Benjamin Chen",
   "playerId": "7aa9641d-af0f-4a83-b662-4d43a7f6cfe2",
   "gender": "Male",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Ping Peng",
   "playerId": "7af65ce9-d7e3-4d00-b19b-653e6d2dc8d9",
   "gender": "Male",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Noah Goding",
   "playerId": "80138d68-a74a-4f8c-aea1-7d31e682efa8",
   "gender": "Male",
   "team": "Home Court",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Paul Perumaly",
   "playerId": "9d9eff5c-bb8e-47b7-b1e6-7e4c7055bb8b",
   "gender": "Male",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Marc Padre",
   "playerId": "a131a707-f20e-4838-9dcf-7cecb40c2705",
   "gender": "Male",
   "team": "Allstar Pickler",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "William Dyer",
   "playerId": "b1bae185-5290-437c-a0ff-fb21dda3275b",
   "gender": "Male",
   "team": "Pickle Place",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Brian Barenbaum",
   "playerId": "b95f46c6-d374-4e13-a57b-abd171b1c847",
   "gender": "Male",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Rodney Sanchez",
   "playerId": "baebeba7-cf9d-47cb-b73b-03849bc01a04",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jacob Yandoli",
   "playerId": "be9bc229-2d57-4236-a951-11a2f91a09a3",
   "gender": "Male",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Santhosh Kumar Kalipalayam Kandasamy",
   "playerId": "c04784f5-f05c-4f1e-8e1d-5fbbed7a09a9",
   "gender": "Male",
   "team": "Forward",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Robert Theryoung",
   "playerId": "c18d25ad-f96b-49ee-a9ec-c2cfaad26c01",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Brandon Tsang",
   "playerId": "c80b5964-35f3-46b9-a0fa-9c3c9c673161",
   "gender": "Male",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Pranav Tailor",
   "playerId": "ca17b2c0-9b3b-47e2-b370-c53ec37675e7",
   "gender": "Male",
   "team": "Montville",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Ken Weinstein",
   "playerId": "d07bda42-9d33-4c03-a7f3-a8a468083bdd",
   "gender": "Male",
   "team": "Pickle Place",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jason Ilkowitz",
   "playerId": "dcd4414c-5981-4a70-a4dc-fd943d6d5e17",
   "gender": "Male",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Ryan Gerstel",
   "playerId": "de47e045-80e3-4209-a32e-d1c8a6de083b",
   "gender": "Male",
   "team": "Forward",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Andrew Martin",
   "playerId": "e8b51e9c-3814-42e1-8413-2c1734514ea1",
   "gender": "Male",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Nicholas Brow",
   "playerId": "fdbf0c0b-a961-47e4-abbe-5a56ad7a7bec",
   "gender": "Male",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  }
 ],
 "meta": {
  "matchesPlayed": 12,
  "provisionalMatches": 0,
  "weeks": "1-2",
  "totalPlayers": 166,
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
  "divisionSlug": "022234f5",
  "hasPlayoffs": false,
  "typicalDay": "Mondays",
  "ratingStart": {
   "from": {
    "slug": "2026-fall",
    "label": "Fall 2026"
   },
   "dupr": true
  },
  "detailFile": "compiled/detail-022234f5.js",
  "clubName": "",
  "divisionName": "4.0 Mens",
  "leagueType": "travel",
  "seasonSlug": "2026-winter",
  "seasonLabel": "Winter 2026",
  "seasonStatus": "current",
  "singleGender": "Male",
  "podCount": 3,
  "podNames": [
   "North",
   "Central",
   "South"
  ],
  "podSource": "api",
  "reportedPods": [
   "Central",
   "North",
   "South"
  ]
 }
};
  DATA.meta.asOf = "2026-12-21T01:06:59.770Z";
  window.DATA = DATA;
  window.CPL_DATASETS = window.CPL_DATASETS || {};
  window.CPL_DATASETS["022234f5"] = DATA;
})();
