(function () {
  const DATA = {
 "players": [
  {
   "name": "Joshua Ahn",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 93,
   "mixedWins": 2,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 0,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 33,
   "ppg": 21,
   "leagueRank": 59,
   "rating": 2.6,
   "ratingGames": 6,
   "confidence": 57,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -0.1,
   "playerId": "fff3fe71-d4a6-4103-9290-0ef57035471c"
  },
  {
   "name": "Marina Cozac",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 29,
   "wins": 28,
   "losses": 1,
   "pointsWon": 607,
   "totalPointsAgainst": 375,
   "mixedWins": 16,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 96.6,
   "diff": 232,
   "ppg": 20.9,
   "leagueRank": 1,
   "rating": 5.6,
   "ratingGames": 43,
   "confidence": 90,
   "strengthOfPartners": 2.1,
   "strengthOfOpponents": 1.3,
   "playerId": "13c8aeab-aa52-4bc2-bf23-96a2cabe4181"
  },
  {
   "name": "Vince Ha",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 16,
   "losses": 2,
   "pointsWon": 367,
   "totalPointsAgainst": 304,
   "mixedWins": 7,
   "mixedLosses": 1,
   "genderWins": 9,
   "genderLosses": 1,
   "clutchWins": 7,
   "clutchLosses": 1,
   "winPct": 88.9,
   "diff": 63,
   "ppg": 20.4,
   "leagueRank": 61,
   "rating": 0.8,
   "ratingGames": 42,
   "confidence": 89,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.8,
   "playerId": "e8ff72be-37a6-464e-8e88-bfb034ffcd9d"
  },
  {
   "name": "Austin Gow",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 14,
   "losses": 2,
   "pointsWon": 330,
   "totalPointsAgainst": 266,
   "mixedWins": 8,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 2,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 87.5,
   "diff": 64,
   "ppg": 20.6,
   "leagueRank": 57,
   "rating": 1,
   "ratingGames": 16,
   "confidence": 75,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -1,
   "playerId": "0e577096-0b13-441d-b087-cc49cb55cfe2"
  },
  {
   "name": "Elliott Albanese",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 7,
   "losses": 1,
   "pointsWon": 163,
   "totalPointsAgainst": 137,
   "mixedWins": 3,
   "mixedLosses": 1,
   "genderWins": 4,
   "genderLosses": 0,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 87.5,
   "diff": 26,
   "ppg": 20.4,
   "leagueRank": 122,
   "rating": -0.1,
   "ratingGames": 8,
   "confidence": 62,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -1.2,
   "playerId": "6af88387-5e2b-4ea7-b732-22885e4931a8"
  },
  {
   "name": "Chad Durkin",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 12,
   "losses": 2,
   "pointsWon": 282,
   "totalPointsAgainst": 217,
   "mixedWins": 6,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 65,
   "ppg": 20.1,
   "leagueRank": 81,
   "rating": 2.8,
   "ratingGames": 14,
   "confidence": 74,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.2,
   "playerId": "54ed1c79-aaa0-486d-851b-d5a4db375b94"
  },
  {
   "name": "Dylan Unkert",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 145,
   "totalPointsAgainst": 134,
   "mixedWins": 3,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 1,
   "clutchWins": 5,
   "clutchLosses": 1,
   "winPct": 85.7,
   "diff": 11,
   "ppg": 20.7,
   "leagueRank": 116,
   "rating": 1.8,
   "ratingGames": 7,
   "confidence": 61,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.7,
   "playerId": "35415e5c-19db-4389-9839-b63d7e09851f"
  },
  {
   "name": "Hruday Vemparala",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 278,
   "totalPointsAgainst": 232,
   "mixedWins": 7,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 78.6,
   "diff": 46,
   "ppg": 19.9,
   "leagueRank": 108,
   "rating": 1.4,
   "ratingGames": 14,
   "confidence": 74,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.2,
   "playerId": "bc3db6dc-48f5-46f3-aec3-638d15ca7285"
  },
  {
   "name": "Kerrin Maurer",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 51,
   "wins": 40,
   "losses": 11,
   "pointsWon": 1027,
   "totalPointsAgainst": 814,
   "mixedWins": 18,
   "mixedLosses": 6,
   "genderWins": 22,
   "genderLosses": 5,
   "clutchWins": 8,
   "clutchLosses": 3,
   "winPct": 78.4,
   "diff": 213,
   "ppg": 20.1,
   "leagueRank": 3,
   "rating": 4.1,
   "ratingGames": 58,
   "confidence": 92,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.8,
   "playerId": "1d63ce3d-20c2-40ae-94ca-e8e6e458004e"
  },
  {
   "name": "Gissel Escalante",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 69,
   "wins": 54,
   "losses": 15,
   "pointsWon": 1395,
   "totalPointsAgainst": 1111,
   "mixedWins": 27,
   "mixedLosses": 8,
   "genderWins": 27,
   "genderLosses": 7,
   "clutchWins": 12,
   "clutchLosses": 7,
   "winPct": 78.3,
   "diff": 284,
   "ppg": 20.2,
   "leagueRank": 2,
   "rating": 4.2,
   "ratingGames": 85,
   "confidence": 94,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.7,
   "playerId": "63221cc8-e303-4675-8dde-4fc77e871627"
  },
  {
   "name": "Lou Frignito",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 88,
   "wins": 68,
   "losses": 20,
   "pointsWon": 1768,
   "totalPointsAgainst": 1394,
   "mixedWins": 35,
   "mixedLosses": 9,
   "genderWins": 33,
   "genderLosses": 11,
   "clutchWins": 11,
   "clutchLosses": 9,
   "winPct": 77.3,
   "diff": 374,
   "ppg": 20.1,
   "leagueRank": 5,
   "rating": 3.3,
   "ratingGames": 112,
   "confidence": 95,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.5,
   "playerId": "1afca308-dca6-4828-946a-0ca6ad1b0c44"
  },
  {
   "name": "Maanav Shah",
   "gender": "Male",
   "team": "Monroe",
   "matches": 13,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 92,
   "wins": 71,
   "losses": 21,
   "pointsWon": 1870,
   "totalPointsAgainst": 1551,
   "mixedWins": 39,
   "mixedLosses": 7,
   "genderWins": 32,
   "genderLosses": 14,
   "clutchWins": 23,
   "clutchLosses": 13,
   "winPct": 77.2,
   "diff": 319,
   "ppg": 20.3,
   "leagueRank": 4,
   "rating": 4.5,
   "ratingGames": 92,
   "confidence": 94,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.5,
   "playerId": "0a1270b0-26f6-4328-85bc-bf3f329a746e"
  },
  {
   "name": "Paula Ro",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 26,
   "wins": 20,
   "losses": 6,
   "pointsWon": 515,
   "totalPointsAgainst": 439,
   "mixedWins": 9,
   "mixedLosses": 1,
   "genderWins": 11,
   "genderLosses": 5,
   "clutchWins": 8,
   "clutchLosses": 2,
   "winPct": 76.9,
   "diff": 76,
   "ppg": 19.8,
   "leagueRank": 30,
   "rating": 1.5,
   "ratingGames": 26,
   "confidence": 84,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.2,
   "playerId": "3cf3093b-1667-4242-9ad5-1d72fc5d24f8"
  },
  {
   "name": "Nick Meale",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 95,
   "wins": 72,
   "losses": 23,
   "pointsWon": 1907,
   "totalPointsAgainst": 1522,
   "mixedWins": 35,
   "mixedLosses": 12,
   "genderWins": 37,
   "genderLosses": 11,
   "clutchWins": 15,
   "clutchLosses": 12,
   "winPct": 75.8,
   "diff": 385,
   "ppg": 20.1,
   "leagueRank": 6,
   "rating": 3.1,
   "ratingGames": 119,
   "confidence": 95,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.6,
   "playerId": "ec0bad09-8256-49b3-ae86-3add22dd995f"
  },
  {
   "name": "Ally Yan",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 48,
   "wins": 36,
   "losses": 12,
   "pointsWon": 958,
   "totalPointsAgainst": 785,
   "mixedWins": 16,
   "mixedLosses": 11,
   "genderWins": 20,
   "genderLosses": 1,
   "clutchWins": 9,
   "clutchLosses": 2,
   "winPct": 75,
   "diff": 173,
   "ppg": 20,
   "leagueRank": 8,
   "rating": 1.3,
   "ratingGames": 62,
   "confidence": 92,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.6,
   "playerId": "c4eafe22-4dce-47af-978a-5e4bd5afa11a"
  },
  {
   "name": "Gift Horn",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 6,
   "losses": 2,
   "pointsWon": 164,
   "totalPointsAgainst": 130,
   "mixedWins": 4,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 75,
   "diff": 34,
   "ppg": 20.5,
   "leagueRank": 136,
   "rating": 1,
   "ratingGames": 8,
   "confidence": 61,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": -0.6,
   "playerId": "9eba6702-22e5-4b53-b6f0-acc44ac2034d"
  },
  {
   "name": "Thomas Dill",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 6,
   "losses": 2,
   "pointsWon": 161,
   "totalPointsAgainst": 134,
   "mixedWins": 2,
   "mixedLosses": 2,
   "genderWins": 4,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 27,
   "ppg": 20.1,
   "leagueRank": 130,
   "rating": 2.9,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.2,
   "playerId": "dbb4451c-263d-48e8-88c3-de221796f55b"
  },
  {
   "name": "Kristen Clemmer",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 6,
   "losses": 2,
   "pointsWon": 161,
   "totalPointsAgainst": 146,
   "mixedWins": 3,
   "mixedLosses": 1,
   "genderWins": 3,
   "genderLosses": 1,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 15,
   "ppg": 20.1,
   "leagueRank": 142,
   "rating": 3,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 2,
   "playerId": "7f2ca847-7635-4bda-9073-7625e6812f32"
  },
  {
   "name": "Charles Neufeldt",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 3,
   "losses": 1,
   "pointsWon": 80,
   "totalPointsAgainst": 66,
   "mixedWins": 3,
   "mixedLosses": 1,
   "genderWins": 0,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 75,
   "diff": 14,
   "ppg": 20,
   "leagueRank": 121,
   "rating": 3,
   "ratingGames": 4,
   "confidence": 48,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 1.9,
   "playerId": "3c38f00f-0e85-4c62-96c8-656bf7352f55"
  },
  {
   "name": "Anita Buggins",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 55,
   "wins": 41,
   "losses": 14,
   "pointsWon": 1080,
   "totalPointsAgainst": 934,
   "mixedWins": 21,
   "mixedLosses": 7,
   "genderWins": 20,
   "genderLosses": 7,
   "clutchWins": 8,
   "clutchLosses": 4,
   "winPct": 74.5,
   "diff": 146,
   "ppg": 19.6,
   "leagueRank": 7,
   "rating": 3.2,
   "ratingGames": 61,
   "confidence": 92,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 1.3,
   "playerId": "2ea90a18-1ef3-4ade-a855-2a3fd178abd7"
  },
  {
   "name": "Meghan Mediratta",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 31,
   "wins": 23,
   "losses": 8,
   "pointsWon": 625,
   "totalPointsAgainst": 504,
   "mixedWins": 10,
   "mixedLosses": 5,
   "genderWins": 13,
   "genderLosses": 3,
   "clutchWins": 7,
   "clutchLosses": 5,
   "winPct": 74.2,
   "diff": 121,
   "ppg": 20.2,
   "leagueRank": 23,
   "rating": 2.2,
   "ratingGames": 38,
   "confidence": 88,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.5,
   "playerId": "abc80b43-6769-4254-ae9a-b4b63b06de1d"
  },
  {
   "name": "Zoe Ousouljoglou",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 50,
   "wins": 37,
   "losses": 13,
   "pointsWon": 1002,
   "totalPointsAgainst": 859,
   "mixedWins": 19,
   "mixedLosses": 7,
   "genderWins": 18,
   "genderLosses": 6,
   "clutchWins": 9,
   "clutchLosses": 8,
   "winPct": 74,
   "diff": 143,
   "ppg": 20,
   "leagueRank": 13,
   "rating": 1.7,
   "ratingGames": 50,
   "confidence": 91,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0,
   "playerId": "269fe355-d2eb-41b8-9e92-a1438aec65e3"
  },
  {
   "name": "Yuki Kim",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 86,
   "wins": 63,
   "losses": 23,
   "pointsWon": 1691,
   "totalPointsAgainst": 1391,
   "mixedWins": 35,
   "mixedLosses": 13,
   "genderWins": 28,
   "genderLosses": 10,
   "clutchWins": 15,
   "clutchLosses": 9,
   "winPct": 73.3,
   "diff": 300,
   "ppg": 19.7,
   "leagueRank": 12,
   "rating": 2.3,
   "ratingGames": 110,
   "confidence": 95,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": 0.7,
   "playerId": "afec0287-b62d-4aaf-977f-afb96aed0e17"
  },
  {
   "name": "Michael Li",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 56,
   "wins": 41,
   "losses": 15,
   "pointsWon": 1098,
   "totalPointsAgainst": 926,
   "mixedWins": 24,
   "mixedLosses": 3,
   "genderWins": 17,
   "genderLosses": 12,
   "clutchWins": 10,
   "clutchLosses": 5,
   "winPct": 73.2,
   "diff": 172,
   "ppg": 19.6,
   "leagueRank": 9,
   "rating": 3.4,
   "ratingGames": 79,
   "confidence": 93,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.8,
   "playerId": "dc81629b-4ff7-45c4-b38e-b3b836bc0769"
  },
  {
   "name": "Emily Babinsky",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 74,
   "wins": 54,
   "losses": 20,
   "pointsWon": 1454,
   "totalPointsAgainst": 1287,
   "mixedWins": 24,
   "mixedLosses": 14,
   "genderWins": 30,
   "genderLosses": 6,
   "clutchWins": 22,
   "clutchLosses": 6,
   "winPct": 73,
   "diff": 167,
   "ppg": 19.6,
   "leagueRank": 17,
   "rating": 1.6,
   "ratingGames": 96,
   "confidence": 94,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.2,
   "playerId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "name": "Nick Dehmer",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 22,
   "wins": 16,
   "losses": 6,
   "pointsWon": 434,
   "totalPointsAgainst": 387,
   "mixedWins": 9,
   "mixedLosses": 3,
   "genderWins": 7,
   "genderLosses": 3,
   "clutchWins": 6,
   "clutchLosses": 2,
   "winPct": 72.7,
   "diff": 47,
   "ppg": 19.7,
   "leagueRank": 65,
   "rating": 2.4,
   "ratingGames": 45,
   "confidence": 90,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.5,
   "playerId": "3cd8477e-8352-44a7-916f-ac2e3c3005f2"
  },
  {
   "name": "Kaylyn Swankoski",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 83,
   "wins": 60,
   "losses": 23,
   "pointsWon": 1652,
   "totalPointsAgainst": 1378,
   "mixedWins": 31,
   "mixedLosses": 9,
   "genderWins": 29,
   "genderLosses": 14,
   "clutchWins": 11,
   "clutchLosses": 12,
   "winPct": 72.3,
   "diff": 274,
   "ppg": 19.9,
   "leagueRank": 10,
   "rating": 3.3,
   "ratingGames": 98,
   "confidence": 94,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.9,
   "playerId": "72949bef-7cab-4942-ab45-e5203024a8d5"
  },
  {
   "name": "Conor Landrigan",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 5,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 32,
   "wins": 23,
   "losses": 9,
   "pointsWon": 642,
   "totalPointsAgainst": 547,
   "mixedWins": 11,
   "mixedLosses": 6,
   "genderWins": 12,
   "genderLosses": 3,
   "clutchWins": 8,
   "clutchLosses": 5,
   "winPct": 71.9,
   "diff": 95,
   "ppg": 20.1,
   "leagueRank": 15,
   "rating": 1.8,
   "ratingGames": 44,
   "confidence": 90,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 0.7,
   "playerId": "931df78f-b759-497d-ba8d-be7d3f41f668"
  },
  {
   "name": "Emily Ocasio",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 10,
   "losses": 4,
   "pointsWon": 286,
   "totalPointsAgainst": 249,
   "mixedWins": 7,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 4,
   "clutchLosses": 4,
   "winPct": 71.4,
   "diff": 37,
   "ppg": 20.4,
   "leagueRank": 137,
   "rating": -1,
   "ratingGames": 14,
   "confidence": 72,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -1.6,
   "playerId": "12584e84-045d-4de1-8edc-7ccbcb1ee27a"
  },
  {
   "name": "Taina Wesner",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 143,
   "totalPointsAgainst": 122,
   "mixedWins": 4,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 71.4,
   "diff": 21,
   "ppg": 20.4,
   "leagueRank": 152,
   "rating": -0.1,
   "ratingGames": 7,
   "confidence": 59,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -1.1,
   "playerId": "583c5e68-0868-4a21-b1f0-0e68b9559476"
  },
  {
   "name": "Paige Metzler",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 137,
   "totalPointsAgainst": 120,
   "mixedWins": 1,
   "mixedLosses": 2,
   "genderWins": 4,
   "genderLosses": 0,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 17,
   "ppg": 19.6,
   "leagueRank": 144,
   "rating": 2,
   "ratingGames": 7,
   "confidence": 58,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.1,
   "playerId": "fbbe5ed6-1d46-48b3-9461-5922944a1016"
  },
  {
   "name": "Liz Chen",
   "gender": "Female",
   "team": "Home Court",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 137,
   "totalPointsAgainst": 126,
   "mixedWins": 3,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 11,
   "ppg": 19.6,
   "leagueRank": 156,
   "rating": 0.8,
   "ratingGames": 7,
   "confidence": 60,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.1,
   "playerId": "af8a1a22-e434-42d2-9868-4e746b8f9b1a"
  },
  {
   "name": "Yoyo Shen",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 69,
   "wins": 49,
   "losses": 20,
   "pointsWon": 1339,
   "totalPointsAgainst": 1175,
   "mixedWins": 28,
   "mixedLosses": 8,
   "genderWins": 21,
   "genderLosses": 12,
   "clutchWins": 14,
   "clutchLosses": 5,
   "winPct": 71,
   "diff": 164,
   "ppg": 19.4,
   "leagueRank": 20,
   "rating": 2.2,
   "ratingGames": 91,
   "confidence": 94,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.8,
   "playerId": "9d47a1aa-c44c-4ddd-8953-dc40f79b1016"
  },
  {
   "name": "Teresa Wang",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 47,
   "wins": 33,
   "losses": 14,
   "pointsWon": 940,
   "totalPointsAgainst": 789,
   "mixedWins": 16,
   "mixedLosses": 8,
   "genderWins": 17,
   "genderLosses": 6,
   "clutchWins": 10,
   "clutchLosses": 6,
   "winPct": 70.2,
   "diff": 151,
   "ppg": 20,
   "leagueRank": 16,
   "rating": 2.8,
   "ratingGames": 71,
   "confidence": 93,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 1,
   "playerId": "741de6b9-5fe7-49aa-9c55-5ff4050bb7a1"
  },
  {
   "name": "Arianna Haresign",
   "gender": "Female",
   "team": "Jersey Devil",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 80,
   "wins": 56,
   "losses": 24,
   "pointsWon": 1591,
   "totalPointsAgainst": 1376,
   "mixedWins": 32,
   "mixedLosses": 12,
   "genderWins": 24,
   "genderLosses": 12,
   "clutchWins": 17,
   "clutchLosses": 7,
   "winPct": 70,
   "diff": 215,
   "ppg": 19.9,
   "leagueRank": 11,
   "rating": 3.9,
   "ratingGames": 80,
   "confidence": 93,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 1,
   "playerId": "556f84fc-4f7c-4199-a104-6e906d71605c"
  },
  {
   "name": "Bruno Casino",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 43,
   "wins": 30,
   "losses": 13,
   "pointsWon": 865,
   "totalPointsAgainst": 765,
   "mixedWins": 12,
   "mixedLosses": 9,
   "genderWins": 18,
   "genderLosses": 4,
   "clutchWins": 11,
   "clutchLosses": 10,
   "winPct": 69.8,
   "diff": 100,
   "ppg": 20.1,
   "leagueRank": 14,
   "rating": 3.7,
   "ratingGames": 43,
   "confidence": 89,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 1.1,
   "playerId": "d195dff9-7f38-402c-8164-44640f89c3fa"
  },
  {
   "name": "Hector Irizarry",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 43,
   "wins": 30,
   "losses": 13,
   "pointsWon": 828,
   "totalPointsAgainst": 746,
   "mixedWins": 19,
   "mixedLosses": 5,
   "genderWins": 11,
   "genderLosses": 8,
   "clutchWins": 11,
   "clutchLosses": 2,
   "winPct": 69.8,
   "diff": 82,
   "ppg": 19.3,
   "leagueRank": 22,
   "rating": 2.2,
   "ratingGames": 50,
   "confidence": 91,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 1.2,
   "playerId": "a50a69d0-0a8c-4241-b768-846b1591d180"
  },
  {
   "name": "Robert Khalev",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 9,
   "losses": 4,
   "pointsWon": 250,
   "totalPointsAgainst": 251,
   "mixedWins": 5,
   "mixedLosses": 3,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 6,
   "clutchLosses": 0,
   "winPct": 69.2,
   "diff": -1,
   "ppg": 19.2,
   "leagueRank": 149,
   "rating": 0.8,
   "ratingGames": 13,
   "confidence": 74,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": -0.2,
   "playerId": "094c3b61-96e3-48c6-8172-10b7eaf528f4"
  },
  {
   "name": "Amy Yan",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 48,
   "wins": 33,
   "losses": 15,
   "pointsWon": 961,
   "totalPointsAgainst": 792,
   "mixedWins": 14,
   "mixedLosses": 10,
   "genderWins": 19,
   "genderLosses": 5,
   "clutchWins": 5,
   "clutchLosses": 11,
   "winPct": 68.8,
   "diff": 169,
   "ppg": 20,
   "leagueRank": 18,
   "rating": 2.5,
   "ratingGames": 60,
   "confidence": 92,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.4,
   "playerId": "e121745d-7833-45f1-965b-67653bd4751e"
  },
  {
   "name": "Dylan Ashbach",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 73,
   "wins": 50,
   "losses": 23,
   "pointsWon": 1435,
   "totalPointsAgainst": 1249,
   "mixedWins": 29,
   "mixedLosses": 10,
   "genderWins": 21,
   "genderLosses": 13,
   "clutchWins": 13,
   "clutchLosses": 10,
   "winPct": 68.5,
   "diff": 186,
   "ppg": 19.7,
   "leagueRank": 19,
   "rating": 3.3,
   "ratingGames": 87,
   "confidence": 94,
   "strengthOfPartners": 2,
   "strengthOfOpponents": 1.4,
   "playerId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "name": "Andrew Wakefield",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 54,
   "wins": 37,
   "losses": 17,
   "pointsWon": 1061,
   "totalPointsAgainst": 989,
   "mixedWins": 23,
   "mixedLosses": 6,
   "genderWins": 14,
   "genderLosses": 11,
   "clutchWins": 16,
   "clutchLosses": 8,
   "winPct": 68.5,
   "diff": 72,
   "ppg": 19.6,
   "leagueRank": 21,
   "rating": 1.7,
   "ratingGames": 59,
   "confidence": 92,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 1,
   "playerId": "5f429a7f-18c6-49e3-a804-6aa2a930f09c"
  },
  {
   "name": "Scotland Reynolds",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 28,
   "wins": 19,
   "losses": 9,
   "pointsWon": 542,
   "totalPointsAgainst": 454,
   "mixedWins": 9,
   "mixedLosses": 5,
   "genderWins": 10,
   "genderLosses": 4,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 67.9,
   "diff": 88,
   "ppg": 19.4,
   "leagueRank": 49,
   "rating": 2.4,
   "ratingGames": 52,
   "confidence": 91,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": 1,
   "playerId": "f73639c7-39ff-4cb8-b5a1-09c073c5c7b3"
  },
  {
   "name": "Hannah Nussbaum",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 62,
   "wins": 42,
   "losses": 20,
   "pointsWon": 1217,
   "totalPointsAgainst": 1109,
   "mixedWins": 17,
   "mixedLosses": 10,
   "genderWins": 25,
   "genderLosses": 10,
   "clutchWins": 16,
   "clutchLosses": 8,
   "winPct": 67.7,
   "diff": 108,
   "ppg": 19.6,
   "leagueRank": 24,
   "rating": 1.8,
   "ratingGames": 76,
   "confidence": 93,
   "strengthOfPartners": 2.3,
   "strengthOfOpponents": 1.4,
   "playerId": "84b7c449-501c-438d-a3eb-ee67cc92fa0e"
  },
  {
   "name": "Chris Long",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 52,
   "wins": 35,
   "losses": 17,
   "pointsWon": 1027,
   "totalPointsAgainst": 935,
   "mixedWins": 21,
   "mixedLosses": 5,
   "genderWins": 14,
   "genderLosses": 12,
   "clutchWins": 16,
   "clutchLosses": 8,
   "winPct": 67.3,
   "diff": 92,
   "ppg": 19.8,
   "leagueRank": 31,
   "rating": 1.3,
   "ratingGames": 67,
   "confidence": 92,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.6,
   "playerId": "f7f6ce2d-1cbb-45f9-ad8f-e42b89b99554"
  },
  {
   "name": "Shelah Wallace",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 67,
   "wins": 45,
   "losses": 22,
   "pointsWon": 1302,
   "totalPointsAgainst": 1178,
   "mixedWins": 21,
   "mixedLosses": 11,
   "genderWins": 24,
   "genderLosses": 11,
   "clutchWins": 18,
   "clutchLosses": 4,
   "winPct": 67.2,
   "diff": 124,
   "ppg": 19.4,
   "leagueRank": 26,
   "rating": 2.4,
   "ratingGames": 75,
   "confidence": 93,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 1.2,
   "playerId": "fa519fb1-87ca-4a7b-9265-4aba9807929f"
  },
  {
   "name": "Alex Szczepkowski",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 10,
   "losses": 5,
   "pointsWon": 293,
   "totalPointsAgainst": 230,
   "mixedWins": 5,
   "mixedLosses": 3,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 63,
   "ppg": 19.5,
   "leagueRank": 110,
   "rating": 4.1,
   "ratingGames": 15,
   "confidence": 76,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 1.3,
   "playerId": "0908e5fb-c5d1-401d-ab40-70a07f8466e0"
  },
  {
   "name": "Steven Fernandez",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 24,
   "wins": 16,
   "losses": 8,
   "pointsWon": 471,
   "totalPointsAgainst": 426,
   "mixedWins": 9,
   "mixedLosses": 2,
   "genderWins": 7,
   "genderLosses": 6,
   "clutchWins": 7,
   "clutchLosses": 5,
   "winPct": 66.7,
   "diff": 45,
   "ppg": 19.6,
   "leagueRank": 87,
   "rating": 1.5,
   "ratingGames": 35,
   "confidence": 87,
   "strengthOfPartners": 2,
   "strengthOfOpponents": 1,
   "playerId": "7a9bc90f-45eb-410a-a56b-a1b7c9a8145c"
  },
  {
   "name": "Nick Babinsky",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 118,
   "totalPointsAgainst": 102,
   "mixedWins": 2,
   "mixedLosses": 1,
   "genderWins": 2,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 16,
   "ppg": 19.7,
   "leagueRank": 165,
   "rating": -0.1,
   "ratingGames": 6,
   "confidence": 55,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -1.5,
   "playerId": "9790dabb-8be3-48df-9fc4-eecb920ec98c"
  },
  {
   "name": "Deepak Sunku",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 118,
   "totalPointsAgainst": 115,
   "mixedWins": 2,
   "mixedLosses": 1,
   "genderWins": 2,
   "genderLosses": 1,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 3,
   "ppg": 19.7,
   "leagueRank": 174,
   "rating": 0.3,
   "ratingGames": 6,
   "confidence": 58,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.3,
   "playerId": "ce590106-6f19-43b7-8a91-4dc31d28eb31"
  },
  {
   "name": "Cristi Landrigan",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 62,
   "wins": 41,
   "losses": 21,
   "pointsWon": 1220,
   "totalPointsAgainst": 1072,
   "mixedWins": 22,
   "mixedLosses": 9,
   "genderWins": 19,
   "genderLosses": 12,
   "clutchWins": 8,
   "clutchLosses": 11,
   "winPct": 66.1,
   "diff": 148,
   "ppg": 19.7,
   "leagueRank": 29,
   "rating": 1.8,
   "ratingGames": 73,
   "confidence": 93,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.4,
   "playerId": "1be028eb-1b92-4961-b508-fa0879c78017"
  },
  {
   "name": "Jonah Fliegelman",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 5,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 35,
   "wins": 23,
   "losses": 12,
   "pointsWon": 681,
   "totalPointsAgainst": 600,
   "mixedWins": 12,
   "mixedLosses": 8,
   "genderWins": 11,
   "genderLosses": 4,
   "clutchWins": 4,
   "clutchLosses": 5,
   "winPct": 65.7,
   "diff": 81,
   "ppg": 19.5,
   "leagueRank": 28,
   "rating": 2.9,
   "ratingGames": 47,
   "confidence": 90,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 1.2,
   "playerId": "1070bcd5-fdff-4adc-8d03-460a208fe4e8"
  },
  {
   "name": "Dustin Rabinowitz",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 46,
   "wins": 30,
   "losses": 16,
   "pointsWon": 903,
   "totalPointsAgainst": 788,
   "mixedWins": 14,
   "mixedLosses": 8,
   "genderWins": 16,
   "genderLosses": 8,
   "clutchWins": 7,
   "clutchLosses": 10,
   "winPct": 65.2,
   "diff": 115,
   "ppg": 19.6,
   "leagueRank": 27,
   "rating": 1.6,
   "ratingGames": 54,
   "confidence": 91,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.6,
   "playerId": "d23839c0-334b-4423-9305-0c6281523d5d"
  },
  {
   "name": "Chris Tabeling",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 71,
   "wins": 46,
   "losses": 25,
   "pointsWon": 1381,
   "totalPointsAgainst": 1273,
   "mixedWins": 23,
   "mixedLosses": 12,
   "genderWins": 23,
   "genderLosses": 13,
   "clutchWins": 18,
   "clutchLosses": 12,
   "winPct": 64.8,
   "diff": 108,
   "ppg": 19.5,
   "leagueRank": 41,
   "rating": 0.6,
   "ratingGames": 95,
   "confidence": 94,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.7,
   "playerId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76"
  },
  {
   "name": "Ali Husain",
   "gender": "Male",
   "team": "Monroe",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 51,
   "wins": 33,
   "losses": 18,
   "pointsWon": 984,
   "totalPointsAgainst": 910,
   "mixedWins": 15,
   "mixedLosses": 12,
   "genderWins": 18,
   "genderLosses": 6,
   "clutchWins": 12,
   "clutchLosses": 5,
   "winPct": 64.7,
   "diff": 74,
   "ppg": 19.3,
   "leagueRank": 36,
   "rating": 0.2,
   "ratingGames": 57,
   "confidence": 92,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0,
   "playerId": "09d614ca-a9b2-44b6-a402-51046c6883af"
  },
  {
   "name": "Jenna Irwin",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 31,
   "wins": 20,
   "losses": 11,
   "pointsWon": 612,
   "totalPointsAgainst": 488,
   "mixedWins": 6,
   "mixedLosses": 10,
   "genderWins": 14,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 6,
   "winPct": 64.5,
   "diff": 124,
   "ppg": 19.7,
   "leagueRank": 39,
   "rating": 3.7,
   "ratingGames": 38,
   "confidence": 88,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.7,
   "playerId": "85e52e3b-5238-4583-8d1a-cc57f8218ef6"
  },
  {
   "name": "James Cannizzaro",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 31,
   "wins": 20,
   "losses": 11,
   "pointsWon": 592,
   "totalPointsAgainst": 576,
   "mixedWins": 13,
   "mixedLosses": 2,
   "genderWins": 7,
   "genderLosses": 9,
   "clutchWins": 10,
   "clutchLosses": 3,
   "winPct": 64.5,
   "diff": 16,
   "ppg": 19.1,
   "leagueRank": 78,
   "rating": -0.2,
   "ratingGames": 46,
   "confidence": 90,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.1,
   "playerId": "9f2987f3-a389-4d47-9dcd-e619d94cbc18"
  },
  {
   "name": "Alyssa Boyle",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 73,
   "wins": 47,
   "losses": 26,
   "pointsWon": 1437,
   "totalPointsAgainst": 1237,
   "mixedWins": 20,
   "mixedLosses": 13,
   "genderWins": 27,
   "genderLosses": 13,
   "clutchWins": 7,
   "clutchLosses": 11,
   "winPct": 64.4,
   "diff": 200,
   "ppg": 19.7,
   "leagueRank": 25,
   "rating": 3.3,
   "ratingGames": 80,
   "confidence": 93,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 1,
   "playerId": "22123177-1eb2-4285-bc92-f75799e175dd"
  },
  {
   "name": "Taylor Hartman",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 70,
   "wins": 45,
   "losses": 25,
   "pointsWon": 1326,
   "totalPointsAgainst": 1271,
   "mixedWins": 23,
   "mixedLosses": 10,
   "genderWins": 22,
   "genderLosses": 15,
   "clutchWins": 19,
   "clutchLosses": 5,
   "winPct": 64.3,
   "diff": 55,
   "ppg": 18.9,
   "leagueRank": 45,
   "rating": 0.4,
   "ratingGames": 93,
   "confidence": 94,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.8,
   "playerId": "3bf2f55b-b253-4d2a-b1b9-d5953ef1b8ec"
  },
  {
   "name": "Manny Lai",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 61,
   "wins": 39,
   "losses": 22,
   "pointsWon": 1165,
   "totalPointsAgainst": 1103,
   "mixedWins": 17,
   "mixedLosses": 10,
   "genderWins": 22,
   "genderLosses": 12,
   "clutchWins": 15,
   "clutchLosses": 6,
   "winPct": 63.9,
   "diff": 62,
   "ppg": 19.1,
   "leagueRank": 42,
   "rating": 1.9,
   "ratingGames": 68,
   "confidence": 93,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 1,
   "playerId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "name": "Rachel Alfano",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 66,
   "wins": 42,
   "losses": 24,
   "pointsWon": 1273,
   "totalPointsAgainst": 1164,
   "mixedWins": 21,
   "mixedLosses": 11,
   "genderWins": 21,
   "genderLosses": 13,
   "clutchWins": 10,
   "clutchLosses": 8,
   "winPct": 63.6,
   "diff": 109,
   "ppg": 19.3,
   "leagueRank": 33,
   "rating": 1.9,
   "ratingGames": 73,
   "confidence": 93,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.9,
   "playerId": "ce7aca89-06ac-4cd9-8944-a482216ffd58"
  },
  {
   "name": "Zach Hollmann",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 79,
   "wins": 50,
   "losses": 29,
   "pointsWon": 1532,
   "totalPointsAgainst": 1396,
   "mixedWins": 30,
   "mixedLosses": 9,
   "genderWins": 20,
   "genderLosses": 20,
   "clutchWins": 18,
   "clutchLosses": 14,
   "winPct": 63.3,
   "diff": 136,
   "ppg": 19.4,
   "leagueRank": 35,
   "rating": 0.9,
   "ratingGames": 95,
   "confidence": 94,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.5,
   "playerId": "8aef2d8a-0bd4-45df-b5d1-1a120a81ef0f"
  },
  {
   "name": "Nahla Bernhardt",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 27,
   "wins": 17,
   "losses": 10,
   "pointsWon": 520,
   "totalPointsAgainst": 493,
   "mixedWins": 9,
   "mixedLosses": 6,
   "genderWins": 8,
   "genderLosses": 4,
   "clutchWins": 6,
   "clutchLosses": 4,
   "winPct": 63,
   "diff": 27,
   "ppg": 19.3,
   "leagueRank": 72,
   "rating": -0.4,
   "ratingGames": 27,
   "confidence": 85,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.1,
   "playerId": "9dae8c17-6878-473a-83e9-a43b434f876b"
  },
  {
   "name": "Ruhi Shah",
   "gender": "Female",
   "team": "Monroe",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 96,
   "wins": 60,
   "losses": 36,
   "pointsWon": 1857,
   "totalPointsAgainst": 1718,
   "mixedWins": 33,
   "mixedLosses": 15,
   "genderWins": 27,
   "genderLosses": 21,
   "clutchWins": 22,
   "clutchLosses": 17,
   "winPct": 62.5,
   "diff": 139,
   "ppg": 19.3,
   "leagueRank": 34,
   "rating": 2.9,
   "ratingGames": 104,
   "confidence": 95,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.8,
   "playerId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "name": "Johanna Wagner",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 154,
   "totalPointsAgainst": 127,
   "mixedWins": 3,
   "mixedLosses": 1,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 62.5,
   "diff": 27,
   "ppg": 19.3,
   "leagueRank": 167,
   "rating": 1.5,
   "ratingGames": 8,
   "confidence": 62,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.3,
   "playerId": "e447eb0f-dc19-4616-a7f4-b53de776db3b"
  },
  {
   "name": "Jonah Karczmer",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 157,
   "totalPointsAgainst": 141,
   "mixedWins": 2,
   "mixedLosses": 2,
   "genderWins": 3,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 62.5,
   "diff": 16,
   "ppg": 19.6,
   "leagueRank": 173,
   "rating": 0.4,
   "ratingGames": 8,
   "confidence": 62,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0,
   "playerId": "c33e6ff8-38a1-45ca-9abb-d05a7ae27079"
  },
  {
   "name": "Ray Heinonen",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 160,
   "totalPointsAgainst": 149,
   "mixedWins": 3,
   "mixedLosses": 1,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 62.5,
   "diff": 11,
   "ppg": 20,
   "leagueRank": 164,
   "rating": 2.1,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 1.5,
   "playerId": "fefd7408-4724-44bc-bfe6-34f3c2d127c9"
  },
  {
   "name": "Tin Wai Kwan",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 10,
   "losses": 6,
   "pointsWon": 307,
   "totalPointsAgainst": 299,
   "mixedWins": 5,
   "mixedLosses": 3,
   "genderWins": 5,
   "genderLosses": 3,
   "clutchWins": 5,
   "clutchLosses": 3,
   "winPct": 62.5,
   "diff": 8,
   "ppg": 19.2,
   "leagueRank": 123,
   "rating": 1.8,
   "ratingGames": 16,
   "confidence": 76,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.3,
   "playerId": "22fe1980-7ef9-4026-8c76-a39534431c6b"
  },
  {
   "name": "Kushal Thapa",
   "gender": "Male",
   "team": "Jersey Devil",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 150,
   "totalPointsAgainst": 147,
   "mixedWins": 2,
   "mixedLosses": 2,
   "genderWins": 3,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 62.5,
   "diff": 3,
   "ppg": 18.8,
   "leagueRank": 183,
   "rating": 1.1,
   "ratingGames": 8,
   "confidence": 62,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.1,
   "playerId": "85b62c8d-b3e4-4f75-93ec-cf7b5097a2ac"
  },
  {
   "name": "Ben Mead",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 61,
   "wins": 38,
   "losses": 23,
   "pointsWon": 1199,
   "totalPointsAgainst": 1070,
   "mixedWins": 17,
   "mixedLosses": 9,
   "genderWins": 21,
   "genderLosses": 14,
   "clutchWins": 11,
   "clutchLosses": 15,
   "winPct": 62.3,
   "diff": 129,
   "ppg": 19.7,
   "leagueRank": 32,
   "rating": 1.5,
   "ratingGames": 68,
   "confidence": 93,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 0.8,
   "playerId": "7858dda8-168b-4a84-8d5d-7a6571e9313a"
  },
  {
   "name": "Kenoa Tio",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 55,
   "wins": 34,
   "losses": 21,
   "pointsWon": 1095,
   "totalPointsAgainst": 1005,
   "mixedWins": 17,
   "mixedLosses": 8,
   "genderWins": 17,
   "genderLosses": 13,
   "clutchWins": 15,
   "clutchLosses": 11,
   "winPct": 61.8,
   "diff": 90,
   "ppg": 19.9,
   "leagueRank": 37,
   "rating": 0.9,
   "ratingGames": 60,
   "confidence": 92,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.5,
   "playerId": "10e9980e-34bf-43ea-b246-3280bca79efb"
  },
  {
   "name": "Alexander Tong",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 54,
   "wins": 33,
   "losses": 21,
   "pointsWon": 1034,
   "totalPointsAgainst": 970,
   "mixedWins": 17,
   "mixedLosses": 10,
   "genderWins": 16,
   "genderLosses": 11,
   "clutchWins": 12,
   "clutchLosses": 10,
   "winPct": 61.1,
   "diff": 64,
   "ppg": 19.1,
   "leagueRank": 40,
   "rating": 3,
   "ratingGames": 62,
   "confidence": 92,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 1.3,
   "playerId": "d8d64dde-4ffb-4c49-aaa6-537b09c9c8d5"
  },
  {
   "name": "Jordan Denish",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 11,
   "losses": 7,
   "pointsWon": 348,
   "totalPointsAgainst": 343,
   "mixedWins": 3,
   "mixedLosses": 4,
   "genderWins": 8,
   "genderLosses": 3,
   "clutchWins": 7,
   "clutchLosses": 3,
   "winPct": 61.1,
   "diff": 5,
   "ppg": 19.3,
   "leagueRank": 131,
   "rating": 1.1,
   "ratingGames": 18,
   "confidence": 79,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 1.2,
   "playerId": "8ae25144-966d-4de1-9cb3-513f7f217170"
  },
  {
   "name": "Tyler Arsenault",
   "gender": "Male",
   "team": "Jersey Devil",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 73,
   "wins": 44,
   "losses": 29,
   "pointsWon": 1404,
   "totalPointsAgainst": 1350,
   "mixedWins": 24,
   "mixedLosses": 12,
   "genderWins": 20,
   "genderLosses": 17,
   "clutchWins": 21,
   "clutchLosses": 11,
   "winPct": 60.3,
   "diff": 54,
   "ppg": 19.2,
   "leagueRank": 43,
   "rating": 2.4,
   "ratingGames": 73,
   "confidence": 93,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 1.5,
   "playerId": "e76d2d63-f7dc-40e7-aca2-d9b3aecf4d3e"
  },
  {
   "name": "Allison Tarnoff",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 55,
   "wins": 33,
   "losses": 22,
   "pointsWon": 1058,
   "totalPointsAgainst": 993,
   "mixedWins": 18,
   "mixedLosses": 13,
   "genderWins": 15,
   "genderLosses": 9,
   "clutchWins": 8,
   "clutchLosses": 6,
   "winPct": 60,
   "diff": 65,
   "ppg": 19.2,
   "leagueRank": 47,
   "rating": 0.4,
   "ratingGames": 65,
   "confidence": 92,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.5,
   "playerId": "001bf0ea-f8b1-402f-ab07-88ed85b2b510"
  },
  {
   "name": "Michaela Pierznik",
   "gender": "Female",
   "team": "Jersey Devil",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 55,
   "wins": 33,
   "losses": 22,
   "pointsWon": 1043,
   "totalPointsAgainst": 1009,
   "mixedWins": 21,
   "mixedLosses": 11,
   "genderWins": 12,
   "genderLosses": 11,
   "clutchWins": 15,
   "clutchLosses": 7,
   "winPct": 60,
   "diff": 34,
   "ppg": 19,
   "leagueRank": 51,
   "rating": 1.7,
   "ratingGames": 55,
   "confidence": 91,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.6,
   "playerId": "c885c4ae-2685-4fc8-9b35-40cf9f465915"
  },
  {
   "name": "Brandyn Schuchart",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 9,
   "losses": 6,
   "pointsWon": 281,
   "totalPointsAgainst": 266,
   "mixedWins": 6,
   "mixedLosses": 2,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 60,
   "diff": 15,
   "ppg": 18.7,
   "leagueRank": 163,
   "rating": 0.1,
   "ratingGames": 15,
   "confidence": 76,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.1,
   "playerId": "9d821d34-4af3-4e4a-999d-25308b75ca0f"
  },
  {
   "name": "Varun Prakash",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 62,
   "wins": 37,
   "losses": 25,
   "pointsWon": 1208,
   "totalPointsAgainst": 1110,
   "mixedWins": 21,
   "mixedLosses": 10,
   "genderWins": 16,
   "genderLosses": 15,
   "clutchWins": 12,
   "clutchLosses": 13,
   "winPct": 59.7,
   "diff": 98,
   "ppg": 19.5,
   "leagueRank": 44,
   "rating": 1.3,
   "ratingGames": 67,
   "confidence": 93,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.9,
   "playerId": "67dbfc4f-20f7-4299-bc2f-6cc70cf747ab"
  },
  {
   "name": "Lissa Eagles",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 72,
   "wins": 43,
   "losses": 29,
   "pointsWon": 1357,
   "totalPointsAgainst": 1283,
   "mixedWins": 19,
   "mixedLosses": 19,
   "genderWins": 24,
   "genderLosses": 10,
   "clutchWins": 17,
   "clutchLosses": 8,
   "winPct": 59.7,
   "diff": 74,
   "ppg": 18.8,
   "leagueRank": 52,
   "rating": 1.3,
   "ratingGames": 94,
   "confidence": 94,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.6,
   "playerId": "9ec39678-a120-45de-b8a5-897b8cf900cd"
  },
  {
   "name": "William Hayes",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 56,
   "wins": 33,
   "losses": 23,
   "pointsWon": 1094,
   "totalPointsAgainst": 980,
   "mixedWins": 16,
   "mixedLosses": 13,
   "genderWins": 17,
   "genderLosses": 10,
   "clutchWins": 10,
   "clutchLosses": 12,
   "winPct": 58.9,
   "diff": 114,
   "ppg": 19.5,
   "leagueRank": 38,
   "rating": 1.5,
   "ratingGames": 64,
   "confidence": 92,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.9,
   "playerId": "4dfed1a1-5375-446c-98bc-69402e70e1d5"
  },
  {
   "name": "Ashley Barros",
   "gender": "Female",
   "team": "Home Court",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 7,
   "losses": 5,
   "pointsWon": 230,
   "totalPointsAgainst": 222,
   "mixedWins": 4,
   "mixedLosses": 3,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 58.3,
   "diff": 8,
   "ppg": 19.2,
   "leagueRank": 158,
   "rating": 1,
   "ratingGames": 12,
   "confidence": 71,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.4,
   "playerId": "6656b9a3-3c47-4711-8609-e35c07c64771"
  },
  {
   "name": "Shreyas Pani",
   "gender": "Male",
   "team": "Monroe",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 86,
   "wins": 50,
   "losses": 36,
   "pointsWon": 1643,
   "totalPointsAgainst": 1563,
   "mixedWins": 23,
   "mixedLosses": 21,
   "genderWins": 27,
   "genderLosses": 15,
   "clutchWins": 16,
   "clutchLosses": 15,
   "winPct": 58.1,
   "diff": 80,
   "ppg": 19.1,
   "leagueRank": 50,
   "rating": 1.7,
   "ratingGames": 94,
   "confidence": 94,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.7,
   "playerId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5"
  },
  {
   "name": "Ross Switkes",
   "gender": "Male",
   "team": "Flemington",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 95,
   "wins": 55,
   "losses": 40,
   "pointsWon": 1802,
   "totalPointsAgainst": 1740,
   "mixedWins": 27,
   "mixedLosses": 21,
   "genderWins": 28,
   "genderLosses": 19,
   "clutchWins": 18,
   "clutchLosses": 16,
   "winPct": 57.9,
   "diff": 62,
   "ppg": 19,
   "leagueRank": 53,
   "rating": 1.4,
   "ratingGames": 103,
   "confidence": 95,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.2,
   "playerId": "eb9d0f6d-f22b-4928-9f8e-1641ed6a946b"
  },
  {
   "name": "Chris Damato",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 52,
   "wins": 30,
   "losses": 22,
   "pointsWon": 972,
   "totalPointsAgainst": 929,
   "mixedWins": 15,
   "mixedLosses": 10,
   "genderWins": 15,
   "genderLosses": 12,
   "clutchWins": 7,
   "clutchLosses": 4,
   "winPct": 57.7,
   "diff": 43,
   "ppg": 18.7,
   "leagueRank": 60,
   "rating": -0.4,
   "ratingGames": 75,
   "confidence": 93,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.3,
   "playerId": "445e89c8-a23c-440c-bd3c-7eab366bdd85"
  },
  {
   "name": "Anisha Malhotra",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 80,
   "wins": 46,
   "losses": 34,
   "pointsWon": 1554,
   "totalPointsAgainst": 1408,
   "mixedWins": 16,
   "mixedLosses": 24,
   "genderWins": 30,
   "genderLosses": 10,
   "clutchWins": 10,
   "clutchLosses": 19,
   "winPct": 57.5,
   "diff": 146,
   "ppg": 19.4,
   "leagueRank": 46,
   "rating": 1.2,
   "ratingGames": 88,
   "confidence": 94,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.2,
   "playerId": "2aa8b268-8c06-4453-9706-048009bf6af3"
  },
  {
   "name": "Stacy Walkowitz",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 63,
   "wins": 36,
   "losses": 27,
   "pointsWon": 1186,
   "totalPointsAgainst": 1142,
   "mixedWins": 15,
   "mixedLosses": 17,
   "genderWins": 21,
   "genderLosses": 10,
   "clutchWins": 12,
   "clutchLosses": 9,
   "winPct": 57.1,
   "diff": 44,
   "ppg": 18.8,
   "leagueRank": 54,
   "rating": 1.2,
   "ratingGames": 70,
   "confidence": 93,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 1,
   "playerId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205"
  },
  {
   "name": "Jack Blumberg",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 5,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 32,
   "wins": 18,
   "losses": 14,
   "pointsWon": 611,
   "totalPointsAgainst": 602,
   "mixedWins": 10,
   "mixedLosses": 9,
   "genderWins": 8,
   "genderLosses": 5,
   "clutchWins": 9,
   "clutchLosses": 7,
   "winPct": 56.3,
   "diff": 9,
   "ppg": 19.1,
   "leagueRank": 64,
   "rating": 0,
   "ratingGames": 32,
   "confidence": 87,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.3,
   "playerId": "f2929b28-a6ee-45e5-9846-da957b6d8734"
  },
  {
   "name": "Elysia Price",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 75,
   "wins": 42,
   "losses": 33,
   "pointsWon": 1419,
   "totalPointsAgainst": 1338,
   "mixedWins": 21,
   "mixedLosses": 18,
   "genderWins": 21,
   "genderLosses": 15,
   "clutchWins": 11,
   "clutchLosses": 11,
   "winPct": 56,
   "diff": 81,
   "ppg": 18.9,
   "leagueRank": 56,
   "rating": 0.7,
   "ratingGames": 81,
   "confidence": 94,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.6,
   "playerId": "a0ca4338-b610-4630-9f41-8dfd380e1af7"
  },
  {
   "name": "Annemarie Mccartney",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 59,
   "wins": 33,
   "losses": 26,
   "pointsWon": 1103,
   "totalPointsAgainst": 1038,
   "mixedWins": 16,
   "mixedLosses": 13,
   "genderWins": 17,
   "genderLosses": 13,
   "clutchWins": 11,
   "clutchLosses": 7,
   "winPct": 55.9,
   "diff": 65,
   "ppg": 18.7,
   "leagueRank": 58,
   "rating": 0.5,
   "ratingGames": 65,
   "confidence": 93,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.4,
   "playerId": "d08d78db-7d20-4dc2-a37b-41841c4624fd"
  },
  {
   "name": "Suzi Battison",
   "gender": "Female",
   "team": "Flemington",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 45,
   "wins": 25,
   "losses": 20,
   "pointsWon": 867,
   "totalPointsAgainst": 813,
   "mixedWins": 13,
   "mixedLosses": 11,
   "genderWins": 12,
   "genderLosses": 9,
   "clutchWins": 7,
   "clutchLosses": 11,
   "winPct": 55.6,
   "diff": 54,
   "ppg": 19.3,
   "leagueRank": 48,
   "rating": 2.6,
   "ratingGames": 45,
   "confidence": 90,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.6,
   "playerId": "40579892-d9bf-4d1d-9417-5830d5d45093"
  },
  {
   "name": "Jason Makarevic",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 74,
   "wins": 41,
   "losses": 33,
   "pointsWon": 1426,
   "totalPointsAgainst": 1370,
   "mixedWins": 20,
   "mixedLosses": 17,
   "genderWins": 21,
   "genderLosses": 16,
   "clutchWins": 22,
   "clutchLosses": 17,
   "winPct": 55.4,
   "diff": 56,
   "ppg": 19.3,
   "leagueRank": 62,
   "rating": -0.4,
   "ratingGames": 88,
   "confidence": 94,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 0.2,
   "playerId": "f8835822-da21-4593-8b99-5665d2c2f3af"
  },
  {
   "name": "Zach Bowe",
   "gender": "Male",
   "team": "Jersey Devil",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 64,
   "wins": 35,
   "losses": 29,
   "pointsWon": 1223,
   "totalPointsAgainst": 1163,
   "mixedWins": 23,
   "mixedLosses": 11,
   "genderWins": 12,
   "genderLosses": 18,
   "clutchWins": 10,
   "clutchLosses": 8,
   "winPct": 54.7,
   "diff": 60,
   "ppg": 19.1,
   "leagueRank": 55,
   "rating": 1.2,
   "ratingGames": 64,
   "confidence": 92,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.8,
   "playerId": "eebadc3a-5763-4612-9232-d3a98ea188d6"
  },
  {
   "name": "Lauren Mammano",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 6,
   "losses": 5,
   "pointsWon": 206,
   "totalPointsAgainst": 212,
   "mixedWins": 3,
   "mixedLosses": 3,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 54.5,
   "diff": -6,
   "ppg": 18.7,
   "leagueRank": 184,
   "rating": -0.7,
   "ratingGames": 11,
   "confidence": 71,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.2,
   "playerId": "8d896637-2c2a-4541-9155-257bf5a37055"
  },
  {
   "name": "Megan Harvey",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 57,
   "wins": 31,
   "losses": 26,
   "pointsWon": 1062,
   "totalPointsAgainst": 1017,
   "mixedWins": 14,
   "mixedLosses": 11,
   "genderWins": 17,
   "genderLosses": 15,
   "clutchWins": 11,
   "clutchLosses": 12,
   "winPct": 54.4,
   "diff": 45,
   "ppg": 18.6,
   "leagueRank": 69,
   "rating": -0.1,
   "ratingGames": 57,
   "confidence": 91,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0,
   "playerId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161"
  },
  {
   "name": "Jase Volz",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 7,
   "losses": 6,
   "pointsWon": 253,
   "totalPointsAgainst": 239,
   "mixedWins": 3,
   "mixedLosses": 4,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 53.8,
   "diff": 14,
   "ppg": 19.5,
   "leagueRank": 170,
   "rating": -0.3,
   "ratingGames": 13,
   "confidence": 73,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0,
   "playerId": "66f782cc-bcee-4ebf-849a-649a37bf8a8d"
  },
  {
   "name": "Eric Lin",
   "gender": "Male",
   "team": "Monroe",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 47,
   "wins": 25,
   "losses": 22,
   "pointsWon": 878,
   "totalPointsAgainst": 879,
   "mixedWins": 11,
   "mixedLosses": 14,
   "genderWins": 14,
   "genderLosses": 8,
   "clutchWins": 11,
   "clutchLosses": 10,
   "winPct": 53.2,
   "diff": -1,
   "ppg": 18.7,
   "leagueRank": 77,
   "rating": -0.4,
   "ratingGames": 53,
   "confidence": 91,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.2,
   "playerId": "4ce1c715-b187-47c5-b6dc-d079f802499d"
  },
  {
   "name": "Sarah Kline",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 51,
   "wins": 27,
   "losses": 24,
   "pointsWon": 957,
   "totalPointsAgainst": 901,
   "mixedWins": 13,
   "mixedLosses": 9,
   "genderWins": 14,
   "genderLosses": 15,
   "clutchWins": 6,
   "clutchLosses": 8,
   "winPct": 52.9,
   "diff": 56,
   "ppg": 18.8,
   "leagueRank": 68,
   "rating": 0.5,
   "ratingGames": 75,
   "confidence": 93,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.6,
   "playerId": "b122f262-f81d-4fb2-9f11-c473d18a4260"
  },
  {
   "name": "Margaret Robb",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 5,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 38,
   "wins": 20,
   "losses": 18,
   "pointsWon": 715,
   "totalPointsAgainst": 717,
   "mixedWins": 7,
   "mixedLosses": 11,
   "genderWins": 13,
   "genderLosses": 7,
   "clutchWins": 9,
   "clutchLosses": 7,
   "winPct": 52.6,
   "diff": -2,
   "ppg": 18.8,
   "leagueRank": 70,
   "rating": 0,
   "ratingGames": 38,
   "confidence": 88,
   "strengthOfPartners": -1,
   "strengthOfOpponents": -0.5,
   "playerId": "9bd69558-b2d9-4f5a-9cc1-177713707ab7"
  },
  {
   "name": "Garv Singhal",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 42,
   "wins": 22,
   "losses": 20,
   "pointsWon": 781,
   "totalPointsAgainst": 729,
   "mixedWins": 11,
   "mixedLosses": 9,
   "genderWins": 11,
   "genderLosses": 11,
   "clutchWins": 2,
   "clutchLosses": 8,
   "winPct": 52.4,
   "diff": 52,
   "ppg": 18.6,
   "leagueRank": 63,
   "rating": 1.5,
   "ratingGames": 48,
   "confidence": 90,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 1.1,
   "playerId": "c89e87b8-33ef-49fe-81fb-59fa5b49e93a"
  },
  {
   "name": "Sidd Pathare",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 81,
   "wins": 42,
   "losses": 39,
   "pointsWon": 1537,
   "totalPointsAgainst": 1521,
   "mixedWins": 23,
   "mixedLosses": 18,
   "genderWins": 19,
   "genderLosses": 21,
   "clutchWins": 19,
   "clutchLosses": 16,
   "winPct": 51.9,
   "diff": 16,
   "ppg": 19,
   "leagueRank": 76,
   "rating": -0.2,
   "ratingGames": 87,
   "confidence": 94,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.2,
   "playerId": "a73f249d-c1c9-4516-bc79-e9732581f098"
  },
  {
   "name": "Krysti Maronski-Neufeldt",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 56,
   "wins": 29,
   "losses": 27,
   "pointsWon": 1054,
   "totalPointsAgainst": 1008,
   "mixedWins": 13,
   "mixedLosses": 15,
   "genderWins": 16,
   "genderLosses": 12,
   "clutchWins": 4,
   "clutchLosses": 11,
   "winPct": 51.8,
   "diff": 46,
   "ppg": 18.8,
   "leagueRank": 66,
   "rating": 0.4,
   "ratingGames": 61,
   "confidence": 92,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.7,
   "playerId": "29a7f562-a596-421f-a62d-33409169805d"
  },
  {
   "name": "Rayna Baizman",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 64,
   "wins": 33,
   "losses": 31,
   "pointsWon": 1204,
   "totalPointsAgainst": 1186,
   "mixedWins": 15,
   "mixedLosses": 15,
   "genderWins": 18,
   "genderLosses": 16,
   "clutchWins": 8,
   "clutchLosses": 11,
   "winPct": 51.6,
   "diff": 18,
   "ppg": 18.8,
   "leagueRank": 79,
   "rating": -1.1,
   "ratingGames": 64,
   "confidence": 92,
   "strengthOfPartners": 2,
   "strengthOfOpponents": 0.3,
   "playerId": "108620c9-1cbb-4ea0-846c-bc781f1decea"
  },
  {
   "name": "Alex Boory",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 33,
   "wins": 17,
   "losses": 16,
   "pointsWon": 619,
   "totalPointsAgainst": 634,
   "mixedWins": 11,
   "mixedLosses": 12,
   "genderWins": 6,
   "genderLosses": 4,
   "clutchWins": 8,
   "clutchLosses": 5,
   "winPct": 51.5,
   "diff": -15,
   "ppg": 18.8,
   "leagueRank": 86,
   "rating": -0.7,
   "ratingGames": 34,
   "confidence": 88,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.2,
   "playerId": "897f1edf-63f3-4eec-bcf5-d5a1bf0be859"
  },
  {
   "name": "Amalia Ditrapani",
   "gender": "Female",
   "team": "Monroe",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 37,
   "wins": 19,
   "losses": 18,
   "pointsWon": 699,
   "totalPointsAgainst": 678,
   "mixedWins": 10,
   "mixedLosses": 7,
   "genderWins": 9,
   "genderLosses": 11,
   "clutchWins": 6,
   "clutchLosses": 7,
   "winPct": 51.4,
   "diff": 21,
   "ppg": 18.9,
   "leagueRank": 73,
   "rating": -0.4,
   "ratingGames": 41,
   "confidence": 89,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.3,
   "playerId": "32ac3308-4ddd-496b-8942-ca2422322c06"
  },
  {
   "name": "Nathan Law",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 76,
   "wins": 39,
   "losses": 37,
   "pointsWon": 1396,
   "totalPointsAgainst": 1420,
   "mixedWins": 18,
   "mixedLosses": 19,
   "genderWins": 21,
   "genderLosses": 18,
   "clutchWins": 16,
   "clutchLosses": 7,
   "winPct": 51.3,
   "diff": -24,
   "ppg": 18.4,
   "leagueRank": 84,
   "rating": 0.2,
   "ratingGames": 82,
   "confidence": 94,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.9,
   "playerId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a"
  },
  {
   "name": "Amanda Kahriman",
   "gender": "Female",
   "team": "Monroe",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 43,
   "wins": 22,
   "losses": 21,
   "pointsWon": 783,
   "totalPointsAgainst": 799,
   "mixedWins": 11,
   "mixedLosses": 7,
   "genderWins": 11,
   "genderLosses": 14,
   "clutchWins": 9,
   "clutchLosses": 7,
   "winPct": 51.2,
   "diff": -16,
   "ppg": 18.2,
   "leagueRank": 91,
   "rating": -0.9,
   "ratingGames": 48,
   "confidence": 90,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.1,
   "playerId": "2138af89-34bc-4ee2-9955-ff16f0997031"
  },
  {
   "name": "Alex Abad",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 69,
   "wins": 35,
   "losses": 34,
   "pointsWon": 1242,
   "totalPointsAgainst": 1241,
   "mixedWins": 11,
   "mixedLosses": 19,
   "genderWins": 24,
   "genderLosses": 15,
   "clutchWins": 9,
   "clutchLosses": 7,
   "winPct": 50.7,
   "diff": 1,
   "ppg": 18,
   "leagueRank": 85,
   "rating": 0.9,
   "ratingGames": 75,
   "confidence": 93,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 1,
   "playerId": "bc881ebc-7a42-43be-b1b2-9c29c59a4132"
  },
  {
   "name": "Shashank Kamdar",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 54,
   "wins": 27,
   "losses": 27,
   "pointsWon": 1037,
   "totalPointsAgainst": 970,
   "mixedWins": 13,
   "mixedLosses": 15,
   "genderWins": 14,
   "genderLosses": 12,
   "clutchWins": 5,
   "clutchLosses": 12,
   "winPct": 50,
   "diff": 67,
   "ppg": 19.2,
   "leagueRank": 67,
   "rating": 0.7,
   "ratingGames": 54,
   "confidence": 91,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.4,
   "playerId": "56db4b56-6166-437f-8ece-26576b7042e5"
  },
  {
   "name": "Tess Fisher",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 117,
   "totalPointsAgainst": 102,
   "mixedWins": 1,
   "mixedLosses": 2,
   "genderWins": 2,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 15,
   "ppg": 19.5,
   "leagueRank": 181,
   "rating": 1.8,
   "ratingGames": 6,
   "confidence": 56,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.4,
   "playerId": "661f7bd0-74d3-432b-acc7-da0e3b3e36ea"
  },
  {
   "name": "Jordan Long",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 4,
   "losses": 4,
   "pointsWon": 156,
   "totalPointsAgainst": 150,
   "mixedWins": 1,
   "mixedLosses": 3,
   "genderWins": 3,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 6,
   "ppg": 19.5,
   "leagueRank": 187,
   "rating": 1.5,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": 2,
   "strengthOfOpponents": 1.7,
   "playerId": "0fbbdbbb-a550-49ae-b04a-111bfe4891f5"
  },
  {
   "name": "Ryan Furman",
   "gender": "Male",
   "team": "Jersey Devil",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 6,
   "losses": 6,
   "pointsWon": 224,
   "totalPointsAgainst": 221,
   "mixedWins": 3,
   "mixedLosses": 3,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 3,
   "ppg": 18.7,
   "leagueRank": 185,
   "rating": -0.7,
   "ratingGames": 12,
   "confidence": 72,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.3,
   "playerId": "a89121dd-192b-486d-b39d-18ee8447d641"
  },
  {
   "name": "Eugene Zaslavsky",
   "gender": "Male",
   "team": "Monroe",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 116,
   "totalPointsAgainst": 118,
   "mixedWins": 2,
   "mixedLosses": 2,
   "genderWins": 1,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -2,
   "ppg": 19.3,
   "leagueRank": 196,
   "rating": -0.2,
   "ratingGames": 6,
   "confidence": 58,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0,
   "playerId": "9638b474-ad68-4eff-a5a5-6c40db6ed4bb"
  },
  {
   "name": "Tejas Goculdas",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 110,
   "totalPointsAgainst": 114,
   "mixedWins": 1,
   "mixedLosses": 2,
   "genderWins": 2,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -4,
   "ppg": 18.3,
   "leagueRank": 200,
   "rating": -0.6,
   "ratingGames": 6,
   "confidence": 53,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.4,
   "playerId": "53929301-6ce2-40b9-b161-9ca68e3d4eaf"
  },
  {
   "name": "Tessa Arendt",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 115,
   "totalPointsAgainst": 119,
   "mixedWins": 1,
   "mixedLosses": 2,
   "genderWins": 2,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -4,
   "ppg": 19.2,
   "leagueRank": 206,
   "rating": -1.6,
   "ratingGames": 6,
   "confidence": 56,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -0.5,
   "playerId": "78d27fdd-25fb-4fe7-8f3e-9ff1f67fb2bc"
  },
  {
   "name": "Joseph Zee",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 4,
   "losses": 4,
   "pointsWon": 144,
   "totalPointsAgainst": 151,
   "mixedWins": 2,
   "mixedLosses": 2,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": -7,
   "ppg": 18,
   "leagueRank": 201,
   "rating": 0.8,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 1.6,
   "playerId": "2026ccb7-bd78-4bb5-96de-9d0127fdd954"
  },
  {
   "name": "Katie Lazaar",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 105,
   "totalPointsAgainst": 113,
   "mixedWins": 1,
   "mixedLosses": 2,
   "genderWins": 2,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -8,
   "ppg": 17.5,
   "leagueRank": 207,
   "rating": 0.5,
   "ratingGames": 6,
   "confidence": 58,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 1.4,
   "playerId": "0bed64f0-b72a-4d63-8d44-347635f58bae"
  },
  {
   "name": "Vaughn Lawrence",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 4,
   "losses": 4,
   "pointsWon": 147,
   "totalPointsAgainst": 157,
   "mixedWins": 2,
   "mixedLosses": 2,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -10,
   "ppg": 18.4,
   "leagueRank": 204,
   "rating": 0,
   "ratingGames": 8,
   "confidence": 63,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 0.2,
   "playerId": "d4c1185c-6147-4164-90e1-06ecfa162596"
  },
  {
   "name": "Harriet Levin",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 62,
   "wins": 31,
   "losses": 31,
   "pointsWon": 1146,
   "totalPointsAgainst": 1165,
   "mixedWins": 17,
   "mixedLosses": 13,
   "genderWins": 14,
   "genderLosses": 18,
   "clutchWins": 14,
   "clutchLosses": 11,
   "winPct": 50,
   "diff": -19,
   "ppg": 18.5,
   "leagueRank": 88,
   "rating": 0,
   "ratingGames": 62,
   "confidence": 92,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.7,
   "playerId": "aeff8297-a479-4b3b-9a49-72c410ac8e26"
  },
  {
   "name": "Charlotte Healey",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 65,
   "wins": 32,
   "losses": 33,
   "pointsWon": 1211,
   "totalPointsAgainst": 1213,
   "mixedWins": 17,
   "mixedLosses": 19,
   "genderWins": 15,
   "genderLosses": 14,
   "clutchWins": 10,
   "clutchLosses": 8,
   "winPct": 49.2,
   "diff": -2,
   "ppg": 18.6,
   "leagueRank": 82,
   "rating": 0.3,
   "ratingGames": 71,
   "confidence": 93,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.8,
   "playerId": "bbaf3def-a87b-4537-8701-4f5ae0108b1f"
  },
  {
   "name": "Matthew Chen",
   "gender": "Male",
   "team": "Jersey Devil",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 59,
   "wins": 29,
   "losses": 30,
   "pointsWon": 1065,
   "totalPointsAgainst": 1106,
   "mixedWins": 10,
   "mixedLosses": 15,
   "genderWins": 19,
   "genderLosses": 15,
   "clutchWins": 10,
   "clutchLosses": 8,
   "winPct": 49.2,
   "diff": -41,
   "ppg": 18.1,
   "leagueRank": 94,
   "rating": -0.3,
   "ratingGames": 59,
   "confidence": 92,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.4,
   "playerId": "68e9ac74-5119-4dbb-8503-72bcdbade183"
  },
  {
   "name": "Matthew Matro",
   "gender": "Male",
   "team": "Jersey Devil",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 45,
   "wins": 22,
   "losses": 23,
   "pointsWon": 853,
   "totalPointsAgainst": 839,
   "mixedWins": 16,
   "mixedLosses": 12,
   "genderWins": 6,
   "genderLosses": 11,
   "clutchWins": 8,
   "clutchLosses": 7,
   "winPct": 48.9,
   "diff": 14,
   "ppg": 19,
   "leagueRank": 71,
   "rating": 1.1,
   "ratingGames": 45,
   "confidence": 90,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.7,
   "playerId": "7b2e1bed-f387-48de-a028-bdde357bb3af"
  },
  {
   "name": "Michelle Quach",
   "gender": "Female",
   "team": "Jersey Devil",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 62,
   "wins": 30,
   "losses": 32,
   "pointsWon": 1162,
   "totalPointsAgainst": 1159,
   "mixedWins": 12,
   "mixedLosses": 16,
   "genderWins": 18,
   "genderLosses": 16,
   "clutchWins": 7,
   "clutchLosses": 12,
   "winPct": 48.4,
   "diff": 3,
   "ppg": 18.7,
   "leagueRank": 80,
   "rating": 0.7,
   "ratingGames": 62,
   "confidence": 92,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.6,
   "playerId": "5f0dcbe9-bb0e-496d-99d2-06f01ff2c77b"
  },
  {
   "name": "Nam Barsh",
   "gender": "Female",
   "team": "Bounce Malvern",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 58,
   "wins": 28,
   "losses": 30,
   "pointsWon": 1060,
   "totalPointsAgainst": 1037,
   "mixedWins": 16,
   "mixedLosses": 15,
   "genderWins": 12,
   "genderLosses": 15,
   "clutchWins": 9,
   "clutchLosses": 8,
   "winPct": 48.3,
   "diff": 23,
   "ppg": 18.3,
   "leagueRank": 90,
   "rating": 0.4,
   "ratingGames": 58,
   "confidence": 92,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.5,
   "playerId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "name": "Austin Williams",
   "gender": "Male",
   "team": "Home Court",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 75,
   "wins": 36,
   "losses": 39,
   "pointsWon": 1395,
   "totalPointsAgainst": 1394,
   "mixedWins": 17,
   "mixedLosses": 21,
   "genderWins": 19,
   "genderLosses": 18,
   "clutchWins": 12,
   "clutchLosses": 12,
   "winPct": 48,
   "diff": 1,
   "ppg": 18.6,
   "leagueRank": 75,
   "rating": 1.5,
   "ratingGames": 75,
   "confidence": 93,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.5,
   "playerId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "name": "Mark Kilimnik",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 44,
   "wins": 21,
   "losses": 23,
   "pointsWon": 836,
   "totalPointsAgainst": 826,
   "mixedWins": 7,
   "mixedLosses": 15,
   "genderWins": 14,
   "genderLosses": 8,
   "clutchWins": 7,
   "clutchLosses": 9,
   "winPct": 47.7,
   "diff": 10,
   "ppg": 19,
   "leagueRank": 74,
   "rating": 1.2,
   "ratingGames": 44,
   "confidence": 90,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.9,
   "playerId": "d6c15f91-4cc9-4612-8ec3-8f4ebd4e0cc1"
  },
  {
   "name": "Noelle Ramirez",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 10,
   "losses": 11,
   "pointsWon": 374,
   "totalPointsAgainst": 382,
   "mixedWins": 6,
   "mixedLosses": 5,
   "genderWins": 4,
   "genderLosses": 6,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 47.6,
   "diff": -8,
   "ppg": 17.8,
   "leagueRank": 178,
   "rating": -1.1,
   "ratingGames": 21,
   "confidence": 77,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.5,
   "playerId": "f30428dd-bc5a-4535-94b3-b8779e958ada"
  },
  {
   "name": "Mickey Cook",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 63,
   "wins": 30,
   "losses": 33,
   "pointsWon": 1163,
   "totalPointsAgainst": 1177,
   "mixedWins": 20,
   "mixedLosses": 14,
   "genderWins": 10,
   "genderLosses": 19,
   "clutchWins": 11,
   "clutchLosses": 12,
   "winPct": 47.6,
   "diff": -14,
   "ppg": 18.5,
   "leagueRank": 98,
   "rating": -1,
   "ratingGames": 69,
   "confidence": 93,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.1,
   "playerId": "3babc519-f395-4ef7-8f6f-b38d25c139d0"
  },
  {
   "name": "Zachary Lessner",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 57,
   "wins": 27,
   "losses": 30,
   "pointsWon": 1047,
   "totalPointsAgainst": 1081,
   "mixedWins": 12,
   "mixedLosses": 16,
   "genderWins": 15,
   "genderLosses": 14,
   "clutchWins": 13,
   "clutchLosses": 10,
   "winPct": 47.4,
   "diff": -34,
   "ppg": 18.4,
   "leagueRank": 99,
   "rating": -0.1,
   "ratingGames": 65,
   "confidence": 93,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.9,
   "playerId": "2ce5ebef-8079-4871-8d2e-b34988abbaad"
  },
  {
   "name": "Maeve Mcgowan",
   "gender": "Female",
   "team": "Jersey Devil",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 51,
   "wins": 24,
   "losses": 27,
   "pointsWon": 943,
   "totalPointsAgainst": 970,
   "mixedWins": 12,
   "mixedLosses": 16,
   "genderWins": 12,
   "genderLosses": 11,
   "clutchWins": 8,
   "clutchLosses": 6,
   "winPct": 47.1,
   "diff": -27,
   "ppg": 18.5,
   "leagueRank": 93,
   "rating": 0.4,
   "ratingGames": 51,
   "confidence": 91,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.9,
   "playerId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c"
  },
  {
   "name": "Dilan Shah",
   "gender": "Male",
   "team": "Monroe",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 70,
   "wins": 33,
   "losses": 37,
   "pointsWon": 1281,
   "totalPointsAgainst": 1330,
   "mixedWins": 9,
   "mixedLosses": 18,
   "genderWins": 24,
   "genderLosses": 19,
   "clutchWins": 14,
   "clutchLosses": 13,
   "winPct": 47.1,
   "diff": -49,
   "ppg": 18.3,
   "leagueRank": 101,
   "rating": -2.1,
   "ratingGames": 76,
   "confidence": 93,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.1,
   "playerId": "91d23f87-e0fc-4448-890e-c3abd96c70b4"
  },
  {
   "name": "Jennifer Sanchez",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 47,
   "wins": 22,
   "losses": 25,
   "pointsWon": 860,
   "totalPointsAgainst": 870,
   "mixedWins": 10,
   "mixedLosses": 12,
   "genderWins": 12,
   "genderLosses": 13,
   "clutchWins": 7,
   "clutchLosses": 8,
   "winPct": 46.8,
   "diff": -10,
   "ppg": 18.3,
   "leagueRank": 96,
   "rating": 0,
   "ratingGames": 47,
   "confidence": 90,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.6,
   "playerId": "061121d0-5d0a-4c01-9d8e-dced99d6d82d"
  },
  {
   "name": "Christine Ferraez",
   "gender": "Female",
   "team": "Flemington",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 28,
   "wins": 13,
   "losses": 15,
   "pointsWon": 515,
   "totalPointsAgainst": 497,
   "mixedWins": 6,
   "mixedLosses": 8,
   "genderWins": 7,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 5,
   "winPct": 46.4,
   "diff": 18,
   "ppg": 18.4,
   "leagueRank": 117,
   "rating": -0.9,
   "ratingGames": 28,
   "confidence": 83,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -0.9,
   "playerId": "ffe0a04b-eb97-4dda-8bc0-0ebe0fd1089e"
  },
  {
   "name": "Brittany Hall",
   "gender": "Female",
   "team": "ACE Moorestown",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 54,
   "wins": 25,
   "losses": 29,
   "pointsWon": 970,
   "totalPointsAgainst": 996,
   "mixedWins": 14,
   "mixedLosses": 15,
   "genderWins": 11,
   "genderLosses": 14,
   "clutchWins": 11,
   "clutchLosses": 8,
   "winPct": 46.3,
   "diff": -26,
   "ppg": 18,
   "leagueRank": 100,
   "rating": 0.1,
   "ratingGames": 55,
   "confidence": 92,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.7,
   "playerId": "17cc768d-f6c8-484c-814e-063d17cec72f"
  },
  {
   "name": "Robbie Oddy",
   "gender": "Male",
   "team": "Flemington",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 87,
   "wins": 40,
   "losses": 47,
   "pointsWon": 1629,
   "totalPointsAgainst": 1625,
   "mixedWins": 22,
   "mixedLosses": 22,
   "genderWins": 18,
   "genderLosses": 25,
   "clutchWins": 12,
   "clutchLosses": 22,
   "winPct": 46,
   "diff": 4,
   "ppg": 18.7,
   "leagueRank": 83,
   "rating": 1.1,
   "ratingGames": 95,
   "confidence": 94,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.3,
   "playerId": "cc1d39e6-1550-41b8-bb47-4118be5f9ba6"
  },
  {
   "name": "Anthony Ursino",
   "gender": "Male",
   "team": "Monroe",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 63,
   "wins": 29,
   "losses": 34,
   "pointsWon": 1148,
   "totalPointsAgainst": 1201,
   "mixedWins": 13,
   "mixedLosses": 21,
   "genderWins": 16,
   "genderLosses": 13,
   "clutchWins": 11,
   "clutchLosses": 13,
   "winPct": 46,
   "diff": -53,
   "ppg": 18.2,
   "leagueRank": 104,
   "rating": -0.7,
   "ratingGames": 69,
   "confidence": 93,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.1,
   "playerId": "1406ff1f-3597-4128-a629-7dfd1dfe1323"
  },
  {
   "name": "Melissa Dardani",
   "gender": "Female",
   "team": "Flemington",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 63,
   "wins": 29,
   "losses": 34,
   "pointsWon": 1125,
   "totalPointsAgainst": 1192,
   "mixedWins": 16,
   "mixedLosses": 16,
   "genderWins": 13,
   "genderLosses": 18,
   "clutchWins": 6,
   "clutchLosses": 13,
   "winPct": 46,
   "diff": -67,
   "ppg": 17.9,
   "leagueRank": 105,
   "rating": -0.5,
   "ratingGames": 71,
   "confidence": 93,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.3,
   "playerId": "ef423f8a-5c2c-4a12-9f37-b41ff6d6c530"
  },
  {
   "name": "Angela Luo",
   "gender": "Female",
   "team": "Monroe",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 24,
   "wins": 11,
   "losses": 13,
   "pointsWon": 443,
   "totalPointsAgainst": 452,
   "mixedWins": 6,
   "mixedLosses": 3,
   "genderWins": 5,
   "genderLosses": 10,
   "clutchWins": 5,
   "clutchLosses": 6,
   "winPct": 45.8,
   "diff": -9,
   "ppg": 18.5,
   "leagueRank": 147,
   "rating": 1.1,
   "ratingGames": 24,
   "confidence": 83,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 1.1,
   "playerId": "0cb538a5-0d5d-47a7-b854-38394ac9652f"
  },
  {
   "name": "Justin Bautista",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 22,
   "wins": 10,
   "losses": 12,
   "pointsWon": 412,
   "totalPointsAgainst": 393,
   "mixedWins": 5,
   "mixedLosses": 7,
   "genderWins": 5,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 5,
   "winPct": 45.5,
   "diff": 19,
   "ppg": 18.7,
   "leagueRank": 155,
   "rating": 1,
   "ratingGames": 22,
   "confidence": 83,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.6,
   "playerId": "27660961-6245-4b09-aafe-359ca3205797"
  },
  {
   "name": "Patrick Ryan",
   "gender": "Male",
   "team": "Flemington",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 87,
   "wins": 39,
   "losses": 48,
   "pointsWon": 1613,
   "totalPointsAgainst": 1643,
   "mixedWins": 18,
   "mixedLosses": 26,
   "genderWins": 21,
   "genderLosses": 22,
   "clutchWins": 12,
   "clutchLosses": 23,
   "winPct": 44.8,
   "diff": -30,
   "ppg": 18.5,
   "leagueRank": 95,
   "rating": 0.5,
   "ratingGames": 89,
   "confidence": 94,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.2,
   "playerId": "8344fbda-35c2-4ce0-94ad-158090d2d5ba"
  },
  {
   "name": "Johny Mario",
   "gender": "Male",
   "team": "Jersey Devil",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 54,
   "wins": 24,
   "losses": 30,
   "pointsWon": 984,
   "totalPointsAgainst": 1023,
   "mixedWins": 13,
   "mixedLosses": 12,
   "genderWins": 11,
   "genderLosses": 18,
   "clutchWins": 9,
   "clutchLosses": 10,
   "winPct": 44.4,
   "diff": -39,
   "ppg": 18.2,
   "leagueRank": 103,
   "rating": -0.3,
   "ratingGames": 54,
   "confidence": 91,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.4,
   "playerId": "831c9fae-38c6-4961-8664-634087f5f2f9"
  },
  {
   "name": "Julia Sternberg",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 36,
   "wins": 16,
   "losses": 20,
   "pointsWon": 657,
   "totalPointsAgainst": 697,
   "mixedWins": 11,
   "mixedLosses": 12,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 7,
   "clutchLosses": 9,
   "winPct": 44.4,
   "diff": -40,
   "ppg": 18.3,
   "leagueRank": 106,
   "rating": -1,
   "ratingGames": 36,
   "confidence": 88,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.5,
   "playerId": "ccd8a76f-df3a-4ab9-97b6-bae0f860a431"
  },
  {
   "name": "Nathan Malhotra",
   "gender": "Male",
   "team": "Home Court",
   "matches": 5,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 34,
   "wins": 15,
   "losses": 19,
   "pointsWon": 621,
   "totalPointsAgainst": 622,
   "mixedWins": 8,
   "mixedLosses": 10,
   "genderWins": 7,
   "genderLosses": 9,
   "clutchWins": 4,
   "clutchLosses": 6,
   "winPct": 44.1,
   "diff": -1,
   "ppg": 18.3,
   "leagueRank": 89,
   "rating": 1.1,
   "ratingGames": 34,
   "confidence": 87,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.6,
   "playerId": "98bd685a-3161-45fc-941f-3a8c9f4849cf"
  },
  {
   "name": "Damien Stahl",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 48,
   "wins": 21,
   "losses": 27,
   "pointsWon": 896,
   "totalPointsAgainst": 900,
   "mixedWins": 10,
   "mixedLosses": 14,
   "genderWins": 11,
   "genderLosses": 13,
   "clutchWins": 7,
   "clutchLosses": 14,
   "winPct": 43.8,
   "diff": -4,
   "ppg": 18.7,
   "leagueRank": 97,
   "rating": 0.2,
   "ratingGames": 48,
   "confidence": 90,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.5,
   "playerId": "45d2cd6f-4816-46b2-8e17-fab766cdb87e"
  },
  {
   "name": "Tim Dowd",
   "gender": "Male",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 7,
   "losses": 9,
   "pointsWon": 288,
   "totalPointsAgainst": 300,
   "mixedWins": 4,
   "mixedLosses": 4,
   "genderWins": 3,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 43.8,
   "diff": -12,
   "ppg": 18,
   "leagueRank": 180,
   "rating": -0.9,
   "ratingGames": 16,
   "confidence": 75,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.6,
   "playerId": "b7555b30-f1b5-4d44-9eff-dffd3e1b1b28"
  },
  {
   "name": "Eva Danieli",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 67,
   "wins": 29,
   "losses": 38,
   "pointsWon": 1187,
   "totalPointsAgainst": 1293,
   "mixedWins": 12,
   "mixedLosses": 23,
   "genderWins": 17,
   "genderLosses": 15,
   "clutchWins": 14,
   "clutchLosses": 11,
   "winPct": 43.3,
   "diff": -106,
   "ppg": 17.7,
   "leagueRank": 115,
   "rating": -2.1,
   "ratingGames": 67,
   "confidence": 92,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -0.7,
   "playerId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae"
  },
  {
   "name": "Kevin Sun",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 121,
   "totalPointsAgainst": 138,
   "mixedWins": 1,
   "mixedLosses": 3,
   "genderWins": 2,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": -17,
   "ppg": 17.3,
   "leagueRank": 222,
   "rating": -1.5,
   "ratingGames": 7,
   "confidence": 61,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -0.1,
   "playerId": "88c57c1f-436b-4280-9bd7-75eafe496b70"
  },
  {
   "name": "Katalina Wang",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 6,
   "losses": 8,
   "pointsWon": 245,
   "totalPointsAgainst": 280,
   "mixedWins": 3,
   "mixedLosses": 3,
   "genderWins": 3,
   "genderLosses": 5,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": -35,
   "ppg": 17.5,
   "leagueRank": 199,
   "rating": 0.1,
   "ratingGames": 14,
   "confidence": 74,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 0.5,
   "playerId": "2d602f38-7eda-4a7b-a3a2-98b40e443b79"
  },
  {
   "name": "Rachel Berger",
   "gender": "Female",
   "team": "Jersey Devil",
   "matches": 13,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 85,
   "wins": 36,
   "losses": 49,
   "pointsWon": 1542,
   "totalPointsAgainst": 1638,
   "mixedWins": 17,
   "mixedLosses": 24,
   "genderWins": 19,
   "genderLosses": 25,
   "clutchWins": 15,
   "clutchLosses": 13,
   "winPct": 42.4,
   "diff": -96,
   "ppg": 18.1,
   "leagueRank": 109,
   "rating": -0.9,
   "ratingGames": 85,
   "confidence": 94,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.3,
   "playerId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3"
  },
  {
   "name": "Sebastian Ferrer",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 5,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 38,
   "wins": 16,
   "losses": 22,
   "pointsWon": 705,
   "totalPointsAgainst": 702,
   "mixedWins": 8,
   "mixedLosses": 10,
   "genderWins": 8,
   "genderLosses": 12,
   "clutchWins": 4,
   "clutchLosses": 10,
   "winPct": 42.1,
   "diff": 3,
   "ppg": 18.6,
   "leagueRank": 92,
   "rating": 1.2,
   "ratingGames": 38,
   "confidence": 88,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.2,
   "playerId": "5c354e5d-09ba-4d09-a8c4-76e0fb7eb78a"
  },
  {
   "name": "Sophia Kaufmann",
   "gender": "Female",
   "team": "Monroe",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 50,
   "wins": 21,
   "losses": 29,
   "pointsWon": 884,
   "totalPointsAgainst": 940,
   "mixedWins": 12,
   "mixedLosses": 14,
   "genderWins": 9,
   "genderLosses": 15,
   "clutchWins": 6,
   "clutchLosses": 9,
   "winPct": 42,
   "diff": -56,
   "ppg": 17.7,
   "leagueRank": 113,
   "rating": -1,
   "ratingGames": 54,
   "confidence": 91,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.5,
   "playerId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e"
  },
  {
   "name": "Keith Shedlock",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 227,
   "totalPointsAgainst": 232,
   "mixedWins": 3,
   "mixedLosses": 3,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 41.7,
   "diff": -5,
   "ppg": 18.9,
   "leagueRank": 198,
   "rating": -2.6,
   "ratingGames": 12,
   "confidence": 71,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": -0.6,
   "playerId": "f4b44cd7-fc9a-41a2-b569-cdaf08b0bf26"
  },
  {
   "name": "Elisangela Harrington",
   "gender": "Female",
   "team": "Flemington",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 24,
   "wins": 10,
   "losses": 14,
   "pointsWon": 439,
   "totalPointsAgainst": 461,
   "mixedWins": 7,
   "mixedLosses": 5,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 5,
   "clutchLosses": 7,
   "winPct": 41.7,
   "diff": -22,
   "ppg": 18.3,
   "leagueRank": 161,
   "rating": -0.2,
   "ratingGames": 24,
   "confidence": 83,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0,
   "playerId": "55bbe71c-1181-4875-b16d-f121f3a133e0"
  },
  {
   "name": "Ken Velarde",
   "gender": "Male",
   "team": "Home Court",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 72,
   "wins": 30,
   "losses": 42,
   "pointsWon": 1313,
   "totalPointsAgainst": 1344,
   "mixedWins": 13,
   "mixedLosses": 22,
   "genderWins": 17,
   "genderLosses": 20,
   "clutchWins": 9,
   "clutchLosses": 13,
   "winPct": 41.7,
   "diff": -31,
   "ppg": 18.2,
   "leagueRank": 102,
   "rating": -0.2,
   "ratingGames": 72,
   "confidence": 93,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0,
   "playerId": "25aa47d0-76b8-48be-a5be-b1d33b423e82"
  },
  {
   "name": "Danielle Bernero",
   "gender": "Female",
   "team": "Jersey Devil",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 24,
   "wins": 10,
   "losses": 14,
   "pointsWon": 426,
   "totalPointsAgainst": 476,
   "mixedWins": 4,
   "mixedLosses": 5,
   "genderWins": 6,
   "genderLosses": 9,
   "clutchWins": 5,
   "clutchLosses": 2,
   "winPct": 41.7,
   "diff": -50,
   "ppg": 17.8,
   "leagueRank": 169,
   "rating": -0.5,
   "ratingGames": 24,
   "confidence": 83,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.8,
   "playerId": "317f260e-551b-4f91-ab92-71440e5f05be"
  },
  {
   "name": "Camrin Cronheim",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 82,
   "wins": 34,
   "losses": 48,
   "pointsWon": 1518,
   "totalPointsAgainst": 1567,
   "mixedWins": 20,
   "mixedLosses": 24,
   "genderWins": 14,
   "genderLosses": 24,
   "clutchWins": 11,
   "clutchLosses": 21,
   "winPct": 41.5,
   "diff": -49,
   "ppg": 18.5,
   "leagueRank": 107,
   "rating": -0.8,
   "ratingGames": 96,
   "confidence": 94,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.3,
   "playerId": "8143def5-d564-4010-8258-ccb71cd481f1"
  },
  {
   "name": "Richa Shah",
   "gender": "Female",
   "team": "Monroe",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 70,
   "wins": 29,
   "losses": 41,
   "pointsWon": 1256,
   "totalPointsAgainst": 1338,
   "mixedWins": 20,
   "mixedLosses": 23,
   "genderWins": 9,
   "genderLosses": 18,
   "clutchWins": 10,
   "clutchLosses": 14,
   "winPct": 41.4,
   "diff": -82,
   "ppg": 17.9,
   "leagueRank": 112,
   "rating": -0.9,
   "ratingGames": 76,
   "confidence": 94,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.7,
   "playerId": "6b80047c-ca16-4506-a2a4-ed894dc0c37f"
  },
  {
   "name": "Joel Phillips",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 32,
   "wins": 13,
   "losses": 19,
   "pointsWon": 571,
   "totalPointsAgainst": 608,
   "mixedWins": 4,
   "mixedLosses": 8,
   "genderWins": 9,
   "genderLosses": 11,
   "clutchWins": 4,
   "clutchLosses": 6,
   "winPct": 40.6,
   "diff": -37,
   "ppg": 17.8,
   "leagueRank": 153,
   "rating": -1.1,
   "ratingGames": 32,
   "confidence": 87,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.1,
   "playerId": "8f292eb8-a014-4618-9c0e-114c26463233"
  },
  {
   "name": "Caleb Perry-Abner",
   "gender": "Male",
   "team": "Jersey Devil",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 67,
   "wins": 27,
   "losses": 40,
   "pointsWon": 1230,
   "totalPointsAgainst": 1306,
   "mixedWins": 10,
   "mixedLosses": 24,
   "genderWins": 17,
   "genderLosses": 16,
   "clutchWins": 12,
   "clutchLosses": 18,
   "winPct": 40.3,
   "diff": -76,
   "ppg": 18.4,
   "leagueRank": 111,
   "rating": -0.2,
   "ratingGames": 67,
   "confidence": 92,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.5,
   "playerId": "c25e04ae-a9bf-4943-858d-5b7a94261e43"
  },
  {
   "name": "Thomas Connolly",
   "gender": "Male",
   "team": "Flemington",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 87,
   "wins": 35,
   "losses": 52,
   "pointsWon": 1542,
   "totalPointsAgainst": 1678,
   "mixedWins": 17,
   "mixedLosses": 27,
   "genderWins": 18,
   "genderLosses": 25,
   "clutchWins": 15,
   "clutchLosses": 20,
   "winPct": 40.2,
   "diff": -136,
   "ppg": 17.7,
   "leagueRank": 120,
   "rating": -1.3,
   "ratingGames": 95,
   "confidence": 94,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.2,
   "playerId": "6c1ed6bb-aa5e-4947-9656-f43e51a791c3"
  },
  {
   "name": "Jen Vorel",
   "gender": "Female",
   "team": "Home Court",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 25,
   "wins": 10,
   "losses": 15,
   "pointsWon": 464,
   "totalPointsAgainst": 465,
   "mixedWins": 6,
   "mixedLosses": 5,
   "genderWins": 4,
   "genderLosses": 10,
   "clutchWins": 2,
   "clutchLosses": 5,
   "winPct": 40,
   "diff": -1,
   "ppg": 18.6,
   "leagueRank": 154,
   "rating": -0.6,
   "ratingGames": 25,
   "confidence": 83,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.3,
   "playerId": "f9c1683f-9cc2-4b5d-aa29-f90e5102e687"
  },
  {
   "name": "Lizz Dunn",
   "gender": "Female",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 88,
   "totalPointsAgainst": 98,
   "mixedWins": 0,
   "mixedLosses": 1,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": -10,
   "ppg": 17.6,
   "leagueRank": 228,
   "rating": -3.3,
   "ratingGames": 5,
   "confidence": 52,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": -1.2,
   "playerId": "26d1dea5-a222-41e0-b8eb-152de6a397fc"
  },
  {
   "name": "Matt Schall",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 68,
   "wins": 27,
   "losses": 41,
   "pointsWon": 1157,
   "totalPointsAgainst": 1308,
   "mixedWins": 12,
   "mixedLosses": 21,
   "genderWins": 15,
   "genderLosses": 20,
   "clutchWins": 9,
   "clutchLosses": 8,
   "winPct": 39.7,
   "diff": -151,
   "ppg": 17,
   "leagueRank": 125,
   "rating": -1,
   "ratingGames": 68,
   "confidence": 93,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.2,
   "playerId": "aa0d9944-a9d3-46d5-8650-54e894adfeb2"
  },
  {
   "name": "Sara Synn",
   "gender": "Female",
   "team": "Monroe",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 38,
   "wins": 15,
   "losses": 23,
   "pointsWon": 661,
   "totalPointsAgainst": 715,
   "mixedWins": 10,
   "mixedLosses": 9,
   "genderWins": 5,
   "genderLosses": 14,
   "clutchWins": 5,
   "clutchLosses": 5,
   "winPct": 39.5,
   "diff": -54,
   "ppg": 17.4,
   "leagueRank": 127,
   "rating": -1.9,
   "ratingGames": 38,
   "confidence": 88,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.3,
   "playerId": "37acfc18-a8d1-4ea0-8c21-0d830c9f4f90"
  },
  {
   "name": "Susan Ackley",
   "gender": "Female",
   "team": "Flemington",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 56,
   "wins": 22,
   "losses": 34,
   "pointsWon": 977,
   "totalPointsAgainst": 1095,
   "mixedWins": 14,
   "mixedLosses": 13,
   "genderWins": 8,
   "genderLosses": 21,
   "clutchWins": 9,
   "clutchLosses": 9,
   "winPct": 39.3,
   "diff": -118,
   "ppg": 17.4,
   "leagueRank": 129,
   "rating": -1.6,
   "ratingGames": 64,
   "confidence": 92,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.5,
   "playerId": "07a0e948-6308-4920-a6a8-1d5945552ecb"
  },
  {
   "name": "Clayton Schmucker",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 23,
   "wins": 9,
   "losses": 14,
   "pointsWon": 424,
   "totalPointsAgainst": 445,
   "mixedWins": 4,
   "mixedLosses": 5,
   "genderWins": 5,
   "genderLosses": 9,
   "clutchWins": 3,
   "clutchLosses": 6,
   "winPct": 39.1,
   "diff": -21,
   "ppg": 18.4,
   "leagueRank": 168,
   "rating": -1.1,
   "ratingGames": 23,
   "confidence": 83,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.4,
   "playerId": "0be72348-4a00-413e-bf40-df6824c3cca3"
  },
  {
   "name": "Zach Hizer",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 23,
   "wins": 9,
   "losses": 14,
   "pointsWon": 404,
   "totalPointsAgainst": 443,
   "mixedWins": 6,
   "mixedLosses": 5,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 39.1,
   "diff": -39,
   "ppg": 17.6,
   "leagueRank": 171,
   "rating": -1.3,
   "ratingGames": 23,
   "confidence": 82,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -0.1,
   "playerId": "b5e576e1-d16d-4c9d-ab28-2e1b1e66487b"
  },
  {
   "name": "Michael Velez",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 5,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 31,
   "wins": 12,
   "losses": 19,
   "pointsWon": 553,
   "totalPointsAgainst": 601,
   "mixedWins": 4,
   "mixedLosses": 12,
   "genderWins": 8,
   "genderLosses": 7,
   "clutchWins": 6,
   "clutchLosses": 7,
   "winPct": 38.7,
   "diff": -48,
   "ppg": 17.8,
   "leagueRank": 143,
   "rating": 0.6,
   "ratingGames": 31,
   "confidence": 86,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 0.4,
   "playerId": "772b8bd9-ee55-463b-8e7d-f5e571a2f047"
  },
  {
   "name": "Charlie Wood",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 6,
   "losses": 10,
   "pointsWon": 301,
   "totalPointsAgainst": 306,
   "mixedWins": 3,
   "mixedLosses": 5,
   "genderWins": 3,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 37.5,
   "diff": -5,
   "ppg": 18.8,
   "leagueRank": 177,
   "rating": 1.3,
   "ratingGames": 16,
   "confidence": 73,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.3,
   "playerId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3"
  },
  {
   "name": "Christine Sandella",
   "gender": "Male",
   "team": "Home Court",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 146,
   "totalPointsAgainst": 152,
   "mixedWins": 2,
   "mixedLosses": 2,
   "genderWins": 1,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 37.5,
   "diff": -6,
   "ppg": 18.3,
   "leagueRank": 210,
   "rating": 0.4,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.3,
   "playerId": "bd30e236-1c20-4fa1-b9ad-f56c8613d22b"
  },
  {
   "name": "Kylie Lupica",
   "gender": "Female",
   "team": "Jersey Devil",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 148,
   "totalPointsAgainst": 156,
   "mixedWins": 1,
   "mixedLosses": 3,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 37.5,
   "diff": -8,
   "ppg": 18.5,
   "leagueRank": 217,
   "rating": -2.5,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -1.2,
   "playerId": "9b4b88bf-1f87-46cd-829a-84b82a424b82"
  },
  {
   "name": "Elise Van Ormer",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro The Factory",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 150,
   "totalPointsAgainst": 160,
   "mixedWins": 3,
   "mixedLosses": 1,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 37.5,
   "diff": -10,
   "ppg": 18.8,
   "leagueRank": 209,
   "rating": 1.3,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 1.9,
   "playerId": "959c8c5b-2b03-4809-b56c-40d9787e2554"
  },
  {
   "name": "Taylor Peracchio",
   "gender": "Female",
   "team": "Home Court",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 140,
   "totalPointsAgainst": 153,
   "mixedWins": 1,
   "mixedLosses": 3,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 37.5,
   "diff": -13,
   "ppg": 17.5,
   "leagueRank": 213,
   "rating": -1.4,
   "ratingGames": 8,
   "confidence": 54,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": -1.1,
   "playerId": "4df44e08-a35c-4c4c-a311-861ef4d0897a"
  },
  {
   "name": "Chanda Mccoy",
   "gender": "Female",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 147,
   "totalPointsAgainst": 161,
   "mixedWins": 1,
   "mixedLosses": 3,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 37.5,
   "diff": -14,
   "ppg": 18.4,
   "leagueRank": 219,
   "rating": -1.3,
   "ratingGames": 8,
   "confidence": 63,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -0.2,
   "playerId": "30cb78cb-f962-40f9-bd02-78d336920431"
  },
  {
   "name": "Matt Jump",
   "gender": "Male",
   "team": "Jersey Devil",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 134,
   "totalPointsAgainst": 157,
   "mixedWins": 1,
   "mixedLosses": 3,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 37.5,
   "diff": -23,
   "ppg": 16.8,
   "leagueRank": 231,
   "rating": -2,
   "ratingGames": 8,
   "confidence": 62,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.5,
   "playerId": "08d8b68a-9fe1-42c5-a8cf-9a92eaa0535f"
  },
  {
   "name": "Molly Mae Almora",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 6,
   "losses": 10,
   "pointsWon": 284,
   "totalPointsAgainst": 310,
   "mixedWins": 1,
   "mixedLosses": 7,
   "genderWins": 5,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 37.5,
   "diff": -26,
   "ppg": 17.8,
   "leagueRank": 194,
   "rating": -2.3,
   "ratingGames": 16,
   "confidence": 76,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -0.7,
   "playerId": "8be66311-db78-4041-ae94-42ca6f53d77d"
  },
  {
   "name": "Shahar Gelber",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 6,
   "losses": 10,
   "pointsWon": 269,
   "totalPointsAgainst": 317,
   "mixedWins": 1,
   "mixedLosses": 7,
   "genderWins": 5,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 37.5,
   "diff": -48,
   "ppg": 16.8,
   "leagueRank": 202,
   "rating": -1.7,
   "ratingGames": 16,
   "confidence": 78,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.1,
   "playerId": "7efd9bc6-6b2f-4e98-b785-136fea990664"
  },
  {
   "name": "Catherine Stewart",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 56,
   "wins": 21,
   "losses": 35,
   "pointsWon": 1003,
   "totalPointsAgainst": 1079,
   "mixedWins": 13,
   "mixedLosses": 15,
   "genderWins": 8,
   "genderLosses": 20,
   "clutchWins": 9,
   "clutchLosses": 10,
   "winPct": 37.5,
   "diff": -76,
   "ppg": 17.9,
   "leagueRank": 114,
   "rating": 0.9,
   "ratingGames": 56,
   "confidence": 91,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.7,
   "playerId": "112622af-3d12-4dba-ad36-7601c8e6021c"
  },
  {
   "name": "Kara Infante",
   "gender": "Female",
   "team": "Home Court",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 67,
   "wins": 25,
   "losses": 42,
   "pointsWon": 1203,
   "totalPointsAgainst": 1288,
   "mixedWins": 11,
   "mixedLosses": 21,
   "genderWins": 14,
   "genderLosses": 21,
   "clutchWins": 11,
   "clutchLosses": 16,
   "winPct": 37.3,
   "diff": -85,
   "ppg": 18,
   "leagueRank": 118,
   "rating": -0.1,
   "ratingGames": 67,
   "confidence": 92,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.5,
   "playerId": "06edda3d-3a1f-4010-86fa-8ac767cd7079"
  },
  {
   "name": "Lauren Mercado",
   "gender": "Female",
   "team": "Jersey Devil",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 51,
   "wins": 19,
   "losses": 32,
   "pointsWon": 873,
   "totalPointsAgainst": 988,
   "mixedWins": 6,
   "mixedLosses": 16,
   "genderWins": 13,
   "genderLosses": 16,
   "clutchWins": 9,
   "clutchLosses": 8,
   "winPct": 37.3,
   "diff": -115,
   "ppg": 17.1,
   "leagueRank": 146,
   "rating": -3.2,
   "ratingGames": 51,
   "confidence": 91,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.5,
   "playerId": "0aa554f3-0eca-4f2d-b3d9-b277406a7435"
  },
  {
   "name": "Daisy Zhang",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 4,
   "losses": 7,
   "pointsWon": 206,
   "totalPointsAgainst": 203,
   "mixedWins": 2,
   "mixedLosses": 3,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 36.4,
   "diff": 3,
   "ppg": 18.7,
   "leagueRank": 195,
   "rating": 0.5,
   "ratingGames": 11,
   "confidence": 69,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.2,
   "playerId": "5c9816a6-756b-4d45-803c-e38339915b28"
  },
  {
   "name": "Simon Rosenwasser",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 44,
   "wins": 16,
   "losses": 28,
   "pointsWon": 751,
   "totalPointsAgainst": 849,
   "mixedWins": 8,
   "mixedLosses": 14,
   "genderWins": 8,
   "genderLosses": 14,
   "clutchWins": 7,
   "clutchLosses": 6,
   "winPct": 36.4,
   "diff": -98,
   "ppg": 17.1,
   "leagueRank": 140,
   "rating": -1.4,
   "ratingGames": 44,
   "confidence": 89,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.1,
   "playerId": "369dca37-2d15-4559-96d1-26a78df236a1"
  },
  {
   "name": "Kelly Arvidson",
   "gender": "Female",
   "team": "Flemington",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 83,
   "wins": 30,
   "losses": 53,
   "pointsWon": 1446,
   "totalPointsAgainst": 1608,
   "mixedWins": 17,
   "mixedLosses": 25,
   "genderWins": 13,
   "genderLosses": 28,
   "clutchWins": 10,
   "clutchLosses": 14,
   "winPct": 36.1,
   "diff": -162,
   "ppg": 17.4,
   "leagueRank": 139,
   "rating": -2,
   "ratingGames": 91,
   "confidence": 94,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0,
   "playerId": "c053f5d6-16e1-4847-b27b-49fe41f367c6"
  },
  {
   "name": "Vince Abate",
   "gender": "Male",
   "team": "Jersey Devil",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 256,
   "totalPointsAgainst": 272,
   "mixedWins": 2,
   "mixedLosses": 4,
   "genderWins": 3,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 35.7,
   "diff": -16,
   "ppg": 18.3,
   "leagueRank": 208,
   "rating": -1.2,
   "ratingGames": 14,
   "confidence": 74,
   "strengthOfPartners": -1,
   "strengthOfOpponents": -0.7,
   "playerId": "8257200c-7448-4527-92df-436d7bb18cac"
  },
  {
   "name": "Vivek Kumar",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 248,
   "totalPointsAgainst": 279,
   "mixedWins": 3,
   "mixedLosses": 5,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 35.7,
   "diff": -31,
   "ppg": 17.7,
   "leagueRank": 205,
   "rating": -1.9,
   "ratingGames": 14,
   "confidence": 76,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.3,
   "playerId": "a472cebf-6bf1-42d1-9a41-fc8940cbb021"
  },
  {
   "name": "Will Delaney",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 17,
   "wins": 6,
   "losses": 11,
   "pointsWon": 314,
   "totalPointsAgainst": 332,
   "mixedWins": 2,
   "mixedLosses": 5,
   "genderWins": 4,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 6,
   "winPct": 35.3,
   "diff": -18,
   "ppg": 18.5,
   "leagueRank": 186,
   "rating": -1.7,
   "ratingGames": 17,
   "confidence": 78,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.7,
   "playerId": "a242cd39-8574-444a-99dc-95967faad87b"
  },
  {
   "name": "Adrienne Butrymowicz",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 51,
   "wins": 18,
   "losses": 33,
   "pointsWon": 912,
   "totalPointsAgainst": 995,
   "mixedWins": 7,
   "mixedLosses": 18,
   "genderWins": 11,
   "genderLosses": 15,
   "clutchWins": 9,
   "clutchLosses": 14,
   "winPct": 35.3,
   "diff": -83,
   "ppg": 17.9,
   "leagueRank": 126,
   "rating": -1.1,
   "ratingGames": 51,
   "confidence": 91,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.1,
   "playerId": "279df046-e022-4adf-a5ea-4072a29d9622"
  },
  {
   "name": "Aidan Jackson",
   "gender": "Male",
   "team": "Home Court",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 68,
   "wins": 24,
   "losses": 44,
   "pointsWon": 1189,
   "totalPointsAgainst": 1305,
   "mixedWins": 12,
   "mixedLosses": 19,
   "genderWins": 12,
   "genderLosses": 25,
   "clutchWins": 7,
   "clutchLosses": 12,
   "winPct": 35.3,
   "diff": -116,
   "ppg": 17.5,
   "leagueRank": 124,
   "rating": 0,
   "ratingGames": 68,
   "confidence": 92,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.4,
   "playerId": "c821be96-b764-46ad-85a2-8927711684c5"
  },
  {
   "name": "Morgan Fishman",
   "gender": "Female",
   "team": "Monroe",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 49,
   "wins": 17,
   "losses": 32,
   "pointsWon": 877,
   "totalPointsAgainst": 942,
   "mixedWins": 10,
   "mixedLosses": 13,
   "genderWins": 7,
   "genderLosses": 19,
   "clutchWins": 6,
   "clutchLosses": 10,
   "winPct": 34.7,
   "diff": -65,
   "ppg": 17.9,
   "leagueRank": 128,
   "rating": -0.9,
   "ratingGames": 54,
   "confidence": 91,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.4,
   "playerId": "5ccee070-0af8-4363-9ddb-6ce8ebce098f"
  },
  {
   "name": "Aurora Lewis",
   "gender": "Female",
   "team": "Home Court",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 55,
   "wins": 19,
   "losses": 36,
   "pointsWon": 1002,
   "totalPointsAgainst": 1055,
   "mixedWins": 7,
   "mixedLosses": 20,
   "genderWins": 12,
   "genderLosses": 16,
   "clutchWins": 8,
   "clutchLosses": 13,
   "winPct": 34.5,
   "diff": -53,
   "ppg": 18.2,
   "leagueRank": 119,
   "rating": 0,
   "ratingGames": 55,
   "confidence": 91,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.2,
   "playerId": "3fe06711-5561-47b8-ad95-382cd0bcff9a"
  },
  {
   "name": "Adam Beck",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 61,
   "wins": 21,
   "losses": 40,
   "pointsWon": 1049,
   "totalPointsAgainst": 1197,
   "mixedWins": 12,
   "mixedLosses": 22,
   "genderWins": 9,
   "genderLosses": 18,
   "clutchWins": 13,
   "clutchLosses": 12,
   "winPct": 34.4,
   "diff": -148,
   "ppg": 17.2,
   "leagueRank": 132,
   "rating": 0.3,
   "ratingGames": 61,
   "confidence": 92,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 0.9,
   "playerId": "7d836ecc-e553-4966-9c12-2dc698a545d0"
  },
  {
   "name": "Ariana Rizvani",
   "gender": "Female",
   "team": "Home Court",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 71,
   "wins": 24,
   "losses": 47,
   "pointsWon": 1237,
   "totalPointsAgainst": 1368,
   "mixedWins": 14,
   "mixedLosses": 20,
   "genderWins": 10,
   "genderLosses": 27,
   "clutchWins": 8,
   "clutchLosses": 12,
   "winPct": 33.8,
   "diff": -131,
   "ppg": 17.4,
   "leagueRank": 134,
   "rating": -0.6,
   "ratingGames": 71,
   "confidence": 93,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0.3,
   "playerId": "1c7e9745-06f1-4486-9b14-5f4205128867"
  },
  {
   "name": "Joey Angelson",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 92,
   "wins": 31,
   "losses": 61,
   "pointsWon": 1559,
   "totalPointsAgainst": 1816,
   "mixedWins": 14,
   "mixedLosses": 32,
   "genderWins": 17,
   "genderLosses": 29,
   "clutchWins": 15,
   "clutchLosses": 15,
   "winPct": 33.7,
   "diff": -257,
   "ppg": 16.9,
   "leagueRank": 148,
   "rating": -1.3,
   "ratingGames": 92,
   "confidence": 94,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.4,
   "playerId": "6035850e-af27-40db-bb81-f5787f344871"
  },
  {
   "name": "Santhosh Pillai",
   "gender": "Male",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 100,
   "totalPointsAgainst": 117,
   "mixedWins": 0,
   "mixedLosses": 3,
   "genderWins": 2,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -17,
   "ppg": 16.7,
   "leagueRank": 238,
   "rating": -1.7,
   "ratingGames": 6,
   "confidence": 56,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -0.3,
   "playerId": "7d25c9f9-c478-402a-9139-cc8781686a8e"
  },
  {
   "name": "Kishan Shah",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 95,
   "totalPointsAgainst": 115,
   "mixedWins": 2,
   "mixedLosses": 1,
   "genderWins": 0,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -20,
   "ppg": 15.8,
   "leagueRank": 237,
   "rating": -0.9,
   "ratingGames": 6,
   "confidence": 57,
   "strengthOfPartners": 2.5,
   "strengthOfOpponents": 2.1,
   "playerId": "8ca1f741-6a67-4332-9ca7-082671211098"
  },
  {
   "name": "Lynda Tomaru",
   "gender": "Female",
   "team": "Home Court",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 7,
   "losses": 14,
   "pointsWon": 376,
   "totalPointsAgainst": 408,
   "mixedWins": 1,
   "mixedLosses": 9,
   "genderWins": 6,
   "genderLosses": 5,
   "clutchWins": 3,
   "clutchLosses": 6,
   "winPct": 33.3,
   "diff": -32,
   "ppg": 17.9,
   "leagueRank": 179,
   "rating": -0.9,
   "ratingGames": 21,
   "confidence": 81,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.2,
   "playerId": "2b001a36-d13c-42fa-ae50-c9cc2f1aeb4e"
  },
  {
   "name": "Darren Johnson",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 4,
   "losses": 8,
   "pointsWon": 210,
   "totalPointsAgainst": 243,
   "mixedWins": 4,
   "mixedLosses": 2,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": -33,
   "ppg": 17.5,
   "leagueRank": 216,
   "rating": 0.6,
   "ratingGames": 12,
   "confidence": 73,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 2,
   "playerId": "00092e4b-b019-43ae-bfef-503e1fc6f657"
  },
  {
   "name": "Marcos Claros",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 4,
   "losses": 8,
   "pointsWon": 197,
   "totalPointsAgainst": 235,
   "mixedWins": 3,
   "mixedLosses": 5,
   "genderWins": 1,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -38,
   "ppg": 16.4,
   "leagueRank": 218,
   "rating": -2.6,
   "ratingGames": 12,
   "confidence": 72,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.2,
   "playerId": "839ee2ac-03d5-4fee-bc87-08709afae5f2"
  },
  {
   "name": "Raneeta Sawhney-Rigby",
   "gender": "Female",
   "team": "Home Court",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 39,
   "wins": 13,
   "losses": 26,
   "pointsWon": 674,
   "totalPointsAgainst": 740,
   "mixedWins": 8,
   "mixedLosses": 13,
   "genderWins": 5,
   "genderLosses": 13,
   "clutchWins": 2,
   "clutchLosses": 6,
   "winPct": 33.3,
   "diff": -66,
   "ppg": 17.3,
   "leagueRank": 133,
   "rating": -0.8,
   "ratingGames": 39,
   "confidence": 88,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.2,
   "playerId": "8ee2191e-34c1-4f6b-b366-5a1bbc5bcb36"
  },
  {
   "name": "Aimee Castellano",
   "gender": "Female",
   "team": "Flemington",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 57,
   "wins": 19,
   "losses": 38,
   "pointsWon": 1000,
   "totalPointsAgainst": 1116,
   "mixedWins": 12,
   "mixedLosses": 16,
   "genderWins": 7,
   "genderLosses": 22,
   "clutchWins": 7,
   "clutchLosses": 13,
   "winPct": 33.3,
   "diff": -116,
   "ppg": 17.5,
   "leagueRank": 141,
   "rating": -1,
   "ratingGames": 65,
   "confidence": 92,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.6,
   "playerId": "e76985fb-efd1-4180-a340-e4f36abbc8b4"
  },
  {
   "name": "Tom Laiso",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 75,
   "wins": 25,
   "losses": 50,
   "pointsWon": 1304,
   "totalPointsAgainst": 1452,
   "mixedWins": 12,
   "mixedLosses": 27,
   "genderWins": 13,
   "genderLosses": 23,
   "clutchWins": 4,
   "clutchLosses": 14,
   "winPct": 33.3,
   "diff": -148,
   "ppg": 17.4,
   "leagueRank": 138,
   "rating": -0.5,
   "ratingGames": 75,
   "confidence": 93,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.2,
   "playerId": "13918154-3673-4dae-946a-2c2d4ac8863f"
  },
  {
   "name": "Kathleen Dougherty",
   "gender": "Female",
   "team": "Bounce Philly",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 25,
   "wins": 8,
   "losses": 17,
   "pointsWon": 429,
   "totalPointsAgainst": 487,
   "mixedWins": 5,
   "mixedLosses": 6,
   "genderWins": 3,
   "genderLosses": 11,
   "clutchWins": 3,
   "clutchLosses": 5,
   "winPct": 32,
   "diff": -58,
   "ppg": 17.2,
   "leagueRank": 189,
   "rating": -1.4,
   "ratingGames": 26,
   "confidence": 85,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.8,
   "playerId": "c929f42d-6fd4-4034-888e-ad456cda3063"
  },
  {
   "name": "Claudya Elefante",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 69,
   "wins": 22,
   "losses": 47,
   "pointsWon": 1210,
   "totalPointsAgainst": 1371,
   "mixedWins": 12,
   "mixedLosses": 22,
   "genderWins": 10,
   "genderLosses": 25,
   "clutchWins": 12,
   "clutchLosses": 15,
   "winPct": 31.9,
   "diff": -161,
   "ppg": 17.5,
   "leagueRank": 135,
   "rating": 0,
   "ratingGames": 69,
   "confidence": 93,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.8,
   "playerId": "c6a7f237-8e09-45e4-b34e-d179e46b61b1"
  },
  {
   "name": "Vladyslav Dubinin",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 4,
   "losses": 9,
   "pointsWon": 222,
   "totalPointsAgainst": 252,
   "mixedWins": 2,
   "mixedLosses": 5,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 30.8,
   "diff": -30,
   "ppg": 17.1,
   "leagueRank": 214,
   "rating": -1.5,
   "ratingGames": 13,
   "confidence": 74,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": -0.5,
   "playerId": "95d56ea3-7923-4cdd-9946-05a9b7f6634c"
  },
  {
   "name": "Hany Ibrahim",
   "gender": "Male",
   "team": "Home Court",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 4,
   "losses": 10,
   "pointsWon": 239,
   "totalPointsAgainst": 284,
   "mixedWins": 4,
   "mixedLosses": 5,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 28.6,
   "diff": -45,
   "ppg": 17.1,
   "leagueRank": 221,
   "rating": -2.4,
   "ratingGames": 14,
   "confidence": 74,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -0.3,
   "playerId": "5b439439-36f5-421f-afaa-5d8b1a547954"
  },
  {
   "name": "Ryan Rosen",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 75,
   "wins": 21,
   "losses": 54,
   "pointsWon": 1310,
   "totalPointsAgainst": 1486,
   "mixedWins": 9,
   "mixedLosses": 28,
   "genderWins": 12,
   "genderLosses": 26,
   "clutchWins": 7,
   "clutchLosses": 17,
   "winPct": 28,
   "diff": -176,
   "ppg": 17.5,
   "leagueRank": 145,
   "rating": 0.1,
   "ratingGames": 75,
   "confidence": 93,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.8,
   "playerId": "97f2b250-2030-4296-be61-63cffb17043b"
  },
  {
   "name": "Ashwin Korde",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 5,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 29,
   "wins": 8,
   "losses": 21,
   "pointsWon": 478,
   "totalPointsAgainst": 579,
   "mixedWins": 3,
   "mixedLosses": 7,
   "genderWins": 5,
   "genderLosses": 14,
   "clutchWins": 3,
   "clutchLosses": 6,
   "winPct": 27.6,
   "diff": -101,
   "ppg": 16.5,
   "leagueRank": 190,
   "rating": -2.8,
   "ratingGames": 29,
   "confidence": 86,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.7,
   "playerId": "f9f521ee-5f27-4f61-b4e0-4e0b9ad09aee"
  },
  {
   "name": "Elliot Stevens",
   "gender": "Male",
   "team": "Home Court",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 40,
   "wins": 11,
   "losses": 29,
   "pointsWon": 687,
   "totalPointsAgainst": 784,
   "mixedWins": 2,
   "mixedLosses": 15,
   "genderWins": 9,
   "genderLosses": 14,
   "clutchWins": 3,
   "clutchLosses": 9,
   "winPct": 27.5,
   "diff": -97,
   "ppg": 17.2,
   "leagueRank": 150,
   "rating": -1.1,
   "ratingGames": 40,
   "confidence": 89,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.3,
   "playerId": "3c27afe7-2382-44c1-a50d-cf7326aa325a"
  },
  {
   "name": "William Lee",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 12,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 80,
   "wins": 22,
   "losses": 58,
   "pointsWon": 1348,
   "totalPointsAgainst": 1592,
   "mixedWins": 12,
   "mixedLosses": 34,
   "genderWins": 10,
   "genderLosses": 24,
   "clutchWins": 10,
   "clutchLosses": 18,
   "winPct": 27.5,
   "diff": -244,
   "ppg": 16.9,
   "leagueRank": 151,
   "rating": 0.1,
   "ratingGames": 80,
   "confidence": 94,
   "strengthOfPartners": -1.7,
   "strengthOfOpponents": 0.7,
   "playerId": "9e264c96-36cf-45a9-90ad-1e125a82c851"
  },
  {
   "name": "Daniel Gallegos",
   "gender": "Male",
   "team": "Home Court",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 3,
   "losses": 8,
   "pointsWon": 181,
   "totalPointsAgainst": 212,
   "mixedWins": 1,
   "mixedLosses": 5,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 27.3,
   "diff": -31,
   "ppg": 16.5,
   "leagueRank": 223,
   "rating": -2.7,
   "ratingGames": 11,
   "confidence": 67,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.7,
   "playerId": "6f9cb35b-f24c-4480-a8b4-86e6ea32f3c2"
  },
  {
   "name": "Robert Schimony",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 52,
   "wins": 14,
   "losses": 38,
   "pointsWon": 802,
   "totalPointsAgainst": 1044,
   "mixedWins": 3,
   "mixedLosses": 19,
   "genderWins": 11,
   "genderLosses": 19,
   "clutchWins": 8,
   "clutchLosses": 3,
   "winPct": 26.9,
   "diff": -242,
   "ppg": 15.4,
   "leagueRank": 172,
   "rating": -2,
   "ratingGames": 52,
   "confidence": 91,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 0.7,
   "playerId": "b85c2074-a149-4382-8563-e1ff5b5d70bc"
  },
  {
   "name": "Dipen Bhatt",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 41,
   "wins": 11,
   "losses": 30,
   "pointsWon": 710,
   "totalPointsAgainst": 809,
   "mixedWins": 7,
   "mixedLosses": 13,
   "genderWins": 4,
   "genderLosses": 17,
   "clutchWins": 5,
   "clutchLosses": 7,
   "winPct": 26.8,
   "diff": -99,
   "ppg": 17.3,
   "leagueRank": 162,
   "rating": -2.5,
   "ratingGames": 46,
   "confidence": 90,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.3,
   "playerId": "fe8af1d3-ff62-430d-90af-32794cc7b912"
  },
  {
   "name": "Kevin Wysoczynski",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 72,
   "wins": 19,
   "losses": 53,
   "pointsWon": 1239,
   "totalPointsAgainst": 1414,
   "mixedWins": 6,
   "mixedLosses": 27,
   "genderWins": 13,
   "genderLosses": 26,
   "clutchWins": 8,
   "clutchLosses": 11,
   "winPct": 26.4,
   "diff": -175,
   "ppg": 17.2,
   "leagueRank": 157,
   "rating": -1.8,
   "ratingGames": 72,
   "confidence": 93,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.1,
   "playerId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "name": "Kevin Riordan",
   "gender": "Male",
   "team": "Home Court",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 2,
   "losses": 6,
   "pointsWon": 144,
   "totalPointsAgainst": 162,
   "mixedWins": 1,
   "mixedLosses": 3,
   "genderWins": 1,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 25,
   "diff": -18,
   "ppg": 18,
   "leagueRank": 235,
   "rating": -2.9,
   "ratingGames": 8,
   "confidence": 60,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.9,
   "playerId": "7c3dc06e-3448-4274-aab2-521cb3f13b75"
  },
  {
   "name": "Stephen Conger",
   "gender": "Male",
   "team": "Jersey Devil",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 3,
   "losses": 9,
   "pointsWon": 215,
   "totalPointsAgainst": 236,
   "mixedWins": 1,
   "mixedLosses": 5,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 25,
   "diff": -21,
   "ppg": 17.9,
   "leagueRank": 224,
   "rating": -3.1,
   "ratingGames": 12,
   "confidence": 72,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -1.1,
   "playerId": "24e70ef7-b98e-459e-8a19-19a2b66a054e"
  },
  {
   "name": "Alex Mihalca",
   "gender": "Male",
   "team": "Bounce Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 2,
   "losses": 6,
   "pointsWon": 131,
   "totalPointsAgainst": 162,
   "mixedWins": 2,
   "mixedLosses": 2,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 25,
   "diff": -31,
   "ppg": 16.4,
   "leagueRank": 241,
   "rating": -2.5,
   "ratingGames": 8,
   "confidence": 63,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": 0.8,
   "playerId": "47054f48-f7f3-4a11-8a3c-03160ea588b6"
  },
  {
   "name": "Stephanie Moniz",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 2,
   "losses": 6,
   "pointsWon": 130,
   "totalPointsAgainst": 161,
   "mixedWins": 1,
   "mixedLosses": 3,
   "genderWins": 1,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 25,
   "diff": -31,
   "ppg": 16.3,
   "leagueRank": 236,
   "rating": 0.9,
   "ratingGames": 8,
   "confidence": 62,
   "strengthOfPartners": -1.7,
   "strengthOfOpponents": 1.7,
   "playerId": "5fd7e152-10cf-4669-bcf2-09a067870bf0"
  },
  {
   "name": "Jenny Chen",
   "gender": "Female",
   "team": "Home Court",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 3,
   "losses": 9,
   "pointsWon": 201,
   "totalPointsAgainst": 239,
   "mixedWins": 2,
   "mixedLosses": 2,
   "genderWins": 1,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 25,
   "diff": -38,
   "ppg": 16.8,
   "leagueRank": 220,
   "rating": -0.3,
   "ratingGames": 12,
   "confidence": 72,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 0.9,
   "playerId": "54c51642-8048-4dd1-9221-a4306301ff72"
  },
  {
   "name": "Emily Reckenbeil",
   "gender": "Female",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 2,
   "losses": 6,
   "pointsWon": 108,
   "totalPointsAgainst": 164,
   "mixedWins": 1,
   "mixedLosses": 3,
   "genderWins": 1,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 25,
   "diff": -56,
   "ppg": 13.5,
   "leagueRank": 246,
   "rating": -1.5,
   "ratingGames": 8,
   "confidence": 63,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 2,
   "playerId": "47191c01-c627-48e1-aeae-9745695957d9"
  },
  {
   "name": "Ethan Henigan",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 3,
   "losses": 10,
   "pointsWon": 237,
   "totalPointsAgainst": 264,
   "mixedWins": 1,
   "mixedLosses": 7,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 6,
   "winPct": 23.1,
   "diff": -27,
   "ppg": 18.2,
   "leagueRank": 197,
   "rating": 0.5,
   "ratingGames": 13,
   "confidence": 75,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 1.4,
   "playerId": "4a1d4e3a-07b2-4575-b80d-6d160b0c7a23"
  },
  {
   "name": "Natasha De Carvalho",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 3,
   "losses": 10,
   "pointsWon": 216,
   "totalPointsAgainst": 253,
   "mixedWins": 1,
   "mixedLosses": 7,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 23.1,
   "diff": -37,
   "ppg": 16.6,
   "leagueRank": 227,
   "rating": -1.2,
   "ratingGames": 13,
   "confidence": 74,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": -0.3,
   "playerId": "462f3a15-22ed-4fa3-b698-78678a5d6966"
  },
  {
   "name": "Sarah Ross",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 65,
   "wins": 15,
   "losses": 50,
   "pointsWon": 1105,
   "totalPointsAgainst": 1297,
   "mixedWins": 9,
   "mixedLosses": 23,
   "genderWins": 6,
   "genderLosses": 27,
   "clutchWins": 4,
   "clutchLosses": 17,
   "winPct": 23.1,
   "diff": -192,
   "ppg": 17,
   "leagueRank": 159,
   "rating": -0.5,
   "ratingGames": 65,
   "confidence": 92,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.8,
   "playerId": "261d14c5-288e-4349-a3ed-50bad4b620c1"
  },
  {
   "name": "Anushk Gupta",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 8,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 58,
   "wins": 13,
   "losses": 45,
   "pointsWon": 963,
   "totalPointsAgainst": 1171,
   "mixedWins": 4,
   "mixedLosses": 23,
   "genderWins": 9,
   "genderLosses": 22,
   "clutchWins": 5,
   "clutchLosses": 15,
   "winPct": 22.4,
   "diff": -208,
   "ppg": 16.6,
   "leagueRank": 166,
   "rating": -1.1,
   "ratingGames": 58,
   "confidence": 92,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0.9,
   "playerId": "1a851b17-0445-4807-b476-575fd261f774"
  },
  {
   "name": "Sheila Siu",
   "gender": "Female",
   "team": "Home Court",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 32,
   "wins": 7,
   "losses": 25,
   "pointsWon": 516,
   "totalPointsAgainst": 645,
   "mixedWins": 4,
   "mixedLosses": 16,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 4,
   "clutchLosses": 7,
   "winPct": 21.9,
   "diff": -129,
   "ppg": 16.1,
   "leagueRank": 176,
   "rating": -2.3,
   "ratingGames": 32,
   "confidence": 87,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.5,
   "playerId": "25879a0b-5df5-4c12-9066-4aaaf4e6cbc0"
  },
  {
   "name": "Lilie Sen",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 11,
   "pointsWon": 243,
   "totalPointsAgainst": 285,
   "mixedWins": 2,
   "mixedLosses": 5,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 21.4,
   "diff": -42,
   "ppg": 17.4,
   "leagueRank": 226,
   "rating": -1.6,
   "ratingGames": 14,
   "confidence": 75,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.1,
   "playerId": "3aa34138-1989-4d89-b656-3e0c44b23b6f"
  },
  {
   "name": "Andre Cristobal",
   "gender": "Male",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 11,
   "pointsWon": 225,
   "totalPointsAgainst": 288,
   "mixedWins": 1,
   "mixedLosses": 7,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 21.4,
   "diff": -63,
   "ppg": 16.1,
   "leagueRank": 239,
   "rating": -1.9,
   "ratingGames": 14,
   "confidence": 75,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 1.4,
   "playerId": "50d796da-0ac2-4f94-af29-212d7865f473"
  },
  {
   "name": "Noah Goding",
   "gender": "Male",
   "team": "Home Court",
   "matches": 6,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 33,
   "wins": 7,
   "losses": 26,
   "pointsWon": 578,
   "totalPointsAgainst": 654,
   "mixedWins": 3,
   "mixedLosses": 14,
   "genderWins": 4,
   "genderLosses": 12,
   "clutchWins": 3,
   "clutchLosses": 10,
   "winPct": 21.2,
   "diff": -76,
   "ppg": 17.5,
   "leagueRank": 160,
   "rating": -1.6,
   "ratingGames": 33,
   "confidence": 86,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -0.1,
   "playerId": "80138d68-a74a-4f8c-aea1-7d31e682efa8"
  },
  {
   "name": "Andrew Bernard",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 4,
   "losses": 16,
   "pointsWon": 321,
   "totalPointsAgainst": 398,
   "mixedWins": 3,
   "mixedLosses": 9,
   "genderWins": 1,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 20,
   "diff": -77,
   "ppg": 16.1,
   "leagueRank": 225,
   "rating": -2.9,
   "ratingGames": 20,
   "confidence": 80,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.3,
   "playerId": "8079e74f-c537-4e42-9590-e8d60f10ba3d"
  },
  {
   "name": "Layla Darian",
   "gender": "Female",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 3,
   "losses": 12,
   "pointsWon": 218,
   "totalPointsAgainst": 307,
   "mixedWins": 2,
   "mixedLosses": 6,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 20,
   "diff": -89,
   "ppg": 14.5,
   "leagueRank": 240,
   "rating": -1.9,
   "ratingGames": 15,
   "confidence": 76,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 1.4,
   "playerId": "77234c18-83ca-4180-8a45-181f7d347542"
  },
  {
   "name": "Zyril Carilo",
   "gender": "Male",
   "team": "Bounce Malvern",
   "matches": 4,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 30,
   "wins": 6,
   "losses": 24,
   "pointsWon": 513,
   "totalPointsAgainst": 616,
   "mixedWins": 1,
   "mixedLosses": 13,
   "genderWins": 5,
   "genderLosses": 11,
   "clutchWins": 5,
   "clutchLosses": 9,
   "winPct": 20,
   "diff": -103,
   "ppg": 17.1,
   "leagueRank": 191,
   "rating": -2.3,
   "ratingGames": 30,
   "confidence": 86,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 1.1,
   "playerId": "b4efc48a-f302-4d27-8c35-0dac1e68eec8"
  },
  {
   "name": "Julia Plein",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 9,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 57,
   "wins": 10,
   "losses": 47,
   "pointsWon": 833,
   "totalPointsAgainst": 1160,
   "mixedWins": 8,
   "mixedLosses": 25,
   "genderWins": 2,
   "genderLosses": 22,
   "clutchWins": 5,
   "clutchLosses": 8,
   "winPct": 17.5,
   "diff": -327,
   "ppg": 14.6,
   "leagueRank": 192,
   "rating": -3,
   "ratingGames": 57,
   "confidence": 92,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 0.8,
   "playerId": "f3d99274-413c-4720-9c8d-1a71f9b2e717"
  },
  {
   "name": "Erika Richards",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 10,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 66,
   "wins": 11,
   "losses": 55,
   "pointsWon": 1058,
   "totalPointsAgainst": 1340,
   "mixedWins": 6,
   "mixedLosses": 25,
   "genderWins": 5,
   "genderLosses": 30,
   "clutchWins": 5,
   "clutchLosses": 14,
   "winPct": 16.7,
   "diff": -282,
   "ppg": 16,
   "leagueRank": 182,
   "rating": -1.5,
   "ratingGames": 66,
   "confidence": 93,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.9,
   "playerId": "065e606f-3722-4434-8848-28e4d10ccabd"
  },
  {
   "name": "Kathy Behrmann",
   "gender": "Female",
   "team": "Home Court",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 3,
   "losses": 16,
   "pointsWon": 301,
   "totalPointsAgainst": 387,
   "mixedWins": 2,
   "mixedLosses": 9,
   "genderWins": 1,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 15.8,
   "diff": -86,
   "ppg": 15.8,
   "leagueRank": 229,
   "rating": -2.8,
   "ratingGames": 19,
   "confidence": 80,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.3,
   "playerId": "c6c3c899-b824-4074-b683-ad755850747a"
  },
  {
   "name": "Stefanie Sohosky",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 2,
   "losses": 11,
   "pointsWon": 219,
   "totalPointsAgainst": 269,
   "mixedWins": 0,
   "mixedLosses": 6,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 6,
   "winPct": 15.4,
   "diff": -50,
   "ppg": 16.8,
   "leagueRank": 232,
   "rating": -1.3,
   "ratingGames": 13,
   "confidence": 72,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 0.4,
   "playerId": "65aabbc7-a06a-4074-a5df-5b0938ede28a"
  },
  {
   "name": "Anthony Bradford Bisignano",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 103,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 4,
   "genderWins": 1,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 14.3,
   "diff": -42,
   "ppg": 14.7,
   "leagueRank": 248,
   "rating": -1.5,
   "ratingGames": 7,
   "confidence": 60,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 1.4,
   "playerId": "7ce7d3d1-b44b-431c-b3a5-20e153cc1777"
  },
  {
   "name": "Helen Liu",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 7,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 47,
   "wins": 6,
   "losses": 41,
   "pointsWon": 646,
   "totalPointsAgainst": 962,
   "mixedWins": 4,
   "mixedLosses": 19,
   "genderWins": 2,
   "genderLosses": 22,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 12.8,
   "diff": -316,
   "ppg": 13.7,
   "leagueRank": 203,
   "rating": -4.3,
   "ratingGames": 47,
   "confidence": 90,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.6,
   "playerId": "53cc1790-d8b9-4b64-a8b3-6e10b2eeb131"
  },
  {
   "name": "Marc Harden",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 1,
   "losses": 7,
   "pointsWon": 111,
   "totalPointsAgainst": 163,
   "mixedWins": 1,
   "mixedLosses": 3,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 12.5,
   "diff": -52,
   "ppg": 13.9,
   "leagueRank": 251,
   "rating": -1.3,
   "ratingGames": 8,
   "confidence": 62,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 2.2,
   "playerId": "55194d2f-f537-4e19-b901-86c559f25ef2"
  },
  {
   "name": "Cally Kerrigan",
   "gender": "Female",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 1,
   "losses": 7,
   "pointsWon": 112,
   "totalPointsAgainst": 166,
   "mixedWins": 0,
   "mixedLosses": 4,
   "genderWins": 1,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 12.5,
   "diff": -54,
   "ppg": 14,
   "leagueRank": 250,
   "rating": -1.9,
   "ratingGames": 8,
   "confidence": 60,
   "strengthOfPartners": -2.1,
   "strengthOfOpponents": 0.9,
   "playerId": "4c9897dc-1d71-46b0-bf05-e21d2f3efcb0"
  },
  {
   "name": "Vaughn Mcclelland",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 1,
   "losses": 7,
   "pointsWon": 111,
   "totalPointsAgainst": 166,
   "mixedWins": 1,
   "mixedLosses": 3,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 12.5,
   "diff": -55,
   "ppg": 13.9,
   "leagueRank": 252,
   "rating": -1.8,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 2.2,
   "playerId": "c33f3ff1-2c81-4630-8980-64fa03a7b102"
  },
  {
   "name": "Alyssa Tartaglia",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 11,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 73,
   "wins": 8,
   "losses": 65,
   "pointsWon": 1127,
   "totalPointsAgainst": 1498,
   "mixedWins": 4,
   "mixedLosses": 33,
   "genderWins": 4,
   "genderLosses": 32,
   "clutchWins": 2,
   "clutchLosses": 16,
   "winPct": 11,
   "diff": -371,
   "ppg": 15.4,
   "leagueRank": 193,
   "rating": -1.7,
   "ratingGames": 73,
   "confidence": 93,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 1.2,
   "playerId": "881ed39f-f9fc-4e9d-8ed3-d13d9ebc7b13"
  },
  {
   "name": "Gage Cvijic",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 1,
   "losses": 11,
   "pointsWon": 198,
   "totalPointsAgainst": 250,
   "mixedWins": 1,
   "mixedLosses": 6,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 8.3,
   "diff": -52,
   "ppg": 16.5,
   "leagueRank": 242,
   "rating": -2.7,
   "ratingGames": 12,
   "confidence": 73,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.8,
   "playerId": "4572bf15-1066-42b7-ae74-94d6175b1b96"
  },
  {
   "name": "Andrew Cooley",
   "gender": "Male",
   "team": "Home Court",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 1,
   "losses": 12,
   "pointsWon": 194,
   "totalPointsAgainst": 270,
   "mixedWins": 1,
   "mixedLosses": 6,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 7.7,
   "diff": -76,
   "ppg": 14.9,
   "leagueRank": 244,
   "rating": -1.4,
   "ratingGames": 13,
   "confidence": 73,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 1.2,
   "playerId": "4bc5dc80-f744-41e1-ab6e-a02c600abed8"
  },
  {
   "name": "Sarah Nazario",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 1,
   "losses": 12,
   "pointsWon": 189,
   "totalPointsAgainst": 267,
   "mixedWins": 1,
   "mixedLosses": 5,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 7.7,
   "diff": -78,
   "ppg": 14.5,
   "leagueRank": 247,
   "rating": -3.5,
   "ratingGames": 13,
   "confidence": 72,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0,
   "playerId": "d457bcf7-383d-4b25-a7a9-a456e5803087"
  },
  {
   "name": "Samantha Adler",
   "gender": "Female",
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
   "leagueRank": 265,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "49ef6026-5d4e-4686-801a-4a47fde8b597"
  },
  {
   "name": "Sean O'Connell",
   "gender": "Male",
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
   "leagueRank": 269,
   "rating": -4.6,
   "ratingGames": 6,
   "confidence": 58,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.4,
   "playerId": "6d9b173b-57b7-499c-9bde-9bdafd152968"
  },
  {
   "name": "Jacob Yandoli",
   "gender": "Male",
   "team": "Monroe",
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
   "leagueRank": 273,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "be9bc229-2d57-4236-a951-11a2f91a09a3"
  },
  {
   "name": "Caitlyn Moore",
   "gender": "Female",
   "team": "Home Court",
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
   "leagueRank": 268,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "905b402c-9a3e-4b59-ba3e-59f32370ad2e"
  },
  {
   "name": "Matthew Russell",
   "gender": "Male",
   "team": "ACE Moorestown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 0,
   "losses": 4,
   "pointsWon": 64,
   "totalPointsAgainst": 84,
   "mixedWins": 0,
   "mixedLosses": 3,
   "genderWins": 0,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -20,
   "ppg": 16,
   "leagueRank": 254,
   "rating": -2.5,
   "ratingGames": 4,
   "confidence": 48,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.6,
   "playerId": "a667ec5e-c910-4115-b4d2-93d2dcfacbe8"
  },
  {
   "name": "Zachery Corey",
   "gender": "Male",
   "team": "Home Court",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 0,
   "losses": 4,
   "pointsWon": 61,
   "totalPointsAgainst": 84,
   "mixedWins": 0,
   "mixedLosses": 2,
   "genderWins": 0,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -23,
   "ppg": 15.3,
   "leagueRank": 257,
   "rating": -3.5,
   "ratingGames": 4,
   "confidence": 45,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": -1.3,
   "playerId": "4cc3e75e-499c-4c58-9146-d0d46fa15f71"
  },
  {
   "name": "Alice Napolitano",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 0,
   "losses": 5,
   "pointsWon": 74,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 2,
   "genderWins": 0,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -31,
   "ppg": 14.8,
   "leagueRank": 255,
   "rating": -1.5,
   "ratingGames": 5,
   "confidence": 53,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 1.4,
   "playerId": "d56483b8-a5b8-4c1f-8437-39fcf90a5030"
  },
  {
   "name": "Gavin Malave",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 89,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 2,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -37,
   "ppg": 14.8,
   "leagueRank": 253,
   "rating": -1.8,
   "ratingGames": 6,
   "confidence": 58,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 1.4,
   "playerId": "0eb33201-72fc-4c64-897a-85c3d9d64373"
  },
  {
   "name": "Danielle Mironova",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 0,
   "losses": 5,
   "pointsWon": 64,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 3,
   "genderWins": 0,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -41,
   "ppg": 12.8,
   "leagueRank": 263,
   "rating": -4.7,
   "ratingGames": 5,
   "confidence": 53,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.6,
   "playerId": "87358255-41e8-42ed-a7bd-97cf151f43c8"
  },
  {
   "name": "Andrew Nguyen",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 122,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 4,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -46,
   "ppg": 15.3,
   "leagueRank": 256,
   "rating": -1.6,
   "ratingGames": 8,
   "confidence": 63,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 2,
   "playerId": "97048a47-d6b3-4c25-84c4-2b8d85e78b7d"
  },
  {
   "name": "Celine Lee",
   "gender": "Female",
   "team": "Monroe",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 112,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 4,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 0,
   "diff": -56,
   "ppg": 14,
   "leagueRank": 261,
   "rating": -4,
   "ratingGames": 8,
   "confidence": 64,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.4,
   "playerId": "0b160c94-cfd8-4419-be2d-d5aed19e4c96"
  },
  {
   "name": "Jaco De Waal",
   "gender": "Male",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 104,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 4,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -64,
   "ppg": 13,
   "leagueRank": 258,
   "rating": -1.8,
   "ratingGames": 8,
   "confidence": 62,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 1.9,
   "playerId": "19407a76-031d-4be3-8ed8-ba88cccdfdd3"
  },
  {
   "name": "Obege Janvier",
   "gender": "Male",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 99,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 4,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -69,
   "ppg": 12.4,
   "leagueRank": 259,
   "rating": -2.3,
   "ratingGames": 8,
   "confidence": 61,
   "strengthOfPartners": -2.5,
   "strengthOfOpponents": 1.4,
   "playerId": "50fccc8f-a4a9-490b-a7d5-eebbda35bb22"
  },
  {
   "name": "Amanda Kiszonak",
   "gender": "Female",
   "team": "Home Court",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 98,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 4,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -70,
   "ppg": 12.3,
   "leagueRank": 262,
   "rating": -4.3,
   "ratingGames": 8,
   "confidence": 63,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.8,
   "playerId": "47928aef-9cba-45da-b6cf-5c7ea9378efc"
  },
  {
   "name": "Tara Kramer",
   "gender": "Female",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 96,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 4,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -72,
   "ppg": 12,
   "leagueRank": 260,
   "rating": -3.4,
   "ratingGames": 8,
   "confidence": 62,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": 1.1,
   "playerId": "dae62b8e-5f8e-4721-8f41-3218518d1e30"
  },
  {
   "name": "Jamie Hahn",
   "gender": "Female",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 87,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 4,
   "genderWins": 0,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -81,
   "ppg": 10.9,
   "leagueRank": 264,
   "rating": -4.3,
   "ratingGames": 8,
   "confidence": 62,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": 1,
   "playerId": "17019012-f2ff-4e9a-958a-928369685b36"
  }
 ],
 "teams": [
  {
   "name": "Pickleball Kingdom Hillsborough",
   "w": 11,
   "l": 2,
   "pf": 8233,
   "pa": 7473,
   "gw": 257,
   "gl": 155,
   "diff": 760,
   "gameDiff": 102,
   "power": 1.1,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     126,
     82
    ],
    "male": [
     51,
     51
    ],
    "female": [
     80,
     22
    ]
   }
  },
  {
   "name": "Bounce Malvern",
   "w": 10,
   "l": 3,
   "pf": 8273,
   "pa": 7436,
   "gw": 260,
   "gl": 156,
   "diff": 837,
   "gameDiff": 104,
   "power": 1.4,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "South",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     132,
     76
    ],
    "male": [
     69,
     35
    ],
    "female": [
     59,
     45
    ]
   }
  },
  {
   "name": "Pickle House",
   "w": 9,
   "l": 3,
   "pf": 6897,
   "pa": 6414,
   "gw": 218,
   "gl": 134,
   "diff": 483,
   "gameDiff": 84,
   "power": 1.1,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     115,
     61
    ],
    "male": [
     41,
     47
    ],
    "female": [
     62,
     26
    ]
   }
  },
  {
   "name": "Dill Dinkers Hatboro The Factory",
   "w": 9,
   "l": 4,
   "pf": 7730,
   "pa": 7005,
   "gw": 246,
   "gl": 138,
   "diff": 725,
   "gameDiff": 108,
   "power": 1.7,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "South",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     129,
     63
    ],
    "male": [
     55,
     41
    ],
    "female": [
     62,
     34
    ]
   }
  },
  {
   "name": "Bounce Philly",
   "w": 9,
   "l": 4,
   "pf": 8053,
   "pa": 7800,
   "gw": 226,
   "gl": 190,
   "diff": 253,
   "gameDiff": 36,
   "power": 1.1,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": "South",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     108,
     100
    ],
    "male": [
     59,
     45
    ],
    "female": [
     59,
     45
    ]
   }
  },
  {
   "name": "ACE Moorestown",
   "w": 7,
   "l": 6,
   "pf": 7994,
   "pa": 7668,
   "gw": 234,
   "gl": 182,
   "diff": 326,
   "gameDiff": 52,
   "power": 1.1,
   "powerRank": 4,
   "pod": 1,
   "reportedPod": "South",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     115,
     93
    ],
    "male": [
     57,
     47
    ],
    "female": [
     62,
     42
    ]
   }
  },
  {
   "name": "Monroe",
   "w": 6,
   "l": 7,
   "pf": 8002,
   "pa": 7911,
   "gw": 219,
   "gl": 197,
   "diff": 91,
   "gameDiff": 22,
   "power": 0.4,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     112,
     96
    ],
    "male": [
     66,
     38
    ],
    "female": [
     41,
     63
    ]
   }
  },
  {
   "name": "Jersey Devil",
   "w": 6,
   "l": 7,
   "pf": 7984,
   "pa": 8047,
   "gw": 207,
   "gl": 209,
   "diff": -63,
   "gameDiff": -2,
   "power": 0.5,
   "powerRank": 5,
   "pod": 1,
   "reportedPod": "South",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     105,
     103
    ],
    "male": [
     49,
     55
    ],
    "female": [
     53,
     51
    ]
   }
  },
  {
   "name": "Flemington",
   "w": 4,
   "l": 9,
   "pf": 7485,
   "pa": 8043,
   "gw": 169,
   "gl": 243,
   "diff": -558,
   "gameDiff": -74,
   "power": -0.4,
   "powerRank": 4,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     89,
     119
    ],
    "male": [
     46,
     56
    ],
    "female": [
     34,
     68
    ]
   }
  },
  {
   "name": "Jersey Pickleball Club",
   "w": 4,
   "l": 9,
   "pf": 7426,
   "pa": 8231,
   "gw": 152,
   "gl": 264,
   "diff": -805,
   "gameDiff": -112,
   "power": -0.9,
   "powerRank": 6,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     69,
     139
    ],
    "male": [
     40,
     64
    ],
    "female": [
     43,
     61
    ]
   }
  },
  {
   "name": "Home Court",
   "w": 1,
   "l": 11,
   "pf": 6961,
   "pa": 7582,
   "gw": 133,
   "gl": 251,
   "diff": -621,
   "gameDiff": -118,
   "power": -0.5,
   "powerRank": 5,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     65,
     127
    ],
    "male": [
     36,
     60
    ],
    "female": [
     32,
     64
    ]
   }
  },
  {
   "name": "Dill Dinkers Hatboro Aces",
   "w": 1,
   "l": 12,
   "pf": 7017,
   "pa": 8445,
   "gw": 107,
   "gl": 309,
   "diff": -1428,
   "gameDiff": -202,
   "power": -1,
   "powerRank": 6,
   "pod": 1,
   "reportedPod": "South",
   "podName": "North / South",
   "fmt": {
    "mixed": [
     51,
     157
    ],
    "male": [
     37,
     67
    ],
    "female": [
     19,
     85
    ]
   }
  }
 ],
 "duos": [
  {
   "a": "Raneeta Sawhney-Rigby",
   "b": "Nathan Malhotra",
   "team": "Home Court",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 3.4,
   "avgActual": 8.7,
   "avgExpected": 0.8,
   "aId": "8ee2191e-34c1-4f6b-b366-5a1bbc5bcb36",
   "bId": "98bd685a-3161-45fc-941f-3a8c9f4849cf"
  },
  {
   "a": "Marina Cozac",
   "b": "Varun Prakash",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 3.1,
   "avgActual": 9.3,
   "avgExpected": 2.2,
   "aId": "13c8aeab-aa52-4bc2-bf23-96a2cabe4181",
   "bId": "67dbfc4f-20f7-4299-bc2f-6cc70cf747ab"
  },
  {
   "a": "Stacy Walkowitz",
   "b": "Garv Singhal",
   "team": "ACE Moorestown",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": 2.9,
   "avgActual": 5.2,
   "avgExpected": 0.4,
   "aId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205",
   "bId": "c89e87b8-33ef-49fe-81fb-59fa5b49e93a"
  },
  {
   "a": "Jennifer Sanchez",
   "b": "Hector Irizarry",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 2.6,
   "avgActual": 8,
   "avgExpected": 2,
   "aId": "061121d0-5d0a-4c01-9d8e-dced99d6d82d",
   "bId": "a50a69d0-0a8c-4241-b768-846b1591d180"
  },
  {
   "a": "William Hayes",
   "b": "Elysia Price",
   "team": "Bounce Philly",
   "n": 6,
   "w": 6,
   "l": 0,
   "synergy": 2.6,
   "avgActual": 6.3,
   "avgExpected": 1.9,
   "aId": "4dfed1a1-5375-446c-98bc-69402e70e1d5",
   "bId": "a0ca4338-b610-4630-9f41-8dfd380e1af7"
  },
  {
   "a": "Zoe Ousouljoglou",
   "b": "Camrin Cronheim",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 7,
   "w": 6,
   "l": 1,
   "synergy": 2.5,
   "avgActual": 4.3,
   "avgExpected": 0.3,
   "aId": "269fe355-d2eb-41b8-9e92-a1438aec65e3",
   "bId": "8143def5-d564-4010-8258-ccb71cd481f1"
  },
  {
   "a": "Aurora Lewis",
   "b": "Ashley Barros",
   "team": "Home Court",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 2.5,
   "avgActual": 6.7,
   "avgExpected": 0.8,
   "aId": "3fe06711-5561-47b8-ad95-382cd0bcff9a",
   "bId": "6656b9a3-3c47-4711-8609-e35c07c64771"
  },
  {
   "a": "Adrienne Butrymowicz",
   "b": "Eva Danieli",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 2.5,
   "avgActual": 4.8,
   "avgExpected": -0.2,
   "aId": "279df046-e022-4adf-a5ea-4072a29d9622",
   "bId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae"
  },
  {
   "a": "Jenna Irwin",
   "b": "Meghan Mediratta",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 7,
   "w": 7,
   "l": 0,
   "synergy": 2.3,
   "avgActual": 10.1,
   "avgExpected": 6.5,
   "aId": "85e52e3b-5238-4583-8d1a-cc57f8218ef6",
   "bId": "abc80b43-6769-4254-ae9a-b4b63b06de1d"
  },
  {
   "a": "Shreyas Pani",
   "b": "Morgan Fishman",
   "team": "Monroe",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 2.2,
   "avgActual": 3.4,
   "avgExpected": -0.6,
   "aId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5",
   "bId": "5ccee070-0af8-4363-9ddb-6ce8ebce098f"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Alex Abad",
   "team": "Bounce Philly",
   "n": 15,
   "w": 11,
   "l": 4,
   "synergy": 2.2,
   "avgActual": 4.9,
   "avgExpected": 2.1,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "bc881ebc-7a42-43be-b1b2-9c29c59a4132"
  },
  {
   "a": "Aurora Lewis",
   "b": "Noah Goding",
   "team": "Home Court",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 2.2,
   "avgActual": 6.3,
   "avgExpected": 1.2,
   "aId": "3fe06711-5561-47b8-ad95-382cd0bcff9a",
   "bId": "80138d68-a74a-4f8c-aea1-7d31e682efa8"
  },
  {
   "a": "Tin Wai Kwan",
   "b": "Zach Hizer",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 2.1,
   "avgActual": 5.3,
   "avgExpected": 0.5,
   "aId": "22fe1980-7ef9-4026-8c76-a39534431c6b",
   "bId": "b5e576e1-d16d-4c9d-ab28-2e1b1e66487b"
  },
  {
   "a": "Elliot Stevens",
   "b": "Aidan Jackson",
   "team": "Home Court",
   "n": 9,
   "w": 7,
   "l": 2,
   "synergy": 2.1,
   "avgActual": 2.4,
   "avgExpected": -0.7,
   "aId": "3c27afe7-2382-44c1-a50d-cf7326aa325a",
   "bId": "c821be96-b764-46ad-85a2-8927711684c5"
  },
  {
   "a": "Steven Fernandez",
   "b": "Dylan Ashbach",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 9,
   "w": 7,
   "l": 2,
   "synergy": 2.1,
   "avgActual": 3.9,
   "avgExpected": 0.9,
   "aId": "7a9bc90f-45eb-410a-a56b-a1b7c9a8145c",
   "bId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "a": "Marina Cozac",
   "b": "Andrew Wakefield",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 2,
   "avgActual": 9,
   "avgExpected": 4.3,
   "aId": "13c8aeab-aa52-4bc2-bf23-96a2cabe4181",
   "bId": "5f429a7f-18c6-49e3-a804-6aa2a930f09c"
  },
  {
   "a": "Taylor Hartman",
   "b": "Chris Damato",
   "team": "Pickle House",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 2,
   "avgActual": 2,
   "avgExpected": -1.2,
   "aId": "3bf2f55b-b253-4d2a-b1b9-d5953ef1b8ec",
   "bId": "445e89c8-a23c-440c-bd3c-7eab366bdd85"
  },
  {
   "a": "Anita Buggins",
   "b": "Nathan Law",
   "team": "ACE Moorestown",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 2,
   "avgActual": 3.1,
   "avgExpected": 0,
   "aId": "2ea90a18-1ef3-4ade-a855-2a3fd178abd7",
   "bId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a"
  },
  {
   "a": "Sebastian Ferrer",
   "b": "Matt Schall",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 2,
   "avgActual": 2.7,
   "avgExpected": -2,
   "aId": "5c354e5d-09ba-4d09-a8c4-76e0fb7eb78a",
   "bId": "aa0d9944-a9d3-46d5-8650-54e894adfeb2"
  },
  {
   "a": "Kaylyn Swankoski",
   "b": "Dylan Ashbach",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 20,
   "w": 17,
   "l": 3,
   "synergy": 2,
   "avgActual": 6.5,
   "avgExpected": 4,
   "aId": "72949bef-7cab-4942-ab45-e5203024a8d5",
   "bId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "a": "Matthew Matro",
   "b": "Rachel Berger",
   "team": "Jersey Devil",
   "n": 8,
   "w": 6,
   "l": 2,
   "synergy": 2,
   "avgActual": 2,
   "avgExpected": -0.9,
   "aId": "7b2e1bed-f387-48de-a028-bdde357bb3af",
   "bId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3"
  },
  {
   "a": "Matthew Chen",
   "b": "Caleb Perry-Abner",
   "team": "Jersey Devil",
   "n": 5,
   "w": 5,
   "l": 0,
   "synergy": 2,
   "avgActual": 3.8,
   "avgExpected": 0.3,
   "aId": "68e9ac74-5119-4dbb-8503-72bcdbade183",
   "bId": "c25e04ae-a9bf-4943-858d-5b7a94261e43"
  },
  {
   "a": "James Cannizzaro",
   "b": "Meghan Mediratta",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 2,
   "avgActual": 3.8,
   "avgExpected": -0.3,
   "aId": "9f2987f3-a389-4d47-9dcd-e619d94cbc18",
   "bId": "abc80b43-6769-4254-ae9a-b4b63b06de1d"
  },
  {
   "a": "Ally Yan",
   "b": "Amy Yan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 13,
   "w": 13,
   "l": 0,
   "synergy": 2,
   "avgActual": 8.6,
   "avgExpected": 5.9,
   "aId": "c4eafe22-4dce-47af-978a-5e4bd5afa11a",
   "bId": "e121745d-7833-45f1-965b-67653bd4751e"
  },
  {
   "a": "Michelle Quach",
   "b": "Matthew Matro",
   "team": "Jersey Devil",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.9,
   "avgActual": 6,
   "avgExpected": 1.6,
   "aId": "5f0dcbe9-bb0e-496d-99d2-06f01ff2c77b",
   "bId": "7b2e1bed-f387-48de-a028-bdde357bb3af"
  },
  {
   "a": "Caleb Perry-Abner",
   "b": "Tyler Arsenault",
   "team": "Jersey Devil",
   "n": 11,
   "w": 8,
   "l": 3,
   "synergy": 1.9,
   "avgActual": 2.7,
   "avgExpected": 0.2,
   "aId": "c25e04ae-a9bf-4943-858d-5b7a94261e43",
   "bId": "e76d2d63-f7dc-40e7-aca2-d9b3aecf4d3e"
  },
  {
   "a": "Krysti Maronski-Neufeldt",
   "b": "Damien Stahl",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.9,
   "avgActual": 4,
   "avgExpected": -0.4,
   "aId": "29a7f562-a596-421f-a62d-33409169805d",
   "bId": "45d2cd6f-4816-46b2-8e17-fab766cdb87e"
  },
  {
   "a": "Lauren Mercado",
   "b": "Maeve Mcgowan",
   "team": "Jersey Devil",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.9,
   "avgActual": 1.8,
   "avgExpected": -2,
   "aId": "0aa554f3-0eca-4f2d-b3d9-b277406a7435",
   "bId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c"
  },
  {
   "a": "Maanav Shah",
   "b": "Sophia Kaufmann",
   "team": "Monroe",
   "n": 7,
   "w": 7,
   "l": 0,
   "synergy": 1.8,
   "avgActual": 6,
   "avgExpected": 3.2,
   "aId": "0a1270b0-26f6-4328-85bc-bf3f329a746e",
   "bId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e"
  },
  {
   "a": "Johny Mario",
   "b": "Michaela Pierznik",
   "team": "Jersey Devil",
   "n": 11,
   "w": 9,
   "l": 2,
   "synergy": 1.8,
   "avgActual": 3.6,
   "avgExpected": 1.2,
   "aId": "831c9fae-38c6-4961-8664-634087f5f2f9",
   "bId": "c885c4ae-2685-4fc8-9b35-40cf9f465915"
  },
  {
   "a": "Arianna Haresign",
   "b": "Michelle Quach",
   "team": "Jersey Devil",
   "n": 11,
   "w": 9,
   "l": 2,
   "synergy": 1.8,
   "avgActual": 4.5,
   "avgExpected": 2.1,
   "aId": "556f84fc-4f7c-4199-a104-6e906d71605c",
   "bId": "5f0dcbe9-bb0e-496d-99d2-06f01ff2c77b"
  },
  {
   "a": "Julia Sternberg",
   "b": "Dustin Rabinowitz",
   "team": "Bounce Philly",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.8,
   "avgActual": 7.7,
   "avgExpected": 3.4,
   "aId": "ccd8a76f-df3a-4ab9-97b6-bae0f860a431",
   "bId": "d23839c0-334b-4423-9305-0c6281523d5d"
  },
  {
   "a": "Damien Stahl",
   "b": "Stacy Walkowitz",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 1.8,
   "avgActual": 2.7,
   "avgExpected": -1.5,
   "aId": "45d2cd6f-4816-46b2-8e17-fab766cdb87e",
   "bId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205"
  },
  {
   "a": "Susan Ackley",
   "b": "Suzi Battison",
   "team": "Flemington",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.7,
   "avgActual": 3,
   "avgExpected": -0.3,
   "aId": "07a0e948-6308-4920-a6a8-1d5945552ecb",
   "bId": "40579892-d9bf-4d1d-9417-5830d5d45093"
  },
  {
   "a": "Yuki Kim",
   "b": "Sarah Kline",
   "team": "Bounce Malvern",
   "n": 14,
   "w": 11,
   "l": 3,
   "synergy": 1.7,
   "avgActual": 3.6,
   "avgExpected": 1.3,
   "aId": "afec0287-b62d-4aaf-977f-afb96aed0e17",
   "bId": "b122f262-f81d-4fb2-9f11-c473d18a4260"
  },
  {
   "a": "Michael Li",
   "b": "Dipen Bhatt",
   "team": "Pickle House",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.7,
   "avgActual": 2.7,
   "avgExpected": -1.4,
   "aId": "dc81629b-4ff7-45c4-b38e-b3b836bc0769",
   "bId": "fe8af1d3-ff62-430d-90af-32794cc7b912"
  },
  {
   "a": "Zoe Ousouljoglou",
   "b": "Chris Long",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 8,
   "w": 8,
   "l": 0,
   "synergy": 1.7,
   "avgActual": 5.9,
   "avgExpected": 3.3,
   "aId": "269fe355-d2eb-41b8-9e92-a1438aec65e3",
   "bId": "f7f6ce2d-1cbb-45f9-ad8f-e42b89b99554"
  },
  {
   "a": "Lou Frignito",
   "b": "Sarah Kline",
   "team": "Bounce Malvern",
   "n": 12,
   "w": 9,
   "l": 3,
   "synergy": 1.7,
   "avgActual": 4.8,
   "avgExpected": 2.6,
   "aId": "1afca308-dca6-4828-946a-0ca6ad1b0c44",
   "bId": "b122f262-f81d-4fb2-9f11-c473d18a4260"
  },
  {
   "a": "Kara Infante",
   "b": "Aurora Lewis",
   "team": "Home Court",
   "n": 8,
   "w": 6,
   "l": 2,
   "synergy": 1.7,
   "avgActual": 2.1,
   "avgExpected": -0.4,
   "aId": "06edda3d-3a1f-4010-86fa-8ac767cd7079",
   "bId": "3fe06711-5561-47b8-ad95-382cd0bcff9a"
  },
  {
   "a": "Natasha De Carvalho",
   "b": "Joey Angelson",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.7,
   "avgActual": 1.3,
   "avgExpected": -2.5,
   "aId": "462f3a15-22ed-4fa3-b698-78678a5d6966",
   "bId": "6035850e-af27-40db-bb81-f5787f344871"
  },
  {
   "a": "Garv Singhal",
   "b": "Manny Lai",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.7,
   "avgActual": 3.7,
   "avgExpected": -0.2,
   "aId": "c89e87b8-33ef-49fe-81fb-59fa5b49e93a",
   "bId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "a": "Vladyslav Dubinin",
   "b": "Kevin Wysoczynski",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.7,
   "avgActual": 2,
   "avgExpected": -2,
   "aId": "95d56ea3-7923-4cdd-9946-05a9b7f6634c",
   "bId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "a": "Thomas Connolly",
   "b": "Ross Switkes",
   "team": "Flemington",
   "n": 12,
   "w": 7,
   "l": 5,
   "synergy": 1.6,
   "avgActual": 2.3,
   "avgExpected": 0.2,
   "aId": "6c1ed6bb-aa5e-4947-9656-f43e51a791c3",
   "bId": "eb9d0f6d-f22b-4928-9f8e-1641ed6a946b"
  },
  {
   "a": "Ken Velarde",
   "b": "Daniel Gallegos",
   "team": "Home Court",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.6,
   "avgActual": 4,
   "avgExpected": 0.3,
   "aId": "25aa47d0-76b8-48be-a5be-b1d33b423e82",
   "bId": "6f9cb35b-f24c-4480-a8b4-86e6ea32f3c2"
  },
  {
   "a": "Amalia Ditrapani",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.6,
   "avgActual": 5.3,
   "avgExpected": 2.2,
   "aId": "32ac3308-4ddd-496b-8942-ca2422322c06",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Sarah Ross",
   "b": "Julia Plein",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 1.6,
   "avgActual": -2,
   "avgExpected": -5.1,
   "aId": "261d14c5-288e-4349-a3ed-50bad4b620c1",
   "bId": "f3d99274-413c-4720-9c8d-1a71f9b2e717"
  },
  {
   "a": "Maeve Mcgowan",
   "b": "Zach Bowe",
   "team": "Jersey Devil",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 1.6,
   "avgActual": 1.9,
   "avgExpected": -0.7,
   "aId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c",
   "bId": "eebadc3a-5763-4612-9232-d3a98ea188d6"
  },
  {
   "a": "Mickey Cook",
   "b": "Yoyo Shen",
   "team": "Pickle House",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 1.6,
   "avgActual": 4.5,
   "avgExpected": 1.9,
   "aId": "3babc519-f395-4ef7-8f6f-b38d25c139d0",
   "bId": "9d47a1aa-c44c-4ddd-8953-dc40f79b1016"
  },
  {
   "a": "Anita Buggins",
   "b": "Shelah Wallace",
   "team": "ACE Moorestown",
   "n": 9,
   "w": 7,
   "l": 2,
   "synergy": 1.6,
   "avgActual": 3.2,
   "avgExpected": 1,
   "aId": "2ea90a18-1ef3-4ade-a855-2a3fd178abd7",
   "bId": "fa519fb1-87ca-4a7b-9265-4aba9807929f"
  },
  {
   "a": "Nick Meale",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.6,
   "avgActual": 10,
   "avgExpected": 6.3,
   "aId": "ec0bad09-8256-49b3-ae86-3add22dd995f",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Amanda Kahriman",
   "b": "Eric Lin",
   "team": "Monroe",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.6,
   "avgActual": 1.7,
   "avgExpected": -2.1,
   "aId": "2138af89-34bc-4ee2-9955-ff16f0997031",
   "bId": "4ce1c715-b187-47c5-b6dc-d079f802499d"
  },
  {
   "a": "Jonah Fliegelman",
   "b": "Conor Landrigan",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.6,
   "avgActual": 5.7,
   "avgExpected": 2,
   "aId": "1070bcd5-fdff-4adc-8d03-460a208fe4e8",
   "bId": "931df78f-b759-497d-ba8d-be7d3f41f668"
  },
  {
   "a": "Eva Danieli",
   "b": "Margaret Robb",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.6,
   "avgActual": 3.3,
   "avgExpected": 0,
   "aId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae",
   "bId": "9bd69558-b2d9-4f5a-9cc1-177713707ab7"
  },
  {
   "a": "Paula Ro",
   "b": "Sidd Pathare",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 6,
   "l": 0,
   "synergy": 1.5,
   "avgActual": 5.5,
   "avgExpected": 3,
   "aId": "3cf3093b-1667-4242-9ad5-1d72fc5d24f8",
   "bId": "a73f249d-c1c9-4516-bc79-e9732581f098"
  },
  {
   "a": "Chris Tabeling",
   "b": "Nick Meale",
   "team": "Bounce Malvern",
   "n": 22,
   "w": 18,
   "l": 4,
   "synergy": 1.5,
   "avgActual": 4.2,
   "avgExpected": 2.4,
   "aId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76",
   "bId": "ec0bad09-8256-49b3-ae86-3add22dd995f"
  },
  {
   "a": "Shashank Kamdar",
   "b": "Teresa Wang",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.5,
   "avgActual": 6.3,
   "avgExpected": 2.8,
   "aId": "56db4b56-6166-437f-8ece-26576b7042e5",
   "bId": "741de6b9-5fe7-49aa-9c55-5ff4050bb7a1"
  },
  {
   "a": "Catherine Stewart",
   "b": "Kevin Wysoczynski",
   "team": "Jersey Pickleball Club",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 1.5,
   "avgActual": 2,
   "avgExpected": -0.8,
   "aId": "112622af-3d12-4dba-ad36-7601c8e6021c",
   "bId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "a": "Kathleen Dougherty",
   "b": "Alexander Tong",
   "team": "Bounce Philly",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.5,
   "avgActual": 2,
   "avgExpected": -1.4,
   "aId": "c929f42d-6fd4-4034-888e-ad456cda3063",
   "bId": "d8d64dde-4ffb-4c49-aaa6-537b09c9c8d5"
  },
  {
   "a": "Zachary Lessner",
   "b": "Charlotte Healey",
   "team": "Bounce Philly",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 1.5,
   "avgActual": 0.4,
   "avgExpected": -2.3,
   "aId": "2ce5ebef-8079-4871-8d2e-b34988abbaad",
   "bId": "bbaf3def-a87b-4537-8701-4f5ae0108b1f"
  },
  {
   "a": "Allison Tarnoff",
   "b": "Hannah Nussbaum",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1.5,
   "avgActual": 3.4,
   "avgExpected": 0.7,
   "aId": "001bf0ea-f8b1-402f-ab07-88ed85b2b510",
   "bId": "84b7c449-501c-438d-a3eb-ee67cc92fa0e"
  },
  {
   "a": "Simon Rosenwasser",
   "b": "Natasha De Carvalho",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 1.5,
   "avgActual": 1.7,
   "avgExpected": -1.8,
   "aId": "369dca37-2d15-4559-96d1-26a78df236a1",
   "bId": "462f3a15-22ed-4fa3-b698-78678a5d6966"
  },
  {
   "a": "Ariana Rizvani",
   "b": "Ken Velarde",
   "team": "Home Court",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 1.5,
   "avgActual": 0.5,
   "avgExpected": -2.1,
   "aId": "1c7e9745-06f1-4486-9b14-5f4205128867",
   "bId": "25aa47d0-76b8-48be-a5be-b1d33b423e82"
  },
  {
   "a": "Rachel Alfano",
   "b": "Dustin Rabinowitz",
   "team": "Bounce Philly",
   "n": 9,
   "w": 8,
   "l": 1,
   "synergy": 1.5,
   "avgActual": 4.2,
   "avgExpected": 2,
   "aId": "ce7aca89-06ac-4cd9-8944-a482216ffd58",
   "bId": "d23839c0-334b-4423-9305-0c6281523d5d"
  },
  {
   "a": "Anisha Malhotra",
   "b": "Meghan Mediratta",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.5,
   "avgActual": 7,
   "avgExpected": 3.5,
   "aId": "2aa8b268-8c06-4453-9706-048009bf6af3",
   "bId": "abc80b43-6769-4254-ae9a-b4b63b06de1d"
  },
  {
   "a": "Maanav Shah",
   "b": "Sara Synn",
   "team": "Monroe",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 1.4,
   "avgActual": 3.7,
   "avgExpected": 1.4,
   "aId": "0a1270b0-26f6-4328-85bc-bf3f329a746e",
   "bId": "37acfc18-a8d1-4ea0-8c21-0d830c9f4f90"
  },
  {
   "a": "Nathan Malhotra",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 8,
   "w": 6,
   "l": 2,
   "synergy": 1.4,
   "avgActual": 3.9,
   "avgExpected": 1.7,
   "aId": "98bd685a-3161-45fc-941f-3a8c9f4849cf",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Krysti Maronski-Neufeldt",
   "b": "Annemarie Mccartney",
   "team": "ACE Moorestown",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": 1.4,
   "avgActual": 3.8,
   "avgExpected": 1.6,
   "aId": "29a7f562-a596-421f-a62d-33409169805d",
   "bId": "d08d78db-7d20-4dc2-a37b-41841c4624fd"
  },
  {
   "a": "Kelly Arvidson",
   "b": "Christine Ferraez",
   "team": "Flemington",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.4,
   "avgActual": 3.5,
   "avgExpected": 0.7,
   "aId": "c053f5d6-16e1-4847-b27b-49fe41f367c6",
   "bId": "ffe0a04b-eb97-4dda-8bc0-0ebe0fd1089e"
  },
  {
   "a": "Robbie Oddy",
   "b": "Melissa Dardani",
   "team": "Flemington",
   "n": 10,
   "w": 6,
   "l": 4,
   "synergy": 1.3,
   "avgActual": 1.5,
   "avgExpected": -0.3,
   "aId": "cc1d39e6-1550-41b8-bb47-4118be5f9ba6",
   "bId": "ef423f8a-5c2c-4a12-9f37-b41ff6d6c530"
  },
  {
   "a": "Zachary Lessner",
   "b": "Mark Kilimnik",
   "team": "Bounce Philly",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 3.8,
   "avgExpected": 1.5,
   "aId": "2ce5ebef-8079-4871-8d2e-b34988abbaad",
   "bId": "d6c15f91-4cc9-4612-8ec3-8f4ebd4e0cc1"
  },
  {
   "a": "William Hayes",
   "b": "Alexander Tong",
   "team": "Bounce Philly",
   "n": 9,
   "w": 7,
   "l": 2,
   "synergy": 1.3,
   "avgActual": 3.2,
   "avgExpected": 1.4,
   "aId": "4dfed1a1-5375-446c-98bc-69402e70e1d5",
   "bId": "d8d64dde-4ffb-4c49-aaa6-537b09c9c8d5"
  },
  {
   "a": "Anthony Ursino",
   "b": "Eric Lin",
   "team": "Monroe",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": 1.3,
   "avgActual": 2.7,
   "avgExpected": 0.7,
   "aId": "1406ff1f-3597-4128-a629-7dfd1dfe1323",
   "bId": "4ce1c715-b187-47c5-b6dc-d079f802499d"
  },
  {
   "a": "Amanda Kahriman",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 3.2,
   "avgExpected": 0.9,
   "aId": "2138af89-34bc-4ee2-9955-ff16f0997031",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Kenoa Tio",
   "b": "Cristi Landrigan",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 4.8,
   "avgExpected": 2.5,
   "aId": "10e9980e-34bf-43ea-b246-3280bca79efb",
   "bId": "1be028eb-1b92-4961-b508-fa0879c78017"
  },
  {
   "a": "Lou Frignito",
   "b": "Megan Harvey",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 7,
   "avgExpected": 4,
   "aId": "1afca308-dca6-4828-946a-0ca6ad1b0c44",
   "bId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161"
  },
  {
   "a": "Dustin Rabinowitz",
   "b": "Ashwin Korde",
   "team": "Bounce Philly",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 2,
   "avgExpected": -1.1,
   "aId": "d23839c0-334b-4423-9305-0c6281523d5d",
   "bId": "f9f521ee-5f27-4f61-b4e0-4e0b9ad09aee"
  },
  {
   "a": "Vince Ha",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.3,
   "avgActual": 5.3,
   "avgExpected": 2.7,
   "aId": "e8ff72be-37a6-464e-8e88-bfb034ffcd9d",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Shreyas Pani",
   "b": "Sophia Kaufmann",
   "team": "Monroe",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 1.2,
   "avgActual": 3.4,
   "avgExpected": 1.2,
   "aId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5",
   "bId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e"
  },
  {
   "a": "Megan Harvey",
   "b": "Shashank Kamdar",
   "team": "Bounce Malvern",
   "n": 7,
   "w": 3,
   "l": 4,
   "synergy": 1.2,
   "avgActual": 1.9,
   "avgExpected": 0,
   "aId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161",
   "bId": "56db4b56-6166-437f-8ece-26576b7042e5"
  },
  {
   "a": "Sebastian Ferrer",
   "b": "Joey Angelson",
   "team": "Jersey Pickleball Club",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 1.2,
   "avgActual": 2.4,
   "avgExpected": 0.2,
   "aId": "5c354e5d-09ba-4d09-a8c4-76e0fb7eb78a",
   "bId": "6035850e-af27-40db-bb81-f5787f344871"
  },
  {
   "a": "Zachary Lessner",
   "b": "Bruno Casino",
   "team": "Bounce Philly",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 1.2,
   "avgActual": 2.3,
   "avgExpected": 0.4,
   "aId": "2ce5ebef-8079-4871-8d2e-b34988abbaad",
   "bId": "d195dff9-7f38-402c-8164-44640f89c3fa"
  },
  {
   "a": "Arianna Haresign",
   "b": "Tyler Arsenault",
   "team": "Jersey Devil",
   "n": 18,
   "w": 15,
   "l": 3,
   "synergy": 1.2,
   "avgActual": 3.8,
   "avgExpected": 2.3,
   "aId": "556f84fc-4f7c-4199-a104-6e906d71605c",
   "bId": "e76d2d63-f7dc-40e7-aca2-d9b3aecf4d3e"
  },
  {
   "a": "Matthew Chen",
   "b": "Johny Mario",
   "team": "Jersey Devil",
   "n": 10,
   "w": 5,
   "l": 5,
   "synergy": 1.2,
   "avgActual": -0.6,
   "avgExpected": -2.3,
   "aId": "68e9ac74-5119-4dbb-8503-72bcdbade183",
   "bId": "831c9fae-38c6-4961-8664-634087f5f2f9"
  },
  {
   "a": "Ali Husain",
   "b": "Shreyas Pani",
   "team": "Monroe",
   "n": 8,
   "w": 5,
   "l": 3,
   "synergy": 1.2,
   "avgActual": 2.5,
   "avgExpected": 0.7,
   "aId": "09d614ca-a9b2-44b6-a402-51046c6883af",
   "bId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5"
  },
  {
   "a": "Megan Harvey",
   "b": "Yuki Kim",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.2,
   "avgActual": 8,
   "avgExpected": 5.1,
   "aId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161",
   "bId": "afec0287-b62d-4aaf-977f-afb96aed0e17"
  },
  {
   "a": "Catherine Stewart",
   "b": "Tom Laiso",
   "team": "Jersey Pickleball Club",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": 1.2,
   "avgActual": 1.2,
   "avgExpected": -0.7,
   "aId": "112622af-3d12-4dba-ad36-7601c8e6021c",
   "bId": "13918154-3673-4dae-946a-2c2d4ac8863f"
  },
  {
   "a": "Dustin Rabinowitz",
   "b": "Alexander Tong",
   "team": "Bounce Philly",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1.2,
   "avgActual": 5.6,
   "avgExpected": 3.5,
   "aId": "d23839c0-334b-4423-9305-0c6281523d5d",
   "bId": "d8d64dde-4ffb-4c49-aaa6-537b09c9c8d5"
  },
  {
   "a": "James Cannizzaro",
   "b": "Amy Yan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 1.2,
   "avgActual": 6.2,
   "avgExpected": 4.2,
   "aId": "9f2987f3-a389-4d47-9dcd-e619d94cbc18",
   "bId": "e121745d-7833-45f1-965b-67653bd4751e"
  },
  {
   "a": "Angela Luo",
   "b": "Richa Shah",
   "team": "Monroe",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 1.1,
   "avgActual": -0.3,
   "avgExpected": -2.9,
   "aId": "0cb538a5-0d5d-47a7-b854-38394ac9652f",
   "bId": "6b80047c-ca16-4506-a2a4-ed894dc0c37f"
  },
  {
   "a": "Yoyo Shen",
   "b": "Michael Li",
   "team": "Pickle House",
   "n": 17,
   "w": 15,
   "l": 2,
   "synergy": 1.1,
   "avgActual": 5.1,
   "avgExpected": 3.6,
   "aId": "9d47a1aa-c44c-4ddd-8953-dc40f79b1016",
   "bId": "dc81629b-4ff7-45c4-b38e-b3b836bc0769"
  },
  {
   "a": "Patrick Ryan",
   "b": "Kelly Arvidson",
   "team": "Flemington",
   "n": 19,
   "w": 9,
   "l": 10,
   "synergy": 1.1,
   "avgActual": -0.2,
   "avgExpected": -1.6,
   "aId": "8344fbda-35c2-4ce0-94ad-158090d2d5ba",
   "bId": "c053f5d6-16e1-4847-b27b-49fe41f367c6"
  },
  {
   "a": "Robbie Oddy",
   "b": "Aimee Castellano",
   "team": "Flemington",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 1.1,
   "avgActual": 1,
   "avgExpected": -0.8,
   "aId": "cc1d39e6-1550-41b8-bb47-4118be5f9ba6",
   "bId": "e76985fb-efd1-4180-a340-e4f36abbc8b4"
  },
  {
   "a": "Zach Hollmann",
   "b": "Michael Li",
   "team": "Pickle House",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 1.1,
   "avgActual": 4.8,
   "avgExpected": 3.1,
   "aId": "8aef2d8a-0bd4-45df-b5d1-1a120a81ef0f",
   "bId": "dc81629b-4ff7-45c4-b38e-b3b836bc0769"
  },
  {
   "a": "Danielle Bernero",
   "b": "Caleb Perry-Abner",
   "team": "Jersey Devil",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.1,
   "avgActual": 0,
   "avgExpected": -2.1,
   "aId": "317f260e-551b-4f91-ab92-71440e5f05be",
   "bId": "c25e04ae-a9bf-4943-858d-5b7a94261e43"
  },
  {
   "a": "Ryan Rosen",
   "b": "William Lee",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": 1.1,
   "avgActual": 0.6,
   "avgExpected": -1,
   "aId": "97f2b250-2030-4296-be61-63cffb17043b",
   "bId": "9e264c96-36cf-45a9-90ad-1e125a82c851"
  },
  {
   "a": "Tin Wai Kwan",
   "b": "Joey Angelson",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.1,
   "avgActual": 2.3,
   "avgExpected": -0.3,
   "aId": "22fe1980-7ef9-4026-8c76-a39534431c6b",
   "bId": "6035850e-af27-40db-bb81-f5787f344871"
  },
  {
   "a": "Anthony Ursino",
   "b": "Amanda Kahriman",
   "team": "Monroe",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 1.1,
   "avgActual": -0.2,
   "avgExpected": -2.1,
   "aId": "1406ff1f-3597-4128-a629-7dfd1dfe1323",
   "bId": "2138af89-34bc-4ee2-9955-ff16f0997031"
  },
  {
   "a": "Kara Infante",
   "b": "Ken Velarde",
   "team": "Home Court",
   "n": 11,
   "w": 5,
   "l": 6,
   "synergy": 1.1,
   "avgActual": -0.3,
   "avgExpected": -1.8,
   "aId": "06edda3d-3a1f-4010-86fa-8ac767cd7079",
   "bId": "25aa47d0-76b8-48be-a5be-b1d33b423e82"
  },
  {
   "a": "Kenoa Tio",
   "b": "Hannah Nussbaum",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1.1,
   "avgActual": 2.4,
   "avgExpected": 0.4,
   "aId": "10e9980e-34bf-43ea-b246-3280bca79efb",
   "bId": "84b7c449-501c-438d-a3eb-ee67cc92fa0e"
  },
  {
   "a": "Jase Volz",
   "b": "Ben Mead",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.1,
   "avgActual": 3.3,
   "avgExpected": 0.8,
   "aId": "66f782cc-bcee-4ebf-849a-649a37bf8a8d",
   "bId": "7858dda8-168b-4a84-8d5d-7a6571e9313a"
  },
  {
   "a": "Hector Irizarry",
   "b": "Shelah Wallace",
   "team": "ACE Moorestown",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1.1,
   "avgActual": 1.6,
   "avgExpected": -0.3,
   "aId": "a50a69d0-0a8c-4241-b768-846b1591d180",
   "bId": "fa519fb1-87ca-4a7b-9265-4aba9807929f"
  },
  {
   "a": "Joel Phillips",
   "b": "Robert Schimony",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 1.1,
   "avgActual": -2,
   "avgExpected": -4.5,
   "aId": "8f292eb8-a014-4618-9c0e-114c26463233",
   "bId": "b85c2074-a149-4382-8563-e1ff5b5d70bc"
  },
  {
   "a": "Adrienne Butrymowicz",
   "b": "Margaret Robb",
   "team": "Jersey Pickleball Club",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 1.1,
   "avgActual": 2.2,
   "avgExpected": 0.3,
   "aId": "279df046-e022-4adf-a5ea-4072a29d9622",
   "bId": "9bd69558-b2d9-4f5a-9cc1-177713707ab7"
  },
  {
   "a": "Molly Mae Almora",
   "b": "Margaret Robb",
   "team": "Jersey Pickleball Club",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1.1,
   "avgActual": 2.6,
   "avgExpected": 0.7,
   "aId": "8be66311-db78-4041-ae94-42ca6f53d77d",
   "bId": "9bd69558-b2d9-4f5a-9cc1-177713707ab7"
  },
  {
   "a": "Suzi Battison",
   "b": "Melissa Dardani",
   "team": "Flemington",
   "n": 8,
   "w": 5,
   "l": 3,
   "synergy": 1,
   "avgActual": 1.9,
   "avgExpected": 0.4,
   "aId": "40579892-d9bf-4d1d-9417-5830d5d45093",
   "bId": "ef423f8a-5c2c-4a12-9f37-b41ff6d6c530"
  },
  {
   "a": "Thomas Connolly",
   "b": "Robbie Oddy",
   "team": "Flemington",
   "n": 19,
   "w": 9,
   "l": 10,
   "synergy": 1,
   "avgActual": 0.4,
   "avgExpected": -0.8,
   "aId": "6c1ed6bb-aa5e-4947-9656-f43e51a791c3",
   "bId": "cc1d39e6-1550-41b8-bb47-4118be5f9ba6"
  },
  {
   "a": "Patrick Ryan",
   "b": "Ross Switkes",
   "team": "Flemington",
   "n": 22,
   "w": 15,
   "l": 7,
   "synergy": 1,
   "avgActual": 2.5,
   "avgExpected": 1.3,
   "aId": "8344fbda-35c2-4ce0-94ad-158090d2d5ba",
   "bId": "eb9d0f6d-f22b-4928-9f8e-1641ed6a946b"
  },
  {
   "a": "Ryan Rosen",
   "b": "Robert Schimony",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 1,
   "avgActual": -0.7,
   "avgExpected": -2.7,
   "aId": "97f2b250-2030-4296-be61-63cffb17043b",
   "bId": "b85c2074-a149-4382-8563-e1ff5b5d70bc"
  },
  {
   "a": "Erika Richards",
   "b": "Claudya Elefante",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 9,
   "w": 3,
   "l": 6,
   "synergy": 1,
   "avgActual": -1.7,
   "avgExpected": -3.1,
   "aId": "065e606f-3722-4434-8848-28e4d10ccabd",
   "bId": "c6a7f237-8e09-45e4-b34e-d179e46b61b1"
  },
  {
   "a": "Ariana Rizvani",
   "b": "Aidan Jackson",
   "team": "Home Court",
   "n": 15,
   "w": 8,
   "l": 7,
   "synergy": 1,
   "avgActual": 0.5,
   "avgExpected": -0.7,
   "aId": "1c7e9745-06f1-4486-9b14-5f4205128867",
   "bId": "c821be96-b764-46ad-85a2-8927711684c5"
  },
  {
   "a": "Shashank Kamdar",
   "b": "Harriet Levin",
   "team": "Bounce Malvern",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 1,
   "avgActual": 2.3,
   "avgExpected": 0.3,
   "aId": "56db4b56-6166-437f-8ece-26576b7042e5",
   "bId": "aeff8297-a479-4b3b-9a49-72c410ac8e26"
  },
  {
   "a": "Erika Richards",
   "b": "Adam Beck",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 9,
   "w": 3,
   "l": 6,
   "synergy": 1,
   "avgActual": -2.2,
   "avgExpected": -3.6,
   "aId": "065e606f-3722-4434-8848-28e4d10ccabd",
   "bId": "7d836ecc-e553-4966-9c12-2dc698a545d0"
  },
  {
   "a": "Krysti Maronski-Neufeldt",
   "b": "Ben Mead",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 1,
   "avgActual": 1.5,
   "avgExpected": -0.5,
   "aId": "29a7f562-a596-421f-a62d-33409169805d",
   "bId": "7858dda8-168b-4a84-8d5d-7a6571e9313a"
  },
  {
   "a": "Helen Liu",
   "b": "William Lee",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 12,
   "w": 3,
   "l": 9,
   "synergy": 1,
   "avgActual": -4.7,
   "avgExpected": -6.1,
   "aId": "53cc1790-d8b9-4b64-a8b3-6e10b2eeb131",
   "bId": "9e264c96-36cf-45a9-90ad-1e125a82c851"
  },
  {
   "a": "Teresa Wang",
   "b": "Harriet Levin",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1,
   "avgActual": 1.3,
   "avgExpected": -0.9,
   "aId": "741de6b9-5fe7-49aa-9c55-5ff4050bb7a1",
   "bId": "aeff8297-a479-4b3b-9a49-72c410ac8e26"
  },
  {
   "a": "Ben Mead",
   "b": "Manny Lai",
   "team": "ACE Moorestown",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 1,
   "avgActual": 1.4,
   "avgExpected": -0.4,
   "aId": "7858dda8-168b-4a84-8d5d-7a6571e9313a",
   "bId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "a": "Lou Frignito",
   "b": "Scotland Reynolds",
   "team": "Bounce Malvern",
   "n": 8,
   "w": 6,
   "l": 2,
   "synergy": 1,
   "avgActual": 4.5,
   "avgExpected": 3,
   "aId": "1afca308-dca6-4828-946a-0ca6ad1b0c44",
   "bId": "f73639c7-39ff-4cb8-b5a1-09c073c5c7b3"
  },
  {
   "a": "Teresa Wang",
   "b": "Scotland Reynolds",
   "team": "Bounce Malvern",
   "n": 10,
   "w": 8,
   "l": 2,
   "synergy": 1,
   "avgActual": 3.8,
   "avgExpected": 2.4,
   "aId": "741de6b9-5fe7-49aa-9c55-5ff4050bb7a1",
   "bId": "f73639c7-39ff-4cb8-b5a1-09c073c5c7b3"
  },
  {
   "a": "Ben Mead",
   "b": "Stacy Walkowitz",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1,
   "avgActual": 2,
   "avgExpected": -0.2,
   "aId": "7858dda8-168b-4a84-8d5d-7a6571e9313a",
   "bId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205"
  },
  {
   "a": "Garv Singhal",
   "b": "Shelah Wallace",
   "team": "ACE Moorestown",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 1,
   "avgActual": 3.8,
   "avgExpected": 1.9,
   "aId": "c89e87b8-33ef-49fe-81fb-59fa5b49e93a",
   "bId": "fa519fb1-87ca-4a7b-9265-4aba9807929f"
  },
  {
   "a": "Anisha Malhotra",
   "b": "Chris Long",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": 0.9,
   "avgActual": 2.3,
   "avgExpected": 0.9,
   "aId": "2aa8b268-8c06-4453-9706-048009bf6af3",
   "bId": "f7f6ce2d-1cbb-45f9-ad8f-e42b89b99554"
  },
  {
   "a": "Gissel Escalante",
   "b": "Jason Makarevic",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 16,
   "w": 13,
   "l": 3,
   "synergy": 0.9,
   "avgActual": 5.1,
   "avgExpected": 4,
   "aId": "63221cc8-e303-4675-8dde-4fc77e871627",
   "bId": "f8835822-da21-4593-8b99-5665d2c2f3af"
  },
  {
   "a": "Zach Hollmann",
   "b": "Emily Babinsky",
   "team": "Pickle House",
   "n": 9,
   "w": 7,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 4.4,
   "avgExpected": 3.2,
   "aId": "8aef2d8a-0bd4-45df-b5d1-1a120a81ef0f",
   "bId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "a": "Danielle Bernero",
   "b": "Rachel Berger",
   "team": "Jersey Devil",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.9,
   "avgActual": -1.2,
   "avgExpected": -2.9,
   "aId": "317f260e-551b-4f91-ab92-71440e5f05be",
   "bId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3"
  },
  {
   "a": "Robert Khalev",
   "b": "Joey Angelson",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.9,
   "avgActual": -0.2,
   "avgExpected": -2,
   "aId": "094c3b61-96e3-48c6-8172-10b7eaf528f4",
   "bId": "6035850e-af27-40db-bb81-f5787f344871"
  },
  {
   "a": "Eva Danieli",
   "b": "Zach Hizer",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.9,
   "avgActual": -1.3,
   "avgExpected": -3.5,
   "aId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae",
   "bId": "b5e576e1-d16d-4c9d-ab28-2e1b1e66487b"
  },
  {
   "a": "Brittany Hall",
   "b": "Damien Stahl",
   "team": "ACE Moorestown",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 1.8,
   "avgExpected": 0.3,
   "aId": "17cc768d-f6c8-484c-814e-063d17cec72f",
   "bId": "45d2cd6f-4816-46b2-8e17-fab766cdb87e"
  },
  {
   "a": "Charlotte Healey",
   "b": "Alex Abad",
   "team": "Bounce Philly",
   "n": 11,
   "w": 6,
   "l": 5,
   "synergy": 0.9,
   "avgActual": 0.4,
   "avgExpected": -0.8,
   "aId": "bbaf3def-a87b-4537-8701-4f5ae0108b1f",
   "bId": "bc881ebc-7a42-43be-b1b2-9c29c59a4132"
  },
  {
   "a": "Dilan Shah",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 11,
   "w": 7,
   "l": 4,
   "synergy": 0.9,
   "avgActual": 1.5,
   "avgExpected": 0.2,
   "aId": "91d23f87-e0fc-4448-890e-c3abd96c70b4",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Adam Beck",
   "b": "Julia Plein",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.9,
   "avgActual": -2.5,
   "avgExpected": -3.9,
   "aId": "7d836ecc-e553-4966-9c12-2dc698a545d0",
   "bId": "f3d99274-413c-4720-9c8d-1a71f9b2e717"
  },
  {
   "a": "Brittany Hall",
   "b": "Annemarie Mccartney",
   "team": "ACE Moorestown",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": 0.9,
   "avgActual": 1.1,
   "avgExpected": -0.2,
   "aId": "17cc768d-f6c8-484c-814e-063d17cec72f",
   "bId": "d08d78db-7d20-4dc2-a37b-41841c4624fd"
  },
  {
   "a": "Ken Velarde",
   "b": "Noah Goding",
   "team": "Home Court",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 1.3,
   "avgExpected": -0.8,
   "aId": "25aa47d0-76b8-48be-a5be-b1d33b423e82",
   "bId": "80138d68-a74a-4f8c-aea1-7d31e682efa8"
  },
  {
   "a": "Varun Prakash",
   "b": "Conor Landrigan",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 4,
   "avgExpected": 1.9,
   "aId": "67dbfc4f-20f7-4299-bc2f-6cc70cf747ab",
   "bId": "931df78f-b759-497d-ba8d-be7d3f41f668"
  },
  {
   "a": "Gage Cvijic",
   "b": "Lissa Eagles",
   "team": "Pickle House",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.9,
   "avgActual": -1.3,
   "avgExpected": -3.5,
   "aId": "4572bf15-1066-42b7-ae74-94d6175b1b96",
   "bId": "9ec39678-a120-45de-b8a5-897b8cf900cd"
  },
  {
   "a": "Ali Husain",
   "b": "Richa Shah",
   "team": "Monroe",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 1.3,
   "avgExpected": -0.5,
   "aId": "09d614ca-a9b2-44b6-a402-51046c6883af",
   "bId": "6b80047c-ca16-4506-a2a4-ed894dc0c37f"
  },
  {
   "a": "Michaela Pierznik",
   "b": "Tyler Arsenault",
   "team": "Jersey Devil",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 1.6,
   "avgExpected": 0.2,
   "aId": "c885c4ae-2685-4fc8-9b35-40cf9f465915",
   "bId": "e76d2d63-f7dc-40e7-aca2-d9b3aecf4d3e"
  },
  {
   "a": "Dustin Rabinowitz",
   "b": "Mark Kilimnik",
   "team": "Bounce Philly",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 4.7,
   "avgExpected": 2.6,
   "aId": "d23839c0-334b-4423-9305-0c6281523d5d",
   "bId": "d6c15f91-4cc9-4612-8ec3-8f4ebd4e0cc1"
  },
  {
   "a": "Simon Rosenwasser",
   "b": "Matt Schall",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.9,
   "avgActual": -1.3,
   "avgExpected": -3.3,
   "aId": "369dca37-2d15-4559-96d1-26a78df236a1",
   "bId": "aa0d9944-a9d3-46d5-8650-54e894adfeb2"
  },
  {
   "a": "Anisha Malhotra",
   "b": "Ally Yan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 5.8,
   "avgExpected": 4.5,
   "aId": "2aa8b268-8c06-4453-9706-048009bf6af3",
   "bId": "c4eafe22-4dce-47af-978a-5e4bd5afa11a"
  },
  {
   "a": "Anisha Malhotra",
   "b": "Sidd Pathare",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.8,
   "avgActual": 2.8,
   "avgExpected": 1.3,
   "aId": "2aa8b268-8c06-4453-9706-048009bf6af3",
   "bId": "a73f249d-c1c9-4516-bc79-e9732581f098"
  },
  {
   "a": "Aimee Castellano",
   "b": "Ross Switkes",
   "team": "Flemington",
   "n": 11,
   "w": 7,
   "l": 4,
   "synergy": 0.8,
   "avgActual": 0.4,
   "avgExpected": -0.8,
   "aId": "e76985fb-efd1-4180-a340-e4f36abbc8b4",
   "bId": "eb9d0f6d-f22b-4928-9f8e-1641ed6a946b"
  },
  {
   "a": "Kenoa Tio",
   "b": "Nahla Bernhardt",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 2.5,
   "avgExpected": 1,
   "aId": "10e9980e-34bf-43ea-b246-3280bca79efb",
   "bId": "9dae8c17-6878-473a-83e9-a43b434f876b"
  },
  {
   "a": "Jennifer Sanchez",
   "b": "Brittany Hall",
   "team": "ACE Moorestown",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.8,
   "avgActual": -0.2,
   "avgExpected": -1.5,
   "aId": "061121d0-5d0a-4c01-9d8e-dced99d6d82d",
   "bId": "17cc768d-f6c8-484c-814e-063d17cec72f"
  },
  {
   "a": "Anushk Gupta",
   "b": "Julia Plein",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": 0.8,
   "avgActual": -4.5,
   "avgExpected": -5.9,
   "aId": "1a851b17-0445-4807-b476-575fd261f774",
   "bId": "f3d99274-413c-4720-9c8d-1a71f9b2e717"
  },
  {
   "a": "Zachary Lessner",
   "b": "William Hayes",
   "team": "Bounce Philly",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.8,
   "avgActual": 1,
   "avgExpected": -0.5,
   "aId": "2ce5ebef-8079-4871-8d2e-b34988abbaad",
   "bId": "4dfed1a1-5375-446c-98bc-69402e70e1d5"
  },
  {
   "a": "Alyssa Tartaglia",
   "b": "William Lee",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": 0.8,
   "avgActual": -3.2,
   "avgExpected": -4.6,
   "aId": "881ed39f-f9fc-4e9d-8ed3-d13d9ebc7b13",
   "bId": "9e264c96-36cf-45a9-90ad-1e125a82c851"
  },
  {
   "a": "Kelly Arvidson",
   "b": "Robbie Oddy",
   "team": "Flemington",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 2,
   "avgExpected": 0.1,
   "aId": "c053f5d6-16e1-4847-b27b-49fe41f367c6",
   "bId": "cc1d39e6-1550-41b8-bb47-4118be5f9ba6"
  },
  {
   "a": "Jennifer Sanchez",
   "b": "Jack Blumberg",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 1.3,
   "avgExpected": -0.5,
   "aId": "061121d0-5d0a-4c01-9d8e-dced99d6d82d",
   "bId": "f2929b28-a6ee-45e5-9846-da957b6d8734"
  },
  {
   "a": "Aimee Castellano",
   "b": "Christine Ferraez",
   "team": "Flemington",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.8,
   "avgActual": 2.4,
   "avgExpected": 0.9,
   "aId": "e76985fb-efd1-4180-a340-e4f36abbc8b4",
   "bId": "ffe0a04b-eb97-4dda-8bc0-0ebe0fd1089e"
  },
  {
   "a": "Matthew Chen",
   "b": "Zach Bowe",
   "team": "Jersey Devil",
   "n": 14,
   "w": 7,
   "l": 7,
   "synergy": 0.8,
   "avgActual": 0.4,
   "avgExpected": -0.6,
   "aId": "68e9ac74-5119-4dbb-8503-72bcdbade183",
   "bId": "eebadc3a-5763-4612-9232-d3a98ea188d6"
  },
  {
   "a": "Nathan Law",
   "b": "Ben Mead",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.8,
   "avgActual": 2.8,
   "avgExpected": 1.1,
   "aId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a",
   "bId": "7858dda8-168b-4a84-8d5d-7a6571e9313a"
  },
  {
   "a": "Helen Liu",
   "b": "Claudya Elefante",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": 0.8,
   "avgActual": -4.6,
   "avgExpected": -6,
   "aId": "53cc1790-d8b9-4b64-a8b3-6e10b2eeb131",
   "bId": "c6a7f237-8e09-45e4-b34e-d179e46b61b1"
  },
  {
   "a": "Allison Tarnoff",
   "b": "Andrew Wakefield",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 7,
   "w": 6,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 2.1,
   "avgExpected": 0.8,
   "aId": "001bf0ea-f8b1-402f-ab07-88ed85b2b510",
   "bId": "5f429a7f-18c6-49e3-a804-6aa2a930f09c"
  },
  {
   "a": "Sophia Kaufmann",
   "b": "Morgan Fishman",
   "team": "Monroe",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.8,
   "avgActual": 1.3,
   "avgExpected": -0.2,
   "aId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e",
   "bId": "5ccee070-0af8-4363-9ddb-6ce8ebce098f"
  },
  {
   "a": "Kara Infante",
   "b": "Raneeta Sawhney-Rigby",
   "team": "Home Court",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.8,
   "avgActual": -1,
   "avgExpected": -2.9,
   "aId": "06edda3d-3a1f-4010-86fa-8ac767cd7079",
   "bId": "8ee2191e-34c1-4f6b-b366-5a1bbc5bcb36"
  },
  {
   "a": "Kerrin Maurer",
   "b": "Yoyo Shen",
   "team": "Pickle House",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 4.3,
   "avgExpected": 2.4,
   "aId": "1d63ce3d-20c2-40ae-94ca-e8e6e458004e",
   "bId": "9d47a1aa-c44c-4ddd-8953-dc40f79b1016"
  },
  {
   "a": "James Cannizzaro",
   "b": "Sidd Pathare",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.8,
   "avgActual": 2.8,
   "avgExpected": 1.2,
   "aId": "9f2987f3-a389-4d47-9dcd-e619d94cbc18",
   "bId": "a73f249d-c1c9-4516-bc79-e9732581f098"
  },
  {
   "a": "Gissel Escalante",
   "b": "Chris Long",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 12,
   "w": 9,
   "l": 3,
   "synergy": 0.7,
   "avgActual": 3.7,
   "avgExpected": 2.8,
   "aId": "63221cc8-e303-4675-8dde-4fc77e871627",
   "bId": "f7f6ce2d-1cbb-45f9-ad8f-e42b89b99554"
  },
  {
   "a": "Eric Lin",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.7,
   "avgActual": 2.9,
   "avgExpected": 1.8,
   "aId": "4ce1c715-b187-47c5-b6dc-d079f802499d",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Chris Damato",
   "b": "Lissa Eagles",
   "team": "Pickle House",
   "n": 19,
   "w": 11,
   "l": 8,
   "synergy": 0.7,
   "avgActual": 0.9,
   "avgExpected": 0.1,
   "aId": "445e89c8-a23c-440c-bd3c-7eab366bdd85",
   "bId": "9ec39678-a120-45de-b8a5-897b8cf900cd"
  },
  {
   "a": "Lauren Mercado",
   "b": "Michaela Pierznik",
   "team": "Jersey Devil",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 1.8,
   "avgExpected": 0.3,
   "aId": "0aa554f3-0eca-4f2d-b3d9-b277406a7435",
   "bId": "c885c4ae-2685-4fc8-9b35-40cf9f465915"
  },
  {
   "a": "Sarah Ross",
   "b": "William Lee",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 0.7,
   "avgExpected": -1.1,
   "aId": "261d14c5-288e-4349-a3ed-50bad4b620c1",
   "bId": "9e264c96-36cf-45a9-90ad-1e125a82c851"
  },
  {
   "a": "Emily Babinsky",
   "b": "Dipen Bhatt",
   "team": "Pickle House",
   "n": 9,
   "w": 4,
   "l": 5,
   "synergy": 0.7,
   "avgActual": -0.1,
   "avgExpected": -1.1,
   "aId": "d0e2c1ea-529d-4364-b521-cb205ecdded3",
   "bId": "fe8af1d3-ff62-430d-90af-32794cc7b912"
  },
  {
   "a": "Mickey Cook",
   "b": "Lissa Eagles",
   "team": "Pickle House",
   "n": 13,
   "w": 7,
   "l": 6,
   "synergy": 0.7,
   "avgActual": 0.5,
   "avgExpected": -0.3,
   "aId": "3babc519-f395-4ef7-8f6f-b38d25c139d0",
   "bId": "9ec39678-a120-45de-b8a5-897b8cf900cd"
  },
  {
   "a": "Lou Frignito",
   "b": "Harriet Levin",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 5,
   "l": 0,
   "synergy": 0.7,
   "avgActual": 4.8,
   "avgExpected": 3.6,
   "aId": "1afca308-dca6-4828-946a-0ca6ad1b0c44",
   "bId": "aeff8297-a479-4b3b-9a49-72c410ac8e26"
  },
  {
   "a": "Adam Beck",
   "b": "Robert Schimony",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 9,
   "w": 4,
   "l": 5,
   "synergy": 0.7,
   "avgActual": -2.3,
   "avgExpected": -3.3,
   "aId": "7d836ecc-e553-4966-9c12-2dc698a545d0",
   "bId": "b85c2074-a149-4382-8563-e1ff5b5d70bc"
  },
  {
   "a": "Sara Synn",
   "b": "Shreyas Pani",
   "team": "Monroe",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.7,
   "avgActual": 0.5,
   "avgExpected": -0.9,
   "aId": "37acfc18-a8d1-4ea0-8c21-0d830c9f4f90",
   "bId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5"
  },
  {
   "a": "Elisangela Harrington",
   "b": "Robbie Oddy",
   "team": "Flemington",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 2.4,
   "avgExpected": 1.1,
   "aId": "55bbe71c-1181-4875-b16d-f121f3a133e0",
   "bId": "cc1d39e6-1550-41b8-bb47-4118be5f9ba6"
  },
  {
   "a": "Andrew Bernard",
   "b": "Kevin Wysoczynski",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0.7,
   "avgActual": -2.7,
   "avgExpected": -4.2,
   "aId": "8079e74f-c537-4e42-9590-e8d60f10ba3d",
   "bId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "a": "Kerrin Maurer",
   "b": "Nick Dehmer",
   "team": "Pickle House",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 5.6,
   "avgExpected": 4.4,
   "aId": "1d63ce3d-20c2-40ae-94ca-e8e6e458004e",
   "bId": "3cd8477e-8352-44a7-916f-ac2e3c3005f2"
  },
  {
   "a": "Lissa Eagles",
   "b": "Emily Babinsky",
   "team": "Pickle House",
   "n": 9,
   "w": 7,
   "l": 2,
   "synergy": 0.7,
   "avgActual": 2.8,
   "avgExpected": 1.8,
   "aId": "9ec39678-a120-45de-b8a5-897b8cf900cd",
   "bId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "a": "Rayna Baizman",
   "b": "Varun Prakash",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": 0.7,
   "avgActual": 1.1,
   "avgExpected": 0.1,
   "aId": "108620c9-1cbb-4ea0-846c-bc781f1decea",
   "bId": "67dbfc4f-20f7-4299-bc2f-6cc70cf747ab"
  },
  {
   "a": "Jonah Fliegelman",
   "b": "Kenoa Tio",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 3.7,
   "avgExpected": 2.1,
   "aId": "1070bcd5-fdff-4adc-8d03-460a208fe4e8",
   "bId": "10e9980e-34bf-43ea-b246-3280bca79efb"
  },
  {
   "a": "Jordan Denish",
   "b": "Mark Kilimnik",
   "team": "Bounce Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.7,
   "avgActual": 0.8,
   "avgExpected": -0.6,
   "aId": "8ae25144-966d-4de1-9cb3-513f7f217170",
   "bId": "d6c15f91-4cc9-4612-8ec3-8f4ebd4e0cc1"
  },
  {
   "a": "Krysti Maronski-Neufeldt",
   "b": "Jack Blumberg",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 2.7,
   "avgExpected": 1.1,
   "aId": "29a7f562-a596-421f-a62d-33409169805d",
   "bId": "f2929b28-a6ee-45e5-9846-da957b6d8734"
  },
  {
   "a": "Sheila Siu",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.7,
   "avgActual": -0.2,
   "avgExpected": -1.6,
   "aId": "25879a0b-5df5-4c12-9066-4aaaf4e6cbc0",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Ben Mead",
   "b": "Shelah Wallace",
   "team": "ACE Moorestown",
   "n": 13,
   "w": 9,
   "l": 4,
   "synergy": 0.7,
   "avgActual": 2.8,
   "avgExpected": 2,
   "aId": "7858dda8-168b-4a84-8d5d-7a6571e9313a",
   "bId": "fa519fb1-87ca-4a7b-9265-4aba9807929f"
  },
  {
   "a": "Anita Buggins",
   "b": "Hector Irizarry",
   "team": "ACE Moorestown",
   "n": 13,
   "w": 10,
   "l": 3,
   "synergy": 0.7,
   "avgActual": 4.1,
   "avgExpected": 3.1,
   "aId": "2ea90a18-1ef3-4ade-a855-2a3fd178abd7",
   "bId": "a50a69d0-0a8c-4241-b768-846b1591d180"
  },
  {
   "a": "Stacy Walkowitz",
   "b": "Shelah Wallace",
   "team": "ACE Moorestown",
   "n": 7,
   "w": 6,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 1.6,
   "avgExpected": 0.5,
   "aId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205",
   "bId": "fa519fb1-87ca-4a7b-9265-4aba9807929f"
  },
  {
   "a": "Hector Irizarry",
   "b": "Manny Lai",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.7,
   "avgActual": 2.5,
   "avgExpected": 1.2,
   "aId": "a50a69d0-0a8c-4241-b768-846b1591d180",
   "bId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "a": "Adrienne Butrymowicz",
   "b": "Simon Rosenwasser",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 0.3,
   "avgExpected": -1.2,
   "aId": "279df046-e022-4adf-a5ea-4072a29d9622",
   "bId": "369dca37-2d15-4559-96d1-26a78df236a1"
  },
  {
   "a": "Simon Rosenwasser",
   "b": "Charlie Wood",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 2,
   "avgExpected": 0.5,
   "aId": "369dca37-2d15-4559-96d1-26a78df236a1",
   "bId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3"
  },
  {
   "a": "Teresa Wang",
   "b": "Vince Ha",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.7,
   "avgActual": 1,
   "avgExpected": -0.3,
   "aId": "741de6b9-5fe7-49aa-9c55-5ff4050bb7a1",
   "bId": "e8ff72be-37a6-464e-8e88-bfb034ffcd9d"
  },
  {
   "a": "Andrew Wakefield",
   "b": "Kaylyn Swankoski",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 3.6,
   "avgExpected": 2.7,
   "aId": "5f429a7f-18c6-49e3-a804-6aa2a930f09c",
   "bId": "72949bef-7cab-4942-ab45-e5203024a8d5"
  },
  {
   "a": "Harriet Levin",
   "b": "Yuki Kim",
   "team": "Bounce Malvern",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.6,
   "avgActual": 3,
   "avgExpected": 2.1,
   "aId": "aeff8297-a479-4b3b-9a49-72c410ac8e26",
   "bId": "afec0287-b62d-4aaf-977f-afb96aed0e17"
  },
  {
   "a": "Kenoa Tio",
   "b": "Conor Landrigan",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 3.4,
   "avgExpected": 2.2,
   "aId": "10e9980e-34bf-43ea-b246-3280bca79efb",
   "bId": "931df78f-b759-497d-ba8d-be7d3f41f668"
  },
  {
   "a": "Cristi Landrigan",
   "b": "Andrew Wakefield",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.6,
   "avgActual": 5,
   "avgExpected": 3.7,
   "aId": "1be028eb-1b92-4961-b508-fa0879c78017",
   "bId": "5f429a7f-18c6-49e3-a804-6aa2a930f09c"
  },
  {
   "a": "Kerrin Maurer",
   "b": "Zach Hollmann",
   "team": "Pickle House",
   "n": 7,
   "w": 6,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 5.6,
   "avgExpected": 4.6,
   "aId": "1d63ce3d-20c2-40ae-94ca-e8e6e458004e",
   "bId": "8aef2d8a-0bd4-45df-b5d1-1a120a81ef0f"
  },
  {
   "a": "Alex Abad",
   "b": "Rachel Alfano",
   "team": "Bounce Philly",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.6,
   "avgActual": 1,
   "avgExpected": 0,
   "aId": "bc881ebc-7a42-43be-b1b2-9c29c59a4132",
   "bId": "ce7aca89-06ac-4cd9-8944-a482216ffd58"
  },
  {
   "a": "William Lee",
   "b": "Julia Plein",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 11,
   "w": 3,
   "l": 8,
   "synergy": 0.6,
   "avgActual": -2.6,
   "avgExpected": -3.5,
   "aId": "9e264c96-36cf-45a9-90ad-1e125a82c851",
   "bId": "f3d99274-413c-4720-9c8d-1a71f9b2e717"
  },
  {
   "a": "Tom Laiso",
   "b": "Matt Schall",
   "team": "Jersey Pickleball Club",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": 0.6,
   "avgActual": -1.2,
   "avgExpected": -2.2,
   "aId": "13918154-3673-4dae-946a-2c2d4ac8863f",
   "bId": "aa0d9944-a9d3-46d5-8650-54e894adfeb2"
  },
  {
   "a": "Maanav Shah",
   "b": "Angela Luo",
   "team": "Monroe",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 4.5,
   "avgExpected": 3.4,
   "aId": "0a1270b0-26f6-4328-85bc-bf3f329a746e",
   "bId": "0cb538a5-0d5d-47a7-b854-38394ac9652f"
  },
  {
   "a": "Lou Frignito",
   "b": "Zyril Carilo",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.6,
   "avgActual": 0,
   "avgExpected": -1.3,
   "aId": "1afca308-dca6-4828-946a-0ca6ad1b0c44",
   "bId": "b4efc48a-f302-4d27-8c35-0dac1e68eec8"
  },
  {
   "a": "Ariana Rizvani",
   "b": "Raneeta Sawhney-Rigby",
   "team": "Home Court",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.6,
   "avgActual": -1.2,
   "avgExpected": -2.3,
   "aId": "1c7e9745-06f1-4486-9b14-5f4205128867",
   "bId": "8ee2191e-34c1-4f6b-b366-5a1bbc5bcb36"
  },
  {
   "a": "Ali Husain",
   "b": "Sara Synn",
   "team": "Monroe",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.6,
   "avgActual": 0.4,
   "avgExpected": -0.7,
   "aId": "09d614ca-a9b2-44b6-a402-51046c6883af",
   "bId": "37acfc18-a8d1-4ea0-8c21-0d830c9f4f90"
  },
  {
   "a": "Allison Tarnoff",
   "b": "Jonah Fliegelman",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 1.8,
   "avgExpected": 0.6,
   "aId": "001bf0ea-f8b1-402f-ab07-88ed85b2b510",
   "bId": "1070bcd5-fdff-4adc-8d03-460a208fe4e8"
  },
  {
   "a": "Alyssa Tartaglia",
   "b": "Claudya Elefante",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 8,
   "w": 3,
   "l": 5,
   "synergy": 0.6,
   "avgActual": -2.1,
   "avgExpected": -3,
   "aId": "881ed39f-f9fc-4e9d-8ed3-d13d9ebc7b13",
   "bId": "c6a7f237-8e09-45e4-b34e-d179e46b61b1"
  },
  {
   "a": "Anushk Gupta",
   "b": "Alyssa Tartaglia",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": 0.6,
   "avgActual": -4.8,
   "avgExpected": -5.9,
   "aId": "1a851b17-0445-4807-b476-575fd261f774",
   "bId": "881ed39f-f9fc-4e9d-8ed3-d13d9ebc7b13"
  },
  {
   "a": "Damien Stahl",
   "b": "Manny Lai",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 4.7,
   "avgExpected": 3.2,
   "aId": "45d2cd6f-4816-46b2-8e17-fab766cdb87e",
   "bId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "a": "Lou Frignito",
   "b": "Vince Ha",
   "team": "Bounce Malvern",
   "n": 10,
   "w": 9,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 3.1,
   "avgExpected": 2.2,
   "aId": "1afca308-dca6-4828-946a-0ca6ad1b0c44",
   "bId": "e8ff72be-37a6-464e-8e88-bfb034ffcd9d"
  },
  {
   "a": "Richa Shah",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 14,
   "w": 8,
   "l": 6,
   "synergy": 0.5,
   "avgActual": 0,
   "avgExpected": -0.6,
   "aId": "6b80047c-ca16-4506-a2a4-ed894dc0c37f",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Maanav Shah",
   "b": "Dilan Shah",
   "team": "Monroe",
   "n": 20,
   "w": 14,
   "l": 6,
   "synergy": 0.5,
   "avgActual": 2.5,
   "avgExpected": 1.9,
   "aId": "0a1270b0-26f6-4328-85bc-bf3f329a746e",
   "bId": "91d23f87-e0fc-4448-890e-c3abd96c70b4"
  },
  {
   "a": "Anisha Malhotra",
   "b": "Gissel Escalante",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 17,
   "w": 13,
   "l": 4,
   "synergy": 0.5,
   "avgActual": 4.7,
   "avgExpected": 4.1,
   "aId": "2aa8b268-8c06-4453-9706-048009bf6af3",
   "bId": "63221cc8-e303-4675-8dde-4fc77e871627"
  },
  {
   "a": "Mickey Cook",
   "b": "Zach Hollmann",
   "team": "Pickle House",
   "n": 10,
   "w": 5,
   "l": 5,
   "synergy": 0.5,
   "avgActual": 0.5,
   "avgExpected": -0.1,
   "aId": "3babc519-f395-4ef7-8f6f-b38d25c139d0",
   "bId": "8aef2d8a-0bd4-45df-b5d1-1a120a81ef0f"
  },
  {
   "a": "Mickey Cook",
   "b": "Emily Babinsky",
   "team": "Pickle House",
   "n": 13,
   "w": 9,
   "l": 4,
   "synergy": 0.5,
   "avgActual": 1.6,
   "avgExpected": 0.9,
   "aId": "3babc519-f395-4ef7-8f6f-b38d25c139d0",
   "bId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "a": "Suzi Battison",
   "b": "Thomas Connolly",
   "team": "Flemington",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": 0.5,
   "avgActual": 0.3,
   "avgExpected": -0.4,
   "aId": "40579892-d9bf-4d1d-9417-5830d5d45093",
   "bId": "6c1ed6bb-aa5e-4947-9656-f43e51a791c3"
  },
  {
   "a": "Sarah Ross",
   "b": "Ryan Rosen",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 14,
   "w": 5,
   "l": 9,
   "synergy": 0.5,
   "avgActual": -0.9,
   "avgExpected": -1.6,
   "aId": "261d14c5-288e-4349-a3ed-50bad4b620c1",
   "bId": "97f2b250-2030-4296-be61-63cffb17043b"
  },
  {
   "a": "Kenoa Tio",
   "b": "Marina Cozac",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.5,
   "avgActual": 6.3,
   "avgExpected": 5.3,
   "aId": "10e9980e-34bf-43ea-b246-3280bca79efb",
   "bId": "13c8aeab-aa52-4bc2-bf23-96a2cabe4181"
  },
  {
   "a": "Sheila Siu",
   "b": "Noah Goding",
   "team": "Home Court",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": 0.5,
   "avgActual": -4.2,
   "avgExpected": -5.1,
   "aId": "25879a0b-5df5-4c12-9066-4aaaf4e6cbc0",
   "bId": "80138d68-a74a-4f8c-aea1-7d31e682efa8"
  },
  {
   "a": "Ken Velarde",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 16,
   "w": 9,
   "l": 7,
   "synergy": 0.5,
   "avgActual": 0.9,
   "avgExpected": 0.3,
   "aId": "25aa47d0-76b8-48be-a5be-b1d33b423e82",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Catherine Stewart",
   "b": "Matt Schall",
   "team": "Jersey Pickleball Club",
   "n": 9,
   "w": 4,
   "l": 5,
   "synergy": 0.5,
   "avgActual": -1.4,
   "avgExpected": -2.1,
   "aId": "112622af-3d12-4dba-ad36-7601c8e6021c",
   "bId": "aa0d9944-a9d3-46d5-8650-54e894adfeb2"
  },
  {
   "a": "Catherine Stewart",
   "b": "Eva Danieli",
   "team": "Jersey Pickleball Club",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": 0.5,
   "avgActual": 0.3,
   "avgExpected": -0.6,
   "aId": "112622af-3d12-4dba-ad36-7601c8e6021c",
   "bId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae"
  },
  {
   "a": "Tom Laiso",
   "b": "Kevin Wysoczynski",
   "team": "Jersey Pickleball Club",
   "n": 8,
   "w": 3,
   "l": 5,
   "synergy": 0.5,
   "avgActual": -0.5,
   "avgExpected": -1.2,
   "aId": "13918154-3673-4dae-946a-2c2d4ac8863f",
   "bId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "a": "Nick Dehmer",
   "b": "Michael Li",
   "team": "Pickle House",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 6,
   "avgExpected": 5.2,
   "aId": "3cd8477e-8352-44a7-916f-ac2e3c3005f2",
   "bId": "dc81629b-4ff7-45c4-b38e-b3b836bc0769"
  },
  {
   "a": "Alyssa Tartaglia",
   "b": "Robert Schimony",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": 0.5,
   "avgActual": -6.5,
   "avgExpected": -7.2,
   "aId": "881ed39f-f9fc-4e9d-8ed3-d13d9ebc7b13",
   "bId": "b85c2074-a149-4382-8563-e1ff5b5d70bc"
  },
  {
   "a": "Matthew Matro",
   "b": "Michaela Pierznik",
   "team": "Jersey Devil",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.5,
   "avgActual": 2,
   "avgExpected": 1.1,
   "aId": "7b2e1bed-f387-48de-a028-bdde357bb3af",
   "bId": "c885c4ae-2685-4fc8-9b35-40cf9f465915"
  },
  {
   "a": "Lauren Mercado",
   "b": "Rachel Berger",
   "team": "Jersey Devil",
   "n": 9,
   "w": 2,
   "l": 7,
   "synergy": 0.5,
   "avgActual": -3,
   "avgExpected": -3.7,
   "aId": "0aa554f3-0eca-4f2d-b3d9-b277406a7435",
   "bId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3"
  },
  {
   "a": "Maeve Mcgowan",
   "b": "Matthew Chen",
   "team": "Jersey Devil",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.5,
   "avgActual": -1.5,
   "avgExpected": -2.4,
   "aId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c",
   "bId": "68e9ac74-5119-4dbb-8503-72bcdbade183"
  },
  {
   "a": "Allison Tarnoff",
   "b": "Cristi Landrigan",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 3.8,
   "avgExpected": 3,
   "aId": "001bf0ea-f8b1-402f-ab07-88ed85b2b510",
   "bId": "1be028eb-1b92-4961-b508-fa0879c78017"
  },
  {
   "a": "Austin Gow",
   "b": "Megan Harvey",
   "team": "Bounce Malvern",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.5,
   "avgActual": 4.5,
   "avgExpected": 3.5,
   "aId": "0e577096-0b13-441d-b087-cc49cb55cfe2",
   "bId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161"
  },
  {
   "a": "Elysia Price",
   "b": "Charlotte Healey",
   "team": "Bounce Philly",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.5,
   "avgActual": 1.2,
   "avgExpected": 0.3,
   "aId": "a0ca4338-b610-4630-9f41-8dfd380e1af7",
   "bId": "bbaf3def-a87b-4537-8701-4f5ae0108b1f"
  },
  {
   "a": "Gissel Escalante",
   "b": "Jenna Irwin",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 5,
   "l": 0,
   "synergy": 0.5,
   "avgActual": 5.8,
   "avgExpected": 4.8,
   "aId": "63221cc8-e303-4675-8dde-4fc77e871627",
   "bId": "85e52e3b-5238-4583-8d1a-cc57f8218ef6"
  },
  {
   "a": "Aurora Lewis",
   "b": "Hany Ibrahim",
   "team": "Home Court",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 0.3,
   "avgExpected": -0.9,
   "aId": "3fe06711-5561-47b8-ad95-382cd0bcff9a",
   "bId": "5b439439-36f5-421f-afaa-5d8b1a547954"
  },
  {
   "a": "Joey Angelson",
   "b": "Stefanie Sohosky",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0.5,
   "avgActual": -3,
   "avgExpected": -3.9,
   "aId": "6035850e-af27-40db-bb81-f5787f344871",
   "bId": "65aabbc7-a06a-4074-a5df-5b0938ede28a"
  },
  {
   "a": "Simon Rosenwasser",
   "b": "Eva Danieli",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.5,
   "avgActual": -2.7,
   "avgExpected": -3.7,
   "aId": "369dca37-2d15-4559-96d1-26a78df236a1",
   "bId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae"
  },
  {
   "a": "Camrin Cronheim",
   "b": "Jason Makarevic",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 18,
   "w": 6,
   "l": 12,
   "synergy": 0.4,
   "avgActual": -1.6,
   "avgExpected": -2,
   "aId": "8143def5-d564-4010-8258-ccb71cd481f1",
   "bId": "f8835822-da21-4593-8b99-5665d2c2f3af"
  },
  {
   "a": "Camrin Cronheim",
   "b": "Sidd Pathare",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 16,
   "w": 6,
   "l": 10,
   "synergy": 0.4,
   "avgActual": -1.1,
   "avgExpected": -1.5,
   "aId": "8143def5-d564-4010-8258-ccb71cd481f1",
   "bId": "a73f249d-c1c9-4516-bc79-e9732581f098"
  },
  {
   "a": "Maanav Shah",
   "b": "Richa Shah",
   "team": "Monroe",
   "n": 11,
   "w": 9,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 2.6,
   "avgExpected": 2.1,
   "aId": "0a1270b0-26f6-4328-85bc-bf3f329a746e",
   "bId": "6b80047c-ca16-4506-a2a4-ed894dc0c37f"
  },
  {
   "a": "Ally Yan",
   "b": "Jason Makarevic",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 2.6,
   "avgExpected": 1.9,
   "aId": "c4eafe22-4dce-47af-978a-5e4bd5afa11a",
   "bId": "f8835822-da21-4593-8b99-5665d2c2f3af"
  },
  {
   "a": "Stephen Conger",
   "b": "Rachel Berger",
   "team": "Jersey Devil",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.4,
   "avgActual": -1,
   "avgExpected": -1.9,
   "aId": "24e70ef7-b98e-459e-8a19-19a2b66a054e",
   "bId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3"
  },
  {
   "a": "Kara Infante",
   "b": "Ariana Rizvani",
   "team": "Home Court",
   "n": 15,
   "w": 5,
   "l": 10,
   "synergy": 0.4,
   "avgActual": -1,
   "avgExpected": -1.6,
   "aId": "06edda3d-3a1f-4010-86fa-8ac767cd7079",
   "bId": "1c7e9745-06f1-4486-9b14-5f4205128867"
  },
  {
   "a": "Sheila Siu",
   "b": "Aidan Jackson",
   "team": "Home Court",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.4,
   "avgActual": -3.3,
   "avgExpected": -4.2,
   "aId": "25879a0b-5df5-4c12-9066-4aaaf4e6cbc0",
   "bId": "c821be96-b764-46ad-85a2-8927711684c5"
  },
  {
   "a": "Joey Angelson",
   "b": "Eva Danieli",
   "team": "Jersey Pickleball Club",
   "n": 7,
   "w": 3,
   "l": 4,
   "synergy": 0.4,
   "avgActual": 0,
   "avgExpected": -0.7,
   "aId": "6035850e-af27-40db-bb81-f5787f344871",
   "bId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae"
  },
  {
   "a": "Megan Harvey",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": 0.4,
   "avgActual": 0.6,
   "avgExpected": -0.1,
   "aId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Teresa Wang",
   "b": "Yuki Kim",
   "team": "Bounce Malvern",
   "n": 17,
   "w": 14,
   "l": 3,
   "synergy": 0.4,
   "avgActual": 3.6,
   "avgExpected": 3.2,
   "aId": "741de6b9-5fe7-49aa-9c55-5ff4050bb7a1",
   "bId": "afec0287-b62d-4aaf-977f-afb96aed0e17"
  },
  {
   "a": "Nathan Law",
   "b": "Damien Stahl",
   "team": "ACE Moorestown",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": 0.4,
   "avgActual": 0.1,
   "avgExpected": -0.4,
   "aId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a",
   "bId": "45d2cd6f-4816-46b2-8e17-fab766cdb87e"
  },
  {
   "a": "Elysia Price",
   "b": "Alexander Tong",
   "team": "Bounce Philly",
   "n": 10,
   "w": 8,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 3.8,
   "avgExpected": 3.2,
   "aId": "a0ca4338-b610-4630-9f41-8dfd380e1af7",
   "bId": "d8d64dde-4ffb-4c49-aaa6-537b09c9c8d5"
  },
  {
   "a": "Alexander Tong",
   "b": "Ashwin Korde",
   "team": "Bounce Philly",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.4,
   "avgActual": -0.7,
   "avgExpected": -1.7,
   "aId": "d8d64dde-4ffb-4c49-aaa6-537b09c9c8d5",
   "bId": "f9f521ee-5f27-4f61-b4e0-4e0b9ad09aee"
  },
  {
   "a": "Elysia Price",
   "b": "Rachel Alfano",
   "team": "Bounce Philly",
   "n": 14,
   "w": 8,
   "l": 6,
   "synergy": 0.4,
   "avgActual": 0.7,
   "avgExpected": 0.2,
   "aId": "a0ca4338-b610-4630-9f41-8dfd380e1af7",
   "bId": "ce7aca89-06ac-4cd9-8944-a482216ffd58"
  },
  {
   "a": "Katalina Wang",
   "b": "Joey Angelson",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.4,
   "avgActual": -1,
   "avgExpected": -1.9,
   "aId": "2d602f38-7eda-4a7b-a3a2-98b40e443b79",
   "bId": "6035850e-af27-40db-bb81-f5787f344871"
  },
  {
   "a": "Elisangela Harrington",
   "b": "Kelly Arvidson",
   "team": "Flemington",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0.4,
   "avgActual": 0,
   "avgExpected": -0.9,
   "aId": "55bbe71c-1181-4875-b16d-f121f3a133e0",
   "bId": "c053f5d6-16e1-4847-b27b-49fe41f367c6"
  },
  {
   "a": "Alex Boory",
   "b": "Charlotte Healey",
   "team": "Bounce Philly",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": 0.4,
   "avgActual": -0.2,
   "avgExpected": -0.9,
   "aId": "897f1edf-63f3-4eec-bcf5-d5a1bf0be859",
   "bId": "bbaf3def-a87b-4537-8701-4f5ae0108b1f"
  },
  {
   "a": "Jordan Denish",
   "b": "Alexander Tong",
   "team": "Bounce Philly",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.4,
   "avgActual": 2,
   "avgExpected": 1.2,
   "aId": "8ae25144-966d-4de1-9cb3-513f7f217170",
   "bId": "d8d64dde-4ffb-4c49-aaa6-537b09c9c8d5"
  },
  {
   "a": "Julia Sternberg",
   "b": "Mark Kilimnik",
   "team": "Bounce Philly",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": 0.4,
   "avgActual": -0.2,
   "avgExpected": -0.9,
   "aId": "ccd8a76f-df3a-4ab9-97b6-bae0f860a431",
   "bId": "d6c15f91-4cc9-4612-8ec3-8f4ebd4e0cc1"
  },
  {
   "a": "Susan Ackley",
   "b": "Melissa Dardani",
   "team": "Flemington",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": 0.4,
   "avgActual": -3.2,
   "avgExpected": -3.9,
   "aId": "07a0e948-6308-4920-a6a8-1d5945552ecb",
   "bId": "ef423f8a-5c2c-4a12-9f37-b41ff6d6c530"
  },
  {
   "a": "Brittany Hall",
   "b": "Manny Lai",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.4,
   "avgActual": -0.7,
   "avgExpected": -1.5,
   "aId": "17cc768d-f6c8-484c-814e-063d17cec72f",
   "bId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "a": "Jack Blumberg",
   "b": "Manny Lai",
   "team": "ACE Moorestown",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": 0.4,
   "avgActual": 0.3,
   "avgExpected": -0.3,
   "aId": "f2929b28-a6ee-45e5-9846-da957b6d8734",
   "bId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "a": "Simon Rosenwasser",
   "b": "Sarah Nazario",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.4,
   "avgActual": -4.7,
   "avgExpected": -5.7,
   "aId": "369dca37-2d15-4559-96d1-26a78df236a1",
   "bId": "d457bcf7-383d-4b25-a7a9-a456e5803087"
  },
  {
   "a": "Austin Gow",
   "b": "Emily Ocasio",
   "team": "Bounce Malvern",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.4,
   "avgActual": 3.5,
   "avgExpected": 2.6,
   "aId": "0e577096-0b13-441d-b087-cc49cb55cfe2",
   "bId": "12584e84-045d-4de1-8edc-7ccbcb1ee27a"
  },
  {
   "a": "Zachary Lessner",
   "b": "Dustin Rabinowitz",
   "team": "Bounce Philly",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.4,
   "avgActual": -0.6,
   "avgExpected": -1.3,
   "aId": "2ce5ebef-8079-4871-8d2e-b34988abbaad",
   "bId": "d23839c0-334b-4423-9305-0c6281523d5d"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Zachary Lessner",
   "team": "Bounce Philly",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": 0.4,
   "avgActual": 2,
   "avgExpected": 1.3,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "2ce5ebef-8079-4871-8d2e-b34988abbaad"
  },
  {
   "a": "Arianna Haresign",
   "b": "Matthew Chen",
   "team": "Jersey Devil",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 0.4,
   "avgActual": 4.5,
   "avgExpected": 3.8,
   "aId": "556f84fc-4f7c-4199-a104-6e906d71605c",
   "bId": "68e9ac74-5119-4dbb-8503-72bcdbade183"
  },
  {
   "a": "Lauren Mercado",
   "b": "Arianna Haresign",
   "team": "Jersey Devil",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.4,
   "avgActual": 2.5,
   "avgExpected": 1.7,
   "aId": "0aa554f3-0eca-4f2d-b3d9-b277406a7435",
   "bId": "556f84fc-4f7c-4199-a104-6e906d71605c"
  },
  {
   "a": "Zyril Carilo",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.4,
   "avgActual": -3.7,
   "avgExpected": -4.7,
   "aId": "b4efc48a-f302-4d27-8c35-0dac1e68eec8",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Chris Tabeling",
   "b": "Scotland Reynolds",
   "team": "Bounce Malvern",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": 0.4,
   "avgActual": 2.6,
   "avgExpected": 1.9,
   "aId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76",
   "bId": "f73639c7-39ff-4cb8-b5a1-09c073c5c7b3"
  },
  {
   "a": "Vince Ha",
   "b": "Nick Meale",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.4,
   "avgActual": 4.7,
   "avgExpected": 3.7,
   "aId": "e8ff72be-37a6-464e-8e88-bfb034ffcd9d",
   "bId": "ec0bad09-8256-49b3-ae86-3add22dd995f"
  },
  {
   "a": "Charlie Wood",
   "b": "Kevin Wysoczynski",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0.4,
   "avgActual": -2.7,
   "avgExpected": -3.6,
   "aId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3",
   "bId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "a": "Anisha Malhotra",
   "b": "Jason Makarevic",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.3,
   "avgActual": 1.3,
   "avgExpected": 0.9,
   "aId": "2aa8b268-8c06-4453-9706-048009bf6af3",
   "bId": "f8835822-da21-4593-8b99-5665d2c2f3af"
  },
  {
   "a": "Susan Ackley",
   "b": "Aimee Castellano",
   "team": "Flemington",
   "n": 9,
   "w": 1,
   "l": 8,
   "synergy": 0.3,
   "avgActual": -4.7,
   "avgExpected": -5.1,
   "aId": "07a0e948-6308-4920-a6a8-1d5945552ecb",
   "bId": "e76985fb-efd1-4180-a340-e4f36abbc8b4"
  },
  {
   "a": "Maanav Shah",
   "b": "Amalia Ditrapani",
   "team": "Monroe",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.3,
   "avgActual": 6.5,
   "avgExpected": 5.9,
   "aId": "0a1270b0-26f6-4328-85bc-bf3f329a746e",
   "bId": "32ac3308-4ddd-496b-8942-ca2422322c06"
  },
  {
   "a": "Tom Laiso",
   "b": "Joey Angelson",
   "team": "Jersey Pickleball Club",
   "n": 9,
   "w": 3,
   "l": 6,
   "synergy": 0.3,
   "avgActual": -2.6,
   "avgExpected": -3.1,
   "aId": "13918154-3673-4dae-946a-2c2d4ac8863f",
   "bId": "6035850e-af27-40db-bb81-f5787f344871"
  },
  {
   "a": "Kelly Arvidson",
   "b": "Ross Switkes",
   "team": "Flemington",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.3,
   "avgActual": -0.2,
   "avgExpected": -0.7,
   "aId": "c053f5d6-16e1-4847-b27b-49fe41f367c6",
   "bId": "eb9d0f6d-f22b-4928-9f8e-1641ed6a946b"
  },
  {
   "a": "Adrienne Butrymowicz",
   "b": "Sebastian Ferrer",
   "team": "Jersey Pickleball Club",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": 0.3,
   "avgActual": 0,
   "avgExpected": -0.5,
   "aId": "279df046-e022-4adf-a5ea-4072a29d9622",
   "bId": "5c354e5d-09ba-4d09-a8c4-76e0fb7eb78a"
  },
  {
   "a": "Nick Dehmer",
   "b": "Zach Hollmann",
   "team": "Pickle House",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": 0.3,
   "avgActual": 2.1,
   "avgExpected": 1.7,
   "aId": "3cd8477e-8352-44a7-916f-ac2e3c3005f2",
   "bId": "8aef2d8a-0bd4-45df-b5d1-1a120a81ef0f"
  },
  {
   "a": "Cristi Landrigan",
   "b": "Varun Prakash",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": 0.3,
   "avgActual": 3.7,
   "avgExpected": 3.3,
   "aId": "1be028eb-1b92-4961-b508-fa0879c78017",
   "bId": "67dbfc4f-20f7-4299-bc2f-6cc70cf747ab"
  },
  {
   "a": "Nathan Law",
   "b": "Manny Lai",
   "team": "ACE Moorestown",
   "n": 10,
   "w": 6,
   "l": 4,
   "synergy": 0.3,
   "avgActual": 0,
   "avgExpected": -0.5,
   "aId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a",
   "bId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "a": "Nathan Law",
   "b": "Annemarie Mccartney",
   "team": "ACE Moorestown",
   "n": 10,
   "w": 4,
   "l": 6,
   "synergy": 0.3,
   "avgActual": -1,
   "avgExpected": -1.4,
   "aId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a",
   "bId": "d08d78db-7d20-4dc2-a37b-41841c4624fd"
  },
  {
   "a": "Arianna Haresign",
   "b": "Rachel Berger",
   "team": "Jersey Devil",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": 0.3,
   "avgActual": 2.9,
   "avgExpected": 2.5,
   "aId": "556f84fc-4f7c-4199-a104-6e906d71605c",
   "bId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3"
  },
  {
   "a": "Maeve Mcgowan",
   "b": "Matthew Matro",
   "team": "Jersey Devil",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.3,
   "avgActual": 0.3,
   "avgExpected": -0.1,
   "aId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c",
   "bId": "7b2e1bed-f387-48de-a028-bdde357bb3af"
  },
  {
   "a": "Michelle Quach",
   "b": "Zach Bowe",
   "team": "Jersey Devil",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.3,
   "avgActual": 0.3,
   "avgExpected": -0.4,
   "aId": "5f0dcbe9-bb0e-496d-99d2-06f01ff2c77b",
   "bId": "eebadc3a-5763-4612-9232-d3a98ea188d6"
  },
  {
   "a": "Lou Frignito",
   "b": "Justin Bautista",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 4.7,
   "avgExpected": 4.1,
   "aId": "1afca308-dca6-4828-946a-0ca6ad1b0c44",
   "bId": "27660961-6245-4b09-aafe-359ca3205797"
  },
  {
   "a": "Cristi Landrigan",
   "b": "Kaylyn Swankoski",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": 0.3,
   "avgActual": 2.7,
   "avgExpected": 2.3,
   "aId": "1be028eb-1b92-4961-b508-fa0879c78017",
   "bId": "72949bef-7cab-4942-ab45-e5203024a8d5"
  },
  {
   "a": "Helen Liu",
   "b": "Robert Schimony",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.3,
   "avgActual": -5.3,
   "avgExpected": -6,
   "aId": "53cc1790-d8b9-4b64-a8b3-6e10b2eeb131",
   "bId": "b85c2074-a149-4382-8563-e1ff5b5d70bc"
  },
  {
   "a": "Tom Laiso",
   "b": "Shahar Gelber",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.3,
   "avgActual": -1.2,
   "avgExpected": -1.9,
   "aId": "13918154-3673-4dae-946a-2c2d4ac8863f",
   "bId": "7efd9bc6-6b2f-4e98-b785-136fea990664"
  },
  {
   "a": "Jonah Fliegelman",
   "b": "Dylan Ashbach",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.3,
   "avgActual": 2.8,
   "avgExpected": 2.2,
   "aId": "1070bcd5-fdff-4adc-8d03-460a208fe4e8",
   "bId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "a": "Shreyas Pani",
   "b": "Richa Shah",
   "team": "Monroe",
   "n": 14,
   "w": 5,
   "l": 9,
   "synergy": 0.2,
   "avgActual": -1.4,
   "avgExpected": -1.6,
   "aId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5",
   "bId": "6b80047c-ca16-4506-a2a4-ed894dc0c37f"
  },
  {
   "a": "Shreyas Pani",
   "b": "Dilan Shah",
   "team": "Monroe",
   "n": 13,
   "w": 7,
   "l": 6,
   "synergy": 0.2,
   "avgActual": -1.2,
   "avgExpected": -1.5,
   "aId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5",
   "bId": "91d23f87-e0fc-4448-890e-c3abd96c70b4"
  },
  {
   "a": "Sophia Kaufmann",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": 0.2,
   "avgActual": 0,
   "avgExpected": -0.3,
   "aId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Maanav Shah",
   "b": "Anthony Ursino",
   "team": "Monroe",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 3.6,
   "avgExpected": 3.2,
   "aId": "0a1270b0-26f6-4328-85bc-bf3f329a746e",
   "bId": "1406ff1f-3597-4128-a629-7dfd1dfe1323"
  },
  {
   "a": "Cristi Landrigan",
   "b": "Hannah Nussbaum",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 11,
   "w": 6,
   "l": 5,
   "synergy": 0.2,
   "avgActual": 1,
   "avgExpected": 0.7,
   "aId": "1be028eb-1b92-4961-b508-fa0879c78017",
   "bId": "84b7c449-501c-438d-a3eb-ee67cc92fa0e"
  },
  {
   "a": "Lou Frignito",
   "b": "Nick Meale",
   "team": "Bounce Malvern",
   "n": 21,
   "w": 17,
   "l": 4,
   "synergy": 0.2,
   "avgActual": 5.1,
   "avgExpected": 4.9,
   "aId": "1afca308-dca6-4828-946a-0ca6ad1b0c44",
   "bId": "ec0bad09-8256-49b3-ae86-3add22dd995f"
  },
  {
   "a": "Brittany Hall",
   "b": "Nathan Law",
   "team": "ACE Moorestown",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": 0.2,
   "avgActual": -0.1,
   "avgExpected": -0.5,
   "aId": "17cc768d-f6c8-484c-814e-063d17cec72f",
   "bId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a"
  },
  {
   "a": "Anushk Gupta",
   "b": "Sarah Ross",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 10,
   "w": 2,
   "l": 8,
   "synergy": 0.2,
   "avgActual": -3.3,
   "avgExpected": -3.6,
   "aId": "1a851b17-0445-4807-b476-575fd261f774",
   "bId": "261d14c5-288e-4349-a3ed-50bad4b620c1"
  },
  {
   "a": "Catherine Stewart",
   "b": "Joey Angelson",
   "team": "Jersey Pickleball Club",
   "n": 11,
   "w": 2,
   "l": 9,
   "synergy": 0.2,
   "avgActual": -2.8,
   "avgExpected": -3.1,
   "aId": "112622af-3d12-4dba-ad36-7601c8e6021c",
   "bId": "6035850e-af27-40db-bb81-f5787f344871"
  },
  {
   "a": "Chad Durkin",
   "b": "Hruday Vemparala",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 3,
   "avgExpected": 2.5,
   "aId": "54ed1c79-aaa0-486d-851b-d5a4db375b94",
   "bId": "bc3db6dc-48f5-46f3-aec3-638d15ca7285"
  },
  {
   "a": "Alyssa Tartaglia",
   "b": "Ryan Rosen",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": 0.2,
   "avgActual": -3.8,
   "avgExpected": -4.1,
   "aId": "881ed39f-f9fc-4e9d-8ed3-d13d9ebc7b13",
   "bId": "97f2b250-2030-4296-be61-63cffb17043b"
  },
  {
   "a": "Elysia Price",
   "b": "Kathleen Dougherty",
   "team": "Bounce Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.2,
   "avgActual": 0.3,
   "avgExpected": -0.2,
   "aId": "a0ca4338-b610-4630-9f41-8dfd380e1af7",
   "bId": "c929f42d-6fd4-4034-888e-ad456cda3063"
  },
  {
   "a": "Thomas Connolly",
   "b": "Kelly Arvidson",
   "team": "Flemington",
   "n": 9,
   "w": 1,
   "l": 8,
   "synergy": 0.2,
   "avgActual": -2.7,
   "avgExpected": -2.9,
   "aId": "6c1ed6bb-aa5e-4947-9656-f43e51a791c3",
   "bId": "c053f5d6-16e1-4847-b27b-49fe41f367c6"
  },
  {
   "a": "Rayna Baizman",
   "b": "Cristi Landrigan",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": 0.2,
   "avgActual": 1,
   "avgExpected": 0.8,
   "aId": "108620c9-1cbb-4ea0-846c-bc781f1decea",
   "bId": "1be028eb-1b92-4961-b508-fa0879c78017"
  },
  {
   "a": "Michael Velez",
   "b": "Alyssa Tartaglia",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.2,
   "avgActual": -1.6,
   "avgExpected": -2,
   "aId": "772b8bd9-ee55-463b-8e7d-f5e571a2f047",
   "bId": "881ed39f-f9fc-4e9d-8ed3-d13d9ebc7b13"
  },
  {
   "a": "Rayna Baizman",
   "b": "Conor Landrigan",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.2,
   "avgActual": 1.3,
   "avgExpected": 0.9,
   "aId": "108620c9-1cbb-4ea0-846c-bc781f1decea",
   "bId": "931df78f-b759-497d-ba8d-be7d3f41f668"
  },
  {
   "a": "Eric Lin",
   "b": "Morgan Fishman",
   "team": "Monroe",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.2,
   "avgActual": -1.8,
   "avgExpected": -2.2,
   "aId": "4ce1c715-b187-47c5-b6dc-d079f802499d",
   "bId": "5ccee070-0af8-4363-9ddb-6ce8ebce098f"
  },
  {
   "a": "Charlotte Healey",
   "b": "Julia Sternberg",
   "team": "Bounce Philly",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.2,
   "avgActual": -1,
   "avgExpected": -1.4,
   "aId": "bbaf3def-a87b-4537-8701-4f5ae0108b1f",
   "bId": "ccd8a76f-df3a-4ab9-97b6-bae0f860a431"
  },
  {
   "a": "Yuki Kim",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.2,
   "avgActual": -0.7,
   "avgExpected": -1.2,
   "aId": "afec0287-b62d-4aaf-977f-afb96aed0e17",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Stacy Walkowitz",
   "b": "Annemarie Mccartney",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.2,
   "avgActual": -1.5,
   "avgExpected": -1.9,
   "aId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205",
   "bId": "d08d78db-7d20-4dc2-a37b-41841c4624fd"
  },
  {
   "a": "Sidd Pathare",
   "b": "Amy Yan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 9,
   "w": 7,
   "l": 2,
   "synergy": 0.2,
   "avgActual": 2.4,
   "avgExpected": 2.2,
   "aId": "a73f249d-c1c9-4516-bc79-e9732581f098",
   "bId": "e121745d-7833-45f1-965b-67653bd4751e"
  },
  {
   "a": "Jonah Fliegelman",
   "b": "Hannah Nussbaum",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 10,
   "w": 7,
   "l": 3,
   "synergy": 0.2,
   "avgActual": 1.5,
   "avgExpected": 1.2,
   "aId": "1070bcd5-fdff-4adc-8d03-460a208fe4e8",
   "bId": "84b7c449-501c-438d-a3eb-ee67cc92fa0e"
  },
  {
   "a": "Sidd Pathare",
   "b": "Jason Makarevic",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 0.5,
   "avgExpected": 0.2,
   "aId": "a73f249d-c1c9-4516-bc79-e9732581f098",
   "bId": "f8835822-da21-4593-8b99-5665d2c2f3af"
  },
  {
   "a": "Charlie Wood",
   "b": "Margaret Robb",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.2,
   "avgActual": 1,
   "avgExpected": 0.7,
   "aId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3",
   "bId": "9bd69558-b2d9-4f5a-9cc1-177713707ab7"
  },
  {
   "a": "Rayna Baizman",
   "b": "Nahla Bernhardt",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.2,
   "avgActual": -0.3,
   "avgExpected": -0.8,
   "aId": "108620c9-1cbb-4ea0-846c-bc781f1decea",
   "bId": "9dae8c17-6878-473a-83e9-a43b434f876b"
  },
  {
   "a": "Kerrin Maurer",
   "b": "Lissa Eagles",
   "team": "Pickle House",
   "n": 11,
   "w": 10,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 4.2,
   "avgExpected": 4,
   "aId": "1d63ce3d-20c2-40ae-94ca-e8e6e458004e",
   "bId": "9ec39678-a120-45de-b8a5-897b8cf900cd"
  },
  {
   "a": "Chris Damato",
   "b": "Michael Li",
   "team": "Pickle House",
   "n": 14,
   "w": 10,
   "l": 4,
   "synergy": 0.1,
   "avgActual": 2.6,
   "avgExpected": 2.5,
   "aId": "445e89c8-a23c-440c-bd3c-7eab366bdd85",
   "bId": "dc81629b-4ff7-45c4-b38e-b3b836bc0769"
  },
  {
   "a": "Susan Ackley",
   "b": "Ross Switkes",
   "team": "Flemington",
   "n": 16,
   "w": 9,
   "l": 7,
   "synergy": 0.1,
   "avgActual": -0.4,
   "avgExpected": -0.5,
   "aId": "07a0e948-6308-4920-a6a8-1d5945552ecb",
   "bId": "eb9d0f6d-f22b-4928-9f8e-1641ed6a946b"
  },
  {
   "a": "Erika Richards",
   "b": "William Lee",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 11,
   "w": 2,
   "l": 9,
   "synergy": 0.1,
   "avgActual": -3.6,
   "avgExpected": -3.8,
   "aId": "065e606f-3722-4434-8848-28e4d10ccabd",
   "bId": "9e264c96-36cf-45a9-90ad-1e125a82c851"
  },
  {
   "a": "Erika Richards",
   "b": "Robert Schimony",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": 0.1,
   "avgActual": -4.6,
   "avgExpected": -4.9,
   "aId": "065e606f-3722-4434-8848-28e4d10ccabd",
   "bId": "b85c2074-a149-4382-8563-e1ff5b5d70bc"
  },
  {
   "a": "Rayna Baizman",
   "b": "Kaylyn Swankoski",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 15,
   "w": 9,
   "l": 6,
   "synergy": 0.1,
   "avgActual": 1.9,
   "avgExpected": 1.7,
   "aId": "108620c9-1cbb-4ea0-846c-bc781f1decea",
   "bId": "72949bef-7cab-4942-ab45-e5203024a8d5"
  },
  {
   "a": "Jonah Fliegelman",
   "b": "Kaylyn Swankoski",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.1,
   "avgActual": 5.7,
   "avgExpected": 5.4,
   "aId": "1070bcd5-fdff-4adc-8d03-460a208fe4e8",
   "bId": "72949bef-7cab-4942-ab45-e5203024a8d5"
  },
  {
   "a": "Rachel Berger",
   "b": "Caleb Perry-Abner",
   "team": "Jersey Devil",
   "n": 9,
   "w": 4,
   "l": 5,
   "synergy": 0.1,
   "avgActual": -1.9,
   "avgExpected": -2,
   "aId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3",
   "bId": "c25e04ae-a9bf-4943-858d-5b7a94261e43"
  },
  {
   "a": "Elysia Price",
   "b": "Bruno Casino",
   "team": "Bounce Philly",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.1,
   "avgActual": 1.4,
   "avgExpected": 1.3,
   "aId": "a0ca4338-b610-4630-9f41-8dfd380e1af7",
   "bId": "d195dff9-7f38-402c-8164-44640f89c3fa"
  },
  {
   "a": "Zoe Ousouljoglou",
   "b": "Paula Ro",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 2.7,
   "avgExpected": 2.5,
   "aId": "269fe355-d2eb-41b8-9e92-a1438aec65e3",
   "bId": "3cf3093b-1667-4242-9ad5-1d72fc5d24f8"
  },
  {
   "a": "Allison Tarnoff",
   "b": "Steven Fernandez",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": 0.1,
   "avgActual": 1.7,
   "avgExpected": 1.5,
   "aId": "001bf0ea-f8b1-402f-ab07-88ed85b2b510",
   "bId": "7a9bc90f-45eb-410a-a56b-a1b7c9a8145c"
  },
  {
   "a": "Krysti Maronski-Neufeldt",
   "b": "Shelah Wallace",
   "team": "ACE Moorestown",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.1,
   "avgActual": 1.8,
   "avgExpected": 1.7,
   "aId": "29a7f562-a596-421f-a62d-33409169805d",
   "bId": "fa519fb1-87ca-4a7b-9265-4aba9807929f"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Brandyn Schuchart",
   "team": "Bounce Philly",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 3.8,
   "avgExpected": 3.6,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "9d821d34-4af3-4e4a-999d-25308b75ca0f"
  },
  {
   "a": "Raneeta Sawhney-Rigby",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0.1,
   "avgActual": 0.2,
   "avgExpected": 0.1,
   "aId": "8ee2191e-34c1-4f6b-b366-5a1bbc5bcb36",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Charlotte Healey",
   "team": "Bounce Philly",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.1,
   "avgActual": 0.3,
   "avgExpected": 0.1,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "bbaf3def-a87b-4537-8701-4f5ae0108b1f"
  },
  {
   "a": "Chris Damato",
   "b": "Emily Babinsky",
   "team": "Pickle House",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": 0.1,
   "avgActual": -0.5,
   "avgExpected": -0.6,
   "aId": "445e89c8-a23c-440c-bd3c-7eab366bdd85",
   "bId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "a": "Michael Velez",
   "b": "Julia Plein",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0.1,
   "avgActual": -3.7,
   "avgExpected": -4,
   "aId": "772b8bd9-ee55-463b-8e7d-f5e571a2f047",
   "bId": "f3d99274-413c-4720-9c8d-1a71f9b2e717"
  },
  {
   "a": "Gissel Escalante",
   "b": "Ally Yan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 6,
   "l": 0,
   "synergy": 0.1,
   "avgActual": 7.3,
   "avgExpected": 7.2,
   "aId": "63221cc8-e303-4675-8dde-4fc77e871627",
   "bId": "c4eafe22-4dce-47af-978a-5e4bd5afa11a"
  },
  {
   "a": "Kerrin Maurer",
   "b": "Michael Li",
   "team": "Pickle House",
   "n": 7,
   "w": 6,
   "l": 1,
   "synergy": 0,
   "avgActual": 6,
   "avgExpected": 6,
   "aId": "1d63ce3d-20c2-40ae-94ca-e8e6e458004e",
   "bId": "dc81629b-4ff7-45c4-b38e-b3b836bc0769"
  },
  {
   "a": "Lauren Mercado",
   "b": "Michelle Quach",
   "team": "Jersey Devil",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0,
   "avgActual": -0.4,
   "avgExpected": -0.4,
   "aId": "0aa554f3-0eca-4f2d-b3d9-b277406a7435",
   "bId": "5f0dcbe9-bb0e-496d-99d2-06f01ff2c77b"
  },
  {
   "a": "Matt Schall",
   "b": "Kevin Wysoczynski",
   "team": "Jersey Pickleball Club",
   "n": 11,
   "w": 3,
   "l": 8,
   "synergy": 0,
   "avgActual": -2.7,
   "avgExpected": -2.8,
   "aId": "aa0d9944-a9d3-46d5-8650-54e894adfeb2",
   "bId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "a": "Marina Cozac",
   "b": "Kaylyn Swankoski",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": 0,
   "avgActual": 6.6,
   "avgExpected": 6.6,
   "aId": "13c8aeab-aa52-4bc2-bf23-96a2cabe4181",
   "bId": "72949bef-7cab-4942-ab45-e5203024a8d5"
  },
  {
   "a": "Yuki Kim",
   "b": "Nick Meale",
   "team": "Bounce Malvern",
   "n": 26,
   "w": 18,
   "l": 8,
   "synergy": 0,
   "avgActual": 3.4,
   "avgExpected": 3.3,
   "aId": "afec0287-b62d-4aaf-977f-afb96aed0e17",
   "bId": "ec0bad09-8256-49b3-ae86-3add22dd995f"
  },
  {
   "a": "Taylor Hartman",
   "b": "Lissa Eagles",
   "team": "Pickle House",
   "n": 16,
   "w": 8,
   "l": 8,
   "synergy": 0,
   "avgActual": -0.1,
   "avgExpected": -0.1,
   "aId": "3bf2f55b-b253-4d2a-b1b9-d5953ef1b8ec",
   "bId": "9ec39678-a120-45de-b8a5-897b8cf900cd"
  },
  {
   "a": "Kerrin Maurer",
   "b": "Taylor Hartman",
   "team": "Pickle House",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": 0,
   "avgActual": 1.4,
   "avgExpected": 1.5,
   "aId": "1d63ce3d-20c2-40ae-94ca-e8e6e458004e",
   "bId": "3bf2f55b-b253-4d2a-b1b9-d5953ef1b8ec"
  },
  {
   "a": "Sara Synn",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 9,
   "w": 3,
   "l": 6,
   "synergy": 0,
   "avgActual": -1.8,
   "avgExpected": -1.8,
   "aId": "37acfc18-a8d1-4ea0-8c21-0d830c9f4f90",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Austin Williams",
   "b": "Jen Vorel",
   "team": "Home Court",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": 0,
   "avgActual": 1.6,
   "avgExpected": 1.5,
   "aId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9",
   "bId": "f9c1683f-9cc2-4b5d-aa29-f90e5102e687"
  },
  {
   "a": "Aurora Lewis",
   "b": "Aidan Jackson",
   "team": "Home Court",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0,
   "avgActual": -1,
   "avgExpected": -1,
   "aId": "3fe06711-5561-47b8-ad95-382cd0bcff9a",
   "bId": "c821be96-b764-46ad-85a2-8927711684c5"
  },
  {
   "a": "Jenna Irwin",
   "b": "Sidd Pathare",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0,
   "avgActual": -0.7,
   "avgExpected": -0.7,
   "aId": "85e52e3b-5238-4583-8d1a-cc57f8218ef6",
   "bId": "a73f249d-c1c9-4516-bc79-e9732581f098"
  },
  {
   "a": "Taylor Hartman",
   "b": "Nick Dehmer",
   "team": "Pickle House",
   "n": 10,
   "w": 7,
   "l": 3,
   "synergy": 0,
   "avgActual": 1.3,
   "avgExpected": 1.3,
   "aId": "3bf2f55b-b253-4d2a-b1b9-d5953ef1b8ec",
   "bId": "3cd8477e-8352-44a7-916f-ac2e3c3005f2"
  },
  {
   "a": "Alex Boory",
   "b": "Bruno Casino",
   "team": "Bounce Philly",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0,
   "avgActual": 1.8,
   "avgExpected": 1.9,
   "aId": "897f1edf-63f3-4eec-bcf5-d5a1bf0be859",
   "bId": "d195dff9-7f38-402c-8164-44640f89c3fa"
  },
  {
   "a": "Krysti Maronski-Neufeldt",
   "b": "Nathan Law",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0,
   "avgActual": -1,
   "avgExpected": -0.9,
   "aId": "29a7f562-a596-421f-a62d-33409169805d",
   "bId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a"
  },
  {
   "a": "Annemarie Mccartney",
   "b": "Manny Lai",
   "team": "ACE Moorestown",
   "n": 8,
   "w": 5,
   "l": 3,
   "synergy": 0,
   "avgActual": 2.3,
   "avgExpected": 2.3,
   "aId": "d08d78db-7d20-4dc2-a37b-41841c4624fd",
   "bId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "a": "Amanda Kahriman",
   "b": "Shreyas Pani",
   "team": "Monroe",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0,
   "avgActual": -2.7,
   "avgExpected": -2.6,
   "aId": "2138af89-34bc-4ee2-9955-ff16f0997031",
   "bId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5"
  },
  {
   "a": "Robbie Oddy",
   "b": "Christine Ferraez",
   "team": "Flemington",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": 0,
   "avgActual": 2,
   "avgExpected": 2,
   "aId": "cc1d39e6-1550-41b8-bb47-4118be5f9ba6",
   "bId": "ffe0a04b-eb97-4dda-8bc0-0ebe0fd1089e"
  },
  {
   "a": "Alex Boory",
   "b": "Rachel Alfano",
   "team": "Bounce Philly",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0,
   "avgActual": 1.2,
   "avgExpected": 1.2,
   "aId": "897f1edf-63f3-4eec-bcf5-d5a1bf0be859",
   "bId": "ce7aca89-06ac-4cd9-8944-a482216ffd58"
  },
  {
   "a": "Eva Danieli",
   "b": "Sarah Nazario",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0,
   "avgActual": -5.5,
   "avgExpected": -5.5,
   "aId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae",
   "bId": "d457bcf7-383d-4b25-a7a9-a456e5803087"
  },
  {
   "a": "Suzi Battison",
   "b": "Kelly Arvidson",
   "team": "Flemington",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0,
   "avgActual": 2,
   "avgExpected": 2,
   "aId": "40579892-d9bf-4d1d-9417-5830d5d45093",
   "bId": "c053f5d6-16e1-4847-b27b-49fe41f367c6"
  },
  {
   "a": "Patrick Ryan",
   "b": "Tim Dowd",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0,
   "avgActual": 1,
   "avgExpected": 0.9,
   "aId": "8344fbda-35c2-4ce0-94ad-158090d2d5ba",
   "bId": "b7555b30-f1b5-4d44-9eff-dffd3e1b1b28"
  },
  {
   "a": "Maeve Mcgowan",
   "b": "Michelle Quach",
   "team": "Jersey Devil",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0,
   "avgActual": -1,
   "avgExpected": -1,
   "aId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c",
   "bId": "5f0dcbe9-bb0e-496d-99d2-06f01ff2c77b"
  },
  {
   "a": "Brittany Hall",
   "b": "Shelah Wallace",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0,
   "avgActual": 1.8,
   "avgExpected": 1.8,
   "aId": "17cc768d-f6c8-484c-814e-063d17cec72f",
   "bId": "fa519fb1-87ca-4a7b-9265-4aba9807929f"
  },
  {
   "a": "Elliot Stevens",
   "b": "Aurora Lewis",
   "team": "Home Court",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": 0,
   "avgActual": -3,
   "avgExpected": -3.1,
   "aId": "3c27afe7-2382-44c1-a50d-cf7326aa325a",
   "bId": "3fe06711-5561-47b8-ad95-382cd0bcff9a"
  },
  {
   "a": "Andrew Wakefield",
   "b": "Dylan Ashbach",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0,
   "avgActual": 0.3,
   "avgExpected": 0.3,
   "aId": "5f429a7f-18c6-49e3-a804-6aa2a930f09c",
   "bId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "a": "Yuki Kim",
   "b": "Scotland Reynolds",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0,
   "avgActual": 2.6,
   "avgExpected": 2.6,
   "aId": "afec0287-b62d-4aaf-977f-afb96aed0e17",
   "bId": "f73639c7-39ff-4cb8-b5a1-09c073c5c7b3"
  },
  {
   "a": "Michelle Quach",
   "b": "Rachel Berger",
   "team": "Jersey Devil",
   "n": 7,
   "w": 2,
   "l": 5,
   "synergy": 0,
   "avgActual": -1.1,
   "avgExpected": -1.1,
   "aId": "5f0dcbe9-bb0e-496d-99d2-06f01ff2c77b",
   "bId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3"
  },
  {
   "a": "Anushk Gupta",
   "b": "Michael Velez",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0,
   "avgActual": -0.7,
   "avgExpected": -0.6,
   "aId": "1a851b17-0445-4807-b476-575fd261f774",
   "bId": "772b8bd9-ee55-463b-8e7d-f5e571a2f047"
  },
  {
   "a": "Richa Shah",
   "b": "Dilan Shah",
   "team": "Monroe",
   "n": 14,
   "w": 2,
   "l": 12,
   "synergy": -0.1,
   "avgActual": -3.3,
   "avgExpected": -3.2,
   "aId": "6b80047c-ca16-4506-a2a4-ed894dc0c37f",
   "bId": "91d23f87-e0fc-4448-890e-c3abd96c70b4"
  },
  {
   "a": "Anisha Malhotra",
   "b": "Amy Yan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 3.8,
   "avgExpected": 3.9,
   "aId": "2aa8b268-8c06-4453-9706-048009bf6af3",
   "bId": "e121745d-7833-45f1-965b-67653bd4751e"
  },
  {
   "a": "Shreyas Pani",
   "b": "Eric Lin",
   "team": "Monroe",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 1.6,
   "avgExpected": 1.7,
   "aId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5",
   "bId": "4ce1c715-b187-47c5-b6dc-d079f802499d"
  },
  {
   "a": "Anthony Ursino",
   "b": "Shreyas Pani",
   "team": "Monroe",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 0.7,
   "avgExpected": 0.9,
   "aId": "1406ff1f-3597-4128-a629-7dfd1dfe1323",
   "bId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5"
  },
  {
   "a": "Chris Long",
   "b": "Jason Makarevic",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 15,
   "w": 9,
   "l": 6,
   "synergy": -0.1,
   "avgActual": -0.6,
   "avgExpected": -0.5,
   "aId": "f7f6ce2d-1cbb-45f9-ad8f-e42b89b99554",
   "bId": "f8835822-da21-4593-8b99-5665d2c2f3af"
  },
  {
   "a": "Ryan Rosen",
   "b": "Claudya Elefante",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 8,
   "w": 3,
   "l": 5,
   "synergy": -0.1,
   "avgActual": -2.1,
   "avgExpected": -2,
   "aId": "97f2b250-2030-4296-be61-63cffb17043b",
   "bId": "c6a7f237-8e09-45e4-b34e-d179e46b61b1"
  },
  {
   "a": "Danielle Bernero",
   "b": "Michelle Quach",
   "team": "Jersey Devil",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.1,
   "avgActual": -0.7,
   "avgExpected": -0.5,
   "aId": "317f260e-551b-4f91-ab92-71440e5f05be",
   "bId": "5f0dcbe9-bb0e-496d-99d2-06f01ff2c77b"
  },
  {
   "a": "Cristi Landrigan",
   "b": "Conor Landrigan",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 13,
   "w": 9,
   "l": 4,
   "synergy": -0.1,
   "avgActual": 2.7,
   "avgExpected": 2.8,
   "aId": "1be028eb-1b92-4961-b508-fa0879c78017",
   "bId": "931df78f-b759-497d-ba8d-be7d3f41f668"
  },
  {
   "a": "Anita Buggins",
   "b": "Stacy Walkowitz",
   "team": "ACE Moorestown",
   "n": 9,
   "w": 8,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 2.2,
   "avgExpected": 2.3,
   "aId": "2ea90a18-1ef3-4ade-a855-2a3fd178abd7",
   "bId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205"
  },
  {
   "a": "Charlotte Healey",
   "b": "Alexander Tong",
   "team": "Bounce Philly",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": -0.1,
   "avgActual": 0.8,
   "avgExpected": 0.9,
   "aId": "bbaf3def-a87b-4537-8701-4f5ae0108b1f",
   "bId": "d8d64dde-4ffb-4c49-aaa6-537b09c9c8d5"
  },
  {
   "a": "Sarah Ross",
   "b": "Alyssa Tartaglia",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -0.1,
   "avgActual": -4.7,
   "avgExpected": -4.5,
   "aId": "261d14c5-288e-4349-a3ed-50bad4b620c1",
   "bId": "881ed39f-f9fc-4e9d-8ed3-d13d9ebc7b13"
  },
  {
   "a": "Alex Abad",
   "b": "Ashwin Korde",
   "team": "Bounce Philly",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.1,
   "avgActual": -4.3,
   "avgExpected": -4.2,
   "aId": "bc881ebc-7a42-43be-b1b2-9c29c59a4132",
   "bId": "f9f521ee-5f27-4f61-b4e0-4e0b9ad09aee"
  },
  {
   "a": "Anthony Ursino",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 2.2,
   "avgExpected": 2.3,
   "aId": "1406ff1f-3597-4128-a629-7dfd1dfe1323",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Tom Laiso",
   "b": "Eva Danieli",
   "team": "Jersey Pickleball Club",
   "n": 7,
   "w": 3,
   "l": 4,
   "synergy": -0.1,
   "avgActual": -0.6,
   "avgExpected": -0.5,
   "aId": "13918154-3673-4dae-946a-2c2d4ac8863f",
   "bId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae"
  },
  {
   "a": "Erika Richards",
   "b": "Alyssa Tartaglia",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 7,
   "w": 0,
   "l": 7,
   "synergy": -0.1,
   "avgActual": -6.9,
   "avgExpected": -6.7,
   "aId": "065e606f-3722-4434-8848-28e4d10ccabd",
   "bId": "881ed39f-f9fc-4e9d-8ed3-d13d9ebc7b13"
  },
  {
   "a": "Chris Tabeling",
   "b": "Teresa Wang",
   "team": "Bounce Malvern",
   "n": 14,
   "w": 9,
   "l": 5,
   "synergy": -0.1,
   "avgActual": 1.6,
   "avgExpected": 1.7,
   "aId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76",
   "bId": "741de6b9-5fe7-49aa-9c55-5ff4050bb7a1"
  },
  {
   "a": "Alex Abad",
   "b": "Alexander Tong",
   "team": "Bounce Philly",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.1,
   "avgActual": -0.2,
   "avgExpected": -0.1,
   "aId": "bc881ebc-7a42-43be-b1b2-9c29c59a4132",
   "bId": "d8d64dde-4ffb-4c49-aaa6-537b09c9c8d5"
  },
  {
   "a": "Elysia Price",
   "b": "Alex Abad",
   "team": "Bounce Philly",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.1,
   "avgActual": 1.8,
   "avgExpected": 2,
   "aId": "a0ca4338-b610-4630-9f41-8dfd380e1af7",
   "bId": "bc881ebc-7a42-43be-b1b2-9c29c59a4132"
  },
  {
   "a": "Megan Harvey",
   "b": "Nick Meale",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 2.7,
   "avgExpected": 2.9,
   "aId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161",
   "bId": "ec0bad09-8256-49b3-ae86-3add22dd995f"
  },
  {
   "a": "Arianna Haresign",
   "b": "Zach Bowe",
   "team": "Jersey Devil",
   "n": 16,
   "w": 12,
   "l": 4,
   "synergy": -0.1,
   "avgActual": 3.1,
   "avgExpected": 3.3,
   "aId": "556f84fc-4f7c-4199-a104-6e906d71605c",
   "bId": "eebadc3a-5763-4612-9232-d3a98ea188d6"
  },
  {
   "a": "Krysti Maronski-Neufeldt",
   "b": "Manny Lai",
   "team": "ACE Moorestown",
   "n": 7,
   "w": 3,
   "l": 4,
   "synergy": -0.1,
   "avgActual": -1.1,
   "avgExpected": -1,
   "aId": "29a7f562-a596-421f-a62d-33409169805d",
   "bId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "a": "Allison Tarnoff",
   "b": "Kenoa Tio",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.1,
   "avgActual": 0.4,
   "avgExpected": 0.5,
   "aId": "001bf0ea-f8b1-402f-ab07-88ed85b2b510",
   "bId": "10e9980e-34bf-43ea-b246-3280bca79efb"
  },
  {
   "a": "Tom Laiso",
   "b": "Simon Rosenwasser",
   "team": "Jersey Pickleball Club",
   "n": 7,
   "w": 1,
   "l": 6,
   "synergy": -0.1,
   "avgActual": -2.3,
   "avgExpected": -2.1,
   "aId": "13918154-3673-4dae-946a-2c2d4ac8863f",
   "bId": "369dca37-2d15-4559-96d1-26a78df236a1"
  },
  {
   "a": "Ali Husain",
   "b": "Morgan Fishman",
   "team": "Monroe",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.1,
   "avgActual": -1.7,
   "avgExpected": -1.6,
   "aId": "09d614ca-a9b2-44b6-a402-51046c6883af",
   "bId": "5ccee070-0af8-4363-9ddb-6ce8ebce098f"
  },
  {
   "a": "Rayna Baizman",
   "b": "Dylan Ashbach",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 0,
   "avgExpected": 0.2,
   "aId": "108620c9-1cbb-4ea0-846c-bc781f1decea",
   "bId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "a": "Elliot Stevens",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -0.1,
   "avgActual": -0.8,
   "avgExpected": -0.6,
   "aId": "3c27afe7-2382-44c1-a50d-cf7326aa325a",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Hector Irizarry",
   "b": "Annemarie Mccartney",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.1,
   "avgActual": 1,
   "avgExpected": 1.3,
   "aId": "a50a69d0-0a8c-4241-b768-846b1591d180",
   "bId": "d08d78db-7d20-4dc2-a37b-41841c4624fd"
  },
  {
   "a": "Camrin Cronheim",
   "b": "James Cannizzaro",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": -0.1,
   "avgActual": -2.4,
   "avgExpected": -2.2,
   "aId": "8143def5-d564-4010-8258-ccb71cd481f1",
   "bId": "9f2987f3-a389-4d47-9dcd-e619d94cbc18"
  },
  {
   "a": "Sarah Kline",
   "b": "Scotland Reynolds",
   "team": "Bounce Malvern",
   "n": 10,
   "w": 7,
   "l": 3,
   "synergy": -0.1,
   "avgActual": 1.9,
   "avgExpected": 2,
   "aId": "b122f262-f81d-4fb2-9f11-c473d18a4260",
   "bId": "f73639c7-39ff-4cb8-b5a1-09c073c5c7b3"
  },
  {
   "a": "Angela Luo",
   "b": "Morgan Fishman",
   "team": "Monroe",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.2,
   "avgActual": -4,
   "avgExpected": -3.5,
   "aId": "0cb538a5-0d5d-47a7-b854-38394ac9652f",
   "bId": "5ccee070-0af8-4363-9ddb-6ce8ebce098f"
  },
  {
   "a": "Yoyo Shen",
   "b": "Emily Babinsky",
   "team": "Pickle House",
   "n": 17,
   "w": 13,
   "l": 4,
   "synergy": -0.2,
   "avgActual": 2.5,
   "avgExpected": 2.8,
   "aId": "9d47a1aa-c44c-4ddd-8953-dc40f79b1016",
   "bId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "a": "Suzi Battison",
   "b": "Ross Switkes",
   "team": "Flemington",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": -0.2,
   "avgActual": 2,
   "avgExpected": 2.3,
   "aId": "40579892-d9bf-4d1d-9417-5830d5d45093",
   "bId": "eb9d0f6d-f22b-4928-9f8e-1641ed6a946b"
  },
  {
   "a": "Zach Hollmann",
   "b": "Yoyo Shen",
   "team": "Pickle House",
   "n": 16,
   "w": 11,
   "l": 5,
   "synergy": -0.2,
   "avgActual": 1.2,
   "avgExpected": 1.4,
   "aId": "8aef2d8a-0bd4-45df-b5d1-1a120a81ef0f",
   "bId": "9d47a1aa-c44c-4ddd-8953-dc40f79b1016"
  },
  {
   "a": "Sarah Ross",
   "b": "Claudya Elefante",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 10,
   "w": 2,
   "l": 8,
   "synergy": -0.2,
   "avgActual": -2.9,
   "avgExpected": -2.6,
   "aId": "261d14c5-288e-4349-a3ed-50bad4b620c1",
   "bId": "c6a7f237-8e09-45e4-b34e-d179e46b61b1"
  },
  {
   "a": "Sheila Siu",
   "b": "Ken Velarde",
   "team": "Home Court",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.2,
   "avgActual": -1.2,
   "avgExpected": -0.8,
   "aId": "25879a0b-5df5-4c12-9066-4aaaf4e6cbc0",
   "bId": "25aa47d0-76b8-48be-a5be-b1d33b423e82"
  },
  {
   "a": "Tin Wai Kwan",
   "b": "Matt Schall",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.2,
   "avgActual": 0,
   "avgExpected": 0.4,
   "aId": "22fe1980-7ef9-4026-8c76-a39534431c6b",
   "bId": "aa0d9944-a9d3-46d5-8650-54e894adfeb2"
  },
  {
   "a": "Harriet Levin",
   "b": "Nick Meale",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.2,
   "avgActual": 0.6,
   "avgExpected": 0.9,
   "aId": "aeff8297-a479-4b3b-9a49-72c410ac8e26",
   "bId": "ec0bad09-8256-49b3-ae86-3add22dd995f"
  },
  {
   "a": "Shashank Kamdar",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -0.2,
   "avgActual": -2.8,
   "avgExpected": -2.4,
   "aId": "56db4b56-6166-437f-8ece-26576b7042e5",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Taylor Hartman",
   "b": "Yoyo Shen",
   "team": "Pickle House",
   "n": 10,
   "w": 3,
   "l": 7,
   "synergy": -0.2,
   "avgActual": -0.8,
   "avgExpected": -0.5,
   "aId": "3bf2f55b-b253-4d2a-b1b9-d5953ef1b8ec",
   "bId": "9d47a1aa-c44c-4ddd-8953-dc40f79b1016"
  },
  {
   "a": "Chris Damato",
   "b": "Zach Hollmann",
   "team": "Pickle House",
   "n": 11,
   "w": 4,
   "l": 7,
   "synergy": -0.2,
   "avgActual": -0.1,
   "avgExpected": 0.1,
   "aId": "445e89c8-a23c-440c-bd3c-7eab366bdd85",
   "bId": "8aef2d8a-0bd4-45df-b5d1-1a120a81ef0f"
  },
  {
   "a": "Sebastian Ferrer",
   "b": "Kevin Wysoczynski",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.2,
   "avgActual": -1.3,
   "avgExpected": -0.9,
   "aId": "5c354e5d-09ba-4d09-a8c4-76e0fb7eb78a",
   "bId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "a": "Adrienne Butrymowicz",
   "b": "Joey Angelson",
   "team": "Jersey Pickleball Club",
   "n": 8,
   "w": 2,
   "l": 6,
   "synergy": -0.2,
   "avgActual": -2.9,
   "avgExpected": -2.6,
   "aId": "279df046-e022-4adf-a5ea-4072a29d9622",
   "bId": "6035850e-af27-40db-bb81-f5787f344871"
  },
  {
   "a": "Anushk Gupta",
   "b": "Ryan Rosen",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 13,
   "w": 2,
   "l": 11,
   "synergy": -0.2,
   "avgActual": -3.7,
   "avgExpected": -3.4,
   "aId": "1a851b17-0445-4807-b476-575fd261f774",
   "bId": "97f2b250-2030-4296-be61-63cffb17043b"
  },
  {
   "a": "Ali Husain",
   "b": "Amanda Kahriman",
   "team": "Monroe",
   "n": 8,
   "w": 5,
   "l": 3,
   "synergy": -0.2,
   "avgActual": -0.1,
   "avgExpected": 0.2,
   "aId": "09d614ca-a9b2-44b6-a402-51046c6883af",
   "bId": "2138af89-34bc-4ee2-9955-ff16f0997031"
  },
  {
   "a": "Ali Husain",
   "b": "Amalia Ditrapani",
   "team": "Monroe",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.2,
   "avgActual": 0.8,
   "avgExpected": 1.1,
   "aId": "09d614ca-a9b2-44b6-a402-51046c6883af",
   "bId": "32ac3308-4ddd-496b-8942-ca2422322c06"
  },
  {
   "a": "Camrin Cronheim",
   "b": "Jenna Irwin",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 8,
   "w": 3,
   "l": 5,
   "synergy": -0.2,
   "avgActual": 1,
   "avgExpected": 1.4,
   "aId": "8143def5-d564-4010-8258-ccb71cd481f1",
   "bId": "85e52e3b-5238-4583-8d1a-cc57f8218ef6"
  },
  {
   "a": "Lauren Mercado",
   "b": "Caleb Perry-Abner",
   "team": "Jersey Devil",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": -0.2,
   "avgActual": -4.3,
   "avgExpected": -4,
   "aId": "0aa554f3-0eca-4f2d-b3d9-b277406a7435",
   "bId": "c25e04ae-a9bf-4943-858d-5b7a94261e43"
  },
  {
   "a": "Ali Husain",
   "b": "Eric Lin",
   "team": "Monroe",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": -0.2,
   "avgActual": 1.2,
   "avgExpected": 1.5,
   "aId": "09d614ca-a9b2-44b6-a402-51046c6883af",
   "bId": "4ce1c715-b187-47c5-b6dc-d079f802499d"
  },
  {
   "a": "Justin Bautista",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.2,
   "avgActual": 0.7,
   "avgExpected": 1.2,
   "aId": "27660961-6245-4b09-aafe-359ca3205797",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Sophia Kaufmann",
   "b": "Dilan Shah",
   "team": "Monroe",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.2,
   "avgActual": -3,
   "avgExpected": -2.5,
   "aId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e",
   "bId": "91d23f87-e0fc-4448-890e-c3abd96c70b4"
  },
  {
   "a": "Maeve Mcgowan",
   "b": "Michaela Pierznik",
   "team": "Jersey Devil",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.2,
   "avgActual": 0.5,
   "avgExpected": 0.9,
   "aId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c",
   "bId": "c885c4ae-2685-4fc8-9b35-40cf9f465915"
  },
  {
   "a": "Adrienne Butrymowicz",
   "b": "Kevin Wysoczynski",
   "team": "Jersey Pickleball Club",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -0.2,
   "avgActual": -2,
   "avgExpected": -1.6,
   "aId": "279df046-e022-4adf-a5ea-4072a29d9622",
   "bId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "a": "Joey Angelson",
   "b": "Margaret Robb",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.2,
   "avgActual": -1,
   "avgExpected": -0.6,
   "aId": "6035850e-af27-40db-bb81-f5787f344871",
   "bId": "9bd69558-b2d9-4f5a-9cc1-177713707ab7"
  },
  {
   "a": "Sarah Kline",
   "b": "Vince Ha",
   "team": "Bounce Malvern",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.2,
   "avgActual": -1.5,
   "avgExpected": -1.2,
   "aId": "b122f262-f81d-4fb2-9f11-c473d18a4260",
   "bId": "e8ff72be-37a6-464e-8e88-bfb034ffcd9d"
  },
  {
   "a": "Anthony Ursino",
   "b": "Sophia Kaufmann",
   "team": "Monroe",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": -0.3,
   "avgActual": -4.5,
   "avgExpected": -3.9,
   "aId": "1406ff1f-3597-4128-a629-7dfd1dfe1323",
   "bId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e"
  },
  {
   "a": "Suzi Battison",
   "b": "Robbie Oddy",
   "team": "Flemington",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.3,
   "avgActual": 1.2,
   "avgExpected": 1.6,
   "aId": "40579892-d9bf-4d1d-9417-5830d5d45093",
   "bId": "cc1d39e6-1550-41b8-bb47-4118be5f9ba6"
  },
  {
   "a": "Ryan Furman",
   "b": "Michaela Pierznik",
   "team": "Jersey Devil",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.3,
   "avgActual": 1,
   "avgExpected": 1.6,
   "aId": "a89121dd-192b-486d-b39d-18ee8447d641",
   "bId": "c885c4ae-2685-4fc8-9b35-40cf9f465915"
  },
  {
   "a": "Erika Richards",
   "b": "Lilie Sen",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -3.2,
   "avgExpected": -2.6,
   "aId": "065e606f-3722-4434-8848-28e4d10ccabd",
   "bId": "3aa34138-1989-4d89-b656-3e0c44b23b6f"
  },
  {
   "a": "Ryan Rosen",
   "b": "Will Delaney",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.3,
   "avgActual": -1,
   "avgExpected": -0.4,
   "aId": "97f2b250-2030-4296-be61-63cffb17043b",
   "bId": "a242cd39-8574-444a-99dc-95967faad87b"
  },
  {
   "a": "Yoyo Shen",
   "b": "Dipen Bhatt",
   "team": "Pickle House",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -1.4,
   "avgExpected": -0.9,
   "aId": "9d47a1aa-c44c-4ddd-8953-dc40f79b1016",
   "bId": "fe8af1d3-ff62-430d-90af-32794cc7b912"
  },
  {
   "a": "Taylor Hartman",
   "b": "Emily Babinsky",
   "team": "Pickle House",
   "n": 11,
   "w": 9,
   "l": 2,
   "synergy": -0.3,
   "avgActual": 2.6,
   "avgExpected": 3.1,
   "aId": "3bf2f55b-b253-4d2a-b1b9-d5953ef1b8ec",
   "bId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "a": "Zoe Ousouljoglou",
   "b": "Gissel Escalante",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": -0.3,
   "avgActual": 3.3,
   "avgExpected": 3.8,
   "aId": "269fe355-d2eb-41b8-9e92-a1438aec65e3",
   "bId": "63221cc8-e303-4675-8dde-4fc77e871627"
  },
  {
   "a": "Zach Hollmann",
   "b": "Dipen Bhatt",
   "team": "Pickle House",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -0.3,
   "avgActual": -4.7,
   "avgExpected": -4.2,
   "aId": "8aef2d8a-0bd4-45df-b5d1-1a120a81ef0f",
   "bId": "fe8af1d3-ff62-430d-90af-32794cc7b912"
  },
  {
   "a": "Teresa Wang",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.3,
   "avgActual": 2.3,
   "avgExpected": 3.1,
   "aId": "741de6b9-5fe7-49aa-9c55-5ff4050bb7a1",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Rachel Alfano",
   "team": "Bounce Philly",
   "n": 13,
   "w": 9,
   "l": 4,
   "synergy": -0.3,
   "avgActual": 3.3,
   "avgExpected": 3.7,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "ce7aca89-06ac-4cd9-8944-a482216ffd58"
  },
  {
   "a": "Noah Goding",
   "b": "Aidan Jackson",
   "team": "Home Court",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -3.7,
   "avgExpected": -3,
   "aId": "80138d68-a74a-4f8c-aea1-7d31e682efa8",
   "bId": "c821be96-b764-46ad-85a2-8927711684c5"
  },
  {
   "a": "Tom Laiso",
   "b": "Sebastian Ferrer",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -0.2,
   "avgExpected": 0.4,
   "aId": "13918154-3673-4dae-946a-2c2d4ac8863f",
   "bId": "5c354e5d-09ba-4d09-a8c4-76e0fb7eb78a"
  },
  {
   "a": "Mark Kilimnik",
   "b": "Alexander Tong",
   "team": "Bounce Philly",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.3,
   "avgActual": -1.3,
   "avgExpected": -0.6,
   "aId": "d6c15f91-4cc9-4612-8ec3-8f4ebd4e0cc1",
   "bId": "d8d64dde-4ffb-4c49-aaa6-537b09c9c8d5"
  },
  {
   "a": "Chris Tabeling",
   "b": "Harriet Levin",
   "team": "Bounce Malvern",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -2.7,
   "avgExpected": -2.2,
   "aId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76",
   "bId": "aeff8297-a479-4b3b-9a49-72c410ac8e26"
  },
  {
   "a": "Matthew Matro",
   "b": "Zach Bowe",
   "team": "Jersey Devil",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.3,
   "avgActual": 1,
   "avgExpected": 1.8,
   "aId": "7b2e1bed-f387-48de-a028-bdde357bb3af",
   "bId": "eebadc3a-5763-4612-9232-d3a98ea188d6"
  },
  {
   "a": "Lou Frignito",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.3,
   "avgActual": 4.2,
   "avgExpected": 4.7,
   "aId": "1afca308-dca6-4828-946a-0ca6ad1b0c44",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Johny Mario",
   "b": "Tyler Arsenault",
   "team": "Jersey Devil",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -1.3,
   "avgExpected": -0.9,
   "aId": "831c9fae-38c6-4961-8664-634087f5f2f9",
   "bId": "e76d2d63-f7dc-40e7-aca2-d9b3aecf4d3e"
  },
  {
   "a": "Stacy Walkowitz",
   "b": "Manny Lai",
   "team": "ACE Moorestown",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": -0.3,
   "avgActual": 2.6,
   "avgExpected": 3.2,
   "aId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205",
   "bId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "a": "Chris Tabeling",
   "b": "Sarah Kline",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.3,
   "avgActual": 1,
   "avgExpected": 1.7,
   "aId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76",
   "bId": "b122f262-f81d-4fb2-9f11-c473d18a4260"
  },
  {
   "a": "Ben Mead",
   "b": "Hector Irizarry",
   "team": "ACE Moorestown",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.3,
   "avgActual": 1.2,
   "avgExpected": 1.7,
   "aId": "7858dda8-168b-4a84-8d5d-7a6571e9313a",
   "bId": "a50a69d0-0a8c-4241-b768-846b1591d180"
  },
  {
   "a": "Ben Mead",
   "b": "Garv Singhal",
   "team": "ACE Moorestown",
   "n": 11,
   "w": 5,
   "l": 6,
   "synergy": -0.3,
   "avgActual": 1.1,
   "avgExpected": 1.5,
   "aId": "7858dda8-168b-4a84-8d5d-7a6571e9313a",
   "bId": "c89e87b8-33ef-49fe-81fb-59fa5b49e93a"
  },
  {
   "a": "Lauren Mercado",
   "b": "Matthew Chen",
   "team": "Jersey Devil",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -2.4,
   "avgExpected": -1.9,
   "aId": "0aa554f3-0eca-4f2d-b3d9-b277406a7435",
   "bId": "68e9ac74-5119-4dbb-8503-72bcdbade183"
  },
  {
   "a": "Andrew Cooley",
   "b": "Aidan Jackson",
   "team": "Home Court",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -5.3,
   "avgExpected": -4.6,
   "aId": "4bc5dc80-f744-41e1-ab6e-a02c600abed8",
   "bId": "c821be96-b764-46ad-85a2-8927711684c5"
  },
  {
   "a": "Sara Synn",
   "b": "Sophia Kaufmann",
   "team": "Monroe",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.3,
   "avgActual": -5.7,
   "avgExpected": -5.2,
   "aId": "37acfc18-a8d1-4ea0-8c21-0d830c9f4f90",
   "bId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Dustin Rabinowitz",
   "team": "Bounce Philly",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.3,
   "avgActual": 0.6,
   "avgExpected": 1.1,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "d23839c0-334b-4423-9305-0c6281523d5d"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Bruno Casino",
   "team": "Bounce Philly",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.3,
   "avgActual": 3.3,
   "avgExpected": 3.9,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "d195dff9-7f38-402c-8164-44640f89c3fa"
  },
  {
   "a": "Gissel Escalante",
   "b": "James Cannizzaro",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": -0.3,
   "avgActual": 1.9,
   "avgExpected": 2.3,
   "aId": "63221cc8-e303-4675-8dde-4fc77e871627",
   "bId": "9f2987f3-a389-4d47-9dcd-e619d94cbc18"
  },
  {
   "a": "Adam Beck",
   "b": "Ryan Rosen",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.3,
   "avgActual": -2.3,
   "avgExpected": -1.5,
   "aId": "7d836ecc-e553-4966-9c12-2dc698a545d0",
   "bId": "97f2b250-2030-4296-be61-63cffb17043b"
  },
  {
   "a": "Elliot Stevens",
   "b": "Raneeta Sawhney-Rigby",
   "team": "Home Court",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.3,
   "avgActual": -3.7,
   "avgExpected": -2.9,
   "aId": "3c27afe7-2382-44c1-a50d-cf7326aa325a",
   "bId": "8ee2191e-34c1-4f6b-b366-5a1bbc5bcb36"
  },
  {
   "a": "James Cannizzaro",
   "b": "Ally Yan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": -0.3,
   "avgActual": 3.5,
   "avgExpected": 4.2,
   "aId": "9f2987f3-a389-4d47-9dcd-e619d94cbc18",
   "bId": "c4eafe22-4dce-47af-978a-5e4bd5afa11a"
  },
  {
   "a": "Eva Danieli",
   "b": "Vladyslav Dubinin",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.3,
   "avgActual": -1.5,
   "avgExpected": -0.9,
   "aId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae",
   "bId": "95d56ea3-7923-4cdd-9946-05a9b7f6634c"
  },
  {
   "a": "Maanav Shah",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 10,
   "w": 9,
   "l": 1,
   "synergy": -0.4,
   "avgActual": 5.8,
   "avgExpected": 6.3,
   "aId": "0a1270b0-26f6-4328-85bc-bf3f329a746e",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Anthony Ursino",
   "b": "Morgan Fishman",
   "team": "Monroe",
   "n": 11,
   "w": 3,
   "l": 8,
   "synergy": -0.4,
   "avgActual": -2.6,
   "avgExpected": -2,
   "aId": "1406ff1f-3597-4128-a629-7dfd1dfe1323",
   "bId": "5ccee070-0af8-4363-9ddb-6ce8ebce098f"
  },
  {
   "a": "Marina Cozac",
   "b": "Hannah Nussbaum",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": -0.4,
   "avgActual": 3.6,
   "avgExpected": 4.1,
   "aId": "13c8aeab-aa52-4bc2-bf23-96a2cabe4181",
   "bId": "84b7c449-501c-438d-a3eb-ee67cc92fa0e"
  },
  {
   "a": "Harriet Levin",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 7,
   "w": 2,
   "l": 5,
   "synergy": -0.4,
   "avgActual": -1.3,
   "avgExpected": -0.7,
   "aId": "aeff8297-a479-4b3b-9a49-72c410ac8e26",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Andrew Wakefield",
   "b": "Varun Prakash",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.4,
   "avgActual": 0.4,
   "avgExpected": 1.1,
   "aId": "5f429a7f-18c6-49e3-a804-6aa2a930f09c",
   "bId": "67dbfc4f-20f7-4299-bc2f-6cc70cf747ab"
  },
  {
   "a": "Shashank Kamdar",
   "b": "Nick Meale",
   "team": "Bounce Malvern",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": -0.4,
   "avgActual": 4,
   "avgExpected": 4.9,
   "aId": "56db4b56-6166-437f-8ece-26576b7042e5",
   "bId": "ec0bad09-8256-49b3-ae86-3add22dd995f"
  },
  {
   "a": "Anushk Gupta",
   "b": "Robert Schimony",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.4,
   "avgActual": -5.4,
   "avgExpected": -4.8,
   "aId": "1a851b17-0445-4807-b476-575fd261f774",
   "bId": "b85c2074-a149-4382-8563-e1ff5b5d70bc"
  },
  {
   "a": "Joey Angelson",
   "b": "Matt Schall",
   "team": "Jersey Pickleball Club",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.4,
   "avgActual": -4,
   "avgExpected": -3.3,
   "aId": "6035850e-af27-40db-bb81-f5787f344871",
   "bId": "aa0d9944-a9d3-46d5-8650-54e894adfeb2"
  },
  {
   "a": "Mickey Cook",
   "b": "Dipen Bhatt",
   "team": "Pickle House",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -0.4,
   "avgActual": -4,
   "avgExpected": -3.3,
   "aId": "3babc519-f395-4ef7-8f6f-b38d25c139d0",
   "bId": "fe8af1d3-ff62-430d-90af-32794cc7b912"
  },
  {
   "a": "Julia Sternberg",
   "b": "Bruno Casino",
   "team": "Bounce Philly",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.4,
   "avgActual": -0.2,
   "avgExpected": 0.5,
   "aId": "ccd8a76f-df3a-4ab9-97b6-bae0f860a431",
   "bId": "d195dff9-7f38-402c-8164-44640f89c3fa"
  },
  {
   "a": "Harriet Levin",
   "b": "Zyril Carilo",
   "team": "Bounce Malvern",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.4,
   "avgActual": -5,
   "avgExpected": -4.1,
   "aId": "aeff8297-a479-4b3b-9a49-72c410ac8e26",
   "bId": "b4efc48a-f302-4d27-8c35-0dac1e68eec8"
  },
  {
   "a": "Chris Tabeling",
   "b": "Yuki Kim",
   "team": "Bounce Malvern",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.4,
   "avgActual": 0.7,
   "avgExpected": 1.3,
   "aId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76",
   "bId": "afec0287-b62d-4aaf-977f-afb96aed0e17"
  },
  {
   "a": "Susan Ackley",
   "b": "Patrick Ryan",
   "team": "Flemington",
   "n": 7,
   "w": 3,
   "l": 4,
   "synergy": -0.4,
   "avgActual": -2.3,
   "avgExpected": -1.6,
   "aId": "07a0e948-6308-4920-a6a8-1d5945552ecb",
   "bId": "8344fbda-35c2-4ce0-94ad-158090d2d5ba"
  },
  {
   "a": "Brittany Hall",
   "b": "Jack Blumberg",
   "team": "ACE Moorestown",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.4,
   "avgActual": -2,
   "avgExpected": -1.3,
   "aId": "17cc768d-f6c8-484c-814e-063d17cec72f",
   "bId": "f2929b28-a6ee-45e5-9846-da957b6d8734"
  },
  {
   "a": "Rachel Berger",
   "b": "Zach Bowe",
   "team": "Jersey Devil",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.4,
   "avgActual": 0,
   "avgExpected": 0.9,
   "aId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3",
   "bId": "eebadc3a-5763-4612-9232-d3a98ea188d6"
  },
  {
   "a": "Maanav Shah",
   "b": "Amanda Kahriman",
   "team": "Monroe",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.4,
   "avgActual": 1,
   "avgExpected": 2,
   "aId": "0a1270b0-26f6-4328-85bc-bf3f329a746e",
   "bId": "2138af89-34bc-4ee2-9955-ff16f0997031"
  },
  {
   "a": "Michelle Quach",
   "b": "Michaela Pierznik",
   "team": "Jersey Devil",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.4,
   "avgActual": -1.7,
   "avgExpected": -1,
   "aId": "5f0dcbe9-bb0e-496d-99d2-06f01ff2c77b",
   "bId": "c885c4ae-2685-4fc8-9b35-40cf9f465915"
  },
  {
   "a": "Kenoa Tio",
   "b": "Dylan Ashbach",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.4,
   "avgActual": 1.3,
   "avgExpected": 2,
   "aId": "10e9980e-34bf-43ea-b246-3280bca79efb",
   "bId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "a": "Sidd Pathare",
   "b": "Chris Long",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -0.5,
   "avgActual": -1.2,
   "avgExpected": -0.3,
   "aId": "a73f249d-c1c9-4516-bc79-e9732581f098",
   "bId": "f7f6ce2d-1cbb-45f9-ad8f-e42b89b99554"
  },
  {
   "a": "Morgan Fishman",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 9,
   "w": 4,
   "l": 5,
   "synergy": -0.5,
   "avgActual": -0.2,
   "avgExpected": 0.5,
   "aId": "5ccee070-0af8-4363-9ddb-6ce8ebce098f",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Kerrin Maurer",
   "b": "Mickey Cook",
   "team": "Pickle House",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.5,
   "avgActual": 1.7,
   "avgExpected": 2.9,
   "aId": "1d63ce3d-20c2-40ae-94ca-e8e6e458004e",
   "bId": "3babc519-f395-4ef7-8f6f-b38d25c139d0"
  },
  {
   "a": "Susan Ackley",
   "b": "Kelly Arvidson",
   "team": "Flemington",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.5,
   "avgActual": -4.5,
   "avgExpected": -3.7,
   "aId": "07a0e948-6308-4920-a6a8-1d5945552ecb",
   "bId": "c053f5d6-16e1-4847-b27b-49fe41f367c6"
  },
  {
   "a": "Patrick Ryan",
   "b": "Aimee Castellano",
   "team": "Flemington",
   "n": 9,
   "w": 2,
   "l": 7,
   "synergy": -0.5,
   "avgActual": -1.9,
   "avgExpected": -1.2,
   "aId": "8344fbda-35c2-4ce0-94ad-158090d2d5ba",
   "bId": "e76985fb-efd1-4180-a340-e4f36abbc8b4"
  },
  {
   "a": "Yoyo Shen",
   "b": "Lissa Eagles",
   "team": "Pickle House",
   "n": 10,
   "w": 5,
   "l": 5,
   "synergy": -0.5,
   "avgActual": 1.4,
   "avgExpected": 2.1,
   "aId": "9d47a1aa-c44c-4ddd-8953-dc40f79b1016",
   "bId": "9ec39678-a120-45de-b8a5-897b8cf900cd"
  },
  {
   "a": "Kara Infante",
   "b": "Marcos Claros",
   "team": "Home Court",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.5,
   "avgActual": -4.5,
   "avgExpected": -3.4,
   "aId": "06edda3d-3a1f-4010-86fa-8ac767cd7079",
   "bId": "839ee2ac-03d5-4fee-bc87-08709afae5f2"
  },
  {
   "a": "Chris Tabeling",
   "b": "Shashank Kamdar",
   "team": "Bounce Malvern",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.5,
   "avgActual": -0.5,
   "avgExpected": 0.3,
   "aId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76",
   "bId": "56db4b56-6166-437f-8ece-26576b7042e5"
  },
  {
   "a": "Kenoa Tio",
   "b": "Andrew Wakefield",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.5,
   "avgActual": 0.3,
   "avgExpected": 1.1,
   "aId": "10e9980e-34bf-43ea-b246-3280bca79efb",
   "bId": "5f429a7f-18c6-49e3-a804-6aa2a930f09c"
  },
  {
   "a": "Zoe Ousouljoglou",
   "b": "Amy Yan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": -0.5,
   "avgActual": 4,
   "avgExpected": 4.7,
   "aId": "269fe355-d2eb-41b8-9e92-a1438aec65e3",
   "bId": "e121745d-7833-45f1-965b-67653bd4751e"
  },
  {
   "a": "Taylor Hartman",
   "b": "Michael Li",
   "team": "Pickle House",
   "n": 14,
   "w": 9,
   "l": 5,
   "synergy": -0.5,
   "avgActual": 0.9,
   "avgExpected": 1.5,
   "aId": "3bf2f55b-b253-4d2a-b1b9-d5953ef1b8ec",
   "bId": "dc81629b-4ff7-45c4-b38e-b3b836bc0769"
  },
  {
   "a": "Rachel Alfano",
   "b": "Mark Kilimnik",
   "team": "Bounce Philly",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.5,
   "avgActual": 0.2,
   "avgExpected": 1,
   "aId": "ce7aca89-06ac-4cd9-8944-a482216ffd58",
   "bId": "d6c15f91-4cc9-4612-8ec3-8f4ebd4e0cc1"
  },
  {
   "a": "Adam Beck",
   "b": "Claudya Elefante",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 16,
   "w": 6,
   "l": 10,
   "synergy": -0.5,
   "avgActual": -2,
   "avgExpected": -1.4,
   "aId": "7d836ecc-e553-4966-9c12-2dc698a545d0",
   "bId": "c6a7f237-8e09-45e4-b34e-d179e46b61b1"
  },
  {
   "a": "Alyssa Boyle",
   "b": "William Hayes",
   "team": "Bounce Philly",
   "n": 11,
   "w": 6,
   "l": 5,
   "synergy": -0.5,
   "avgActual": 2.7,
   "avgExpected": 3.4,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "4dfed1a1-5375-446c-98bc-69402e70e1d5"
  },
  {
   "a": "Catherine Stewart",
   "b": "Zach Hizer",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.5,
   "avgActual": -2.5,
   "avgExpected": -1.5,
   "aId": "112622af-3d12-4dba-ad36-7601c8e6021c",
   "bId": "b5e576e1-d16d-4c9d-ab28-2e1b1e66487b"
  },
  {
   "a": "Taylor Hartman",
   "b": "Zach Hollmann",
   "team": "Pickle House",
   "n": 10,
   "w": 6,
   "l": 4,
   "synergy": -0.5,
   "avgActual": -1.9,
   "avgExpected": -1.2,
   "aId": "3bf2f55b-b253-4d2a-b1b9-d5953ef1b8ec",
   "bId": "8aef2d8a-0bd4-45df-b5d1-1a120a81ef0f"
  },
  {
   "a": "Jonah Fliegelman",
   "b": "Cristi Landrigan",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.5,
   "avgActual": 2.7,
   "avgExpected": 3.9,
   "aId": "1070bcd5-fdff-4adc-8d03-460a208fe4e8",
   "bId": "1be028eb-1b92-4961-b508-fa0879c78017"
  },
  {
   "a": "Kara Infante",
   "b": "Nathan Malhotra",
   "team": "Home Court",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.5,
   "avgActual": 0.7,
   "avgExpected": 1.9,
   "aId": "06edda3d-3a1f-4010-86fa-8ac767cd7079",
   "bId": "98bd685a-3161-45fc-941f-3a8c9f4849cf"
  },
  {
   "a": "Nick Meale",
   "b": "Scotland Reynolds",
   "team": "Bounce Malvern",
   "n": 9,
   "w": 7,
   "l": 2,
   "synergy": -0.5,
   "avgActual": 2.7,
   "avgExpected": 3.4,
   "aId": "ec0bad09-8256-49b3-ae86-3add22dd995f",
   "bId": "f73639c7-39ff-4cb8-b5a1-09c073c5c7b3"
  },
  {
   "a": "Matthew Matro",
   "b": "Johny Mario",
   "team": "Jersey Devil",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -0.5,
   "avgActual": -1.6,
   "avgExpected": -0.7,
   "aId": "7b2e1bed-f387-48de-a028-bdde357bb3af",
   "bId": "831c9fae-38c6-4961-8664-634087f5f2f9"
  },
  {
   "a": "Camrin Cronheim",
   "b": "Ally Yan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 11,
   "w": 6,
   "l": 5,
   "synergy": -0.6,
   "avgActual": 0.9,
   "avgExpected": 1.7,
   "aId": "8143def5-d564-4010-8258-ccb71cd481f1",
   "bId": "c4eafe22-4dce-47af-978a-5e4bd5afa11a"
  },
  {
   "a": "Kerrin Maurer",
   "b": "Emily Babinsky",
   "team": "Pickle House",
   "n": 7,
   "w": 6,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 3,
   "avgExpected": 4,
   "aId": "1d63ce3d-20c2-40ae-94ca-e8e6e458004e",
   "bId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "a": "Kelly Arvidson",
   "b": "Melissa Dardani",
   "team": "Flemington",
   "n": 12,
   "w": 3,
   "l": 9,
   "synergy": -0.6,
   "avgActual": -3.9,
   "avgExpected": -3.1,
   "aId": "c053f5d6-16e1-4847-b27b-49fe41f367c6",
   "bId": "ef423f8a-5c2c-4a12-9f37-b41ff6d6c530"
  },
  {
   "a": "Johny Mario",
   "b": "Rachel Berger",
   "team": "Jersey Devil",
   "n": 7,
   "w": 1,
   "l": 6,
   "synergy": -0.6,
   "avgActual": -2.3,
   "avgExpected": -1.3,
   "aId": "831c9fae-38c6-4961-8664-634087f5f2f9",
   "bId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3"
  },
  {
   "a": "Rachel Berger",
   "b": "Michaela Pierznik",
   "team": "Jersey Devil",
   "n": 10,
   "w": 5,
   "l": 5,
   "synergy": -0.6,
   "avgActual": -2,
   "avgExpected": -1.2,
   "aId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3",
   "bId": "c885c4ae-2685-4fc8-9b35-40cf9f465915"
  },
  {
   "a": "Joey Angelson",
   "b": "Kevin Wysoczynski",
   "team": "Jersey Pickleball Club",
   "n": 11,
   "w": 2,
   "l": 9,
   "synergy": -0.6,
   "avgActual": -3.9,
   "avgExpected": -3,
   "aId": "6035850e-af27-40db-bb81-f5787f344871",
   "bId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "a": "Megan Harvey",
   "b": "Harriet Levin",
   "team": "Bounce Malvern",
   "n": 10,
   "w": 4,
   "l": 6,
   "synergy": -0.6,
   "avgActual": -2.5,
   "avgExpected": -1.7,
   "aId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161",
   "bId": "aeff8297-a479-4b3b-9a49-72c410ac8e26"
  },
  {
   "a": "Marina Cozac",
   "b": "Dylan Ashbach",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 8,
   "w": 7,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 4.9,
   "avgExpected": 5.8,
   "aId": "13c8aeab-aa52-4bc2-bf23-96a2cabe4181",
   "bId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "a": "Zachary Lessner",
   "b": "Elysia Price",
   "team": "Bounce Philly",
   "n": 10,
   "w": 3,
   "l": 7,
   "synergy": -0.6,
   "avgActual": -2.7,
   "avgExpected": -1.9,
   "aId": "2ce5ebef-8079-4871-8d2e-b34988abbaad",
   "bId": "a0ca4338-b610-4630-9f41-8dfd380e1af7"
  },
  {
   "a": "Anthony Ursino",
   "b": "Dilan Shah",
   "team": "Monroe",
   "n": 10,
   "w": 3,
   "l": 7,
   "synergy": -0.6,
   "avgActual": -3.5,
   "avgExpected": -2.7,
   "aId": "1406ff1f-3597-4128-a629-7dfd1dfe1323",
   "bId": "91d23f87-e0fc-4448-890e-c3abd96c70b4"
  },
  {
   "a": "Anthony Ursino",
   "b": "Amalia Ditrapani",
   "team": "Monroe",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.6,
   "avgActual": -2.2,
   "avgExpected": -1.1,
   "aId": "1406ff1f-3597-4128-a629-7dfd1dfe1323",
   "bId": "32ac3308-4ddd-496b-8942-ca2422322c06"
  },
  {
   "a": "Joey Angelson",
   "b": "Andrew Bernard",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.6,
   "avgActual": -6.7,
   "avgExpected": -5.4,
   "aId": "6035850e-af27-40db-bb81-f5787f344871",
   "bId": "8079e74f-c537-4e42-9590-e8d60f10ba3d"
  },
  {
   "a": "Patrick Ryan",
   "b": "Melissa Dardani",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.6,
   "avgActual": -1.7,
   "avgExpected": -0.2,
   "aId": "8344fbda-35c2-4ce0-94ad-158090d2d5ba",
   "bId": "ef423f8a-5c2c-4a12-9f37-b41ff6d6c530"
  },
  {
   "a": "Jenna Irwin",
   "b": "Chris Long",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.6,
   "avgActual": 1.8,
   "avgExpected": 2.8,
   "aId": "85e52e3b-5238-4583-8d1a-cc57f8218ef6",
   "bId": "f7f6ce2d-1cbb-45f9-ad8f-e42b89b99554"
  },
  {
   "a": "Nick Dehmer",
   "b": "Emily Babinsky",
   "team": "Pickle House",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -0.6,
   "avgActual": 1,
   "avgExpected": 2,
   "aId": "3cd8477e-8352-44a7-916f-ac2e3c3005f2",
   "bId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "a": "Alyssa Tartaglia",
   "b": "Julia Plein",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -0.6,
   "avgActual": -9.2,
   "avgExpected": -8.2,
   "aId": "881ed39f-f9fc-4e9d-8ed3-d13d9ebc7b13",
   "bId": "f3d99274-413c-4720-9c8d-1a71f9b2e717"
  },
  {
   "a": "Alex Abad",
   "b": "Kathleen Dougherty",
   "team": "Bounce Philly",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.6,
   "avgActual": -3.7,
   "avgExpected": -2.6,
   "aId": "bc881ebc-7a42-43be-b1b2-9c29c59a4132",
   "bId": "c929f42d-6fd4-4034-888e-ad456cda3063"
  },
  {
   "a": "Tyler Arsenault",
   "b": "Zach Bowe",
   "team": "Jersey Devil",
   "n": 10,
   "w": 4,
   "l": 6,
   "synergy": -0.6,
   "avgActual": -1.3,
   "avgExpected": -0.4,
   "aId": "e76d2d63-f7dc-40e7-aca2-d9b3aecf4d3e",
   "bId": "eebadc3a-5763-4612-9232-d3a98ea188d6"
  },
  {
   "a": "Thomas Connolly",
   "b": "Tim Dowd",
   "team": "Flemington",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.6,
   "avgActual": -1,
   "avgExpected": 0.1,
   "aId": "6c1ed6bb-aa5e-4947-9656-f43e51a791c3",
   "bId": "b7555b30-f1b5-4d44-9eff-dffd3e1b1b28"
  },
  {
   "a": "Annemarie Mccartney",
   "b": "Shelah Wallace",
   "team": "ACE Moorestown",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.6,
   "avgActual": 0.5,
   "avgExpected": 1.5,
   "aId": "d08d78db-7d20-4dc2-a37b-41841c4624fd",
   "bId": "fa519fb1-87ca-4a7b-9265-4aba9807929f"
  },
  {
   "a": "Raneeta Sawhney-Rigby",
   "b": "Jen Vorel",
   "team": "Home Court",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.6,
   "avgActual": -2.3,
   "avgExpected": -1,
   "aId": "8ee2191e-34c1-4f6b-b366-5a1bbc5bcb36",
   "bId": "f9c1683f-9cc2-4b5d-aa29-f90e5102e687"
  },
  {
   "a": "Garv Singhal",
   "b": "Annemarie Mccartney",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.6,
   "avgActual": -2.3,
   "avgExpected": -0.9,
   "aId": "c89e87b8-33ef-49fe-81fb-59fa5b49e93a",
   "bId": "d08d78db-7d20-4dc2-a37b-41841c4624fd"
  },
  {
   "a": "Simon Rosenwasser",
   "b": "Sebastian Ferrer",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.6,
   "avgActual": -2.2,
   "avgExpected": -1,
   "aId": "369dca37-2d15-4559-96d1-26a78df236a1",
   "bId": "5c354e5d-09ba-4d09-a8c4-76e0fb7eb78a"
  },
  {
   "a": "Alex Szczepkowski",
   "b": "Manny Lai",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 1.5,
   "avgExpected": 2.7,
   "aId": "0908e5fb-c5d1-401d-ab40-70a07f8466e0",
   "bId": "f2a53ee2-a602-4e58-8326-6d0624af34af"
  },
  {
   "a": "Patrick Ryan",
   "b": "Robbie Oddy",
   "team": "Flemington",
   "n": 9,
   "w": 4,
   "l": 5,
   "synergy": -0.7,
   "avgActual": -0.6,
   "avgExpected": 0.4,
   "aId": "8344fbda-35c2-4ce0-94ad-158090d2d5ba",
   "bId": "cc1d39e6-1550-41b8-bb47-4118be5f9ba6"
  },
  {
   "a": "Michelle Quach",
   "b": "Caleb Perry-Abner",
   "team": "Jersey Devil",
   "n": 10,
   "w": 2,
   "l": 8,
   "synergy": -0.7,
   "avgActual": -2,
   "avgExpected": -1,
   "aId": "5f0dcbe9-bb0e-496d-99d2-06f01ff2c77b",
   "bId": "c25e04ae-a9bf-4943-858d-5b7a94261e43"
  },
  {
   "a": "Erika Richards",
   "b": "Sarah Ross",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 8,
   "w": 1,
   "l": 7,
   "synergy": -0.7,
   "avgActual": -4.4,
   "avgExpected": -3.3,
   "aId": "065e606f-3722-4434-8848-28e4d10ccabd",
   "bId": "261d14c5-288e-4349-a3ed-50bad4b620c1"
  },
  {
   "a": "Lynda Tomaru",
   "b": "Elliot Stevens",
   "team": "Home Court",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -3.7,
   "avgExpected": -2.1,
   "aId": "2b001a36-d13c-42fa-ae50-c9cc2f1aeb4e",
   "bId": "3c27afe7-2382-44c1-a50d-cf7326aa325a"
  },
  {
   "a": "Kara Infante",
   "b": "Aidan Jackson",
   "team": "Home Court",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -4,
   "avgExpected": -2.3,
   "aId": "06edda3d-3a1f-4010-86fa-8ac767cd7079",
   "bId": "c821be96-b764-46ad-85a2-8927711684c5"
  },
  {
   "a": "Conor Landrigan",
   "b": "Dylan Ashbach",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.7,
   "avgActual": 1.8,
   "avgExpected": 3,
   "aId": "931df78f-b759-497d-ba8d-be7d3f41f668",
   "bId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "a": "Chris Tabeling",
   "b": "Megan Harvey",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -3.4,
   "avgExpected": -2.1,
   "aId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76",
   "bId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161"
  },
  {
   "a": "Varun Prakash",
   "b": "Kaylyn Swankoski",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": -0.7,
   "avgActual": 0.9,
   "avgExpected": 1.9,
   "aId": "67dbfc4f-20f7-4299-bc2f-6cc70cf747ab",
   "bId": "72949bef-7cab-4942-ab45-e5203024a8d5"
  },
  {
   "a": "Elisangela Harrington",
   "b": "Thomas Connolly",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -4,
   "avgExpected": -2.3,
   "aId": "55bbe71c-1181-4875-b16d-f121f3a133e0",
   "bId": "6c1ed6bb-aa5e-4947-9656-f43e51a791c3"
  },
  {
   "a": "Tom Laiso",
   "b": "Adrienne Butrymowicz",
   "team": "Jersey Pickleball Club",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": -0.7,
   "avgActual": -5,
   "avgExpected": -3.7,
   "aId": "13918154-3673-4dae-946a-2c2d4ac8863f",
   "bId": "279df046-e022-4adf-a5ea-4072a29d9622"
  },
  {
   "a": "Ali Husain",
   "b": "Maanav Shah",
   "team": "Monroe",
   "n": 9,
   "w": 8,
   "l": 1,
   "synergy": -0.7,
   "avgActual": 3.4,
   "avgExpected": 4.5,
   "aId": "09d614ca-a9b2-44b6-a402-51046c6883af",
   "bId": "0a1270b0-26f6-4328-85bc-bf3f329a746e"
  },
  {
   "a": "Ashley Barros",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -1,
   "avgExpected": 0.7,
   "aId": "6656b9a3-3c47-4711-8609-e35c07c64771",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Maeve Mcgowan",
   "b": "Arianna Haresign",
   "team": "Jersey Devil",
   "n": 8,
   "w": 5,
   "l": 3,
   "synergy": -0.7,
   "avgActual": 0.5,
   "avgExpected": 1.5,
   "aId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c",
   "bId": "556f84fc-4f7c-4199-a104-6e906d71605c"
  },
  {
   "a": "Brittany Hall",
   "b": "Ben Mead",
   "team": "ACE Moorestown",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.7,
   "avgActual": 1.7,
   "avgExpected": 3.2,
   "aId": "17cc768d-f6c8-484c-814e-063d17cec72f",
   "bId": "7858dda8-168b-4a84-8d5d-7a6571e9313a"
  },
  {
   "a": "Susan Ackley",
   "b": "Thomas Connolly",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -5,
   "avgExpected": -3.4,
   "aId": "07a0e948-6308-4920-a6a8-1d5945552ecb",
   "bId": "6c1ed6bb-aa5e-4947-9656-f43e51a791c3"
  },
  {
   "a": "Megan Harvey",
   "b": "Sarah Kline",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.7,
   "avgActual": 0.4,
   "avgExpected": 1.7,
   "aId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161",
   "bId": "b122f262-f81d-4fb2-9f11-c473d18a4260"
  },
  {
   "a": "Matthew Chen",
   "b": "Tyler Arsenault",
   "team": "Jersey Devil",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -0.7,
   "avgExpected": 0.9,
   "aId": "68e9ac74-5119-4dbb-8503-72bcdbade183",
   "bId": "e76d2d63-f7dc-40e7-aca2-d9b3aecf4d3e"
  },
  {
   "a": "Meghan Mediratta",
   "b": "Jason Makarevic",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -2,
   "avgExpected": -0.4,
   "aId": "abc80b43-6769-4254-ae9a-b4b63b06de1d",
   "bId": "f8835822-da21-4593-8b99-5665d2c2f3af"
  },
  {
   "a": "William Hayes",
   "b": "Bruno Casino",
   "team": "Bounce Philly",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.7,
   "avgActual": 2.5,
   "avgExpected": 4,
   "aId": "4dfed1a1-5375-446c-98bc-69402e70e1d5",
   "bId": "d195dff9-7f38-402c-8164-44640f89c3fa"
  },
  {
   "a": "Jennifer Sanchez",
   "b": "Shelah Wallace",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.7,
   "avgActual": 0,
   "avgExpected": 1.3,
   "aId": "061121d0-5d0a-4c01-9d8e-dced99d6d82d",
   "bId": "fa519fb1-87ca-4a7b-9265-4aba9807929f"
  },
  {
   "a": "Chris Tabeling",
   "b": "Vince Ha",
   "team": "Bounce Malvern",
   "n": 9,
   "w": 3,
   "l": 6,
   "synergy": -0.7,
   "avgActual": -1.8,
   "avgExpected": -0.8,
   "aId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76",
   "bId": "e8ff72be-37a6-464e-8e88-bfb034ffcd9d"
  },
  {
   "a": "Bruno Casino",
   "b": "Dustin Rabinowitz",
   "team": "Bounce Philly",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.7,
   "avgActual": 1.5,
   "avgExpected": 2.8,
   "aId": "d195dff9-7f38-402c-8164-44640f89c3fa",
   "bId": "d23839c0-334b-4423-9305-0c6281523d5d"
  },
  {
   "a": "Amy Yan",
   "b": "Jason Makarevic",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 7,
   "w": 4,
   "l": 3,
   "synergy": -0.8,
   "avgActual": 2,
   "avgExpected": 3.2,
   "aId": "e121745d-7833-45f1-965b-67653bd4751e",
   "bId": "f8835822-da21-4593-8b99-5665d2c2f3af"
  },
  {
   "a": "Thomas Connolly",
   "b": "Melissa Dardani",
   "team": "Flemington",
   "n": 15,
   "w": 6,
   "l": 9,
   "synergy": -0.8,
   "avgActual": -2.7,
   "avgExpected": -1.8,
   "aId": "6c1ed6bb-aa5e-4947-9656-f43e51a791c3",
   "bId": "ef423f8a-5c2c-4a12-9f37-b41ff6d6c530"
  },
  {
   "a": "Erika Richards",
   "b": "Ryan Rosen",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.8,
   "avgActual": -3.2,
   "avgExpected": -1.7,
   "aId": "065e606f-3722-4434-8848-28e4d10ccabd",
   "bId": "97f2b250-2030-4296-be61-63cffb17043b"
  },
  {
   "a": "Hannah Nussbaum",
   "b": "Dylan Ashbach",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 9,
   "w": 6,
   "l": 3,
   "synergy": -0.8,
   "avgActual": 0.8,
   "avgExpected": 1.9,
   "aId": "84b7c449-501c-438d-a3eb-ee67cc92fa0e",
   "bId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "a": "Kenoa Tio",
   "b": "Varun Prakash",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 8,
   "w": 4,
   "l": 4,
   "synergy": -0.8,
   "avgActual": 0.4,
   "avgExpected": 1.5,
   "aId": "10e9980e-34bf-43ea-b246-3280bca79efb",
   "bId": "67dbfc4f-20f7-4299-bc2f-6cc70cf747ab"
  },
  {
   "a": "Shashank Kamdar",
   "b": "Sarah Kline",
   "team": "Bounce Malvern",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -0.8,
   "avgActual": -2,
   "avgExpected": -0.6,
   "aId": "56db4b56-6166-437f-8ece-26576b7042e5",
   "bId": "b122f262-f81d-4fb2-9f11-c473d18a4260"
  },
  {
   "a": "Andrew Wakefield",
   "b": "Hannah Nussbaum",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.8,
   "avgActual": 0.6,
   "avgExpected": 2,
   "aId": "5f429a7f-18c6-49e3-a804-6aa2a930f09c",
   "bId": "84b7c449-501c-438d-a3eb-ee67cc92fa0e"
  },
  {
   "a": "Amanda Kahriman",
   "b": "Amalia Ditrapani",
   "team": "Monroe",
   "n": 12,
   "w": 5,
   "l": 7,
   "synergy": -0.8,
   "avgActual": -1.7,
   "avgExpected": -0.7,
   "aId": "2138af89-34bc-4ee2-9955-ff16f0997031",
   "bId": "32ac3308-4ddd-496b-8942-ca2422322c06"
  },
  {
   "a": "Jonah Fliegelman",
   "b": "Varun Prakash",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.8,
   "avgActual": 0.3,
   "avgExpected": 2.3,
   "aId": "1070bcd5-fdff-4adc-8d03-460a208fe4e8",
   "bId": "67dbfc4f-20f7-4299-bc2f-6cc70cf747ab"
  },
  {
   "a": "Zachary Lessner",
   "b": "Kathleen Dougherty",
   "team": "Bounce Philly",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.8,
   "avgActual": -5.3,
   "avgExpected": -3.5,
   "aId": "2ce5ebef-8079-4871-8d2e-b34988abbaad",
   "bId": "c929f42d-6fd4-4034-888e-ad456cda3063"
  },
  {
   "a": "Chris Tabeling",
   "b": "Lou Frignito",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": -0.8,
   "avgActual": 3.2,
   "avgExpected": 4.6,
   "aId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76",
   "bId": "1afca308-dca6-4828-946a-0ca6ad1b0c44"
  },
  {
   "a": "Helen Liu",
   "b": "Alyssa Tartaglia",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 6,
   "w": 0,
   "l": 6,
   "synergy": -0.8,
   "avgActual": -8.8,
   "avgExpected": -7.4,
   "aId": "53cc1790-d8b9-4b64-a8b3-6e10b2eeb131",
   "bId": "881ed39f-f9fc-4e9d-8ed3-d13d9ebc7b13"
  },
  {
   "a": "Nathan Law",
   "b": "Hector Irizarry",
   "team": "ACE Moorestown",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.8,
   "avgActual": -0.5,
   "avgExpected": 0.8,
   "aId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a",
   "bId": "a50a69d0-0a8c-4241-b768-846b1591d180"
  },
  {
   "a": "Elysia Price",
   "b": "Dustin Rabinowitz",
   "team": "Bounce Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.8,
   "avgActual": 0.3,
   "avgExpected": 1.9,
   "aId": "a0ca4338-b610-4630-9f41-8dfd380e1af7",
   "bId": "d23839c0-334b-4423-9305-0c6281523d5d"
  },
  {
   "a": "Marina Cozac",
   "b": "Steven Fernandez",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.8,
   "avgActual": 1.5,
   "avgExpected": 3,
   "aId": "13c8aeab-aa52-4bc2-bf23-96a2cabe4181",
   "bId": "7a9bc90f-45eb-410a-a56b-a1b7c9a8145c"
  },
  {
   "a": "Angela Luo",
   "b": "Sophia Kaufmann",
   "team": "Monroe",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -5.2,
   "avgExpected": -3.5,
   "aId": "0cb538a5-0d5d-47a7-b854-38394ac9652f",
   "bId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e"
  },
  {
   "a": "Varun Prakash",
   "b": "Dylan Ashbach",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 11,
   "w": 6,
   "l": 5,
   "synergy": -0.9,
   "avgActual": 0.5,
   "avgExpected": 1.7,
   "aId": "67dbfc4f-20f7-4299-bc2f-6cc70cf747ab",
   "bId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "a": "Noah Goding",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -2.4,
   "avgExpected": -0.8,
   "aId": "80138d68-a74a-4f8c-aea1-7d31e682efa8",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Alex Boory",
   "b": "Alex Abad",
   "team": "Bounce Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.9,
   "avgActual": -1.2,
   "avgExpected": 0.5,
   "aId": "897f1edf-63f3-4eec-bcf5-d5a1bf0be859",
   "bId": "bc881ebc-7a42-43be-b1b2-9c29c59a4132"
  },
  {
   "a": "Ali Husain",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.9,
   "avgActual": -2.3,
   "avgExpected": -0.3,
   "aId": "09d614ca-a9b2-44b6-a402-51046c6883af",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Aimee Castellano",
   "b": "Melissa Dardani",
   "team": "Flemington",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -3.8,
   "avgExpected": -2.1,
   "aId": "e76985fb-efd1-4180-a340-e4f36abbc8b4",
   "bId": "ef423f8a-5c2c-4a12-9f37-b41ff6d6c530"
  },
  {
   "a": "Helen Liu",
   "b": "Julia Plein",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 7,
   "w": 0,
   "l": 7,
   "synergy": -0.9,
   "avgActual": -8.9,
   "avgExpected": -7.5,
   "aId": "53cc1790-d8b9-4b64-a8b3-6e10b2eeb131",
   "bId": "f3d99274-413c-4720-9c8d-1a71f9b2e717"
  },
  {
   "a": "Krysti Maronski-Neufeldt",
   "b": "Garv Singhal",
   "team": "ACE Moorestown",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -1.6,
   "avgExpected": -0.1,
   "aId": "29a7f562-a596-421f-a62d-33409169805d",
   "bId": "c89e87b8-33ef-49fe-81fb-59fa5b49e93a"
  },
  {
   "a": "Mickey Cook",
   "b": "Nick Dehmer",
   "team": "Pickle House",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.9,
   "avgActual": 0.3,
   "avgExpected": 2.4,
   "aId": "3babc519-f395-4ef7-8f6f-b38d25c139d0",
   "bId": "3cd8477e-8352-44a7-916f-ac2e3c3005f2"
  },
  {
   "a": "Sidd Pathare",
   "b": "Ally Yan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 11,
   "w": 5,
   "l": 6,
   "synergy": -1,
   "avgActual": 0.3,
   "avgExpected": 1.7,
   "aId": "a73f249d-c1c9-4516-bc79-e9732581f098",
   "bId": "c4eafe22-4dce-47af-978a-5e4bd5afa11a"
  },
  {
   "a": "Sarah Kline",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1,
   "avgActual": -3.5,
   "avgExpected": -1.5,
   "aId": "b122f262-f81d-4fb2-9f11-c473d18a4260",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Kaylyn Swankoski",
   "b": "Hannah Nussbaum",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 10,
   "w": 7,
   "l": 3,
   "synergy": -1,
   "avgActual": 1.5,
   "avgExpected": 2.9,
   "aId": "72949bef-7cab-4942-ab45-e5203024a8d5",
   "bId": "84b7c449-501c-438d-a3eb-ee67cc92fa0e"
  },
  {
   "a": "Anisha Malhotra",
   "b": "Camrin Cronheim",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 17,
   "w": 6,
   "l": 11,
   "synergy": -1,
   "avgActual": -1.5,
   "avgExpected": -0.2,
   "aId": "2aa8b268-8c06-4453-9706-048009bf6af3",
   "bId": "8143def5-d564-4010-8258-ccb71cd481f1"
  },
  {
   "a": "Harriet Levin",
   "b": "Sarah Kline",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -1,
   "avgActual": -2.8,
   "avgExpected": -1.1,
   "aId": "aeff8297-a479-4b3b-9a49-72c410ac8e26",
   "bId": "b122f262-f81d-4fb2-9f11-c473d18a4260"
  },
  {
   "a": "Lou Frignito",
   "b": "Shashank Kamdar",
   "team": "Bounce Malvern",
   "n": 11,
   "w": 6,
   "l": 5,
   "synergy": -1,
   "avgActual": 1.4,
   "avgExpected": 2.8,
   "aId": "1afca308-dca6-4828-946a-0ca6ad1b0c44",
   "bId": "56db4b56-6166-437f-8ece-26576b7042e5"
  },
  {
   "a": "Alyssa Boyle",
   "b": "Elysia Price",
   "team": "Bounce Philly",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": -1,
   "avgActual": 2,
   "avgExpected": 3.7,
   "aId": "22123177-1eb2-4285-bc92-f75799e175dd",
   "bId": "a0ca4338-b610-4630-9f41-8dfd380e1af7"
  },
  {
   "a": "Anushk Gupta",
   "b": "William Lee",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 7,
   "w": 1,
   "l": 6,
   "synergy": -1,
   "avgActual": -3.4,
   "avgExpected": -1.8,
   "aId": "1a851b17-0445-4807-b476-575fd261f774",
   "bId": "9e264c96-36cf-45a9-90ad-1e125a82c851"
  },
  {
   "a": "Catherine Stewart",
   "b": "Adrienne Butrymowicz",
   "team": "Jersey Pickleball Club",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -1,
   "avgActual": -2.7,
   "avgExpected": -0.9,
   "aId": "112622af-3d12-4dba-ad36-7601c8e6021c",
   "bId": "279df046-e022-4adf-a5ea-4072a29d9622"
  },
  {
   "a": "Aurora Lewis",
   "b": "Nathan Malhotra",
   "team": "Home Court",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1,
   "avgActual": -3.5,
   "avgExpected": -1.6,
   "aId": "3fe06711-5561-47b8-ad95-382cd0bcff9a",
   "bId": "98bd685a-3161-45fc-941f-3a8c9f4849cf"
  },
  {
   "a": "Allison Tarnoff",
   "b": "Kaylyn Swankoski",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 9,
   "w": 5,
   "l": 4,
   "synergy": -1,
   "avgActual": 1.2,
   "avgExpected": 2.7,
   "aId": "001bf0ea-f8b1-402f-ab07-88ed85b2b510",
   "bId": "72949bef-7cab-4942-ab45-e5203024a8d5"
  },
  {
   "a": "Julia Sternberg",
   "b": "Rachel Alfano",
   "team": "Bounce Philly",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1,
   "avgActual": -4,
   "avgExpected": -1.8,
   "aId": "ccd8a76f-df3a-4ab9-97b6-bae0f860a431",
   "bId": "ce7aca89-06ac-4cd9-8944-a482216ffd58"
  },
  {
   "a": "Ali Husain",
   "b": "Anthony Ursino",
   "team": "Monroe",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1,
   "avgActual": -3,
   "avgExpected": -1,
   "aId": "09d614ca-a9b2-44b6-a402-51046c6883af",
   "bId": "1406ff1f-3597-4128-a629-7dfd1dfe1323"
  },
  {
   "a": "Amalia Ditrapani",
   "b": "Sophia Kaufmann",
   "team": "Monroe",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -1,
   "avgActual": -4,
   "avgExpected": -2.3,
   "aId": "32ac3308-4ddd-496b-8942-ca2422322c06",
   "bId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e"
  },
  {
   "a": "Nathan Law",
   "b": "Shelah Wallace",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1,
   "avgActual": 0.3,
   "avgExpected": 2.3,
   "aId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a",
   "bId": "fa519fb1-87ca-4a7b-9265-4aba9807929f"
  },
  {
   "a": "Susan Ackley",
   "b": "Robbie Oddy",
   "team": "Flemington",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1,
   "avgActual": -5.7,
   "avgExpected": -3.4,
   "aId": "07a0e948-6308-4920-a6a8-1d5945552ecb",
   "bId": "cc1d39e6-1550-41b8-bb47-4118be5f9ba6"
  },
  {
   "a": "Charlie Wood",
   "b": "Molly Mae Almora",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1,
   "avgActual": -1.5,
   "avgExpected": 0.4,
   "aId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3",
   "bId": "8be66311-db78-4041-ae94-42ca6f53d77d"
  },
  {
   "a": "Robert Khalev",
   "b": "Eva Danieli",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.1,
   "avgActual": -1.7,
   "avgExpected": 0.5,
   "aId": "094c3b61-96e3-48c6-8172-10b7eaf528f4",
   "bId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae"
  },
  {
   "a": "Andrew Bernard",
   "b": "Matt Schall",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.1,
   "avgActual": -5,
   "avgExpected": -2.5,
   "aId": "8079e74f-c537-4e42-9590-e8d60f10ba3d",
   "bId": "aa0d9944-a9d3-46d5-8650-54e894adfeb2"
  },
  {
   "a": "Zachary Lessner",
   "b": "Rachel Alfano",
   "team": "Bounce Philly",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -1.1,
   "avgActual": -1,
   "avgExpected": 1,
   "aId": "2ce5ebef-8079-4871-8d2e-b34988abbaad",
   "bId": "ce7aca89-06ac-4cd9-8944-a482216ffd58"
  },
  {
   "a": "Ross Switkes",
   "b": "Melissa Dardani",
   "team": "Flemington",
   "n": 7,
   "w": 3,
   "l": 4,
   "synergy": -1.1,
   "avgActual": -1.7,
   "avgExpected": 0.1,
   "aId": "eb9d0f6d-f22b-4928-9f8e-1641ed6a946b",
   "bId": "ef423f8a-5c2c-4a12-9f37-b41ff6d6c530"
  },
  {
   "a": "William Hayes",
   "b": "Dustin Rabinowitz",
   "team": "Bounce Philly",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -1.1,
   "avgActual": 0,
   "avgExpected": 2,
   "aId": "4dfed1a1-5375-446c-98bc-69402e70e1d5",
   "bId": "d23839c0-334b-4423-9305-0c6281523d5d"
  },
  {
   "a": "Allison Tarnoff",
   "b": "Varun Prakash",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1.1,
   "avgActual": -4.2,
   "avgExpected": -2.1,
   "aId": "001bf0ea-f8b1-402f-ab07-88ed85b2b510",
   "bId": "67dbfc4f-20f7-4299-bc2f-6cc70cf747ab"
  },
  {
   "a": "Mickey Cook",
   "b": "Michael Li",
   "team": "Pickle House",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -1.2,
   "avgActual": -1,
   "avgExpected": 0.9,
   "aId": "3babc519-f395-4ef7-8f6f-b38d25c139d0",
   "bId": "dc81629b-4ff7-45c4-b38e-b3b836bc0769"
  },
  {
   "a": "Jennifer Sanchez",
   "b": "Damien Stahl",
   "team": "ACE Moorestown",
   "n": 7,
   "w": 1,
   "l": 6,
   "synergy": -1.2,
   "avgActual": -3.6,
   "avgExpected": -1.6,
   "aId": "061121d0-5d0a-4c01-9d8e-dced99d6d82d",
   "bId": "45d2cd6f-4816-46b2-8e17-fab766cdb87e"
  },
  {
   "a": "Joel Phillips",
   "b": "Nahla Bernhardt",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.2,
   "avgActual": -1,
   "avgExpected": 1.7,
   "aId": "8f292eb8-a014-4618-9c0e-114c26463233",
   "bId": "9dae8c17-6878-473a-83e9-a43b434f876b"
  },
  {
   "a": "Raneeta Sawhney-Rigby",
   "b": "Aidan Jackson",
   "team": "Home Court",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.2,
   "avgActual": -4.3,
   "avgExpected": -1.6,
   "aId": "8ee2191e-34c1-4f6b-b366-5a1bbc5bcb36",
   "bId": "c821be96-b764-46ad-85a2-8927711684c5"
  },
  {
   "a": "Zachary Lessner",
   "b": "Ashwin Korde",
   "team": "Bounce Philly",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1.2,
   "avgActual": -6.5,
   "avgExpected": -4.1,
   "aId": "2ce5ebef-8079-4871-8d2e-b34988abbaad",
   "bId": "f9f521ee-5f27-4f61-b4e0-4e0b9ad09aee"
  },
  {
   "a": "Lauren Mercado",
   "b": "Johny Mario",
   "team": "Jersey Devil",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.2,
   "avgActual": -4.7,
   "avgExpected": -1.9,
   "aId": "0aa554f3-0eca-4f2d-b3d9-b277406a7435",
   "bId": "831c9fae-38c6-4961-8664-634087f5f2f9"
  },
  {
   "a": "Anita Buggins",
   "b": "Ben Mead",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.2,
   "avgActual": 1,
   "avgExpected": 3.4,
   "aId": "2ea90a18-1ef3-4ade-a855-2a3fd178abd7",
   "bId": "7858dda8-168b-4a84-8d5d-7a6571e9313a"
  },
  {
   "a": "Camrin Cronheim",
   "b": "Amy Yan",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -1.3,
   "avgActual": -1.4,
   "avgExpected": 0.9,
   "aId": "8143def5-d564-4010-8258-ccb71cd481f1",
   "bId": "e121745d-7833-45f1-965b-67653bd4751e"
  },
  {
   "a": "Ken Velarde",
   "b": "Aidan Jackson",
   "team": "Home Court",
   "n": 13,
   "w": 4,
   "l": 9,
   "synergy": -1.3,
   "avgActual": -2,
   "avgExpected": -0.3,
   "aId": "25aa47d0-76b8-48be-a5be-b1d33b423e82",
   "bId": "c821be96-b764-46ad-85a2-8927711684c5"
  },
  {
   "a": "Dylan Ashbach",
   "b": "Nahla Bernhardt",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.3,
   "avgActual": -1.7,
   "avgExpected": 1.3,
   "aId": "9c41a810-1be6-4e08-8a29-51558c29cb86",
   "bId": "9dae8c17-6878-473a-83e9-a43b434f876b"
  },
  {
   "a": "Erika Richards",
   "b": "Julia Plein",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -1.3,
   "avgActual": -9.2,
   "avgExpected": -6.9,
   "aId": "065e606f-3722-4434-8848-28e4d10ccabd",
   "bId": "f3d99274-413c-4720-9c8d-1a71f9b2e717"
  },
  {
   "a": "Kara Infante",
   "b": "Jen Vorel",
   "team": "Home Court",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.3,
   "avgActual": -2.7,
   "avgExpected": 0.4,
   "aId": "06edda3d-3a1f-4010-86fa-8ac767cd7079",
   "bId": "f9c1683f-9cc2-4b5d-aa29-f90e5102e687"
  },
  {
   "a": "Nathan Malhotra",
   "b": "Aidan Jackson",
   "team": "Home Court",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1.3,
   "avgActual": -3.7,
   "avgExpected": -1.1,
   "aId": "98bd685a-3161-45fc-941f-3a8c9f4849cf",
   "bId": "c821be96-b764-46ad-85a2-8927711684c5"
  },
  {
   "a": "Sarah Kline",
   "b": "Nick Meale",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -1.3,
   "avgActual": 1,
   "avgExpected": 3.3,
   "aId": "b122f262-f81d-4fb2-9f11-c473d18a4260",
   "bId": "ec0bad09-8256-49b3-ae86-3add22dd995f"
  },
  {
   "a": "Ariana Rizvani",
   "b": "Nathan Malhotra",
   "team": "Home Court",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -1.3,
   "avgActual": -4.5,
   "avgExpected": -1.9,
   "aId": "1c7e9745-06f1-4486-9b14-5f4205128867",
   "bId": "98bd685a-3161-45fc-941f-3a8c9f4849cf"
  },
  {
   "a": "Clayton Schmucker",
   "b": "Steven Fernandez",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.3,
   "avgActual": -4,
   "avgExpected": -1,
   "aId": "0be72348-4a00-413e-bf40-df6824c3cca3",
   "bId": "7a9bc90f-45eb-410a-a56b-a1b7c9a8145c"
  },
  {
   "a": "Patrick Ryan",
   "b": "Christine Ferraez",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.3,
   "avgActual": -0.3,
   "avgExpected": 2.6,
   "aId": "8344fbda-35c2-4ce0-94ad-158090d2d5ba",
   "bId": "ffe0a04b-eb97-4dda-8bc0-0ebe0fd1089e"
  },
  {
   "a": "Margaret Robb",
   "b": "Kevin Wysoczynski",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.3,
   "avgActual": -5,
   "avgExpected": -1.9,
   "aId": "9bd69558-b2d9-4f5a-9cc1-177713707ab7",
   "bId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "a": "Paula Ro",
   "b": "Gissel Escalante",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -1.4,
   "avgActual": 1,
   "avgExpected": 3.3,
   "aId": "3cf3093b-1667-4242-9ad5-1d72fc5d24f8",
   "bId": "63221cc8-e303-4675-8dde-4fc77e871627"
  },
  {
   "a": "Eva Danieli",
   "b": "Matt Schall",
   "team": "Jersey Pickleball Club",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -1.4,
   "avgActual": -4.7,
   "avgExpected": -2.3,
   "aId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae",
   "bId": "aa0d9944-a9d3-46d5-8650-54e894adfeb2"
  },
  {
   "a": "Ariana Rizvani",
   "b": "Sheila Siu",
   "team": "Home Court",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -1.4,
   "avgActual": -6.2,
   "avgExpected": -3.7,
   "aId": "1c7e9745-06f1-4486-9b14-5f4205128867",
   "bId": "25879a0b-5df5-4c12-9066-4aaaf4e6cbc0"
  },
  {
   "a": "Chris Tabeling",
   "b": "Nam Barsh",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.4,
   "avgActual": -4.3,
   "avgExpected": -1,
   "aId": "0ee404b2-e9e6-49b4-b9eb-bc2120473f76",
   "bId": "fa43af77-3cd1-4e61-a8dc-bd714b65d517"
  },
  {
   "a": "Zyril Carilo",
   "b": "Nick Meale",
   "team": "Bounce Malvern",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -1.4,
   "avgActual": -3.8,
   "avgExpected": -1.3,
   "aId": "b4efc48a-f302-4d27-8c35-0dac1e68eec8",
   "bId": "ec0bad09-8256-49b3-ae86-3add22dd995f"
  },
  {
   "a": "Jennifer Sanchez",
   "b": "Anita Buggins",
   "team": "ACE Moorestown",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -1.4,
   "avgActual": -2.2,
   "avgExpected": 0.2,
   "aId": "061121d0-5d0a-4c01-9d8e-dced99d6d82d",
   "bId": "2ea90a18-1ef3-4ade-a855-2a3fd178abd7"
  },
  {
   "a": "Brittany Hall",
   "b": "Stacy Walkowitz",
   "team": "ACE Moorestown",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": -1.4,
   "avgActual": -3,
   "avgExpected": -0.6,
   "aId": "17cc768d-f6c8-484c-814e-063d17cec72f",
   "bId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205"
  },
  {
   "a": "Robert Schimony",
   "b": "Julia Plein",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -1.4,
   "avgActual": -11.4,
   "avgExpected": -8.8,
   "aId": "b85c2074-a149-4382-8563-e1ff5b5d70bc",
   "bId": "f3d99274-413c-4720-9c8d-1a71f9b2e717"
  },
  {
   "a": "Adam Beck",
   "b": "William Lee",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 7,
   "w": 1,
   "l": 6,
   "synergy": -1.4,
   "avgActual": -4.1,
   "avgExpected": -1.9,
   "aId": "7d836ecc-e553-4966-9c12-2dc698a545d0",
   "bId": "9e264c96-36cf-45a9-90ad-1e125a82c851"
  },
  {
   "a": "Alex Abad",
   "b": "Mark Kilimnik",
   "team": "Bounce Philly",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.4,
   "avgActual": -3.7,
   "avgExpected": -0.4,
   "aId": "bc881ebc-7a42-43be-b1b2-9c29c59a4132",
   "bId": "d6c15f91-4cc9-4612-8ec3-8f4ebd4e0cc1"
  },
  {
   "a": "Sara Synn",
   "b": "Eric Lin",
   "team": "Monroe",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -4.7,
   "avgExpected": -2,
   "aId": "37acfc18-a8d1-4ea0-8c21-0d830c9f4f90",
   "bId": "4ce1c715-b187-47c5-b6dc-d079f802499d"
  },
  {
   "a": "Maanav Shah",
   "b": "Shreyas Pani",
   "team": "Monroe",
   "n": 10,
   "w": 5,
   "l": 5,
   "synergy": -1.4,
   "avgActual": 1.6,
   "avgExpected": 3.6,
   "aId": "0a1270b0-26f6-4328-85bc-bf3f329a746e",
   "bId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5"
  },
  {
   "a": "Ken Velarde",
   "b": "Aurora Lewis",
   "team": "Home Court",
   "n": 7,
   "w": 1,
   "l": 6,
   "synergy": -1.4,
   "avgActual": -3.1,
   "avgExpected": -0.9,
   "aId": "25aa47d0-76b8-48be-a5be-b1d33b423e82",
   "bId": "3fe06711-5561-47b8-ad95-382cd0bcff9a"
  },
  {
   "a": "Jennifer Sanchez",
   "b": "Krysti Maronski-Neufeldt",
   "team": "ACE Moorestown",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.4,
   "avgActual": -1.2,
   "avgExpected": 1.6,
   "aId": "061121d0-5d0a-4c01-9d8e-dced99d6d82d",
   "bId": "29a7f562-a596-421f-a62d-33409169805d"
  },
  {
   "a": "Anita Buggins",
   "b": "Annemarie Mccartney",
   "team": "ACE Moorestown",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -1.4,
   "avgActual": -0.2,
   "avgExpected": 2.4,
   "aId": "2ea90a18-1ef3-4ade-a855-2a3fd178abd7",
   "bId": "d08d78db-7d20-4dc2-a37b-41841c4624fd"
  },
  {
   "a": "Matthew Matro",
   "b": "Tyler Arsenault",
   "team": "Jersey Devil",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -2.6,
   "avgExpected": -0.1,
   "aId": "7b2e1bed-f387-48de-a028-bdde357bb3af",
   "bId": "e76d2d63-f7dc-40e7-aca2-d9b3aecf4d3e"
  },
  {
   "a": "Gage Cvijic",
   "b": "Emily Babinsky",
   "team": "Pickle House",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -5.7,
   "avgExpected": -2.5,
   "aId": "4572bf15-1066-42b7-ae74-94d6175b1b96",
   "bId": "d0e2c1ea-529d-4364-b521-cb205ecdded3"
  },
  {
   "a": "Nathan Law",
   "b": "Garv Singhal",
   "team": "ACE Moorestown",
   "n": 8,
   "w": 3,
   "l": 5,
   "synergy": -1.4,
   "avgActual": -2.5,
   "avgExpected": -0.3,
   "aId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a",
   "bId": "c89e87b8-33ef-49fe-81fb-59fa5b49e93a"
  },
  {
   "a": "Emily Ocasio",
   "b": "Megan Harvey",
   "team": "Bounce Malvern",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.4,
   "avgActual": -0.7,
   "avgExpected": 2.7,
   "aId": "12584e84-045d-4de1-8edc-7ccbcb1ee27a",
   "bId": "4d576bb5-e9e5-4ad1-a18f-022508c6a161"
  },
  {
   "a": "Allison Tarnoff",
   "b": "Conor Landrigan",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -2.7,
   "avgExpected": 0.6,
   "aId": "001bf0ea-f8b1-402f-ab07-88ed85b2b510",
   "bId": "931df78f-b759-497d-ba8d-be7d3f41f668"
  },
  {
   "a": "Ariana Rizvani",
   "b": "Kathy Behrmann",
   "team": "Home Court",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -5.7,
   "avgExpected": -2.3,
   "aId": "1c7e9745-06f1-4486-9b14-5f4205128867",
   "bId": "c6c3c899-b824-4074-b683-ad755850747a"
  },
  {
   "a": "Clayton Schmucker",
   "b": "Kenoa Tio",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.4,
   "avgActual": -3.7,
   "avgExpected": -0.4,
   "aId": "0be72348-4a00-413e-bf40-df6824c3cca3",
   "bId": "10e9980e-34bf-43ea-b246-3280bca79efb"
  },
  {
   "a": "Gissel Escalante",
   "b": "Meghan Mediratta",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.4,
   "avgActual": -1.7,
   "avgExpected": 1.6,
   "aId": "63221cc8-e303-4675-8dde-4fc77e871627",
   "bId": "abc80b43-6769-4254-ae9a-b4b63b06de1d"
  },
  {
   "a": "Thomas Connolly",
   "b": "Patrick Ryan",
   "team": "Flemington",
   "n": 9,
   "w": 2,
   "l": 7,
   "synergy": -1.5,
   "avgActual": -3.4,
   "avgExpected": -1.2,
   "aId": "6c1ed6bb-aa5e-4947-9656-f43e51a791c3",
   "bId": "8344fbda-35c2-4ce0-94ad-158090d2d5ba"
  },
  {
   "a": "William Lee",
   "b": "Robert Schimony",
   "team": "Dill Dinkers Hatboro Aces",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -1.5,
   "avgActual": -4.8,
   "avgExpected": -2.3,
   "aId": "9e264c96-36cf-45a9-90ad-1e125a82c851",
   "bId": "b85c2074-a149-4382-8563-e1ff5b5d70bc"
  },
  {
   "a": "Ryan Furman",
   "b": "Caleb Perry-Abner",
   "team": "Jersey Devil",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1.5,
   "avgActual": -3.2,
   "avgExpected": -0.2,
   "aId": "a89121dd-192b-486d-b39d-18ee8447d641",
   "bId": "c25e04ae-a9bf-4943-858d-5b7a94261e43"
  },
  {
   "a": "Matt Schall",
   "b": "Zach Hizer",
   "team": "Jersey Pickleball Club",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": -1.5,
   "avgActual": -3.2,
   "avgExpected": -0.5,
   "aId": "aa0d9944-a9d3-46d5-8650-54e894adfeb2",
   "bId": "b5e576e1-d16d-4c9d-ab28-2e1b1e66487b"
  },
  {
   "a": "Lou Frignito",
   "b": "Yuki Kim",
   "team": "Bounce Malvern",
   "n": 18,
   "w": 14,
   "l": 4,
   "synergy": -1.5,
   "avgActual": 2.8,
   "avgExpected": 4.6,
   "aId": "1afca308-dca6-4828-946a-0ca6ad1b0c44",
   "bId": "afec0287-b62d-4aaf-977f-afb96aed0e17"
  },
  {
   "a": "Kara Infante",
   "b": "Austin Williams",
   "team": "Home Court",
   "n": 11,
   "w": 4,
   "l": 7,
   "synergy": -1.5,
   "avgActual": -2.3,
   "avgExpected": -0.3,
   "aId": "06edda3d-3a1f-4010-86fa-8ac767cd7079",
   "bId": "bb0bdc33-be20-4a45-9de9-0a52a88d7af9"
  },
  {
   "a": "Chad Durkin",
   "b": "Keith Shedlock",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -1.5,
   "avgActual": -0.7,
   "avgExpected": 2.8,
   "aId": "54ed1c79-aaa0-486d-851b-d5a4db375b94",
   "bId": "f4b44cd7-fc9a-41a2-b569-cdaf08b0bf26"
  },
  {
   "a": "Morgan Fishman",
   "b": "Richa Shah",
   "team": "Monroe",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -1.5,
   "avgActual": -4,
   "avgExpected": -1.3,
   "aId": "5ccee070-0af8-4363-9ddb-6ce8ebce098f",
   "bId": "6b80047c-ca16-4506-a2a4-ed894dc0c37f"
  },
  {
   "a": "Jonah Fliegelman",
   "b": "Rayna Baizman",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1.5,
   "avgActual": -2,
   "avgExpected": 1,
   "aId": "1070bcd5-fdff-4adc-8d03-460a208fe4e8",
   "bId": "108620c9-1cbb-4ea0-846c-bc781f1decea"
  },
  {
   "a": "Andrew Wakefield",
   "b": "Steven Fernandez",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.5,
   "avgActual": -2.5,
   "avgExpected": 0.5,
   "aId": "5f429a7f-18c6-49e3-a804-6aa2a930f09c",
   "bId": "7a9bc90f-45eb-410a-a56b-a1b7c9a8145c"
  },
  {
   "a": "Lauren Mammano",
   "b": "Yoyo Shen",
   "team": "Pickle House",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.5,
   "avgActual": -2.2,
   "avgExpected": 0.7,
   "aId": "8d896637-2c2a-4541-9155-257bf5a37055",
   "bId": "9d47a1aa-c44c-4ddd-8953-dc40f79b1016"
  },
  {
   "a": "James Cannizzaro",
   "b": "Chris Long",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 10,
   "w": 4,
   "l": 6,
   "synergy": -1.5,
   "avgActual": -1.6,
   "avgExpected": 0.6,
   "aId": "9f2987f3-a389-4d47-9dcd-e619d94cbc18",
   "bId": "f7f6ce2d-1cbb-45f9-ad8f-e42b89b99554"
  },
  {
   "a": "Joey Angelson",
   "b": "Shahar Gelber",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.5,
   "avgActual": -9.7,
   "avgExpected": -6.2,
   "aId": "6035850e-af27-40db-bb81-f5787f344871",
   "bId": "7efd9bc6-6b2f-4e98-b785-136fea990664"
  },
  {
   "a": "Robbie Oddy",
   "b": "Ross Switkes",
   "team": "Flemington",
   "n": 12,
   "w": 7,
   "l": 5,
   "synergy": -1.6,
   "avgActual": 0.5,
   "avgExpected": 2.7,
   "aId": "cc1d39e6-1550-41b8-bb47-4118be5f9ba6",
   "bId": "eb9d0f6d-f22b-4928-9f8e-1641ed6a946b"
  },
  {
   "a": "Johny Mario",
   "b": "Caleb Perry-Abner",
   "team": "Jersey Devil",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -1.6,
   "avgActual": -4.2,
   "avgExpected": -1.3,
   "aId": "831c9fae-38c6-4961-8664-634087f5f2f9",
   "bId": "c25e04ae-a9bf-4943-858d-5b7a94261e43"
  },
  {
   "a": "Shreyas Pani",
   "b": "Ruhi Shah",
   "team": "Monroe",
   "n": 15,
   "w": 8,
   "l": 7,
   "synergy": -1.6,
   "avgActual": 0.8,
   "avgExpected": 2.8,
   "aId": "3cebd01c-ff32-4544-b6a6-2a68152b2ee5",
   "bId": "a2d56e71-3895-4316-9e9e-17565fb62295"
  },
  {
   "a": "Matthew Chen",
   "b": "Rachel Berger",
   "team": "Jersey Devil",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.6,
   "avgActual": -6.7,
   "avgExpected": -2.9,
   "aId": "68e9ac74-5119-4dbb-8503-72bcdbade183",
   "bId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3"
  },
  {
   "a": "Natasha De Carvalho",
   "b": "Kevin Wysoczynski",
   "team": "Jersey Pickleball Club",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -1.6,
   "avgActual": -6.5,
   "avgExpected": -3.3,
   "aId": "462f3a15-22ed-4fa3-b698-78678a5d6966",
   "bId": "f64f0cc2-6c82-4fe4-9992-747512700971"
  },
  {
   "a": "Stacy Walkowitz",
   "b": "Jack Blumberg",
   "team": "ACE Moorestown",
   "n": 6,
   "w": 2,
   "l": 4,
   "synergy": -1.6,
   "avgActual": -1.5,
   "avgExpected": 1.2,
   "aId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205",
   "bId": "f2929b28-a6ee-45e5-9846-da957b6d8734"
  },
  {
   "a": "Ariana Rizvani",
   "b": "Noah Goding",
   "team": "Home Court",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.6,
   "avgActual": -5.3,
   "avgExpected": -1.5,
   "aId": "1c7e9745-06f1-4486-9b14-5f4205128867",
   "bId": "80138d68-a74a-4f8c-aea1-7d31e682efa8"
  },
  {
   "a": "Damien Stahl",
   "b": "Ben Mead",
   "team": "ACE Moorestown",
   "n": 7,
   "w": 1,
   "l": 6,
   "synergy": -1.6,
   "avgActual": -2,
   "avgExpected": 0.5,
   "aId": "45d2cd6f-4816-46b2-8e17-fab766cdb87e",
   "bId": "7858dda8-168b-4a84-8d5d-7a6571e9313a"
  },
  {
   "a": "William Hayes",
   "b": "Charlotte Healey",
   "team": "Bounce Philly",
   "n": 12,
   "w": 3,
   "l": 9,
   "synergy": -1.7,
   "avgActual": -1.9,
   "avgExpected": 0.3,
   "aId": "4dfed1a1-5375-446c-98bc-69402e70e1d5",
   "bId": "bbaf3def-a87b-4537-8701-4f5ae0108b1f"
  },
  {
   "a": "Zachary Lessner",
   "b": "Alexander Tong",
   "team": "Bounce Philly",
   "n": 5,
   "w": 1,
   "l": 4,
   "synergy": -1.7,
   "avgActual": -2.4,
   "avgExpected": 0.7,
   "aId": "2ce5ebef-8079-4871-8d2e-b34988abbaad",
   "bId": "d8d64dde-4ffb-4c49-aaa6-537b09c9c8d5"
  },
  {
   "a": "Krysti Maronski-Neufeldt",
   "b": "Stacy Walkowitz",
   "team": "ACE Moorestown",
   "n": 7,
   "w": 3,
   "l": 4,
   "synergy": -1.7,
   "avgActual": -2.6,
   "avgExpected": 0.1,
   "aId": "29a7f562-a596-421f-a62d-33409169805d",
   "bId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205"
  },
  {
   "a": "Zoe Ousouljoglou",
   "b": "Anisha Malhotra",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 7,
   "w": 5,
   "l": 2,
   "synergy": -1.7,
   "avgActual": 1.7,
   "avgExpected": 4.4,
   "aId": "269fe355-d2eb-41b8-9e92-a1438aec65e3",
   "bId": "2aa8b268-8c06-4453-9706-048009bf6af3"
  },
  {
   "a": "Zoe Ousouljoglou",
   "b": "Sidd Pathare",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.8,
   "avgActual": -4.7,
   "avgExpected": -0.4,
   "aId": "269fe355-d2eb-41b8-9e92-a1438aec65e3",
   "bId": "a73f249d-c1c9-4516-bc79-e9732581f098"
  },
  {
   "a": "Chris Damato",
   "b": "Dipen Bhatt",
   "team": "Pickle House",
   "n": 6,
   "w": 1,
   "l": 5,
   "synergy": -1.8,
   "avgActual": -5.5,
   "avgExpected": -2.5,
   "aId": "445e89c8-a23c-440c-bd3c-7eab366bdd85",
   "bId": "fe8af1d3-ff62-430d-90af-32794cc7b912"
  },
  {
   "a": "Zach Hollmann",
   "b": "Lissa Eagles",
   "team": "Pickle House",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.8,
   "avgActual": -5.3,
   "avgExpected": -1,
   "aId": "8aef2d8a-0bd4-45df-b5d1-1a120a81ef0f",
   "bId": "9ec39678-a120-45de-b8a5-897b8cf900cd"
  },
  {
   "a": "Sophia Kaufmann",
   "b": "Eric Lin",
   "team": "Monroe",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.8,
   "avgActual": -3,
   "avgExpected": 1.2,
   "aId": "44f258b0-52df-4c16-8d1e-a9f2d65b439e",
   "bId": "4ce1c715-b187-47c5-b6dc-d079f802499d"
  },
  {
   "a": "Lissa Eagles",
   "b": "Dipen Bhatt",
   "team": "Pickle House",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -1.9,
   "avgActual": -6.4,
   "avgExpected": -3,
   "aId": "9ec39678-a120-45de-b8a5-897b8cf900cd",
   "bId": "fe8af1d3-ff62-430d-90af-32794cc7b912"
  },
  {
   "a": "Teresa Wang",
   "b": "Nick Meale",
   "team": "Bounce Malvern",
   "n": 8,
   "w": 6,
   "l": 2,
   "synergy": -1.9,
   "avgActual": 3.3,
   "avgExpected": 6.2,
   "aId": "741de6b9-5fe7-49aa-9c55-5ff4050bb7a1",
   "bId": "ec0bad09-8256-49b3-ae86-3add22dd995f"
  },
  {
   "a": "Sebastian Ferrer",
   "b": "Eva Danieli",
   "team": "Jersey Pickleball Club",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.9,
   "avgActual": -4,
   "avgExpected": 0.3,
   "aId": "5c354e5d-09ba-4d09-a8c4-76e0fb7eb78a",
   "bId": "7f80a6cd-0daa-4c81-b9ff-7c0b863a24ae"
  },
  {
   "a": "Gissel Escalante",
   "b": "Sidd Pathare",
   "team": "Pickleball Kingdom Hillsborough",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.9,
   "avgActual": -1.3,
   "avgExpected": 3.2,
   "aId": "63221cc8-e303-4675-8dde-4fc77e871627",
   "bId": "a73f249d-c1c9-4516-bc79-e9732581f098"
  },
  {
   "a": "Yuki Kim",
   "b": "Vince Ha",
   "team": "Bounce Malvern",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.9,
   "avgActual": -0.7,
   "avgExpected": 3,
   "aId": "afec0287-b62d-4aaf-977f-afb96aed0e17",
   "bId": "e8ff72be-37a6-464e-8e88-bfb034ffcd9d"
  },
  {
   "a": "Eric Lin",
   "b": "Dilan Shah",
   "team": "Monroe",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -2,
   "avgActual": -5.3,
   "avgExpected": -0.6,
   "aId": "4ce1c715-b187-47c5-b6dc-d079f802499d",
   "bId": "91d23f87-e0fc-4448-890e-c3abd96c70b4"
  },
  {
   "a": "Kelly Arvidson",
   "b": "Aimee Castellano",
   "team": "Flemington",
   "n": 8,
   "w": 0,
   "l": 8,
   "synergy": -2.1,
   "avgActual": -8.6,
   "avgExpected": -5.5,
   "aId": "c053f5d6-16e1-4847-b27b-49fe41f367c6",
   "bId": "e76985fb-efd1-4180-a340-e4f36abbc8b4"
  },
  {
   "a": "Joel Phillips",
   "b": "Dylan Ashbach",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -2.1,
   "avgActual": -2,
   "avgExpected": 2.1,
   "aId": "8f292eb8-a014-4618-9c0e-114c26463233",
   "bId": "9c41a810-1be6-4e08-8a29-51558c29cb86"
  },
  {
   "a": "Maeve Mcgowan",
   "b": "Caleb Perry-Abner",
   "team": "Jersey Devil",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -2.1,
   "avgActual": -4.2,
   "avgExpected": -0.4,
   "aId": "24325b7a-50bd-42dc-84c2-e3ac54360f9c",
   "bId": "c25e04ae-a9bf-4943-858d-5b7a94261e43"
  },
  {
   "a": "Rachel Berger",
   "b": "Tyler Arsenault",
   "team": "Jersey Devil",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -2.2,
   "avgActual": -3.7,
   "avgExpected": 0.5,
   "aId": "9b7488c5-bc66-41e4-8fa5-873e70c190e3",
   "bId": "e76d2d63-f7dc-40e7-aca2-d9b3aecf4d3e"
  },
  {
   "a": "Elysia Price",
   "b": "Mark Kilimnik",
   "team": "Bounce Philly",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -2.3,
   "avgActual": -5.7,
   "avgExpected": -1.2,
   "aId": "a0ca4338-b610-4630-9f41-8dfd380e1af7",
   "bId": "d6c15f91-4cc9-4612-8ec3-8f4ebd4e0cc1"
  },
  {
   "a": "Amanda Kahriman",
   "b": "Sara Synn",
   "team": "Monroe",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -2.4,
   "avgActual": -7,
   "avgExpected": -1.3,
   "aId": "2138af89-34bc-4ee2-9955-ff16f0997031",
   "bId": "37acfc18-a8d1-4ea0-8c21-0d830c9f4f90"
  },
  {
   "a": "Nathan Law",
   "b": "Stacy Walkowitz",
   "team": "ACE Moorestown",
   "n": 5,
   "w": 0,
   "l": 5,
   "synergy": -2.6,
   "avgActual": -5.8,
   "avgExpected": -1.2,
   "aId": "3c81d27f-9e68-439b-a476-f5ac1a54f45a",
   "bId": "a19b179a-6a16-43a7-b2af-8d6e8d1a1205"
  },
  {
   "a": "Michelle Quach",
   "b": "Matthew Chen",
   "team": "Jersey Devil",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -2.6,
   "avgActual": -8.3,
   "avgExpected": -2.2,
   "aId": "5f0dcbe9-bb0e-496d-99d2-06f01ff2c77b",
   "bId": "68e9ac74-5119-4dbb-8503-72bcdbade183"
  },
  {
   "a": "Alex Abad",
   "b": "Dustin Rabinowitz",
   "team": "Bounce Philly",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -2.8,
   "avgActual": -6.7,
   "avgExpected": -0.1,
   "aId": "bc881ebc-7a42-43be-b1b2-9c29c59a4132",
   "bId": "d23839c0-334b-4423-9305-0c6281523d5d"
  },
  {
   "a": "Arianna Haresign",
   "b": "Matthew Matro",
   "team": "Jersey Devil",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -3,
   "avgActual": -5,
   "avgExpected": 1.9,
   "aId": "556f84fc-4f7c-4199-a104-6e906d71605c",
   "bId": "7b2e1bed-f387-48de-a028-bdde357bb3af"
  },
  {
   "a": "Mickey Cook",
   "b": "Chris Damato",
   "team": "Pickle House",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -3.1,
   "avgActual": -8.2,
   "avgExpected": -2.1,
   "aId": "3babc519-f395-4ef7-8f6f-b38d25c139d0",
   "bId": "445e89c8-a23c-440c-bd3c-7eab366bdd85"
  },
  {
   "a": "Cristi Landrigan",
   "b": "Nahla Bernhardt",
   "team": "Dill Dinkers Hatboro The Factory",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -3.6,
   "avgActual": -5.7,
   "avgExpected": 2.6,
   "aId": "1be028eb-1b92-4961-b508-fa0879c78017",
   "bId": "9dae8c17-6878-473a-83e9-a43b434f876b"
  }
 ],
 "matches": [
  {
   "result": "away",
   "week": 1,
   "home": "Monroe",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-08-26T19:00:00",
   "complete": true,
   "homePoints": 604,
   "awayPoints": 639,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ruhi Shah",
      "Maanav Shah"
     ],
     "a": [
      "Anisha Malhotra",
      "Chris Long"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sophia Kaufmann",
      "Shreyas Pani"
     ],
     "a": [
      "Paula Ro",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Morgan Fishman",
      "Anthony Ursino"
     ],
     "a": [
      "Gissel Escalante",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Richa Shah",
      "Dilan Shah"
     ],
     "a": [
      "Ally Yan",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Richa Shah",
      "Ruhi Shah"
     ],
     "a": [
      "Gissel Escalante",
      "Paula Ro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sophia Kaufmann",
      "Angela Luo"
     ],
     "a": [
      "Anisha Malhotra",
      "Amy Yan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Dilan Shah",
      "Maanav Shah"
     ],
     "a": [
      "Chris Long",
      "Sidd Pathare"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Eric Lin",
      "Shreyas Pani"
     ],
     "a": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Richa Shah",
      "Dilan Shah"
     ],
     "a": [
      "Paula Ro",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 28,
     "as": 26,
     "h": [
      "Ruhi Shah",
      "Maanav Shah"
     ],
     "a": [
      "Anisha Malhotra",
      "Chris Long"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Morgan Fishman",
      "Anthony Ursino"
     ],
     "a": [
      "Amy Yan",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Angela Luo",
      "Eric Lin"
     ],
     "a": [
      "Ally Yan",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Morgan Fishman"
     ],
     "a": [
      "Gissel Escalante",
      "Paula Ro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Sophia Kaufmann",
      "Angela Luo"
     ],
     "a": [
      "Anisha Malhotra",
      "Ally Yan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Dilan Shah",
      "Maanav Shah"
     ],
     "a": [
      "Chris Long",
      "Sidd Pathare"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Shreyas Pani",
      "Anthony Ursino"
     ],
     "a": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Richa Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Gissel Escalante",
      "Chris Long"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sophia Kaufmann",
      "Maanav Shah"
     ],
     "a": [
      "Ally Yan",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Ruhi Shah",
      "Eric Lin"
     ],
     "a": [
      "Anisha Malhotra",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Angela Luo",
      "Anthony Ursino"
     ],
     "a": [
      "Amy Yan",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Morgan Fishman"
     ],
     "a": [
      "Gissel Escalante",
      "Amy Yan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Richa Shah",
      "Angela Luo"
     ],
     "a": [
      "Paula Ro",
      "Ally Yan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Maanav Shah",
      "Eric Lin"
     ],
     "a": [
      "Chris Long",
      "Jason Makarevic"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Shreyas Pani",
      "Dilan Shah"
     ],
     "a": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Richa Shah",
      "Maanav Shah"
     ],
     "a": [
      "Gissel Escalante",
      "Chris Long"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ruhi Shah",
      "Eric Lin"
     ],
     "a": [
      "Anisha Malhotra",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sophia Kaufmann",
      "Anthony Ursino"
     ],
     "a": [
      "Ally Yan",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Morgan Fishman",
      "Shreyas Pani"
     ],
     "a": [
      "Amy Yan",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Sophia Kaufmann"
     ],
     "a": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Morgan Fishman",
      "Angela Luo"
     ],
     "a": [
      "Paula Ro",
      "Amy Yan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Maanav Shah",
      "Anthony Ursino"
     ],
     "a": [
      "Chris Long",
      "Jason Makarevic"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Eric Lin",
      "Shreyas Pani"
     ],
     "a": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 1,
   "home": "Flemington",
   "away": "Pickle House",
   "time": "2026-08-26T19:00:00",
   "complete": true,
   "homePoints": 553,
   "awayPoints": 644,
   "homeGW": 9,
   "awayGW": 23,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Suzi Battison",
      "Robbie Oddy"
     ],
     "a": [
      "Kerrin Maurer",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Aimee Castellano",
      "Ross Switkes"
     ],
     "a": [
      "Yoyo Shen",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Melissa Dardani",
      "Thomas Connolly"
     ],
     "a": [
      "Emily Babinsky",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ],
     "a": [
      "Lissa Eagles",
      "Chris Damato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Susan Ackley",
      "Kelly Arvidson"
     ],
     "a": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Suzi Battison",
      "Melissa Dardani"
     ],
     "a": [
      "Emily Babinsky",
      "Yoyo Shen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Robbie Oddy",
      "Thomas Connolly"
     ],
     "a": [
      "Zach Hollmann",
      "Deepak Sunku"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Patrick Ryan",
      "Ross Switkes"
     ],
     "a": [
      "Mickey Cook",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ],
     "a": [
      "Kerrin Maurer",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Aimee Castellano",
      "Robbie Oddy"
     ],
     "a": [
      "Emily Babinsky",
      "Deepak Sunku"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Melissa Dardani",
      "Thomas Connolly"
     ],
     "a": [
      "Lissa Eagles",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Suzi Battison",
      "Ross Switkes"
     ],
     "a": [
      "Yoyo Shen",
      "Michael Li"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Suzi Battison",
      "Melissa Dardani"
     ],
     "a": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Susan Ackley",
      "Kelly Arvidson"
     ],
     "a": [
      "Emily Babinsky",
      "Yoyo Shen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Robbie Oddy",
      "Thomas Connolly"
     ],
     "a": [
      "Mickey Cook",
      "Zach Hollmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Patrick Ryan",
      "Ross Switkes"
     ],
     "a": [
      "Michael Li",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Melissa Dardani",
      "Robbie Oddy"
     ],
     "a": [
      "Emily Babinsky",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Susan Ackley",
      "Ross Switkes"
     ],
     "a": [
      "Kerrin Maurer",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Aimee Castellano",
      "Patrick Ryan"
     ],
     "a": [
      "Yoyo Shen",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Suzi Battison",
      "Thomas Connolly"
     ],
     "a": [
      "Lissa Eagles",
      "Deepak Sunku"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Aimee Castellano"
     ],
     "a": [
      "Yoyo Shen",
      "Lissa Eagles"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Suzi Battison",
      "Susan Ackley"
     ],
     "a": [
      "Kerrin Maurer",
      "Emily Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Robbie Oddy",
      "Patrick Ryan"
     ],
     "a": [
      "Michael Li",
      "Zach Hollmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Thomas Connolly",
      "Ross Switkes"
     ],
     "a": [
      "Deepak Sunku",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Susan Ackley",
      "Ross Switkes"
     ],
     "a": [
      "Yoyo Shen",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Aimee Castellano",
      "Patrick Ryan"
     ],
     "a": [
      "Emily Babinsky",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Melissa Dardani",
      "Robbie Oddy"
     ],
     "a": [
      "Lissa Eagles",
      "Deepak Sunku"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Suzi Battison",
      "Thomas Connolly"
     ],
     "a": [
      "Kerrin Maurer",
      "Michael Li"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ],
     "a": [
      "Lissa Eagles",
      "Yoyo Shen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Susan Ackley",
      "Aimee Castellano"
     ],
     "a": [
      "Kerrin Maurer",
      "Emily Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Robbie Oddy",
      "Ross Switkes"
     ],
     "a": [
      "Deepak Sunku",
      "Chris Damato"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Thomas Connolly",
      "Patrick Ryan"
     ],
     "a": [
      "Zach Hollmann",
      "Michael Li"
     ]
    }
   ],
   "subs": [
    "Deepak Sunku"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Dill Dinkers Hatboro Aces",
   "away": "Jersey Devil",
   "time": "2026-08-26T19:30:00",
   "complete": true,
   "homePoints": 605,
   "awayPoints": 648,
   "homeGW": 11,
   "awayGW": 21,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Will Delaney"
     ],
     "a": [
      "Michelle Quach",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Erika Richards",
      "William Lee"
     ],
     "a": [
      "Rachel Berger",
      "Stephen Conger"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Lilie Sen",
      "Robert Schimony"
     ],
     "a": [
      "Danielle Bernero",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Claudya Elefante",
      "Ryan Rosen"
     ],
     "a": [
      "Michaela Pierznik",
      "Ryan Furman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Claudya Elefante",
      "Sarah Ross"
     ],
     "a": [
      "Danielle Bernero",
      "Rachel Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Erika Richards",
      "Lilie Sen"
     ],
     "a": [
      "Michelle Quach",
      "Lauren Mercado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Robert Schimony",
      "William Lee"
     ],
     "a": [
      "Vince Abate",
      "Johny Mario"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ryan Rosen",
      "Will Delaney"
     ],
     "a": [
      "Ryan Furman",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Will Delaney"
     ],
     "a": [
      "Rachel Berger",
      "Stephen Conger"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Claudya Elefante",
      "Ryan Rosen"
     ],
     "a": [
      "Michelle Quach",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lilie Sen",
      "William Lee"
     ],
     "a": [
      "Lauren Mercado",
      "Vince Abate"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Erika Richards",
      "Robert Schimony"
     ],
     "a": [
      "Michaela Pierznik",
      "Ryan Furman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Claudya Elefante",
      "Lilie Sen"
     ],
     "a": [
      "Michelle Quach",
      "Danielle Bernero"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Erika Richards",
      "Sarah Ross"
     ],
     "a": [
      "Lauren Mercado",
      "Michaela Pierznik"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ryan Rosen",
      "Robert Schimony"
     ],
     "a": [
      "Johny Mario",
      "Vince Abate"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Will Delaney",
      "William Lee"
     ],
     "a": [
      "Caleb Perry-Abner",
      "Ryan Furman"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Erika Richards",
      "William Lee"
     ],
     "a": [
      "Michelle Quach",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sarah Ross",
      "Ryan Rosen"
     ],
     "a": [
      "Danielle Bernero",
      "Vince Abate"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Lilie Sen",
      "Will Delaney"
     ],
     "a": [
      "Michaela Pierznik",
      "Stephen Conger"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Robert Schimony"
     ],
     "a": [
      "Rachel Berger",
      "Johny Mario"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Sarah Ross"
     ],
     "a": [
      "Rachel Berger",
      "Michaela Pierznik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Erika Richards",
      "Lilie Sen"
     ],
     "a": [
      "Lauren Mercado",
      "Michelle Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Ryan Rosen",
      "Will Delaney"
     ],
     "a": [
      "Vince Abate",
      "Stephen Conger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "William Lee",
      "Robert Schimony"
     ],
     "a": [
      "Johny Mario",
      "Ryan Furman"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Robert Schimony"
     ],
     "a": [
      "Danielle Bernero",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Sarah Ross",
      "William Lee"
     ],
     "a": [
      "Lauren Mercado",
      "Stephen Conger"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Erika Richards",
      "Ryan Rosen"
     ],
     "a": [
      "Rachel Berger",
      "Ryan Furman"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Lilie Sen",
      "Will Delaney"
     ],
     "a": [
      "Michaela Pierznik",
      "Johny Mario"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Lilie Sen"
     ],
     "a": [
      "Danielle Bernero",
      "Michelle Quach"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Erika Richards"
     ],
     "a": [
      "Michaela Pierznik",
      "Lauren Mercado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 28,
     "h": [
      "Ryan Rosen",
      "William Lee"
     ],
     "a": [
      "Johny Mario",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Robert Schimony",
      "Will Delaney"
     ],
     "a": [
      "Vince Abate",
      "Stephen Conger"
     ]
    }
   ],
   "subs": [
    "Lilie Sen",
    "Vince Abate"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Home Court",
   "away": "Jersey Pickleball Club",
   "time": "2026-08-26T19:30:00",
   "complete": true,
   "homePoints": 604,
   "awayPoints": 630,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Lynda Tomaru",
      "Elliot Stevens"
     ],
     "a": [
      "Joey Angelson",
      "Robert Khalev"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Sheila Siu",
      "Ken Velarde"
     ],
     "a": [
      "Eva Danieli",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Taylor Peracchio",
      "Daniel Gallegos"
     ],
     "a": [
      "Noelle Ramirez",
      "Andrew Bernard"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Kara Infante",
      "Marcos Claros"
     ],
     "a": [
      "Tin Wai Kwan",
      "Zach Hizer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kara Infante",
      "Ariana Rizvani"
     ],
     "a": [
      "Tin Wai Kwan",
      "Joey Angelson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Taylor Peracchio",
      "Lynda Tomaru"
     ],
     "a": [
      "Eva Danieli",
      "Noelle Ramirez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ken Velarde",
      "Aidan Jackson"
     ],
     "a": [
      "Zach Hizer",
      "Andrew Bernard"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Zachery Corey",
      "Elliot Stevens"
     ],
     "a": [
      "Kevin Wysoczynski",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sheila Siu",
      "Aidan Jackson"
     ],
     "a": [
      "Eva Danieli",
      "Robert Khalev"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Taylor Peracchio",
      "Daniel Gallegos"
     ],
     "a": [
      "Noelle Ramirez",
      "Andrew Bernard"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ariana Rizvani",
      "Marcos Claros"
     ],
     "a": [
      "Tin Wai Kwan",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Lynda Tomaru",
      "Elliot Stevens"
     ],
     "a": [
      "Joey Angelson",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kara Infante",
      "Ariana Rizvani"
     ],
     "a": [
      "Joey Angelson",
      "Tin Wai Kwan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Taylor Peracchio",
      "Lynda Tomaru"
     ],
     "a": [
      "Eva Danieli",
      "Noelle Ramirez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Daniel Gallegos",
      "Ken Velarde"
     ],
     "a": [
      "Zach Hizer",
      "Matt Schall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Aidan Jackson",
      "Elliot Stevens"
     ],
     "a": [
      "Kevin Wysoczynski",
      "Robert Khalev"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ],
     "a": [
      "Joey Angelson",
      "Robert Khalev"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kara Infante",
      "Marcos Claros"
     ],
     "a": [
      "Tin Wai Kwan",
      "Andrew Bernard"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Taylor Peracchio",
      "Zachery Corey"
     ],
     "a": [
      "Noelle Ramirez",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lynda Tomaru",
      "Ken Velarde"
     ],
     "a": [
      "Eva Danieli",
      "Zach Hizer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ariana Rizvani",
      "Sheila Siu"
     ],
     "a": [
      "Joey Angelson",
      "Eva Danieli"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Taylor Peracchio",
      "Kara Infante"
     ],
     "a": [
      "Tin Wai Kwan",
      "Noelle Ramirez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Daniel Gallegos",
      "Ken Velarde"
     ],
     "a": [
      "Andrew Bernard",
      "Matt Schall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Elliot Stevens",
      "Zachery Corey"
     ],
     "a": [
      "Zach Hizer",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Lynda Tomaru",
      "Daniel Gallegos"
     ],
     "a": [
      "Eva Danieli",
      "Robert Khalev"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kara Infante",
      "Aidan Jackson"
     ],
     "a": [
      "Tin Wai Kwan",
      "Andrew Bernard"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Taylor Peracchio",
      "Zachery Corey"
     ],
     "a": [
      "Noelle Ramirez",
      "Zach Hizer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Ariana Rizvani",
      "Marcos Claros"
     ],
     "a": [
      "Joey Angelson",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ariana Rizvani",
      "Sheila Siu"
     ],
     "a": [
      "Joey Angelson",
      "Eva Danieli"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Taylor Peracchio",
      "Kara Infante"
     ],
     "a": [
      "Tin Wai Kwan",
      "Noelle Ramirez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Marcos Claros",
      "Elliot Stevens"
     ],
     "a": [
      "Matt Schall",
      "Zach Hizer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ken Velarde",
      "Aidan Jackson"
     ],
     "a": [
      "Robert Khalev",
      "Kevin Wysoczynski"
     ]
    }
   ],
   "subs": [
    "Tin Wai Kwan",
    "Noelle Ramirez"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Bounce Malvern",
   "away": "Dill Dinkers Hatboro The Factory",
   "time": "2026-08-26T19:30:00",
   "complete": true,
   "homePoints": 574,
   "awayPoints": 676,
   "homeGW": 8,
   "awayGW": 24,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Yuki Kim",
      "Darren Johnson"
     ],
     "a": [
      "Marina Cozac",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Nam Barsh",
      "Chris Tabeling"
     ],
     "a": [
      "Hannah Nussbaum",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Harriet Levin",
      "Nick Meale"
     ],
     "a": [
      "Nahla Bernhardt",
      "Kenoa Tio"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Megan Harvey",
      "Shashank Kamdar"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Yuki Kim",
      "Harriet Levin"
     ],
     "a": [
      "Hannah Nussbaum",
      "Cristi Landrigan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Nam Barsh"
     ],
     "a": [
      "Marina Cozac",
      "Kaylyn Swankoski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Zyril Carilo",
      "Nick Meale"
     ],
     "a": [
      "Conor Landrigan",
      "Kenoa Tio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Chris Tabeling",
      "Darren Johnson"
     ],
     "a": [
      "Dylan Ashbach",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Nam Barsh",
      "Darren Johnson"
     ],
     "a": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Zyril Carilo"
     ],
     "a": [
      "Hannah Nussbaum",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Megan Harvey",
      "Shashank Kamdar"
     ],
     "a": [
      "Nahla Bernhardt",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Marina Cozac",
      "Kenoa Tio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Harriet Levin",
      "Megan Harvey"
     ],
     "a": [
      "Hannah Nussbaum",
      "Marina Cozac"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Nam Barsh",
      "Sarah Kline"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Shashank Kamdar",
      "Zyril Carilo"
     ],
     "a": [
      "Varun Prakash",
      "Kenoa Tio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "Dylan Ashbach",
      "Conor Landrigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Megan Harvey",
      "Chris Tabeling"
     ],
     "a": [
      "Marina Cozac",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Shashank Kamdar"
     ],
     "a": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Harriet Levin",
      "Darren Johnson"
     ],
     "a": [
      "Nahla Bernhardt",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Nam Barsh",
      "Harriet Levin"
     ],
     "a": [
      "Cristi Landrigan",
      "Hannah Nussbaum"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Yuki Kim",
      "Sarah Kline"
     ],
     "a": [
      "Marina Cozac",
      "Kaylyn Swankoski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Zyril Carilo",
      "Darren Johnson"
     ],
     "a": [
      "Conor Landrigan",
      "Kenoa Tio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "Andrew Wakefield",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Megan Harvey",
      "Chris Tabeling"
     ],
     "a": [
      "Marina Cozac",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Zyril Carilo"
     ],
     "a": [
      "Cristi Landrigan",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Nam Barsh",
      "Shashank Kamdar"
     ],
     "a": [
      "Nahla Bernhardt",
      "Conor Landrigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Yuki Kim",
      "Darren Johnson"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Varun Prakash"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Nam Barsh",
      "Megan Harvey"
     ],
     "a": [
      "Cristi Landrigan",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Yuki Kim",
      "Harriet Levin"
     ],
     "a": [
      "Hannah Nussbaum",
      "Kaylyn Swankoski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Zyril Carilo",
      "Nick Meale"
     ],
     "a": [
      "Dylan Ashbach",
      "Varun Prakash"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Shashank Kamdar",
      "Chris Tabeling"
     ],
     "a": [
      "Kenoa Tio",
      "Andrew Wakefield"
     ]
    }
   ],
   "subs": [
    "Darren Johnson"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Pickle House",
   "time": "2026-09-02T19:00:00",
   "complete": true,
   "homePoints": 627,
   "awayPoints": 621,
   "homeGW": 16,
   "awayGW": 16,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Gissel Escalante",
      "Jason Makarevic"
     ],
     "a": [
      "Taylor Hartman",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Zoe Ousouljoglou",
      "Camrin Cronheim"
     ],
     "a": [
      "Kerrin Maurer",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Ally Yan",
      "Sidd Pathare"
     ],
     "a": [
      "Emily Babinsky",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Anisha Malhotra",
      "Chris Long"
     ],
     "a": [
      "Yoyo Shen",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ],
     "a": [
      "Taylor Hartman",
      "Yoyo Shen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Amy Yan",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ],
     "a": [
      "Zach Hollmann",
      "Chris Damato"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Chris Long",
      "Joshua Ahn"
     ],
     "a": [
      "Michael Li",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Zoe Ousouljoglou",
      "Chris Long"
     ],
     "a": [
      "Taylor Hartman",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Gissel Escalante",
      "Jason Makarevic"
     ],
     "a": [
      "Yoyo Shen",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Amy Yan",
      "Joshua Ahn"
     ],
     "a": [
      "Lissa Eagles",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ally Yan",
      "Camrin Cronheim"
     ],
     "a": [
      "Emily Babinsky",
      "Mickey Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ally Yan",
      "Anisha Malhotra"
     ],
     "a": [
      "Taylor Hartman",
      "Emily Babinsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Gissel Escalante",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ],
     "a": [
      "Zach Hollmann",
      "Chris Damato"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Joshua Ahn",
      "Sidd Pathare"
     ],
     "a": [
      "Mickey Cook",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ],
     "a": [
      "Yoyo Shen",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Gissel Escalante",
      "Chris Long"
     ],
     "a": [
      "Kerrin Maurer",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Amy Yan",
      "Jason Makarevic"
     ],
     "a": [
      "Emily Babinsky",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ally Yan",
      "Joshua Ahn"
     ],
     "a": [
      "Lissa Eagles",
      "Mickey Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Zoe Ousouljoglou",
      "Amy Yan"
     ],
     "a": [
      "Taylor Hartman",
      "Lissa Eagles"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ],
     "a": [
      "Kerrin Maurer",
      "Emily Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ],
     "a": [
      "Chris Damato",
      "Michael Li"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Chris Long",
      "Joshua Ahn"
     ],
     "a": [
      "Zach Hollmann",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ],
     "a": [
      "Taylor Hartman",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Gissel Escalante",
      "Chris Long"
     ],
     "a": [
      "Kerrin Maurer",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Zoe Ousouljoglou",
      "Sidd Pathare"
     ],
     "a": [
      "Yoyo Shen",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ally Yan",
      "Jason Makarevic"
     ],
     "a": [
      "Lissa Eagles",
      "Mickey Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Anisha Malhotra",
      "Amy Yan"
     ],
     "a": [
      "Yoyo Shen",
      "Emily Babinsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Gissel Escalante",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Kerrin Maurer",
      "Taylor Hartman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Chris Long",
      "Jason Makarevic"
     ],
     "a": [
      "Chris Damato",
      "Michael Li"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Joshua Ahn",
      "Sidd Pathare"
     ],
     "a": [
      "Zach Hollmann",
      "Dipen Bhatt"
     ]
    }
   ],
   "subs": [
    "Joshua Ahn"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Bounce Malvern",
   "away": "ACE Moorestown",
   "time": "2026-09-02T19:30:00",
   "complete": true,
   "homePoints": 648,
   "awayPoints": 537,
   "homeGW": 21,
   "awayGW": 11,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Nam Barsh",
      "Shashank Kamdar"
     ],
     "a": [
      "Stacy Walkowitz",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Harriet Levin",
      "Jonah Karczmer"
     ],
     "a": [
      "Anita Buggins",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Yuki Kim",
      "Lou Frignito"
     ],
     "a": [
      "Jennifer Sanchez",
      "Marc Harden"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Teresa Wang",
      "Nick Meale"
     ],
     "a": [
      "Brittany Hall",
      "Vaughn Mcclelland"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Harriet Levin",
      "Sarah Kline"
     ],
     "a": [
      "Anita Buggins",
      "Jennifer Sanchez"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Yuki Kim",
      "Teresa Wang"
     ],
     "a": [
      "Brittany Hall",
      "Stacy Walkowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Shashank Kamdar",
      "Jonah Karczmer"
     ],
     "a": [
      "Nathan Law",
      "Damien Stahl"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Lou Frignito",
      "Nick Meale"
     ],
     "a": [
      "Marc Harden",
      "Vaughn Mcclelland"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Teresa Wang",
      "Nick Meale"
     ],
     "a": [
      "Brittany Hall",
      "Marc Harden"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Nam Barsh",
      "Jonah Karczmer"
     ],
     "a": [
      "Jennifer Sanchez",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Harriet Levin",
      "Shashank Kamdar"
     ],
     "a": [
      "Anita Buggins",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Yuki Kim",
      "Lou Frignito"
     ],
     "a": [
      "Stacy Walkowitz",
      "Vaughn Mcclelland"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Teresa Wang",
      "Nam Barsh"
     ],
     "a": [
      "Jennifer Sanchez",
      "Brittany Hall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Harriet Levin"
     ],
     "a": [
      "Anita Buggins",
      "Stacy Walkowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Lou Frignito",
      "Nick Meale"
     ],
     "a": [
      "Damien Stahl",
      "Vaughn Mcclelland"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Shashank Kamdar",
      "Jonah Karczmer"
     ],
     "a": [
      "Nathan Law",
      "Marc Harden"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Nam Barsh",
      "Jonah Karczmer"
     ],
     "a": [
      "Anita Buggins",
      "Vaughn Mcclelland"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 4,
     "h": [
      "Teresa Wang",
      "Shashank Kamdar"
     ],
     "a": [
      "Brittany Hall",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Lou Frignito"
     ],
     "a": [
      "Stacy Walkowitz",
      "Marc Harden"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Jennifer Sanchez",
      "Damien Stahl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Yuki Kim",
      "Sarah Kline"
     ],
     "a": [
      "Stacy Walkowitz",
      "Brittany Hall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Nam Barsh",
      "Harriet Levin"
     ],
     "a": [
      "Anita Buggins",
      "Jennifer Sanchez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Lou Frignito",
      "Jonah Karczmer"
     ],
     "a": [
      "Nathan Law",
      "Marc Harden"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Nick Meale",
      "Shashank Kamdar"
     ],
     "a": [
      "Damien Stahl",
      "Vaughn Mcclelland"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Harriet Levin",
      "Lou Frignito"
     ],
     "a": [
      "Jennifer Sanchez",
      "Vaughn Mcclelland"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Shashank Kamdar"
     ],
     "a": [
      "Anita Buggins",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Teresa Wang",
      "Jonah Karczmer"
     ],
     "a": [
      "Brittany Hall",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Stacy Walkowitz",
      "Marc Harden"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Teresa Wang",
      "Nam Barsh"
     ],
     "a": [
      "Anita Buggins",
      "Stacy Walkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Yuki Kim",
      "Sarah Kline"
     ],
     "a": [
      "Brittany Hall",
      "Jennifer Sanchez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Lou Frignito",
      "Shashank Kamdar"
     ],
     "a": [
      "Nathan Law",
      "Damien Stahl"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Nick Meale",
      "Jonah Karczmer"
     ],
     "a": [
      "Marc Harden",
      "Vaughn Mcclelland"
     ]
    }
   ],
   "subs": [
    "Marc Harden",
    "Vaughn Mcclelland"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Dill Dinkers Hatboro Aces",
   "away": "Bounce Philly",
   "time": "2026-09-02T19:30:00",
   "complete": true,
   "homePoints": 557,
   "awayPoints": 651,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Hannah Nussbaum",
      "Andrew Wakefield"
     ],
     "a": [
      "Rachel Alfano",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Julia Plein",
      "Anushk Gupta"
     ],
     "a": [
      "Charlotte Healey",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Claudya Elefante",
      "Adam Beck"
     ],
     "a": [
      "Alyssa Boyle",
      "Ashwin Korde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Erika Richards",
      "William Lee"
     ],
     "a": [
      "Elysia Price",
      "Alexander Tong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Erika Richards"
     ],
     "a": [
      "Alex Abad",
      "Charlotte Healey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Alyssa Tartaglia",
      "Hannah Nussbaum"
     ],
     "a": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Andrew Wakefield",
      "Anushk Gupta"
     ],
     "a": [
      "Ashwin Korde",
      "Alexander Tong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Robert Schimony",
      "William Lee"
     ],
     "a": [
      "Zachary Lessner",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Julia Plein",
      "Robert Schimony"
     ],
     "a": [
      "Rachel Alfano",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Andrew Wakefield"
     ],
     "a": [
      "Alyssa Boyle",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sarah Ross",
      "Anushk Gupta"
     ],
     "a": [
      "Elysia Price",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Adam Beck"
     ],
     "a": [
      "Charlotte Healey",
      "Alexander Tong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Hannah Nussbaum"
     ],
     "a": [
      "Alex Abad",
      "Charlotte Healey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Claudya Elefante"
     ],
     "a": [
      "Alyssa Boyle",
      "Elysia Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "Robert Schimony"
     ],
     "a": [
      "Mark Kilimnik",
      "Zachary Lessner"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Adam Beck",
      "William Lee"
     ],
     "a": [
      "Ashwin Korde",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Erika Richards",
      "William Lee"
     ],
     "a": [
      "Rachel Alfano",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Hannah Nussbaum",
      "Andrew Wakefield"
     ],
     "a": [
      "Alex Abad",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Julia Plein",
      "Robert Schimony"
     ],
     "a": [
      "Charlotte Healey",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Adam Beck"
     ],
     "a": [
      "Elysia Price",
      "Alexander Tong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Hannah Nussbaum",
      "Claudya Elefante"
     ],
     "a": [
      "Alex Abad",
      "Rachel Alfano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Sarah Ross"
     ],
     "a": [
      "Alyssa Boyle",
      "Elysia Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Anushk Gupta",
      "Andrew Wakefield"
     ],
     "a": [
      "Mark Kilimnik",
      "Zachary Lessner"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Robert Schimony",
      "Adam Beck"
     ],
     "a": [
      "Ashwin Korde",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Julia Plein",
      "William Lee"
     ],
     "a": [
      "Rachel Alfano",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Erika Richards",
      "Adam Beck"
     ],
     "a": [
      "Alyssa Boyle",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Andrew Wakefield"
     ],
     "a": [
      "Charlotte Healey",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sarah Ross",
      "Anushk Gupta"
     ],
     "a": [
      "Alex Abad",
      "Ashwin Korde"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Hannah Nussbaum"
     ],
     "a": [
      "Elysia Price",
      "Rachel Alfano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Erika Richards",
      "Julia Plein"
     ],
     "a": [
      "Alyssa Boyle",
      "Alex Abad"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Andrew Wakefield",
      "Robert Schimony"
     ],
     "a": [
      "Alexander Tong",
      "William Hayes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anushk Gupta",
      "William Lee"
     ],
     "a": [
      "Ashwin Korde",
      "Mark Kilimnik"
     ]
    }
   ],
   "subs": [
    "Andrew Wakefield",
    "Hannah Nussbaum"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Home Court",
   "away": "Monroe",
   "time": "2026-09-02T19:30:00",
   "complete": true,
   "homePoints": 573,
   "awayPoints": 622,
   "homeGW": 10,
   "awayGW": 22,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Christine Sandella",
      "Marcos Claros"
     ],
     "a": [
      "Richa Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sheila Siu",
      "Noah Goding"
     ],
     "a": [
      "Ruhi Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jen Vorel",
      "Ken Velarde"
     ],
     "a": [
      "Sara Synn",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kara Infante",
      "Austin Williams"
     ],
     "a": [
      "Amanda Kahriman",
      "Anthony Ursino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Christine Sandella",
      "Aurora Lewis"
     ],
     "a": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kara Infante",
      "Jen Vorel"
     ],
     "a": [
      "Ruhi Shah",
      "Sara Synn"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Aidan Jackson",
      "Noah Goding"
     ],
     "a": [
      "Maanav Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Ken Velarde",
      "Austin Williams"
     ],
     "a": [
      "Shreyas Pani",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sheila Siu",
      "Noah Goding"
     ],
     "a": [
      "Amalia Ditrapani",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kara Infante",
      "Ken Velarde"
     ],
     "a": [
      "Richa Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jen Vorel",
      "Austin Williams"
     ],
     "a": [
      "Sara Synn",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Christine Sandella",
      "Marcos Claros"
     ],
     "a": [
      "Ruhi Shah",
      "Anthony Ursino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Christine Sandella",
      "Jen Vorel"
     ],
     "a": [
      "Ruhi Shah",
      "Richa Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kara Infante",
      "Aurora Lewis"
     ],
     "a": [
      "Amanda Kahriman",
      "Amalia Ditrapani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Marcos Claros",
      "Ken Velarde"
     ],
     "a": [
      "Dilan Shah",
      "Anthony Ursino"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Austin Williams",
      "Noah Goding"
     ],
     "a": [
      "Shreyas Pani",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Aurora Lewis",
      "Aidan Jackson"
     ],
     "a": [
      "Ruhi Shah",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sheila Siu",
      "Ken Velarde"
     ],
     "a": [
      "Richa Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Christine Sandella",
      "Austin Williams"
     ],
     "a": [
      "Sara Synn",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Kara Infante",
      "Marcos Claros"
     ],
     "a": [
      "Amalia Ditrapani",
      "Anthony Ursino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Christine Sandella",
      "Jen Vorel"
     ],
     "a": [
      "Ruhi Shah",
      "Amalia Ditrapani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kara Infante",
      "Aurora Lewis"
     ],
     "a": [
      "Sara Synn",
      "Amanda Kahriman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Ken Velarde",
      "Aidan Jackson"
     ],
     "a": [
      "Dilan Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Marcos Claros",
      "Austin Williams"
     ],
     "a": [
      "Anthony Ursino",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Kara Infante",
      "Marcos Claros"
     ],
     "a": [
      "Ruhi Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sheila Siu",
      "Aidan Jackson"
     ],
     "a": [
      "Richa Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jen Vorel",
      "Austin Williams"
     ],
     "a": [
      "Amalia Ditrapani",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Christine Sandella",
      "Ken Velarde"
     ],
     "a": [
      "Amanda Kahriman",
      "Anthony Ursino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jen Vorel",
      "Aurora Lewis"
     ],
     "a": [
      "Richa Shah",
      "Sara Synn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Christine Sandella",
      "Kara Infante"
     ],
     "a": [
      "Ruhi Shah",
      "Amanda Kahriman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Aidan Jackson",
      "Marcos Claros"
     ],
     "a": [
      "Dilan Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Austin Williams",
      "Ken Velarde"
     ],
     "a": [
      "Eric Lin",
      "Shreyas Pani"
     ]
    }
   ],
   "subs": [
    "Christine Sandella"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Jersey Pickleball Club",
   "away": "Flemington",
   "time": "2026-09-02T19:30:00",
   "complete": true,
   "homePoints": 610,
   "awayPoints": 626,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Tom Laiso"
     ],
     "a": [
      "Melissa Dardani",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Catherine Stewart",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Chanda Mccoy",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Eva Danieli",
      "Matt Schall"
     ],
     "a": [
      "Elisangela Harrington",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Katalina Wang",
      "Andrew Bernard"
     ],
     "a": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Eva Danieli",
      "Katalina Wang"
     ],
     "a": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Joey Angelson",
      "Catherine Stewart"
     ],
     "a": [
      "Elisangela Harrington",
      "Chanda Mccoy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Matt Schall",
      "Andrew Bernard"
     ],
     "a": [
      "Robbie Oddy",
      "Thomas Connolly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sebastian Ferrer",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Patrick Ryan",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Katalina Wang",
      "Tom Laiso"
     ],
     "a": [
      "Melissa Dardani",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Sebastian Ferrer"
     ],
     "a": [
      "Chanda Mccoy",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Andrew Bernard"
     ],
     "a": [
      "Elisangela Harrington",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Catherine Stewart",
      "Matt Schall"
     ],
     "a": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Eva Danieli",
      "Catherine Stewart"
     ],
     "a": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Joey Angelson",
      "Katalina Wang"
     ],
     "a": [
      "Elisangela Harrington",
      "Chanda Mccoy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Matt Schall",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Robbie Oddy",
      "Thomas Connolly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Tom Laiso",
      "Sebastian Ferrer"
     ],
     "a": [
      "Patrick Ryan",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Joey Angelson",
      "Tom Laiso"
     ],
     "a": [
      "Melissa Dardani",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Katalina Wang",
      "Sebastian Ferrer"
     ],
     "a": [
      "Chanda Mccoy",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Andrew Bernard"
     ],
     "a": [
      "Elisangela Harrington",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Kelly Arvidson",
      "Ross Switkes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Katalina Wang"
     ],
     "a": [
      "Melissa Dardani",
      "Chanda Mccoy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Eva Danieli",
      "Catherine Stewart"
     ],
     "a": [
      "Kelly Arvidson",
      "Elisangela Harrington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Matt Schall",
      "Sebastian Ferrer"
     ],
     "a": [
      "Robbie Oddy",
      "Ross Switkes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kevin Wysoczynski",
      "Andrew Bernard"
     ],
     "a": [
      "Thomas Connolly",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Katalina Wang",
      "Andrew Bernard"
     ],
     "a": [
      "Melissa Dardani",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Catherine Stewart",
      "Matt Schall"
     ],
     "a": [
      "Chanda Mccoy",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Joey Angelson",
      "Sebastian Ferrer"
     ],
     "a": [
      "Elisangela Harrington",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Eva Danieli",
      "Tom Laiso"
     ],
     "a": [
      "Kelly Arvidson",
      "Ross Switkes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Catherine Stewart"
     ],
     "a": [
      "Melissa Dardani",
      "Chanda Mccoy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Eva Danieli",
      "Katalina Wang"
     ],
     "a": [
      "Kelly Arvidson",
      "Elisangela Harrington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Sebastian Ferrer",
      "Matt Schall"
     ],
     "a": [
      "Thomas Connolly",
      "Ross Switkes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kevin Wysoczynski",
      "Tom Laiso"
     ],
     "a": [
      "Robbie Oddy",
      "Patrick Ryan"
     ]
    }
   ],
   "subs": [
    "Katalina Wang",
    "Chanda Mccoy"
   ]
  },
  {
   "result": "home",
   "week": 3,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Jersey Pickleball Club",
   "time": "2026-09-09T19:00:00",
   "complete": true,
   "homePoints": 663,
   "awayPoints": 562,
   "homeGW": 25,
   "awayGW": 7,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Paula Ro",
      "Hruday Vemparala"
     ],
     "a": [
      "Joey Angelson",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Meghan Mediratta",
      "Chad Durkin"
     ],
     "a": [
      "Adrienne Butrymowicz",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jenna Irwin",
      "Keith Shedlock"
     ],
     "a": [
      "Tin Wai Kwan",
      "Zach Hizer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Zoe Ousouljoglou",
      "Chris Long"
     ],
     "a": [
      "Catherine Stewart",
      "Sebastian Ferrer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Zoe Ousouljoglou",
      "Meghan Mediratta"
     ],
     "a": [
      "Tin Wai Kwan",
      "Joey Angelson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Paula Ro",
      "Anisha Malhotra"
     ],
     "a": [
      "Catherine Stewart",
      "Adrienne Butrymowicz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Chris Long",
      "Chad Durkin"
     ],
     "a": [
      "Sebastian Ferrer",
      "Matt Schall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Hruday Vemparala",
      "Sidd Pathare"
     ],
     "a": [
      "Zach Hizer",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Jenna Irwin",
      "Chad Durkin"
     ],
     "a": [
      "Joey Angelson",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Meghan Mediratta",
      "Hruday Vemparala"
     ],
     "a": [
      "Adrienne Butrymowicz",
      "Sebastian Ferrer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Anisha Malhotra",
      "Sidd Pathare"
     ],
     "a": [
      "Tin Wai Kwan",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Zoe Ousouljoglou",
      "Keith Shedlock"
     ],
     "a": [
      "Catherine Stewart",
      "Zach Hizer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Paula Ro",
      "Jenna Irwin"
     ],
     "a": [
      "Tin Wai Kwan",
      "Adrienne Butrymowicz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Meghan Mediratta",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Catherine Stewart",
      "Joey Angelson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Chris Long",
      "Chad Durkin"
     ],
     "a": [
      "Sebastian Ferrer",
      "Zach Hizer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Hruday Vemparala",
      "Keith Shedlock"
     ],
     "a": [
      "Matt Schall",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Zoe Ousouljoglou",
      "Sidd Pathare"
     ],
     "a": [
      "Tin Wai Kwan",
      "Zach Hizer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Anisha Malhotra",
      "Keith Shedlock"
     ],
     "a": [
      "Joey Angelson",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jenna Irwin",
      "Chris Long"
     ],
     "a": [
      "Catherine Stewart",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Paula Ro",
      "Hruday Vemparala"
     ],
     "a": [
      "Adrienne Butrymowicz",
      "Sebastian Ferrer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Paula Ro",
      "Meghan Mediratta"
     ],
     "a": [
      "Tin Wai Kwan",
      "Catherine Stewart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Anisha Malhotra",
      "Jenna Irwin"
     ],
     "a": [
      "Joey Angelson",
      "Adrienne Butrymowicz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Chad Durkin",
      "Keith Shedlock"
     ],
     "a": [
      "Matt Schall",
      "Zach Hizer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Chris Long",
      "Sidd Pathare"
     ],
     "a": [
      "Sebastian Ferrer",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Anisha Malhotra",
      "Chad Durkin"
     ],
     "a": [
      "Adrienne Butrymowicz",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Zoe Ousouljoglou",
      "Hruday Vemparala"
     ],
     "a": [
      "Joey Angelson",
      "Sebastian Ferrer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Jenna Irwin",
      "Sidd Pathare"
     ],
     "a": [
      "Catherine Stewart",
      "Zach Hizer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Meghan Mediratta",
      "Chris Long"
     ],
     "a": [
      "Tin Wai Kwan",
      "Matt Schall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 28,
     "as": 26,
     "h": [
      "Paula Ro",
      "Anisha Malhotra"
     ],
     "a": [
      "Tin Wai Kwan",
      "Catherine Stewart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Meghan Mediratta",
      "Jenna Irwin"
     ],
     "a": [
      "Joey Angelson",
      "Adrienne Butrymowicz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Chad Durkin",
      "Hruday Vemparala"
     ],
     "a": [
      "Zach Hizer",
      "Sebastian Ferrer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Keith Shedlock",
      "Sidd Pathare"
     ],
     "a": [
      "Matt Schall",
      "Tom Laiso"
     ]
    }
   ],
   "subs": [
    "Tin Wai Kwan"
   ]
  },
  {
   "result": "away",
   "week": 3,
   "home": "Monroe",
   "away": "Pickle House",
   "time": "2026-09-09T19:00:00",
   "complete": true,
   "homePoints": 616,
   "awayPoints": 668,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Angela Luo",
      "Maanav Shah"
     ],
     "a": [
      "Kerrin Maurer",
      "Nick Dehmer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Richa Shah",
      "Eugene Zaslavsky"
     ],
     "a": [
      "Emily Babinsky",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sophia Kaufmann",
      "Anthony Ursino"
     ],
     "a": [
      "Yoyo Shen",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Ruhi Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Taylor Hartman",
      "Zach Hollmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Ruhi Shah",
      "Richa Shah"
     ],
     "a": [
      "Taylor Hartman",
      "Lissa Eagles"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Angela Luo",
      "Morgan Fishman"
     ],
     "a": [
      "Kerrin Maurer",
      "Emily Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Shreyas Pani",
      "Maanav Shah"
     ],
     "a": [
      "Nick Dehmer",
      "Michael Li"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Dilan Shah",
      "Anthony Ursino"
     ],
     "a": [
      "Mickey Cook",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Ruhi Shah",
      "Maanav Shah"
     ],
     "a": [
      "Taylor Hartman",
      "Nick Dehmer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sophia Kaufmann",
      "Eugene Zaslavsky"
     ],
     "a": [
      "Lissa Eagles",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Morgan Fishman",
      "Anthony Ursino"
     ],
     "a": [
      "Yoyo Shen",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Richa Shah",
      "Dilan Shah"
     ],
     "a": [
      "Kerrin Maurer",
      "Zach Hollmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Morgan Fishman"
     ],
     "a": [
      "Taylor Hartman",
      "Yoyo Shen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Sophia Kaufmann",
      "Angela Luo"
     ],
     "a": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Maanav Shah",
      "Dilan Shah"
     ],
     "a": [
      "Nick Dehmer",
      "Zach Hollmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Shreyas Pani",
      "Eugene Zaslavsky"
     ],
     "a": [
      "Michael Li",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Angela Luo",
      "Eugene Zaslavsky"
     ],
     "a": [
      "Lissa Eagles",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Sophia Kaufmann",
      "Anthony Ursino"
     ],
     "a": [
      "Kerrin Maurer",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Richa Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Yoyo Shen",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ruhi Shah",
      "Dilan Shah"
     ],
     "a": [
      "Emily Babinsky",
      "Nick Dehmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Ruhi Shah",
      "Sophia Kaufmann"
     ],
     "a": [
      "Kerrin Maurer",
      "Taylor Hartman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Richa Shah",
      "Morgan Fishman"
     ],
     "a": [
      "Emily Babinsky",
      "Lissa Eagles"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Dilan Shah",
      "Eugene Zaslavsky"
     ],
     "a": [
      "Dipen Bhatt",
      "Mickey Cook"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Maanav Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Michael Li",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Richa Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Taylor Hartman",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Angela Luo",
      "Eugene Zaslavsky"
     ],
     "a": [
      "Yoyo Shen",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Morgan Fishman",
      "Anthony Ursino"
     ],
     "a": [
      "Kerrin Maurer",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ruhi Shah",
      "Maanav Shah"
     ],
     "a": [
      "Emily Babinsky",
      "Nick Dehmer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ruhi Shah",
      "Morgan Fishman"
     ],
     "a": [
      "Taylor Hartman",
      "Yoyo Shen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sophia Kaufmann",
      "Angela Luo"
     ],
     "a": [
      "Emily Babinsky",
      "Lissa Eagles"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Dilan Shah",
      "Maanav Shah"
     ],
     "a": [
      "Nick Dehmer",
      "Zach Hollmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Shreyas Pani",
      "Anthony Ursino"
     ],
     "a": [
      "Michael Li",
      "Dipen Bhatt"
     ]
    }
   ],
   "subs": [
    "Eugene Zaslavsky"
   ]
  },
  {
   "result": "away",
   "week": 3,
   "home": "Dill Dinkers Hatboro Aces",
   "away": "Dill Dinkers Hatboro The Factory",
   "time": "2026-09-09T19:30:00",
   "complete": true,
   "homePoints": 486,
   "awayPoints": 653,
   "homeGW": 5,
   "awayGW": 27,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Adam Beck"
     ],
     "a": [
      "Marina Cozac",
      "Kenoa Tio"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Erika Richards",
      "William Lee"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sarah Ross",
      "Anushk Gupta"
     ],
     "a": [
      "Cristi Landrigan",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Ryan Rosen"
     ],
     "a": [
      "Rayna Baizman",
      "Varun Prakash"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Julia Plein"
     ],
     "a": [
      "Marina Cozac",
      "Cristi Landrigan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Claudya Elefante"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Robert Schimony",
      "Adam Beck"
     ],
     "a": [
      "Dylan Ashbach",
      "Joel Phillips"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "Ryan Rosen"
     ],
     "a": [
      "Varun Prakash",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "William Lee"
     ],
     "a": [
      "Marina Cozac",
      "Kenoa Tio"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Julia Plein",
      "Robert Schimony"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Anushk Gupta"
     ],
     "a": [
      "Rayna Baizman",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Adam Beck"
     ],
     "a": [
      "Nahla Bernhardt",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Erika Richards",
      "Alyssa Tartaglia"
     ],
     "a": [
      "Marina Cozac",
      "Kaylyn Swankoski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sarah Ross",
      "Claudya Elefante"
     ],
     "a": [
      "Cristi Landrigan",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ryan Rosen",
      "Robert Schimony"
     ],
     "a": [
      "Dylan Ashbach",
      "Joel Phillips"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "William Lee"
     ],
     "a": [
      "Kenoa Tio",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Ryan Rosen"
     ],
     "a": [
      "Marina Cozac",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Robert Schimony"
     ],
     "a": [
      "Cristi Landrigan",
      "Kenoa Tio"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Julia Plein",
      "Adam Beck"
     ],
     "a": [
      "Nahla Bernhardt",
      "Joel Phillips"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Erika Richards",
      "William Lee"
     ],
     "a": [
      "Rayna Baizman",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Alyssa Tartaglia"
     ],
     "a": [
      "Marina Cozac",
      "Rayna Baizman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Erika Richards",
      "Julia Plein"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Adam Beck",
      "Robert Schimony"
     ],
     "a": [
      "Kenoa Tio",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "Ryan Rosen"
     ],
     "a": [
      "Varun Prakash",
      "Joel Phillips"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Erika Richards",
      "Adam Beck"
     ],
     "a": [
      "Marina Cozac",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Ryan Rosen"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "William Lee"
     ],
     "a": [
      "Cristi Landrigan",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Julia Plein",
      "Anushk Gupta"
     ],
     "a": [
      "Nahla Bernhardt",
      "Kenoa Tio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Erika Richards"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Sarah Ross",
      "Julia Plein"
     ],
     "a": [
      "Cristi Landrigan",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ryan Rosen",
      "William Lee"
     ],
     "a": [
      "Dylan Ashbach",
      "Varun Prakash"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "Robert Schimony"
     ],
     "a": [
      "Jonah Fliegelman",
      "Joel Phillips"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 3,
   "home": "Bounce Philly",
   "away": "Bounce Malvern",
   "time": "2026-09-09T19:30:00",
   "complete": true,
   "homePoints": 605,
   "awayPoints": 647,
   "homeGW": 14,
   "awayGW": 18,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Julia Sternberg",
      "Bruno Casino"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "Alex Boory"
     ],
     "a": [
      "Harriet Levin",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Elysia Price",
      "Zachary Lessner"
     ],
     "a": [
      "Teresa Wang",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Alex Abad",
      "Jordan Denish"
     ],
     "a": [
      "Tess Fisher",
      "Zyril Carilo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Alex Abad",
      "Charlotte Healey"
     ],
     "a": [
      "Yuki Kim",
      "Teresa Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kathleen Dougherty",
      "Elysia Price"
     ],
     "a": [
      "Harriet Levin",
      "Megan Harvey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Mark Kilimnik",
      "Jordan Denish"
     ],
     "a": [
      "Lou Frignito",
      "Zyril Carilo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Bruno Casino",
      "Zachary Lessner"
     ],
     "a": [
      "Nick Meale",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Alex Abad",
      "Alexander Tong"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Julia Sternberg",
      "Bruno Casino"
     ],
     "a": [
      "Teresa Wang",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Elysia Price",
      "Mark Kilimnik"
     ],
     "a": [
      "Tess Fisher",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Charlotte Healey",
      "Alex Boory"
     ],
     "a": [
      "Harriet Levin",
      "Zyril Carilo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Alex Abad",
      "Elysia Price"
     ],
     "a": [
      "Teresa Wang",
      "Tess Fisher"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kathleen Dougherty",
      "Charlotte Healey"
     ],
     "a": [
      "Harriet Levin",
      "Megan Harvey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Alex Boory",
      "Bruno Casino"
     ],
     "a": [
      "Lou Frignito",
      "Zyril Carilo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Alexander Tong",
      "Jordan Denish"
     ],
     "a": [
      "Nick Meale",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kathleen Dougherty",
      "Alexander Tong"
     ],
     "a": [
      "Teresa Wang",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "Zachary Lessner"
     ],
     "a": [
      "Megan Harvey",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Alex Abad",
      "Alex Boory"
     ],
     "a": [
      "Yuki Kim",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Julia Sternberg",
      "Jordan Denish"
     ],
     "a": [
      "Tess Fisher",
      "Zyril Carilo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Alex Abad",
      "Kathleen Dougherty"
     ],
     "a": [
      "Yuki Kim",
      "Teresa Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Elysia Price",
      "Julia Sternberg"
     ],
     "a": [
      "Tess Fisher",
      "Megan Harvey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Alexander Tong",
      "Mark Kilimnik"
     ],
     "a": [
      "Lou Frignito",
      "Nick Meale"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 29,
     "as": 27,
     "h": [
      "Jordan Denish",
      "Zachary Lessner"
     ],
     "a": [
      "Chris Tabeling",
      "Zyril Carilo"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Kathleen Dougherty",
      "Zachary Lessner"
     ],
     "a": [
      "Yuki Kim",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "Alexander Tong"
     ],
     "a": [
      "Teresa Wang",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Julia Sternberg",
      "Mark Kilimnik"
     ],
     "a": [
      "Harriet Levin",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Elysia Price",
      "Alex Boory"
     ],
     "a": [
      "Megan Harvey",
      "Zyril Carilo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Alex Abad",
      "Kathleen Dougherty"
     ],
     "a": [
      "Yuki Kim",
      "Harriet Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Elysia Price",
      "Julia Sternberg"
     ],
     "a": [
      "Megan Harvey",
      "Tess Fisher"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Mark Kilimnik",
      "Jordan Denish"
     ],
     "a": [
      "Lou Frignito",
      "Nick Meale"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Zachary Lessner",
      "Alexander Tong"
     ],
     "a": [
      "Chris Tabeling",
      "Zyril Carilo"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 3,
   "home": "Home Court",
   "away": "Flemington",
   "time": "2026-09-09T19:30:00",
   "complete": true,
   "homePoints": 618,
   "awayPoints": 608,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kara Infante",
      "Nathan Malhotra"
     ],
     "a": [
      "Melissa Dardani",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Raneeta Sawhney-Rigby",
      "Aidan Jackson"
     ],
     "a": [
      "Susan Ackley",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Aurora Lewis",
      "Ken Velarde"
     ],
     "a": [
      "Elisangela Harrington",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Jen Vorel",
      "Austin Williams"
     ],
     "a": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Kara Infante",
      "Aurora Lewis"
     ],
     "a": [
      "Melissa Dardani",
      "Susan Ackley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Lynda Tomaru",
      "Jen Vorel"
     ],
     "a": [
      "Kelly Arvidson",
      "Elisangela Harrington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Austin Williams",
      "Ken Velarde"
     ],
     "a": [
      "Robbie Oddy",
      "Thomas Connolly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Aidan Jackson",
      "Nathan Malhotra"
     ],
     "a": [
      "Ross Switkes",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ],
     "a": [
      "Melissa Dardani",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kara Infante",
      "Austin Williams"
     ],
     "a": [
      "Elisangela Harrington",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Raneeta Sawhney-Rigby",
      "Hany Ibrahim"
     ],
     "a": [
      "Susan Ackley",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Jen Vorel",
      "Ken Velarde"
     ],
     "a": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Ariana Rizvani",
      "Raneeta Sawhney-Rigby"
     ],
     "a": [
      "Melissa Dardani",
      "Susan Ackley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Aurora Lewis",
      "Jen Vorel"
     ],
     "a": [
      "Elisangela Harrington",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Austin Williams",
      "Ken Velarde"
     ],
     "a": [
      "Robbie Oddy",
      "Thomas Connolly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Aidan Jackson",
      "Hany Ibrahim"
     ],
     "a": [
      "Patrick Ryan",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Lynda Tomaru",
      "Hany Ibrahim"
     ],
     "a": [
      "Melissa Dardani",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Aurora Lewis",
      "Nathan Malhotra"
     ],
     "a": [
      "Elisangela Harrington",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Kara Infante",
      "Austin Williams"
     ],
     "a": [
      "Susan Ackley",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ],
     "a": [
      "Kelly Arvidson",
      "Robbie Oddy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Ariana Rizvani",
      "Kara Infante"
     ],
     "a": [
      "Elisangela Harrington",
      "Susan Ackley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Lynda Tomaru",
      "Raneeta Sawhney-Rigby"
     ],
     "a": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Austin Williams",
      "Nathan Malhotra"
     ],
     "a": [
      "Robbie Oddy",
      "Patrick Ryan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Ken Velarde",
      "Aidan Jackson"
     ],
     "a": [
      "Ross Switkes",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jen Vorel",
      "Austin Williams"
     ],
     "a": [
      "Melissa Dardani",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Lynda Tomaru",
      "Hany Ibrahim"
     ],
     "a": [
      "Elisangela Harrington",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kara Infante",
      "Nathan Malhotra"
     ],
     "a": [
      "Kelly Arvidson",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Aurora Lewis",
      "Ken Velarde"
     ],
     "a": [
      "Susan Ackley",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Aurora Lewis",
      "Raneeta Sawhney-Rigby"
     ],
     "a": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Ariana Rizvani",
      "Kara Infante"
     ],
     "a": [
      "Elisangela Harrington",
      "Susan Ackley"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Aidan Jackson",
      "Ken Velarde"
     ],
     "a": [
      "Ross Switkes",
      "Robbie Oddy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Austin Williams",
      "Nathan Malhotra"
     ],
     "a": [
      "Patrick Ryan",
      "Thomas Connolly"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 3,
   "home": "Jersey Devil",
   "away": "ACE Moorestown",
   "time": "2026-09-09T19:30:00",
   "complete": true,
   "homePoints": 630,
   "awayPoints": 656,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ],
     "a": [
      "Brittany Hall",
      "Manny Lai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Michelle Quach",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Anita Buggins",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Danielle Bernero",
      "Zach Bowe"
     ],
     "a": [
      "Jennifer Sanchez",
      "Jack Blumberg"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Michaela Pierznik",
      "Matthew Matro"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Nathan Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Rachel Berger",
      "Danielle Bernero"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Annemarie Mccartney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Arianna Haresign",
      "Michelle Quach"
     ],
     "a": [
      "Anita Buggins",
      "Jennifer Sanchez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Matthew Matro",
      "Zach Bowe"
     ],
     "a": [
      "Manny Lai",
      "Nathan Law"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ryan Furman",
      "Tyler Arsenault"
     ],
     "a": [
      "Jack Blumberg",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Michaela Pierznik",
      "Ryan Furman"
     ],
     "a": [
      "Brittany Hall",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Michelle Quach",
      "Matthew Matro"
     ],
     "a": [
      "Annemarie Mccartney",
      "Manny Lai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ],
     "a": [
      "Anita Buggins",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rachel Berger",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Jack Blumberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Michelle Quach",
      "Arianna Haresign"
     ],
     "a": [
      "Annemarie Mccartney",
      "Brittany Hall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 28,
     "as": 26,
     "h": [
      "Rachel Berger",
      "Danielle Bernero"
     ],
     "a": [
      "Jennifer Sanchez",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Zach Bowe",
      "Matthew Matro"
     ],
     "a": [
      "Damien Stahl",
      "Nathan Law"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Caleb Perry-Abner",
      "Tyler Arsenault"
     ],
     "a": [
      "Manny Lai",
      "Jack Blumberg"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Michaela Pierznik",
      "Ryan Furman"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Danielle Bernero",
      "Matthew Matro"
     ],
     "a": [
      "Annemarie Mccartney",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Arianna Haresign",
      "Zach Bowe"
     ],
     "a": [
      "Anita Buggins",
      "Manny Lai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Michelle Quach",
      "Tyler Arsenault"
     ],
     "a": [
      "Brittany Hall",
      "Jack Blumberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Michaela Pierznik",
      "Rachel Berger"
     ],
     "a": [
      "Jennifer Sanchez",
      "Brittany Hall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Danielle Bernero",
      "Michelle Quach"
     ],
     "a": [
      "Anita Buggins",
      "Annemarie Mccartney"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Zach Bowe",
      "Tyler Arsenault"
     ],
     "a": [
      "Manny Lai",
      "Jack Blumberg"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ryan Furman",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Nathan Law",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Ryan Furman"
     ],
     "a": [
      "Annemarie Mccartney",
      "Jack Blumberg"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Arianna Haresign",
      "Matthew Matro"
     ],
     "a": [
      "Anita Buggins",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Michelle Quach",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Brittany Hall",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Michaela Pierznik",
      "Zach Bowe"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Manny Lai"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Michaela Pierznik",
      "Rachel Berger"
     ],
     "a": [
      "Jennifer Sanchez",
      "Annemarie Mccartney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Danielle Bernero",
      "Arianna Haresign"
     ],
     "a": [
      "Anita Buggins",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Tyler Arsenault",
      "Matthew Matro"
     ],
     "a": [
      "Manny Lai",
      "Nathan Law"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Caleb Perry-Abner",
      "Ryan Furman"
     ],
     "a": [
      "Damien Stahl",
      "Jack Blumberg"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 4,
   "home": "Monroe",
   "away": "Flemington",
   "time": "2026-09-16T19:00:00",
   "complete": true,
   "homePoints": 618,
   "awayPoints": 597,
   "homeGW": 18,
   "awayGW": 14,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ruhi Shah",
      "Ali Husain"
     ],
     "a": [
      "Suzi Battison",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Richa Shah",
      "Dilan Shah"
     ],
     "a": [
      "Melissa Dardani",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Amanda Kahriman",
      "Shreyas Pani"
     ],
     "a": [
      "Christine Ferraez",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Amalia Ditrapani",
      "Maanav Shah"
     ],
     "a": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Sara Synn"
     ],
     "a": [
      "Melissa Dardani",
      "Suzi Battison"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Amalia Ditrapani",
      "Richa Shah"
     ],
     "a": [
      "Kelly Arvidson",
      "Aimee Castellano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Shreyas Pani",
      "Anthony Ursino"
     ],
     "a": [
      "Robbie Oddy",
      "Thomas Connolly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Maanav Shah",
      "Dilan Shah"
     ],
     "a": [
      "Ross Switkes",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Richa Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Suzi Battison",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Sara Synn",
      "Maanav Shah"
     ],
     "a": [
      "Melissa Dardani",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ruhi Shah",
      "Anthony Ursino"
     ],
     "a": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Amanda Kahriman",
      "Ali Husain"
     ],
     "a": [
      "Christine Ferraez",
      "Robbie Oddy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ruhi Shah",
      "Sara Synn"
     ],
     "a": [
      "Suzi Battison",
      "Melissa Dardani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ],
     "a": [
      "Christine Ferraez",
      "Aimee Castellano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ali Husain",
      "Maanav Shah"
     ],
     "a": [
      "Ross Switkes",
      "Robbie Oddy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Dilan Shah",
      "Anthony Ursino"
     ],
     "a": [
      "Patrick Ryan",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Dilan Shah"
     ],
     "a": [
      "Suzi Battison",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Amalia Ditrapani",
      "Ali Husain"
     ],
     "a": [
      "Melissa Dardani",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Richa Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Kelly Arvidson",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Amanda Kahriman",
      "Anthony Ursino"
     ],
     "a": [
      "Aimee Castellano",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ruhi Shah",
      "Richa Shah"
     ],
     "a": [
      "Suzi Battison",
      "Aimee Castellano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Amanda Kahriman",
      "Sara Synn"
     ],
     "a": [
      "Melissa Dardani",
      "Christine Ferraez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Dilan Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Patrick Ryan",
      "Robbie Oddy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Maanav Shah",
      "Ali Husain"
     ],
     "a": [
      "Ross Switkes",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ruhi Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Suzi Battison",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Richa Shah",
      "Maanav Shah"
     ],
     "a": [
      "Melissa Dardani",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sara Synn",
      "Ali Husain"
     ],
     "a": [
      "Kelly Arvidson",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Amalia Ditrapani",
      "Anthony Ursino"
     ],
     "a": [
      "Aimee Castellano",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Ruhi Shah",
      "Amalia Ditrapani"
     ],
     "a": [
      "Melissa Dardani",
      "Aimee Castellano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Amanda Kahriman",
      "Sara Synn"
     ],
     "a": [
      "Christine Ferraez",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Shreyas Pani",
      "Anthony Ursino"
     ],
     "a": [
      "Robbie Oddy",
      "Thomas Connolly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Maanav Shah",
      "Dilan Shah"
     ],
     "a": [
      "Ross Switkes",
      "Patrick Ryan"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 4,
   "home": "Bounce Philly",
   "away": "Dill Dinkers Hatboro The Factory",
   "time": "2026-09-16T19:30:00",
   "complete": true,
   "homePoints": 626,
   "awayPoints": 614,
   "homeGW": 17,
   "awayGW": 15,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rachel Alfano",
      "Jordan Denish"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Alex Abad",
      "Bruno Casino"
     ],
     "a": [
      "Hannah Nussbaum",
      "Ethan Henigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Charlotte Healey",
      "Alexander Tong"
     ],
     "a": [
      "Rayna Baizman",
      "Kenoa Tio"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Elysia Price",
      "Alex Boory"
     ],
     "a": [
      "Allison Tarnoff",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Elysia Price",
      "Rachel Alfano"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Hannah Nussbaum"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Alex Abad",
      "Charlotte Healey"
     ],
     "a": [
      "Rayna Baizman",
      "Allison Tarnoff"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jordan Denish",
      "William Hayes"
     ],
     "a": [
      "Kenoa Tio",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Zachary Lessner",
      "Alexander Tong"
     ],
     "a": [
      "Varun Prakash",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Alex Abad",
      "Alexander Tong"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kathleen Dougherty",
      "Bruno Casino"
     ],
     "a": [
      "Hannah Nussbaum",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Charlotte Healey",
      "Alex Boory"
     ],
     "a": [
      "Rayna Baizman",
      "Ethan Henigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rachel Alfano",
      "William Hayes"
     ],
     "a": [
      "Allison Tarnoff",
      "Kenoa Tio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Elysia Price",
      "Rachel Alfano"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Hannah Nussbaum"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Alex Abad",
      "Charlotte Healey"
     ],
     "a": [
      "Allison Tarnoff",
      "Rayna Baizman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Alexander Tong",
      "Jordan Denish"
     ],
     "a": [
      "Varun Prakash",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Bruno Casino",
      "Zachary Lessner"
     ],
     "a": [
      "Kenoa Tio",
      "Ethan Henigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kathleen Dougherty",
      "Zachary Lessner"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Elysia Price",
      "Bruno Casino"
     ],
     "a": [
      "Hannah Nussbaum",
      "Kenoa Tio"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Charlotte Healey",
      "William Hayes"
     ],
     "a": [
      "Rayna Baizman",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Rachel Alfano",
      "Alex Boory"
     ],
     "a": [
      "Allison Tarnoff",
      "Ethan Henigan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Elysia Price",
      "Kathleen Dougherty"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Rachel Alfano",
      "Alex Abad"
     ],
     "a": [
      "Hannah Nussbaum",
      "Allison Tarnoff"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jordan Denish",
      "Alexander Tong"
     ],
     "a": [
      "Varun Prakash",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "William Hayes",
      "Zachary Lessner"
     ],
     "a": [
      "Kenoa Tio",
      "Ethan Henigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kathleen Dougherty",
      "William Hayes"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Charlotte Healey",
      "Bruno Casino"
     ],
     "a": [
      "Hannah Nussbaum",
      "Ethan Henigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Alex Abad",
      "Alex Boory"
     ],
     "a": [
      "Rayna Baizman",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Elysia Price",
      "Zachary Lessner"
     ],
     "a": [
      "Allison Tarnoff",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Rachel Alfano",
      "Alex Abad"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Allison Tarnoff"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kathleen Dougherty",
      "Elysia Price"
     ],
     "a": [
      "Hannah Nussbaum",
      "Rayna Baizman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "William Hayes",
      "Jordan Denish"
     ],
     "a": [
      "Varun Prakash",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Bruno Casino",
      "Alex Boory"
     ],
     "a": [
      "Kenoa Tio",
      "Andrew Wakefield"
     ]
    }
   ],
   "subs": [
    "Ethan Henigan"
   ]
  },
  {
   "result": "away",
   "week": 4,
   "home": "Home Court",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-09-16T19:30:00",
   "complete": true,
   "homePoints": 577,
   "awayPoints": 657,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Raneeta Sawhney-Rigby",
      "Daniel Gallegos"
     ],
     "a": [
      "Gift Horn",
      "Hruday Vemparala"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kara Infante",
      "Nathan Malhotra"
     ],
     "a": [
      "Meghan Mediratta",
      "Keith Shedlock"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ashley Barros",
      "Austin Williams"
     ],
     "a": [
      "Johanna Wagner",
      "Chad Durkin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Aurora Lewis",
      "Ken Velarde"
     ],
     "a": [
      "Jenna Irwin",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Aurora Lewis",
      "Kara Infante"
     ],
     "a": [
      "Johanna Wagner",
      "Gift Horn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Ariana Rizvani",
      "Raneeta Sawhney-Rigby"
     ],
     "a": [
      "Jenna Irwin",
      "Meghan Mediratta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Nathan Malhotra",
      "Austin Williams"
     ],
     "a": [
      "Hruday Vemparala",
      "Chad Durkin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ken Velarde",
      "Aidan Jackson"
     ],
     "a": [
      "Jason Makarevic",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Raneeta Sawhney-Rigby",
      "Daniel Gallegos"
     ],
     "a": [
      "Gift Horn",
      "Hruday Vemparala"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Ashley Barros",
      "Austin Williams"
     ],
     "a": [
      "Jenna Irwin",
      "Keith Shedlock"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Aurora Lewis",
      "Nathan Malhotra"
     ],
     "a": [
      "Johanna Wagner",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ],
     "a": [
      "Meghan Mediratta",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Aurora Lewis",
      "Ashley Barros"
     ],
     "a": [
      "Johanna Wagner",
      "Gift Horn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kara Infante",
      "Ariana Rizvani"
     ],
     "a": [
      "Jenna Irwin",
      "Meghan Mediratta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Austin Williams",
      "Nathan Malhotra"
     ],
     "a": [
      "Chad Durkin",
      "Hruday Vemparala"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ken Velarde",
      "Daniel Gallegos"
     ],
     "a": [
      "Camrin Cronheim",
      "Keith Shedlock"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 3,
     "as": 21,
     "h": [
      "Raneeta Sawhney-Rigby",
      "Aidan Jackson"
     ],
     "a": [
      "Johanna Wagner",
      "Chad Durkin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Ariana Rizvani",
      "Daniel Gallegos"
     ],
     "a": [
      "Gift Horn",
      "Keith Shedlock"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 28,
     "as": 26,
     "h": [
      "Ashley Barros",
      "Nathan Malhotra"
     ],
     "a": [
      "Jenna Irwin",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Kara Infante",
      "Ken Velarde"
     ],
     "a": [
      "Meghan Mediratta",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Kara Infante",
      "Ashley Barros"
     ],
     "a": [
      "Jenna Irwin",
      "Johanna Wagner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Aurora Lewis",
      "Raneeta Sawhney-Rigby"
     ],
     "a": [
      "Meghan Mediratta",
      "Gift Horn"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Aidan Jackson",
      "Daniel Gallegos"
     ],
     "a": [
      "Keith Shedlock",
      "Chad Durkin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Austin Williams",
      "Ken Velarde"
     ],
     "a": [
      "Hruday Vemparala",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ],
     "a": [
      "Johanna Wagner",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Kara Infante",
      "Austin Williams"
     ],
     "a": [
      "Gift Horn",
      "Chad Durkin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Aurora Lewis",
      "Ken Velarde"
     ],
     "a": [
      "Meghan Mediratta",
      "Hruday Vemparala"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ashley Barros",
      "Nathan Malhotra"
     ],
     "a": [
      "Jenna Irwin",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Ariana Rizvani",
      "Raneeta Sawhney-Rigby"
     ],
     "a": [
      "Jenna Irwin",
      "Gift Horn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Aurora Lewis",
      "Kara Infante"
     ],
     "a": [
      "Johanna Wagner",
      "Meghan Mediratta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Aidan Jackson",
      "Daniel Gallegos"
     ],
     "a": [
      "Chad Durkin",
      "Keith Shedlock"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Austin Williams",
      "Ken Velarde"
     ],
     "a": [
      "Hruday Vemparala",
      "Jason Makarevic"
     ]
    }
   ],
   "subs": [
    "Ashley Barros",
    "Gift Horn",
    "Johanna Wagner"
   ]
  },
  {
   "result": "home",
   "week": 4,
   "home": "Bounce Malvern",
   "away": "Jersey Devil",
   "time": "2026-09-16T19:30:00",
   "complete": true,
   "homePoints": 653,
   "awayPoints": 563,
   "homeGW": 22,
   "awayGW": 10,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Nam Barsh",
      "Shashank Kamdar"
     ],
     "a": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 33,
     "as": 31,
     "h": [
      "Teresa Wang",
      "Chris Tabeling"
     ],
     "a": [
      "Maeve Mcgowan",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Harriet Levin",
      "Lou Frignito"
     ],
     "a": [
      "Rachel Berger",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Danielle Bernero",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Harriet Levin",
      "Megan Harvey"
     ],
     "a": [
      "Arianna Haresign",
      "Rachel Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Teresa Wang",
      "Yuki Kim"
     ],
     "a": [
      "Danielle Bernero",
      "Lauren Mercado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Lou Frignito",
      "Shashank Kamdar"
     ],
     "a": [
      "Zach Bowe",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "Matthew Chen",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Nam Barsh",
      "Shashank Kamdar"
     ],
     "a": [
      "Arianna Haresign",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Harriet Levin",
      "Nick Meale"
     ],
     "a": [
      "Rachel Berger",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Yuki Kim",
      "Lou Frignito"
     ],
     "a": [
      "Lauren Mercado",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Teresa Wang",
      "Chris Tabeling"
     ],
     "a": [
      "Maeve Mcgowan",
      "Johny Mario"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Teresa Wang",
      "Yuki Kim"
     ],
     "a": [
      "Maeve Mcgowan",
      "Danielle Bernero"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Nam Barsh",
      "Megan Harvey"
     ],
     "a": [
      "Rachel Berger",
      "Lauren Mercado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Lou Frignito",
      "Shashank Kamdar"
     ],
     "a": [
      "Tyler Arsenault",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "Johny Mario",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Megan Harvey",
      "Shashank Kamdar"
     ],
     "a": [
      "Rachel Berger",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Harriet Levin",
      "Chris Tabeling"
     ],
     "a": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Yuki Kim",
      "Lou Frignito"
     ],
     "a": [
      "Maeve Mcgowan",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Teresa Wang",
      "Nick Meale"
     ],
     "a": [
      "Danielle Bernero",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Yuki Kim",
      "Harriet Levin"
     ],
     "a": [
      "Lauren Mercado",
      "Danielle Bernero"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Nam Barsh",
      "Megan Harvey"
     ],
     "a": [
      "Arianna Haresign",
      "Maeve Mcgowan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Nick Meale",
      "Shashank Kamdar"
     ],
     "a": [
      "Tyler Arsenault",
      "Zach Bowe"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Lou Frignito",
      "Chris Tabeling"
     ],
     "a": [
      "Johny Mario",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Megan Harvey",
      "Shashank Kamdar"
     ],
     "a": [
      "Arianna Haresign",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Teresa Wang",
      "Nick Meale"
     ],
     "a": [
      "Lauren Mercado",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Yuki Kim",
      "Chris Tabeling"
     ],
     "a": [
      "Rachel Berger",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Nam Barsh",
      "Lou Frignito"
     ],
     "a": [
      "Maeve Mcgowan",
      "Matthew Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Harriet Levin",
      "Megan Harvey"
     ],
     "a": [
      "Danielle Bernero",
      "Arianna Haresign"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Teresa Wang",
      "Nam Barsh"
     ],
     "a": [
      "Rachel Berger",
      "Lauren Mercado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lou Frignito",
      "Nick Meale"
     ],
     "a": [
      "Zach Bowe",
      "Matthew Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Chris Tabeling",
      "Shashank Kamdar"
     ],
     "a": [
      "Johny Mario",
      "Tyler Arsenault"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 4,
   "home": "Pickle House",
   "away": "Jersey Pickleball Club",
   "time": "2026-09-16T19:30:00",
   "complete": true,
   "homePoints": 643,
   "awayPoints": 542,
   "homeGW": 22,
   "awayGW": 10,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Yoyo Shen",
      "Dipen Bhatt"
     ],
     "a": [
      "Eva Danieli",
      "Robert Khalev"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Emily Babinsky",
      "Mickey Cook"
     ],
     "a": [
      "Sarah Nazario",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Zach Hollmann"
     ],
     "a": [
      "Joey Angelson",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Natasha De Carvalho",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Emily Babinsky",
      "Yoyo Shen"
     ],
     "a": [
      "Alice Napolitano",
      "Katalina Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Taylor Hartman",
      "Kerrin Maurer"
     ],
     "a": [
      "Natasha De Carvalho",
      "Joey Angelson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Zach Hollmann",
      "Chris Damato"
     ],
     "a": [
      "Matt Schall",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Mickey Cook",
      "Dipen Bhatt"
     ],
     "a": [
      "Robert Khalev",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Yoyo Shen",
      "Mickey Cook"
     ],
     "a": [
      "Natasha De Carvalho",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Kerrin Maurer",
      "Zach Hollmann"
     ],
     "a": [
      "Katalina Wang",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Alice Napolitano",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Emily Babinsky",
      "Dipen Bhatt"
     ],
     "a": [
      "Eva Danieli",
      "Robert Khalev"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Yoyo Shen",
      "Lissa Eagles"
     ],
     "a": [
      "Sarah Nazario",
      "Katalina Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Taylor Hartman",
      "Kerrin Maurer"
     ],
     "a": [
      "Alice Napolitano",
      "Joey Angelson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Zach Hollmann",
      "Chris Damato"
     ],
     "a": [
      "Robert Khalev",
      "Matt Schall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Dipen Bhatt",
      "Mickey Cook"
     ],
     "a": [
      "Tom Laiso",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Yoyo Shen",
      "Zach Hollmann"
     ],
     "a": [
      "Sarah Nazario",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Dipen Bhatt"
     ],
     "a": [
      "Eva Danieli",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Emily Babinsky",
      "Mickey Cook"
     ],
     "a": [
      "Natasha De Carvalho",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kerrin Maurer",
      "Chris Damato"
     ],
     "a": [
      "Joey Angelson",
      "Robert Khalev"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Taylor Hartman",
      "Emily Babinsky"
     ],
     "a": [
      "Eva Danieli",
      "Sarah Nazario"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ],
     "a": [
      "Alice Napolitano",
      "Katalina Wang"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Chris Damato",
      "Dipen Bhatt"
     ],
     "a": [
      "Matt Schall",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Zach Hollmann",
      "Mickey Cook"
     ],
     "a": [
      "Tom Laiso",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kerrin Maurer",
      "Zach Hollmann"
     ],
     "a": [
      "Joey Angelson",
      "Robert Khalev"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Mickey Cook"
     ],
     "a": [
      "Katalina Wang",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Taylor Hartman",
      "Chris Damato"
     ],
     "a": [
      "Natasha De Carvalho",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Dipen Bhatt"
     ],
     "a": [
      "Alice Napolitano",
      "Tom Laiso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lissa Eagles",
      "Kerrin Maurer"
     ],
     "a": [
      "Katalina Wang",
      "Joey Angelson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Taylor Hartman",
      "Emily Babinsky"
     ],
     "a": [
      "Sarah Nazario",
      "Eva Danieli"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Zach Hollmann",
      "Mickey Cook"
     ],
     "a": [
      "Matt Schall",
      "Robert Khalev"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Chris Damato",
      "Dipen Bhatt"
     ],
     "a": [
      "Kevin Wysoczynski",
      "Tom Laiso"
     ]
    }
   ],
   "subs": [
    "Katalina Wang",
    "Natasha De Carvalho",
    "Sarah Nazario",
    "Alice Napolitano"
   ]
  },
  {
   "result": "home",
   "week": 4,
   "home": "ACE Moorestown",
   "away": "Dill Dinkers Hatboro Aces",
   "time": "2026-09-16T19:30:00",
   "complete": true,
   "homePoints": 663,
   "awayPoints": 499,
   "homeGW": 28,
   "awayGW": 4,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Ben Mead"
     ],
     "a": [
      "Claudya Elefante",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Annemarie Mccartney",
      "Nathan Law"
     ],
     "a": [
      "Helen Liu",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jennifer Sanchez",
      "Jack Blumberg"
     ],
     "a": [
      "Sarah Ross",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Stacy Walkowitz",
      "Jase Volz"
     ],
     "a": [
      "Julia Plein",
      "Ryan Rosen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Jennifer Sanchez",
      "Stacy Walkowitz"
     ],
     "a": [
      "Julia Plein",
      "Helen Liu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Brittany Hall",
      "Krysti Maronski-Neufeldt"
     ],
     "a": [
      "Claudya Elefante",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ben Mead",
      "Jack Blumberg"
     ],
     "a": [
      "Adam Beck",
      "Will Delaney"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Nathan Law",
      "Manny Lai"
     ],
     "a": [
      "Anushk Gupta",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Annemarie Mccartney",
      "Manny Lai"
     ],
     "a": [
      "Helen Liu",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jennifer Sanchez",
      "Jase Volz"
     ],
     "a": [
      "Sarah Ross",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Stacy Walkowitz",
      "Jack Blumberg"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Brittany Hall",
      "Nathan Law"
     ],
     "a": [
      "Julia Plein",
      "Adam Beck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Jennifer Sanchez",
      "Annemarie Mccartney"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Helen Liu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Stacy Walkowitz"
     ],
     "a": [
      "Claudya Elefante",
      "Sarah Ross"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ben Mead",
      "Nathan Law"
     ],
     "a": [
      "Anushk Gupta",
      "William Lee"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Manny Lai",
      "Jase Volz"
     ],
     "a": [
      "Ryan Rosen",
      "Will Delaney"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Stacy Walkowitz",
      "Nathan Law"
     ],
     "a": [
      "Sarah Ross",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jennifer Sanchez",
      "Manny Lai"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Brittany Hall",
      "Ben Mead"
     ],
     "a": [
      "Claudya Elefante",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Jack Blumberg"
     ],
     "a": [
      "Julia Plein",
      "William Lee"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Stacy Walkowitz",
      "Brittany Hall"
     ],
     "a": [
      "Sarah Ross",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Annemarie Mccartney"
     ],
     "a": [
      "Julia Plein",
      "Helen Liu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Manny Lai",
      "Jack Blumberg"
     ],
     "a": [
      "Adam Beck",
      "William Lee"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ben Mead",
      "Jase Volz"
     ],
     "a": [
      "Ryan Rosen",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Stacy Walkowitz",
      "Manny Lai"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Nathan Law"
     ],
     "a": [
      "Claudya Elefante",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Brittany Hall",
      "Jack Blumberg"
     ],
     "a": [
      "Julia Plein",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Annemarie Mccartney",
      "Jase Volz"
     ],
     "a": [
      "Helen Liu",
      "Adam Beck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jennifer Sanchez",
      "Krysti Maronski-Neufeldt"
     ],
     "a": [
      "Claudya Elefante",
      "Helen Liu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Annemarie Mccartney",
      "Brittany Hall"
     ],
     "a": [
      "Sarah Ross",
      "Julia Plein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jack Blumberg",
      "Nathan Law"
     ],
     "a": [
      "Adam Beck",
      "William Lee"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Manny Lai",
      "Jase Volz"
     ],
     "a": [
      "Anushk Gupta",
      "Ryan Rosen"
     ]
    }
   ],
   "subs": [
    "Jase Volz"
   ]
  },
  {
   "result": "home",
   "week": 5,
   "home": "Flemington",
   "away": "Home Court",
   "time": "2026-09-23T19:00:00",
   "complete": true,
   "homePoints": 639,
   "awayPoints": 575,
   "homeGW": 25,
   "awayGW": 7,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Tim Dowd"
     ],
     "a": [
      "Ashley Barros",
      "Kevin Riordan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Susan Ackley",
      "Ross Switkes"
     ],
     "a": [
      "Sheila Siu",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Suzi Battison",
      "Patrick Ryan"
     ],
     "a": [
      "Ariana Rizvani",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Melissa Dardani",
      "Thomas Connolly"
     ],
     "a": [
      "Aurora Lewis",
      "Noah Goding"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ],
     "a": [
      "Aurora Lewis",
      "Ashley Barros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Suzi Battison",
      "Susan Ackley"
     ],
     "a": [
      "Ariana Rizvani",
      "Lynda Tomaru"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Patrick Ryan",
      "Ross Switkes"
     ],
     "a": [
      "Austin Williams",
      "Ken Velarde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Thomas Connolly",
      "Tim Dowd"
     ],
     "a": [
      "Kevin Riordan",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Suzi Battison",
      "Ross Switkes"
     ],
     "a": [
      "Aurora Lewis",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ],
     "a": [
      "Ariana Rizvani",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Susan Ackley",
      "Tim Dowd"
     ],
     "a": [
      "Ashley Barros",
      "Kevin Riordan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Melissa Dardani",
      "Thomas Connolly"
     ],
     "a": [
      "Sheila Siu",
      "Ken Velarde"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Suzi Battison",
      "Kelly Arvidson"
     ],
     "a": [
      "Aurora Lewis",
      "Ashley Barros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Melissa Dardani",
      "Susan Ackley"
     ],
     "a": [
      "Ariana Rizvani",
      "Lynda Tomaru"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ross Switkes",
      "Thomas Connolly"
     ],
     "a": [
      "Austin Williams",
      "Kevin Riordan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Patrick Ryan",
      "Tim Dowd"
     ],
     "a": [
      "Ken Velarde",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Suzi Battison",
      "Ross Switkes"
     ],
     "a": [
      "Ariana Rizvani",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Susan Ackley",
      "Thomas Connolly"
     ],
     "a": [
      "Aurora Lewis",
      "Kevin Riordan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kelly Arvidson",
      "Tim Dowd"
     ],
     "a": [
      "Sheila Siu",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Melissa Dardani",
      "Patrick Ryan"
     ],
     "a": [
      "Ashley Barros",
      "Austin Williams"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Susan Ackley",
      "Kelly Arvidson"
     ],
     "a": [
      "Lynda Tomaru",
      "Ashley Barros"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Suzi Battison",
      "Melissa Dardani"
     ],
     "a": [
      "Ariana Rizvani",
      "Aurora Lewis"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Patrick Ryan",
      "Thomas Connolly"
     ],
     "a": [
      "Austin Williams",
      "Kevin Riordan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Ross Switkes",
      "Tim Dowd"
     ],
     "a": [
      "Ken Velarde",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ],
     "a": [
      "Ariana Rizvani",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Suzi Battison",
      "Thomas Connolly"
     ],
     "a": [
      "Sheila Siu",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Susan Ackley",
      "Ross Switkes"
     ],
     "a": [
      "Lynda Tomaru",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Melissa Dardani",
      "Tim Dowd"
     ],
     "a": [
      "Aurora Lewis",
      "Kevin Riordan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Melissa Dardani",
      "Suzi Battison"
     ],
     "a": [
      "Ariana Rizvani",
      "Aurora Lewis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Kelly Arvidson",
      "Susan Ackley"
     ],
     "a": [
      "Lynda Tomaru",
      "Sheila Siu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Patrick Ryan",
      "Ross Switkes"
     ],
     "a": [
      "Austin Williams",
      "Ken Velarde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Thomas Connolly",
      "Tim Dowd"
     ],
     "a": [
      "Noah Goding",
      "Kevin Riordan"
     ]
    }
   ],
   "subs": [
    "Ashley Barros",
    "Kevin Riordan"
   ]
  },
  {
   "result": "away",
   "week": 5,
   "home": "Jersey Pickleball Club",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-09-23T19:30:00",
   "complete": true,
   "homePoints": 532,
   "awayPoints": 666,
   "homeGW": 6,
   "awayGW": 26,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Stephanie Moniz",
      "Matt Schall"
     ],
     "a": [
      "Zoe Ousouljoglou",
      "Elliott Albanese"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Gissel Escalante",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Zach Hizer"
     ],
     "a": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Andrew Bernard"
     ],
     "a": [
      "Paula Ro",
      "Sidd Pathare"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Joey Angelson",
      "Catherine Stewart"
     ],
     "a": [
      "Gissel Escalante",
      "Paula Ro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Eva Danieli",
      "Stephanie Moniz"
     ],
     "a": [
      "Zoe Ousouljoglou",
      "Anisha Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Matt Schall",
      "Zach Hizer"
     ],
     "a": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kevin Wysoczynski",
      "Andrew Bernard"
     ],
     "a": [
      "Elliott Albanese",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Stephanie Moniz",
      "Matt Schall"
     ],
     "a": [
      "Zoe Ousouljoglou",
      "Elliott Albanese"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Gissel Escalante",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Andrew Bernard"
     ],
     "a": [
      "Paula Ro",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Zach Hizer"
     ],
     "a": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Catherine Stewart",
      "Joey Angelson"
     ],
     "a": [
      "Gissel Escalante",
      "Paula Ro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Stephanie Moniz"
     ],
     "a": [
      "Zoe Ousouljoglou",
      "Anisha Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Zach Hizer",
      "Matt Schall"
     ],
     "a": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kevin Wysoczynski",
      "Andrew Bernard"
     ],
     "a": [
      "Elliott Albanese",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Stephanie Moniz",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Gissel Escalante",
      "Elliott Albanese"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Catherine Stewart",
      "Matt Schall"
     ],
     "a": [
      "Paula Ro",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Andrew Bernard"
     ],
     "a": [
      "Anisha Malhotra",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Zach Hizer"
     ],
     "a": [
      "Zoe Ousouljoglou",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Joey Angelson",
      "Stephanie Moniz"
     ],
     "a": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Catherine Stewart",
      "Eva Danieli"
     ],
     "a": [
      "Zoe Ousouljoglou",
      "Paula Ro"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Zach Hizer",
      "Andrew Bernard"
     ],
     "a": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Matt Schall",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Elliott Albanese",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Stephanie Moniz",
      "Andrew Bernard"
     ],
     "a": [
      "Gissel Escalante",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Matt Schall"
     ],
     "a": [
      "Anisha Malhotra",
      "Elliott Albanese"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Catherine Stewart",
      "Zach Hizer"
     ],
     "a": [
      "Zoe Ousouljoglou",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Paula Ro",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Stephanie Moniz"
     ],
     "a": [
      "Anisha Malhotra",
      "Gissel Escalante"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Eva Danieli"
     ],
     "a": [
      "Zoe Ousouljoglou",
      "Paula Ro"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Zach Hizer",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Jason Makarevic",
      "Elliott Albanese"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Matt Schall",
      "Andrew Bernard"
     ],
     "a": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ]
    }
   ],
   "subs": [
    "Stephanie Moniz",
    "Elliott Albanese"
   ]
  },
  {
   "result": "home",
   "week": 5,
   "home": "Dill Dinkers Hatboro The Factory",
   "away": "Dill Dinkers Hatboro Aces",
   "time": "2026-09-23T19:30:00",
   "complete": true,
   "homePoints": 669,
   "awayPoints": 568,
   "homeGW": 26,
   "awayGW": 6,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Allison Tarnoff",
      "Kenoa Tio"
     ],
     "a": [
      "Claudya Elefante",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Hannah Nussbaum",
      "Andrew Wakefield"
     ],
     "a": [
      "Sarah Ross",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Ethan Henigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Rayna Baizman",
      "Varun Prakash"
     ],
     "a": [
      "Lilie Sen",
      "Michael Velez"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Cristi Landrigan",
      "Rayna Baizman"
     ],
     "a": [
      "Lilie Sen",
      "Erika Richards"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Hannah Nussbaum",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Claudya Elefante",
      "Sarah Ross"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Steven Fernandez",
      "Kenoa Tio"
     ],
     "a": [
      "Ryan Rosen",
      "Ethan Henigan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Varun Prakash",
      "Conor Landrigan"
     ],
     "a": [
      "William Lee",
      "Gavin Malave"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Allison Tarnoff",
      "Steven Fernandez"
     ],
     "a": [
      "Sarah Ross",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Michael Velez"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kaylyn Swankoski",
      "Andrew Wakefield"
     ],
     "a": [
      "Erika Richards",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Hannah Nussbaum",
      "Kenoa Tio"
     ],
     "a": [
      "Claudya Elefante",
      "Ethan Henigan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Hannah Nussbaum",
      "Allison Tarnoff"
     ],
     "a": [
      "Claudya Elefante",
      "Erika Richards"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ],
     "a": [
      "Lilie Sen",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Varun Prakash",
      "Andrew Wakefield"
     ],
     "a": [
      "Ryan Rosen",
      "Gavin Malave"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kenoa Tio",
      "Steven Fernandez"
     ],
     "a": [
      "William Lee",
      "Michael Velez"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Hannah Nussbaum",
      "Andrew Wakefield"
     ],
     "a": [
      "Claudya Elefante",
      "Ethan Henigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Cristi Landrigan",
      "Varun Prakash"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Gavin Malave"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Rayna Baizman",
      "Conor Landrigan"
     ],
     "a": [
      "Sarah Ross",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kaylyn Swankoski",
      "Steven Fernandez"
     ],
     "a": [
      "Lilie Sen",
      "William Lee"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Rayna Baizman",
      "Cristi Landrigan"
     ],
     "a": [
      "Sarah Ross",
      "Erika Richards"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Allison Tarnoff",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Claudya Elefante",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Andrew Wakefield",
      "Varun Prakash"
     ],
     "a": [
      "Ethan Henigan",
      "Ryan Rosen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kenoa Tio",
      "Conor Landrigan"
     ],
     "a": [
      "Michael Velez",
      "Gavin Malave"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Cristi Landrigan",
      "Varun Prakash"
     ],
     "a": [
      "Erika Richards",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Kaylyn Swankoski",
      "Kenoa Tio"
     ],
     "a": [
      "Sarah Ross",
      "Ethan Henigan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Allison Tarnoff",
      "Steven Fernandez"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Gavin Malave"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Rayna Baizman",
      "Conor Landrigan"
     ],
     "a": [
      "Lilie Sen",
      "Michael Velez"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ],
     "a": [
      "Sarah Ross",
      "Claudya Elefante"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Cristi Landrigan",
      "Allison Tarnoff"
     ],
     "a": [
      "Erika Richards",
      "Lilie Sen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kenoa Tio",
      "Conor Landrigan"
     ],
     "a": [
      "Ryan Rosen",
      "Michael Velez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Steven Fernandez",
      "Andrew Wakefield"
     ],
     "a": [
      "Ethan Henigan",
      "Gavin Malave"
     ]
    }
   ],
   "subs": [
    "Gavin Malave",
    "Lilie Sen",
    "Ethan Henigan"
   ]
  },
  {
   "result": "home",
   "week": 5,
   "home": "Bounce Malvern",
   "away": "Bounce Philly",
   "time": "2026-09-23T19:30:00",
   "complete": true,
   "homePoints": 646,
   "awayPoints": 576,
   "homeGW": 21,
   "awayGW": 11,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Harriet Levin",
      "Lou Frignito"
     ],
     "a": [
      "Rachel Alfano",
      "Justin Bautista"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Elysia Price",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Shashank Kamdar"
     ],
     "a": [
      "Alyssa Boyle",
      "Darren Johnson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Teresa Wang",
      "Chris Tabeling"
     ],
     "a": [
      "Julia Sternberg",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Teresa Wang",
      "Yuki Kim"
     ],
     "a": [
      "Rachel Alfano",
      "Alex Abad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Megan Harvey",
      "Harriet Levin"
     ],
     "a": [
      "Alyssa Boyle",
      "Elysia Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Lou Frignito",
      "Shashank Kamdar"
     ],
     "a": [
      "Mark Kilimnik",
      "Zachary Lessner"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "Ashwin Korde",
      "Darren Johnson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sarah Kline",
      "Shashank Kamdar"
     ],
     "a": [
      "Alex Abad",
      "Justin Bautista"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Harriet Levin",
      "Nick Meale"
     ],
     "a": [
      "Alyssa Boyle",
      "Darren Johnson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Yuki Kim",
      "Lou Frignito"
     ],
     "a": [
      "Julia Sternberg",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Teresa Wang",
      "Chris Tabeling"
     ],
     "a": [
      "Elysia Price",
      "Zachary Lessner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Megan Harvey"
     ],
     "a": [
      "Rachel Alfano",
      "Alex Abad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Teresa Wang",
      "Yuki Kim"
     ],
     "a": [
      "Alyssa Boyle",
      "Elysia Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "Zachary Lessner",
      "Ashwin Korde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lou Frignito",
      "Shashank Kamdar"
     ],
     "a": [
      "Darren Johnson",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Alex Abad",
      "Ashwin Korde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Teresa Wang",
      "Shashank Kamdar"
     ],
     "a": [
      "Julia Sternberg",
      "Justin Bautista"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Harriet Levin",
      "Chris Tabeling"
     ],
     "a": [
      "Elysia Price",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Megan Harvey",
      "Lou Frignito"
     ],
     "a": [
      "Rachel Alfano",
      "Zachary Lessner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Harriet Levin",
      "Megan Harvey"
     ],
     "a": [
      "Alyssa Boyle",
      "Alex Abad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Yuki Kim",
      "Sarah Kline"
     ],
     "a": [
      "Rachel Alfano",
      "Julia Sternberg"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Lou Frignito",
      "Chris Tabeling"
     ],
     "a": [
      "Mark Kilimnik",
      "Justin Bautista"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Shashank Kamdar",
      "Nick Meale"
     ],
     "a": [
      "Ashwin Korde",
      "Darren Johnson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Yuki Kim",
      "Lou Frignito"
     ],
     "a": [
      "Alyssa Boyle",
      "Ashwin Korde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Teresa Wang",
      "Shashank Kamdar"
     ],
     "a": [
      "Rachel Alfano",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Megan Harvey",
      "Nick Meale"
     ],
     "a": [
      "Elysia Price",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Sarah Kline",
      "Chris Tabeling"
     ],
     "a": [
      "Julia Sternberg",
      "Justin Bautista"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Megan Harvey",
      "Sarah Kline"
     ],
     "a": [
      "Alyssa Boyle",
      "Alex Abad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Teresa Wang",
      "Harriet Levin"
     ],
     "a": [
      "Rachel Alfano",
      "Elysia Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Chris Tabeling",
      "Shashank Kamdar"
     ],
     "a": [
      "Ashwin Korde",
      "Justin Bautista"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Lou Frignito",
      "Nick Meale"
     ],
     "a": [
      "Darren Johnson",
      "Zachary Lessner"
     ]
    }
   ],
   "subs": [
    "Darren Johnson",
    "Justin Bautista"
   ]
  },
  {
   "result": "home",
   "week": 5,
   "home": "Pickle House",
   "away": "Monroe",
   "time": "2026-09-23T19:30:00",
   "complete": true,
   "homePoints": 618,
   "awayPoints": 616,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Lissa Eagles",
      "Gage Cvijic"
     ],
     "a": [
      "Ruhi Shah",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Chris Damato"
     ],
     "a": [
      "Sophia Kaufmann",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Emily Babinsky",
      "Zach Hollmann"
     ],
     "a": [
      "Richa Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Yoyo Shen",
      "Michael Li"
     ],
     "a": [
      "Amanda Kahriman",
      "Shreyas Pani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "a": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Yoyo Shen",
      "Lauren Mammano"
     ],
     "a": [
      "Ruhi Shah",
      "Richa Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Michael Li",
      "Gage Cvijic"
     ],
     "a": [
      "Shreyas Pani",
      "Ali Husain"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Chris Damato",
      "Mickey Cook"
     ],
     "a": [
      "Maanav Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Taylor Hartman",
      "Zach Hollmann"
     ],
     "a": [
      "Amalia Ditrapani",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lauren Mammano",
      "Gage Cvijic"
     ],
     "a": [
      "Ruhi Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Yoyo Shen",
      "Mickey Cook"
     ],
     "a": [
      "Sophia Kaufmann",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Richa Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "a": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Emily Babinsky"
     ],
     "a": [
      "Ruhi Shah",
      "Sophia Kaufmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Michael Li",
      "Zach Hollmann"
     ],
     "a": [
      "Anthony Ursino",
      "Ali Husain"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Gage Cvijic",
      "Mickey Cook"
     ],
     "a": [
      "Maanav Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Emily Babinsky",
      "Zach Hollmann"
     ],
     "a": [
      "Sophia Kaufmann",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Taylor Hartman",
      "Michael Li"
     ],
     "a": [
      "Richa Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Amanda Kahriman",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lauren Mammano",
      "Mickey Cook"
     ],
     "a": [
      "Ruhi Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Taylor Hartman",
      "Emily Babinsky"
     ],
     "a": [
      "Amalia Ditrapani",
      "Richa Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Yoyo Shen",
      "Lauren Mammano"
     ],
     "a": [
      "Ruhi Shah",
      "Amanda Kahriman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Gage Cvijic",
      "Zach Hollmann"
     ],
     "a": [
      "Anthony Ursino",
      "Ali Husain"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Michael Li",
      "Chris Damato"
     ],
     "a": [
      "Shreyas Pani",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Gage Cvijic"
     ],
     "a": [
      "Sophia Kaufmann",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lauren Mammano",
      "Mickey Cook"
     ],
     "a": [
      "Richa Shah",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Yoyo Shen",
      "Zach Hollmann"
     ],
     "a": [
      "Amalia Ditrapani",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Michael Li"
     ],
     "a": [
      "Ruhi Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Taylor Hartman",
      "Yoyo Shen"
     ],
     "a": [
      "Amalia Ditrapani",
      "Sophia Kaufmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Emily Babinsky"
     ],
     "a": [
      "Ruhi Shah",
      "Amanda Kahriman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Mickey Cook",
      "Zach Hollmann"
     ],
     "a": [
      "Maanav Shah",
      "Ali Husain"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Michael Li",
      "Chris Damato"
     ],
     "a": [
      "Dilan Shah",
      "Shreyas Pani"
     ]
    }
   ],
   "subs": [
    "Gage Cvijic"
   ]
  },
  {
   "result": "home",
   "week": 5,
   "home": "ACE Moorestown",
   "away": "Jersey Devil",
   "time": "2026-09-23T19:30:00",
   "complete": true,
   "homePoints": 625,
   "awayPoints": 575,
   "homeGW": 22,
   "awayGW": 10,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Shelah Wallace",
      "Ben Mead"
     ],
     "a": [
      "Michelle Quach",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Manny Lai"
     ],
     "a": [
      "Maeve Mcgowan",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Anita Buggins",
      "Hector Irizarry"
     ],
     "a": [
      "Danielle Bernero",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Stacy Walkowitz",
      "Nathan Law"
     ],
     "a": [
      "Arianna Haresign",
      "Zach Bowe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Stacy Walkowitz",
      "Shelah Wallace"
     ],
     "a": [
      "Michelle Quach",
      "Arianna Haresign"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Annemarie Mccartney",
      "Anita Buggins"
     ],
     "a": [
      "Rachel Berger",
      "Danielle Bernero"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Manny Lai",
      "Ben Mead"
     ],
     "a": [
      "Zach Bowe",
      "Matthew Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Hector Irizarry",
      "Jack Blumberg"
     ],
     "a": [
      "Caleb Perry-Abner",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Annemarie Mccartney",
      "Manny Lai"
     ],
     "a": [
      "Michelle Quach",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Stacy Walkowitz",
      "Jack Blumberg"
     ],
     "a": [
      "Rachel Berger",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Brittany Hall",
      "Nathan Law"
     ],
     "a": [
      "Maeve Mcgowan",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Hector Irizarry"
     ],
     "a": [
      "Arianna Haresign",
      "Zach Bowe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Annemarie Mccartney",
      "Brittany Hall"
     ],
     "a": [
      "Michelle Quach",
      "Arianna Haresign"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Stacy Walkowitz",
      "Krysti Maronski-Neufeldt"
     ],
     "a": [
      "Danielle Bernero",
      "Maeve Mcgowan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Nathan Law",
      "Manny Lai"
     ],
     "a": [
      "Zach Bowe",
      "Matthew Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Hector Irizarry",
      "Ben Mead"
     ],
     "a": [
      "Tyler Arsenault",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Brittany Hall",
      "Manny Lai"
     ],
     "a": [
      "Rachel Berger",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Annemarie Mccartney",
      "Jack Blumberg"
     ],
     "a": [
      "Michelle Quach",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Anita Buggins",
      "Nathan Law"
     ],
     "a": [
      "Maeve Mcgowan",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Hector Irizarry"
     ],
     "a": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anita Buggins",
      "Stacy Walkowitz"
     ],
     "a": [
      "Michelle Quach",
      "Maeve Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Shelah Wallace"
     ],
     "a": [
      "Rachel Berger",
      "Danielle Bernero"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Manny Lai",
      "Jack Blumberg"
     ],
     "a": [
      "Tyler Arsenault",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Nathan Law",
      "Ben Mead"
     ],
     "a": [
      "Matthew Matro",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Stacy Walkowitz",
      "Jack Blumberg"
     ],
     "a": [
      "Danielle Bernero",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Shelah Wallace",
      "Ben Mead"
     ],
     "a": [
      "Rachel Berger",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Annemarie Mccartney",
      "Nathan Law"
     ],
     "a": [
      "Maeve Mcgowan",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Brittany Hall",
      "Manny Lai"
     ],
     "a": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Brittany Hall",
      "Krysti Maronski-Neufeldt"
     ],
     "a": [
      "Rachel Berger",
      "Arianna Haresign"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Annemarie Mccartney",
      "Shelah Wallace"
     ],
     "a": [
      "Danielle Bernero",
      "Michelle Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jack Blumberg",
      "Manny Lai"
     ],
     "a": [
      "Caleb Perry-Abner",
      "Zach Bowe"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ben Mead",
      "Nathan Law"
     ],
     "a": [
      "Tyler Arsenault",
      "Matthew Chen"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 5,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "ACE Moorestown",
   "time": "2026-09-27T09:00:00",
   "complete": true,
   "homePoints": 609,
   "awayPoints": 611,
   "homeGW": 16,
   "awayGW": 16,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Paula Ro",
      "Sidd Pathare"
     ],
     "a": [
      "Brittany Hall",
      "Jack Blumberg"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gissel Escalante",
      "Jason Makarevic"
     ],
     "a": [
      "Jennifer Sanchez",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Anisha Malhotra",
      "Joseph Zee"
     ],
     "a": [
      "Anita Buggins",
      "Hector Irizarry"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Zoe Ousouljoglou",
      "Camrin Cronheim"
     ],
     "a": [
      "Shelah Wallace",
      "Nathan Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Paula Ro",
      "Katie Lazaar"
     ],
     "a": [
      "Stacy Walkowitz",
      "Shelah Wallace"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ],
     "a": [
      "Anita Buggins",
      "Jennifer Sanchez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ],
     "a": [
      "Ben Mead",
      "Garv Singhal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Joseph Zee",
      "Sidd Pathare"
     ],
     "a": [
      "Hector Irizarry",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Zoe Ousouljoglou",
      "Camrin Cronheim"
     ],
     "a": [
      "Brittany Hall",
      "Jack Blumberg"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Anisha Malhotra",
      "Joseph Zee"
     ],
     "a": [
      "Anita Buggins",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Katie Lazaar",
      "Sidd Pathare"
     ],
     "a": [
      "Stacy Walkowitz",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Gissel Escalante",
      "Jason Makarevic"
     ],
     "a": [
      "Shelah Wallace",
      "Ben Mead"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Paula Ro",
      "Gissel Escalante"
     ],
     "a": [
      "Anita Buggins",
      "Shelah Wallace"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Zoe Ousouljoglou",
      "Katie Lazaar"
     ],
     "a": [
      "Stacy Walkowitz",
      "Brittany Hall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Joseph Zee",
      "Sidd Pathare"
     ],
     "a": [
      "Nathan Law",
      "Ben Mead"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ],
     "a": [
      "Hector Irizarry",
      "Jack Blumberg"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ],
     "a": [
      "Shelah Wallace",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gissel Escalante",
      "Joseph Zee"
     ],
     "a": [
      "Brittany Hall",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Katie Lazaar",
      "Jason Makarevic"
     ],
     "a": [
      "Anita Buggins",
      "Hector Irizarry"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Paula Ro",
      "Sidd Pathare"
     ],
     "a": [
      "Stacy Walkowitz",
      "Jack Blumberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anisha Malhotra",
      "Katie Lazaar"
     ],
     "a": [
      "Shelah Wallace",
      "Brittany Hall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Zoe Ousouljoglou",
      "Paula Ro"
     ],
     "a": [
      "Anita Buggins",
      "Stacy Walkowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Joseph Zee",
      "Jason Makarevic"
     ],
     "a": [
      "Ben Mead",
      "Garv Singhal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ],
     "a": [
      "Hector Irizarry",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Katie Lazaar",
      "Sidd Pathare"
     ],
     "a": [
      "Stacy Walkowitz",
      "Jack Blumberg"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ],
     "a": [
      "Anita Buggins",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Zoe Ousouljoglou",
      "Jason Makarevic"
     ],
     "a": [
      "Brittany Hall",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gissel Escalante",
      "Joseph Zee"
     ],
     "a": [
      "Shelah Wallace",
      "Hector Irizarry"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Anisha Malhotra",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Stacy Walkowitz",
      "Brittany Hall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Paula Ro",
      "Gissel Escalante"
     ],
     "a": [
      "Anita Buggins",
      "Shelah Wallace"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ],
     "a": [
      "Garv Singhal",
      "Nathan Law"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Joseph Zee",
      "Jason Makarevic"
     ],
     "a": [
      "Ben Mead",
      "Hector Irizarry"
     ]
    }
   ],
   "subs": [
    "Katie Lazaar",
    "Joseph Zee"
   ]
  },
  {
   "result": "home",
   "week": 5,
   "home": "Pickle House",
   "away": "Dill Dinkers Hatboro The Factory",
   "time": "2026-09-27T09:00:00",
   "complete": true,
   "homePoints": 32,
   "awayPoints": 0,
   "homeGW": 0,
   "awayGW": 0,
   "games": [],
   "subs": []
  },
  {
   "result": "away",
   "week": 5,
   "home": "Flemington",
   "away": "Bounce Malvern",
   "time": "2026-09-27T09:00:00",
   "complete": true,
   "homePoints": 429,
   "awayPoints": 674,
   "homeGW": 1,
   "awayGW": 31,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Jamie Hahn",
      "Obege Janvier"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Cally Kerrigan",
      "Jaco De Waal"
     ],
     "a": [
      "Megan Harvey",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Thomas Connolly"
     ],
     "a": [
      "Sarah Kline",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Tara Kramer",
      "Robbie Oddy"
     ],
     "a": [
      "Emily Ocasio",
      "Austin Gow"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Tara Kramer",
      "Jamie Hahn"
     ],
     "a": [
      "Yuki Kim",
      "Sarah Kline"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kelly Arvidson",
      "Cally Kerrigan"
     ],
     "a": [
      "Megan Harvey",
      "Emily Ocasio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Thomas Connolly",
      "Obege Janvier"
     ],
     "a": [
      "Lou Frignito",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Robbie Oddy",
      "Jaco De Waal"
     ],
     "a": [
      "Nick Meale",
      "Austin Gow"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Cally Kerrigan",
      "Jaco De Waal"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Tara Kramer",
      "Robbie Oddy"
     ],
     "a": [
      "Sarah Kline",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Thomas Connolly"
     ],
     "a": [
      "Emily Ocasio",
      "Austin Gow"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Jamie Hahn",
      "Obege Janvier"
     ],
     "a": [
      "Megan Harvey",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Tara Kramer",
      "Jamie Hahn"
     ],
     "a": [
      "Yuki Kim",
      "Sarah Kline"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kelly Arvidson",
      "Cally Kerrigan"
     ],
     "a": [
      "Megan Harvey",
      "Emily Ocasio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Robbie Oddy",
      "Jaco De Waal"
     ],
     "a": [
      "Lou Frignito",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Thomas Connolly",
      "Obege Janvier"
     ],
     "a": [
      "Nick Meale",
      "Austin Gow"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Tara Kramer",
      "Jaco De Waal"
     ],
     "a": [
      "Yuki Kim",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Cally Kerrigan",
      "Thomas Connolly"
     ],
     "a": [
      "Sarah Kline",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Obege Janvier"
     ],
     "a": [
      "Megan Harvey",
      "Austin Gow"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Jamie Hahn",
      "Robbie Oddy"
     ],
     "a": [
      "Emily Ocasio",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Jamie Hahn"
     ],
     "a": [
      "Yuki Kim",
      "Megan Harvey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Cally Kerrigan",
      "Tara Kramer"
     ],
     "a": [
      "Sarah Kline",
      "Emily Ocasio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Thomas Connolly",
      "Robbie Oddy"
     ],
     "a": [
      "Nick Meale",
      "Lou Frignito"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jaco De Waal",
      "Obege Janvier"
     ],
     "a": [
      "Shashank Kamdar",
      "Austin Gow"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Jaco De Waal"
     ],
     "a": [
      "Yuki Kim",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Tara Kramer",
      "Obege Janvier"
     ],
     "a": [
      "Megan Harvey",
      "Austin Gow"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Cally Kerrigan",
      "Thomas Connolly"
     ],
     "a": [
      "Sarah Kline",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jamie Hahn",
      "Robbie Oddy"
     ],
     "a": [
      "Emily Ocasio",
      "Lou Frignito"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Cally Kerrigan",
      "Tara Kramer"
     ],
     "a": [
      "Yuki Kim",
      "Emily Ocasio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Jamie Hahn"
     ],
     "a": [
      "Megan Harvey",
      "Sarah Kline"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jaco De Waal",
      "Obege Janvier"
     ],
     "a": [
      "Nick Meale",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Thomas Connolly",
      "Robbie Oddy"
     ],
     "a": [
      "Lou Frignito",
      "Austin Gow"
     ]
    }
   ],
   "subs": [
    "Austin Gow",
    "Emily Ocasio",
    "Jamie Hahn",
    "Jaco De Waal",
    "Cally Kerrigan",
    "Obege Janvier",
    "Tara Kramer"
   ]
  },
  {
   "result": "away",
   "week": 5,
   "home": "Monroe",
   "away": "Jersey Devil",
   "time": "2026-09-27T18:00:00",
   "complete": true,
   "homePoints": 620,
   "awayPoints": 632,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ruhi Shah",
      "Dilan Shah"
     ],
     "a": [
      "Arianna Haresign",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Amanda Kahriman",
      "Shreyas Pani"
     ],
     "a": [
      "Michaela Pierznik",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Richa Shah",
      "Maanav Shah"
     ],
     "a": [
      "Michelle Quach",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Morgan Fishman",
      "Eric Lin"
     ],
     "a": [
      "Rachel Berger",
      "Johny Mario"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Angela Luo"
     ],
     "a": [
      "Arianna Haresign",
      "Rachel Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Morgan Fishman",
      "Richa Shah"
     ],
     "a": [
      "Michelle Quach",
      "Lauren Mercado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Dilan Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Zach Bowe",
      "Matthew Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ali Husain",
      "Maanav Shah"
     ],
     "a": [
      "Tyler Arsenault",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Eric Lin"
     ],
     "a": [
      "Arianna Haresign",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Amanda Kahriman",
      "Maanav Shah"
     ],
     "a": [
      "Michaela Pierznik",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Angela Luo",
      "Ali Husain"
     ],
     "a": [
      "Lauren Mercado",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Richa Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Michelle Quach",
      "Johny Mario"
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
      "Arianna Haresign",
      "Michelle Quach"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ruhi Shah",
      "Angela Luo"
     ],
     "a": [
      "Michaela Pierznik",
      "Rachel Berger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Eric Lin",
      "Ali Husain"
     ],
     "a": [
      "Zach Bowe",
      "Matthew Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Maanav Shah",
      "Dilan Shah"
     ],
     "a": [
      "Tyler Arsenault",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Morgan Fishman",
      "Ali Husain"
     ],
     "a": [
      "Michelle Quach",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Angela Luo",
      "Maanav Shah"
     ],
     "a": [
      "Michaela Pierznik",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Richa Shah",
      "Dilan Shah"
     ],
     "a": [
      "Lauren Mercado",
      "Johny Mario"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 30,
     "as": 28,
     "h": [
      "Ruhi Shah",
      "Richa Shah"
     ],
     "a": [
      "Arianna Haresign",
      "Michaela Pierznik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Angela Luo",
      "Amanda Kahriman"
     ],
     "a": [
      "Rachel Berger",
      "Lauren Mercado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Maanav Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Tyler Arsenault",
      "Zach Bowe"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Dilan Shah",
      "Eric Lin"
     ],
     "a": [
      "Johny Mario",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Ruhi Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Richa Shah",
      "Eric Lin"
     ],
     "a": [
      "Michaela Pierznik",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Amanda Kahriman",
      "Ali Husain"
     ],
     "a": [
      "Rachel Berger",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Morgan Fishman",
      "Maanav Shah"
     ],
     "a": [
      "Michelle Quach",
      "Zach Bowe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Amanda Kahriman",
      "Angela Luo"
     ],
     "a": [
      "Rachel Berger",
      "Arianna Haresign"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ruhi Shah",
      "Morgan Fishman"
     ],
     "a": [
      "Michaela Pierznik",
      "Michelle Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Ali Husain",
      "Shreyas Pani"
     ],
     "a": [
      "Tyler Arsenault",
      "Zach Bowe"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Dilan Shah",
      "Maanav Shah"
     ],
     "a": [
      "Johny Mario",
      "Matthew Chen"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 5,
   "home": "Home Court",
   "away": "Bounce Philly",
   "time": "2026-09-27T18:00:00",
   "complete": true,
   "homePoints": 583,
   "awayPoints": 613,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sheila Siu",
      "Noah Goding"
     ],
     "a": [
      "Charlotte Healey",
      "Alex Boory"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jen Vorel",
      "Austin Williams"
     ],
     "a": [
      "Alyssa Boyle",
      "Brandyn Schuchart"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Kathy Behrmann",
      "Aidan Jackson"
     ],
     "a": [
      "Julia Sternberg",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Raneeta Sawhney-Rigby",
      "Nathan Malhotra"
     ],
     "a": [
      "Elysia Price",
      "Zachary Lessner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jenny Chen",
      "Kathy Behrmann"
     ],
     "a": [
      "Charlotte Healey",
      "Elysia Price"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jen Vorel",
      "Raneeta Sawhney-Rigby"
     ],
     "a": [
      "Alyssa Boyle",
      "Tessa Arendt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Noah Goding",
      "Andrew Cooley"
     ],
     "a": [
      "Brandyn Schuchart",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Nathan Malhotra",
      "Aidan Jackson"
     ],
     "a": [
      "Alex Boory",
      "Ashwin Korde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jen Vorel",
      "Nathan Malhotra"
     ],
     "a": [
      "Charlotte Healey",
      "Alex Boory"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Kathy Behrmann",
      "Andrew Cooley"
     ],
     "a": [
      "Julia Sternberg",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Raneeta Sawhney-Rigby",
      "Austin Williams"
     ],
     "a": [
      "Elysia Price",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Sheila Siu",
      "Noah Goding"
     ],
     "a": [
      "Tessa Arendt",
      "Brandyn Schuchart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jen Vorel",
      "Sheila Siu"
     ],
     "a": [
      "Charlotte Healey",
      "Julia Sternberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Raneeta Sawhney-Rigby",
      "Jenny Chen"
     ],
     "a": [
      "Alyssa Boyle",
      "Tessa Arendt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Aidan Jackson",
      "Noah Goding"
     ],
     "a": [
      "Dustin Rabinowitz",
      "Brandyn Schuchart"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Austin Williams",
      "Nathan Malhotra"
     ],
     "a": [
      "Zachary Lessner",
      "Ashwin Korde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Sheila Siu",
      "Aidan Jackson"
     ],
     "a": [
      "Alyssa Boyle",
      "Brandyn Schuchart"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Raneeta Sawhney-Rigby",
      "Nathan Malhotra"
     ],
     "a": [
      "Julia Sternberg",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kathy Behrmann",
      "Andrew Cooley"
     ],
     "a": [
      "Charlotte Healey",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jen Vorel",
      "Austin Williams"
     ],
     "a": [
      "Tessa Arendt",
      "Alex Boory"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jen Vorel",
      "Sheila Siu"
     ],
     "a": [
      "Alyssa Boyle",
      "Elysia Price"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Raneeta Sawhney-Rigby",
      "Jenny Chen"
     ],
     "a": [
      "Charlotte Healey",
      "Julia Sternberg"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Aidan Jackson",
      "Andrew Cooley"
     ],
     "a": [
      "Zachary Lessner",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Austin Williams",
      "Noah Goding"
     ],
     "a": [
      "Alex Boory",
      "Ashwin Korde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Kathy Behrmann",
      "Aidan Jackson"
     ],
     "a": [
      "Alyssa Boyle",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Raneeta Sawhney-Rigby",
      "Austin Williams"
     ],
     "a": [
      "Tessa Arendt",
      "Alex Boory"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Sheila Siu",
      "Andrew Cooley"
     ],
     "a": [
      "Elysia Price",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Jen Vorel",
      "Nathan Malhotra"
     ],
     "a": [
      "Julia Sternberg",
      "Brandyn Schuchart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Jenny Chen",
      "Kathy Behrmann"
     ],
     "a": [
      "Alyssa Boyle",
      "Charlotte Healey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jen Vorel",
      "Raneeta Sawhney-Rigby"
     ],
     "a": [
      "Tessa Arendt",
      "Elysia Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Aidan Jackson",
      "Noah Goding"
     ],
     "a": [
      "Zachary Lessner",
      "Brandyn Schuchart"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Austin Williams",
      "Nathan Malhotra"
     ],
     "a": [
      "Dustin Rabinowitz",
      "Ashwin Korde"
     ]
    }
   ],
   "subs": [
    "Andrew Cooley",
    "Jenny Chen",
    "Tessa Arendt",
    "Brandyn Schuchart"
   ]
  },
  {
   "result": "away",
   "week": 6,
   "home": "Monroe",
   "away": "ACE Moorestown",
   "time": "2026-09-30T19:00:00",
   "complete": true,
   "homePoints": 585,
   "awayPoints": 635,
   "homeGW": 11,
   "awayGW": 21,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Dilan Shah"
     ],
     "a": [
      "Annemarie Mccartney",
      "Manny Lai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Richa Shah",
      "Maanav Shah"
     ],
     "a": [
      "Shelah Wallace",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Sara Synn",
      "Shreyas Pani"
     ],
     "a": [
      "Anita Buggins",
      "Hector Irizarry"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Morgan Fishman",
      "Eric Lin"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Nathan Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Sara Synn"
     ],
     "a": [
      "Anita Buggins",
      "Annemarie Mccartney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Angela Luo",
      "Morgan Fishman"
     ],
     "a": [
      "Shelah Wallace",
      "Stacy Walkowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Maanav Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Manny Lai",
      "Ben Mead"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Anthony Ursino",
      "Dilan Shah"
     ],
     "a": [
      "Hector Irizarry",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Angela Luo",
      "Maanav Shah"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Manny Lai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Richa Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Anita Buggins",
      "Hector Irizarry"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ruhi Shah",
      "Anthony Ursino"
     ],
     "a": [
      "Shelah Wallace",
      "Matthew Russell"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Sara Synn",
      "Eric Lin"
     ],
     "a": [
      "Stacy Walkowitz",
      "Damien Stahl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Angela Luo",
      "Morgan Fishman"
     ],
     "a": [
      "Stacy Walkowitz",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Richa Shah"
     ],
     "a": [
      "Annemarie Mccartney",
      "Shelah Wallace"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Eric Lin",
      "Anthony Ursino"
     ],
     "a": [
      "Nathan Law",
      "Matthew Russell"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Maanav Shah",
      "Dilan Shah"
     ],
     "a": [
      "Hector Irizarry",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ruhi Shah",
      "Dilan Shah"
     ],
     "a": [
      "Annemarie Mccartney",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Angela Luo",
      "Maanav Shah"
     ],
     "a": [
      "Stacy Walkowitz",
      "Matthew Russell"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sara Synn",
      "Shreyas Pani"
     ],
     "a": [
      "Shelah Wallace",
      "Manny Lai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Morgan Fishman",
      "Anthony Ursino"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Damien Stahl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Sara Synn"
     ],
     "a": [
      "Anita Buggins",
      "Stacy Walkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Angela Luo",
      "Richa Shah"
     ],
     "a": [
      "Shelah Wallace",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Eric Lin",
      "Shreyas Pani"
     ],
     "a": [
      "Damien Stahl",
      "Nathan Law"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Maanav Shah",
      "Dilan Shah"
     ],
     "a": [
      "Manny Lai",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Morgan Fishman",
      "Anthony Ursino"
     ],
     "a": [
      "Stacy Walkowitz",
      "Manny Lai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sara Synn",
      "Eric Lin"
     ],
     "a": [
      "Annemarie Mccartney",
      "Matthew Russell"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Richa Shah",
      "Maanav Shah"
     ],
     "a": [
      "Shelah Wallace",
      "Ben Mead"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Morgan Fishman"
     ],
     "a": [
      "Annemarie Mccartney",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Angela Luo",
      "Richa Shah"
     ],
     "a": [
      "Stacy Walkowitz",
      "Shelah Wallace"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Maanav Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Ben Mead",
      "Damien Stahl"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Anthony Ursino",
      "Dilan Shah"
     ],
     "a": [
      "Manny Lai",
      "Nathan Law"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 6,
   "home": "Bounce Malvern",
   "away": "Home Court",
   "time": "2026-09-30T19:30:00",
   "complete": true,
   "homePoints": 667,
   "awayPoints": 483,
   "homeGW": 30,
   "awayGW": 2,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Aurora Lewis",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Harriet Levin",
      "Justin Bautista"
     ],
     "a": [
      "Amanda Kiszonak",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Megan Harvey",
      "Lou Frignito"
     ],
     "a": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Nam Barsh",
      "Chris Tabeling"
     ],
     "a": [
      "Jenny Chen",
      "Andrew Cooley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Yuki Kim",
      "Harriet Levin"
     ],
     "a": [
      "Ariana Rizvani",
      "Amanda Kiszonak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Megan Harvey",
      "Nam Barsh"
     ],
     "a": [
      "Aurora Lewis",
      "Jenny Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "Nathan Malhotra",
      "Elliot Stevens"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Lou Frignito",
      "Justin Bautista"
     ],
     "a": [
      "Aidan Jackson",
      "Andrew Cooley"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Yuki Kim",
      "Lou Frignito"
     ],
     "a": [
      "Aurora Lewis",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Harriet Levin",
      "Nick Meale"
     ],
     "a": [
      "Jenny Chen",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Megan Harvey",
      "Chris Tabeling"
     ],
     "a": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Nam Barsh",
      "Justin Bautista"
     ],
     "a": [
      "Amanda Kiszonak",
      "Andrew Cooley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Nam Barsh",
      "Megan Harvey"
     ],
     "a": [
      "Ariana Rizvani",
      "Amanda Kiszonak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Yuki Kim",
      "Harriet Levin"
     ],
     "a": [
      "Aurora Lewis",
      "Jenny Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Lou Frignito",
      "Justin Bautista"
     ],
     "a": [
      "Nathan Malhotra",
      "Elliot Stevens"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "Aidan Jackson",
      "Andrew Cooley"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Yuki Kim",
      "Chris Tabeling"
     ],
     "a": [
      "Ariana Rizvani",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Harriet Levin",
      "Lou Frignito"
     ],
     "a": [
      "Aurora Lewis",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Megan Harvey",
      "Justin Bautista"
     ],
     "a": [
      "Jenny Chen",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Nam Barsh",
      "Nick Meale"
     ],
     "a": [
      "Amanda Kiszonak",
      "Andrew Cooley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Yuki Kim",
      "Megan Harvey"
     ],
     "a": [
      "Ariana Rizvani",
      "Jenny Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Harriet Levin",
      "Nam Barsh"
     ],
     "a": [
      "Aurora Lewis",
      "Amanda Kiszonak"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Nick Meale",
      "Lou Frignito"
     ],
     "a": [
      "Nathan Malhotra",
      "Aidan Jackson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Chris Tabeling",
      "Justin Bautista"
     ],
     "a": [
      "Elliot Stevens",
      "Andrew Cooley"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Yuki Kim",
      "Justin Bautista"
     ],
     "a": [
      "Ariana Rizvani",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Harriet Levin",
      "Chris Tabeling"
     ],
     "a": [
      "Aurora Lewis",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Nam Barsh",
      "Lou Frignito"
     ],
     "a": [
      "Amanda Kiszonak",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Megan Harvey",
      "Nick Meale"
     ],
     "a": [
      "Jenny Chen",
      "Andrew Cooley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Yuki Kim",
      "Nam Barsh"
     ],
     "a": [
      "Ariana Rizvani",
      "Jenny Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Harriet Levin",
      "Megan Harvey"
     ],
     "a": [
      "Aurora Lewis",
      "Amanda Kiszonak"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Nick Meale",
      "Justin Bautista"
     ],
     "a": [
      "Nathan Malhotra",
      "Aidan Jackson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Lou Frignito",
      "Chris Tabeling"
     ],
     "a": [
      "Elliot Stevens",
      "Andrew Cooley"
     ]
    }
   ],
   "subs": [
    "Justin Bautista",
    "Amanda Kiszonak",
    "Andrew Cooley",
    "Jenny Chen"
   ]
  },
  {
   "result": "away",
   "week": 6,
   "home": "Pickle House",
   "away": "Bounce Philly",
   "time": "2026-09-30T19:30:00",
   "complete": true,
   "homePoints": 606,
   "awayPoints": 637,
   "homeGW": 16,
   "awayGW": 16,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Emily Babinsky",
      "Dipen Bhatt"
     ],
     "a": [
      "Charlotte Healey",
      "Alex Boory"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Gage Cvijic"
     ],
     "a": [
      "Rachel Alfano",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Zach Hollmann"
     ],
     "a": [
      "Alyssa Boyle",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Yoyo Shen",
      "Mickey Cook"
     ],
     "a": [
      "Julia Sternberg",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Taylor Hartman",
      "Yoyo Shen"
     ],
     "a": [
      "Rachel Alfano",
      "Julia Sternberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Lissa Eagles"
     ],
     "a": [
      "Alyssa Boyle",
      "Charlotte Healey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Zach Hollmann",
      "Dipen Bhatt"
     ],
     "a": [
      "Mark Kilimnik",
      "Zachary Lessner"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Dylan Unkert",
      "Mickey Cook"
     ],
     "a": [
      "William Hayes",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Lissa Eagles",
      "Mickey Cook"
     ],
     "a": [
      "Julia Sternberg",
      "Alex Boory"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Gage Cvijic"
     ],
     "a": [
      "Alyssa Boyle",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Taylor Hartman",
      "Zach Hollmann"
     ],
     "a": [
      "Rachel Alfano",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Yoyo Shen",
      "Dylan Unkert"
     ],
     "a": [
      "Charlotte Healey",
      "William Hayes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Yoyo Shen"
     ],
     "a": [
      "Rachel Alfano",
      "Julia Sternberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Emily Babinsky",
      "Lissa Eagles"
     ],
     "a": [
      "Alyssa Boyle",
      "Charlotte Healey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Mickey Cook",
      "Dipen Bhatt"
     ],
     "a": [
      "Mark Kilimnik",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Dylan Unkert",
      "Zach Hollmann"
     ],
     "a": [
      "William Hayes",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Taylor Hartman",
      "Dylan Unkert"
     ],
     "a": [
      "Charlotte Healey",
      "Alex Boory"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Mickey Cook"
     ],
     "a": [
      "Rachel Alfano",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Yoyo Shen",
      "Zach Hollmann"
     ],
     "a": [
      "Alyssa Boyle",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Gage Cvijic"
     ],
     "a": [
      "Julia Sternberg",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Yoyo Shen",
      "Emily Babinsky"
     ],
     "a": [
      "Charlotte Healey",
      "Julia Sternberg"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "a": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Dipen Bhatt",
      "Dylan Unkert"
     ],
     "a": [
      "William Hayes",
      "Alex Boory"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Zach Hollmann",
      "Gage Cvijic"
     ],
     "a": [
      "Mark Kilimnik",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Taylor Hartman",
      "Dylan Unkert"
     ],
     "a": [
      "Charlotte Healey",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Lissa Eagles",
      "Gage Cvijic"
     ],
     "a": [
      "Julia Sternberg",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Yoyo Shen",
      "Zach Hollmann"
     ],
     "a": [
      "Alyssa Boyle",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Dipen Bhatt"
     ],
     "a": [
      "Rachel Alfano",
      "Alex Boory"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "a": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Yoyo Shen",
      "Emily Babinsky"
     ],
     "a": [
      "Charlotte Healey",
      "Julia Sternberg"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Gage Cvijic",
      "Mickey Cook"
     ],
     "a": [
      "Mark Kilimnik",
      "Alex Boory"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Zach Hollmann",
      "Dylan Unkert"
     ],
     "a": [
      "Dustin Rabinowitz",
      "Zachary Lessner"
     ]
    }
   ],
   "subs": [
    "Dylan Unkert",
    "Gage Cvijic"
   ]
  },
  {
   "result": "home",
   "week": 6,
   "home": "Dill Dinkers Hatboro The Factory",
   "away": "Flemington",
   "time": "2026-09-30T19:30:00",
   "complete": true,
   "homePoints": 679,
   "awayPoints": 589,
   "homeGW": 24,
   "awayGW": 8,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Emily Reckenbeil",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ],
     "a": [
      "Elisangela Harrington",
      "Andre Cristobal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rayna Baizman",
      "Varun Prakash"
     ],
     "a": [
      "Susan Ackley",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Allison Tarnoff",
      "Steven Fernandez"
     ],
     "a": [
      "Aimee Castellano",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ],
     "a": [
      "Emily Reckenbeil",
      "Susan Ackley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Allison Tarnoff",
      "Cristi Landrigan"
     ],
     "a": [
      "Elisangela Harrington",
      "Aimee Castellano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Varun Prakash",
      "Clayton Schmucker"
     ],
     "a": [
      "Patrick Ryan",
      "Ross Switkes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Steven Fernandez",
      "Dylan Ashbach"
     ],
     "a": [
      "Robbie Oddy",
      "Andre Cristobal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Emily Reckenbeil",
      "Andre Cristobal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ],
     "a": [
      "Elisangela Harrington",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Rayna Baizman",
      "Varun Prakash"
     ],
     "a": [
      "Susan Ackley",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 29,
     "as": 27,
     "h": [
      "Allison Tarnoff",
      "Steven Fernandez"
     ],
     "a": [
      "Aimee Castellano",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ],
     "a": [
      "Emily Reckenbeil",
      "Susan Ackley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Cristi Landrigan",
      "Allison Tarnoff"
     ],
     "a": [
      "Elisangela Harrington",
      "Aimee Castellano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Steven Fernandez",
      "Clayton Schmucker"
     ],
     "a": [
      "Robbie Oddy",
      "Ross Switkes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Dylan Ashbach",
      "Conor Landrigan"
     ],
     "a": [
      "Patrick Ryan",
      "Andre Cristobal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kaylyn Swankoski",
      "Varun Prakash"
     ],
     "a": [
      "Emily Reckenbeil",
      "Andre Cristobal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Rayna Baizman",
      "Dylan Ashbach"
     ],
     "a": [
      "Elisangela Harrington",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Cristi Landrigan",
      "Clayton Schmucker"
     ],
     "a": [
      "Susan Ackley",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Allison Tarnoff",
      "Conor Landrigan"
     ],
     "a": [
      "Aimee Castellano",
      "Ross Switkes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kaylyn Swankoski",
      "Allison Tarnoff"
     ],
     "a": [
      "Emily Reckenbeil",
      "Elisangela Harrington"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rayna Baizman",
      "Cristi Landrigan"
     ],
     "a": [
      "Susan Ackley",
      "Aimee Castellano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Conor Landrigan",
      "Varun Prakash"
     ],
     "a": [
      "Patrick Ryan",
      "Robbie Oddy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Steven Fernandez",
      "Clayton Schmucker"
     ],
     "a": [
      "Ross Switkes",
      "Andre Cristobal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Kaylyn Swankoski",
      "Steven Fernandez"
     ],
     "a": [
      "Emily Reckenbeil",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rayna Baizman",
      "Dylan Ashbach"
     ],
     "a": [
      "Elisangela Harrington",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Allison Tarnoff",
      "Clayton Schmucker"
     ],
     "a": [
      "Susan Ackley",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Cristi Landrigan",
      "Varun Prakash"
     ],
     "a": [
      "Aimee Castellano",
      "Andre Cristobal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Kaylyn Swankoski",
      "Allison Tarnoff"
     ],
     "a": [
      "Susan Ackley",
      "Aimee Castellano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Rayna Baizman",
      "Cristi Landrigan"
     ],
     "a": [
      "Emily Reckenbeil",
      "Elisangela Harrington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Dylan Ashbach",
      "Varun Prakash"
     ],
     "a": [
      "Patrick Ryan",
      "Ross Switkes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Conor Landrigan",
      "Clayton Schmucker"
     ],
     "a": [
      "Andre Cristobal",
      "Robbie Oddy"
     ]
    }
   ],
   "subs": [
    "Emily Reckenbeil",
    "Andre Cristobal"
   ]
  },
  {
   "result": "home",
   "week": 7,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Monroe",
   "time": "2026-10-07T19:00:00",
   "complete": true,
   "homePoints": 642,
   "awayPoints": 564,
   "homeGW": 18,
   "awayGW": 14,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ],
     "a": [
      "Ruhi Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Gissel Escalante",
      "Jason Makarevic"
     ],
     "a": [
      "Richa Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Meghan Mediratta",
      "Sidd Pathare"
     ],
     "a": [
      "Sara Synn",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jenna Irwin",
      "Chris Long"
     ],
     "a": [
      "Sophia Kaufmann",
      "Shreyas Pani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Gissel Escalante",
      "Jenna Irwin"
     ],
     "a": [
      "Ruhi Shah",
      "Sara Synn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Meghan Mediratta",
      "Anisha Malhotra"
     ],
     "a": [
      "Richa Shah",
      "Sophia Kaufmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ],
     "a": [
      "Maanav Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Chris Long",
      "Sidd Pathare"
     ],
     "a": [
      "Shreyas Pani",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ],
     "a": [
      "Richa Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Meghan Mediratta",
      "Sidd Pathare"
     ],
     "a": [
      "Ruhi Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jenna Irwin",
      "Chris Long"
     ],
     "a": [
      "Sophia Kaufmann",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gissel Escalante",
      "Jason Makarevic"
     ],
     "a": [
      "Sara Synn",
      "Ali Husain"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Gissel Escalante",
      "Jenna Irwin"
     ],
     "a": [
      "Ruhi Shah",
      "Richa Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Anisha Malhotra",
      "Meghan Mediratta"
     ],
     "a": [
      "Sophia Kaufmann",
      "Sara Synn"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 27,
     "as": 29,
     "h": [
      "Sidd Pathare",
      "Camrin Cronheim"
     ],
     "a": [
      "Dilan Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jason Makarevic",
      "Chris Long"
     ],
     "a": [
      "Maanav Shah",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jenna Irwin",
      "Camrin Cronheim"
     ],
     "a": [
      "Sara Synn",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Gissel Escalante",
      "Chris Long"
     ],
     "a": [
      "Ruhi Shah",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Meghan Mediratta",
      "Jason Makarevic"
     ],
     "a": [
      "Richa Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Anisha Malhotra",
      "Sidd Pathare"
     ],
     "a": [
      "Sophia Kaufmann",
      "Dilan Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ],
     "a": [
      "Ruhi Shah",
      "Richa Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Jenna Irwin",
      "Meghan Mediratta"
     ],
     "a": [
      "Sara Synn",
      "Sophia Kaufmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jason Makarevic",
      "Camrin Cronheim"
     ],
     "a": [
      "Ali Husain",
      "Maanav Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Chris Long",
      "Sidd Pathare"
     ],
     "a": [
      "Dilan Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jenna Irwin",
      "Camrin Cronheim"
     ],
     "a": [
      "Richa Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Gissel Escalante",
      "Chris Long"
     ],
     "a": [
      "Ruhi Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Anisha Malhotra",
      "Sidd Pathare"
     ],
     "a": [
      "Sara Synn",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Meghan Mediratta",
      "Jason Makarevic"
     ],
     "a": [
      "Sophia Kaufmann",
      "Ali Husain"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ],
     "a": [
      "Sara Synn",
      "Ruhi Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Jenna Irwin",
      "Meghan Mediratta"
     ],
     "a": [
      "Sophia Kaufmann",
      "Richa Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jason Makarevic",
      "Chris Long"
     ],
     "a": [
      "Maanav Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ],
     "a": [
      "Ali Husain",
      "Shreyas Pani"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 7,
   "home": "Dill Dinkers Hatboro The Factory",
   "away": "Bounce Malvern",
   "time": "2026-10-07T19:30:00",
   "complete": true,
   "homePoints": 654,
   "awayPoints": 541,
   "homeGW": 24,
   "awayGW": 8,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Marina Cozac",
      "Andrew Wakefield"
     ],
     "a": [
      "Nam Barsh",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Allison Tarnoff",
      "Kenoa Tio"
     ],
     "a": [
      "Sarah Kline",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Hannah Nussbaum",
      "Dylan Ashbach"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kaylyn Swankoski",
      "Varun Prakash"
     ],
     "a": [
      "Harriet Levin",
      "Chris Tabeling"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Hannah Nussbaum",
      "Marina Cozac"
     ],
     "a": [
      "Yuki Kim",
      "Nam Barsh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Cristi Landrigan",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Harriet Levin",
      "Sarah Kline"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Dylan Ashbach",
      "Andrew Wakefield"
     ],
     "a": [
      "Lou Frignito",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kenoa Tio",
      "Varun Prakash"
     ],
     "a": [
      "Nick Meale",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Marina Cozac",
      "Kenoa Tio"
     ],
     "a": [
      "Harriet Levin",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Cristi Landrigan",
      "Varun Prakash"
     ],
     "a": [
      "Sarah Kline",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Allison Tarnoff",
      "Andrew Wakefield"
     ],
     "a": [
      "Megan Harvey",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kaylyn Swankoski",
      "Allison Tarnoff"
     ],
     "a": [
      "Nam Barsh",
      "Megan Harvey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Hannah Nussbaum",
      "Marina Cozac"
     ],
     "a": [
      "Sarah Kline",
      "Yuki Kim"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kenoa Tio",
      "Andrew Wakefield"
     ],
     "a": [
      "Nick Meale",
      "Chris Tabeling"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Dylan Ashbach",
      "Varun Prakash"
     ],
     "a": [
      "Lou Frignito",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Allison Tarnoff",
      "Andrew Wakefield"
     ],
     "a": [
      "Harriet Levin",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Marina Cozac",
      "Varun Prakash"
     ],
     "a": [
      "Yuki Kim",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Hannah Nussbaum",
      "Dylan Ashbach"
     ],
     "a": [
      "Sarah Kline",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Cristi Landrigan",
      "Kenoa Tio"
     ],
     "a": [
      "Nam Barsh",
      "Chris Tabeling"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Hannah Nussbaum",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Sarah Kline",
      "Yuki Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Marina Cozac",
      "Cristi Landrigan"
     ],
     "a": [
      "Nam Barsh",
      "Megan Harvey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Varun Prakash",
      "Dylan Ashbach"
     ],
     "a": [
      "Lou Frignito",
      "Nick Meale"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kenoa Tio",
      "Andrew Wakefield"
     ],
     "a": [
      "Shashank Kamdar",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Allison Tarnoff",
      "Kenoa Tio"
     ],
     "a": [
      "Megan Harvey",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Harriet Levin",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Marina Cozac",
      "Varun Prakash"
     ],
     "a": [
      "Yuki Kim",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Cristi Landrigan",
      "Andrew Wakefield"
     ],
     "a": [
      "Nam Barsh",
      "Shashank Kamdar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kaylyn Swankoski",
      "Hannah Nussbaum"
     ],
     "a": [
      "Nam Barsh",
      "Yuki Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Allison Tarnoff",
      "Cristi Landrigan"
     ],
     "a": [
      "Megan Harvey",
      "Harriet Levin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kenoa Tio",
      "Varun Prakash"
     ],
     "a": [
      "Shashank Kamdar",
      "Chris Tabeling"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Dylan Ashbach",
      "Andrew Wakefield"
     ],
     "a": [
      "Lou Frignito",
      "Nick Meale"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 7,
   "home": "Jersey Devil",
   "away": "Dill Dinkers Hatboro Aces",
   "time": "2026-10-07T19:30:00",
   "complete": true,
   "homePoints": 638,
   "awayPoints": 542,
   "homeGW": 25,
   "awayGW": 7,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Michaela Pierznik",
      "Zach Bowe"
     ],
     "a": [
      "Helen Liu",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Maeve Mcgowan",
      "Matthew Matro"
     ],
     "a": [
      "Sarah Ross",
      "Joel Phillips"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Johny Mario"
     ],
     "a": [
      "Erika Richards",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Arianna Haresign",
      "Matthew Chen"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Ryan Rosen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Arianna Haresign",
      "Rachel Berger"
     ],
     "a": [
      "Sarah Ross",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Michaela Pierznik",
      "Lauren Mercado"
     ],
     "a": [
      "Helen Liu",
      "Erika Richards"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Johny Mario",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Robert Schimony",
      "Adam Beck"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Zach Bowe",
      "Matthew Chen"
     ],
     "a": [
      "Ryan Rosen",
      "Joel Phillips"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lauren Mercado",
      "Matthew Matro"
     ],
     "a": [
      "Helen Liu",
      "Robert Schimony"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Arianna Haresign",
      "Zach Bowe"
     ],
     "a": [
      "Erika Richards",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Maeve Mcgowan",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Sarah Ross",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Michaela Pierznik",
      "Johny Mario"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Adam Beck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Rachel Berger",
      "Lauren Mercado"
     ],
     "a": [
      "Sarah Ross",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Maeve Mcgowan",
      "Michaela Pierznik"
     ],
     "a": [
      "Erika Richards",
      "Helen Liu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Matthew Chen",
      "Johny Mario"
     ],
     "a": [
      "Ryan Rosen",
      "Robert Schimony"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Matthew Matro",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Joel Phillips",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Arianna Haresign",
      "Matthew Chen"
     ],
     "a": [
      "Helen Liu",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Lauren Mercado",
      "Johny Mario"
     ],
     "a": [
      "Erika Richards",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Maeve Mcgowan",
      "Zach Bowe"
     ],
     "a": [
      "Sarah Ross",
      "Joel Phillips"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Michaela Pierznik",
      "Matthew Matro"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Robert Schimony"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Maeve Mcgowan",
      "Lauren Mercado"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Erika Richards"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Arianna Haresign",
      "Rachel Berger"
     ],
     "a": [
      "Sarah Ross",
      "Helen Liu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Caleb Perry-Abner",
      "Johny Mario"
     ],
     "a": [
      "Robert Schimony",
      "Joel Phillips"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Zach Bowe",
      "Matthew Chen"
     ],
     "a": [
      "Ryan Rosen",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Maeve Mcgowan",
      "Matthew Matro"
     ],
     "a": [
      "Sarah Ross",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rachel Berger",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Erika Richards",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Arianna Haresign",
      "Zach Bowe"
     ],
     "a": [
      "Helen Liu",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Michaela Pierznik",
      "Johny Mario"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Joel Phillips"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Michaela Pierznik",
      "Rachel Berger"
     ],
     "a": [
      "Sarah Ross",
      "Erika Richards"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Arianna Haresign",
      "Lauren Mercado"
     ],
     "a": [
      "Helen Liu",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Matthew Chen",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Robert Schimony",
      "Adam Beck"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Zach Bowe",
      "Matthew Matro"
     ],
     "a": [
      "Joel Phillips",
      "Ryan Rosen"
     ]
    }
   ],
   "subs": [
    "Joel Phillips"
   ]
  },
  {
   "result": "home",
   "week": 7,
   "home": "Bounce Philly",
   "away": "ACE Moorestown",
   "time": "2026-10-07T19:30:00",
   "complete": true,
   "homePoints": 600,
   "awayPoints": 579,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Rachel Alfano",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Annemarie Mccartney",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Julia Sternberg",
      "Alex Boory"
     ],
     "a": [
      "Anita Buggins",
      "Hector Irizarry"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kathleen Dougherty",
      "Bruno Casino"
     ],
     "a": [
      "Jennifer Sanchez",
      "Jack Blumberg"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "Mark Kilimnik"
     ],
     "a": [
      "Stacy Walkowitz",
      "Manny Lai"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ],
     "a": [
      "Anita Buggins",
      "Jennifer Sanchez"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Julia Sternberg",
      "Kathleen Dougherty"
     ],
     "a": [
      "Annemarie Mccartney",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Bruno Casino",
      "William Hayes"
     ],
     "a": [
      "Manny Lai",
      "Garv Singhal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Dustin Rabinowitz",
      "Mark Kilimnik"
     ],
     "a": [
      "Hector Irizarry",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Alyssa Boyle",
      "William Hayes"
     ],
     "a": [
      "Brittany Hall",
      "Jack Blumberg"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "Alex Boory"
     ],
     "a": [
      "Anita Buggins",
      "Hector Irizarry"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rachel Alfano",
      "Mark Kilimnik"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Manny Lai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Julia Sternberg",
      "Bruno Casino"
     ],
     "a": [
      "Annemarie Mccartney",
      "Garv Singhal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Charlotte Healey",
      "Rachel Alfano"
     ],
     "a": [
      "Jennifer Sanchez",
      "Stacy Walkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Alyssa Boyle",
      "Kathleen Dougherty"
     ],
     "a": [
      "Annemarie Mccartney",
      "Brittany Hall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "William Hayes",
      "Mark Kilimnik"
     ],
     "a": [
      "Garv Singhal",
      "Hector Irizarry"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Alex Boory",
      "Bruno Casino"
     ],
     "a": [
      "Manny Lai",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Julia Sternberg",
      "Mark Kilimnik"
     ],
     "a": [
      "Stacy Walkowitz",
      "Jack Blumberg"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 16,
     "h": [
      "Kathleen Dougherty",
      "Alex Boory"
     ],
     "a": [
      "Brittany Hall",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "William Hayes"
     ],
     "a": [
      "Jennifer Sanchez",
      "Hector Irizarry"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Alyssa Boyle",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Garv Singhal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Julia Sternberg",
      "Kathleen Dougherty"
     ],
     "a": [
      "Stacy Walkowitz",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ],
     "a": [
      "Anita Buggins",
      "Annemarie Mccartney"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Bruno Casino",
      "Alex Boory"
     ],
     "a": [
      "Manny Lai",
      "Jack Blumberg"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Mark Kilimnik",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Garv Singhal",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Alyssa Boyle",
      "Bruno Casino"
     ],
     "a": [
      "Anita Buggins",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Kathleen Dougherty",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Stacy Walkowitz",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "William Hayes"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Jack Blumberg"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rachel Alfano",
      "Alex Boory"
     ],
     "a": [
      "Brittany Hall",
      "Manny Lai"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Alyssa Boyle",
      "Kathleen Dougherty"
     ],
     "a": [
      "Anita Buggins",
      "Stacy Walkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Rachel Alfano",
      "Charlotte Healey"
     ],
     "a": [
      "Jennifer Sanchez",
      "Brittany Hall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Dustin Rabinowitz",
      "William Hayes"
     ],
     "a": [
      "Manny Lai",
      "Jack Blumberg"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Mark Kilimnik",
      "Bruno Casino"
     ],
     "a": [
      "Nathan Law",
      "Garv Singhal"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 7,
   "home": "Pickle House",
   "away": "Flemington",
   "time": "2026-10-07T19:30:00",
   "complete": true,
   "homePoints": 639,
   "awayPoints": 604,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Yoyo Shen",
      "Michael Li"
     ],
     "a": [
      "Suzi Battison",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Emily Babinsky",
      "Zach Hollmann"
     ],
     "a": [
      "Melissa Dardani",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Dipen Bhatt"
     ],
     "a": [
      "Susan Ackley",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Taylor Hartman",
      "Chris Damato"
     ],
     "a": [
      "Aimee Castellano",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "a": [
      "Suzi Battison",
      "Melissa Dardani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Yoyo Shen",
      "Emily Babinsky"
     ],
     "a": [
      "Susan Ackley",
      "Aimee Castellano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Dipen Bhatt",
      "Michael Li"
     ],
     "a": [
      "Ross Switkes",
      "Patrick Ryan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Mickey Cook",
      "Zach Hollmann"
     ],
     "a": [
      "Thomas Connolly",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Suzi Battison",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Taylor Hartman",
      "Zach Hollmann"
     ],
     "a": [
      "Melissa Dardani",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Yoyo Shen",
      "Michael Li"
     ],
     "a": [
      "Susan Ackley",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Mickey Cook"
     ],
     "a": [
      "Aimee Castellano",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "a": [
      "Suzi Battison",
      "Melissa Dardani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Yoyo Shen",
      "Emily Babinsky"
     ],
     "a": [
      "Susan Ackley",
      "Aimee Castellano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Dipen Bhatt",
      "Chris Damato"
     ],
     "a": [
      "Ross Switkes",
      "Robbie Oddy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Michael Li",
      "Zach Hollmann"
     ],
     "a": [
      "Patrick Ryan",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Taylor Hartman",
      "Chris Damato"
     ],
     "a": [
      "Suzi Battison",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Dipen Bhatt"
     ],
     "a": [
      "Melissa Dardani",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Lissa Eagles",
      "Mickey Cook"
     ],
     "a": [
      "Susan Ackley",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Zach Hollmann"
     ],
     "a": [
      "Aimee Castellano",
      "Robbie Oddy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Lissa Eagles"
     ],
     "a": [
      "Suzi Battison",
      "Susan Ackley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Taylor Hartman",
      "Emily Babinsky"
     ],
     "a": [
      "Melissa Dardani",
      "Aimee Castellano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Dipen Bhatt",
      "Chris Damato"
     ],
     "a": [
      "Ross Switkes",
      "Thomas Connolly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Michael Li",
      "Zach Hollmann"
     ],
     "a": [
      "Patrick Ryan",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Emily Babinsky",
      "Mickey Cook"
     ],
     "a": [
      "Suzi Battison",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Chris Damato"
     ],
     "a": [
      "Melissa Dardani",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Lissa Eagles",
      "Zach Hollmann"
     ],
     "a": [
      "Susan Ackley",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Taylor Hartman",
      "Michael Li"
     ],
     "a": [
      "Aimee Castellano",
      "Ross Switkes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Taylor Hartman",
      "Yoyo Shen"
     ],
     "a": [
      "Suzi Battison",
      "Aimee Castellano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Lissa Eagles"
     ],
     "a": [
      "Susan Ackley",
      "Melissa Dardani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Michael Li",
      "Chris Damato"
     ],
     "a": [
      "Ross Switkes",
      "Patrick Ryan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Zach Hollmann",
      "Mickey Cook"
     ],
     "a": [
      "Thomas Connolly",
      "Robbie Oddy"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 7,
   "home": "ACE Moorestown",
   "away": "Bounce Philly",
   "time": "2026-10-08T19:30:00",
   "complete": true,
   "homePoints": 599,
   "awayPoints": 622,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Annemarie Mccartney",
      "Manny Lai"
     ],
     "a": [
      "Alex Abad",
      "Alex Mihalca"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Kristen Clemmer",
      "Hector Irizarry"
     ],
     "a": [
      "Alyssa Boyle",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Jase Volz"
     ],
     "a": [
      "Rachel Alfano",
      "Brandyn Schuchart"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Damien Stahl"
     ],
     "a": [
      "Elysia Price",
      "Alexander Tong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Kristen Clemmer"
     ],
     "a": [
      "Alyssa Boyle",
      "Alex Abad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Jennifer Sanchez",
      "Krysti Maronski-Neufeldt"
     ],
     "a": [
      "Rachel Alfano",
      "Elysia Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Manny Lai",
      "Damien Stahl"
     ],
     "a": [
      "Brandyn Schuchart",
      "Alex Mihalca"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Hector Irizarry",
      "Jase Volz"
     ],
     "a": [
      "Alexander Tong",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Hector Irizarry"
     ],
     "a": [
      "Elysia Price",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Annemarie Mccartney",
      "Jase Volz"
     ],
     "a": [
      "Rachel Alfano",
      "Alex Mihalca"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jennifer Sanchez",
      "Damien Stahl"
     ],
     "a": [
      "Alyssa Boyle",
      "Brandyn Schuchart"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kristen Clemmer",
      "Manny Lai"
     ],
     "a": [
      "Alex Abad",
      "Alexander Tong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kristen Clemmer",
      "Shelah Wallace"
     ],
     "a": [
      "Alyssa Boyle",
      "Alex Abad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Annemarie Mccartney"
     ],
     "a": [
      "Rachel Alfano",
      "Elysia Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Hector Irizarry",
      "Damien Stahl"
     ],
     "a": [
      "Brandyn Schuchart",
      "Alex Mihalca"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Manny Lai",
      "Ben Mead"
     ],
     "a": [
      "Alexander Tong",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Ben Mead"
     ],
     "a": [
      "Alyssa Boyle",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jennifer Sanchez",
      "Hector Irizarry"
     ],
     "a": [
      "Alex Abad",
      "Alex Mihalca"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kristen Clemmer",
      "Jase Volz"
     ],
     "a": [
      "Elysia Price",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Annemarie Mccartney",
      "Damien Stahl"
     ],
     "a": [
      "Rachel Alfano",
      "Brandyn Schuchart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Shelah Wallace",
      "Jennifer Sanchez"
     ],
     "a": [
      "Alex Abad",
      "Elysia Price"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kristen Clemmer",
      "Krysti Maronski-Neufeldt"
     ],
     "a": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Ben Mead",
      "Jase Volz"
     ],
     "a": [
      "Alex Mihalca",
      "Alexander Tong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Manny Lai",
      "Hector Irizarry"
     ],
     "a": [
      "William Hayes",
      "Brandyn Schuchart"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kristen Clemmer",
      "Ben Mead"
     ],
     "a": [
      "Alex Abad",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jennifer Sanchez",
      "Damien Stahl"
     ],
     "a": [
      "Alyssa Boyle",
      "Brandyn Schuchart"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Manny Lai"
     ],
     "a": [
      "Elysia Price",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Jase Volz"
     ],
     "a": [
      "Rachel Alfano",
      "Alex Mihalca"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kristen Clemmer",
      "Krysti Maronski-Neufeldt"
     ],
     "a": [
      "Alex Abad",
      "Elysia Price"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Annemarie Mccartney"
     ],
     "a": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Manny Lai",
      "Damien Stahl"
     ],
     "a": [
      "Alex Mihalca",
      "Alexander Tong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Ben Mead",
      "Jase Volz"
     ],
     "a": [
      "Brandyn Schuchart",
      "William Hayes"
     ]
    }
   ],
   "subs": [
    "Alex Mihalca",
    "Jase Volz",
    "Kristen Clemmer",
    "Brandyn Schuchart"
   ]
  },
  {
   "result": "home",
   "week": 8,
   "home": "Monroe",
   "away": "Home Court",
   "time": "2026-10-14T19:00:00",
   "complete": true,
   "homePoints": 653,
   "awayPoints": 590,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Ruhi Shah",
      "Maanav Shah"
     ],
     "a": [
      "Kara Infante",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Amalia Ditrapani",
      "Shreyas Pani"
     ],
     "a": [
      "Aurora Lewis",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Amanda Kahriman",
      "Ali Husain"
     ],
     "a": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Morgan Fishman",
      "Anthony Ursino"
     ],
     "a": [
      "Kathy Behrmann",
      "Hany Ibrahim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ruhi Shah",
      "Sophia Kaufmann"
     ],
     "a": [
      "Kara Infante",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ],
     "a": [
      "Aurora Lewis",
      "Kathy Behrmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Maanav Shah",
      "Anthony Ursino"
     ],
     "a": [
      "Austin Williams",
      "Elliot Stevens"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Eric Lin",
      "Shreyas Pani"
     ],
     "a": [
      "Aidan Jackson",
      "Hany Ibrahim"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Ruhi Shah",
      "Maanav Shah"
     ],
     "a": [
      "Kara Infante",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Morgan Fishman",
      "Ali Husain"
     ],
     "a": [
      "Aurora Lewis",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Amanda Kahriman",
      "Eric Lin"
     ],
     "a": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Sophia Kaufmann",
      "Shreyas Pani"
     ],
     "a": [
      "Kathy Behrmann",
      "Hany Ibrahim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ruhi Shah",
      "Amalia Ditrapani"
     ],
     "a": [
      "Kara Infante",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Morgan Fishman",
      "Sophia Kaufmann"
     ],
     "a": [
      "Aurora Lewis",
      "Kathy Behrmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Maanav Shah",
      "Ali Husain"
     ],
     "a": [
      "Aidan Jackson",
      "Ken Velarde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Eric Lin",
      "Anthony Ursino"
     ],
     "a": [
      "Elliot Stevens",
      "Hany Ibrahim"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ruhi Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Kathy Behrmann",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Amalia Ditrapani",
      "Maanav Shah"
     ],
     "a": [
      "Kara Infante",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sophia Kaufmann",
      "Eric Lin"
     ],
     "a": [
      "Ariana Rizvani",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Amanda Kahriman",
      "Anthony Ursino"
     ],
     "a": [
      "Aurora Lewis",
      "Hany Ibrahim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ],
     "a": [
      "Kara Infante",
      "Aurora Lewis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Morgan Fishman"
     ],
     "a": [
      "Ariana Rizvani",
      "Kathy Behrmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Maanav Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Austin Williams",
      "Ken Velarde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Ali Husain",
      "Anthony Ursino"
     ],
     "a": [
      "Aidan Jackson",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ruhi Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Ariana Rizvani",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sophia Kaufmann",
      "Maanav Shah"
     ],
     "a": [
      "Kara Infante",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Morgan Fishman",
      "Eric Lin"
     ],
     "a": [
      "Aurora Lewis",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Amalia Ditrapani",
      "Ali Husain"
     ],
     "a": [
      "Kathy Behrmann",
      "Elliot Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 31,
     "as": 29,
     "h": [
      "Ruhi Shah",
      "Amanda Kahriman"
     ],
     "a": [
      "Kara Infante",
      "Aurora Lewis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Morgan Fishman",
      "Sophia Kaufmann"
     ],
     "a": [
      "Ariana Rizvani",
      "Kathy Behrmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Shreyas Pani",
      "Ali Husain"
     ],
     "a": [
      "Austin Williams",
      "Ken Velarde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Eric Lin",
      "Anthony Ursino"
     ],
     "a": [
      "Aidan Jackson",
      "Elliot Stevens"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 8,
   "home": "Flemington",
   "away": "Jersey Pickleball Club",
   "time": "2026-10-14T19:00:00",
   "complete": true,
   "homePoints": 639,
   "awayPoints": 546,
   "homeGW": 26,
   "awayGW": 6,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Melissa Dardani",
      "Thomas Connolly"
     ],
     "a": [
      "Joey Angelson",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Aimee Castellano",
      "Ross Switkes"
     ],
     "a": [
      "Eva Danieli",
      "Sebastian Ferrer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ],
     "a": [
      "Natasha De Carvalho",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Christine Ferraez",
      "Robbie Oddy"
     ],
     "a": [
      "Sarah Nazario",
      "Tom Laiso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Christine Ferraez",
      "Aimee Castellano"
     ],
     "a": [
      "Joey Angelson",
      "Natasha De Carvalho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ],
     "a": [
      "Eva Danieli",
      "Sarah Nazario"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Robbie Oddy",
      "Thomas Connolly"
     ],
     "a": [
      "Sebastian Ferrer",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Ross Switkes",
      "Patrick Ryan"
     ],
     "a": [
      "Tom Laiso",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Aimee Castellano",
      "Ross Switkes"
     ],
     "a": [
      "Joey Angelson",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ],
     "a": [
      "Eva Danieli",
      "Sebastian Ferrer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Melissa Dardani",
      "Thomas Connolly"
     ],
     "a": [
      "Natasha De Carvalho",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Christine Ferraez",
      "Robbie Oddy"
     ],
     "a": [
      "Sarah Nazario",
      "Tom Laiso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ],
     "a": [
      "Joey Angelson",
      "Natasha De Carvalho"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Aimee Castellano",
      "Christine Ferraez"
     ],
     "a": [
      "Eva Danieli",
      "Sarah Nazario"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Thomas Connolly",
      "Patrick Ryan"
     ],
     "a": [
      "Sebastian Ferrer",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Robbie Oddy",
      "Ross Switkes"
     ],
     "a": [
      "Tom Laiso",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Melissa Dardani",
      "Robbie Oddy"
     ],
     "a": [
      "Joey Angelson",
      "Sebastian Ferrer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kelly Arvidson",
      "Thomas Connolly"
     ],
     "a": [
      "Eva Danieli",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Aimee Castellano",
      "Ross Switkes"
     ],
     "a": [
      "Natasha De Carvalho",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Christine Ferraez",
      "Patrick Ryan"
     ],
     "a": [
      "Sarah Nazario",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Melissa Dardani",
      "Aimee Castellano"
     ],
     "a": [
      "Joey Angelson",
      "Eva Danieli"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Christine Ferraez",
      "Kelly Arvidson"
     ],
     "a": [
      "Natasha De Carvalho",
      "Sarah Nazario"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ross Switkes",
      "Thomas Connolly"
     ],
     "a": [
      "Sebastian Ferrer",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Patrick Ryan",
      "Robbie Oddy"
     ],
     "a": [
      "Kevin Wysoczynski",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Melissa Dardani",
      "Ross Switkes"
     ],
     "a": [
      "Joey Angelson",
      "Sebastian Ferrer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Aimee Castellano",
      "Thomas Connolly"
     ],
     "a": [
      "Eva Danieli",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kelly Arvidson",
      "Robbie Oddy"
     ],
     "a": [
      "Natasha De Carvalho",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Christine Ferraez",
      "Patrick Ryan"
     ],
     "a": [
      "Sarah Nazario",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Melissa Dardani",
      "Aimee Castellano"
     ],
     "a": [
      "Joey Angelson",
      "Eva Danieli"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Christine Ferraez",
      "Kelly Arvidson"
     ],
     "a": [
      "Natasha De Carvalho",
      "Sarah Nazario"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ross Switkes",
      "Patrick Ryan"
     ],
     "a": [
      "Sebastian Ferrer",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Robbie Oddy",
      "Thomas Connolly"
     ],
     "a": [
      "Tom Laiso",
      "Kevin Wysoczynski"
     ]
    }
   ],
   "subs": [
    "Natasha De Carvalho",
    "Sarah Nazario"
   ]
  },
  {
   "result": "away",
   "week": 8,
   "home": "ACE Moorestown",
   "away": "Bounce Malvern",
   "time": "2026-10-14T19:30:00",
   "complete": true,
   "homePoints": 623,
   "awayPoints": 625,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Annemarie Mccartney",
      "Nathan Law"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Anita Buggins",
      "Hector Irizarry"
     ],
     "a": [
      "Scotland Reynolds",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Shelah Wallace",
      "Ben Mead"
     ],
     "a": [
      "Teresa Wang",
      "Justin Bautista"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Stacy Walkowitz",
      "Charles Neufeldt"
     ],
     "a": [
      "Nam Barsh",
      "Zyril Carilo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Annemarie Mccartney"
     ],
     "a": [
      "Yuki Kim",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anita Buggins",
      "Shelah Wallace"
     ],
     "a": [
      "Teresa Wang",
      "Harriet Levin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Nathan Law",
      "Manny Lai"
     ],
     "a": [
      "Nick Meale",
      "Lou Frignito"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ben Mead",
      "Hector Irizarry"
     ],
     "a": [
      "Justin Bautista",
      "Zyril Carilo"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Stacy Walkowitz",
      "Damien Stahl"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Anita Buggins",
      "Hector Irizarry"
     ],
     "a": [
      "Teresa Wang",
      "Justin Bautista"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Charles Neufeldt"
     ],
     "a": [
      "Scotland Reynolds",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Annemarie Mccartney",
      "Manny Lai"
     ],
     "a": [
      "Nam Barsh",
      "Zyril Carilo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Stacy Walkowitz",
      "Krysti Maronski-Neufeldt"
     ],
     "a": [
      "Yuki Kim",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Shelah Wallace",
      "Annemarie Mccartney"
     ],
     "a": [
      "Teresa Wang",
      "Harriet Levin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Hector Irizarry",
      "Nathan Law"
     ],
     "a": [
      "Nick Meale",
      "Lou Frignito"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Manny Lai",
      "Damien Stahl"
     ],
     "a": [
      "Justin Bautista",
      "Zyril Carilo"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Stacy Walkowitz",
      "Damien Stahl"
     ],
     "a": [
      "Yuki Kim",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Charles Neufeldt"
     ],
     "a": [
      "Scotland Reynolds",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Annemarie Mccartney",
      "Hector Irizarry"
     ],
     "a": [
      "Harriet Levin",
      "Zyril Carilo"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Shelah Wallace",
      "Ben Mead"
     ],
     "a": [
      "Nam Barsh",
      "Justin Bautista"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Krysti Maronski-Neufeldt"
     ],
     "a": [
      "Yuki Kim",
      "Teresa Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anita Buggins",
      "Stacy Walkowitz"
     ],
     "a": [
      "Harriet Levin",
      "Nam Barsh"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ben Mead",
      "Damien Stahl"
     ],
     "a": [
      "Lou Frignito",
      "Zyril Carilo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Manny Lai",
      "Hector Irizarry"
     ],
     "a": [
      "Nick Meale",
      "Justin Bautista"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Shelah Wallace",
      "Charles Neufeldt"
     ],
     "a": [
      "Yuki Kim",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Stacy Walkowitz",
      "Nathan Law"
     ],
     "a": [
      "Scotland Reynolds",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Anita Buggins",
      "Ben Mead"
     ],
     "a": [
      "Harriet Levin",
      "Zyril Carilo"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Krysti Maronski-Neufeldt",
      "Manny Lai"
     ],
     "a": [
      "Nam Barsh",
      "Justin Bautista"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Anita Buggins",
      "Shelah Wallace"
     ],
     "a": [
      "Teresa Wang",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Annemarie Mccartney",
      "Stacy Walkowitz"
     ],
     "a": [
      "Harriet Levin",
      "Nam Barsh"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Ben Mead",
      "Damien Stahl"
     ],
     "a": [
      "Nick Meale",
      "Zyril Carilo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Nathan Law",
      "Manny Lai"
     ],
     "a": [
      "Lou Frignito",
      "Justin Bautista"
     ]
    }
   ],
   "subs": [
    "Justin Bautista",
    "Charles Neufeldt"
   ]
  },
  {
   "result": "home",
   "week": 8,
   "home": "Bounce Philly",
   "away": "Dill Dinkers Hatboro Aces",
   "time": "2026-10-14T19:30:00",
   "complete": true,
   "homePoints": 682,
   "awayPoints": 493,
   "homeGW": 30,
   "awayGW": 2,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Elysia Price",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Sarah Ross",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Alyssa Boyle",
      "William Hayes"
     ],
     "a": [
      "Julia Plein",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Alex Abad",
      "Ashwin Korde"
     ],
     "a": [
      "Erika Richards",
      "Robert Schimony"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Rachel Alfano",
      "Alex Boory"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Ryan Rosen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rachel Alfano",
      "Elysia Price"
     ],
     "a": [
      "Sarah Ross",
      "Erika Richards"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Alyssa Boyle",
      "Alex Abad"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Julia Plein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Bruno Casino",
      "Alex Boory"
     ],
     "a": [
      "Ryan Rosen",
      "Robert Schimony"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Dustin Rabinowitz",
      "Ashwin Korde"
     ],
     "a": [
      "Anushk Gupta",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Alex Abad",
      "Alex Boory"
     ],
     "a": [
      "Erika Richards",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Elysia Price",
      "Bruno Casino"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Robert Schimony"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Alyssa Boyle",
      "William Hayes"
     ],
     "a": [
      "Sarah Ross",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Rachel Alfano",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Julia Plein",
      "Anushk Gupta"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Rachel Alfano",
      "Elysia Price"
     ],
     "a": [
      "Julia Plein",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Alyssa Boyle",
      "Alex Abad"
     ],
     "a": [
      "Erika Richards",
      "Sarah Ross"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Bruno Casino",
      "William Hayes"
     ],
     "a": [
      "Anushk Gupta",
      "Ryan Rosen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Dustin Rabinowitz",
      "Alex Boory"
     ],
     "a": [
      "William Lee",
      "Robert Schimony"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Alyssa Boyle",
      "Bruno Casino"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Robert Schimony"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Rachel Alfano",
      "Alex Boory"
     ],
     "a": [
      "Sarah Ross",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Elysia Price",
      "William Hayes"
     ],
     "a": [
      "Julia Plein",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Alex Abad",
      "Ashwin Korde"
     ],
     "a": [
      "Erika Richards",
      "William Lee"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Elysia Price",
      "Alex Abad"
     ],
     "a": [
      "Sarah Ross",
      "Julia Plein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Rachel Alfano",
      "Alyssa Boyle"
     ],
     "a": [
      "Erika Richards",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Dustin Rabinowitz",
      "Ashwin Korde"
     ],
     "a": [
      "Robert Schimony",
      "William Lee"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Bruno Casino",
      "William Hayes"
     ],
     "a": [
      "Ryan Rosen",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Alyssa Boyle",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Erika Richards",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Alex Abad",
      "Alex Boory"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Elysia Price",
      "William Hayes"
     ],
     "a": [
      "Sarah Ross",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Rachel Alfano",
      "Bruno Casino"
     ],
     "a": [
      "Julia Plein",
      "Robert Schimony"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Elysia Price",
      "Alex Abad"
     ],
     "a": [
      "Erika Richards",
      "Julia Plein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ],
     "a": [
      "Sarah Ross",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Dustin Rabinowitz",
      "William Hayes"
     ],
     "a": [
      "Anushk Gupta",
      "Robert Schimony"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Bruno Casino",
      "Ashwin Korde"
     ],
     "a": [
      "Ryan Rosen",
      "William Lee"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 8,
   "home": "Dill Dinkers Hatboro The Factory",
   "away": "Jersey Devil",
   "time": "2026-10-14T19:30:00",
   "complete": true,
   "homePoints": 636,
   "awayPoints": 599,
   "homeGW": 14,
   "awayGW": 18,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Hannah Nussbaum",
      "Dylan Ashbach"
     ],
     "a": [
      "Arianna Haresign",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kaylyn Swankoski",
      "Varun Prakash"
     ],
     "a": [
      "Michaela Pierznik",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Cristi Landrigan",
      "Kenoa Tio"
     ],
     "a": [
      "Maeve Mcgowan",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Allison Tarnoff",
      "Clayton Schmucker"
     ],
     "a": [
      "Lauren Mercado",
      "Johny Mario"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Cristi Landrigan",
      "Hannah Nussbaum"
     ],
     "a": [
      "Arianna Haresign",
      "Rachel Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Rayna Baizman",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Michaela Pierznik",
      "Lauren Mercado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kenoa Tio",
      "Clayton Schmucker"
     ],
     "a": [
      "Zach Bowe",
      "Matthew Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Dylan Ashbach",
      "Steven Fernandez"
     ],
     "a": [
      "Tyler Arsenault",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rayna Baizman",
      "Varun Prakash"
     ],
     "a": [
      "Rachel Berger",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Cristi Landrigan",
      "Kenoa Tio"
     ],
     "a": [
      "Maeve Mcgowan",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Allison Tarnoff",
      "Steven Fernandez"
     ],
     "a": [
      "Michaela Pierznik",
      "Johny Mario"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Hannah Nussbaum",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Arianna Haresign",
      "Maeve Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Rayna Baizman",
      "Cristi Landrigan"
     ],
     "a": [
      "Rachel Berger",
      "Lauren Mercado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Varun Prakash",
      "Dylan Ashbach"
     ],
     "a": [
      "Zach Bowe",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Clayton Schmucker",
      "Kenoa Tio"
     ],
     "a": [
      "Matthew Chen",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Cristi Landrigan",
      "Clayton Schmucker"
     ],
     "a": [
      "Arianna Haresign",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Maeve Mcgowan",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rayna Baizman",
      "Steven Fernandez"
     ],
     "a": [
      "Michaela Pierznik",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Allison Tarnoff",
      "Varun Prakash"
     ],
     "a": [
      "Rachel Berger",
      "Matthew Matro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Hannah Nussbaum",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Rachel Berger",
      "Michaela Pierznik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Allison Tarnoff",
      "Cristi Landrigan"
     ],
     "a": [
      "Maeve Mcgowan",
      "Lauren Mercado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Varun Prakash",
      "Kenoa Tio"
     ],
     "a": [
      "Matthew Chen",
      "Zach Bowe"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Clayton Schmucker",
      "Steven Fernandez"
     ],
     "a": [
      "Tyler Arsenault",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Hannah Nussbaum",
      "Dylan Ashbach"
     ],
     "a": [
      "Arianna Haresign",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Kaylyn Swankoski",
      "Varun Prakash"
     ],
     "a": [
      "Michaela Pierznik",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Allison Tarnoff",
      "Steven Fernandez"
     ],
     "a": [
      "Maeve Mcgowan",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Rayna Baizman",
      "Clayton Schmucker"
     ],
     "a": [
      "Lauren Mercado",
      "Matthew Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rayna Baizman",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Arianna Haresign",
      "Maeve Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Hannah Nussbaum",
      "Allison Tarnoff"
     ],
     "a": [
      "Michaela Pierznik",
      "Rachel Berger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Dylan Ashbach",
      "Steven Fernandez"
     ],
     "a": [
      "Tyler Arsenault",
      "Zach Bowe"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Varun Prakash",
      "Kenoa Tio"
     ],
     "a": [
      "Matthew Chen",
      "Johny Mario"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 8,
   "home": "Pickle House",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-10-14T19:30:00",
   "complete": true,
   "homePoints": 620,
   "awayPoints": 559,
   "homeGW": 23,
   "awayGW": 9,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Mickey Cook"
     ],
     "a": [
      "Meghan Mediratta",
      "Andrew Nguyen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Yoyo Shen",
      "Michael Li"
     ],
     "a": [
      "Jenna Irwin",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Gissel Escalante",
      "James Cannizzaro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Taylor Hartman",
      "Nick Dehmer"
     ],
     "a": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Kerrin Maurer"
     ],
     "a": [
      "Gissel Escalante",
      "Meghan Mediratta"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Emily Babinsky"
     ],
     "a": [
      "Anisha Malhotra",
      "Jenna Irwin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Nick Dehmer",
      "Michael Li"
     ],
     "a": [
      "Andrew Nguyen",
      "Sidd Pathare"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Zach Hollmann",
      "Mickey Cook"
     ],
     "a": [
      "Camrin Cronheim",
      "James Cannizzaro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Emily Babinsky",
      "Zach Hollmann"
     ],
     "a": [
      "Meghan Mediratta",
      "Andrew Nguyen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Kerrin Maurer",
      "Michael Li"
     ],
     "a": [
      "Jenna Irwin",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lissa Eagles",
      "Mickey Cook"
     ],
     "a": [
      "Gissel Escalante",
      "James Cannizzaro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Taylor Hartman",
      "Nick Dehmer"
     ],
     "a": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Yoyo Shen"
     ],
     "a": [
      "Gissel Escalante",
      "Jenna Irwin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Kerrin Maurer"
     ],
     "a": [
      "Anisha Malhotra",
      "Meghan Mediratta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Nick Dehmer",
      "Michael Li"
     ],
     "a": [
      "Andrew Nguyen",
      "Sidd Pathare"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Zach Hollmann",
      "Chris Damato"
     ],
     "a": [
      "Camrin Cronheim",
      "James Cannizzaro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kerrin Maurer",
      "Nick Dehmer"
     ],
     "a": [
      "Anisha Malhotra",
      "Andrew Nguyen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Lissa Eagles",
      "Mickey Cook"
     ],
     "a": [
      "Meghan Mediratta",
      "James Cannizzaro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Emily Babinsky",
      "Chris Damato"
     ],
     "a": [
      "Jenna Irwin",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Yoyo Shen",
      "Zach Hollmann"
     ],
     "a": [
      "Gissel Escalante",
      "Sidd Pathare"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Taylor Hartman"
     ],
     "a": [
      "Meghan Mediratta",
      "Jenna Irwin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Kerrin Maurer",
      "Emily Babinsky"
     ],
     "a": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Nick Dehmer",
      "Mickey Cook"
     ],
     "a": [
      "Andrew Nguyen",
      "James Cannizzaro"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Michael Li",
      "Chris Damato"
     ],
     "a": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Meghan Mediratta",
      "James Cannizzaro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kerrin Maurer",
      "Nick Dehmer"
     ],
     "a": [
      "Anisha Malhotra",
      "Andrew Nguyen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Yoyo Shen",
      "Michael Li"
     ],
     "a": [
      "Jenna Irwin",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Taylor Hartman",
      "Zach Hollmann"
     ],
     "a": [
      "Gissel Escalante",
      "Sidd Pathare"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Taylor Hartman"
     ],
     "a": [
      "Meghan Mediratta",
      "Jenna Irwin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Kerrin Maurer",
      "Emily Babinsky"
     ],
     "a": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Nick Dehmer",
      "Zach Hollmann"
     ],
     "a": [
      "Andrew Nguyen",
      "James Cannizzaro"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Chris Damato",
      "Michael Li"
     ],
     "a": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ]
    }
   ],
   "subs": [
    "Andrew Nguyen"
   ]
  },
  {
   "result": "home",
   "week": 9,
   "home": "Monroe",
   "away": "Jersey Pickleball Club",
   "time": "2026-10-21T19:00:00",
   "complete": true,
   "homePoints": 685,
   "awayPoints": 526,
   "homeGW": 29,
   "awayGW": 3,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ruhi Shah",
      "Dilan Shah"
     ],
     "a": [
      "Joey Angelson",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sophia Kaufmann",
      "Maanav Shah"
     ],
     "a": [
      "Catherine Stewart",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Amalia Ditrapani",
      "Shreyas Pani"
     ],
     "a": [
      "Margaret Robb",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Sara Synn",
      "Ali Husain"
     ],
     "a": [
      "Adrienne Butrymowicz",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sophia Kaufmann",
      "Ruhi Shah"
     ],
     "a": [
      "Catherine Stewart",
      "Joey Angelson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ],
     "a": [
      "Danielle Mironova",
      "Margaret Robb"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Eric Lin",
      "Shreyas Pani"
     ],
     "a": [
      "Matt Schall",
      "Tom Laiso"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Maanav Shah",
      "Dilan Shah"
     ],
     "a": [
      "Simon Rosenwasser",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Amanda Kahriman",
      "Maanav Shah"
     ],
     "a": [
      "Catherine Stewart",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Ruhi Shah",
      "Eric Lin"
     ],
     "a": [
      "Joey Angelson",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Sara Synn",
      "Shreyas Pani"
     ],
     "a": [
      "Danielle Mironova",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Amalia Ditrapani",
      "Ali Husain"
     ],
     "a": [
      "Adrienne Butrymowicz",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ruhi Shah",
      "Sara Synn"
     ],
     "a": [
      "Joey Angelson",
      "Catherine Stewart"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Amanda Kahriman",
      "Sophia Kaufmann"
     ],
     "a": [
      "Adrienne Butrymowicz",
      "Margaret Robb"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ali Husain",
      "Eric Lin"
     ],
     "a": [
      "Kevin Wysoczynski",
      "Matt Schall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Maanav Shah",
      "Dilan Shah"
     ],
     "a": [
      "Tom Laiso",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Amalia Ditrapani",
      "Eric Lin"
     ],
     "a": [
      "Catherine Stewart",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Sophia Kaufmann",
      "Shreyas Pani"
     ],
     "a": [
      "Joey Angelson",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Ruhi Shah",
      "Dilan Shah"
     ],
     "a": [
      "Adrienne Butrymowicz",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Sara Synn",
      "Ali Husain"
     ],
     "a": [
      "Danielle Mironova",
      "Tom Laiso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ruhi Shah",
      "Amanda Kahriman"
     ],
     "a": [
      "Catherine Stewart",
      "Margaret Robb"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Sara Synn",
      "Amalia Ditrapani"
     ],
     "a": [
      "Adrienne Butrymowicz",
      "Danielle Mironova"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Ali Husain",
      "Maanav Shah"
     ],
     "a": [
      "Matt Schall",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Shreyas Pani",
      "Dilan Shah"
     ],
     "a": [
      "Kevin Wysoczynski",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ruhi Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Catherine Stewart",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Sophia Kaufmann",
      "Maanav Shah"
     ],
     "a": [
      "Joey Angelson",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Amanda Kahriman",
      "Ali Husain"
     ],
     "a": [
      "Danielle Mironova",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sara Synn",
      "Eric Lin"
     ],
     "a": [
      "Margaret Robb",
      "Simon Rosenwasser"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ruhi Shah",
      "Sophia Kaufmann"
     ],
     "a": [
      "Catherine Stewart",
      "Margaret Robb"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ],
     "a": [
      "Joey Angelson",
      "Adrienne Butrymowicz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Maanav Shah",
      "Shreyas Pani"
     ],
     "a": [
      "Matt Schall",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Eric Lin",
      "Dilan Shah"
     ],
     "a": [
      "Tom Laiso",
      "Simon Rosenwasser"
     ]
    }
   ],
   "subs": [
    "Danielle Mironova"
   ]
  },
  {
   "result": "away",
   "week": 9,
   "home": "Flemington",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-10-21T19:00:00",
   "complete": true,
   "homePoints": 520,
   "awayPoints": 550,
   "homeGW": 11,
   "awayGW": 17,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ],
     "a": [
      "Noelle Ramirez",
      "Kevin Sun"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Aimee Castellano",
      "Robbie Oddy"
     ],
     "a": [
      "Amy Yan",
      "Vivek Kumar"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Susan Ackley",
      "Ross Switkes"
     ],
     "a": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Layla Darian",
      "Thomas Connolly"
     ],
     "a": [
      "Ally Yan",
      "Sidd Pathare"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Layla Darian",
      "Susan Ackley"
     ],
     "a": [
      "Noelle Ramirez",
      "Amy Yan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Aimee Castellano",
      "Kelly Arvidson"
     ],
     "a": [
      "Anisha Malhotra",
      "Ally Yan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Robbie Oddy",
      "Thomas Connolly"
     ],
     "a": [
      "Vivek Kumar",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ross Switkes",
      "Patrick Ryan"
     ],
     "a": [
      "Kevin Sun",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Layla Darian",
      "Thomas Connolly"
     ],
     "a": [
      "Ally Yan",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Aimee Castellano",
      "Robbie Oddy"
     ],
     "a": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Susan Ackley",
      "Ross Switkes"
     ],
     "a": [
      "Noelle Ramirez",
      "Kevin Sun"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ],
     "a": [
      "Amy Yan",
      "Vivek Kumar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Layla Darian",
      "Susan Ackley"
     ],
     "a": [
      "Anisha Malhotra",
      "Ally Yan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Aimee Castellano",
      "Kelly Arvidson"
     ],
     "a": [
      "Noelle Ramirez",
      "Amy Yan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Patrick Ryan",
      "Thomas Connolly"
     ],
     "a": [
      "Sidd Pathare",
      "Kevin Sun"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ross Switkes",
      "Robbie Oddy"
     ],
     "a": [
      "Vivek Kumar",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Susan Ackley",
      "Patrick Ryan"
     ],
     "a": [
      "Noelle Ramirez",
      "Vivek Kumar"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Layla Darian",
      "Ross Switkes"
     ],
     "a": [
      "Anisha Malhotra",
      "Kevin Sun"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Aimee Castellano",
      "Thomas Connolly"
     ],
     "a": [
      "Amy Yan",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kelly Arvidson",
      "Robbie Oddy"
     ],
     "a": [
      "Ally Yan",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Layla Darian",
      "Kelly Arvidson"
     ],
     "a": [
      "Ally Yan",
      "Amy Yan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Aimee Castellano",
      "Susan Ackley"
     ],
     "a": [
      "Noelle Ramirez",
      "Anisha Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Patrick Ryan",
      "Robbie Oddy"
     ],
     "a": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Ross Switkes",
      "Thomas Connolly"
     ],
     "a": [
      "Vivek Kumar",
      "Kevin Sun"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Thomas Connolly"
     ],
     "a": [
      "Ally Yan",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Susan Ackley",
      "Patrick Ryan"
     ],
     "a": [
      "Amy Yan",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Layla Darian",
      "Robbie Oddy"
     ],
     "a": [
      "Anisha Malhotra",
      "Kevin Sun"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Aimee Castellano",
      "Ross Switkes"
     ],
     "a": [
      "Noelle Ramirez",
      "Vivek Kumar"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Layla Darian",
      "Kelly Arvidson"
     ],
     "a": [
      "Amy Yan",
      "Ally Yan"
     ]
    },
    {
     "t": "female",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Aimee Castellano",
      "Susan Ackley"
     ],
     "a": [
      "Noelle Ramirez",
      "Anisha Malhotra"
     ]
    },
    {
     "t": "male",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Ross Switkes",
      "Patrick Ryan"
     ],
     "a": [
      "Vivek Kumar",
      "Kevin Sun"
     ]
    },
    {
     "t": "male",
     "ns": 1,
     "hs": null,
     "as": null,
     "h": [
      "Robbie Oddy",
      "Thomas Connolly"
     ],
     "a": [
      "Sidd Pathare",
      "Camrin Cronheim"
     ]
    }
   ],
   "subs": [
    "Layla Darian",
    "Kevin Sun",
    "Vivek Kumar",
    "Noelle Ramirez"
   ]
  },
  {
   "result": "away",
   "week": 9,
   "home": "Dill Dinkers Hatboro Aces",
   "away": "Bounce Malvern",
   "time": "2026-10-21T19:30:00",
   "complete": true,
   "homePoints": 493,
   "awayPoints": 667,
   "homeGW": 6,
   "awayGW": 26,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "William Lee"
     ],
     "a": [
      "Yuki Kim",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Anushk Gupta"
     ],
     "a": [
      "Teresa Wang",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Helen Liu",
      "Ryan Rosen"
     ],
     "a": [
      "Nam Barsh",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Erika Richards",
      "Adam Beck"
     ],
     "a": [
      "Scotland Reynolds",
      "Nick Meale"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Helen Liu"
     ],
     "a": [
      "Yuki Kim",
      "Teresa Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sarah Ross",
      "Erika Richards"
     ],
     "a": [
      "Sarah Kline",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Adam Beck",
      "Ryan Rosen"
     ],
     "a": [
      "Nick Meale",
      "Chris Tabeling"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "William Lee"
     ],
     "a": [
      "Lou Frignito",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Alyssa Tartaglia",
      "William Lee"
     ],
     "a": [
      "Yuki Kim",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Erika Richards",
      "Adam Beck"
     ],
     "a": [
      "Teresa Wang",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Anushk Gupta"
     ],
     "a": [
      "Sarah Kline",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Ryan Rosen"
     ],
     "a": [
      "Nam Barsh",
      "Nick Meale"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Erika Richards",
      "Claudya Elefante"
     ],
     "a": [
      "Yuki Kim",
      "Teresa Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Helen Liu"
     ],
     "a": [
      "Sarah Kline",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "Ryan Rosen"
     ],
     "a": [
      "Nick Meale",
      "Chris Tabeling"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Adam Beck",
      "William Lee"
     ],
     "a": [
      "Lou Frignito",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Anushk Gupta"
     ],
     "a": [
      "Yuki Kim",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Helen Liu",
      "William Lee"
     ],
     "a": [
      "Teresa Wang",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Adam Beck"
     ],
     "a": [
      "Scotland Reynolds",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Ryan Rosen"
     ],
     "a": [
      "Nam Barsh",
      "Vince Ha"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Erika Richards",
      "Alyssa Tartaglia"
     ],
     "a": [
      "Teresa Wang",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sarah Ross",
      "Claudya Elefante"
     ],
     "a": [
      "Sarah Kline",
      "Nam Barsh"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Adam Beck",
      "William Lee"
     ],
     "a": [
      "Nick Meale",
      "Lou Frignito"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "Ryan Rosen"
     ],
     "a": [
      "Chris Tabeling",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Claudya Elefante",
      "Adam Beck"
     ],
     "a": [
      "Yuki Kim",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Helen Liu",
      "William Lee"
     ],
     "a": [
      "Scotland Reynolds",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sarah Ross",
      "Ryan Rosen"
     ],
     "a": [
      "Sarah Kline",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Erika Richards",
      "Anushk Gupta"
     ],
     "a": [
      "Nam Barsh",
      "Vince Ha"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Helen Liu"
     ],
     "a": [
      "Teresa Wang",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Alyssa Tartaglia"
     ],
     "a": [
      "Sarah Kline",
      "Nam Barsh"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "Adam Beck"
     ],
     "a": [
      "Nick Meale",
      "Vince Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ryan Rosen",
      "William Lee"
     ],
     "a": [
      "Lou Frignito",
      "Chris Tabeling"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 9,
   "home": "Dill Dinkers Hatboro The Factory",
   "away": "ACE Moorestown",
   "time": "2026-10-21T19:30:00",
   "complete": true,
   "homePoints": 619,
   "awayPoints": 607,
   "homeGW": 16,
   "awayGW": 16,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Kaylyn Swankoski",
      "Clayton Schmucker"
     ],
     "a": [
      "Stacy Walkowitz",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Hannah Nussbaum",
      "Dylan Ashbach"
     ],
     "a": [
      "Shelah Wallace",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Rayna Baizman",
      "Jonah Fliegelman"
     ],
     "a": [
      "Brittany Hall",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ],
     "a": [
      "Jennifer Sanchez",
      "Nathan Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Hannah Nussbaum",
      "Cristi Landrigan"
     ],
     "a": [
      "Stacy Walkowitz",
      "Shelah Wallace"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ],
     "a": [
      "Jennifer Sanchez",
      "Brittany Hall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Clayton Schmucker",
      "Jonah Fliegelman"
     ],
     "a": [
      "Ben Mead",
      "Damien Stahl"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Dylan Ashbach",
      "Joel Phillips"
     ],
     "a": [
      "Nathan Law",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Hannah Nussbaum",
      "Dylan Ashbach"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kaylyn Swankoski",
      "Clayton Schmucker"
     ],
     "a": [
      "Stacy Walkowitz",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Rayna Baizman",
      "Jonah Fliegelman"
     ],
     "a": [
      "Shelah Wallace",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ],
     "a": [
      "Brittany Hall",
      "Nathan Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Cristi Landrigan",
      "Hannah Nussbaum"
     ],
     "a": [
      "Stacy Walkowitz",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ],
     "a": [
      "Shelah Wallace",
      "Brittany Hall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Dylan Ashbach",
      "Conor Landrigan"
     ],
     "a": [
      "Nathan Law",
      "Garv Singhal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Clayton Schmucker",
      "Joel Phillips"
     ],
     "a": [
      "Ben Mead",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Hannah Nussbaum",
      "Jonah Fliegelman"
     ],
     "a": [
      "Stacy Walkowitz",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Cristi Landrigan",
      "Joel Phillips"
     ],
     "a": [
      "Shelah Wallace",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rayna Baizman",
      "Conor Landrigan"
     ],
     "a": [
      "Brittany Hall",
      "Nathan Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Cristi Landrigan",
      "Rayna Baizman"
     ],
     "a": [
      "Stacy Walkowitz",
      "Brittany Hall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Hannah Nussbaum",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Shelah Wallace",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jonah Fliegelman",
      "Joel Phillips"
     ],
     "a": [
      "Ben Mead",
      "Garv Singhal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Conor Landrigan",
      "Clayton Schmucker"
     ],
     "a": [
      "Nathan Law",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Hannah Nussbaum",
      "Jonah Fliegelman"
     ],
     "a": [
      "Stacy Walkowitz",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rayna Baizman",
      "Conor Landrigan"
     ],
     "a": [
      "Jennifer Sanchez",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Cristi Landrigan",
      "Joel Phillips"
     ],
     "a": [
      "Shelah Wallace",
      "Nathan Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Hannah Nussbaum",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Stacy Walkowitz",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 28,
     "h": [
      "Cristi Landrigan",
      "Rayna Baizman"
     ],
     "a": [
      "Shelah Wallace",
      "Jennifer Sanchez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Joel Phillips",
      "Clayton Schmucker"
     ],
     "a": [
      "Nathan Law",
      "Damien Stahl"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Dylan Ashbach",
      "Conor Landrigan"
     ],
     "a": [
      "Ben Mead",
      "Garv Singhal"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 9,
   "home": "Pickle House",
   "away": "Home Court",
   "time": "2026-10-21T19:30:00",
   "complete": true,
   "homePoints": 622,
   "awayPoints": 573,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Kara Infante",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Mickey Cook"
     ],
     "a": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Nick Dehmer"
     ],
     "a": [
      "Lynda Tomaru",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Lauren Mammano",
      "Zach Hollmann"
     ],
     "a": [
      "Aurora Lewis",
      "Elliot Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Lissa Eagles",
      "Yoyo Shen"
     ],
     "a": [
      "Kara Infante",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Taylor Hartman",
      "Emily Babinsky"
     ],
     "a": [
      "Aurora Lewis",
      "Sheila Siu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Chris Damato",
      "Dipen Bhatt"
     ],
     "a": [
      "Ken Velarde",
      "Aidan Jackson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Nick Dehmer",
      "Mickey Cook"
     ],
     "a": [
      "Austin Williams",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Lauren Mammano",
      "Zach Hollmann"
     ],
     "a": [
      "Kara Infante",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Emily Babinsky",
      "Mickey Cook"
     ],
     "a": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Taylor Hartman",
      "Chris Damato"
     ],
     "a": [
      "Sheila Siu",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Lissa Eagles",
      "Nick Dehmer"
     ],
     "a": [
      "Aurora Lewis",
      "Elliot Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Lauren Mammano",
      "Yoyo Shen"
     ],
     "a": [
      "Kara Infante",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Taylor Hartman",
      "Emily Babinsky"
     ],
     "a": [
      "Aurora Lewis",
      "Lynda Tomaru"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Nick Dehmer",
      "Zach Hollmann"
     ],
     "a": [
      "Ken Velarde",
      "Aidan Jackson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Chris Damato",
      "Dipen Bhatt"
     ],
     "a": [
      "Austin Williams",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Yoyo Shen",
      "Zach Hollmann"
     ],
     "a": [
      "Kara Infante",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Ariana Rizvani",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Taylor Hartman",
      "Dipen Bhatt"
     ],
     "a": [
      "Aurora Lewis",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Emily Babinsky",
      "Nick Dehmer"
     ],
     "a": [
      "Lynda Tomaru",
      "Elliot Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Lauren Mammano",
      "Yoyo Shen"
     ],
     "a": [
      "Kara Infante",
      "Aurora Lewis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "a": [
      "Sheila Siu",
      "Lynda Tomaru"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Chris Damato",
      "Zach Hollmann"
     ],
     "a": [
      "Aidan Jackson",
      "Elliot Stevens"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Mickey Cook",
      "Dipen Bhatt"
     ],
     "a": [
      "Austin Williams",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Dipen Bhatt"
     ],
     "a": [
      "Ariana Rizvani",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Lauren Mammano",
      "Nick Dehmer"
     ],
     "a": [
      "Aurora Lewis",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Emily Babinsky",
      "Zach Hollmann"
     ],
     "a": [
      "Lynda Tomaru",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Mickey Cook"
     ],
     "a": [
      "Sheila Siu",
      "Noah Goding"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Yoyo Shen",
      "Emily Babinsky"
     ],
     "a": [
      "Kara Infante",
      "Lynda Tomaru"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Taylor Hartman",
      "Lauren Mammano"
     ],
     "a": [
      "Sheila Siu",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Nick Dehmer",
      "Mickey Cook"
     ],
     "a": [
      "Aidan Jackson",
      "Elliot Stevens"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 27,
     "as": 29,
     "h": [
      "Zach Hollmann",
      "Dipen Bhatt"
     ],
     "a": [
      "Austin Williams",
      "Noah Goding"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 9,
   "home": "Jersey Devil",
   "away": "Bounce Philly",
   "time": "2026-10-21T19:30:00",
   "complete": true,
   "homePoints": 614,
   "awayPoints": 656,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rachel Berger",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Julia Sternberg",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ],
     "a": [
      "Alyssa Boyle",
      "Bruno Casino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Michaela Pierznik",
      "Johny Mario"
     ],
     "a": [
      "Elysia Price",
      "Jordan Denish"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Maeve Mcgowan",
      "Matthew Matro"
     ],
     "a": [
      "Alex Abad",
      "Alexander Tong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Arianna Haresign",
      "Maeve Mcgowan"
     ],
     "a": [
      "Alex Abad",
      "Charlotte Healey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Michelle Quach",
      "Michaela Pierznik"
     ],
     "a": [
      "Alyssa Boyle",
      "Elysia Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Matthew Matro",
      "Johny Mario"
     ],
     "a": [
      "Mark Kilimnik",
      "Jordan Denish"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Caleb Perry-Abner",
      "Tyler Arsenault"
     ],
     "a": [
      "Bruno Casino",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Maeve Mcgowan",
      "Matthew Matro"
     ],
     "a": [
      "Julia Sternberg",
      "Bruno Casino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Elysia Price",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ],
     "a": [
      "Alyssa Boyle",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Michaela Pierznik",
      "Johny Mario"
     ],
     "a": [
      "Alex Abad",
      "Jordan Denish"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Maeve Mcgowan",
      "Michaela Pierznik"
     ],
     "a": [
      "Alyssa Boyle",
      "Alex Abad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Arianna Haresign",
      "Michelle Quach"
     ],
     "a": [
      "Elysia Price",
      "Charlotte Healey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Johny Mario",
      "Tyler Arsenault"
     ],
     "a": [
      "Alexander Tong",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Matthew Matro",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Mark Kilimnik",
      "Bruno Casino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Johny Mario"
     ],
     "a": [
      "Julia Sternberg",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Michaela Pierznik",
      "Tyler Arsenault"
     ],
     "a": [
      "Alyssa Boyle",
      "Jordan Denish"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Michelle Quach",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Charlotte Healey",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Arianna Haresign",
      "Matthew Matro"
     ],
     "a": [
      "Elysia Price",
      "Bruno Casino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Michaela Pierznik",
      "Maeve Mcgowan"
     ],
     "a": [
      "Alyssa Boyle",
      "Alex Abad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Michelle Quach",
      "Rachel Berger"
     ],
     "a": [
      "Charlotte Healey",
      "Julia Sternberg"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Johny Mario",
      "Matthew Matro"
     ],
     "a": [
      "Jordan Denish",
      "Alexander Tong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Tyler Arsenault",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Bruno Casino",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Rachel Berger",
      "Johny Mario"
     ],
     "a": [
      "Julia Sternberg",
      "Bruno Casino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Arianna Haresign",
      "Matthew Matro"
     ],
     "a": [
      "Charlotte Healey",
      "Jordan Denish"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Michaela Pierznik",
      "Tyler Arsenault"
     ],
     "a": [
      "Elysia Price",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Michelle Quach",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Alex Abad",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Maeve Mcgowan",
      "Arianna Haresign"
     ],
     "a": [
      "Alyssa Boyle",
      "Charlotte Healey"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Michelle Quach",
      "Rachel Berger"
     ],
     "a": [
      "Alex Abad",
      "Julia Sternberg"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Tyler Arsenault",
      "Matthew Matro"
     ],
     "a": [
      "Jordan Denish",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Caleb Perry-Abner",
      "Johny Mario"
     ],
     "a": [
      "Dustin Rabinowitz",
      "Alexander Tong"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 9,
   "home": "Dill Dinkers Hatboro Aces",
   "away": "Flemington",
   "time": "2026-10-25T09:00:00",
   "complete": true,
   "homePoints": 572,
   "awayPoints": 561,
   "homeGW": 17,
   "awayGW": 15,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Julia Plein",
      "Michael Velez"
     ],
     "a": [
      "Suzi Battison",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Helen Liu",
      "William Lee"
     ],
     "a": [
      "Christine Ferraez",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "Daisy Zhang",
      "Anushk Gupta"
     ],
     "a": [
      "Susan Ackley",
      "Santhosh Pillai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Sarah Ross",
      "Ryan Rosen"
     ],
     "a": [
      "Kelly Arvidson",
      "Vivek Kumar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Helen Liu",
      "Daisy Zhang"
     ],
     "a": [
      "Suzi Battison",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sarah Ross",
      "Paige Metzler"
     ],
     "a": [
      "Christine Ferraez",
      "Susan Ackley"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ryan Rosen",
      "Anushk Gupta"
     ],
     "a": [
      "Ross Switkes",
      "Robbie Oddy"
     ]
    },
    {
     "t": "male",
     "ff": 1,
     "hs": 1,
     "as": 0,
     "h": [
      "William Lee",
      "Michael Velez"
     ],
     "a": [
      "Vivek Kumar",
      "Santhosh Pillai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Paige Metzler",
      "Anushk Gupta"
     ],
     "a": [
      "Suzi Battison",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sarah Ross",
      "Ryan Rosen"
     ],
     "a": [
      "Christine Ferraez",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Helen Liu",
      "William Lee"
     ],
     "a": [
      "Kelly Arvidson",
      "Santhosh Pillai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Julia Plein",
      "Michael Velez"
     ],
     "a": [
      "Susan Ackley",
      "Vivek Kumar"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Helen Liu",
      "Julia Plein"
     ],
     "a": [
      "Suzi Battison",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Daisy Zhang",
      "Paige Metzler"
     ],
     "a": [
      "Christine Ferraez",
      "Susan Ackley"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "William Lee",
      "Michael Velez"
     ],
     "a": [
      "Ross Switkes",
      "Robbie Oddy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "Ryan Rosen"
     ],
     "a": [
      "Vivek Kumar",
      "Santhosh Pillai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Helen Liu",
      "Michael Velez"
     ],
     "a": [
      "Suzi Battison",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Daisy Zhang",
      "Ryan Rosen"
     ],
     "a": [
      "Susan Ackley",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Julia Plein",
      "William Lee"
     ],
     "a": [
      "Kelly Arvidson",
      "Vivek Kumar"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Paige Metzler",
      "Anushk Gupta"
     ],
     "a": [
      "Christine Ferraez",
      "Santhosh Pillai"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Paige Metzler",
      "Daisy Zhang"
     ],
     "a": [
      "Suzi Battison",
      "Christine Ferraez"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Julia Plein",
      "Helen Liu"
     ],
     "a": [
      "Kelly Arvidson",
      "Susan Ackley"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Ryan Rosen",
      "William Lee"
     ],
     "a": [
      "Ross Switkes",
      "Vivek Kumar"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Anushk Gupta",
      "Michael Velez"
     ],
     "a": [
      "Robbie Oddy",
      "Santhosh Pillai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Paige Metzler",
      "Ryan Rosen"
     ],
     "a": [
      "Suzi Battison",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Julia Plein",
      "William Lee"
     ],
     "a": [
      "Christine Ferraez",
      "Vivek Kumar"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Daisy Zhang",
      "Michael Velez"
     ],
     "a": [
      "Kelly Arvidson",
      "Santhosh Pillai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Helen Liu",
      "Anushk Gupta"
     ],
     "a": [
      "Susan Ackley",
      "Ross Switkes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Julia Plein",
      "Daisy Zhang"
     ],
     "a": [
      "Suzi Battison",
      "Susan Ackley"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Paige Metzler",
      "Helen Liu"
     ],
     "a": [
      "Kelly Arvidson",
      "Christine Ferraez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Anushk Gupta",
      "Michael Velez"
     ],
     "a": [
      "Ross Switkes",
      "Santhosh Pillai"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Ryan Rosen",
      "William Lee"
     ],
     "a": [
      "Robbie Oddy",
      "Vivek Kumar"
     ]
    }
   ],
   "subs": [
    "Daisy Zhang",
    "Santhosh Pillai",
    "Vivek Kumar",
    "Paige Metzler"
   ]
  },
  {
   "result": "away",
   "week": 9,
   "home": "Jersey Devil",
   "away": "Home Court",
   "time": "2026-10-25T09:00:00",
   "complete": true,
   "homePoints": 584,
   "awayPoints": 638,
   "homeGW": 13,
   "awayGW": 19,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Maeve Mcgowan",
      "Matt Jump"
     ],
     "a": [
      "Kara Infante",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Michelle Quach",
      "Vince Abate"
     ],
     "a": [
      "Liz Chen",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Lauren Mercado",
      "Kushal Thapa"
     ],
     "a": [
      "Aurora Lewis",
      "Hany Ibrahim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Michelle Quach",
      "Rachel Berger"
     ],
     "a": [
      "Liz Chen",
      "Kara Infante"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Maeve Mcgowan",
      "Lauren Mercado"
     ],
     "a": [
      "Ariana Rizvani",
      "Raneeta Sawhney-Rigby"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Caleb Perry-Abner",
      "Vince Abate"
     ],
     "a": [
      "Austin Williams",
      "Ken Velarde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Matt Jump",
      "Kushal Thapa"
     ],
     "a": [
      "Nathan Malhotra",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Kara Infante",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Michelle Quach",
      "Kushal Thapa"
     ],
     "a": [
      "Ariana Rizvani",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Lauren Mercado",
      "Matt Jump"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Maeve Mcgowan",
      "Vince Abate"
     ],
     "a": [
      "Aurora Lewis",
      "Hany Ibrahim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Maeve Mcgowan"
     ],
     "a": [
      "Liz Chen",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Lauren Mercado",
      "Michelle Quach"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Kara Infante"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Matt Jump",
      "Vince Abate"
     ],
     "a": [
      "Ken Velarde",
      "Hany Ibrahim"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Caleb Perry-Abner",
      "Kushal Thapa"
     ],
     "a": [
      "Austin Williams",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 27,
     "as": 29,
     "h": [
      "Maeve Mcgowan",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Liz Chen",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Lauren Mercado",
      "Kushal Thapa"
     ],
     "a": [
      "Kara Infante",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Michelle Quach",
      "Matt Jump"
     ],
     "a": [
      "Aurora Lewis",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rachel Berger",
      "Vince Abate"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Hany Ibrahim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Rachel Berger",
      "Michelle Quach"
     ],
     "a": [
      "Liz Chen",
      "Aurora Lewis"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Lauren Mercado",
      "Maeve Mcgowan"
     ],
     "a": [
      "Kara Infante",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Caleb Perry-Abner",
      "Matt Jump"
     ],
     "a": [
      "Austin Williams",
      "Ken Velarde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kushal Thapa",
      "Vince Abate"
     ],
     "a": [
      "Nathan Malhotra",
      "Hany Ibrahim"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Maeve Mcgowan",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Vince Abate"
     ],
     "a": [
      "Liz Chen",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Michelle Quach",
      "Kushal Thapa"
     ],
     "a": [
      "Ariana Rizvani",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Lauren Mercado",
      "Matt Jump"
     ],
     "a": [
      "Aurora Lewis",
      "Noah Goding"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Lauren Mercado",
      "Rachel Berger"
     ],
     "a": [
      "Kara Infante",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Michelle Quach",
      "Maeve Mcgowan"
     ],
     "a": [
      "Liz Chen",
      "Aurora Lewis"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Caleb Perry-Abner",
      "Kushal Thapa"
     ],
     "a": [
      "Austin Williams",
      "Nathan Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Matt Jump",
      "Vince Abate"
     ],
     "a": [
      "Ken Velarde",
      "Noah Goding"
     ]
    }
   ],
   "subs": [
    "Matt Jump",
    "Vince Abate",
    "Kushal Thapa",
    "Liz Chen"
   ]
  },
  {
   "result": "away",
   "week": 9,
   "home": "Dill Dinkers Hatboro The Factory",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-10-25T12:00:00",
   "complete": true,
   "homePoints": 606,
   "awayPoints": 629,
   "homeGW": 14,
   "awayGW": 18,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Elise Van Ormer",
      "Clayton Schmucker"
     ],
     "a": [
      "Gissel Escalante",
      "Ray Heinonen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Cristi Landrigan",
      "Varun Prakash"
     ],
     "a": [
      "Amy Yan",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Allison Tarnoff",
      "Andrew Wakefield"
     ],
     "a": [
      "Anisha Malhotra",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Hannah Nussbaum",
      "Kenoa Tio"
     ],
     "a": [
      "Ally Yan",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Hannah Nussbaum",
      "Cristi Landrigan"
     ],
     "a": [
      "Gissel Escalante",
      "Ally Yan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Rayna Baizman",
      "Elise Van Ormer"
     ],
     "a": [
      "Anisha Malhotra",
      "Amy Yan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Andrew Wakefield",
      "Clayton Schmucker"
     ],
     "a": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Dylan Ashbach",
      "Kenoa Tio"
     ],
     "a": [
      "Jason Makarevic",
      "Ray Heinonen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Allison Tarnoff",
      "Varun Prakash"
     ],
     "a": [
      "Gissel Escalante",
      "Ray Heinonen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Elise Van Ormer",
      "Andrew Wakefield"
     ],
     "a": [
      "Ally Yan",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Hannah Nussbaum",
      "Kenoa Tio"
     ],
     "a": [
      "Anisha Malhotra",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Rayna Baizman",
      "Dylan Ashbach"
     ],
     "a": [
      "Amy Yan",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Allison Tarnoff",
      "Elise Van Ormer"
     ],
     "a": [
      "Amy Yan",
      "Ally Yan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Cristi Landrigan",
      "Rayna Baizman"
     ],
     "a": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Dylan Ashbach",
      "Kenoa Tio"
     ],
     "a": [
      "Camrin Cronheim",
      "Ray Heinonen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Andrew Wakefield",
      "Clayton Schmucker"
     ],
     "a": [
      "Jason Makarevic",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Rayna Baizman",
      "Dylan Ashbach"
     ],
     "a": [
      "Ally Yan",
      "Ray Heinonen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Allison Tarnoff",
      "Varun Prakash"
     ],
     "a": [
      "Gissel Escalante",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Elise Van Ormer",
      "Andrew Wakefield"
     ],
     "a": [
      "Amy Yan",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Cristi Landrigan",
      "Kenoa Tio"
     ],
     "a": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Rayna Baizman",
      "Elise Van Ormer"
     ],
     "a": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Cristi Landrigan",
      "Allison Tarnoff"
     ],
     "a": [
      "Ally Yan",
      "Amy Yan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Dylan Ashbach",
      "Varun Prakash"
     ],
     "a": [
      "Sidd Pathare",
      "Ray Heinonen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kenoa Tio",
      "Clayton Schmucker"
     ],
     "a": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Allison Tarnoff",
      "Andrew Wakefield"
     ],
     "a": [
      "Ally Yan",
      "Ray Heinonen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Rayna Baizman",
      "Clayton Schmucker"
     ],
     "a": [
      "Gissel Escalante",
      "Jason Makarevic"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Elise Van Ormer",
      "Dylan Ashbach"
     ],
     "a": [
      "Amy Yan",
      "Sidd Pathare"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Cristi Landrigan",
      "Varun Prakash"
     ],
     "a": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Allison Tarnoff",
      "Elise Van Ormer"
     ],
     "a": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Cristi Landrigan",
      "Rayna Baizman"
     ],
     "a": [
      "Ally Yan",
      "Amy Yan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kenoa Tio",
      "Andrew Wakefield"
     ],
     "a": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Dylan Ashbach",
      "Varun Prakash"
     ],
     "a": [
      "Ray Heinonen",
      "Sidd Pathare"
     ]
    }
   ],
   "subs": [
    "Elise Van Ormer",
    "Ray Heinonen"
   ]
  },
  {
   "result": "away",
   "week": 9,
   "home": "Bounce Philly",
   "away": "Monroe",
   "time": "2026-10-25T12:00:00",
   "complete": true,
   "homePoints": 614,
   "awayPoints": 616,
   "homeGW": 16,
   "awayGW": 16,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Alex Abad",
      "Ashwin Korde"
     ],
     "a": [
      "Ruhi Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Kathleen Dougherty",
      "William Hayes"
     ],
     "a": [
      "Richa Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Charlotte Healey",
      "Zachary Lessner"
     ],
     "a": [
      "Morgan Fishman",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Elysia Price",
      "Alexander Tong"
     ],
     "a": [
      "Celine Lee",
      "Anthony Ursino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Alex Abad",
      "Kathleen Dougherty"
     ],
     "a": [
      "Ruhi Shah",
      "Richa Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Elysia Price",
      "Charlotte Healey"
     ],
     "a": [
      "Celine Lee",
      "Morgan Fishman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Alexander Tong",
      "William Hayes"
     ],
     "a": [
      "Maanav Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Zachary Lessner",
      "Ashwin Korde"
     ],
     "a": [
      "Eric Lin",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Charlotte Healey",
      "William Hayes"
     ],
     "a": [
      "Richa Shah",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Elysia Price",
      "Alexander Tong"
     ],
     "a": [
      "Morgan Fishman",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Alex Abad",
      "Ashwin Korde"
     ],
     "a": [
      "Ruhi Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Kathleen Dougherty",
      "Zachary Lessner"
     ],
     "a": [
      "Celine Lee",
      "Anthony Ursino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Alex Abad",
      "Charlotte Healey"
     ],
     "a": [
      "Ruhi Shah",
      "Richa Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Elysia Price",
      "Kathleen Dougherty"
     ],
     "a": [
      "Celine Lee",
      "Morgan Fishman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Alexander Tong",
      "William Hayes"
     ],
     "a": [
      "Maanav Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Zachary Lessner",
      "Ashwin Korde"
     ],
     "a": [
      "Ali Husain",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kathleen Dougherty",
      "Alexander Tong"
     ],
     "a": [
      "Richa Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 28,
     "as": 30,
     "h": [
      "Alex Abad",
      "Zachary Lessner"
     ],
     "a": [
      "Ruhi Shah",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Elysia Price",
      "William Hayes"
     ],
     "a": [
      "Celine Lee",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "Ashwin Korde"
     ],
     "a": [
      "Morgan Fishman",
      "Shreyas Pani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Alex Abad",
      "Kathleen Dougherty"
     ],
     "a": [
      "Ruhi Shah",
      "Celine Lee"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Elysia Price",
      "Charlotte Healey"
     ],
     "a": [
      "Morgan Fishman",
      "Richa Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Alexander Tong",
      "Ashwin Korde"
     ],
     "a": [
      "Maanav Shah",
      "Ali Husain"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "William Hayes",
      "Zachary Lessner"
     ],
     "a": [
      "Shreyas Pani",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "William Hayes"
     ],
     "a": [
      "Ruhi Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Kathleen Dougherty",
      "Alexander Tong"
     ],
     "a": [
      "Morgan Fishman",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Elysia Price",
      "Ashwin Korde"
     ],
     "a": [
      "Richa Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Alex Abad",
      "Zachary Lessner"
     ],
     "a": [
      "Celine Lee",
      "Eric Lin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "Kathleen Dougherty"
     ],
     "a": [
      "Ruhi Shah",
      "Morgan Fishman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Elysia Price",
      "Alex Abad"
     ],
     "a": [
      "Celine Lee",
      "Richa Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "William Hayes",
      "Ashwin Korde"
     ],
     "a": [
      "Ali Husain",
      "Shreyas Pani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Alexander Tong",
      "Zachary Lessner"
     ],
     "a": [
      "Maanav Shah",
      "Anthony Ursino"
     ]
    }
   ],
   "subs": [
    "Celine Lee"
   ]
  },
  {
   "result": "home",
   "week": 9,
   "home": "ACE Moorestown",
   "away": "Pickle House",
   "time": "2026-10-25T12:00:00",
   "complete": true,
   "homePoints": 601,
   "awayPoints": 550,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Anita Buggins",
      "Hector Irizarry"
     ],
     "a": [
      "Kerrin Maurer",
      "Kishan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Jennifer Sanchez",
      "Garv Singhal"
     ],
     "a": [
      "Yoyo Shen",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Shelah Wallace",
      "Alex Szczepkowski"
     ],
     "a": [
      "Taylor Hartman",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Annemarie Mccartney",
      "Manny Lai"
     ],
     "a": [
      "Emily Babinsky",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Noelle Ramirez"
     ],
     "a": [
      "Kerrin Maurer",
      "Yoyo Shen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Anita Buggins",
      "Jennifer Sanchez"
     ],
     "a": [
      "Taylor Hartman",
      "Lissa Eagles"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Manny Lai",
      "Alex Szczepkowski"
     ],
     "a": [
      "Zach Hollmann",
      "Kishan Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ben Mead",
      "Hector Irizarry"
     ],
     "a": [
      "Michael Li",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Shelah Wallace",
      "Garv Singhal"
     ],
     "a": [
      "Kerrin Maurer",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Noelle Ramirez",
      "Alex Szczepkowski"
     ],
     "a": [
      "Taylor Hartman",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Anita Buggins",
      "Ben Mead"
     ],
     "a": [
      "Emily Babinsky",
      "Kishan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Jennifer Sanchez",
      "Hector Irizarry"
     ],
     "a": [
      "Lissa Eagles",
      "Mickey Cook"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Anita Buggins",
      "Shelah Wallace"
     ],
     "a": [
      "Kerrin Maurer",
      "Taylor Hartman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 5,
     "as": 21,
     "h": [
      "Annemarie Mccartney",
      "Noelle Ramirez"
     ],
     "a": [
      "Lissa Eagles",
      "Emily Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Garv Singhal",
      "Ben Mead"
     ],
     "a": [
      "Zach Hollmann",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Alex Szczepkowski",
      "Manny Lai"
     ],
     "a": [
      "Michael Li",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jennifer Sanchez",
      "Alex Szczepkowski"
     ],
     "a": [
      "Taylor Hartman",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Shelah Wallace",
      "Ben Mead"
     ],
     "a": [
      "Lissa Eagles",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Annemarie Mccartney",
      "Hector Irizarry"
     ],
     "a": [
      "Emily Babinsky",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Noelle Ramirez",
      "Manny Lai"
     ],
     "a": [
      "Yoyo Shen",
      "Zach Hollmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Annemarie Mccartney"
     ],
     "a": [
      "Kerrin Maurer",
      "Taylor Hartman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jennifer Sanchez",
      "Noelle Ramirez"
     ],
     "a": [
      "Yoyo Shen",
      "Emily Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Manny Lai",
      "Garv Singhal"
     ],
     "a": [
      "Michael Li",
      "Kishan Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Ben Mead",
      "Alex Szczepkowski"
     ],
     "a": [
      "Zach Hollmann",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Noelle Ramirez",
      "Ben Mead"
     ],
     "a": [
      "Lissa Eagles",
      "Kishan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Anita Buggins",
      "Alex Szczepkowski"
     ],
     "a": [
      "Emily Babinsky",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Shelah Wallace",
      "Hector Irizarry"
     ],
     "a": [
      "Yoyo Shen",
      "Dipen Bhatt"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Annemarie Mccartney",
      "Garv Singhal"
     ],
     "a": [
      "Kerrin Maurer",
      "Michael Li"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Anita Buggins",
      "Annemarie Mccartney"
     ],
     "a": [
      "Taylor Hartman",
      "Lissa Eagles"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Jennifer Sanchez"
     ],
     "a": [
      "Kerrin Maurer",
      "Yoyo Shen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Alex Szczepkowski",
      "Garv Singhal"
     ],
     "a": [
      "Michael Li",
      "Kishan Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Manny Lai",
      "Hector Irizarry"
     ],
     "a": [
      "Zach Hollmann",
      "Mickey Cook"
     ]
    }
   ],
   "subs": [
    "Alex Szczepkowski",
    "Noelle Ramirez"
   ]
  },
  {
   "result": "home",
   "week": 9,
   "home": "Bounce Malvern",
   "away": "Jersey Pickleball Club",
   "time": "2026-10-25T12:00:00",
   "complete": true,
   "homePoints": 680,
   "awayPoints": 589,
   "homeGW": 24,
   "awayGW": 8,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Sarah Kline",
      "Lou Frignito"
     ],
     "a": [
      "Margaret Robb",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Emily Ocasio",
      "Austin Gow"
     ],
     "a": [
      "Joey Angelson",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Harriet Levin",
      "Shashank Kamdar"
     ],
     "a": [
      "Molly Mae Almora",
      "Charlie Wood"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Taina Wesner",
      "Chris Tabeling"
     ],
     "a": [
      "Stefanie Sohosky",
      "Tom Laiso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Sarah Kline",
      "Harriet Levin"
     ],
     "a": [
      "Joey Angelson",
      "Margaret Robb"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Emily Ocasio",
      "Megan Harvey"
     ],
     "a": [
      "Molly Mae Almora",
      "Stefanie Sohosky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lou Frignito",
      "Shashank Kamdar"
     ],
     "a": [
      "Kevin Wysoczynski",
      "Charlie Wood"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Chris Tabeling",
      "Austin Gow"
     ],
     "a": [
      "Tom Laiso",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Megan Harvey",
      "Austin Gow"
     ],
     "a": [
      "Margaret Robb",
      "Charlie Wood"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Sarah Kline",
      "Lou Frignito"
     ],
     "a": [
      "Joey Angelson",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Harriet Levin",
      "Shashank Kamdar"
     ],
     "a": [
      "Molly Mae Almora",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Taina Wesner",
      "Chris Tabeling"
     ],
     "a": [
      "Stefanie Sohosky",
      "Matt Schall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Emily Ocasio",
      "Taina Wesner"
     ],
     "a": [
      "Margaret Robb",
      "Joey Angelson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sarah Kline",
      "Harriet Levin"
     ],
     "a": [
      "Molly Mae Almora",
      "Stefanie Sohosky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lou Frignito",
      "Shashank Kamdar"
     ],
     "a": [
      "Charlie Wood",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Chris Tabeling",
      "Austin Gow"
     ],
     "a": [
      "Matt Schall",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Emily Ocasio",
      "Austin Gow"
     ],
     "a": [
      "Joey Angelson",
      "Tom Laiso"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Harriet Levin",
      "Chris Tabeling"
     ],
     "a": [
      "Margaret Robb",
      "Charlie Wood"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Taina Wesner",
      "Lou Frignito"
     ],
     "a": [
      "Molly Mae Almora",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Megan Harvey",
      "Shashank Kamdar"
     ],
     "a": [
      "Stefanie Sohosky",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Megan Harvey",
      "Harriet Levin"
     ],
     "a": [
      "Joey Angelson",
      "Stefanie Sohosky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sarah Kline",
      "Taina Wesner"
     ],
     "a": [
      "Molly Mae Almora",
      "Margaret Robb"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lou Frignito",
      "Austin Gow"
     ],
     "a": [
      "Charlie Wood",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Chris Tabeling",
      "Shashank Kamdar"
     ],
     "a": [
      "Tom Laiso",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Taina Wesner",
      "Lou Frignito"
     ],
     "a": [
      "Joey Angelson",
      "Matt Schall"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sarah Kline",
      "Chris Tabeling"
     ],
     "a": [
      "Margaret Robb",
      "Kevin Wysoczynski"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Emily Ocasio",
      "Shashank Kamdar"
     ],
     "a": [
      "Molly Mae Almora",
      "Charlie Wood"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Megan Harvey",
      "Austin Gow"
     ],
     "a": [
      "Stefanie Sohosky",
      "Tom Laiso"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Sarah Kline",
      "Megan Harvey"
     ],
     "a": [
      "Molly Mae Almora",
      "Margaret Robb"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Emily Ocasio",
      "Taina Wesner"
     ],
     "a": [
      "Joey Angelson",
      "Stefanie Sohosky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Lou Frignito",
      "Chris Tabeling"
     ],
     "a": [
      "Kevin Wysoczynski",
      "Matt Schall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Austin Gow",
      "Shashank Kamdar"
     ],
     "a": [
      "Tom Laiso",
      "Charlie Wood"
     ]
    }
   ],
   "subs": [
    "Austin Gow",
    "Emily Ocasio",
    "Taina Wesner",
    "Stefanie Sohosky",
    "Charlie Wood",
    "Molly Mae Almora"
   ]
  },
  {
   "result": "home",
   "week": 9,
   "home": "Jersey Pickleball Club",
   "away": "Dill Dinkers Hatboro Aces",
   "time": "2026-10-25T15:00:00",
   "complete": true,
   "homePoints": 618,
   "awayPoints": 614,
   "homeGW": 17,
   "awayGW": 15,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Claudya Elefante",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Adrienne Butrymowicz",
      "Simon Rosenwasser"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Michael Velez"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Molly Mae Almora",
      "Charlie Wood"
     ],
     "a": [
      "Daisy Zhang",
      "Will Delaney"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Margaret Robb",
      "Matt Schall"
     ],
     "a": [
      "Julia Plein",
      "William Lee"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Joey Angelson",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Julia Plein",
      "Claudya Elefante"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Margaret Robb",
      "Molly Mae Almora"
     ],
     "a": [
      "Helen Liu",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Simon Rosenwasser",
      "Matt Schall"
     ],
     "a": [
      "Adam Beck",
      "Will Delaney"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Kevin Wysoczynski",
      "Charlie Wood"
     ],
     "a": [
      "Michael Velez",
      "Tejas Goculdas"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Adrienne Butrymowicz",
      "Simon Rosenwasser"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Will Delaney"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Molly Mae Almora",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Claudya Elefante",
      "Tejas Goculdas"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Joey Angelson",
      "Matt Schall"
     ],
     "a": [
      "Helen Liu",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Margaret Robb",
      "Charlie Wood"
     ],
     "a": [
      "Daisy Zhang",
      "Michael Velez"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Molly Mae Almora",
      "Margaret Robb"
     ],
     "a": [
      "Helen Liu",
      "Julia Plein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Claudya Elefante",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Matt Schall",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Michael Velez",
      "Will Delaney"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Simon Rosenwasser",
      "Charlie Wood"
     ],
     "a": [
      "Adam Beck",
      "Tejas Goculdas"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Margaret Robb",
      "Charlie Wood"
     ],
     "a": [
      "Daisy Zhang",
      "Tejas Goculdas"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Adrienne Butrymowicz",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Julia Plein",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Molly Mae Almora",
      "Simon Rosenwasser"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Michael Velez"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Joey Angelson",
      "Matt Schall"
     ],
     "a": [
      "Claudya Elefante",
      "Adam Beck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Margaret Robb",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Daisy Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Molly Mae Almora",
      "Joey Angelson"
     ],
     "a": [
      "Claudya Elefante",
      "Helen Liu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Matt Schall",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Adam Beck",
      "William Lee"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Simon Rosenwasser",
      "Charlie Wood"
     ],
     "a": [
      "Michael Velez",
      "Will Delaney"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Matt Schall"
     ],
     "a": [
      "Claudya Elefante",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Margaret Robb",
      "Simon Rosenwasser"
     ],
     "a": [
      "Julia Plein",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Adrienne Butrymowicz",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Will Delaney"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Molly Mae Almora",
      "Charlie Wood"
     ],
     "a": [
      "Helen Liu",
      "Tejas Goculdas"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Claudya Elefante",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Molly Mae Almora",
      "Margaret Robb"
     ],
     "a": [
      "Daisy Zhang",
      "Julia Plein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Matt Schall",
      "Kevin Wysoczynski"
     ],
     "a": [
      "William Lee",
      "Will Delaney"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Simon Rosenwasser",
      "Charlie Wood"
     ],
     "a": [
      "Adam Beck",
      "Tejas Goculdas"
     ]
    }
   ],
   "subs": [
    "Tejas Goculdas",
    "Daisy Zhang",
    "Charlie Wood",
    "Molly Mae Almora"
   ]
  },
  {
   "result": "away",
   "week": 10,
   "home": "Flemington",
   "away": "Monroe",
   "time": "2026-10-28T19:00:00",
   "complete": true,
   "homePoints": 586,
   "awayPoints": 654,
   "homeGW": 8,
   "awayGW": 24,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Susan Ackley",
      "Ross Switkes"
     ],
     "a": [
      "Richa Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ],
     "a": [
      "Morgan Fishman",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Suzi Battison",
      "Thomas Connolly"
     ],
     "a": [
      "Ruhi Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Christine Ferraez",
      "Robbie Oddy"
     ],
     "a": [
      "Sophia Kaufmann",
      "Anthony Ursino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Suzi Battison",
      "Kelly Arvidson"
     ],
     "a": [
      "Ruhi Shah",
      "Sophia Kaufmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Susan Ackley",
      "Aimee Castellano"
     ],
     "a": [
      "Sara Synn",
      "Morgan Fishman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ross Switkes",
      "Patrick Ryan"
     ],
     "a": [
      "Maanav Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Robbie Oddy",
      "Thomas Connolly"
     ],
     "a": [
      "Shreyas Pani",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Suzi Battison",
      "Thomas Connolly"
     ],
     "a": [
      "Ruhi Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ],
     "a": [
      "Richa Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Susan Ackley",
      "Ross Switkes"
     ],
     "a": [
      "Morgan Fishman",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Christine Ferraez",
      "Robbie Oddy"
     ],
     "a": [
      "Sara Synn",
      "Maanav Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Susan Ackley",
      "Kelly Arvidson"
     ],
     "a": [
      "Ruhi Shah",
      "Richa Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Aimee Castellano",
      "Christine Ferraez"
     ],
     "a": [
      "Sophia Kaufmann",
      "Sara Synn"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ross Switkes",
      "Robbie Oddy"
     ],
     "a": [
      "Shreyas Pani",
      "Dilan Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Patrick Ryan",
      "Thomas Connolly"
     ],
     "a": [
      "Maanav Shah",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Suzi Battison",
      "Ross Switkes"
     ],
     "a": [
      "Ruhi Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Aimee Castellano",
      "Robbie Oddy"
     ],
     "a": [
      "Richa Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ],
     "a": [
      "Sophia Kaufmann",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Christine Ferraez",
      "Thomas Connolly"
     ],
     "a": [
      "Morgan Fishman",
      "Anthony Ursino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Suzi Battison",
      "Kelly Arvidson"
     ],
     "a": [
      "Ruhi Shah",
      "Sara Synn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Aimee Castellano",
      "Christine Ferraez"
     ],
     "a": [
      "Richa Shah",
      "Morgan Fishman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Patrick Ryan",
      "Robbie Oddy"
     ],
     "a": [
      "Dilan Shah",
      "Maanav Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ross Switkes",
      "Thomas Connolly"
     ],
     "a": [
      "Shreyas Pani",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Suzi Battison",
      "Robbie Oddy"
     ],
     "a": [
      "Ruhi Shah",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Christine Ferraez",
      "Patrick Ryan"
     ],
     "a": [
      "Richa Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kelly Arvidson",
      "Thomas Connolly"
     ],
     "a": [
      "Sophia Kaufmann",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Aimee Castellano",
      "Ross Switkes"
     ],
     "a": [
      "Sara Synn",
      "Maanav Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Suzi Battison",
      "Christine Ferraez"
     ],
     "a": [
      "Sara Synn",
      "Sophia Kaufmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Aimee Castellano",
      "Kelly Arvidson"
     ],
     "a": [
      "Ruhi Shah",
      "Morgan Fishman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ross Switkes",
      "Patrick Ryan"
     ],
     "a": [
      "Dilan Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Robbie Oddy",
      "Thomas Connolly"
     ],
     "a": [
      "Maanav Shah",
      "Anthony Ursino"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 10,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Home Court",
   "time": "2026-10-28T19:00:00",
   "complete": true,
   "homePoints": 656,
   "awayPoints": 550,
   "homeGW": 24,
   "awayGW": 8,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Zoe Ousouljoglou",
      "Chris Long"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gissel Escalante",
      "James Cannizzaro"
     ],
     "a": [
      "Kara Infante",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Amy Yan",
      "Sidd Pathare"
     ],
     "a": [
      "Ariana Rizvani",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Ally Yan",
      "Camrin Cronheim"
     ],
     "a": [
      "Sheila Siu",
      "Austin Williams"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Zoe Ousouljoglou",
      "Amy Yan"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Kara Infante"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Gissel Escalante",
      "Ally Yan"
     ],
     "a": [
      "Ariana Rizvani",
      "Sheila Siu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jason Makarevic",
      "Chris Long"
     ],
     "a": [
      "Austin Williams",
      "Elliot Stevens"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "James Cannizzaro",
      "Sidd Pathare"
     ],
     "a": [
      "Ken Velarde",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Amy Yan",
      "Camrin Cronheim"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Gissel Escalante",
      "Jason Makarevic"
     ],
     "a": [
      "Kara Infante",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ally Yan",
      "Sidd Pathare"
     ],
     "a": [
      "Ariana Rizvani",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Zoe Ousouljoglou",
      "Chris Long"
     ],
     "a": [
      "Sheila Siu",
      "Austin Williams"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Zoe Ousouljoglou",
      "Amy Yan"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Kara Infante"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Gissel Escalante",
      "Ally Yan"
     ],
     "a": [
      "Ariana Rizvani",
      "Sheila Siu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "James Cannizzaro"
     ],
     "a": [
      "Austin Williams",
      "Elliot Stevens"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Chris Long",
      "Jason Makarevic"
     ],
     "a": [
      "Ken Velarde",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Gissel Escalante",
      "Jason Makarevic"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Zoe Ousouljoglou",
      "Sidd Pathare"
     ],
     "a": [
      "Kara Infante",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ally Yan",
      "Camrin Cronheim"
     ],
     "a": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Amy Yan",
      "James Cannizzaro"
     ],
     "a": [
      "Sheila Siu",
      "Elliot Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Ally Yan",
      "Amy Yan"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Sheila Siu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Gissel Escalante",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Kara Infante",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Chris Long",
      "James Cannizzaro"
     ],
     "a": [
      "Austin Williams",
      "Ken Velarde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ],
     "a": [
      "Aidan Jackson",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Zoe Ousouljoglou",
      "Camrin Cronheim"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Gissel Escalante",
      "Chris Long"
     ],
     "a": [
      "Kara Infante",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ally Yan",
      "Sidd Pathare"
     ],
     "a": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Amy Yan",
      "James Cannizzaro"
     ],
     "a": [
      "Sheila Siu",
      "Elliot Stevens"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Amy Yan",
      "Ally Yan"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Sheila Siu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Gissel Escalante",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Kara Infante",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "James Cannizzaro",
      "Chris Long"
     ],
     "a": [
      "Austin Williams",
      "Ken Velarde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jason Makarevic",
      "Sidd Pathare"
     ],
     "a": [
      "Aidan Jackson",
      "Elliot Stevens"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 10,
   "home": "Dill Dinkers Hatboro The Factory",
   "away": "Bounce Philly",
   "time": "2026-10-28T19:30:00",
   "complete": true,
   "homePoints": 652,
   "awayPoints": 546,
   "homeGW": 25,
   "awayGW": 7,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Marina Cozac",
      "Andrew Wakefield"
     ],
     "a": [
      "Rachel Alfano",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Kaylyn Swankoski",
      "Jonah Fliegelman"
     ],
     "a": [
      "Charlotte Healey",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ],
     "a": [
      "Alex Abad",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Hannah Nussbaum",
      "Dylan Ashbach"
     ],
     "a": [
      "Elysia Price",
      "Bruno Casino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kaylyn Swankoski",
      "Marina Cozac"
     ],
     "a": [
      "Charlotte Healey",
      "Elysia Price"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Cristi Landrigan",
      "Hannah Nussbaum"
     ],
     "a": [
      "Alyssa Boyle",
      "Alex Abad"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Conor Landrigan",
      "Jonah Fliegelman"
     ],
     "a": [
      "Alexander Tong",
      "Zachary Lessner"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Dylan Ashbach",
      "Steven Fernandez"
     ],
     "a": [
      "Bruno Casino",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ],
     "a": [
      "Elysia Price",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Hannah Nussbaum",
      "Jonah Fliegelman"
     ],
     "a": [
      "Rachel Alfano",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Marina Cozac",
      "Dylan Ashbach"
     ],
     "a": [
      "Alex Abad",
      "Bruno Casino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kaylyn Swankoski",
      "Andrew Wakefield"
     ],
     "a": [
      "Alyssa Boyle",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Marina Cozac",
      "Hannah Nussbaum"
     ],
     "a": [
      "Elysia Price",
      "Rachel Alfano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Cristi Landrigan",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Alyssa Boyle",
      "Charlotte Healey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Andrew Wakefield",
      "Steven Fernandez"
     ],
     "a": [
      "Dustin Rabinowitz",
      "Alexander Tong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Dylan Ashbach",
      "Conor Landrigan"
     ],
     "a": [
      "Bruno Casino",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Cristi Landrigan",
      "Andrew Wakefield"
     ],
     "a": [
      "Charlotte Healey",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Alyssa Boyle",
      "Bruno Casino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Marina Cozac",
      "Steven Fernandez"
     ],
     "a": [
      "Rachel Alfano",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Hannah Nussbaum",
      "Jonah Fliegelman"
     ],
     "a": [
      "Alex Abad",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Marina Cozac",
      "Hannah Nussbaum"
     ],
     "a": [
      "Elysia Price",
      "Rachel Alfano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Kaylyn Swankoski",
      "Cristi Landrigan"
     ],
     "a": [
      "Alyssa Boyle",
      "Alex Abad"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Andrew Wakefield",
      "Steven Fernandez"
     ],
     "a": [
      "Alexander Tong",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Conor Landrigan",
      "Jonah Fliegelman"
     ],
     "a": [
      "Zachary Lessner",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Elysia Price",
      "Bruno Casino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marina Cozac",
      "Steven Fernandez"
     ],
     "a": [
      "Alyssa Boyle",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Cristi Landrigan",
      "Jonah Fliegelman"
     ],
     "a": [
      "Charlotte Healey",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Hannah Nussbaum",
      "Conor Landrigan"
     ],
     "a": [
      "Rachel Alfano",
      "Mark Kilimnik"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Cristi Landrigan",
      "Hannah Nussbaum"
     ],
     "a": [
      "Rachel Alfano",
      "Alex Abad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Kaylyn Swankoski",
      "Marina Cozac"
     ],
     "a": [
      "Alyssa Boyle",
      "Charlotte Healey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Dylan Ashbach",
      "Steven Fernandez"
     ],
     "a": [
      "Mark Kilimnik",
      "Alexander Tong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Andrew Wakefield",
      "Jonah Fliegelman"
     ],
     "a": [
      "Zachary Lessner",
      "Bruno Casino"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 10,
   "home": "Dill Dinkers Hatboro Aces",
   "away": "ACE Moorestown",
   "time": "2026-10-28T19:30:00",
   "complete": true,
   "homePoints": 476,
   "awayPoints": 658,
   "homeGW": 6,
   "awayGW": 26,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Erika Richards",
      "Adam Beck"
     ],
     "a": [
      "Shelah Wallace",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Helen Liu",
      "Ryan Rosen"
     ],
     "a": [
      "Brittany Hall",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Julia Plein",
      "Robert Schimony"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Joel Phillips"
     ],
     "a": [
      "Jennifer Sanchez",
      "Damien Stahl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Helen Liu"
     ],
     "a": [
      "Shelah Wallace",
      "Annemarie Mccartney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Erika Richards"
     ],
     "a": [
      "Jennifer Sanchez",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ryan Rosen",
      "Michael Velez"
     ],
     "a": [
      "Ben Mead",
      "Damien Stahl"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Joel Phillips",
      "Adam Beck"
     ],
     "a": [
      "Nathan Law",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Erika Richards",
      "Robert Schimony"
     ],
     "a": [
      "Shelah Wallace",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Claudya Elefante",
      "Adam Beck"
     ],
     "a": [
      "Jennifer Sanchez",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Ryan Rosen"
     ],
     "a": [
      "Annemarie Mccartney",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Julia Plein",
      "Michael Velez"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Ben Mead"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 4,
     "as": 21,
     "h": [
      "Julia Plein",
      "Helen Liu"
     ],
     "a": [
      "Annemarie Mccartney",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Erika Richards",
      "Alyssa Tartaglia"
     ],
     "a": [
      "Shelah Wallace",
      "Brittany Hall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Adam Beck",
      "Ryan Rosen"
     ],
     "a": [
      "Ben Mead",
      "Damien Stahl"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Joel Phillips",
      "Robert Schimony"
     ],
     "a": [
      "Garv Singhal",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Julia Plein",
      "Michael Velez"
     ],
     "a": [
      "Shelah Wallace",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Robert Schimony"
     ],
     "a": [
      "Annemarie Mccartney",
      "Damien Stahl"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Ryan Rosen"
     ],
     "a": [
      "Jennifer Sanchez",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Helen Liu",
      "Joel Phillips"
     ],
     "a": [
      "Brittany Hall",
      "Ben Mead"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Erika Richards",
      "Julia Plein"
     ],
     "a": [
      "Annemarie Mccartney",
      "Brittany Hall"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Helen Liu"
     ],
     "a": [
      "Shelah Wallace",
      "Jennifer Sanchez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Joel Phillips",
      "Robert Schimony"
     ],
     "a": [
      "Ben Mead",
      "Garv Singhal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Adam Beck",
      "Michael Velez"
     ],
     "a": [
      "Damien Stahl",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Alyssa Tartaglia",
      "Michael Velez"
     ],
     "a": [
      "Shelah Wallace",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Claudya Elefante",
      "Adam Beck"
     ],
     "a": [
      "Annemarie Mccartney",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Erika Richards",
      "Ryan Rosen"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Helen Liu",
      "Robert Schimony"
     ],
     "a": [
      "Brittany Hall",
      "Damien Stahl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Julia Plein",
      "Alyssa Tartaglia"
     ],
     "a": [
      "Shelah Wallace",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Claudya Elefante",
      "Erika Richards"
     ],
     "a": [
      "Jennifer Sanchez",
      "Brittany Hall"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Michael Velez",
      "Joel Phillips"
     ],
     "a": [
      "Ben Mead",
      "Garv Singhal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Adam Beck",
      "Ryan Rosen"
     ],
     "a": [
      "Nathan Law",
      "Damien Stahl"
     ]
    }
   ],
   "subs": [
    "Joel Phillips"
   ]
  },
  {
   "result": "away",
   "week": 10,
   "home": "Jersey Pickleball Club",
   "away": "Pickle House",
   "time": "2026-10-28T19:30:00",
   "complete": true,
   "homePoints": 486,
   "awayPoints": 634,
   "homeGW": 6,
   "awayGW": 26,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Adrienne Butrymowicz",
      "Tom Laiso"
     ],
     "a": [
      "Kerrin Maurer",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Anthony Bradford Bisignano"
     ],
     "a": [
      "Lissa Eagles",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 6,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Simon Rosenwasser"
     ],
     "a": [
      "Emily Babinsky",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Eva Danieli",
      "Matt Schall"
     ],
     "a": [
      "Lizz Dunn",
      "Nick Babinsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Stefanie Sohosky"
     ],
     "a": [
      "Kerrin Maurer",
      "Lizz Dunn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Adrienne Butrymowicz",
      "Catherine Stewart"
     ],
     "a": [
      "Lissa Eagles",
      "Emily Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Tom Laiso",
      "Anthony Bradford Bisignano"
     ],
     "a": [
      "Michael Li",
      "Mickey Cook"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Matt Schall",
      "Simon Rosenwasser"
     ],
     "a": [
      "Chris Damato",
      "Nick Babinsky"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Anthony Bradford Bisignano"
     ],
     "a": [
      "Kerrin Maurer",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Catherine Stewart",
      "Tom Laiso"
     ],
     "a": [
      "Taylor Hartman",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Adrienne Butrymowicz",
      "Simon Rosenwasser"
     ],
     "a": [
      "Lissa Eagles",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Matt Schall"
     ],
     "a": [
      "Emily Babinsky",
      "Nick Babinsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Catherine Stewart",
      "Eva Danieli"
     ],
     "a": [
      "Taylor Hartman",
      "Lizz Dunn"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Stefanie Sohosky"
     ],
     "a": [
      "Kerrin Maurer",
      "Emily Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Matt Schall",
      "Tom Laiso"
     ],
     "a": [
      "Chris Damato",
      "Zach Hollmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Simon Rosenwasser",
      "Anthony Bradford Bisignano"
     ],
     "a": [
      "Mickey Cook",
      "Nick Babinsky"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Matt Schall"
     ],
     "a": [
      "Taylor Hartman",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Tom Laiso"
     ],
     "a": [
      "Kerrin Maurer",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Stefanie Sohosky",
      "Anthony Bradford Bisignano"
     ],
     "a": [
      "Lissa Eagles",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Simon Rosenwasser"
     ],
     "a": [
      "Emily Babinsky",
      "Nick Babinsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Joey Angelson"
     ],
     "a": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Stefanie Sohosky",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Emily Babinsky",
      "Lizz Dunn"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Matt Schall",
      "Tom Laiso"
     ],
     "a": [
      "Chris Damato",
      "Michael Li"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Simon Rosenwasser",
      "Anthony Bradford Bisignano"
     ],
     "a": [
      "Nick Babinsky",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Matt Schall"
     ],
     "a": [
      "Taylor Hartman",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Stefanie Sohosky",
      "Anthony Bradford Bisignano"
     ],
     "a": [
      "Kerrin Maurer",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Simon Rosenwasser"
     ],
     "a": [
      "Emily Babinsky",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Adrienne Butrymowicz",
      "Tom Laiso"
     ],
     "a": [
      "Lissa Eagles",
      "Chris Damato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Joey Angelson"
     ],
     "a": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Adrienne Butrymowicz",
      "Eva Danieli"
     ],
     "a": [
      "Emily Babinsky",
      "Lizz Dunn"
     ]
    },
    {
     "t": "male",
     "ff": 1,
     "hs": 0,
     "as": 1,
     "h": [
      "Matt Schall",
      "Anthony Bradford Bisignano"
     ],
     "a": [
      "Chris Damato",
      "Michael Li"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Simon Rosenwasser",
      "Tom Laiso"
     ],
     "a": [
      "Mickey Cook",
      "Zach Hollmann"
     ]
    }
   ],
   "subs": [
    "Lizz Dunn",
    "Stefanie Sohosky",
    "Anthony Bradford Bisignano",
    "Nick Babinsky"
   ]
  },
  {
   "result": "away",
   "week": 10,
   "home": "Jersey Devil",
   "away": "Dill Dinkers Hatboro The Factory",
   "time": "2026-10-29T19:30:00",
   "complete": true,
   "homePoints": 608,
   "awayPoints": 642,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rachel Berger",
      "Tyler Arsenault"
     ],
     "a": [
      "Rayna Baizman",
      "Kenoa Tio"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Arianna Haresign",
      "Zach Bowe"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Michelle Quach",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Allison Tarnoff",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Lauren Mercado",
      "Matthew Chen"
     ],
     "a": [
      "Nahla Bernhardt",
      "Joel Phillips"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Michelle Quach",
      "Arianna Haresign"
     ],
     "a": [
      "Allison Tarnoff",
      "Kaylyn Swankoski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Rachel Berger",
      "Lauren Mercado"
     ],
     "a": [
      "Rayna Baizman",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Matthew Chen",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Andrew Wakefield",
      "Joel Phillips"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Tyler Arsenault",
      "Zach Bowe"
     ],
     "a": [
      "Dylan Ashbach",
      "Kenoa Tio"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Michelle Quach",
      "Zach Bowe"
     ],
     "a": [
      "Rayna Baizman",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Matthew Chen"
     ],
     "a": [
      "Allison Tarnoff",
      "Kenoa Tio"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Lauren Mercado",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Nahla Bernhardt",
      "Joel Phillips"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Arianna Haresign",
      "Michelle Quach"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Lauren Mercado"
     ],
     "a": [
      "Allison Tarnoff",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Zach Bowe",
      "Matthew Chen"
     ],
     "a": [
      "Andrew Wakefield",
      "Kenoa Tio"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 29,
     "as": 27,
     "h": [
      "Tyler Arsenault",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Dylan Ashbach",
      "Joel Phillips"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Lauren Mercado",
      "Matthew Chen"
     ],
     "a": [
      "Rayna Baizman",
      "Joel Phillips"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Michelle Quach",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Allison Tarnoff",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Zach Bowe"
     ],
     "a": [
      "Nahla Bernhardt",
      "Kenoa Tio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Arianna Haresign",
      "Rachel Berger"
     ],
     "a": [
      "Allison Tarnoff",
      "Kaylyn Swankoski"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Lauren Mercado",
      "Michelle Quach"
     ],
     "a": [
      "Rayna Baizman",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Caleb Perry-Abner",
      "Matthew Chen"
     ],
     "a": [
      "Kenoa Tio",
      "Joel Phillips"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Tyler Arsenault",
      "Zach Bowe"
     ],
     "a": [
      "Dylan Ashbach",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Lauren Mercado",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Allison Tarnoff",
      "Joel Phillips"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Arianna Haresign",
      "Zach Bowe"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Andrew Wakefield"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Michelle Quach",
      "Tyler Arsenault"
     ],
     "a": [
      "Rayna Baizman",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Matthew Chen"
     ],
     "a": [
      "Nahla Bernhardt",
      "Kenoa Tio"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Michelle Quach",
      "Rachel Berger"
     ],
     "a": [
      "Allison Tarnoff",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Arianna Haresign",
      "Lauren Mercado"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Matthew Chen",
      "Zach Bowe"
     ],
     "a": [
      "Andrew Wakefield",
      "Joel Phillips"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Caleb Perry-Abner",
      "Tyler Arsenault"
     ],
     "a": [
      "Dylan Ashbach",
      "Kenoa Tio"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 11,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Flemington",
   "time": "2026-11-04T19:00:00",
   "complete": true,
   "homePoints": 664,
   "awayPoints": 534,
   "homeGW": 26,
   "awayGW": 6,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Zoe Ousouljoglou",
      "Chris Long"
     ],
     "a": [
      "Melissa Dardani",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Amy Yan",
      "James Cannizzaro"
     ],
     "a": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Gissel Escalante",
      "Jason Makarevic"
     ],
     "a": [
      "Aimee Castellano",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ally Yan",
      "Camrin Cronheim"
     ],
     "a": [
      "Layla Darian",
      "Tim Dowd"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Anisha Malhotra",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Gissel Escalante",
      "Ally Yan"
     ],
     "a": [
      "Aimee Castellano",
      "Layla Darian"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Chris Long",
      "James Cannizzaro"
     ],
     "a": [
      "Ross Switkes",
      "Patrick Ryan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ],
     "a": [
      "Thomas Connolly",
      "Tim Dowd"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Gissel Escalante",
      "Jason Makarevic"
     ],
     "a": [
      "Melissa Dardani",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ],
     "a": [
      "Kelly Arvidson",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Amy Yan",
      "James Cannizzaro"
     ],
     "a": [
      "Aimee Castellano",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Zoe Ousouljoglou",
      "Chris Long"
     ],
     "a": [
      "Layla Darian",
      "Tim Dowd"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Anisha Malhotra",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Ally Yan",
      "Amy Yan"
     ],
     "a": [
      "Aimee Castellano",
      "Layla Darian"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Chris Long",
      "James Cannizzaro"
     ],
     "a": [
      "Ross Switkes",
      "Thomas Connolly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ],
     "a": [
      "Tim Dowd",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Zoe Ousouljoglou",
      "Camrin Cronheim"
     ],
     "a": [
      "Melissa Dardani",
      "Patrick Ryan"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Ally Yan",
      "James Cannizzaro"
     ],
     "a": [
      "Kelly Arvidson",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anisha Malhotra",
      "Jason Makarevic"
     ],
     "a": [
      "Aimee Castellano",
      "Tim Dowd"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Gissel Escalante",
      "Chris Long"
     ],
     "a": [
      "Layla Darian",
      "Ross Switkes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ],
     "a": [
      "Melissa Dardani",
      "Aimee Castellano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Ally Yan",
      "Amy Yan"
     ],
     "a": [
      "Kelly Arvidson",
      "Layla Darian"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Chris Long",
      "Jason Makarevic"
     ],
     "a": [
      "Ross Switkes",
      "Thomas Connolly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 29,
     "as": 27,
     "h": [
      "Camrin Cronheim",
      "James Cannizzaro"
     ],
     "a": [
      "Patrick Ryan",
      "Tim Dowd"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Amy Yan",
      "Jason Makarevic"
     ],
     "a": [
      "Melissa Dardani",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Zoe Ousouljoglou",
      "Camrin Cronheim"
     ],
     "a": [
      "Kelly Arvidson",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ally Yan",
      "James Cannizzaro"
     ],
     "a": [
      "Aimee Castellano",
      "Tim Dowd"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Gissel Escalante",
      "Chris Long"
     ],
     "a": [
      "Layla Darian",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ],
     "a": [
      "Melissa Dardani",
      "Layla Darian"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Amy Yan",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Aimee Castellano",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Camrin Cronheim",
      "James Cannizzaro"
     ],
     "a": [
      "Ross Switkes",
      "Patrick Ryan"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Chris Long",
      "Jason Makarevic"
     ],
     "a": [
      "Thomas Connolly",
      "Tim Dowd"
     ]
    }
   ],
   "subs": [
    "Layla Darian"
   ]
  },
  {
   "result": null,
   "week": 11,
   "home": "Home Court",
   "away": "Pickle House",
   "time": "2026-11-04T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "mixed",
     "h": [
      "Amanda Kiszonak",
      "Austin Williams"
     ],
     "a": [
      "Emily Babinsky",
      "Nick Babinsky"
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
     "t": "mixed",
     "h": [
      "Sheila Siu",
      "Hany Ibrahim"
     ],
     "a": [
      "Lissa Eagles",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Lynda Tomaru",
      "Ken Velarde"
     ],
     "a": [
      "Taylor Hartman",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Caitlyn Moore",
      "Elliot Stevens"
     ],
     "a": [
      "Kerrin Maurer",
      "Dipen Bhatt"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kiszonak",
      "Caitlyn Moore"
     ],
     "a": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "hSub": [
      1,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Sheila Siu",
      "Lynda Tomaru"
     ],
     "a": [
      "Emily Babinsky",
      "Kerrin Maurer"
     ]
    },
    {
     "t": "male",
     "h": [
      "Austin Williams",
      "Hany Ibrahim"
     ],
     "a": [
      "Zach Hollmann",
      "Nick Babinsky"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Elliot Stevens",
      "Ken Velarde"
     ],
     "a": [
      "Dipen Bhatt",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Amanda Kiszonak",
      "Austin Williams"
     ],
     "a": [
      "Emily Babinsky",
      "Nick Babinsky"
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
     "t": "mixed",
     "h": [
      "Sheila Siu",
      "Hany Ibrahim"
     ],
     "a": [
      "Lissa Eagles",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Lynda Tomaru",
      "Aidan Jackson"
     ],
     "a": [
      "Taylor Hartman",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Caitlyn Moore",
      "Elliot Stevens"
     ],
     "a": [
      "Kerrin Maurer",
      "Dipen Bhatt"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Amanda Kiszonak",
      "Caitlyn Moore"
     ],
     "a": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "hSub": [
      1,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Sheila Siu",
      "Lynda Tomaru"
     ],
     "a": [
      "Kerrin Maurer",
      "Emily Babinsky"
     ]
    },
    {
     "t": "male",
     "h": [
      "Hany Ibrahim",
      "Elliot Stevens"
     ],
     "a": [
      "Chris Damato",
      "Nick Babinsky"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Ken Velarde",
      "Aidan Jackson"
     ],
     "a": [
      "Mickey Cook",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Sheila Siu",
      "Aidan Jackson"
     ],
     "a": [
      "Taylor Hartman",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Lynda Tomaru",
      "Ken Velarde"
     ],
     "a": [
      "Lissa Eagles",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Amanda Kiszonak",
      "Elliot Stevens"
     ],
     "a": [
      "Emily Babinsky",
      "Dipen Bhatt"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Caitlyn Moore",
      "Austin Williams"
     ],
     "a": [
      "Kerrin Maurer",
      "Zach Hollmann"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Lynda Tomaru",
      "Amanda Kiszonak"
     ],
     "a": [
      "Taylor Hartman",
      "Emily Babinsky"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Sheila Siu",
      "Caitlyn Moore"
     ],
     "a": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Aidan Jackson",
      "Elliot Stevens"
     ],
     "a": [
      "Nick Babinsky",
      "Zach Hollmann"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Austin Williams",
      "Ken Velarde"
     ],
     "a": [
      "Chris Damato",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Caitlyn Moore",
      "Austin Williams"
     ],
     "a": [
      "Taylor Hartman",
      "Chris Damato"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Amanda Kiszonak",
      "Elliot Stevens"
     ],
     "a": [
      "Lissa Eagles",
      "Nick Babinsky"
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
     "t": "mixed",
     "h": [
      "Sheila Siu",
      "Ken Velarde"
     ],
     "a": [
      "Emily Babinsky",
      "Mickey Cook"
     ]
    },
    {
     "t": "mixed",
     "h": [
      "Lynda Tomaru",
      "Aidan Jackson"
     ],
     "a": [
      "Kerrin Maurer",
      "Zach Hollmann"
     ]
    },
    {
     "t": "female",
     "h": [
      "Lynda Tomaru",
      "Amanda Kiszonak"
     ],
     "a": [
      "Taylor Hartman",
      "Emily Babinsky"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Sheila Siu",
      "Caitlyn Moore"
     ],
     "a": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Hany Ibrahim",
      "Ken Velarde"
     ],
     "a": [
      "Chris Damato",
      "Zach Hollmann"
     ]
    },
    {
     "t": "male",
     "h": [
      "Aidan Jackson",
      "Austin Williams"
     ],
     "a": [
      "Mickey Cook",
      "Dipen Bhatt"
     ]
    }
   ]
  },
  {
   "result": "home",
   "week": 11,
   "home": "Bounce Malvern",
   "away": "Dill Dinkers Hatboro Aces",
   "time": "2026-11-04T19:30:00",
   "complete": true,
   "homePoints": 665,
   "awayPoints": 540,
   "homeGW": 23,
   "awayGW": 9,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Scotland Reynolds",
      "Lou Frignito"
     ],
     "a": [
      "Julia Plein",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Sarah Ross",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Chris Tabeling"
     ],
     "a": [
      "Claudya Elefante",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Nam Barsh",
      "Vince Ha"
     ],
     "a": [
      "Erika Richards",
      "Adam Beck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Yuki Kim",
      "Sarah Kline"
     ],
     "a": [
      "Claudya Elefante",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Nam Barsh",
      "Megan Harvey"
     ],
     "a": [
      "Erika Richards",
      "Sarah Ross"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "Ryan Rosen",
      "Anushk Gupta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Lou Frignito",
      "Vince Ha"
     ],
     "a": [
      "Adam Beck",
      "Robert Schimony"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sarah Kline",
      "Lou Frignito"
     ],
     "a": [
      "Sarah Ross",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Julia Plein",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Scotland Reynolds",
      "Chris Tabeling"
     ],
     "a": [
      "Erika Richards",
      "Robert Schimony"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Nam Barsh",
      "Vince Ha"
     ],
     "a": [
      "Alyssa Tartaglia",
      "William Lee"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Yuki Kim",
      "Scotland Reynolds"
     ],
     "a": [
      "Sarah Ross",
      "Claudya Elefante"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Sarah Kline",
      "Megan Harvey"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Julia Plein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Lou Frignito",
      "Vince Ha"
     ],
     "a": [
      "Ryan Rosen",
      "Anushk Gupta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "William Lee",
      "Robert Schimony"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Yuki Kim",
      "Lou Frignito"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Nam Barsh",
      "Nick Meale"
     ],
     "a": [
      "Julia Plein",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Scotland Reynolds",
      "Chris Tabeling"
     ],
     "a": [
      "Claudya Elefante",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Megan Harvey",
      "Vince Ha"
     ],
     "a": [
      "Erika Richards",
      "Ryan Rosen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Scotland Reynolds",
      "Sarah Kline"
     ],
     "a": [
      "Claudya Elefante",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Nam Barsh",
      "Megan Harvey"
     ],
     "a": [
      "Sarah Ross",
      "Erika Richards"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Nick Meale",
      "Lou Frignito"
     ],
     "a": [
      "Adam Beck",
      "William Lee"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Chris Tabeling",
      "Vince Ha"
     ],
     "a": [
      "Robert Schimony",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Yuki Kim",
      "Vince Ha"
     ],
     "a": [
      "Claudya Elefante",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Nam Barsh",
      "Lou Frignito"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Robert Schimony"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Scotland Reynolds",
      "Nick Meale"
     ],
     "a": [
      "Sarah Ross",
      "Ryan Rosen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Megan Harvey",
      "Chris Tabeling"
     ],
     "a": [
      "Julia Plein",
      "Anushk Gupta"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Yuki Kim",
      "Megan Harvey"
     ],
     "a": [
      "Erika Richards",
      "Claudya Elefante"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Scotland Reynolds",
      "Sarah Kline"
     ],
     "a": [
      "Sarah Ross",
      "Julia Plein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Nick Meale",
      "Lou Frignito"
     ],
     "a": [
      "Adam Beck",
      "Robert Schimony"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Chris Tabeling",
      "Vince Ha"
     ],
     "a": [
      "William Lee",
      "Ryan Rosen"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 11,
   "home": "Jersey Pickleball Club",
   "away": "Monroe",
   "time": "2026-11-04T19:30:00",
   "complete": true,
   "homePoints": 591,
   "awayPoints": 549,
   "homeGW": 21,
   "awayGW": 11,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Catherine Stewart",
      "Tom Laiso"
     ],
     "a": [
      "Richa Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Simon Rosenwasser"
     ],
     "a": [
      "Sophia Kaufmann",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Margaret Robb",
      "Vladyslav Dubinin"
     ],
     "a": [
      "Amalia Ditrapani",
      "Maanav Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Adrienne Butrymowicz",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Amanda Kahriman",
      "Ali Husain"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Eva Danieli",
      "Margaret Robb"
     ],
     "a": [
      "Richa Shah",
      "Morgan Fishman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Catherine Stewart",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Sebastian Ferrer",
      "Simon Rosenwasser"
     ],
     "a": [
      "Maanav Shah",
      "Eric Lin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Tom Laiso",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Dilan Shah",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Eva Danieli",
      "Tom Laiso"
     ],
     "a": [
      "Sophia Kaufmann",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Catherine Stewart",
      "Sebastian Ferrer"
     ],
     "a": [
      "Richa Shah",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Margaret Robb",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Amalia Ditrapani",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 1,
     "hs": 6,
     "as": 2,
     "h": [
      "Adrienne Butrymowicz",
      "Vladyslav Dubinin"
     ],
     "a": [
      "Morgan Fishman",
      "Maanav Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Amanda Kahriman",
      "Amalia Ditrapani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Eva Danieli",
      "Margaret Robb"
     ],
     "a": [
      "Sophia Kaufmann",
      "Morgan Fishman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Kevin Wysoczynski",
      "Simon Rosenwasser"
     ],
     "a": [
      "Eric Lin",
      "Dilan Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Sebastian Ferrer",
      "Tom Laiso"
     ],
     "a": [
      "Ali Husain",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Margaret Robb",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Richa Shah",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Catherine Stewart",
      "Tom Laiso"
     ],
     "a": [
      "Sophia Kaufmann",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Adrienne Butrymowicz",
      "Sebastian Ferrer"
     ],
     "a": [
      "Amanda Kahriman",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Vladyslav Dubinin"
     ],
     "a": [
      "Morgan Fishman",
      "Anthony Ursino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Eva Danieli",
      "Catherine Stewart"
     ],
     "a": [
      "Amalia Ditrapani",
      "Sophia Kaufmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Margaret Robb",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Amanda Kahriman",
      "Richa Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Simon Rosenwasser",
      "Sebastian Ferrer"
     ],
     "a": [
      "Anthony Ursino",
      "Dilan Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Vladyslav Dubinin",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Ali Husain",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Eva Danieli",
      "Vladyslav Dubinin"
     ],
     "a": [
      "Morgan Fishman",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Adrienne Butrymowicz",
      "Sebastian Ferrer"
     ],
     "a": [
      "Amalia Ditrapani",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Simon Rosenwasser"
     ],
     "a": [
      "Amanda Kahriman",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Margaret Robb",
      "Tom Laiso"
     ],
     "a": [
      "Richa Shah",
      "Eric Lin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Catherine Stewart"
     ],
     "a": [
      "Amanda Kahriman",
      "Morgan Fishman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Margaret Robb",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Amalia Ditrapani",
      "Sophia Kaufmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sebastian Ferrer",
      "Vladyslav Dubinin"
     ],
     "a": [
      "Eric Lin",
      "Ali Husain"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Simon Rosenwasser",
      "Tom Laiso"
     ],
     "a": [
      "Anthony Ursino",
      "Dilan Shah"
     ]
    }
   ],
   "subs": [
    "Vladyslav Dubinin"
   ]
  },
  {
   "result": "home",
   "week": 11,
   "home": "Bounce Philly",
   "away": "Jersey Devil",
   "time": "2026-11-04T19:30:00",
   "complete": true,
   "homePoints": 625,
   "awayPoints": 594,
   "homeGW": 18,
   "awayGW": 14,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Elysia Price",
      "Alexander Tong"
     ],
     "a": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Alex Abad",
      "William Hayes"
     ],
     "a": [
      "Maeve Mcgowan",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Charlotte Healey",
      "Zachary Lessner"
     ],
     "a": [
      "Michelle Quach",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Rachel Alfano",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Michaela Pierznik",
      "Matthew Matro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Alyssa Boyle",
      "Alex Abad"
     ],
     "a": [
      "Arianna Haresign",
      "Michelle Quach"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Rachel Alfano",
      "Elysia Price"
     ],
     "a": [
      "Michaela Pierznik",
      "Rachel Berger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Zachary Lessner",
      "Bruno Casino"
     ],
     "a": [
      "Zach Bowe",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Dustin Rabinowitz",
      "William Hayes"
     ],
     "a": [
      "Matthew Chen",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "Alexander Tong"
     ],
     "a": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Alyssa Boyle",
      "William Hayes"
     ],
     "a": [
      "Maeve Mcgowan",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Elysia Price",
      "Zachary Lessner"
     ],
     "a": [
      "Michaela Pierznik",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Alex Abad",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Rachel Berger",
      "Matthew Matro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "Alex Abad"
     ],
     "a": [
      "Arianna Haresign",
      "Maeve Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ],
     "a": [
      "Michelle Quach",
      "Rachel Berger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "William Hayes",
      "Alexander Tong"
     ],
     "a": [
      "Zach Bowe",
      "Matthew Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Bruno Casino",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Matthew Matro",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Alyssa Boyle",
      "William Hayes"
     ],
     "a": [
      "Arianna Haresign",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Elysia Price",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Maeve Mcgowan",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Charlotte Healey",
      "Alexander Tong"
     ],
     "a": [
      "Rachel Berger",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Rachel Alfano",
      "Zachary Lessner"
     ],
     "a": [
      "Michaela Pierznik",
      "Johny Mario"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ],
     "a": [
      "Michaela Pierznik",
      "Rachel Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Alex Abad",
      "Charlotte Healey"
     ],
     "a": [
      "Maeve Mcgowan",
      "Michelle Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Bruno Casino",
      "William Hayes"
     ],
     "a": [
      "Tyler Arsenault",
      "Matthew Matro"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Dustin Rabinowitz",
      "Alexander Tong"
     ],
     "a": [
      "Matthew Chen",
      "Johny Mario"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rachel Alfano",
      "Dustin Rabinowitz"
     ],
     "a": [
      "Michaela Pierznik",
      "Matthew Matro"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Charlotte Healey",
      "Bruno Casino"
     ],
     "a": [
      "Michelle Quach",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Alyssa Boyle",
      "Zachary Lessner"
     ],
     "a": [
      "Arianna Haresign",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Elysia Price",
      "Alexander Tong"
     ],
     "a": [
      "Rachel Berger",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Alyssa Boyle",
      "Alex Abad"
     ],
     "a": [
      "Arianna Haresign",
      "Maeve Mcgowan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Elysia Price",
      "Rachel Alfano"
     ],
     "a": [
      "Michaela Pierznik",
      "Michelle Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Bruno Casino",
      "Zachary Lessner"
     ],
     "a": [
      "Matthew Chen",
      "Zach Bowe"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "William Hayes",
      "Alexander Tong"
     ],
     "a": [
      "Tyler Arsenault",
      "Johny Mario"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 11,
   "home": "Jersey Pickleball Club",
   "away": "Jersey Devil",
   "time": "2026-11-08T12:00:00",
   "complete": true,
   "homePoints": 563,
   "awayPoints": 631,
   "homeGW": 13,
   "awayGW": 19,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Tom Laiso"
     ],
     "a": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Eva Danieli",
      "Vladyslav Dubinin"
     ],
     "a": [
      "Kylie Lupica",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Adrienne Butrymowicz",
      "Shahar Gelber"
     ],
     "a": [
      "Rachel Berger",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Joey Angelson",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Lauren Mercado",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Arianna Haresign",
      "Lauren Mercado"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Eva Danieli",
      "Joey Angelson"
     ],
     "a": [
      "Rachel Berger",
      "Kylie Lupica"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Tom Laiso",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Zach Bowe",
      "Stephen Conger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Vladyslav Dubinin",
      "Shahar Gelber"
     ],
     "a": [
      "Tyler Arsenault",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Catherine Stewart",
      "Tom Laiso"
     ],
     "a": [
      "Arianna Haresign",
      "Stephen Conger"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Adrienne Butrymowicz",
      "Shahar Gelber"
     ],
     "a": [
      "Rachel Berger",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Joey Angelson",
      "Vladyslav Dubinin"
     ],
     "a": [
      "Kylie Lupica",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Lauren Mercado",
      "Zach Bowe"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Catherine Stewart",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Arianna Haresign",
      "Lauren Mercado"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Joey Angelson"
     ],
     "a": [
      "Rachel Berger",
      "Kylie Lupica"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Shahar Gelber",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Stephen Conger",
      "Zach Bowe"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Tom Laiso",
      "Vladyslav Dubinin"
     ],
     "a": [
      "Tyler Arsenault",
      "Matthew Chen"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Shahar Gelber"
     ],
     "a": [
      "Arianna Haresign",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Catherine Stewart",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Rachel Berger",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Adrienne Butrymowicz",
      "Tom Laiso"
     ],
     "a": [
      "Kylie Lupica",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Vladyslav Dubinin"
     ],
     "a": [
      "Lauren Mercado",
      "Matthew Chen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Joey Angelson"
     ],
     "a": [
      "Kylie Lupica",
      "Arianna Haresign"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Eva Danieli",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Rachel Berger",
      "Lauren Mercado"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Tom Laiso",
      "Shahar Gelber"
     ],
     "a": [
      "Matthew Chen",
      "Zach Bowe"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kevin Wysoczynski",
      "Vladyslav Dubinin"
     ],
     "a": [
      "Caleb Perry-Abner",
      "Stephen Conger"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Shahar Gelber"
     ],
     "a": [
      "Arianna Haresign",
      "Zach Bowe"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Catherine Stewart",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Kylie Lupica",
      "Tyler Arsenault"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Eva Danieli",
      "Tom Laiso"
     ],
     "a": [
      "Rachel Berger",
      "Stephen Conger"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Adrienne Butrymowicz",
      "Vladyslav Dubinin"
     ],
     "a": [
      "Lauren Mercado",
      "Caleb Perry-Abner"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Catherine Stewart",
      "Joey Angelson"
     ],
     "a": [
      "Arianna Haresign",
      "Rachel Berger"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Eva Danieli",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Lauren Mercado",
      "Kylie Lupica"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Tom Laiso",
      "Shahar Gelber"
     ],
     "a": [
      "Tyler Arsenault",
      "Stephen Conger"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Vladyslav Dubinin",
      "Kevin Wysoczynski"
     ],
     "a": [
      "Matthew Chen",
      "Caleb Perry-Abner"
     ]
    }
   ],
   "subs": [
    "Shahar Gelber",
    "Vladyslav Dubinin",
    "Kylie Lupica"
   ]
  },
  {
   "result": "home",
   "week": 12,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Dill Dinkers Hatboro Aces",
   "time": "2026-11-11T19:00:00",
   "complete": true,
   "homePoints": 672,
   "awayPoints": 572,
   "homeGW": 25,
   "awayGW": 7,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Anisha Malhotra",
      "Jason Makarevic"
     ],
     "a": [
      "Helen Liu",
      "Robert Schimony"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Zoe Ousouljoglou",
      "Chris Long"
     ],
     "a": [
      "Claudya Elefante",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Amy Yan",
      "Sidd Pathare"
     ],
     "a": [
      "Erika Richards",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Ally Yan",
      "James Cannizzaro"
     ],
     "a": [
      "Julia Plein",
      "William Lee"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Amy Yan",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Claudya Elefante",
      "Helen Liu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ally Yan",
      "Anisha Malhotra"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Erika Richards"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jason Makarevic",
      "Chris Long"
     ],
     "a": [
      "Robert Schimony",
      "Anushk Gupta"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sidd Pathare",
      "James Cannizzaro"
     ],
     "a": [
      "Adam Beck",
      "Michael Velez"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Anisha Malhotra",
      "Jason Makarevic"
     ],
     "a": [
      "Claudya Elefante",
      "Adam Beck"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Amy Yan",
      "Sidd Pathare"
     ],
     "a": [
      "Julia Plein",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Zoe Ousouljoglou",
      "Chris Long"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Michael Velez"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ally Yan",
      "James Cannizzaro"
     ],
     "a": [
      "Helen Liu",
      "William Lee"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Ally Yan",
      "Anisha Malhotra"
     ],
     "a": [
      "Erika Richards",
      "Julia Plein"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Amy Yan",
      "Zoe Ousouljoglou"
     ],
     "a": [
      "Claudya Elefante",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Chris Long",
      "Jason Makarevic"
     ],
     "a": [
      "Anushk Gupta",
      "William Lee"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sidd Pathare",
      "James Cannizzaro"
     ],
     "a": [
      "Robert Schimony",
      "Michael Velez"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Zoe Ousouljoglou",
      "James Cannizzaro"
     ],
     "a": [
      "Claudya Elefante",
      "Michael Velez"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ally Yan",
      "Sidd Pathare"
     ],
     "a": [
      "Helen Liu",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Amy Yan",
      "Jason Makarevic"
     ],
     "a": [
      "Erika Richards",
      "Robert Schimony"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anisha Malhotra",
      "Chris Long"
     ],
     "a": [
      "Julia Plein",
      "Adam Beck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Amy Yan",
      "Ally Yan"
     ],
     "a": [
      "Julia Plein",
      "Helen Liu"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Zoe Ousouljoglou",
      "Anisha Malhotra"
     ],
     "a": [
      "Erika Richards",
      "Alyssa Tartaglia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Jason Makarevic",
      "Sidd Pathare"
     ],
     "a": [
      "Robert Schimony",
      "Adam Beck"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Chris Long",
      "James Cannizzaro"
     ],
     "a": [
      "Michael Velez",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ally Yan",
      "Sidd Pathare"
     ],
     "a": [
      "Alyssa Tartaglia",
      "William Lee"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Anisha Malhotra",
      "Chris Long"
     ],
     "a": [
      "Claudya Elefante",
      "Anushk Gupta"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Zoe Ousouljoglou",
      "James Cannizzaro"
     ],
     "a": [
      "Helen Liu",
      "Michael Velez"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Amy Yan",
      "Jason Makarevic"
     ],
     "a": [
      "Julia Plein",
      "Adam Beck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Zoe Ousouljoglou",
      "Anisha Malhotra"
     ],
     "a": [
      "Claudya Elefante",
      "Erika Richards"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ally Yan",
      "Amy Yan"
     ],
     "a": [
      "Alyssa Tartaglia",
      "Helen Liu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jason Makarevic",
      "Sidd Pathare"
     ],
     "a": [
      "Anushk Gupta",
      "William Lee"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Chris Long",
      "James Cannizzaro"
     ],
     "a": [
      "Robert Schimony",
      "Adam Beck"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 12,
   "home": "Jersey Devil",
   "away": "Bounce Malvern",
   "time": "2026-11-11T19:30:00",
   "complete": true,
   "homePoints": 668,
   "awayPoints": 586,
   "homeGW": 21,
   "awayGW": 11,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Michelle Quach",
      "Matthew Matro"
     ],
     "a": [
      "Scotland Reynolds",
      "Zyril Carilo"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Maeve Mcgowan",
      "Matthew Chen"
     ],
     "a": [
      "Nam Barsh",
      "Vaughn Lawrence"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Michaela Pierznik",
      "Johny Mario"
     ],
     "a": [
      "Teresa Wang",
      "Andre Cristobal"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Michaela Pierznik",
      "Rachel Berger"
     ],
     "a": [
      "Nam Barsh",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Arianna Haresign",
      "Michelle Quach"
     ],
     "a": [
      "Yuki Kim",
      "Teresa Wang"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Matthew Chen",
      "Johny Mario"
     ],
     "a": [
      "Nick Meale",
      "Vince Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Caleb Perry-Abner",
      "Tyler Arsenault"
     ],
     "a": [
      "Zyril Carilo",
      "Vaughn Lawrence"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Maeve Mcgowan",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Nam Barsh",
      "Vaughn Lawrence"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Michaela Pierznik",
      "Tyler Arsenault"
     ],
     "a": [
      "Teresa Wang",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Arianna Haresign",
      "Matthew Chen"
     ],
     "a": [
      "Yuki Kim",
      "Andre Cristobal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 32,
     "as": 30,
     "h": [
      "Rachel Berger",
      "Matthew Matro"
     ],
     "a": [
      "Harriet Levin",
      "Zyril Carilo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Arianna Haresign",
      "Michelle Quach"
     ],
     "a": [
      "Teresa Wang",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Michaela Pierznik",
      "Maeve Mcgowan"
     ],
     "a": [
      "Harriet Levin",
      "Yuki Kim"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Tyler Arsenault",
      "Matthew Chen"
     ],
     "a": [
      "Vince Ha",
      "Nick Meale"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Johny Mario",
      "Matthew Matro"
     ],
     "a": [
      "Zyril Carilo",
      "Vaughn Lawrence"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Maeve Mcgowan",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Harriet Levin",
      "Vaughn Lawrence"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Michaela Pierznik",
      "Johny Mario"
     ],
     "a": [
      "Teresa Wang",
      "Zyril Carilo"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Rachel Berger",
      "Matthew Matro"
     ],
     "a": [
      "Scotland Reynolds",
      "Andre Cristobal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Arianna Haresign",
      "Tyler Arsenault"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Michelle Quach",
      "Rachel Berger"
     ],
     "a": [
      "Nam Barsh",
      "Harriet Levin"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Arianna Haresign",
      "Maeve Mcgowan"
     ],
     "a": [
      "Yuki Kim",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Matthew Chen",
      "Johny Mario"
     ],
     "a": [
      "Vaughn Lawrence",
      "Andre Cristobal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Caleb Perry-Abner",
      "Tyler Arsenault"
     ],
     "a": [
      "Nick Meale",
      "Zyril Carilo"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Arianna Haresign",
      "Matthew Chen"
     ],
     "a": [
      "Yuki Kim",
      "Andre Cristobal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Rachel Berger",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Harriet Levin",
      "Vaughn Lawrence"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Michelle Quach",
      "Matthew Matro"
     ],
     "a": [
      "Nam Barsh",
      "Zyril Carilo"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Michaela Pierznik",
      "Tyler Arsenault"
     ],
     "a": [
      "Scotland Reynolds",
      "Nick Meale"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Michelle Quach",
      "Michaela Pierznik"
     ],
     "a": [
      "Teresa Wang",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Rachel Berger",
      "Maeve Mcgowan"
     ],
     "a": [
      "Harriet Levin",
      "Nam Barsh"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Matthew Chen",
      "Caleb Perry-Abner"
     ],
     "a": [
      "Nick Meale",
      "Zyril Carilo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Matthew Matro",
      "Johny Mario"
     ],
     "a": [
      "Vaughn Lawrence",
      "Andre Cristobal"
     ]
    }
   ],
   "subs": [
    "Andre Cristobal",
    "Vaughn Lawrence"
   ]
  },
  {
   "result": "away",
   "week": 12,
   "home": "ACE Moorestown",
   "away": "Dill Dinkers Hatboro The Factory",
   "time": "2026-11-11T19:30:00",
   "complete": true,
   "homePoints": 600,
   "awayPoints": 630,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Stacy Walkowitz",
      "Alex Szczepkowski"
     ],
     "a": [
      "Hannah Nussbaum",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Annemarie Mccartney",
      "Manny Lai"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Anita Buggins",
      "Hector Irizarry"
     ],
     "a": [
      "Allison Tarnoff",
      "Jordan Long"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Shelah Wallace",
      "Garv Singhal"
     ],
     "a": [
      "Nahla Bernhardt",
      "Varun Prakash"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Annemarie Mccartney",
      "Brittany Hall"
     ],
     "a": [
      "Hannah Nussbaum",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anita Buggins",
      "Shelah Wallace"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Alex Szczepkowski",
      "Manny Lai"
     ],
     "a": [
      "Dylan Ashbach",
      "Varun Prakash"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Garv Singhal",
      "Ben Mead"
     ],
     "a": [
      "Jonah Fliegelman",
      "Jordan Long"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Stacy Walkowitz",
      "Manny Lai"
     ],
     "a": [
      "Rayna Baizman",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Brittany Hall",
      "Nathan Law"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Annemarie Mccartney",
      "Hector Irizarry"
     ],
     "a": [
      "Allison Tarnoff",
      "Jordan Long"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Anita Buggins",
      "Alex Szczepkowski"
     ],
     "a": [
      "Nahla Bernhardt",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Brittany Hall"
     ],
     "a": [
      "Hannah Nussbaum",
      "Allison Tarnoff"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Anita Buggins",
      "Stacy Walkowitz"
     ],
     "a": [
      "Rayna Baizman",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Hector Irizarry",
      "Garv Singhal"
     ],
     "a": [
      "Dylan Ashbach",
      "Varun Prakash"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Manny Lai",
      "Nathan Law"
     ],
     "a": [
      "Jordan Long",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Brittany Hall",
      "Alex Szczepkowski"
     ],
     "a": [
      "Hannah Nussbaum",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Hector Irizarry"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Jordan Long"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Stacy Walkowitz",
      "Nathan Law"
     ],
     "a": [
      "Nahla Bernhardt",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Anita Buggins",
      "Ben Mead"
     ],
     "a": [
      "Allison Tarnoff",
      "Varun Prakash"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Shelah Wallace",
      "Anita Buggins"
     ],
     "a": [
      "Hannah Nussbaum",
      "Rayna Baizman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Annemarie Mccartney",
      "Stacy Walkowitz"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Allison Tarnoff"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Alex Szczepkowski",
      "Manny Lai"
     ],
     "a": [
      "Dylan Ashbach",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ben Mead",
      "Garv Singhal"
     ],
     "a": [
      "Jordan Long",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Brittany Hall",
      "Ben Mead"
     ],
     "a": [
      "Rayna Baizman",
      "Varun Prakash"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Annemarie Mccartney",
      "Nathan Law"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Jordan Long"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Stacy Walkowitz",
      "Garv Singhal"
     ],
     "a": [
      "Nahla Bernhardt",
      "Dylan Ashbach"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Shelah Wallace",
      "Alex Szczepkowski"
     ],
     "a": [
      "Allison Tarnoff",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Annemarie Mccartney",
      "Brittany Hall"
     ],
     "a": [
      "Hannah Nussbaum",
      "Nahla Bernhardt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Shelah Wallace",
      "Stacy Walkowitz"
     ],
     "a": [
      "Kaylyn Swankoski",
      "Rayna Baizman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Nathan Law",
      "Garv Singhal"
     ],
     "a": [
      "Dylan Ashbach",
      "Jonah Fliegelman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Alex Szczepkowski",
      "Ben Mead"
     ],
     "a": [
      "Jordan Long",
      "Varun Prakash"
     ]
    }
   ],
   "subs": [
    "Alex Szczepkowski",
    "Jordan Long"
   ]
  },
  {
   "result": "home",
   "week": 12,
   "home": "Jersey Pickleball Club",
   "away": "Home Court",
   "time": "2026-11-11T19:30:00",
   "complete": true,
   "homePoints": 631,
   "awayPoints": 597,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Joey Angelson",
      "Thomas Dill"
     ],
     "a": [
      "Kara Infante",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Margaret Robb",
      "Sebastian Ferrer"
     ],
     "a": [
      "Kathy Behrmann",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Shahar Gelber"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Adrienne Butrymowicz",
      "Tom Laiso"
     ],
     "a": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Adrienne Butrymowicz",
      "Joey Angelson"
     ],
     "a": [
      "Kara Infante",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Eva Danieli",
      "Margaret Robb"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Jen Vorel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Sebastian Ferrer",
      "Thomas Dill"
     ],
     "a": [
      "Austin Williams",
      "Elliot Stevens"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Tom Laiso",
      "Shahar Gelber"
     ],
     "a": [
      "Ken Velarde",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Adrienne Butrymowicz",
      "Thomas Dill"
     ],
     "a": [
      "Kara Infante",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Joey Angelson",
      "Sebastian Ferrer"
     ],
     "a": [
      "Kathy Behrmann",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Margaret Robb",
      "Shahar Gelber"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Tom Laiso"
     ],
     "a": [
      "Ariana Rizvani",
      "Ken Velarde"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Adrienne Butrymowicz",
      "Joey Angelson"
     ],
     "a": [
      "Kara Infante",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Margaret Robb",
      "Eva Danieli"
     ],
     "a": [
      "Jen Vorel",
      "Kathy Behrmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Shahar Gelber",
      "Thomas Dill"
     ],
     "a": [
      "Austin Williams",
      "Noah Goding"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Tom Laiso",
      "Sebastian Ferrer"
     ],
     "a": [
      "Elliot Stevens",
      "Aidan Jackson"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Adrienne Butrymowicz",
      "Sebastian Ferrer"
     ],
     "a": [
      "Kara Infante",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Margaret Robb",
      "Thomas Dill"
     ],
     "a": [
      "Kathy Behrmann",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Eva Danieli",
      "Tom Laiso"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Shahar Gelber"
     ],
     "a": [
      "Ariana Rizvani",
      "Aidan Jackson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Adrienne Butrymowicz",
      "Margaret Robb"
     ],
     "a": [
      "Kara Infante",
      "Jen Vorel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Eva Danieli",
      "Joey Angelson"
     ],
     "a": [
      "Ariana Rizvani",
      "Kathy Behrmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Tom Laiso",
      "Thomas Dill"
     ],
     "a": [
      "Ken Velarde",
      "Aidan Jackson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Shahar Gelber",
      "Sebastian Ferrer"
     ],
     "a": [
      "Elliot Stevens",
      "Noah Goding"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Eva Danieli",
      "Thomas Dill"
     ],
     "a": [
      "Jen Vorel",
      "Austin Williams"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Adrienne Butrymowicz",
      "Sebastian Ferrer"
     ],
     "a": [
      "Kara Infante",
      "Ken Velarde"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Joey Angelson",
      "Tom Laiso"
     ],
     "a": [
      "Ariana Rizvani",
      "Elliot Stevens"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Margaret Robb",
      "Shahar Gelber"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Aidan Jackson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Eva Danieli",
      "Adrienne Butrymowicz"
     ],
     "a": [
      "Kara Infante",
      "Jen Vorel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Joey Angelson",
      "Margaret Robb"
     ],
     "a": [
      "Raneeta Sawhney-Rigby",
      "Ariana Rizvani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Thomas Dill",
      "Sebastian Ferrer"
     ],
     "a": [
      "Austin Williams",
      "Ken Velarde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Tom Laiso",
      "Shahar Gelber"
     ],
     "a": [
      "Aidan Jackson",
      "Elliot Stevens"
     ]
    }
   ],
   "subs": [
    "Shahar Gelber",
    "Thomas Dill"
   ]
  }
 ],
 "playoffs": [
  {
   "result": "home",
   "round": 1,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Flemington",
   "time": "2026-11-18T19:00:00",
   "complete": true,
   "homeSeed": 1,
   "awaySeed": 4,
   "game": 1,
   "homePoints": 650,
   "awayPoints": 492,
   "homeGW": 26,
   "awayGW": 6,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Amy Yan",
      "Jason Makarevic"
     ],
     "a": [
      "Susan Ackley",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gissel Escalante",
      "James Cannizzaro"
     ],
     "a": [
      "Melissa Dardani",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Ally Yan",
      "Camrin Cronheim"
     ],
     "a": [
      "Kelly Arvidson",
      "Sean O'Connell"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Anisha Malhotra",
      "Chris Long"
     ],
     "a": [
      "Aimee Castellano",
      "Robbie Oddy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ],
     "a": [
      "Susan Ackley",
      "Melissa Dardani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ally Yan",
      "Amy Yan"
     ],
     "a": [
      "Kelly Arvidson",
      "Aimee Castellano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ],
     "a": [
      "Sean O'Connell",
      "Ross Switkes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Chris Long",
      "Jason Makarevic"
     ],
     "a": [
      "Robbie Oddy",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Amy Yan",
      "James Cannizzaro"
     ],
     "a": [
      "Susan Ackley",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Ally Yan",
      "Sidd Pathare"
     ],
     "a": [
      "Melissa Dardani",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Gissel Escalante",
      "Jason Makarevic"
     ],
     "a": [
      "Kelly Arvidson",
      "Sean O'Connell"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Anisha Malhotra",
      "Chris Long"
     ],
     "a": [
      "Aimee Castellano",
      "Ross Switkes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gissel Escalante",
      "Anisha Malhotra"
     ],
     "a": [
      "Susan Ackley",
      "Melissa Dardani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ally Yan",
      "Amy Yan"
     ],
     "a": [
      "Kelly Arvidson",
      "Aimee Castellano"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Chris Long",
      "Jason Makarevic"
     ],
     "a": [
      "Ross Switkes",
      "Robbie Oddy"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "James Cannizzaro",
      "Sidd Pathare"
     ],
     "a": [
      "Sean O'Connell",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Gissel Escalante",
      "Chris Long"
     ],
     "a": [
      "Susan Ackley",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ],
     "a": [
      "Melissa Dardani",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Amy Yan",
      "James Cannizzaro"
     ],
     "a": [
      "Kelly Arvidson",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ally Yan",
      "Sidd Pathare"
     ],
     "a": [
      "Aimee Castellano",
      "Patrick Ryan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Anisha Malhotra",
      "Amy Yan"
     ],
     "a": [
      "Susan Ackley",
      "Aimee Castellano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gissel Escalante",
      "Ally Yan"
     ],
     "a": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ],
     "a": [
      "Ross Switkes",
      "Thomas Connolly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Chris Long",
      "James Cannizzaro"
     ],
     "a": [
      "Robbie Oddy",
      "Sean O'Connell"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Gissel Escalante",
      "James Cannizzaro"
     ],
     "a": [
      "Susan Ackley",
      "Robbie Oddy"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Amy Yan",
      "Sidd Pathare"
     ],
     "a": [
      "Melissa Dardani",
      "Ross Switkes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Anisha Malhotra",
      "Camrin Cronheim"
     ],
     "a": [
      "Kelly Arvidson",
      "Thomas Connolly"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Ally Yan",
      "Jason Makarevic"
     ],
     "a": [
      "Aimee Castellano",
      "Sean O'Connell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Anisha Malhotra",
      "Amy Yan"
     ],
     "a": [
      "Susan Ackley",
      "Aimee Castellano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Gissel Escalante",
      "Ally Yan"
     ],
     "a": [
      "Melissa Dardani",
      "Kelly Arvidson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Chris Long",
      "James Cannizzaro"
     ],
     "a": [
      "Robbie Oddy",
      "Thomas Connolly"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "Sidd Pathare"
     ],
     "a": [
      "Ross Switkes",
      "Patrick Ryan"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "round": 1,
   "home": "Bounce Malvern",
   "away": "Bounce Philly",
   "time": "2026-11-18T19:30:00",
   "complete": true,
   "homeSeed": 2,
   "awaySeed": 3,
   "game": 4,
   "homePoints": 633,
   "awayPoints": 592,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Scotland Reynolds",
      "Lou Frignito"
     ],
     "a": [
      "Rachel Alfano",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Vince Ha"
     ],
     "a": [
      "Alex Abad",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Teresa Wang",
      "Chris Tabeling"
     ],
     "a": [
      "Elysia Price",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Charlotte Healey",
      "William Hayes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Scotland Reynolds",
      "Sarah Kline"
     ],
     "a": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Yuki Kim",
      "Teresa Wang"
     ],
     "a": [
      "Charlotte Healey",
      "Alex Abad"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Lou Frignito",
      "Vince Ha"
     ],
     "a": [
      "William Hayes",
      "Alexander Tong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "Zachary Lessner",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Teresa Wang",
      "Chris Tabeling"
     ],
     "a": [
      "Rachel Alfano",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Scotland Reynolds",
      "Lou Frignito"
     ],
     "a": [
      "Alyssa Boyle",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Yuki Kim",
      "Nick Meale"
     ],
     "a": [
      "Elysia Price",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sarah Kline",
      "Vince Ha"
     ],
     "a": [
      "Charlotte Healey",
      "William Hayes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Yuki Kim",
      "Teresa Wang"
     ],
     "a": [
      "Alyssa Boyle",
      "Rachel Alfano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Scotland Reynolds",
      "Sarah Kline"
     ],
     "a": [
      "Alex Abad",
      "Charlotte Healey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Nick Meale",
      "Chris Tabeling"
     ],
     "a": [
      "William Hayes",
      "Alexander Tong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Lou Frignito",
      "Vince Ha"
     ],
     "a": [
      "Zachary Lessner",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Yuki Kim",
      "Vince Ha"
     ],
     "a": [
      "Alyssa Boyle",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Teresa Wang",
      "Nick Meale"
     ],
     "a": [
      "Charlotte Healey",
      "William Hayes"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Scotland Reynolds",
      "Chris Tabeling"
     ],
     "a": [
      "Alex Abad",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Sarah Kline",
      "Lou Frignito"
     ],
     "a": [
      "Elysia Price",
      "Alexander Tong"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Yuki Kim",
      "Scotland Reynolds"
     ],
     "a": [
      "Alyssa Boyle",
      "Alex Abad"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Teresa Wang",
      "Sarah Kline"
     ],
     "a": [
      "Rachel Alfano",
      "Elysia Price"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Lou Frignito",
      "Nick Meale"
     ],
     "a": [
      "William Hayes",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Chris Tabeling",
      "Vince Ha"
     ],
     "a": [
      "Alexander Tong",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sarah Kline",
      "Nick Meale"
     ],
     "a": [
      "Charlotte Healey",
      "Alexander Tong"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Yuki Kim",
      "Lou Frignito"
     ],
     "a": [
      "Alyssa Boyle",
      "Zachary Lessner"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Scotland Reynolds",
      "Chris Tabeling"
     ],
     "a": [
      "Rachel Alfano",
      "Dustin Rabinowitz"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Teresa Wang",
      "Vince Ha"
     ],
     "a": [
      "Elysia Price",
      "William Hayes"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Yuki Kim",
      "Sarah Kline"
     ],
     "a": [
      "Elysia Price",
      "Rachel Alfano"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Teresa Wang",
      "Scotland Reynolds"
     ],
     "a": [
      "Alex Abad",
      "Alyssa Boyle"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lou Frignito",
      "Nick Meale"
     ],
     "a": [
      "Zachary Lessner",
      "William Hayes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Chris Tabeling",
      "Vince Ha"
     ],
     "a": [
      "Alexander Tong",
      "Dustin Rabinowitz"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "round": 1,
   "home": "Dill Dinkers Hatboro The Factory",
   "away": "ACE Moorestown",
   "time": "2026-11-18T19:30:00",
   "complete": true,
   "homeSeed": 1,
   "awaySeed": 4,
   "game": 3,
   "homePoints": 668,
   "awayPoints": 594,
   "homeGW": 20,
   "awayGW": 12,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Hannah Nussbaum",
      "Jonah Fliegelman"
     ],
     "a": [
      "Shelah Wallace",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Marina Cozac",
      "Dylan Ashbach"
     ],
     "a": [
      "Anita Buggins",
      "Hector Irizarry"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Allison Tarnoff",
      "Steven Fernandez"
     ],
     "a": [
      "Stacy Walkowitz",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ],
     "a": [
      "Annemarie Mccartney",
      "Nathan Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Kaylyn Swankoski",
      "Cristi Landrigan"
     ],
     "a": [
      "Stacy Walkowitz",
      "Annemarie Mccartney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Marina Cozac",
      "Hannah Nussbaum"
     ],
     "a": [
      "Anita Buggins",
      "Shelah Wallace"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Dylan Ashbach",
      "Steven Fernandez"
     ],
     "a": [
      "Ben Mead",
      "Garv Singhal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Andrew Wakefield",
      "Jonah Fliegelman"
     ],
     "a": [
      "Manny Lai",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Hannah Nussbaum",
      "Jonah Fliegelman"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kaylyn Swankoski",
      "Andrew Wakefield"
     ],
     "a": [
      "Anita Buggins",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Allison Tarnoff",
      "Conor Landrigan"
     ],
     "a": [
      "Stacy Walkowitz",
      "Manny Lai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Marina Cozac",
      "Dylan Ashbach"
     ],
     "a": [
      "Shelah Wallace",
      "Hector Irizarry"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marina Cozac",
      "Kaylyn Swankoski"
     ],
     "a": [
      "Shelah Wallace",
      "Stacy Walkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Hannah Nussbaum",
      "Cristi Landrigan"
     ],
     "a": [
      "Annemarie Mccartney",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Dylan Ashbach",
      "Steven Fernandez"
     ],
     "a": [
      "Ben Mead",
      "Manny Lai"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Andrew Wakefield",
      "Conor Landrigan"
     ],
     "a": [
      "Hector Irizarry",
      "Nathan Law"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Marina Cozac",
      "Steven Fernandez"
     ],
     "a": [
      "Annemarie Mccartney",
      "Hector Irizarry"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Manny Lai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ],
     "a": [
      "Stacy Walkowitz",
      "Garv Singhal"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Allison Tarnoff",
      "Jonah Fliegelman"
     ],
     "a": [
      "Shelah Wallace",
      "Nathan Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Hannah Nussbaum",
      "Allison Tarnoff"
     ],
     "a": [
      "Shelah Wallace",
      "Krysti Maronski-Neufeldt"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kaylyn Swankoski",
      "Marina Cozac"
     ],
     "a": [
      "Anita Buggins",
      "Stacy Walkowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Andrew Wakefield",
      "Steven Fernandez"
     ],
     "a": [
      "Manny Lai",
      "Garv Singhal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Conor Landrigan",
      "Jonah Fliegelman"
     ],
     "a": [
      "Ben Mead",
      "Hector Irizarry"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Allison Tarnoff",
      "Andrew Wakefield"
     ],
     "a": [
      "Krysti Maronski-Neufeldt",
      "Manny Lai"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Hannah Nussbaum",
      "Conor Landrigan"
     ],
     "a": [
      "Anita Buggins",
      "Hector Irizarry"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Shelah Wallace",
      "Ben Mead"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Cristi Landrigan",
      "Jonah Fliegelman"
     ],
     "a": [
      "Annemarie Mccartney",
      "Nathan Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Kaylyn Swankoski",
      "Cristi Landrigan"
     ],
     "a": [
      "Stacy Walkowitz",
      "Annemarie Mccartney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Marina Cozac",
      "Hannah Nussbaum"
     ],
     "a": [
      "Anita Buggins",
      "Shelah Wallace"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Conor Landrigan",
      "Steven Fernandez"
     ],
     "a": [
      "Ben Mead",
      "Garv Singhal"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Dylan Ashbach",
      "Jonah Fliegelman"
     ],
     "a": [
      "Hector Irizarry",
      "Manny Lai"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "round": 1,
   "home": "Pickle House",
   "away": "Monroe",
   "time": "2026-11-18T19:30:00",
   "complete": true,
   "homeSeed": 2,
   "awaySeed": 3,
   "game": 2,
   "homePoints": 637,
   "awayPoints": 561,
   "homeGW": 25,
   "awayGW": 7,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Taylor Hartman",
      "Nick Dehmer"
     ],
     "a": [
      "Amanda Kahriman",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Dipen Bhatt"
     ],
     "a": [
      "Ruhi Shah",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Yoyo Shen",
      "Michael Li"
     ],
     "a": [
      "Morgan Fishman",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Emily Babinsky",
      "Mickey Cook"
     ],
     "a": [
      "Richa Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Lissa Eagles",
      "Yoyo Shen"
     ],
     "a": [
      "Ruhi Shah",
      "Richa Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Taylor Hartman",
      "Emily Babinsky"
     ],
     "a": [
      "Sophia Kaufmann",
      "Amalia Ditrapani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Nick Dehmer",
      "Chris Damato"
     ],
     "a": [
      "Shreyas Pani",
      "Ali Husain"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Michael Li",
      "Mickey Cook"
     ],
     "a": [
      "Dilan Shah",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Taylor Hartman",
      "Michael Li"
     ],
     "a": [
      "Richa Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Yoyo Shen",
      "Mickey Cook"
     ],
     "a": [
      "Morgan Fishman",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Dipen Bhatt"
     ],
     "a": [
      "Ruhi Shah",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Emily Babinsky",
      "Chris Damato"
     ],
     "a": [
      "Amanda Kahriman",
      "Ali Husain"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Emily Babinsky",
      "Taylor Hartman"
     ],
     "a": [
      "Sophia Kaufmann",
      "Amalia Ditrapani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Yoyo Shen"
     ],
     "a": [
      "Richa Shah",
      "Ruhi Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Chris Damato",
      "Mickey Cook"
     ],
     "a": [
      "Shreyas Pani",
      "Dilan Shah"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Nick Dehmer",
      "Dipen Bhatt"
     ],
     "a": [
      "Eric Lin",
      "Anthony Ursino"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Ruhi Shah",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Yoyo Shen",
      "Michael Li"
     ],
     "a": [
      "Richa Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Taylor Hartman",
      "Nick Dehmer"
     ],
     "a": [
      "Amanda Kahriman",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Emily Babinsky",
      "Dipen Bhatt"
     ],
     "a": [
      "Morgan Fishman",
      "Anthony Ursino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Emily Babinsky"
     ],
     "a": [
      "Ruhi Shah",
      "Amalia Ditrapani"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "a": [
      "Morgan Fishman",
      "Sophia Kaufmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Chris Damato",
      "Michael Li"
     ],
     "a": [
      "Shreyas Pani",
      "Ali Husain"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Nick Dehmer",
      "Dipen Bhatt"
     ],
     "a": [
      "Anthony Ursino",
      "Dilan Shah"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Michael Li"
     ],
     "a": [
      "Morgan Fishman",
      "Shreyas Pani"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Richa Shah",
      "Ali Husain"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Yoyo Shen",
      "Mickey Cook"
     ],
     "a": [
      "Ruhi Shah",
      "Eric Lin"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Emily Babinsky",
      "Nick Dehmer"
     ],
     "a": [
      "Amanda Kahriman",
      "Anthony Ursino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "a": [
      "Amalia Ditrapani",
      "Amanda Kahriman"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Emily Babinsky",
      "Yoyo Shen"
     ],
     "a": [
      "Ruhi Shah",
      "Sophia Kaufmann"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Michael Li",
      "Nick Dehmer"
     ],
     "a": [
      "Dilan Shah",
      "Shreyas Pani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Chris Damato",
      "Mickey Cook"
     ],
     "a": [
      "Eric Lin",
      "Anthony Ursino"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "round": 2,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Pickle House",
   "time": "2026-12-02T19:00:00",
   "complete": true,
   "homeSeed": 1,
   "awaySeed": 2,
   "game": 1,
   "homePoints": 585,
   "awayPoints": 608,
   "homeGW": 14,
   "awayGW": 18,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Meghan Mediratta",
      "Jason Makarevic"
     ],
     "a": [
      "Kerrin Maurer",
      "Nick Dehmer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Gissel Escalante",
      "James Cannizzaro"
     ],
     "a": [
      "Taylor Hartman",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ally Yan",
      "Camrin Cronheim"
     ],
     "a": [
      "Emily Babinsky",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Jenna Irwin",
      "Chris Long"
     ],
     "a": [
      "Yoyo Shen",
      "Zach Hollmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Meghan Mediratta",
      "Ally Yan"
     ],
     "a": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 26,
     "as": 24,
     "h": [
      "Gissel Escalante",
      "Jenna Irwin"
     ],
     "a": [
      "Taylor Hartman",
      "Yoyo Shen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ],
     "a": [
      "Michael Li",
      "Chris Damato"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Chris Long",
      "James Cannizzaro"
     ],
     "a": [
      "Nick Dehmer",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Gissel Escalante",
      "James Cannizzaro"
     ],
     "a": [
      "Kerrin Maurer",
      "Nick Dehmer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jenna Irwin",
      "Chris Long"
     ],
     "a": [
      "Taylor Hartman",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Ally Yan",
      "Jason Makarevic"
     ],
     "a": [
      "Lissa Eagles",
      "Chris Damato"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Amy Yan",
      "Camrin Cronheim"
     ],
     "a": [
      "Emily Babinsky",
      "Zach Hollmann"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Gissel Escalante",
      "Meghan Mediratta"
     ],
     "a": [
      "Kerrin Maurer",
      "Lissa Eagles"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Ally Yan",
      "Amy Yan"
     ],
     "a": [
      "Yoyo Shen",
      "Emily Babinsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "Jason Makarevic"
     ],
     "a": [
      "Michael Li",
      "Chris Damato"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Chris Long",
      "James Cannizzaro"
     ],
     "a": [
      "Nick Dehmer",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Gissel Escalante",
      "Chris Long"
     ],
     "a": [
      "Yoyo Shen",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Jenna Irwin",
      "Camrin Cronheim"
     ],
     "a": [
      "Taylor Hartman",
      "Nick Dehmer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Meghan Mediratta",
      "James Cannizzaro"
     ],
     "a": [
      "Emily Babinsky",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ally Yan",
      "Jason Makarevic"
     ],
     "a": [
      "Lissa Eagles",
      "Chris Damato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Meghan Mediratta",
      "Amy Yan"
     ],
     "a": [
      "Taylor Hartman",
      "Lissa Eagles"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Gissel Escalante",
      "Jenna Irwin"
     ],
     "a": [
      "Kerrin Maurer",
      "Yoyo Shen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Camrin Cronheim",
      "James Cannizzaro"
     ],
     "a": [
      "Nick Dehmer",
      "Michael Li"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Chris Long",
      "Jason Makarevic"
     ],
     "a": [
      "Chris Damato",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Gissel Escalante",
      "Chris Long"
     ],
     "a": [
      "Kerrin Maurer",
      "Zach Hollmann"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Amy Yan",
      "Jason Makarevic"
     ],
     "a": [
      "Taylor Hartman",
      "Nick Dehmer"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Meghan Mediratta",
      "James Cannizzaro"
     ],
     "a": [
      "Yoyo Shen",
      "Michael Li"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Jenna Irwin",
      "Camrin Cronheim"
     ],
     "a": [
      "Emily Babinsky",
      "Chris Damato"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Jenna Irwin",
      "Ally Yan"
     ],
     "a": [
      "Lissa Eagles",
      "Emily Babinsky"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Gissel Escalante",
      "Meghan Mediratta"
     ],
     "a": [
      "Kerrin Maurer",
      "Taylor Hartman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Chris Long",
      "Jason Makarevic"
     ],
     "a": [
      "Nick Dehmer",
      "Michael Li"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Camrin Cronheim",
      "James Cannizzaro"
     ],
     "a": [
      "Chris Damato",
      "Zach Hollmann"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "round": 2,
   "home": "Dill Dinkers Hatboro The Factory",
   "away": "Bounce Malvern",
   "time": "2026-12-02T19:30:00",
   "complete": true,
   "homeSeed": 1,
   "awaySeed": 2,
   "game": 2,
   "homePoints": 622,
   "awayPoints": 625,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Marina Cozac",
      "Dylan Ashbach"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Hannah Nussbaum",
      "Jonah Fliegelman"
     ],
     "a": [
      "Teresa Wang",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Kaylyn Swankoski",
      "Varun Prakash"
     ],
     "a": [
      "Scotland Reynolds",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Allison Tarnoff",
      "Steven Fernandez"
     ],
     "a": [
      "Sarah Kline",
      "Vince Ha"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kaylyn Swankoski",
      "Cristi Landrigan"
     ],
     "a": [
      "Scotland Reynolds",
      "Sarah Kline"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Hannah Nussbaum",
      "Marina Cozac"
     ],
     "a": [
      "Teresa Wang",
      "Yuki Kim"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Dylan Ashbach",
      "Jonah Fliegelman"
     ],
     "a": [
      "Lou Frignito",
      "Vince Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kenoa Tio",
      "Conor Landrigan"
     ],
     "a": [
      "Nick Meale",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Marina Cozac",
      "Dylan Ashbach"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kaylyn Swankoski",
      "Varun Prakash"
     ],
     "a": [
      "Teresa Wang",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Allison Tarnoff",
      "Steven Fernandez"
     ],
     "a": [
      "Scotland Reynolds",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Cristi Landrigan",
      "Conor Landrigan"
     ],
     "a": [
      "Sarah Kline",
      "Lou Frignito"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kaylyn Swankoski",
      "Cristi Landrigan"
     ],
     "a": [
      "Teresa Wang",
      "Yuki Kim"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Marina Cozac",
      "Hannah Nussbaum"
     ],
     "a": [
      "Scotland Reynolds",
      "Sarah Kline"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jonah Fliegelman",
      "Kenoa Tio"
     ],
     "a": [
      "Lou Frignito",
      "Vince Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Conor Landrigan",
      "Varun Prakash"
     ],
     "a": [
      "Nick Meale",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Yuki Kim",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Allison Tarnoff",
      "Conor Landrigan"
     ],
     "a": [
      "Sarah Kline",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Hannah Nussbaum",
      "Jonah Fliegelman"
     ],
     "a": [
      "Teresa Wang",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Marina Cozac",
      "Steven Fernandez"
     ],
     "a": [
      "Scotland Reynolds",
      "Nick Meale"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kaylyn Swankoski",
      "Marina Cozac"
     ],
     "a": [
      "Scotland Reynolds",
      "Teresa Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Hannah Nussbaum",
      "Cristi Landrigan"
     ],
     "a": [
      "Sarah Kline",
      "Yuki Kim"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Dylan Ashbach",
      "Steven Fernandez"
     ],
     "a": [
      "Lou Frignito",
      "Nick Meale"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kenoa Tio",
      "Varun Prakash"
     ],
     "a": [
      "Chris Tabeling",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kaylyn Swankoski",
      "Dylan Ashbach"
     ],
     "a": [
      "Yuki Kim",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Allison Tarnoff",
      "Jonah Fliegelman"
     ],
     "a": [
      "Teresa Wang",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Hannah Nussbaum",
      "Kenoa Tio"
     ],
     "a": [
      "Scotland Reynolds",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Marina Cozac",
      "Conor Landrigan"
     ],
     "a": [
      "Sarah Kline",
      "Lou Frignito"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Hannah Nussbaum",
      "Cristi Landrigan"
     ],
     "a": [
      "Teresa Wang",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Kaylyn Swankoski",
      "Allison Tarnoff"
     ],
     "a": [
      "Yuki Kim",
      "Sarah Kline"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Dylan Ashbach",
      "Steven Fernandez"
     ],
     "a": [
      "Lou Frignito",
      "Nick Meale"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kenoa Tio",
      "Varun Prakash"
     ],
     "a": [
      "Chris Tabeling",
      "Vince Ha"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "round": 3,
   "home": "Pickle House",
   "away": "Bounce Malvern",
   "time": "2026-12-06T12:00:00",
   "complete": true,
   "homeSeed": 2,
   "awaySeed": 2,
   "game": 1,
   "provisional": true,
   "homePoints": 590,
   "awayPoints": 641,
   "homeGW": 8,
   "awayGW": 24,
   "games": [
    {
     "t": "mixed",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Zach Hollmann"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Taylor Hartman",
      "Nick Dehmer"
     ],
     "a": [
      "Teresa Wang",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Michael Li"
     ],
     "a": [
      "Scotland Reynolds",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Chris Damato"
     ],
     "a": [
      "Sarah Kline",
      "Vince Ha"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Lissa Eagles"
     ],
     "a": [
      "Scotland Reynolds",
      "Sarah Kline"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Yoyo Shen"
     ],
     "a": [
      "Yuki Kim",
      "Teresa Wang"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Michael Li",
      "Chris Damato"
     ],
     "a": [
      "Lou Frignito",
      "Vince Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Zach Hollmann",
      "Nick Dehmer"
     ],
     "a": [
      "Nick Meale",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Zach Hollmann"
     ],
     "a": [
      "Yuki Kim",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 38,
     "as": 40,
     "h": [
      "Yoyo Shen",
      "Michael Li"
     ],
     "a": [
      "Teresa Wang",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Nick Dehmer"
     ],
     "a": [
      "Scotland Reynolds",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Chris Damato"
     ],
     "a": [
      "Sarah Kline",
      "Lou Frignito"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Emily Babinsky",
      "Yoyo Shen"
     ],
     "a": [
      "Yuki Kim",
      "Teresa Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Taylor Hartman"
     ],
     "a": [
      "Scotland Reynolds",
      "Sarah Kline"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Michael Li",
      "Chris Damato"
     ],
     "a": [
      "Lou Frignito",
      "Vince Ha"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Zach Hollmann",
      "Nick Dehmer"
     ],
     "a": [
      "Nick Meale",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Yoyo Shen",
      "Zach Hollmann"
     ],
     "a": [
      "Yuki Kim",
      "Lou Frignito"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Taylor Hartman",
      "Michael Li"
     ],
     "a": [
      "Sarah Kline",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Emily Babinsky",
      "Nick Dehmer"
     ],
     "a": [
      "Teresa Wang",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Scotland Reynolds",
      "Nick Meale"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Lissa Eagles"
     ],
     "a": [
      "Scotland Reynolds",
      "Teresa Wang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Emily Babinsky"
     ],
     "a": [
      "Yuki Kim",
      "Sarah Kline"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Zach Hollmann",
      "Chris Damato"
     ],
     "a": [
      "Lou Frignito",
      "Nick Meale"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Michael Li",
      "Nick Dehmer"
     ],
     "a": [
      "Chris Tabeling",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Yoyo Shen",
      "Zach Hollmann"
     ],
     "a": [
      "Yuki Kim",
      "Chris Tabeling"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Taylor Hartman",
      "Michael Li"
     ],
     "a": [
      "Teresa Wang",
      "Vince Ha"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Lissa Eagles",
      "Chris Damato"
     ],
     "a": [
      "Scotland Reynolds",
      "Nick Meale"
     ]
    },
    {
     "t": "mixed",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Nick Dehmer"
     ],
     "a": [
      "Sarah Kline",
      "Lou Frignito"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Yoyo Shen",
      "Lissa Eagles"
     ],
     "a": [
      "Teresa Wang",
      "Scotland Reynolds"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Emily Babinsky",
      "Taylor Hartman"
     ],
     "a": [
      "Yuki Kim",
      "Sarah Kline"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Zach Hollmann",
      "Chris Damato"
     ],
     "a": [
      "Lou Frignito",
      "Nick Meale"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Nick Dehmer",
      "Michael Li"
     ],
     "a": [
      "Chris Tabeling",
      "Vince Ha"
     ]
    }
   ],
   "subs": []
  }
 ],
 "extraPlayerIds": {
  "Shawn Ganow": "1e340ccb-0e0f-4b6b-b760-d1a723561d04",
  "Michael Swell": "5436acd1-542a-4ca5-a652-c0addcf23ea2",
  "Alex Wong": "94e317d5-ad61-40c0-ad7a-25ba0ad248f2",
  "Marc Padre": "a131a707-f20e-4838-9dcf-7cecb40c2705",
  "Johanna Kreilick": "ccd0807d-67ac-4dbc-a7c7-4b4df3dea598"
 },
 "availableSubs": [
  {
   "name": "Darren Johnson",
   "playerId": "00092e4b-b019-43ae-bfef-503e1fc6f657",
   "gender": "Male",
   "team": "Bounce Malvern",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Matt Jump",
   "playerId": "08d8b68a-9fe1-42c5-a8cf-9a92eaa0535f",
   "gender": "Male",
   "team": "Jersey Devil",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Alex Szczepkowski",
   "playerId": "0908e5fb-c5d1-401d-ab40-70a07f8466e0",
   "gender": "Male",
   "team": "ACE Moorestown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Celine Lee",
   "playerId": "0b160c94-cfd8-4419-be2d-d5aed19e4c96",
   "gender": "Female",
   "team": "Monroe",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Katie Lazaar",
   "playerId": "0bed64f0-b72a-4d63-8d44-347635f58bae",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Austin Gow",
   "playerId": "0e577096-0b13-441d-b087-cc49cb55cfe2",
   "gender": "Male",
   "team": "Bounce Malvern",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Gavin Malave",
   "playerId": "0eb33201-72fc-4c64-897a-85c3d9d64373",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jordan Long",
   "playerId": "0fbbdbbb-a550-49ae-b04a-111bfe4891f5",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro The Factory",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Emily Ocasio",
   "playerId": "12584e84-045d-4de1-8edc-7ccbcb1ee27a",
   "gender": "Female",
   "team": "Bounce Malvern",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jamie Hahn",
   "playerId": "17019012-f2ff-4e9a-958a-928369685b36",
   "gender": "Female",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jaco De Waal",
   "playerId": "19407a76-031d-4be3-8ed8-ba88cccdfdd3",
   "gender": "Male",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Shawn Ganow",
   "playerId": "1e340ccb-0e0f-4b6b-b760-d1a723561d04",
   "gender": "Male",
   "team": "Bounce Malvern",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Joseph Zee",
   "playerId": "2026ccb7-bd78-4bb5-96de-9d0127fdd954",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Tin Wai Kwan",
   "playerId": "22fe1980-7ef9-4026-8c76-a39534431c6b",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Lizz Dunn",
   "playerId": "26d1dea5-a222-41e0-b8eb-152de6a397fc",
   "gender": "Female",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Justin Bautista",
   "playerId": "27660961-6245-4b09-aafe-359ca3205797",
   "gender": "Male",
   "team": "Bounce Malvern",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Katalina Wang",
   "playerId": "2d602f38-7eda-4a7b-a3a2-98b40e443b79",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Chanda Mccoy",
   "playerId": "30cb78cb-f962-40f9-bd02-78d336920431",
   "gender": "Female",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Dylan Unkert",
   "playerId": "35415e5c-19db-4389-9839-b63d7e09851f",
   "gender": "Male",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Lilie Sen",
   "playerId": "3aa34138-1989-4d89-b656-3e0c44b23b6f",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Charles Neufeldt",
   "playerId": "3c38f00f-0e85-4c62-96c8-656bf7352f55",
   "gender": "Male",
   "team": "ACE Moorestown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Gage Cvijic",
   "playerId": "4572bf15-1066-42b7-ae74-94d6175b1b96",
   "gender": "Male",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Natasha De Carvalho",
   "playerId": "462f3a15-22ed-4fa3-b698-78678a5d6966",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Alex Mihalca",
   "playerId": "47054f48-f7f3-4a11-8a3c-03160ea588b6",
   "gender": "Male",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Emily Reckenbeil",
   "playerId": "47191c01-c627-48e1-aeae-9745695957d9",
   "gender": "Female",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Amanda Kiszonak",
   "playerId": "47928aef-9cba-45da-b6cf-5c7ea9378efc",
   "gender": "Female",
   "team": "Home Court",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Ethan Henigan",
   "playerId": "4a1d4e3a-07b2-4575-b80d-6d160b0c7a23",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Andrew Cooley",
   "playerId": "4bc5dc80-f744-41e1-ab6e-a02c600abed8",
   "gender": "Male",
   "team": "Home Court",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Cally Kerrigan",
   "playerId": "4c9897dc-1d71-46b0-bf05-e21d2f3efcb0",
   "gender": "Female",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Andre Cristobal",
   "playerId": "50d796da-0ac2-4f94-af29-212d7865f473",
   "gender": "Male",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Obege Janvier",
   "playerId": "50fccc8f-a4a9-490b-a7d5-eebbda35bb22",
   "gender": "Male",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Tejas Goculdas",
   "playerId": "53929301-6ce2-40b9-b161-9ca68e3d4eaf",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Michael Swell",
   "playerId": "5436acd1-542a-4ca5-a652-c0addcf23ea2",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jenny Chen",
   "playerId": "54c51642-8048-4dd1-9221-a4306301ff72",
   "gender": "Female",
   "team": "Home Court",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Marc Harden",
   "playerId": "55194d2f-f537-4e19-b901-86c559f25ef2",
   "gender": "Male",
   "team": "ACE Moorestown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Taina Wesner",
   "playerId": "583c5e68-0868-4a21-b1f0-0e68b9559476",
   "gender": "Female",
   "team": "Bounce Malvern",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Daisy Zhang",
   "playerId": "5c9816a6-756b-4d45-803c-e38339915b28",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Andrew Wakefield",
   "playerId": "5f429a7f-18c6-49e3-a804-6aa2a930f09c",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "isCaptain": false,
   "outsideSub": false
  },
  {
   "name": "Stephanie Moniz",
   "playerId": "5fd7e152-10cf-4669-bcf2-09a067870bf0",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Stefanie Sohosky",
   "playerId": "65aabbc7-a06a-4074-a5df-5b0938ede28a",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Ashley Barros",
   "playerId": "6656b9a3-3c47-4711-8609-e35c07c64771",
   "gender": "Female",
   "team": "Home Court",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jase Volz",
   "playerId": "66f782cc-bcee-4ebf-849a-649a37bf8a8d",
   "gender": "Male",
   "team": "ACE Moorestown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Elliott Albanese",
   "playerId": "6af88387-5e2b-4ea7-b732-22885e4931a8",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Layla Darian",
   "playerId": "77234c18-83ca-4180-8a45-181f7d347542",
   "gender": "Female",
   "team": "Flemington",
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
   "name": "Kevin Riordan",
   "playerId": "7c3dc06e-3448-4274-aab2-521cb3f13b75",
   "gender": "Male",
   "team": "Home Court",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Anthony Bradford Bisignano",
   "playerId": "7ce7d3d1-b44b-431c-b3a5-20e153cc1777",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Santhosh Pillai",
   "playerId": "7d25c9f9-c478-402a-9139-cc8781686a8e",
   "gender": "Male",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Shahar Gelber",
   "playerId": "7efd9bc6-6b2f-4e98-b785-136fea990664",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Kristen Clemmer",
   "playerId": "7f2ca847-7635-4bda-9073-7625e6812f32",
   "gender": "Female",
   "team": "ACE Moorestown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Charlie Wood",
   "playerId": "80208c7c-8a40-4f68-b43f-e0c0d5f87ad3",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Vince Abate",
   "playerId": "8257200c-7448-4527-92df-436d7bb18cac",
   "gender": "Male",
   "team": "Jersey Devil",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Hannah Nussbaum",
   "playerId": "84b7c449-501c-438d-a3eb-ee67cc92fa0e",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "isCaptain": false,
   "outsideSub": false
  },
  {
   "name": "Kushal Thapa",
   "playerId": "85b62c8d-b3e4-4f75-93ec-cf7b5097a2ac",
   "gender": "Male",
   "team": "Jersey Devil",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Danielle Mironova",
   "playerId": "87358255-41e8-42ed-a7bd-97cf151f43c8",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Kevin Sun",
   "playerId": "88c57c1f-436b-4280-9bd7-75eafe496b70",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Molly Mae Almora",
   "playerId": "8be66311-db78-4041-ae94-42ca6f53d77d",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Joel Phillips",
   "playerId": "8f292eb8-a014-4618-9c0e-114c26463233",
   "gender": "Male",
   "team": "Dill Dinkers Hatboro Aces",
   "isCaptain": false,
   "outsideSub": false
  },
  {
   "name": "Caitlyn Moore",
   "playerId": "905b402c-9a3e-4b59-ba3e-59f32370ad2e",
   "gender": "Female",
   "team": "Home Court",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Alex Wong",
   "playerId": "94e317d5-ad61-40c0-ad7a-25ba0ad248f2",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Elise Van Ormer",
   "playerId": "959c8c5b-2b03-4809-b56c-40d9787e2554",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro The Factory",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Vladyslav Dubinin",
   "playerId": "95d56ea3-7923-4cdd-9946-05a9b7f6634c",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Eugene Zaslavsky",
   "playerId": "9638b474-ad68-4eff-a5a5-6c40db6ed4bb",
   "gender": "Male",
   "team": "Monroe",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Andrew Nguyen",
   "playerId": "97048a47-d6b3-4c25-84c4-2b8d85e78b7d",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Nick Babinsky",
   "playerId": "9790dabb-8be3-48df-9fc4-eecb920ec98c",
   "gender": "Male",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Kylie Lupica",
   "playerId": "9b4b88bf-1f87-46cd-829a-84b82a424b82",
   "gender": "Female",
   "team": "Jersey Devil",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Brandyn Schuchart",
   "playerId": "9d821d34-4af3-4e4a-999d-25308b75ca0f",
   "gender": "Male",
   "team": "Bounce Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Gift Horn",
   "playerId": "9eba6702-22e5-4b53-b6f0-acc44ac2034d",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Marc Padre",
   "playerId": "a131a707-f20e-4838-9dcf-7cecb40c2705",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Vivek Kumar",
   "playerId": "a472cebf-6bf1-42d1-9a41-fc8940cbb021",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Liz Chen",
   "playerId": "af8a1a22-e434-42d2-9868-4e746b8f9b1a",
   "gender": "Female",
   "team": "Home Court",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Christine Sandella",
   "playerId": "bd30e236-1c20-4fa1-b9ad-f56c8613d22b",
   "gender": "Male",
   "team": "Home Court",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Vaughn Mcclelland",
   "playerId": "c33f3ff1-2c81-4630-8980-64fa03a7b102",
   "gender": "Male",
   "team": "ACE Moorestown",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Johanna Kreilick",
   "playerId": "ccd0807d-67ac-4dbc-a7c7-4b4df3dea598",
   "gender": "Female",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Deepak Sunku",
   "playerId": "ce590106-6f19-43b7-8a91-4dc31d28eb31",
   "gender": "Male",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Sarah Nazario",
   "playerId": "d457bcf7-383d-4b25-a7a9-a456e5803087",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Vaughn Lawrence",
   "playerId": "d4c1185c-6147-4164-90e1-06ecfa162596",
   "gender": "Male",
   "team": "Bounce Malvern",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Alice Napolitano",
   "playerId": "d56483b8-a5b8-4c1f-8437-39fcf90a5030",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Tara Kramer",
   "playerId": "dae62b8e-5f8e-4721-8f41-3218518d1e30",
   "gender": "Female",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Thomas Dill",
   "playerId": "dbb4451c-263d-48e8-88c3-de221796f55b",
   "gender": "Male",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Johanna Wagner",
   "playerId": "e447eb0f-dc19-4616-a7f4-b53de776db3b",
   "gender": "Female",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Noelle Ramirez",
   "playerId": "f30428dd-bc5a-4535-94b3-b8779e958ada",
   "gender": "Female",
   "team": "Jersey Pickleball Club",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Paige Metzler",
   "playerId": "fbbe5ed6-1d46-48b3-9461-5922944a1016",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro Aces",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Ray Heinonen",
   "playerId": "fefd7408-4724-44bc-bfe6-34f3c2d127c9",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Joshua Ahn",
   "playerId": "fff3fe71-d4a6-4103-9290-0ef57035471c",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  }
 ],
 "meta": {
  "matchesPlayed": 77,
  "provisionalMatches": 0,
  "weeks": "1-12",
  "totalPlayers": 257,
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
    "week": 6,
    "label": "6",
    "seq": 6
   },
   {
    "week": 7,
    "label": "7a",
    "seq": 7
   },
   {
    "week": 7,
    "label": "7b",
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
    "label": "10a",
    "seq": 12
   },
   {
    "week": 10,
    "label": "10b",
    "seq": 13
   },
   {
    "week": 11,
    "label": "11a",
    "seq": 14
   },
   {
    "week": 11,
    "label": "11b",
    "seq": 15
   },
   {
    "week": 12,
    "label": "12",
    "seq": 16
   },
   {
    "playoffRound": 1,
    "label": "P1",
    "seq": 17
   },
   {
    "playoffRound": 2,
    "label": "P2",
    "seq": 18
   },
   {
    "playoffRound": 3,
    "label": "P3",
    "seq": 19
   }
  ],
  "divisionSlug": "6619816f",
  "hasPlayoffs": true,
  "typicalDay": "Wednesdays",
  "detailFile": "compiled/detail-6619816f.js",
  "clubName": "",
  "divisionName": "4.5",
  "leagueType": "travel",
  "seasonSlug": "2026-fall",
  "seasonLabel": "Fall 2026",
  "seasonStatus": "archived",
  "podCount": 1,
  "podNames": [
   "North / South"
  ],
  "podSource": "api",
  "reportedPods": [
   "North",
   "South"
  ],
  "podMismatch": {
   "crossPodMatchups": 18,
   "totalMatchups": 78,
   "reported": {
    "North": [
     "Flemington",
     "Home Court",
     "Jersey Pickleball Club",
     "Monroe",
     "Pickle House",
     "Pickleball Kingdom Hillsborough"
    ],
    "South": [
     "ACE Moorestown",
     "Bounce Malvern",
     "Bounce Philly",
     "Dill Dinkers Hatboro Aces",
     "Dill Dinkers Hatboro The Factory",
     "Jersey Devil"
    ]
   },
   "schedule": {
    "Pod 1": [
     "ACE Moorestown",
     "Bounce Malvern",
     "Bounce Philly",
     "Dill Dinkers Hatboro Aces",
     "Dill Dinkers Hatboro The Factory",
     "Flemington",
     "Home Court",
     "Jersey Devil",
     "Jersey Pickleball Club",
     "Monroe",
     "Pickle House",
     "Pickleball Kingdom Hillsborough"
    ]
   }
  }
 }
};
  DATA.meta.asOf = "2026-12-06T20:47:15.351Z";
  window.DATA = DATA;
  window.CPL_DATASETS = window.CPL_DATASETS || {};
  window.CPL_DATASETS["6619816f"] = DATA;
})();
