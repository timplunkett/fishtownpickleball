(function () {
  const DATA = {
 "players": [
  {
   "name": "Chris Frangipane",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 15,
   "losses": 0,
   "pointsWon": 315,
   "totalPointsAgainst": 224,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 15,
   "genderLosses": 0,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 91,
   "ppg": 21,
   "leagueRank": 1,
   "rating": 4.8,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.5,
   "playerId": "e8bb81fd-869a-459d-8108-b9ac6bc1b84d",
   "ratingStart": 2.7
  },
  {
   "name": "Raaj Singh",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 13,
   "losses": 0,
   "pointsWon": 273,
   "totalPointsAgainst": 194,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 0,
   "clutchWins": 4,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 79,
   "ppg": 21,
   "leagueRank": 2,
   "rating": 3.9,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.3,
   "playerId": "accc50ff-13a1-4349-9c6f-b725f2486931",
   "ratingStart": 1.6
  },
  {
   "name": "Marc Padre",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 8,
   "losses": 0,
   "pointsWon": 168,
   "totalPointsAgainst": 125,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 0,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 43,
   "ppg": 21,
   "leagueRank": 3,
   "rating": 1.1,
   "ratingGames": 8,
   "confidence": 45,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -1.8,
   "playerId": "a131a707-f20e-4838-9dcf-7cecb40c2705",
   "ratingStart": 0.2
  },
  {
   "name": "Brian Barenbaum",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 92,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 34,
   "ppg": 21,
   "leagueRank": 7,
   "rating": 1.6,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": -0.6,
   "playerId": "b95f46c6-d374-4e13-a57b-abd171b1c847",
   "ratingStart": 0.6
  },
  {
   "name": "Ryan Rosen",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 13,
   "losses": 1,
   "pointsWon": 285,
   "totalPointsAgainst": 228,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 1,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 92.9,
   "diff": 57,
   "ppg": 20.4,
   "leagueRank": 8,
   "rating": 1.9,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -1,
   "playerId": "97f2b250-2030-4296-be61-63cffb17043b",
   "ratingStart": 2
  },
  {
   "name": "Austin Gow",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 12,
   "losses": 1,
   "pointsWon": 266,
   "totalPointsAgainst": 206,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 92.3,
   "diff": 60,
   "ppg": 20.5,
   "leagueRank": 5,
   "rating": 2.9,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.1,
   "playerId": "0e577096-0b13-441d-b087-cc49cb55cfe2",
   "ratingStart": 2.3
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
   "leagueRank": 4,
   "rating": 3.6,
   "ratingGames": 8,
   "confidence": 45,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 1,
   "playerId": "39de9a31-d9b0-4377-8be8-e4391ef91bbb",
   "ratingStart": 2.1
  },
  {
   "name": "Matthew Marletta",
   "gender": "Male",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 23,
   "wins": 20,
   "losses": 3,
   "pointsWon": 469,
   "totalPointsAgainst": 378,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 20,
   "genderLosses": 3,
   "clutchWins": 7,
   "clutchLosses": 1,
   "winPct": 87,
   "diff": 91,
   "ppg": 20.4,
   "leagueRank": 11,
   "rating": 3,
   "ratingGames": 23,
   "confidence": 67,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.4,
   "playerId": "c3c6b787-5356-467d-8268-08e5f3cbc450",
   "ratingStart": 1.6
  },
  {
   "name": "Josh Knupp",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 21,
   "wins": 18,
   "losses": 3,
   "pointsWon": 431,
   "totalPointsAgainst": 299,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 18,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 85.7,
   "diff": 132,
   "ppg": 20.5,
   "leagueRank": 6,
   "rating": 4.2,
   "ratingGames": 21,
   "confidence": 65,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -0.2,
   "playerId": "292c729f-c522-4f41-8208-e1caf7f94498",
   "ratingStart": 2.1
  },
  {
   "name": "David Brandolph",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 16,
   "losses": 3,
   "pointsWon": 389,
   "totalPointsAgainst": 288,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 16,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 84.2,
   "diff": 101,
   "ppg": 20.5,
   "leagueRank": 9,
   "rating": 2.7,
   "ratingGames": 19,
   "confidence": 64,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.3,
   "playerId": "be10853a-1f2c-4b56-8fd7-902ddc686401",
   "ratingStart": 0.3
  },
  {
   "name": "Paul Perumaly",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 10,
   "losses": 2,
   "pointsWon": 241,
   "totalPointsAgainst": 166,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 75,
   "ppg": 20.1,
   "leagueRank": 12,
   "rating": 1.1,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -1.2,
   "playerId": "9d9eff5c-bb8e-47b7-b1e6-7e4c7055bb8b",
   "ratingStart": -0.8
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
   "leagueRank": 10,
   "rating": 1.8,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": -0.2,
   "playerId": "765b48a2-1800-4796-9b6e-39f78b3dfe8c",
   "ratingStart": 0.6
  },
  {
   "name": "Jordan Clever",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 124,
   "totalPointsAgainst": 100,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 24,
   "ppg": 20.7,
   "leagueRank": 23,
   "rating": 1.1,
   "ratingGames": 6,
   "confidence": 39,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -0.3,
   "playerId": "d64db065-87c9-4e7f-989b-6f0ec53240c9",
   "ratingStart": 0.4
  },
  {
   "name": "Joshua Kim",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 117,
   "totalPointsAgainst": 93,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 24,
   "ppg": 19.5,
   "leagueRank": 30,
   "rating": 0,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 2,
   "strengthOfOpponents": -0.7,
   "playerId": "24c3c526-8dd1-4ed0-adcf-ca7857e8b0ec",
   "ratingStart": -0.4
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
   "leagueRank": 27,
   "rating": 0.7,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.4,
   "playerId": "4572bf15-1066-42b7-ae74-94d6175b1b96",
   "ratingStart": -0.2
  },
  {
   "name": "Eshan Kanetkar",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 17,
   "losses": 4,
   "pointsWon": 426,
   "totalPointsAgainst": 321,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 17,
   "genderLosses": 4,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 81,
   "diff": 105,
   "ppg": 20.3,
   "leagueRank": 14,
   "rating": 2.2,
   "ratingGames": 21,
   "confidence": 66,
   "strengthOfPartners": 2.3,
   "strengthOfOpponents": 0,
   "playerId": "0f8e4988-5c5f-4023-bb2f-a9452618ce52",
   "ratingStart": 1.2
  },
  {
   "name": "Nicolas Ha",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 16,
   "losses": 4,
   "pointsWon": 407,
   "totalPointsAgainst": 289,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 16,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 80,
   "diff": 118,
   "ppg": 20.4,
   "leagueRank": 13,
   "rating": 2.6,
   "ratingGames": 20,
   "confidence": 64,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": -0.3,
   "playerId": "78c6db04-57fc-4d21-ada7-80390f74e5c4",
   "ratingStart": 0.2
  },
  {
   "name": "Abdullah Osman",
   "gender": "Male",
   "team": "Montville",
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
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 80,
   "diff": 17,
   "ppg": 20.6,
   "leagueRank": 45,
   "rating": -0.2,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -0.9,
   "playerId": "c8f3b265-67a8-412c-84f5-aee92a913aac",
   "ratingStart": -0.4
  },
  {
   "name": "Vyas Maddukuri",
   "gender": "Male",
   "team": "Montville",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 103,
   "totalPointsAgainst": 88,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 80,
   "diff": 15,
   "ppg": 20.6,
   "leagueRank": 52,
   "rating": -2,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -2.1,
   "playerId": "4c208ee3-c374-413b-8941-b1ad278acfb5",
   "ratingStart": -2.6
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
   "rating": 1.3,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.3,
   "playerId": "80138d68-a74a-4f8c-aea1-7d31e682efa8",
   "ratingStart": 0.6
  },
  {
   "name": "Nicholas Como",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 288,
   "totalPointsAgainst": 245,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 78.6,
   "diff": 43,
   "ppg": 20.6,
   "leagueRank": 17,
   "rating": 1.7,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.1,
   "playerId": "a286a593-65d0-4119-a211-3cd57bba652a",
   "ratingStart": 2.4
  },
  {
   "name": "Jake Maske",
   "gender": "Male",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 22,
   "wins": 17,
   "losses": 5,
   "pointsWon": 448,
   "totalPointsAgainst": 340,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 17,
   "genderLosses": 5,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 77.3,
   "diff": 108,
   "ppg": 20.4,
   "leagueRank": 15,
   "rating": 2.5,
   "ratingGames": 22,
   "confidence": 66,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.5,
   "playerId": "dae921b5-d9da-47cb-9f22-0b6863940dd5",
   "ratingStart": 1.3
  },
  {
   "name": "Aadhar Rohila",
   "gender": "Male",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 22,
   "wins": 17,
   "losses": 5,
   "pointsWon": 437,
   "totalPointsAgainst": 349,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 17,
   "genderLosses": 5,
   "clutchWins": 6,
   "clutchLosses": 2,
   "winPct": 77.3,
   "diff": 88,
   "ppg": 19.9,
   "leagueRank": 18,
   "rating": 1.8,
   "ratingGames": 22,
   "confidence": 66,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -0.3,
   "playerId": "05dac392-82dc-4f06-bfea-39887b921722",
   "ratingStart": 1.2
  },
  {
   "name": "Anushk Gupta",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 10,
   "losses": 3,
   "pointsWon": 263,
   "totalPointsAgainst": 238,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 76.9,
   "diff": 25,
   "ppg": 20.2,
   "leagueRank": 25,
   "rating": 1.3,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0,
   "playerId": "1a851b17-0445-4807-b476-575fd261f774",
   "ratingStart": 1.7
  },
  {
   "name": "Iassen Christov",
   "gender": "Male",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 15,
   "losses": 5,
   "pointsWon": 390,
   "totalPointsAgainst": 333,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 15,
   "genderLosses": 5,
   "clutchWins": 5,
   "clutchLosses": 2,
   "winPct": 75,
   "diff": 57,
   "ppg": 19.5,
   "leagueRank": 26,
   "rating": 1.5,
   "ratingGames": 20,
   "confidence": 64,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.3,
   "playerId": "f07038ef-9bd8-4959-8ffd-cc939d3488ee",
   "ratingStart": 1.2
  },
  {
   "name": "Chris Fratinardo",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 9,
   "losses": 3,
   "pointsWon": 239,
   "totalPointsAgainst": 196,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 75,
   "diff": 43,
   "ppg": 19.9,
   "leagueRank": 21,
   "rating": 1.6,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.3,
   "playerId": "99779531-e32b-47d5-b580-171a74844d91",
   "ratingStart": 0.8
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
   "rating": 0.4,
   "ratingGames": 8,
   "confidence": 44,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -1.5,
   "playerId": "313be714-0a3e-4163-9a5d-eb56c17f638d",
   "ratingStart": -0.1
  },
  {
   "name": "Shalin Rawal",
   "gender": "Male",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 11,
   "losses": 4,
   "pointsWon": 302,
   "totalPointsAgainst": 262,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 4,
   "clutchWins": 7,
   "clutchLosses": 2,
   "winPct": 73.3,
   "diff": 40,
   "ppg": 20.1,
   "leagueRank": 24,
   "rating": 2.3,
   "ratingGames": 15,
   "confidence": 58,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 1.1,
   "playerId": "08530d21-2dc5-4f71-9d49-9191ec192860",
   "ratingStart": 0.8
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
   "rating": 2.2,
   "ratingGames": 14,
   "confidence": 55,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0,
   "playerId": "17ae7f68-32f9-4610-8c29-4ffcad3ff0d8",
   "ratingStart": 1
  },
  {
   "name": "Abhishekh Mehra",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 10,
   "losses": 4,
   "pointsWon": 281,
   "totalPointsAgainst": 239,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 71.4,
   "diff": 42,
   "ppg": 20.1,
   "leagueRank": 22,
   "rating": 1.4,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.2,
   "playerId": "6e92db16-8465-411e-bc3f-935badc74f47",
   "ratingStart": -0.2
  },
  {
   "name": "Samuel Levinson",
   "gender": "Male",
   "team": "Pickleball HQ",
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
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 23,
   "ppg": 19.9,
   "leagueRank": 36,
   "rating": 2.4,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.7,
   "playerId": "e3d7c7c2-6222-4f4d-b6b3-37931f24274b",
   "ratingStart": 0.5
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
   "leagueRank": 46,
   "rating": -0.9,
   "ratingGames": 7,
   "confidence": 43,
   "strengthOfPartners": 2,
   "strengthOfOpponents": -1.2,
   "playerId": "5b439439-36f5-421f-afaa-5d8b1a547954",
   "ratingStart": 0.1
  },
  {
   "name": "Matthew Schwartz",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 14,
   "losses": 6,
   "pointsWon": 388,
   "totalPointsAgainst": 362,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 14,
   "genderLosses": 6,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 70,
   "diff": 26,
   "ppg": 19.4,
   "leagueRank": 34,
   "rating": 0.8,
   "ratingGames": 20,
   "confidence": 66,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.1,
   "playerId": "a432d3e0-17c2-4741-a4b2-7f72b7a81a5f",
   "ratingStart": -0.8
  },
  {
   "name": "Jordan Demcher",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 13,
   "losses": 6,
   "pointsWon": 368,
   "totalPointsAgainst": 330,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 6,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 68.4,
   "diff": 38,
   "ppg": 19.4,
   "leagueRank": 35,
   "rating": 0.2,
   "ratingGames": 19,
   "confidence": 65,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.3,
   "playerId": "6d1beb10-bd5c-456f-95b5-1823752e8c62",
   "ratingStart": 0.4
  },
  {
   "name": "Michael Rapaglia",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 14,
   "losses": 7,
   "pointsWon": 419,
   "totalPointsAgainst": 359,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 14,
   "genderLosses": 7,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 66.7,
   "diff": 60,
   "ppg": 20,
   "leagueRank": 28,
   "rating": 2.4,
   "ratingGames": 21,
   "confidence": 65,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.4,
   "playerId": "0b84dcdf-2b96-4a9e-9eae-5523bf89c4f6",
   "ratingStart": 1.7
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
   "leagueRank": 29,
   "rating": 1.8,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0,
   "playerId": "3c27afe7-2382-44c1-a50d-cf7326aa325a",
   "ratingStart": 1.5
  },
  {
   "name": "Christopher Hendrickson",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 24,
   "wins": 16,
   "losses": 8,
   "pointsWon": 481,
   "totalPointsAgainst": 448,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 16,
   "genderLosses": 8,
   "clutchWins": 8,
   "clutchLosses": 5,
   "winPct": 66.7,
   "diff": 33,
   "ppg": 20,
   "leagueRank": 33,
   "rating": 1.7,
   "ratingGames": 24,
   "confidence": 67,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.3,
   "playerId": "7fc1ed1b-4763-49b4-a077-46a92c0df3d6",
   "ratingStart": 1.4
  },
  {
   "name": "Jordan Brochin",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 10,
   "losses": 5,
   "pointsWon": 286,
   "totalPointsAgainst": 258,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 28,
   "ppg": 19.1,
   "leagueRank": 32,
   "rating": 2.4,
   "ratingGames": 15,
   "confidence": 58,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 1,
   "playerId": "a4176c65-8252-4eee-b2cb-28b8b7f1f036",
   "ratingStart": 0.3
  },
  {
   "name": "Jim Darcangelo",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 8,
   "losses": 4,
   "pointsWon": 233,
   "totalPointsAgainst": 210,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 23,
   "ppg": 19.4,
   "leagueRank": 40,
   "rating": -0.2,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -1.1,
   "playerId": "0530512b-466d-4ff7-9e89-7961b4a63110",
   "ratingStart": 0.7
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
   "leagueRank": 63,
   "rating": 0.9,
   "ratingGames": 6,
   "confidence": 39,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.3,
   "playerId": "286a6155-78be-44df-ab99-7c2145620efd",
   "ratingStart": 0.7
  },
  {
   "name": "Sandro Stefanelli",
   "gender": "Male",
   "team": "Bounce Malvern",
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
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 6,
   "ppg": 19.3,
   "leagueRank": 84,
   "rating": -2.2,
   "ratingGames": 6,
   "confidence": 39,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -2,
   "playerId": "1872d8d8-f958-4747-af3a-443d5f88a1c3",
   "ratingStart": -1
  },
  {
   "name": "Marc Pellicane",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 112,
   "totalPointsAgainst": 115,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": -3,
   "ppg": 18.7,
   "leagueRank": 73,
   "rating": 0.7,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 1,
   "playerId": "1c13f01f-aeb7-45db-9faf-a6567d22bb81",
   "ratingStart": 1
  },
  {
   "name": "Jimmy Ramja",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 23,
   "wins": 15,
   "losses": 8,
   "pointsWon": 441,
   "totalPointsAgainst": 412,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 15,
   "genderLosses": 8,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 65.2,
   "diff": 29,
   "ppg": 19.2,
   "leagueRank": 39,
   "rating": 1.5,
   "ratingGames": 23,
   "confidence": 68,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.5,
   "playerId": "ade57877-7c11-4a46-88bf-789a50906901",
   "ratingStart": -0.6
  },
  {
   "name": "Daniel Borgia",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 17,
   "wins": 11,
   "losses": 6,
   "pointsWon": 339,
   "totalPointsAgainst": 281,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 5,
   "winPct": 64.7,
   "diff": 58,
   "ppg": 19.9,
   "leagueRank": 31,
   "rating": 1.4,
   "ratingGames": 17,
   "confidence": 60,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 0,
   "playerId": "ae3cd925-c856-44dd-9cf5-3a2bd343adf2",
   "ratingStart": 0.4
  },
  {
   "name": "Alexander King",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 24,
   "wins": 15,
   "losses": 9,
   "pointsWon": 460,
   "totalPointsAgainst": 425,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 15,
   "genderLosses": 9,
   "clutchWins": 5,
   "clutchLosses": 4,
   "winPct": 62.5,
   "diff": 35,
   "ppg": 19.2,
   "leagueRank": 42,
   "rating": 0.5,
   "ratingGames": 24,
   "confidence": 68,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -0.6,
   "playerId": "08f3645c-2c99-4ed0-9b8b-62b9be1a97a8",
   "ratingStart": 0.5
  },
  {
   "name": "Ricard Benjamin Fuentes",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 157,
   "totalPointsAgainst": 149,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 62.5,
   "diff": 8,
   "ppg": 19.6,
   "leagueRank": 44,
   "rating": 0,
   "ratingGames": 8,
   "confidence": 46,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.2,
   "playerId": "6162bdd8-43b3-411d-985f-8cdd4f0a4453",
   "ratingStart": -0.1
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
   "leagueRank": 43,
   "rating": -0.2,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.3,
   "playerId": "75496a80-8064-40ae-ba4b-36c156d70885",
   "ratingStart": -1.5
  },
  {
   "name": "Allan Orchard",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 8,
   "losses": 5,
   "pointsWon": 245,
   "totalPointsAgainst": 235,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 61.5,
   "diff": 10,
   "ppg": 18.8,
   "leagueRank": 55,
   "rating": -0.5,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.3,
   "playerId": "4f34c672-f457-467f-98d8-7d5d6c8add16",
   "ratingStart": -0.6
  },
  {
   "name": "Austin Williams",
   "gender": "Male",
   "team": "Home Court",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 23,
   "wins": 14,
   "losses": 9,
   "pointsWon": 450,
   "totalPointsAgainst": 395,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 14,
   "genderLosses": 9,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 60.9,
   "diff": 55,
   "ppg": 19.6,
   "leagueRank": 37,
   "rating": 4.3,
   "ratingGames": 23,
   "confidence": 65,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 1.1,
   "playerId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9",
   "ratingStart": 3
  },
  {
   "name": "Joseph Lynskey",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 12,
   "losses": 8,
   "pointsWon": 382,
   "totalPointsAgainst": 357,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 60,
   "diff": 25,
   "ppg": 19.1,
   "leagueRank": 50,
   "rating": 0.1,
   "ratingGames": 20,
   "confidence": 64,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.1,
   "playerId": "0e8c08b7-0e58-434b-8830-f37779f821dc",
   "ratingStart": -0.2
  },
  {
   "name": "Ram Dr",
   "gender": "Male",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 6,
   "losses": 4,
   "pointsWon": 187,
   "totalPointsAgainst": 175,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 60,
   "diff": 12,
   "ppg": 18.7,
   "leagueRank": 57,
   "rating": -1.1,
   "ratingGames": 10,
   "confidence": 50,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.7,
   "playerId": "93280d5d-b0c8-49cd-94fe-0350f3e2dac5",
   "ratingStart": -1
  },
  {
   "name": "Brandon Tsang",
   "gender": "Male",
   "team": "Montville",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 96,
   "totalPointsAgainst": 87,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 60,
   "diff": 9,
   "ppg": 19.2,
   "leagueRank": 102,
   "rating": -0.7,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -1.2,
   "playerId": "c80b5964-35f3-46b9-a0fa-9c3c9c673161",
   "ratingStart": -0.6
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
   "leagueRank": 93,
   "rating": 1.6,
   "ratingGames": 5,
   "confidence": 35,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 1.4,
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
   "leagueRank": 38,
   "rating": 1,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 0,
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
   "confidence": 55,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.2,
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
   "leagueRank": 59,
   "rating": -1.1,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -0.8,
   "playerId": "2e77eb09-81b2-4cc7-8ed1-4cbf034705f6",
   "ratingStart": -1.2
  },
  {
   "name": "Matt Enz",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 7,
   "losses": 5,
   "pointsWon": 224,
   "totalPointsAgainst": 218,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 58.3,
   "diff": 6,
   "ppg": 18.7,
   "leagueRank": 74,
   "rating": -1.8,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -1.1,
   "playerId": "683d1fdd-2fa0-4775-a8dd-0f733aa9f1a3",
   "ratingStart": -0.5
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
   "leagueRank": 53,
   "rating": 0.5,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.4,
   "playerId": "ca17b2c0-9b3b-47e2-b370-c53ec37675e7",
   "ratingStart": 0.7
  },
  {
   "name": "Jason Feldman",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 12,
   "losses": 9,
   "pointsWon": 395,
   "totalPointsAgainst": 388,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 9,
   "clutchWins": 8,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 7,
   "ppg": 18.8,
   "leagueRank": 66,
   "rating": -0.2,
   "ratingGames": 21,
   "confidence": 66,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0,
   "playerId": "5636cdc5-7a65-4202-abbb-5999eee35ab3",
   "ratingStart": -0.1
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
   "leagueRank": 81,
   "rating": -0.1,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.7,
   "playerId": "5a16df6a-43c6-40a7-bfe7-52e5e2ad1948",
   "ratingStart": -0.6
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
   "leagueRank": 65,
   "rating": 0.1,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.3,
   "playerId": "51352d99-02ac-4299-abac-a688bfade22f",
   "ratingStart": 0.6
  },
  {
   "name": "Neil Ottrando",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 12,
   "losses": 9,
   "pointsWon": 394,
   "totalPointsAgainst": 391,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 9,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 57.1,
   "diff": 3,
   "ppg": 18.8,
   "leagueRank": 68,
   "rating": 0.6,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.2,
   "playerId": "4de9fd52-8910-4c2f-9aad-e2e55a0e33a1",
   "ratingStart": 1.6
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
   "rating": 1.3,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.2,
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
   "leagueRank": 70,
   "rating": -0.5,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.1,
   "playerId": "51dd0df2-d833-4037-a26d-5da2eb3d570e",
   "ratingStart": -0.3
  },
  {
   "name": "Ernest Kinkel",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 12,
   "losses": 9,
   "pointsWon": 364,
   "totalPointsAgainst": 377,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 9,
   "clutchWins": 4,
   "clutchLosses": 0,
   "winPct": 57.1,
   "diff": -13,
   "ppg": 17.3,
   "leagueRank": 79,
   "rating": 0.5,
   "ratingGames": 21,
   "confidence": 65,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0.4,
   "playerId": "7a1c361f-c7d3-4c22-b956-97042b883e96",
   "ratingStart": -0.8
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
   "leagueRank": 41,
   "rating": 3.6,
   "ratingGames": 16,
   "confidence": 59,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 1.6,
   "playerId": "98bd685a-3161-45fc-941f-3a8c9f4849cf",
   "ratingStart": 2.4
  },
  {
   "name": "Jeff Laniado",
   "gender": "Male",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 10,
   "losses": 8,
   "pointsWon": 335,
   "totalPointsAgainst": 315,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 55.6,
   "diff": 20,
   "ppg": 18.6,
   "leagueRank": 72,
   "rating": -1.3,
   "ratingGames": 18,
   "confidence": 63,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": -0.6,
   "playerId": "06d52e99-941a-4ced-9968-f56e6075105a",
   "ratingStart": -1.1
  },
  {
   "name": "Chris Damato",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 20,
   "wins": 11,
   "losses": 9,
   "pointsWon": 382,
   "totalPointsAgainst": 356,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 9,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 55,
   "diff": 26,
   "ppg": 19.1,
   "leagueRank": 51,
   "rating": 2.1,
   "ratingGames": 20,
   "confidence": 67,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.4,
   "playerId": "445e89c8-a23c-440c-bd3c-7eab366bdd85",
   "ratingStart": 2.2
  },
  {
   "name": "Tusharkant Lenka",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 11,
   "losses": 9,
   "pointsWon": 395,
   "totalPointsAgainst": 372,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 9,
   "clutchWins": 5,
   "clutchLosses": 5,
   "winPct": 55,
   "diff": 23,
   "ppg": 19.8,
   "leagueRank": 47,
   "rating": 1.9,
   "ratingGames": 20,
   "confidence": 65,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.5,
   "playerId": "d54e2349-4533-4eae-861d-94842e36fe5c",
   "ratingStart": 0.8
  },
  {
   "name": "Sree Harsha Konduru",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 11,
   "losses": 9,
   "pointsWon": 376,
   "totalPointsAgainst": 365,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 9,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 55,
   "diff": 11,
   "ppg": 18.8,
   "leagueRank": 62,
   "rating": 1,
   "ratingGames": 20,
   "confidence": 66,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.5,
   "playerId": "439cf2c1-044c-450c-9dcc-4fdeafbb81cd",
   "ratingStart": -0.4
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
   "leagueRank": 54,
   "rating": 0.4,
   "ratingGames": 11,
   "confidence": 51,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": -0.3,
   "playerId": "eea6a616-e242-4a3c-9a46-098432e0ab91",
   "ratingStart": 0.3
  },
  {
   "name": "Liangjie Zhu",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 22,
   "wins": 12,
   "losses": 10,
   "pointsWon": 425,
   "totalPointsAgainst": 400,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 10,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 54.5,
   "diff": 25,
   "ppg": 19.3,
   "leagueRank": 56,
   "rating": 1.6,
   "ratingGames": 22,
   "confidence": 67,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.2,
   "playerId": "972856ec-207d-4f89-9d97-6fda7c0e083b",
   "ratingStart": 0.8
  },
  {
   "name": "Andrew Lin",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 22,
   "wins": 12,
   "losses": 10,
   "pointsWon": 421,
   "totalPointsAgainst": 403,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 10,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 54.5,
   "diff": 18,
   "ppg": 19.1,
   "leagueRank": 60,
   "rating": 0.6,
   "ratingGames": 22,
   "confidence": 67,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.2,
   "playerId": "3bdfa83e-2025-4441-b347-fade413a4179",
   "ratingStart": 0.1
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
   "leagueRank": 71,
   "rating": -0.1,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.3,
   "playerId": "861c3f68-2c96-4a96-a75e-645020f73a5c",
   "ratingStart": 0
  },
  {
   "name": "Charlie Wood",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 24,
   "wins": 13,
   "losses": 11,
   "pointsWon": 463,
   "totalPointsAgainst": 436,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 11,
   "clutchWins": 3,
   "clutchLosses": 5,
   "winPct": 54.2,
   "diff": 27,
   "ppg": 19.3,
   "leagueRank": 49,
   "rating": 2.7,
   "ratingGames": 24,
   "confidence": 68,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.7,
   "playerId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3",
   "ratingStart": 2.4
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
   "leagueRank": 58,
   "rating": 1.6,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.6,
   "playerId": "c5fa38d0-add2-462c-b3de-5b62dd4d1386",
   "ratingStart": 1.1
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
   "leagueRank": 76,
   "rating": -0.7,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.1,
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
   "leagueRank": 77,
   "rating": -0.8,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.6,
   "playerId": "fe8af1d3-ff62-430d-90af-32794cc7b912",
   "ratingStart": 0.6
  },
  {
   "name": "Bryan Mccourt",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 13,
   "wins": 7,
   "losses": 6,
   "pointsWon": 239,
   "totalPointsAgainst": 239,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 53.8,
   "diff": 0,
   "ppg": 18.4,
   "leagueRank": 67,
   "rating": 0,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.4,
   "playerId": "74f9fe34-f8c5-49dd-b504-939d0b4f5aaa",
   "ratingStart": -0.8
  },
  {
   "name": "Kevin Lo",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 8,
   "losses": 7,
   "pointsWon": 293,
   "totalPointsAgainst": 287,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 53.3,
   "diff": 6,
   "ppg": 19.5,
   "leagueRank": 69,
   "rating": -1.2,
   "ratingGames": 15,
   "confidence": 57,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.3,
   "playerId": "55816295-00f5-4b9b-bec7-6192da7c66c2",
   "ratingStart": -1.2
  },
  {
   "name": "Davis Kahl",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 19,
   "wins": 10,
   "losses": 9,
   "pointsWon": 323,
   "totalPointsAgainst": 369,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 9,
   "clutchWins": 5,
   "clutchLosses": 1,
   "winPct": 52.6,
   "diff": -46,
   "ppg": 17,
   "leagueRank": 104,
   "rating": -1.6,
   "ratingGames": 19,
   "confidence": 64,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.3,
   "playerId": "76b19538-3ce3-4569-b273-34c14544ce30",
   "ratingStart": -0.8
  },
  {
   "name": "Steven Perillo",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 5,
   "losses": 5,
   "pointsWon": 195,
   "totalPointsAgainst": 188,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": 7,
   "ppg": 19.5,
   "leagueRank": 64,
   "rating": 0.4,
   "ratingGames": 10,
   "confidence": 49,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.5,
   "playerId": "7b88592c-0736-4fd3-b0e8-57ed1b521506",
   "ratingStart": -0.8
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
   "leagueRank": 78,
   "rating": -0.6,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.2,
   "playerId": "8a4095e6-2a3e-4a88-a6d2-8c1da135ce42",
   "ratingStart": -0.6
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
   "leagueRank": 96,
   "rating": 0.7,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.8,
   "playerId": "1949e493-55f0-4373-8c61-6a266543ddbf",
   "ratingStart": 0.5
  },
  {
   "name": "Jim Pagano",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 219,
   "totalPointsAgainst": 225,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -6,
   "ppg": 18.3,
   "leagueRank": 83,
   "rating": 0.7,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.6,
   "playerId": "f1012c67-b6ba-4270-8d7a-53a9aa34b7df",
   "ratingStart": 0.9
  },
  {
   "name": "John Price",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 223,
   "totalPointsAgainst": 231,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -8,
   "ppg": 18.6,
   "leagueRank": 89,
   "rating": -1.1,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 2.4,
   "strengthOfOpponents": 0.6,
   "playerId": "26bb625f-1de2-4b78-95d6-de6e7b81fe6a",
   "ratingStart": 0.3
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
   "leagueRank": 88,
   "rating": 0,
   "ratingGames": 16,
   "confidence": 61,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.5,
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
   "leagueRank": 80,
   "rating": -0.6,
   "ratingGames": 14,
   "confidence": 59,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.3,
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
   "leagueRank": 111,
   "rating": 0.3,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 2.2,
   "strengthOfOpponents": 2.1,
   "playerId": "37a0fa2c-df0b-4d92-900b-a9f20f441ad8",
   "ratingStart": 0.2
  },
  {
   "name": "Mike Martellacci",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 10,
   "losses": 10,
   "pointsWon": 373,
   "totalPointsAgainst": 384,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 10,
   "clutchWins": 5,
   "clutchLosses": 4,
   "winPct": 50,
   "diff": -11,
   "ppg": 18.7,
   "leagueRank": 82,
   "rating": 0.1,
   "ratingGames": 20,
   "confidence": 64,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0.1,
   "playerId": "fe5f5565-3a59-4eb6-9857-7dcb007f4900",
   "ratingStart": -0.3
  },
  {
   "name": "Gary White",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 10,
   "losses": 11,
   "pointsWon": 407,
   "totalPointsAgainst": 393,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 11,
   "clutchWins": 4,
   "clutchLosses": 7,
   "winPct": 47.6,
   "diff": 14,
   "ppg": 19.4,
   "leagueRank": 75,
   "rating": 0.1,
   "ratingGames": 21,
   "confidence": 64,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.2,
   "playerId": "9a26eab9-96be-45e1-b380-2845a0e8e668",
   "ratingStart": 0
  },
  {
   "name": "Dev Patel",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 9,
   "losses": 10,
   "pointsWon": 327,
   "totalPointsAgainst": 361,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 10,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 47.4,
   "diff": -34,
   "ppg": 17.2,
   "leagueRank": 101,
   "rating": 0.2,
   "ratingGames": 19,
   "confidence": 63,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.8,
   "playerId": "db4a522e-d5e2-4244-b527-8ecafa929bc0",
   "ratingStart": -0.8
  },
  {
   "name": "Dennis Yap",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 6,
   "losses": 7,
   "pointsWon": 240,
   "totalPointsAgainst": 242,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 46.2,
   "diff": -2,
   "ppg": 18.5,
   "leagueRank": 86,
   "rating": 0,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.1,
   "playerId": "45ea05c6-ef48-4b0a-9f71-a640be038d08",
   "ratingStart": -0.3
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
   "rating": -1.2,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.7,
   "playerId": "68c18c2b-7123-40f4-bf13-e795d12a7583",
   "ratingStart": -0.6
  },
  {
   "name": "Jacob Yoo",
   "gender": "Male",
   "team": "Home Court",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 8,
   "losses": 10,
   "pointsWon": 341,
   "totalPointsAgainst": 349,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 10,
   "clutchWins": 4,
   "clutchLosses": 7,
   "winPct": 44.4,
   "diff": -8,
   "ppg": 18.9,
   "leagueRank": 90,
   "rating": -0.6,
   "ratingGames": 18,
   "confidence": 62,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.1,
   "playerId": "df0934fe-e584-4b4f-a549-a90499016d33",
   "ratingStart": -0.4
  },
  {
   "name": "Luc Legaspi",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 8,
   "losses": 10,
   "pointsWon": 337,
   "totalPointsAgainst": 347,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 10,
   "clutchWins": 4,
   "clutchLosses": 4,
   "winPct": 44.4,
   "diff": -10,
   "ppg": 18.7,
   "leagueRank": 87,
   "rating": -0.2,
   "ratingGames": 18,
   "confidence": 62,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0,
   "playerId": "4d20f87d-068f-4cce-806d-6941153e72be",
   "ratingStart": -1.4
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
   "leagueRank": 95,
   "rating": 0.2,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -0.8,
   "playerId": "27d8a10f-ee9b-467c-bf8c-4872ce63de90",
   "ratingStart": 0
  },
  {
   "name": "Derek Callihan",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 6,
   "losses": 8,
   "pointsWon": 249,
   "totalPointsAgainst": 267,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 8,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": -18,
   "ppg": 17.8,
   "leagueRank": 107,
   "rating": 0.2,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.4,
   "playerId": "5eccfff7-0902-4be1-a70e-361ff447bf6a",
   "ratingStart": 1.1
  },
  {
   "name": "Daniel Phillips",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 9,
   "losses": 12,
   "pointsWon": 375,
   "totalPointsAgainst": 403,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 12,
   "clutchWins": 5,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": -28,
   "ppg": 17.9,
   "leagueRank": 109,
   "rating": -0.5,
   "ratingGames": 21,
   "confidence": 66,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.4,
   "playerId": "1ddcd805-f965-4357-9567-35920e191f8c",
   "ratingStart": 0.4
  },
  {
   "name": "Cole Neimetz",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 8,
   "losses": 11,
   "pointsWon": 357,
   "totalPointsAgainst": 366,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 11,
   "clutchWins": 5,
   "clutchLosses": 5,
   "winPct": 42.1,
   "diff": -9,
   "ppg": 18.8,
   "leagueRank": 92,
   "rating": 0.1,
   "ratingGames": 19,
   "confidence": 64,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0.1,
   "playerId": "005c1a4c-4d04-4923-baea-1a720a4082ea",
   "ratingStart": -0.7
  },
  {
   "name": "Daniel Antonelli",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 8,
   "losses": 11,
   "pointsWon": 357,
   "totalPointsAgainst": 372,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 11,
   "clutchWins": 4,
   "clutchLosses": 6,
   "winPct": 42.1,
   "diff": -15,
   "ppg": 18.8,
   "leagueRank": 103,
   "rating": -1.2,
   "ratingGames": 19,
   "confidence": 65,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.1,
   "playerId": "cd0eb94b-4d32-4ba9-bcdc-3fba205d90f0",
   "ratingStart": -0.4
  },
  {
   "name": "Ryan Johnson",
   "gender": "Male",
   "team": "Home Court",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 8,
   "losses": 11,
   "pointsWon": 321,
   "totalPointsAgainst": 357,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 11,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 42.1,
   "diff": -36,
   "ppg": 16.9,
   "leagueRank": 115,
   "rating": -1,
   "ratingGames": 19,
   "confidence": 63,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -0.2,
   "playerId": "62677973-769a-4bbb-a645-06442c103c58",
   "ratingStart": -0.5
  },
  {
   "name": "Kyle Wilson",
   "gender": "Male",
   "team": "Home Court",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 8,
   "losses": 11,
   "pointsWon": 325,
   "totalPointsAgainst": 371,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 11,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 42.1,
   "diff": -46,
   "ppg": 17.1,
   "leagueRank": 116,
   "rating": -1.9,
   "ratingGames": 19,
   "confidence": 64,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.2,
   "playerId": "b4df3298-b7ff-41ed-8453-9aa5e64a26de",
   "ratingStart": -1.5
  },
  {
   "name": "Ryan Hathaway",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 220,
   "totalPointsAgainst": 216,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 41.7,
   "diff": 4,
   "ppg": 18.3,
   "leagueRank": 106,
   "rating": -1,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -1.2,
   "playerId": "8b8ebfab-9618-4bba-a52b-6aa7679d3390",
   "ratingStart": 0.5
  },
  {
   "name": "Luca Hendrickson",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 24,
   "wins": 10,
   "losses": 14,
   "pointsWon": 457,
   "totalPointsAgainst": 460,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 14,
   "clutchWins": 4,
   "clutchLosses": 5,
   "winPct": 41.7,
   "diff": -3,
   "ppg": 19,
   "leagueRank": 91,
   "rating": 0.3,
   "ratingGames": 24,
   "confidence": 69,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.6,
   "playerId": "bd14255e-c654-49a4-99a1-26e02c67c7c7",
   "ratingStart": -0.1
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
   "leagueRank": 110,
   "rating": -0.5,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.2,
   "playerId": "6aa60ea2-e7b6-49d6-80b1-a933dd6c475c",
   "ratingStart": -0.5
  },
  {
   "name": "Kyle Korman",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 8,
   "losses": 12,
   "pointsWon": 373,
   "totalPointsAgainst": 375,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 12,
   "clutchWins": 2,
   "clutchLosses": 6,
   "winPct": 40,
   "diff": -2,
   "ppg": 18.7,
   "leagueRank": 94,
   "rating": 1.1,
   "ratingGames": 20,
   "confidence": 65,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.5,
   "playerId": "d61a3828-6dfc-480a-b26a-534b0fe58268",
   "ratingStart": 0.1
  },
  {
   "name": "Ethan Rosen",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 23,
   "wins": 9,
   "losses": 14,
   "pointsWon": 415,
   "totalPointsAgainst": 441,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 14,
   "clutchWins": 4,
   "clutchLosses": 4,
   "winPct": 39.1,
   "diff": -26,
   "ppg": 18,
   "leagueRank": 108,
   "rating": 0.1,
   "ratingGames": 23,
   "confidence": 68,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.9,
   "playerId": "dae9f061-a8d1-4c21-97b1-cf7cd9e60322",
   "ratingStart": 0.6
  },
  {
   "name": "Jon Wheel",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 7,
   "losses": 11,
   "pointsWon": 327,
   "totalPointsAgainst": 346,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 11,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 38.9,
   "diff": -19,
   "ppg": 18.2,
   "leagueRank": 105,
   "rating": -0.5,
   "ratingGames": 18,
   "confidence": 63,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.1,
   "playerId": "980c2469-2017-4943-bc0d-5c49f0526f85",
   "ratingStart": -0.8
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
   "leagueRank": 100,
   "rating": -0.3,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 2.5,
   "strengthOfOpponents": 0.4,
   "playerId": "8bfd04ae-7aa7-4373-9302-bd7940a71ebe",
   "ratingStart": 0.9
  },
  {
   "name": "Christopher Venuto",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 5,
   "losses": 8,
   "pointsWon": 226,
   "totalPointsAgainst": 253,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 38.5,
   "diff": -27,
   "ppg": 17.4,
   "leagueRank": 119,
   "rating": -1.7,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0,
   "playerId": "19d10737-b8cb-4106-9b6d-1c9aced87b19",
   "ratingStart": -0.4
  },
  {
   "name": "Al Davies",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 21,
   "wins": 8,
   "losses": 13,
   "pointsWon": 390,
   "totalPointsAgainst": 417,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 13,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 38.1,
   "diff": -27,
   "ppg": 18.6,
   "leagueRank": 98,
   "rating": -0.1,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": -0.1,
   "playerId": "0466f02a-bbcd-450c-9e5c-0424ab18cb28",
   "ratingStart": -0.7
  },
  {
   "name": "Anthony Simonetti",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 21,
   "wins": 8,
   "losses": 13,
   "pointsWon": 364,
   "totalPointsAgainst": 406,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 13,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 38.1,
   "diff": -42,
   "ppg": 17.3,
   "leagueRank": 118,
   "rating": -1.5,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.4,
   "playerId": "3a2b64a1-6eb6-41e4-92fe-8da3d95af11b",
   "ratingStart": -0.3
  },
  {
   "name": "Jake Anderson",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 21,
   "wins": 8,
   "losses": 13,
   "pointsWon": 344,
   "totalPointsAgainst": 407,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 13,
   "clutchWins": 5,
   "clutchLosses": 3,
   "winPct": 38.1,
   "diff": -63,
   "ppg": 16.4,
   "leagueRank": 125,
   "rating": -1.7,
   "ratingGames": 21,
   "confidence": 66,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.4,
   "playerId": "41e02aef-d06c-4fda-87a1-61d609cec74f",
   "ratingStart": -0.4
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
   "leagueRank": 97,
   "rating": -0.2,
   "ratingGames": 8,
   "confidence": 45,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.5,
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
   "leagueRank": 99,
   "rating": -0.4,
   "ratingGames": 8,
   "confidence": 42,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.7,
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
   "leagueRank": 112,
   "rating": -0.7,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.4,
   "playerId": "b2f8ea85-7734-47a2-8ce7-bd968b3a51bc",
   "ratingStart": -0.7
  },
  {
   "name": "Eugene Yudelson",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 7,
   "losses": 12,
   "pointsWon": 341,
   "totalPointsAgainst": 371,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 12,
   "clutchWins": 3,
   "clutchLosses": 5,
   "winPct": 36.8,
   "diff": -30,
   "ppg": 17.9,
   "leagueRank": 114,
   "rating": -0.5,
   "ratingGames": 19,
   "confidence": 65,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.6,
   "playerId": "f902ef24-02e2-46ed-a636-7b347d91e387",
   "ratingStart": -0.5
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
   "leagueRank": 113,
   "rating": -1.3,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0,
   "playerId": "a00f55b9-a52a-4982-8ffc-9dbe4e66469e",
   "ratingStart": -0.8
  },
  {
   "name": "Roberto Marcillo",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 242,
   "totalPointsAgainst": 264,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 35.7,
   "diff": -22,
   "ppg": 17.3,
   "leagueRank": 123,
   "rating": -2.4,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -1,
   "playerId": "4516a66f-67b3-4981-a16d-036deb8db9bc",
   "ratingStart": -1.3
  },
  {
   "name": "Marc Kunesch",
   "gender": "Male",
   "team": "Home Court",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 3,
   "wins": 1,
   "losses": 2,
   "pointsWon": 54,
   "totalPointsAgainst": 61,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -7,
   "ppg": 18,
   "leagueRank": 153,
   "rating": -1.5,
   "ratingGames": 3,
   "confidence": 22,
   "strengthOfPartners": -1.7,
   "strengthOfOpponents": -0.8,
   "playerId": "aeaef27d-01b3-4fb2-91f3-4be8c7602aa3",
   "ratingStart": -1.3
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
   "leagueRank": 132,
   "rating": 1.9,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 2.2,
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
   "leagueRank": 140,
   "rating": -1.9,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.3,
   "playerId": "545f9968-fc0a-420b-ba42-db16c6e1f884",
   "ratingStart": -1.4
  },
  {
   "name": "Juan Millan",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 6,
   "losses": 12,
   "pointsWon": 319,
   "totalPointsAgainst": 346,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 12,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -27,
   "ppg": 17.7,
   "leagueRank": 117,
   "rating": -0.7,
   "ratingGames": 18,
   "confidence": 63,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.4,
   "playerId": "1e02d437-092e-4a23-92d9-c9a07fc25f2d",
   "ratingStart": -1
  },
  {
   "name": "Ryan Ciaccio",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 4,
   "losses": 8,
   "pointsWon": 205,
   "totalPointsAgainst": 235,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": -30,
   "ppg": 17.1,
   "leagueRank": 124,
   "rating": 0,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.6,
   "playerId": "2fcbca94-6b3e-4ed5-868e-7c1a5090ffa6",
   "ratingStart": 0.9
  },
  {
   "name": "Josh Fink",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 21,
   "wins": 7,
   "losses": 14,
   "pointsWon": 357,
   "totalPointsAgainst": 409,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 14,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": -52,
   "ppg": 17,
   "leagueRank": 122,
   "rating": -1.5,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": -0.1,
   "playerId": "6a70d918-9cd3-47d0-a40a-901a406452b6",
   "ratingStart": -1.9
  },
  {
   "name": "Eric Berlinger",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 7,
   "losses": 14,
   "pointsWon": 370,
   "totalPointsAgainst": 424,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 14,
   "clutchWins": 5,
   "clutchLosses": 4,
   "winPct": 33.3,
   "diff": -54,
   "ppg": 17.6,
   "leagueRank": 121,
   "rating": -1,
   "ratingGames": 21,
   "confidence": 68,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 0.1,
   "playerId": "2fda2042-6613-42f8-ad93-c3cff9a58f3e",
   "ratingStart": -1.1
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
   "leagueRank": 129,
   "rating": -0.8,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0.4,
   "playerId": "6aa4b196-23d0-4070-8825-2b1d4b80395d",
   "ratingStart": -0.3
  },
  {
   "name": "Jun Zhi Tan",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 6,
   "losses": 14,
   "pointsWon": 344,
   "totalPointsAgainst": 407,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 14,
   "clutchWins": 5,
   "clutchLosses": 3,
   "winPct": 30,
   "diff": -63,
   "ppg": 17.2,
   "leagueRank": 126,
   "rating": 0.5,
   "ratingGames": 20,
   "confidence": 66,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0.9,
   "playerId": "d0e16b4b-7708-425d-ae9d-e3992c4e7fe2",
   "ratingStart": 0.9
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
   "leagueRank": 130,
   "rating": 0.5,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.4,
   "playerId": "259fc7aa-7e69-4830-87d8-b9a758ec7fda",
   "ratingStart": 1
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
   "leagueRank": 120,
   "rating": 0.8,
   "ratingGames": 14,
   "confidence": 59,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 0.5,
   "playerId": "f5831f41-366b-4666-b780-448fc7971ad7",
   "ratingStart": 1.1
  },
  {
   "name": "Saif Mohamed",
   "gender": "Male",
   "team": "Allstar Pickler",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 4,
   "losses": 10,
   "pointsWon": 240,
   "totalPointsAgainst": 274,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 10,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 28.6,
   "diff": -34,
   "ppg": 17.1,
   "leagueRank": 133,
   "rating": -3.6,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -1.1,
   "playerId": "78bb852a-3183-4475-bf6c-b615ca87689e",
   "ratingStart": -2
  },
  {
   "name": "Nick Lavalette",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 6,
   "losses": 15,
   "pointsWon": 354,
   "totalPointsAgainst": 409,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 15,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 28.6,
   "diff": -55,
   "ppg": 16.9,
   "leagueRank": 128,
   "rating": -1.2,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": -0.1,
   "playerId": "78166efd-32b0-4f51-b7d1-74da45ef9d50",
   "ratingStart": -0.4
  },
  {
   "name": "Jason Van Lieu",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 3,
   "losses": 9,
   "pointsWon": 215,
   "totalPointsAgainst": 238,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 25,
   "diff": -23,
   "ppg": 17.9,
   "leagueRank": 127,
   "rating": -1.6,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.5,
   "playerId": "2b9bdb08-5299-4462-b2f3-badf1ff81b85",
   "ratingStart": -2.4
  },
  {
   "name": "Craig Frame",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 3,
   "losses": 9,
   "pointsWon": 193,
   "totalPointsAgainst": 230,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 25,
   "diff": -37,
   "ppg": 16.1,
   "leagueRank": 137,
   "rating": -0.6,
   "ratingGames": 12,
   "confidence": 56,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.6,
   "playerId": "6043b3e3-217d-4ad3-bd5d-db9667b99bbc",
   "ratingStart": 0.9
  },
  {
   "name": "Nick Morrissey",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 3,
   "losses": 9,
   "pointsWon": 204,
   "totalPointsAgainst": 245,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 25,
   "diff": -41,
   "ppg": 17,
   "leagueRank": 134,
   "rating": -1.8,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": -0.6,
   "playerId": "4c6d8c96-cd3a-44b2-98a5-2dcf594c57b8",
   "ratingStart": 0.6
  },
  {
   "name": "Jb Harrington",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 5,
   "losses": 16,
   "pointsWon": 340,
   "totalPointsAgainst": 427,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 16,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 23.8,
   "diff": -87,
   "ppg": 16.2,
   "leagueRank": 135,
   "rating": -0.6,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": 0.6,
   "playerId": "73ed4fb9-ec9c-4203-952a-1a52b70ffc3e",
   "ratingStart": 1.7
  },
  {
   "name": "Vincent Demarco",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 13,
   "wins": 3,
   "losses": 10,
   "pointsWon": 221,
   "totalPointsAgainst": 259,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 10,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 23.1,
   "diff": -38,
   "ppg": 17,
   "leagueRank": 131,
   "rating": -1,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": -1.7,
   "strengthOfOpponents": 0.1,
   "playerId": "5c88bc5a-3350-4271-8305-114385b45a3d",
   "ratingStart": -0.8
  },
  {
   "name": "Nick Babinsky",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 4,
   "losses": 14,
   "pointsWon": 304,
   "totalPointsAgainst": 365,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 14,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 22.2,
   "diff": -61,
   "ppg": 16.9,
   "leagueRank": 138,
   "rating": -2.3,
   "ratingGames": 18,
   "confidence": 64,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.5,
   "playerId": "9790dabb-8be3-48df-9fc4-eecb920ec98c",
   "ratingStart": -0.3
  },
  {
   "name": "Mark Bernstein",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 4,
   "losses": 16,
   "pointsWon": 329,
   "totalPointsAgainst": 404,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 16,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 20,
   "diff": -75,
   "ppg": 16.5,
   "leagueRank": 141,
   "rating": -1,
   "ratingGames": 20,
   "confidence": 66,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0.4,
   "playerId": "ddd8803a-e678-4f57-b6e8-68f011cd7108",
   "ratingStart": 0
  },
  {
   "name": "Vic Nguyen",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 21,
   "wins": 4,
   "losses": 17,
   "pointsWon": 347,
   "totalPointsAgainst": 429,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 17,
   "clutchWins": 2,
   "clutchLosses": 6,
   "winPct": 19,
   "diff": -82,
   "ppg": 16.5,
   "leagueRank": 139,
   "rating": -1.2,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 0.9,
   "playerId": "ff43e224-f380-42ae-ab2d-d135dc7f9905",
   "ratingStart": -1.3
  },
  {
   "name": "Matthew Berman",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 4,
   "losses": 17,
   "pointsWon": 338,
   "totalPointsAgainst": 421,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 17,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 19,
   "diff": -83,
   "ppg": 16.1,
   "leagueRank": 142,
   "rating": -1,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 0.7,
   "playerId": "8eca88a1-06d7-4f85-a5a4-b674c3b813d3",
   "ratingStart": -0.4
  },
  {
   "name": "Ritesh Patel",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 4,
   "losses": 17,
   "pointsWon": 335,
   "totalPointsAgainst": 423,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 17,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 19,
   "diff": -88,
   "ppg": 16,
   "leagueRank": 144,
   "rating": -1.8,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.4,
   "playerId": "e2f86c8b-755e-42a0-8828-f2965f4fbbe7",
   "ratingStart": -1.2
  },
  {
   "name": "Paul Ricciardi",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 4,
   "losses": 17,
   "pointsWon": 310,
   "totalPointsAgainst": 431,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 17,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 19,
   "diff": -121,
   "ppg": 14.8,
   "leagueRank": 146,
   "rating": -3.4,
   "ratingGames": 21,
   "confidence": 68,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.2,
   "playerId": "ee29072a-5c5e-4f43-8589-0d53ee5b5f50",
   "ratingStart": -1.4
  },
  {
   "name": "Michael Vincent",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 2,
   "losses": 9,
   "pointsWon": 177,
   "totalPointsAgainst": 222,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 18.2,
   "diff": -45,
   "ppg": 16.1,
   "leagueRank": 145,
   "rating": -2.2,
   "ratingGames": 11,
   "confidence": 51,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": -0.3,
   "playerId": "7f44421c-476c-4857-99ed-3376b32289ca",
   "ratingStart": -1.5
  },
  {
   "name": "Ryan Gerstel",
   "gender": "Male",
   "team": "Forward",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 95,
   "totalPointsAgainst": 117,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 16.7,
   "diff": -22,
   "ppg": 15.8,
   "leagueRank": 148,
   "rating": -1.5,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 1.2,
   "playerId": "de47e045-80e3-4209-a32e-d1c8a6de083b",
   "ratingStart": -1.8
  },
  {
   "name": "Neal Pfeiffenberger",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 87,
   "totalPointsAgainst": 120,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -33,
   "ppg": 14.5,
   "leagueRank": 152,
   "rating": -1.6,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -2.3,
   "strengthOfOpponents": 0.4,
   "playerId": "4248e2e1-3057-4235-9c1a-a722f13176b1",
   "ratingStart": -1.1
  },
  {
   "name": "Erik Reilly",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 2,
   "losses": 10,
   "pointsWon": 202,
   "totalPointsAgainst": 242,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 10,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 16.7,
   "diff": -40,
   "ppg": 16.8,
   "leagueRank": 143,
   "rating": -1.6,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.6,
   "playerId": "479815f2-1e14-4b96-9423-d99c15b2fe2b",
   "ratingStart": -1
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
   "leagueRank": 136,
   "rating": -1.4,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 0,
   "playerId": "b549a93c-acec-4419-9e30-5d8375518d2d",
   "ratingStart": -0.8
  },
  {
   "name": "John Fallone",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 2,
   "losses": 11,
   "pointsWon": 187,
   "totalPointsAgainst": 269,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 11,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 15.4,
   "diff": -82,
   "ppg": 14.4,
   "leagueRank": 149,
   "rating": -3.5,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 0.5,
   "playerId": "5127c0b9-aaf8-49c5-a94f-bf92e7ae60f8",
   "ratingStart": -2.4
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
   "leagueRank": 150,
   "rating": -1.2,
   "ratingGames": 7,
   "confidence": 42,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -0.3,
   "playerId": "9f205d60-6056-482a-bcca-3dfdbacf1e8d",
   "ratingStart": 1
  },
  {
   "name": "Evan Grabowski",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 1,
   "losses": 10,
   "pointsWon": 178,
   "totalPointsAgainst": 225,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 10,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 9.1,
   "diff": -47,
   "ppg": 16.2,
   "leagueRank": 147,
   "rating": -2.4,
   "ratingGames": 11,
   "confidence": 53,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": -0.1,
   "playerId": "e8e0daa2-a3f5-4fb0-a621-b2a5d146c2d4",
   "ratingStart": -1.6
  },
  {
   "name": "Jeremy Workman",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 1,
   "losses": 11,
   "pointsWon": 172,
   "totalPointsAgainst": 250,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 11,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 8.3,
   "diff": -78,
   "ppg": 14.3,
   "leagueRank": 151,
   "rating": -2.1,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": 0.9,
   "playerId": "5a15e437-7769-4d60-bd0c-b6c48176289c",
   "ratingStart": -0.6
  },
  {
   "name": "Sal Bwint",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 1,
   "losses": 13,
   "pointsWon": 174,
   "totalPointsAgainst": 290,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 13,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 7.1,
   "diff": -116,
   "ppg": 12.4,
   "leagueRank": 156,
   "rating": -3.1,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": 1.4,
   "playerId": "8db75058-7f84-48bc-9a6c-e15a8fa1a71e",
   "ratingStart": -1.5
  },
  {
   "name": "Charles Evans",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 1,
   "losses": 18,
   "pointsWon": 267,
   "totalPointsAgainst": 397,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 18,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 5.3,
   "diff": -130,
   "ppg": 14.1,
   "leagueRank": 154,
   "rating": -3.2,
   "ratingGames": 19,
   "confidence": 66,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.8,
   "playerId": "ebc8788f-79c2-4204-a14a-47b6bc480d5d",
   "ratingStart": -1.3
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
   "leagueRank": 173,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "081fc233-7f01-432d-85f9-c623b0524f49"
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
   "leagueRank": 169,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "67f9503a-202f-4982-8e97-9b3383a35aee"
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
   "leagueRank": 158,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "5142be9e-adb4-4f40-8632-1f6daa6d824b"
  },
  {
   "name": "James Cooper",
   "gender": "Male",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 0,
   "losses": 4,
   "pointsWon": 59,
   "totalPointsAgainst": 84,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -25,
   "ppg": 14.8,
   "leagueRank": 162,
   "rating": -3.8,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 1,
   "playerId": "37355d05-aa6b-42d5-a4a2-874c8774bb5d",
   "ratingStart": -2.9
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
   "leagueRank": 163,
   "rating": -4,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.9,
   "playerId": "d060c2f3-016e-4260-97fc-d0cbea4415f5",
   "ratingStart": -3
  },
  {
   "name": "William Dyer",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 94,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -32,
   "ppg": 15.7,
   "leagueRank": 157,
   "rating": 0.2,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 1.7,
   "playerId": "b1bae185-5290-437c-a0ff-fb21dda3275b",
   "ratingStart": 0.9
  },
  {
   "name": "Santhosh Kumar Kalipalayam Kandasamy",
   "gender": "Male",
   "team": "Forward",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 86,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -40,
   "ppg": 14.3,
   "leagueRank": 159,
   "rating": -0.4,
   "ratingGames": 6,
   "confidence": 39,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 2.1,
   "playerId": "c04784f5-f05c-4f1e-8e1d-5fbbed7a09a9",
   "ratingStart": 0.6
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
   "leagueRank": 164,
   "rating": -2.4,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 2.2,
   "playerId": "23d1d322-f31d-46b3-bf95-d86faab58b06",
   "ratingStart": -1.2
  },
  {
   "name": "Ken Weinstein",
   "gender": "Male",
   "team": "Pickle Place",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 79,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -47,
   "ppg": 13.2,
   "leagueRank": 160,
   "rating": -3.2,
   "ratingGames": 6,
   "confidence": 39,
   "strengthOfPartners": -2,
   "strengthOfOpponents": 0.5,
   "playerId": "d07bda42-9d33-4c03-a7f3-a8a468083bdd",
   "ratingStart": -2.1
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
   "leagueRank": 161,
   "rating": -0.7,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -2.2,
   "strengthOfOpponents": 2.4,
   "playerId": "7d36c311-938a-48ca-b27f-f86ceeed88b5",
   "ratingStart": 0.9
  },
  {
   "name": "Matthew Carrington",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 0,
   "losses": 13,
   "pointsWon": 196,
   "totalPointsAgainst": 273,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 13,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 0,
   "diff": -77,
   "ppg": 15.1,
   "leagueRank": 155,
   "rating": -3.2,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.6,
   "playerId": "6a2f3777-38b2-4f02-b550-ce38395914d2",
   "ratingStart": -1.5
  }
 ],
 "teams": [
  {
   "name": "Montville",
   "w": 3,
   "l": 0,
   "pf": 1942,
   "pa": 1651,
   "gw": 69,
   "gl": 27,
   "diff": 291,
   "gameDiff": 42,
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
     69,
     27
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Bounce Malvern",
   "w": 3,
   "l": 0,
   "pf": 1899,
   "pa": 1713,
   "gw": 64,
   "gl": 32,
   "diff": 186,
   "gameDiff": 32,
   "power": 0.8,
   "powerRank": 2,
   "pod": 2,
   "reportedPod": "South",
   "podName": "South",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     64,
     32
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Premiere",
   "w": 3,
   "l": 0,
   "pf": 1928,
   "pa": 1789,
   "gw": 59,
   "gl": 37,
   "diff": 139,
   "gameDiff": 22,
   "power": 0.8,
   "powerRank": 1,
   "pod": 3,
   "reportedPod": "Central",
   "podName": "Central",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     59,
     37
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Bounce Philly",
   "w": 2,
   "l": 1,
   "pf": 1964,
   "pa": 1551,
   "gw": 70,
   "gl": 26,
   "diff": 413,
   "gameDiff": 44,
   "power": 1.7,
   "powerRank": 1,
   "pod": 2,
   "reportedPod": "South",
   "podName": "South",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     70,
     26
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Allstar Pickler",
   "w": 2,
   "l": 1,
   "pf": 1866,
   "pa": 1788,
   "gw": 53,
   "gl": 43,
   "diff": 78,
   "gameDiff": 10,
   "power": 0.3,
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
     53,
     43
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
   "l": 2,
   "pf": 1825,
   "pa": 1861,
   "gw": 45,
   "gl": 51,
   "diff": -36,
   "gameDiff": -6,
   "power": 0.2,
   "powerRank": 3,
   "pod": 3,
   "reportedPod": "Central",
   "podName": "Central",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     45,
     51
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
   "l": 2,
   "pf": 1803,
   "pa": 1845,
   "gw": 45,
   "gl": 51,
   "diff": -42,
   "gameDiff": -6,
   "power": -0.2,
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
     45,
     51
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Pickleball Kingdom Tinton Falls",
   "w": 1,
   "l": 2,
   "pf": 1825,
   "pa": 1865,
   "gw": 44,
   "gl": 52,
   "diff": -40,
   "gameDiff": -8,
   "power": 0.3,
   "powerRank": 2,
   "pod": 3,
   "reportedPod": "Central",
   "podName": "Central",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     44,
     52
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
   "l": 2,
   "pf": 1808,
   "pa": 1871,
   "gw": 44,
   "gl": 52,
   "diff": -63,
   "gameDiff": -8,
   "power": 0.1,
   "powerRank": 4,
   "pod": 3,
   "reportedPod": "Central",
   "podName": "Central",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     44,
     52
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
   "l": 2,
   "pf": 1758,
   "pa": 1901,
   "gw": 42,
   "gl": 54,
   "diff": -143,
   "gameDiff": -12,
   "power": -0.5,
   "powerRank": 3,
   "pod": 2,
   "reportedPod": "South",
   "podName": "South",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     42,
     54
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
   "l": 3,
   "pf": 1644,
   "pa": 1971,
   "gw": 25,
   "gl": 71,
   "diff": -327,
   "gameDiff": -46,
   "power": -1.4,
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
     25,
     71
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
   "l": 3,
   "pf": 1508,
   "pa": 1964,
   "gw": 16,
   "gl": 80,
   "diff": -456,
   "gameDiff": -64,
   "power": -1.4,
   "powerRank": 4,
   "pod": 2,
   "reportedPod": "South",
   "podName": "South",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     16,
     80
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
   "a": "Juan Millan",
   "b": "Luca Hendrickson",
   "team": "Pickleball HQ",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 2.1,
   "avgActual": 3.3,
   "avgExpected": -1.5,
   "aId": "1e02d437-092e-4a23-92d9-c9a07fc25f2d",
   "bId": "bd14255e-c654-49a4-99a1-26e02c67c7c7"
  },
  {
   "a": "Sree Harsha Konduru",
   "b": "Brian O'Neill",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 2,
   "avgActual": 3.8,
   "avgExpected": -0.2,
   "aId": "439cf2c1-044c-450c-9dcc-4fdeafbb81cd",
   "bId": "a00f55b9-a52a-4982-8ffc-9dbe4e66469e"
  },
  {
   "a": "Matthew Marletta",
   "b": "Iassen Christov",
   "team": "Montville",
   "n": 6,
   "w": 6,
   "l": 0,
   "synergy": 1.8,
   "avgActual": 7.3,
   "avgExpected": 4.4,
   "aId": "c3c6b787-5356-467d-8268-08e5f3cbc450",
   "bId": "f07038ef-9bd8-4959-8ffd-cc939d3488ee"
  },
  {
   "a": "Matthew Schwartz",
   "b": "Daniel Antonelli",
   "team": "Premiere",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.7,
   "avgActual": 4,
   "avgExpected": 0.1,
   "aId": "a432d3e0-17c2-4741-a4b2-7f72b7a81a5f",
   "bId": "cd0eb94b-4d32-4ba9-bcdc-3fba205d90f0"
  },
  {
   "a": "Paul Perumaly",
   "b": "Daniel Borgia",
   "team": "Bounce Philly",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.7,
   "avgActual": 8.8,
   "avgExpected": 5.4,
   "aId": "9d9eff5c-bb8e-47b7-b1e6-7e4c7055bb8b",
   "bId": "ae3cd925-c856-44dd-9cf5-3a2bd343adf2"
  },
  {
   "a": "Ernest Kinkel",
   "b": "Jon Wheel",
   "team": "Forward",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.6,
   "avgActual": 6.3,
   "avgExpected": 2.5,
   "aId": "7a1c361f-c7d3-4c22-b956-97042b883e96",
   "bId": "980c2469-2017-4943-bc0d-5c49f0526f85"
  },
  {
   "a": "Ram Dr",
   "b": "Jake Maske",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.6,
   "avgActual": 7.3,
   "avgExpected": 3.7,
   "aId": "93280d5d-b0c8-49cd-94fe-0350f3e2dac5",
   "bId": "dae921b5-d9da-47cb-9f22-0b6863940dd5"
  },
  {
   "a": "Daniel Borgia",
   "b": "Elliott Bauer",
   "team": "Bounce Philly",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.5,
   "avgActual": 4.3,
   "avgExpected": 0.8,
   "aId": "ae3cd925-c856-44dd-9cf5-3a2bd343adf2",
   "bId": "eea6a616-e242-4a3c-9a46-098432e0ab91"
  },
  {
   "a": "Xavier Yandoli",
   "b": "Jimmy Ramja",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.5,
   "avgActual": 4,
   "avgExpected": 0.9,
   "aId": "51dd0df2-d833-4037-a26d-5da2eb3d570e",
   "bId": "ade57877-7c11-4a46-88bf-789a50906901"
  },
  {
   "a": "Anuj Mehta",
   "b": "David Brandolph",
   "team": "Bounce Philly",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.4,
   "avgActual": 10.3,
   "avgExpected": 7,
   "aId": "17ae7f68-32f9-4610-8c29-4ffcad3ff0d8",
   "bId": "be10853a-1f2c-4b56-8fd7-902ddc686401"
  },
  {
   "a": "Allan Orchard",
   "b": "Liangjie Zhu",
   "team": "Allstar Pickler",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.4,
   "avgActual": 3.8,
   "avgExpected": 0.9,
   "aId": "4f34c672-f457-467f-98d8-7d5d6c8add16",
   "bId": "972856ec-207d-4f89-9d97-6fda7c0e083b"
  },
  {
   "a": "Michael Taylor",
   "b": "David Brandolph",
   "team": "Bounce Philly",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 6,
   "avgExpected": 3.3,
   "aId": "23871699-a12b-4eb6-89cb-62fec790e3fb",
   "bId": "be10853a-1f2c-4b56-8fd7-902ddc686401"
  },
  {
   "a": "Nick Babinsky",
   "b": "Tusharkant Lenka",
   "team": "Pickle House",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 1.3,
   "avgActual": 0.3,
   "avgExpected": -2.4,
   "aId": "9790dabb-8be3-48df-9fc4-eecb920ec98c",
   "bId": "d54e2349-4533-4eae-861d-94842e36fe5c"
  },
  {
   "a": "Jim Darcangelo",
   "b": "Ryan Rosen",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.3,
   "avgActual": 7,
   "avgExpected": 4.1,
   "aId": "0530512b-466d-4ff7-9e89-7961b4a63110",
   "bId": "97f2b250-2030-4296-be61-63cffb17043b"
  },
  {
   "a": "Al Davies",
   "b": "Paul Ricciardi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.2,
   "avgActual": 0.5,
   "avgExpected": -2,
   "aId": "0466f02a-bbcd-450c-9e5c-0424ab18cb28",
   "bId": "ee29072a-5c5e-4f43-8589-0d53ee5b5f50"
  },
  {
   "a": "Jeff Laniado",
   "b": "Pranav Tailor",
   "team": "Montville",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 1.2,
   "avgActual": 1.5,
   "avgExpected": -0.9,
   "aId": "06d52e99-941a-4ced-9968-f56e6075105a",
   "bId": "ca17b2c0-9b3b-47e2-b370-c53ec37675e7"
  },
  {
   "a": "Jake Anderson",
   "b": "Dev Patel",
   "team": "Forward",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 1.2,
   "avgActual": -0.4,
   "avgExpected": -2.6,
   "aId": "41e02aef-d06c-4fda-87a1-61d609cec74f",
   "bId": "db4a522e-d5e2-4244-b527-8ecafa929bc0"
  },
  {
   "a": "Anthony Simonetti",
   "b": "Christopher Hendrickson",
   "team": "Pickleball HQ",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": 1.2,
   "avgActual": 1.5,
   "avgExpected": -0.5,
   "aId": "3a2b64a1-6eb6-41e4-92fe-8da3d95af11b",
   "bId": "7fc1ed1b-4763-49b4-a077-46a92c0df3d6"
  },
  {
   "a": "Daniel Phillips",
   "b": "Juan Millan",
   "team": "Pickleball HQ",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 1.2,
   "avgActual": 1.3,
   "avgExpected": -1.4,
   "aId": "1ddcd805-f965-4357-9567-35920e191f8c",
   "bId": "1e02d437-092e-4a23-92d9-c9a07fc25f2d"
  },
  {
   "a": "Josh Knupp",
   "b": "Nicolas Ha",
   "team": "Bounce Philly",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1,
   "avgActual": 9,
   "avgExpected": 6.9,
   "aId": "292c729f-c522-4f41-8208-e1caf7f94498",
   "bId": "78c6db04-57fc-4d21-ada7-80390f74e5c4"
  },
  {
   "a": "Joseph Lynskey",
   "b": "Neil Ottrando",
   "team": "Premiere",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 1,
   "avgActual": 1.8,
   "avgExpected": 0,
   "aId": "0e8c08b7-0e58-434b-8830-f37779f821dc",
   "bId": "4de9fd52-8910-4c2f-9aad-e2e55a0e33a1"
  },
  {
   "a": "Andrew Lin",
   "b": "Nathan Malhotra",
   "team": "Allstar Pickler",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1,
   "avgActual": 2,
   "avgExpected": -0.2,
   "aId": "3bdfa83e-2025-4441-b347-fade413a4179",
   "bId": "98bd685a-3161-45fc-941f-3a8c9f4849cf"
  },
  {
   "a": "Charlie Wood",
   "b": "Jordan Brochin",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1,
   "avgActual": 4,
   "avgExpected": 2,
   "aId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3",
   "bId": "a4176c65-8252-4eee-b2cb-28b8b7f1f036"
  },
  {
   "a": "Jason Van Lieu",
   "b": "Ryan Ciaccio",
   "team": "Pickle House",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 1,
   "avgActual": -1,
   "avgExpected": -3.3,
   "aId": "2b9bdb08-5299-4462-b2f3-badf1ff81b85",
   "bId": "2fcbca94-6b3e-4ed5-868e-7c1a5090ffa6"
  },
  {
   "a": "Paul Perumaly",
   "b": "David Brandolph",
   "team": "Bounce Philly",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1,
   "avgActual": 8.3,
   "avgExpected": 6.3,
   "aId": "9d9eff5c-bb8e-47b7-b1e6-7e4c7055bb8b",
   "bId": "be10853a-1f2c-4b56-8fd7-902ddc686401"
  },
  {
   "a": "Al Davies",
   "b": "Eric Berlinger",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 1.7,
   "avgExpected": -0.5,
   "aId": "0466f02a-bbcd-450c-9e5c-0424ab18cb28",
   "bId": "2fda2042-6613-42f8-ad93-c3cff9a58f3e"
  },
  {
   "a": "Joseph Lynskey",
   "b": "Nicholas Como",
   "team": "Premiere",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 6,
   "avgExpected": 4.1,
   "aId": "0e8c08b7-0e58-434b-8830-f37779f821dc",
   "bId": "a286a593-65d0-4119-a211-3cd57bba652a"
  },
  {
   "a": "Jesse Mynahan",
   "b": "Iassen Christov",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 1.5,
   "avgExpected": -0.1,
   "aId": "66b5f8fe-1456-4ca5-ba6a-9ee4de2052cb",
   "bId": "f07038ef-9bd8-4959-8ffd-cc939d3488ee"
  },
  {
   "a": "Luc Legaspi",
   "b": "Mike Martellacci",
   "team": "Forward",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.8,
   "avgActual": 1,
   "avgExpected": -0.5,
   "aId": "4d20f87d-068f-4cce-806d-6941153e72be",
   "bId": "fe5f5565-3a59-4eb6-9857-7dcb007f4900"
  },
  {
   "a": "Jason Feldman",
   "b": "Eden Ksendzovsky",
   "team": "Premiere",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 2.8,
   "avgExpected": 1.2,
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
   "synergy": 0.8,
   "avgActual": 4.3,
   "avgExpected": 2.5,
   "aId": "445e89c8-a23c-440c-bd3c-7eab366bdd85",
   "bId": "51352d99-02ac-4299-abac-a688bfade22f"
  },
  {
   "a": "Steven Perillo",
   "b": "Eugene Yudelson",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.8,
   "avgActual": -0.3,
   "avgExpected": -2.2,
   "aId": "7b88592c-0736-4fd3-b0e8-57ed1b521506",
   "bId": "f902ef24-02e2-46ed-a636-7b347d91e387"
  },
  {
   "a": "Jeremy Workman",
   "b": "Jb Harrington",
   "team": "Pickle Place",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.8,
   "avgActual": -2.3,
   "avgExpected": -4.1,
   "aId": "5a15e437-7769-4d60-bd0c-b6c48176289c",
   "bId": "73ed4fb9-ec9c-4203-952a-1a52b70ffc3e"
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
   "avgExpected": 1.9,
   "aId": "313be714-0a3e-4163-9a5d-eb56c17f638d",
   "bId": "66b5f8fe-1456-4ca5-ba6a-9ee4de2052cb"
  },
  {
   "a": "Cole Neimetz",
   "b": "Sagar Punjabi",
   "team": "Forward",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 1.7,
   "avgExpected": 0,
   "aId": "005c1a4c-4d04-4923-baea-1a720a4082ea",
   "bId": "68c18c2b-7123-40f4-bf13-e795d12a7583"
  },
  {
   "a": "Vincent Demarco",
   "b": "Matthew Berman",
   "team": "Pickle Place",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.7,
   "avgActual": -0.7,
   "avgExpected": -2.1,
   "aId": "5c88bc5a-3350-4271-8305-114385b45a3d",
   "bId": "8eca88a1-06d7-4f85-a5a4-b674c3b813d3"
  },
  {
   "a": "Cole Neimetz",
   "b": "Mike Martellacci",
   "team": "Forward",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.7,
   "avgActual": 1.8,
   "avgExpected": 0.6,
   "aId": "005c1a4c-4d04-4923-baea-1a720a4082ea",
   "bId": "fe5f5565-3a59-4eb6-9857-7dcb007f4900"
  },
  {
   "a": "Jordan Demcher",
   "b": "Raaj Singh",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.7,
   "avgActual": 7.7,
   "avgExpected": 6.1,
   "aId": "6d1beb10-bd5c-456f-95b5-1823752e8c62",
   "bId": "accc50ff-13a1-4349-9c6f-b725f2486931"
  },
  {
   "a": "Pat Wilson",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.7,
   "avgActual": 5.7,
   "avgExpected": 4.1,
   "aId": "2e77eb09-81b2-4cc7-8ed1-4cbf034705f6",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Sree Harsha Konduru",
   "b": "Steven Perillo",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 2,
   "avgExpected": 0.3,
   "aId": "439cf2c1-044c-450c-9dcc-4fdeafbb81cd",
   "bId": "7b88592c-0736-4fd3-b0e8-57ed1b521506"
  },
  {
   "a": "Shalin Rawal",
   "b": "Matthew Marletta",
   "team": "Montville",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.7,
   "avgActual": 2,
   "avgExpected": 0.5,
   "aId": "08530d21-2dc5-4f71-9d49-9191ec192860",
   "bId": "c3c6b787-5356-467d-8268-08e5f3cbc450"
  },
  {
   "a": "Vincent Demarco",
   "b": "Charles Evans",
   "team": "Pickle Place",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0.6,
   "avgActual": -3.7,
   "avgExpected": -4.8,
   "aId": "5c88bc5a-3350-4271-8305-114385b45a3d",
   "bId": "ebc8788f-79c2-4204-a14a-47b6bc480d5d"
  },
  {
   "a": "Jb Harrington",
   "b": "Vic Nguyen",
   "team": "Pickle Place",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": 0.6,
   "avgActual": -2.8,
   "avgExpected": -3.8,
   "aId": "73ed4fb9-ec9c-4203-952a-1a52b70ffc3e",
   "bId": "ff43e224-f380-42ae-ab2d-d135dc7f9905"
  },
  {
   "a": "Charles Evans",
   "b": "Vic Nguyen",
   "team": "Pickle Place",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0.6,
   "avgActual": -4,
   "avgExpected": -5.4,
   "aId": "ebc8788f-79c2-4204-a14a-47b6bc480d5d",
   "bId": "ff43e224-f380-42ae-ab2d-d135dc7f9905"
  },
  {
   "a": "John Price",
   "b": "Josh Knupp",
   "team": "Bounce Philly",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 2.8,
   "avgExpected": 1.5,
   "aId": "26bb625f-1de2-4b78-95d6-de6e7b81fe6a",
   "bId": "292c729f-c522-4f41-8208-e1caf7f94498"
  },
  {
   "a": "Juan Millan",
   "b": "Kyle Korman",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.6,
   "avgActual": 0.8,
   "avgExpected": -0.5,
   "aId": "1e02d437-092e-4a23-92d9-c9a07fc25f2d",
   "bId": "d61a3828-6dfc-480a-b26a-534b0fe58268"
  },
  {
   "a": "Dennis Yap",
   "b": "Jacob Yoo",
   "team": "Home Court",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.6,
   "avgActual": 1.5,
   "avgExpected": 0.2,
   "aId": "45ea05c6-ef48-4b0a-9f71-a640be038d08",
   "bId": "df0934fe-e584-4b4f-a549-a90499016d33"
  },
  {
   "a": "Jay Rohatgi",
   "b": "Vic Nguyen",
   "team": "Pickle Place",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.5,
   "avgActual": -0.7,
   "avgExpected": -1.8,
   "aId": "f5831f41-366b-4666-b780-448fc7971ad7",
   "bId": "ff43e224-f380-42ae-ab2d-d135dc7f9905"
  },
  {
   "a": "Eshan Kanetkar",
   "b": "Nicolas Ha",
   "team": "Bounce Philly",
   "n": 6,
   "w": 6,
   "l": 0,
   "synergy": 0.5,
   "avgActual": 6.2,
   "avgExpected": 5.3,
   "aId": "0f8e4988-5c5f-4023-bb2f-a9452618ce52",
   "bId": "78c6db04-57fc-4d21-ada7-80390f74e5c4"
  },
  {
   "a": "Michael Rapaglia",
   "b": "Daniel Antonelli",
   "team": "Premiere",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.5,
   "avgActual": 1.3,
   "avgExpected": 0.1,
   "aId": "0b84dcdf-2b96-4a9e-9eae-5523bf89c4f6",
   "bId": "cd0eb94b-4d32-4ba9-bcdc-3fba205d90f0"
  },
  {
   "a": "Sree Harsha Konduru",
   "b": "Charlie Wood",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 3.7,
   "avgExpected": 2.5,
   "aId": "439cf2c1-044c-450c-9dcc-4fdeafbb81cd",
   "bId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3"
  },
  {
   "a": "Kevin Lo",
   "b": "Liangjie Zhu",
   "team": "Allstar Pickler",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 1,
   "avgExpected": -0.1,
   "aId": "55816295-00f5-4b9b-bec7-6192da7c66c2",
   "bId": "972856ec-207d-4f89-9d97-6fda7c0e083b"
  },
  {
   "a": "Jeff Laniado",
   "b": "Matthew Marletta",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.4,
   "avgActual": 3.3,
   "avgExpected": 2.3,
   "aId": "06d52e99-941a-4ced-9968-f56e6075105a",
   "bId": "c3c6b787-5356-467d-8268-08e5f3cbc450"
  },
  {
   "a": "Charlie Wood",
   "b": "Ethan Rosen",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": 0.4,
   "avgActual": 0.2,
   "avgExpected": -0.5,
   "aId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3",
   "bId": "dae9f061-a8d1-4c21-97b1-cf7cd9e60322"
  },
  {
   "a": "Andrew Lin",
   "b": "Roberto Marcillo",
   "team": "Allstar Pickler",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.4,
   "avgActual": 3.3,
   "avgExpected": 2.3,
   "aId": "3bdfa83e-2025-4441-b347-fade413a4179",
   "bId": "4516a66f-67b3-4981-a16d-036deb8db9bc"
  },
  {
   "a": "Alexander King",
   "b": "Kevin Lo",
   "team": "Allstar Pickler",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.4,
   "avgActual": 2.3,
   "avgExpected": 1.5,
   "aId": "08f3645c-2c99-4ed0-9b8b-62b9be1a97a8",
   "bId": "55816295-00f5-4b9b-bec7-6192da7c66c2"
  },
  {
   "a": "Matthew Carrington",
   "b": "Michael Vincent",
   "team": "Home Court",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0.4,
   "avgActual": -4.5,
   "avgExpected": -5.2,
   "aId": "6a2f3777-38b2-4f02-b550-ce38395914d2",
   "bId": "7f44421c-476c-4857-99ed-3376b32289ca"
  },
  {
   "a": "Michael Rapaglia",
   "b": "Chris Frangipane",
   "team": "Premiere",
   "n": 5,
   "w": 5,
   "l": 0,
   "synergy": 0.4,
   "avgActual": 6.4,
   "avgExpected": 5.7,
   "aId": "0b84dcdf-2b96-4a9e-9eae-5523bf89c4f6",
   "bId": "e8bb81fd-869a-459d-8108-b9ac6bc1b84d"
  },
  {
   "a": "Dennis Yap",
   "b": "Kyle Wilson",
   "team": "Home Court",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 0,
   "avgExpected": -0.9,
   "aId": "45ea05c6-ef48-4b0a-9f71-a640be038d08",
   "bId": "b4df3298-b7ff-41ed-8453-9aa5e64a26de"
  },
  {
   "a": "Eric Berlinger",
   "b": "Mark Bernstein",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.3,
   "avgActual": -0.7,
   "avgExpected": -1.2,
   "aId": "2fda2042-6613-42f8-ad93-c3cff9a58f3e",
   "bId": "ddd8803a-e678-4f57-b6e8-68f011cd7108"
  },
  {
   "a": "Mark Bernstein",
   "b": "Paul Ricciardi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0.3,
   "avgActual": -4.3,
   "avgExpected": -5.1,
   "aId": "ddd8803a-e678-4f57-b6e8-68f011cd7108",
   "bId": "ee29072a-5c5e-4f43-8589-0d53ee5b5f50"
  },
  {
   "a": "Eshan Kanetkar",
   "b": "Anuj Mehta",
   "team": "Bounce Philly",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 4.3,
   "avgExpected": 3.6,
   "aId": "0f8e4988-5c5f-4023-bb2f-a9452618ce52",
   "bId": "17ae7f68-32f9-4610-8c29-4ffcad3ff0d8"
  },
  {
   "a": "Eshan Kanetkar",
   "b": "Josh Knupp",
   "team": "Bounce Philly",
   "n": 5,
   "w": 5,
   "l": 0,
   "synergy": 0.3,
   "avgActual": 8.6,
   "avgExpected": 8,
   "aId": "0f8e4988-5c5f-4023-bb2f-a9452618ce52",
   "bId": "292c729f-c522-4f41-8208-e1caf7f94498"
  },
  {
   "a": "Neil Ottrando",
   "b": "Gary White",
   "team": "Premiere",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.3,
   "avgActual": 1.8,
   "avgExpected": 1.3,
   "aId": "4de9fd52-8910-4c2f-9aad-e2e55a0e33a1",
   "bId": "9a26eab9-96be-45e1-b380-2845a0e8e668"
  },
  {
   "a": "Noah Goding",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 5,
   "avgExpected": 4.4,
   "aId": "80138d68-a74a-4f8c-aea1-7d31e682efa8",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Andrew Lin",
   "b": "Saif Mohamed",
   "team": "Allstar Pickler",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.3,
   "avgActual": -1,
   "avgExpected": -1.6,
   "aId": "3bdfa83e-2025-4441-b347-fade413a4179",
   "bId": "78bb852a-3183-4475-bf6c-b615ca87689e"
  },
  {
   "a": "Anthony Simonetti",
   "b": "Kyle Korman",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.3,
   "avgActual": -1,
   "avgExpected": -1.5,
   "aId": "3a2b64a1-6eb6-41e4-92fe-8da3d95af11b",
   "bId": "d61a3828-6dfc-480a-b26a-534b0fe58268"
  },
  {
   "a": "Jun Zhi Tan",
   "b": "Ritesh Patel",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.2,
   "avgActual": -3,
   "avgExpected": -3.4,
   "aId": "d0e16b4b-7708-425d-ae9d-e3992c4e7fe2",
   "bId": "e2f86c8b-755e-42a0-8828-f2965f4fbbe7"
  },
  {
   "a": "Josh Fink",
   "b": "Nick Lavalette",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.2,
   "avgActual": -1,
   "avgExpected": -1.3,
   "aId": "6a70d918-9cd3-47d0-a40a-901a406452b6",
   "bId": "78166efd-32b0-4f51-b7d1-74da45ef9d50"
  },
  {
   "a": "Gary White",
   "b": "Daniel Antonelli",
   "team": "Premiere",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": 0.2,
   "avgActual": -1.4,
   "avgExpected": -1.7,
   "aId": "9a26eab9-96be-45e1-b380-2845a0e8e668",
   "bId": "cd0eb94b-4d32-4ba9-bcdc-3fba205d90f0"
  },
  {
   "a": "Gary White",
   "b": "Matthew Schwartz",
   "team": "Premiere",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 1.3,
   "avgExpected": 0.8,
   "aId": "9a26eab9-96be-45e1-b380-2845a0e8e668",
   "bId": "a432d3e0-17c2-4741-a4b2-7f72b7a81a5f"
  },
  {
   "a": "Varun Gurram",
   "b": "Ethan Rosen",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.2,
   "avgActual": -1.5,
   "avgExpected": -1.9,
   "aId": "44864b51-f901-4470-a6bd-891495ffd132",
   "bId": "dae9f061-a8d1-4c21-97b1-cf7cd9e60322"
  },
  {
   "a": "Nick Babinsky",
   "b": "Vaughn Mcclelland",
   "team": "Pickle House",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.2,
   "avgActual": -1.7,
   "avgExpected": -2.1,
   "aId": "9790dabb-8be3-48df-9fc4-eecb920ec98c",
   "bId": "c33f3ff1-2c81-4630-8980-64fa03a7b102"
  },
  {
   "a": "Bryan Mccourt",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.2,
   "avgActual": 0.3,
   "avgExpected": 0,
   "aId": "74f9fe34-f8c5-49dd-b504-939d0b4f5aaa",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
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
   "a": "Elliot Stevens",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 4.8,
   "avgExpected": 4.4,
   "aId": "3c27afe7-2382-44c1-a50d-cf7326aa325a",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Alexander King",
   "b": "Saif Mohamed",
   "team": "Allstar Pickler",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 0.7,
   "avgExpected": 0.2,
   "aId": "08f3645c-2c99-4ed0-9b8b-62b9be1a97a8",
   "bId": "78bb852a-3183-4475-bf6c-b615ca87689e"
  },
  {
   "a": "Xhulio Kola",
   "b": "Jake Maske",
   "team": "Montville",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.1,
   "avgActual": 4.8,
   "avgExpected": 4.6,
   "aId": "765b48a2-1800-4796-9b6e-39f78b3dfe8c",
   "bId": "dae921b5-d9da-47cb-9f22-0b6863940dd5"
  },
  {
   "a": "Davis Kahl",
   "b": "Dev Patel",
   "team": "Forward",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.1,
   "avgActual": -2.8,
   "avgExpected": -3,
   "aId": "76b19538-3ce3-4569-b273-34c14544ce30",
   "bId": "db4a522e-d5e2-4244-b527-8ecafa929bc0"
  },
  {
   "a": "Jordan Demcher",
   "b": "Harvey Mitchell",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 1.3,
   "avgExpected": 1.2,
   "aId": "6d1beb10-bd5c-456f-95b5-1823752e8c62",
   "bId": "c5fa38d0-add2-462c-b3de-5b62dd4d1386"
  },
  {
   "a": "Nicolas Ha",
   "b": "Elliott Bauer",
   "team": "Bounce Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.1,
   "avgActual": 3.5,
   "avgExpected": 3.4,
   "aId": "78c6db04-57fc-4d21-ada7-80390f74e5c4",
   "bId": "eea6a616-e242-4a3c-9a46-098432e0ab91"
  },
  {
   "a": "Christopher Hendrickson",
   "b": "Jimmy Ramja",
   "team": "Pickleball HQ",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 3.2,
   "avgExpected": 2.9,
   "aId": "7fc1ed1b-4763-49b4-a077-46a92c0df3d6",
   "bId": "ade57877-7c11-4a46-88bf-789a50906901"
  },
  {
   "a": "Shalin Rawal",
   "b": "Jake Maske",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 2.3,
   "avgExpected": 2.2,
   "aId": "08530d21-2dc5-4f71-9d49-9191ec192860",
   "bId": "dae921b5-d9da-47cb-9f22-0b6863940dd5"
  },
  {
   "a": "Luc Legaspi",
   "b": "Jon Wheel",
   "team": "Forward",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.1,
   "avgActual": -1.7,
   "avgExpected": -1.9,
   "aId": "4d20f87d-068f-4cce-806d-6941153e72be",
   "bId": "980c2469-2017-4943-bc0d-5c49f0526f85"
  },
  {
   "a": "Josh Fink",
   "b": "Ritesh Patel",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0,
   "avgActual": -3.7,
   "avgExpected": -3.7,
   "aId": "6a70d918-9cd3-47d0-a40a-901a406452b6",
   "bId": "e2f86c8b-755e-42a0-8828-f2965f4fbbe7"
  },
  {
   "a": "Davis Kahl",
   "b": "Mike Martellacci",
   "team": "Forward",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0,
   "avgActual": -1.2,
   "avgExpected": -1.2,
   "aId": "76b19538-3ce3-4569-b273-34c14544ce30",
   "bId": "fe5f5565-3a59-4eb6-9857-7dcb007f4900"
  },
  {
   "a": "Ernest Kinkel",
   "b": "Dev Patel",
   "team": "Forward",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0,
   "avgActual": -1.2,
   "avgExpected": -1.2,
   "aId": "7a1c361f-c7d3-4c22-b956-97042b883e96",
   "bId": "db4a522e-d5e2-4244-b527-8ecafa929bc0"
  },
  {
   "a": "Tusharkant Lenka",
   "b": "Dipen Bhatt",
   "team": "Pickle House",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0,
   "avgActual": 1,
   "avgExpected": 0.9,
   "aId": "d54e2349-4533-4eae-861d-94842e36fe5c",
   "bId": "fe8af1d3-ff62-430d-90af-32794cc7b912"
  },
  {
   "a": "Alexander King",
   "b": "Charley Ma",
   "team": "Allstar Pickler",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0,
   "avgActual": 2.7,
   "avgExpected": 2.6,
   "aId": "08f3645c-2c99-4ed0-9b8b-62b9be1a97a8",
   "bId": "14c024ce-7dc7-4c38-8c17-3467871220b6"
  },
  {
   "a": "Nick Lavalette",
   "b": "Jun Zhi Tan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.1,
   "avgActual": -3,
   "avgExpected": -2.8,
   "aId": "78166efd-32b0-4f51-b7d1-74da45ef9d50",
   "bId": "d0e16b4b-7708-425d-ae9d-e3992c4e7fe2"
  },
  {
   "a": "Austin Gow",
   "b": "Chris Fratinardo",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -0.1,
   "avgActual": 5.7,
   "avgExpected": 5.9,
   "aId": "0e577096-0b13-441d-b087-cc49cb55cfe2",
   "bId": "99779531-e32b-47d5-b580-171a74844d91"
  },
  {
   "a": "Daniel Phillips",
   "b": "Christopher Hendrickson",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 1,
   "avgExpected": 1.2,
   "aId": "1ddcd805-f965-4357-9567-35920e191f8c",
   "bId": "7fc1ed1b-4763-49b4-a077-46a92c0df3d6"
  },
  {
   "a": "Elliot Stevens",
   "b": "Noah Goding",
   "team": "Home Court",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 3.5,
   "avgExpected": 3.7,
   "aId": "3c27afe7-2382-44c1-a50d-cf7326aa325a",
   "bId": "80138d68-a74a-4f8c-aea1-7d31e682efa8"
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
   "a": "Neil Ottrando",
   "b": "Matthew Schwartz",
   "team": "Premiere",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.2,
   "avgActual": -0.7,
   "avgExpected": -0.1,
   "aId": "4de9fd52-8910-4c2f-9aad-e2e55a0e33a1",
   "bId": "a432d3e0-17c2-4741-a4b2-7f72b7a81a5f"
  },
  {
   "a": "Jordan Brochin",
   "b": "Ethan Rosen",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.2,
   "avgActual": 0.5,
   "avgExpected": 0.9,
   "aId": "a4176c65-8252-4eee-b2cb-28b8b7f1f036",
   "bId": "dae9f061-a8d1-4c21-97b1-cf7cd9e60322"
  },
  {
   "a": "Aadhar Rohila",
   "b": "Pranav Tailor",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.3,
   "avgActual": 2,
   "avgExpected": 2.6,
   "aId": "05dac392-82dc-4f06-bfea-39887b921722",
   "bId": "ca17b2c0-9b3b-47e2-b370-c53ec37675e7"
  },
  {
   "a": "Luca Hendrickson",
   "b": "Kyle Korman",
   "team": "Pickleball HQ",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.3,
   "avgActual": -0.3,
   "avgExpected": 0.1,
   "aId": "bd14255e-c654-49a4-99a1-26e02c67c7c7",
   "bId": "d61a3828-6dfc-480a-b26a-534b0fe58268"
  },
  {
   "a": "Juan Millan",
   "b": "Erik Reilly",
   "team": "Pickleball HQ",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -4,
   "avgExpected": -3.3,
   "aId": "1e02d437-092e-4a23-92d9-c9a07fc25f2d",
   "bId": "479815f2-1e14-4b96-9423-d99c15b2fe2b"
  },
  {
   "a": "Josh Knupp",
   "b": "Ethan Le",
   "team": "Bounce Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.4,
   "avgActual": 2.5,
   "avgExpected": 3.4,
   "aId": "292c729f-c522-4f41-8208-e1caf7f94498",
   "bId": "8bfd04ae-7aa7-4373-9302-bd7940a71ebe"
  },
  {
   "a": "Kyle Wilson",
   "b": "Jacob Yoo",
   "team": "Home Court",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.4,
   "avgActual": -3,
   "avgExpected": -2.2,
   "aId": "b4df3298-b7ff-41ed-8453-9aa5e64a26de",
   "bId": "df0934fe-e584-4b4f-a549-a90499016d33"
  },
  {
   "a": "Michael Rapaglia",
   "b": "Gary White",
   "team": "Premiere",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.5,
   "avgActual": 0.3,
   "avgExpected": 1.2,
   "aId": "0b84dcdf-2b96-4a9e-9eae-5523bf89c4f6",
   "bId": "9a26eab9-96be-45e1-b380-2845a0e8e668"
  },
  {
   "a": "Michael Rapaglia",
   "b": "Jason Feldman",
   "team": "Premiere",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.5,
   "avgActual": 0.3,
   "avgExpected": 1.5,
   "aId": "0b84dcdf-2b96-4a9e-9eae-5523bf89c4f6",
   "bId": "5636cdc5-7a65-4202-abbb-5999eee35ab3"
  },
  {
   "a": "Joseph Lynskey",
   "b": "Matthew Schwartz",
   "team": "Premiere",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 0.3,
   "avgExpected": 1.6,
   "aId": "0e8c08b7-0e58-434b-8830-f37779f821dc",
   "bId": "a432d3e0-17c2-4741-a4b2-7f72b7a81a5f"
  },
  {
   "a": "Sree Harsha Konduru",
   "b": "Eugene Yudelson",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.6,
   "avgActual": -3.5,
   "avgExpected": -2.4,
   "aId": "439cf2c1-044c-450c-9dcc-4fdeafbb81cd",
   "bId": "f902ef24-02e2-46ed-a636-7b347d91e387"
  },
  {
   "a": "Andrew Lin",
   "b": "Kevin Lo",
   "team": "Allstar Pickler",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.6,
   "avgActual": -0.7,
   "avgExpected": 0.8,
   "aId": "3bdfa83e-2025-4441-b347-fade413a4179",
   "bId": "55816295-00f5-4b9b-bec7-6192da7c66c2"
  },
  {
   "a": "Austin Williams",
   "b": "Jacob Yoo",
   "team": "Home Court",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.6,
   "avgActual": -2.3,
   "avgExpected": -0.9,
   "aId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9",
   "bId": "df0934fe-e584-4b4f-a549-a90499016d33"
  },
  {
   "a": "Pranav Tailor",
   "b": "Jake Maske",
   "team": "Montville",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.7,
   "avgActual": 3,
   "avgExpected": 4.4,
   "aId": "ca17b2c0-9b3b-47e2-b370-c53ec37675e7",
   "bId": "dae921b5-d9da-47cb-9f22-0b6863940dd5"
  },
  {
   "a": "Ritesh Patel",
   "b": "Paul Ricciardi",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -8,
   "avgExpected": -6.3,
   "aId": "e2f86c8b-755e-42a0-8828-f2965f4fbbe7",
   "bId": "ee29072a-5c5e-4f43-8589-0d53ee5b5f50"
  },
  {
   "a": "Luc Legaspi",
   "b": "Davis Kahl",
   "team": "Forward",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -3,
   "avgExpected": -1.6,
   "aId": "4d20f87d-068f-4cce-806d-6941153e72be",
   "bId": "76b19538-3ce3-4569-b273-34c14544ce30"
  },
  {
   "a": "Matthew Berman",
   "b": "Evan Grabowski",
   "team": "Pickle Place",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -5,
   "avgExpected": -3.5,
   "aId": "8eca88a1-06d7-4f85-a5a4-b674c3b813d3",
   "bId": "e8e0daa2-a3f5-4fb0-a621-b2a5d146c2d4"
  },
  {
   "a": "Luc Legaspi",
   "b": "Sagar Punjabi",
   "team": "Forward",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -1.2,
   "avgExpected": 0.1,
   "aId": "4d20f87d-068f-4cce-806d-6941153e72be",
   "bId": "68c18c2b-7123-40f4-bf13-e795d12a7583"
  },
  {
   "a": "Anuj Mehta",
   "b": "Daniel Borgia",
   "team": "Bounce Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.7,
   "avgActual": 1.8,
   "avgExpected": 3.2,
   "aId": "17ae7f68-32f9-4610-8c29-4ffcad3ff0d8",
   "bId": "ae3cd925-c856-44dd-9cf5-3a2bd343adf2"
  },
  {
   "a": "Varun Gurram",
   "b": "Charlie Wood",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.7,
   "avgActual": 0.7,
   "avgExpected": 2.2,
   "aId": "44864b51-f901-4470-a6bd-891495ffd132",
   "bId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3"
  },
  {
   "a": "Nicholas Como",
   "b": "Matthew Schwartz",
   "team": "Premiere",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": 0,
   "avgExpected": 1.7,
   "aId": "a286a593-65d0-4119-a211-3cd57bba652a",
   "bId": "a432d3e0-17c2-4741-a4b2-7f72b7a81a5f"
  },
  {
   "a": "Nicholas Como",
   "b": "Chris Frangipane",
   "team": "Premiere",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": -0.7,
   "avgActual": 3.5,
   "avgExpected": 4.9,
   "aId": "a286a593-65d0-4119-a211-3cd57bba652a",
   "bId": "e8bb81fd-869a-459d-8108-b9ac6bc1b84d"
  },
  {
   "a": "Michael Taylor",
   "b": "Ethan Le",
   "team": "Bounce Philly",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.8,
   "avgActual": -2.3,
   "avgExpected": -0.4,
   "aId": "23871699-a12b-4eb6-89cb-62fec790e3fb",
   "bId": "8bfd04ae-7aa7-4373-9302-bd7940a71ebe"
  },
  {
   "a": "Christopher Hendrickson",
   "b": "Luca Hendrickson",
   "team": "Pickleball HQ",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.8,
   "avgActual": -1.2,
   "avgExpected": 0.3,
   "aId": "7fc1ed1b-4763-49b4-a077-46a92c0df3d6",
   "bId": "bd14255e-c654-49a4-99a1-26e02c67c7c7"
  },
  {
   "a": "Ryan Johnson",
   "b": "Kyle Wilson",
   "team": "Home Court",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.8,
   "avgActual": -4,
   "avgExpected": -2.7,
   "aId": "62677973-769a-4bbb-a645-06442c103c58",
   "bId": "b4df3298-b7ff-41ed-8453-9aa5e64a26de"
  },
  {
   "a": "Jimmy Ramja",
   "b": "Luca Hendrickson",
   "team": "Pickleball HQ",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.8,
   "avgActual": -3,
   "avgExpected": -1.1,
   "aId": "ade57877-7c11-4a46-88bf-789a50906901",
   "bId": "bd14255e-c654-49a4-99a1-26e02c67c7c7"
  },
  {
   "a": "Nick Morrissey",
   "b": "Ryan Johnson",
   "team": "Home Court",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.8,
   "avgActual": -4.7,
   "avgExpected": -3.2,
   "aId": "4c6d8c96-cd3a-44b2-98a5-2dcf594c57b8",
   "bId": "62677973-769a-4bbb-a645-06442c103c58"
  },
  {
   "a": "Mark Bernstein",
   "b": "Ritesh Patel",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -5.7,
   "avgExpected": -3.6,
   "aId": "ddd8803a-e678-4f57-b6e8-68f011cd7108",
   "bId": "e2f86c8b-755e-42a0-8828-f2965f4fbbe7"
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
   "avgExpected": -2.1,
   "aId": "1ddcd805-f965-4357-9567-35920e191f8c",
   "bId": "51dd0df2-d833-4037-a26d-5da2eb3d570e"
  },
  {
   "a": "Saif Mohamed",
   "b": "Liangjie Zhu",
   "team": "Allstar Pickler",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -2.3,
   "avgExpected": -0.1,
   "aId": "78bb852a-3183-4475-bf6c-b615ca87689e",
   "bId": "972856ec-207d-4f89-9d97-6fda7c0e083b"
  },
  {
   "a": "Kevin Bane",
   "b": "Sal Bwint",
   "team": "Pickle Place",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1,
   "avgActual": -11,
   "avgExpected": -8.8,
   "aId": "7d36c311-938a-48ca-b27f-f86ceeed88b5",
   "bId": "8db75058-7f84-48bc-9a6c-e15a8fa1a71e"
  },
  {
   "a": "Jake Anderson",
   "b": "Jon Wheel",
   "team": "Forward",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.1,
   "avgActual": -5,
   "avgExpected": -2.4,
   "aId": "41e02aef-d06c-4fda-87a1-61d609cec74f",
   "bId": "980c2469-2017-4943-bc0d-5c49f0526f85"
  },
  {
   "a": "Joseph Lynskey",
   "b": "Jason Feldman",
   "team": "Premiere",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -1.1,
   "avgActual": -2.2,
   "avgExpected": -0.3,
   "aId": "0e8c08b7-0e58-434b-8830-f37779f821dc",
   "bId": "5636cdc5-7a65-4202-abbb-5999eee35ab3"
  },
  {
   "a": "Al Davies",
   "b": "Nick Lavalette",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.2,
   "avgActual": -3.7,
   "avgExpected": -0.8,
   "aId": "0466f02a-bbcd-450c-9e5c-0424ab18cb28",
   "bId": "78166efd-32b0-4f51-b7d1-74da45ef9d50"
  },
  {
   "a": "Jake Anderson",
   "b": "Ernest Kinkel",
   "team": "Forward",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -1.2,
   "avgActual": -3.3,
   "avgExpected": -1.3,
   "aId": "41e02aef-d06c-4fda-87a1-61d609cec74f",
   "bId": "7a1c361f-c7d3-4c22-b956-97042b883e96"
  },
  {
   "a": "Aadhar Rohila",
   "b": "Matthew Marletta",
   "team": "Montville",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -1.3,
   "avgActual": 0.7,
   "avgExpected": 2.9,
   "aId": "05dac392-82dc-4f06-bfea-39887b921722",
   "bId": "c3c6b787-5356-467d-8268-08e5f3cbc450"
  },
  {
   "a": "Jeff Laniado",
   "b": "Iassen Christov",
   "team": "Montville",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -1.4,
   "avgActual": -1.8,
   "avgExpected": 0.7,
   "aId": "06d52e99-941a-4ced-9968-f56e6075105a",
   "bId": "f07038ef-9bd8-4959-8ffd-cc939d3488ee"
  },
  {
   "a": "Roberto Marcillo",
   "b": "Saif Mohamed",
   "team": "Allstar Pickler",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -1.5,
   "avgActual": -7,
   "avgExpected": -4,
   "aId": "4516a66f-67b3-4981-a16d-036deb8db9bc",
   "bId": "78bb852a-3183-4475-bf6c-b615ca87689e"
  },
  {
   "a": "Ethan Rosen",
   "b": "Eugene Yudelson",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.6,
   "avgActual": -5.7,
   "avgExpected": -2,
   "aId": "dae9f061-a8d1-4c21-97b1-cf7cd9e60322",
   "bId": "f902ef24-02e2-46ed-a636-7b347d91e387"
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
   "result": "away",
   "week": 3,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Allstar Pickler",
   "time": "2026-12-21T19:00:00",
   "complete": true,
   "homePoints": 576,
   "awayPoints": 642,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "John Fallone",
      "Jun Zhi Tan"
     ],
     "a": [
      "Marc Padre",
      "Allan Orchard"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 14,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 23,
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
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Nick Lavalette",
      "Paul Ricciardi"
     ],
     "a": [
      "Marc Padre",
      "Allan Orchard"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 24,
     "as": 22,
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
     "ff": 0,
     "hs": 23,
     "as": 21,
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
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "John Fallone",
      "Paul Ricciardi"
     ],
     "a": [
      "Marc Padre",
      "Liangjie Zhu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Eric Berlinger",
      "Ritesh Patel"
     ],
     "a": [
      "Marc Padre",
      "Liangjie Zhu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 21,
     "as": 11,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Josh Fink",
      "Jun Zhi Tan"
     ],
     "a": [
      "Marc Padre",
      "Roberto Marcillo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 10,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Al Davies",
      "Josh Fink"
     ],
     "a": [
      "Marc Padre",
      "Roberto Marcillo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 10,
     "as": 21,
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
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Eric Berlinger",
      "Paul Ricciardi"
     ],
     "a": [
      "Marc Padre",
      "Alexander King"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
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
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Eric Berlinger",
      "John Fallone"
     ],
     "a": [
      "Marc Padre",
      "Alexander King"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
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
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Jun Zhi Tan",
      "Ritesh Patel"
     ],
     "a": [
      "Saif Mohamed",
      "Liangjie Zhu"
     ]
    }
   ],
   "subs": [
    "Marc Padre"
   ]
  },
  {
   "result": "home",
   "week": 3,
   "home": "Bounce Malvern",
   "away": "Pickle Place",
   "time": "2026-12-21T19:30:00",
   "complete": true,
   "homePoints": 651,
   "awayPoints": 497,
   "homeGW": 28,
   "awayGW": 4,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Raaj Singh",
      "Matt Enz"
     ],
     "a": [
      "Charles Evans",
      "Neal Pfeiffenberger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ryan Hathaway",
      "Anushk Gupta"
     ],
     "a": [
      "Ken Weinstein",
      "Sal Bwint"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 9,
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
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Ryan Rosen",
      "Jim Darcangelo"
     ],
     "a": [
      "William Dyer",
      "Neal Pfeiffenberger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Matt Enz",
      "Sandro Stefanelli"
     ],
     "a": [
      "Jb Harrington",
      "Ken Weinstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ryan Rosen",
      "Anushk Gupta"
     ],
     "a": [
      "William Dyer",
      "Matthew Berman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ryan Hathaway",
      "Sandro Stefanelli"
     ],
     "a": [
      "Evan Grabowski",
      "Neal Pfeiffenberger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Raaj Singh",
      "Anushk Gupta"
     ],
     "a": [
      "William Dyer",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Chris Fratinardo",
      "Jordan Demcher"
     ],
     "a": [
      "Evan Grabowski",
      "Ken Weinstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Raaj Singh",
      "Austin Gow"
     ],
     "a": [
      "Ken Weinstein",
      "Sal Bwint"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jim Darcangelo",
      "Anushk Gupta"
     ],
     "a": [
      "Evan Grabowski",
      "Neal Pfeiffenberger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Raaj Singh",
      "Matt Enz"
     ],
     "a": [
      "William Dyer",
      "Vic Nguyen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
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
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jim Darcangelo",
      "Jordan Demcher"
     ],
     "a": [
      "Jb Harrington",
      "Ken Weinstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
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
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Anushk Gupta",
      "Austin Gow"
     ],
     "a": [
      "William Dyer",
      "Matthew Berman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Ryan Hathaway",
      "Jordan Demcher"
     ],
     "a": [
      "Neal Pfeiffenberger",
      "Sal Bwint"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Chris Fratinardo",
      "Austin Gow"
     ],
     "a": [
      "William Dyer",
      "Vincent Demarco"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ryan Rosen",
      "Jim Darcangelo"
     ],
     "a": [
      "Jeremy Workman",
      "Ken Weinstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Raaj Singh",
      "Jordan Demcher"
     ],
     "a": [
      "Charles Evans",
      "Neal Pfeiffenberger"
     ]
    }
   ],
   "subs": [
    "Neal Pfeiffenberger",
    "William Dyer",
    "Ken Weinstein"
   ]
  },
  {
   "result": "home",
   "week": 3,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Pickleball HQ",
   "time": "2026-12-21T19:30:00",
   "complete": true,
   "homePoints": 614,
   "awayPoints": 596,
   "homeGW": 17,
   "awayGW": 15,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jordan Brochin",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Kyle Korman",
      "Luca Hendrickson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jordan Brochin",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Kyle Korman",
      "Luca Hendrickson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sree Harsha Konduru",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Christopher Hendrickson",
      "Anthony Simonetti"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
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
     "ff": 0,
     "hs": 7,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 14,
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
     "ff": 0,
     "hs": 22,
     "as": 24,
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
     "ff": 0,
     "hs": 21,
     "as": 12,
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
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Ethan Rosen",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Luca Hendrickson",
      "Samuel Levinson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Ethan Rosen",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Christopher Hendrickson",
      "Daniel Phillips"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 21,
     "as": 23,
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
     "ff": 0,
     "hs": 21,
     "as": 9,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ricard Benjamin Fuentes",
      "Abhishekh Mehra"
     ],
     "a": [
      "Luca Hendrickson",
      "Juan Millan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 14,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ricard Benjamin Fuentes",
      "Abhishekh Mehra"
     ],
     "a": [
      "Anthony Simonetti",
      "Erik Reilly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 14,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Charlie Wood",
      "Ricard Benjamin Fuentes"
     ],
     "a": [
      "Jimmy Ramja",
      "Erik Reilly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Eugene Yudelson",
      "Abhishekh Mehra"
     ],
     "a": [
      "Daniel Phillips",
      "Juan Millan"
     ]
    }
   ],
   "subs": [
    "Ricard Benjamin Fuentes"
   ]
  },
  {
   "result": "home",
   "week": 3,
   "home": "Montville",
   "away": "Home Court",
   "time": "2026-12-21T19:30:00",
   "complete": true,
   "homePoints": 658,
   "awayPoints": 546,
   "homeGW": 24,
   "awayGW": 8,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 21,
     "as": 8,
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
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Brandon Tsang",
      "Ram Dr"
     ],
     "a": [
      "Marc Kunesch",
      "Nick Morrissey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Matthew Marletta",
      "Brandon Tsang"
     ],
     "a": [
      "Bryan Mccourt",
      "Matthew Carrington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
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
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Vyas Maddukuri",
      "Aadhar Rohila"
     ],
     "a": [
      "Ryan Johnson",
      "Marc Kunesch"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Vyas Maddukuri",
      "Brandon Tsang"
     ],
     "a": [
      "Michael Vincent",
      "Marc Kunesch"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 21,
     "as": 11,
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
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Abdullah Osman",
      "Vyas Maddukuri"
     ],
     "a": [
      "Matthew Carrington",
      "Michael Vincent"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Shalin Rawal",
      "Abdullah Osman"
     ],
     "a": [
      "Bryan Mccourt",
      "Dennis Yap"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 9,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jeff Laniado",
      "Vyas Maddukuri"
     ],
     "a": [
      "Nick Morrissey",
      "Michael Vincent"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Matthew Marletta",
      "Aadhar Rohila"
     ],
     "a": [
      "Austin Williams",
      "Ryan Johnson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Brandon Tsang",
      "Shalin Rawal"
     ],
     "a": [
      "Bryan Mccourt",
      "Dennis Yap"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 23,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 4,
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
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Jeff Laniado",
      "Brandon Tsang"
     ],
     "a": [
      "Kyle Wilson",
      "Dennis Yap"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 21,
     "as": 8,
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
     "ff": 0,
     "hs": 20,
     "as": 22,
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
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ram Dr",
      "Vyas Maddukuri"
     ],
     "a": [
      "Matthew Carrington",
      "Nick Morrissey"
     ]
    }
   ],
   "subs": [
    "Vyas Maddukuri",
    "Brandon Tsang"
   ]
  },
  {
   "result": "away",
   "week": 3,
   "home": "Pickle House",
   "away": "Premiere",
   "time": "2026-12-21T19:30:00",
   "complete": true,
   "homePoints": 581,
   "awayPoints": 639,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 27,
     "as": 25,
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
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 9,
     "as": 21,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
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
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 8,
     "as": 21,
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
     "ff": 0,
     "hs": 11,
     "as": 21,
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
     "ff": 0,
     "hs": 23,
     "as": 21,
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
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 24,
     "as": 22,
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
     "ff": 0,
     "hs": 12,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 23,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 14,
     "as": 21,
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
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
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
     "ff": 0,
     "hs": 22,
     "as": 24,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Chris Damato",
      "Tusharkant Lenka"
     ],
     "a": [
      "Matthew Schwartz",
      "Neil Ottrando"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 3,
   "home": "Bounce Philly",
   "away": "Forward",
   "time": "2026-12-21T19:30:00",
   "complete": true,
   "homePoints": 681,
   "awayPoints": 512,
   "homeGW": 28,
   "awayGW": 4,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "David Brandolph",
      "Paul Perumaly"
     ],
     "a": [
      "Jake Anderson",
      "Dev Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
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
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Josh Knupp",
      "Eshan Kanetkar"
     ],
     "a": [
      "Cole Neimetz",
      "Santhosh Kumar Kalipalayam Kandasamy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 32,
     "as": 30,
     "h": [
      "Jordan Clever",
      "Brian Barenbaum"
     ],
     "a": [
      "Mike Martellacci",
      "Luc Legaspi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 21,
     "as": 11,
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
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Eshan Kanetkar",
      "Nicolas Ha"
     ],
     "a": [
      "Mike Martellacci",
      "Ryan Gerstel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Joshua Kim",
      "Brian Barenbaum"
     ],
     "a": [
      "Luc Legaspi",
      "Jon Wheel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Joshua Kim",
      "Paul Perumaly"
     ],
     "a": [
      "Luc Legaspi",
      "Ryan Gerstel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Josh Knupp",
      "Nicolas Ha"
     ],
     "a": [
      "Jake Anderson",
      "Santhosh Kumar Kalipalayam Kandasamy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Eshan Kanetkar",
      "Brian Barenbaum"
     ],
     "a": [
      "Dev Patel",
      "Davis Kahl"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "David Brandolph",
      "Paul Perumaly"
     ],
     "a": [
      "Davis Kahl",
      "Santhosh Kumar Kalipalayam Kandasamy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Joshua Kim",
      "Nicolas Ha"
     ],
     "a": [
      "Jon Wheel",
      "Ryan Gerstel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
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
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "David Brandolph",
      "Brian Barenbaum"
     ],
     "a": [
      "Ryan Gerstel",
      "Cole Neimetz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jordan Clever",
      "Paul Perumaly"
     ],
     "a": [
      "Luc Legaspi",
      "Jon Wheel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Nicolas Ha",
      "Eshan Kanetkar"
     ],
     "a": [
      "Santhosh Kumar Kalipalayam Kandasamy",
      "Dev Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Paul Perumaly",
      "Daniel Borgia"
     ],
     "a": [
      "Jake Anderson",
      "Ernest Kinkel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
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
     "ff": 0,
     "hs": 28,
     "as": 26,
     "h": [
      "David Brandolph",
      "John Price"
     ],
     "a": [
      "Santhosh Kumar Kalipalayam Kandasamy",
      "Luc Legaspi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Joshua Kim",
      "Brian Barenbaum"
     ],
     "a": [
      "Jon Wheel",
      "Ryan Gerstel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Eshan Kanetkar",
      "Joshua Kim"
     ],
     "a": [
      "Jon Wheel",
      "Santhosh Kumar Kalipalayam Kandasamy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Paul Perumaly",
      "Daniel Borgia"
     ],
     "a": [
      "Jake Anderson",
      "Cole Neimetz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jordan Clever",
      "John Price"
     ],
     "a": [
      "Mike Martellacci",
      "Ryan Gerstel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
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
     "ff": 0,
     "hs": 21,
     "as": 17,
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
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "David Brandolph",
      "Brian Barenbaum"
     ],
     "a": [
      "Jake Anderson",
      "Dev Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Joshua Kim",
      "Nicolas Ha"
     ],
     "a": [
      "Ernest Kinkel",
      "Davis Kahl"
     ]
    }
   ],
   "subs": [
    "Joshua Kim",
    "Paul Perumaly",
    "Brian Barenbaum",
    "Santhosh Kumar Kalipalayam Kandasamy",
    "Ryan Gerstel"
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
  "matchesPlayed": 18,
  "provisionalMatches": 0,
  "weeks": "1-3",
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
   },
   {
    "week": 3,
    "label": "3",
    "seq": 2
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
   "South",
   "Central"
  ],
  "podSource": "api",
  "reportedPods": [
   "Central",
   "North",
   "South"
  ]
 }
};
  DATA.meta.asOf = "2026-12-22T04:41:44.871Z";
  window.DATA = DATA;
  window.CPL_DATASETS = window.CPL_DATASETS || {};
  window.CPL_DATASETS["022234f5"] = DATA;
})();
