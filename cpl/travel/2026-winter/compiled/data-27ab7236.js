(function () {
  const DATA = {
 "players": [
  {
   "name": "Daniel Xie",
   "gender": "Male",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 8,
   "losses": 0,
   "pointsWon": 168,
   "totalPointsAgainst": 101,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 67,
   "ppg": 21,
   "leagueRank": 2,
   "rating": 3.1,
   "ratingGames": 8,
   "confidence": 40,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": -0.5,
   "playerId": "1e9cfa27-aa4b-4a04-a260-100b90d1d2e6",
   "ratingStart": 0.7
  },
  {
   "name": "Daniel Bradley",
   "gender": "Male",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 8,
   "losses": 0,
   "pointsWon": 168,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 58,
   "ppg": 21,
   "leagueRank": 3,
   "rating": 3.1,
   "ratingGames": 8,
   "confidence": 40,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": -0.7,
   "playerId": "77cbf169-63d7-4ce8-a5b7-9e930e1a9846",
   "ratingStart": 2.2
  },
  {
   "name": "Michael Mazzola",
   "gender": "Male",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 8,
   "losses": 0,
   "pointsWon": 168,
   "totalPointsAgainst": 113,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 0,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 55,
   "ppg": 21,
   "leagueRank": 5,
   "rating": 2.1,
   "ratingGames": 8,
   "confidence": 41,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": -1,
   "playerId": "2d37c246-0ab5-45ca-bb7b-c869e24452b5",
   "ratingStart": 1.3
  },
  {
   "name": "Carlos Lichty",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 7,
   "losses": 0,
   "pointsWon": 147,
   "totalPointsAgainst": 111,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 0,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 36,
   "ppg": 21,
   "leagueRank": 1,
   "rating": 2.1,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -0.8,
   "playerId": "5c5c0d00-e20c-456e-b53e-890845310916",
   "ratingStart": 0.5
  },
  {
   "name": "Garrett Gross",
   "gender": "Male",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 98,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 28,
   "ppg": 21,
   "leagueRank": 6,
   "rating": 0.9,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": -0.8,
   "playerId": "5715e0bd-d15e-40e7-9719-de638108b00b",
   "ratingStart": 0.4
  },
  {
   "name": "Alex Bey",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 100,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 26,
   "ppg": 21,
   "leagueRank": 4,
   "rating": 1.9,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.3,
   "playerId": "df50b777-55ba-476a-bff9-12f1f19a539b",
   "ratingStart": 0.5
  },
  {
   "name": "Sam Forin",
   "gender": "Male",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 7,
   "losses": 1,
   "pointsWon": 166,
   "totalPointsAgainst": 129,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 87.5,
   "diff": 37,
   "ppg": 20.8,
   "leagueRank": 11,
   "rating": 1.6,
   "ratingGames": 8,
   "confidence": 42,
   "strengthOfPartners": 2.3,
   "strengthOfOpponents": -0.4,
   "playerId": "02ee33bb-1cb7-4890-8af1-1ef99a62ddcd",
   "ratingStart": 1.6
  },
  {
   "name": "George Vega Jr",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 7,
   "losses": 1,
   "pointsWon": 161,
   "totalPointsAgainst": 132,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 87.5,
   "diff": 29,
   "ppg": 20.1,
   "leagueRank": 8,
   "rating": 2.6,
   "ratingGames": 8,
   "confidence": 40,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.3,
   "playerId": "be19bf10-b8a5-4626-8c10-f13ac708231d",
   "ratingStart": 1.6
  },
  {
   "name": "Paul Iacullo",
   "gender": "Male",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 145,
   "totalPointsAgainst": 116,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 85.7,
   "diff": 29,
   "ppg": 20.7,
   "leagueRank": 12,
   "rating": 0.8,
   "ratingGames": 7,
   "confidence": 36,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -1,
   "playerId": "76ed2cc0-dd44-484b-80ad-27ce53e644d1",
   "ratingStart": 0.7
  },
  {
   "name": "Leonard Krenek",
   "gender": "Male",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 143,
   "totalPointsAgainst": 115,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 28,
   "ppg": 20.4,
   "leagueRank": 14,
   "rating": 0.9,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -0.7,
   "playerId": "0834d1b4-cca5-4633-9ed9-41b158ee8132",
   "ratingStart": 0.6
  },
  {
   "name": "Jason Ilkowitz",
   "gender": "Male",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 145,
   "totalPointsAgainst": 120,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 85.7,
   "diff": 25,
   "ppg": 20.7,
   "leagueRank": 16,
   "rating": 0.9,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.6,
   "playerId": "dcd4414c-5981-4a70-a4dc-fd943d6d5e17",
   "ratingStart": 0.5
  },
  {
   "name": "Brad Landis",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 145,
   "totalPointsAgainst": 122,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 85.7,
   "diff": 23,
   "ppg": 20.7,
   "leagueRank": 10,
   "rating": 1.8,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.1,
   "playerId": "f162d414-3460-4952-bfa7-2448415fdb32",
   "ratingStart": 1.2
  },
  {
   "name": "Savan Patel",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 141,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 17,
   "ppg": 20.1,
   "leagueRank": 17,
   "rating": 0.8,
   "ratingGames": 7,
   "confidence": 36,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.3,
   "playerId": "cfd1cb28-21ad-43c7-bbac-fa013f72aba4",
   "ratingStart": 0.5
  },
  {
   "name": "Jeffrey Mcshane",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 124,
   "totalPointsAgainst": 97,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 27,
   "ppg": 20.7,
   "leagueRank": 9,
   "rating": 0.8,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -1.7,
   "playerId": "e6b9c2db-12bc-4252-8b44-07cbd31c55aa",
   "ratingStart": 0
  },
  {
   "name": "Matt Demarco",
   "gender": "Male",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 124,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 19,
   "ppg": 20.7,
   "leagueRank": 7,
   "rating": 1.9,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": -0.7,
   "playerId": "6c182803-54c7-439a-b269-17b063a0b3a7",
   "ratingStart": 0.9
  },
  {
   "name": "Ben Van Handel",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 124,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 14,
   "ppg": 20.7,
   "leagueRank": 18,
   "rating": 0.2,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -1.5,
   "playerId": "abb4e0e1-709f-425f-ac7d-b6209b29ddd0",
   "ratingStart": 0.2
  },
  {
   "name": "Hamad Rashid",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 102,
   "totalPointsAgainst": 81,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 21,
   "ppg": 20.4,
   "leagueRank": 15,
   "rating": 0,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": -2.3,
   "playerId": "d2a90f0c-03ec-40af-af17-e1616571a1b8",
   "ratingStart": -0.6
  },
  {
   "name": "Willie Simmons",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 103,
   "totalPointsAgainst": 85,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 80,
   "diff": 18,
   "ppg": 20.6,
   "leagueRank": 13,
   "rating": 1.1,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.3,
   "playerId": "525db6fc-8fd4-42f1-97c6-51fb915cb21b",
   "ratingStart": 0.3
  },
  {
   "name": "Tang Vu",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 98,
   "totalPointsAgainst": 90,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 8,
   "ppg": 19.6,
   "leagueRank": 19,
   "rating": -1.5,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -1.7,
   "playerId": "b9cd3f6d-4513-4966-881c-72f6cf5b7746",
   "ratingStart": -1.2
  },
  {
   "name": "Lou Gomez",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 134,
   "totalPointsAgainst": 125,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 71.4,
   "diff": 9,
   "ppg": 19.1,
   "leagueRank": 21,
   "rating": -0.6,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.3,
   "playerId": "02225bc8-b771-4167-90dc-370a93c81153",
   "ratingStart": -1
  },
  {
   "name": "Dylan Tjio",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 117,
   "totalPointsAgainst": 103,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 14,
   "ppg": 19.5,
   "leagueRank": 22,
   "rating": 1.5,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.1,
   "playerId": "cfde52cc-d4a3-4d57-bf17-121d9c5eb4ea",
   "ratingStart": 1.3
  },
  {
   "name": "Leland Weinert",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 122,
   "totalPointsAgainst": 109,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 66.7,
   "diff": 13,
   "ppg": 20.3,
   "leagueRank": 20,
   "rating": 0,
   "ratingGames": 6,
   "confidence": 29,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.5,
   "playerId": "3196f425-e79a-4def-b7c3-bc3205976ba3",
   "ratingStart": 0.2
  },
  {
   "name": "Brenton Pham",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 112,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 2,
   "ppg": 18.7,
   "leagueRank": 30,
   "rating": -1.8,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -1.3,
   "playerId": "8302852a-f3d0-449f-a45f-efa2757b56e0",
   "ratingStart": -1.7
  },
  {
   "name": "Christopher Moscony",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 109,
   "totalPointsAgainst": 109,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 0,
   "ppg": 18.2,
   "leagueRank": 34,
   "rating": -1.6,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -1.2,
   "playerId": "f64241ba-e625-4065-b72f-777f5a8fb2bd",
   "ratingStart": -1.2
  },
  {
   "name": "Corey Chen",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 151,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 62.5,
   "diff": 25,
   "ppg": 18.9,
   "leagueRank": 23,
   "rating": 2.2,
   "ratingGames": 8,
   "confidence": 41,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.1,
   "playerId": "b549a93c-acec-4419-9e30-5d8375518d2d",
   "ratingStart": 1.6
  },
  {
   "name": "Alfonse Calato",
   "gender": "Male",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 99,
   "totalPointsAgainst": 78,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 60,
   "diff": 21,
   "ppg": 19.8,
   "leagueRank": 25,
   "rating": 0.9,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": -0.7,
   "playerId": "ca6af12a-17d5-44b7-a137-49789e9eac2c",
   "ratingStart": 0.7
  },
  {
   "name": "Josh Mermelstein",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 100,
   "totalPointsAgainst": 83,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 60,
   "diff": 17,
   "ppg": 20,
   "leagueRank": 24,
   "rating": -1.1,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -2,
   "playerId": "ae0b50b8-595f-4b83-aa42-303d0b56843c",
   "ratingStart": -1.2
  },
  {
   "name": "Prithvi Arora",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 137,
   "totalPointsAgainst": 119,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 18,
   "ppg": 19.6,
   "leagueRank": 27,
   "rating": 2.2,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.6,
   "playerId": "91a1f6e0-eb47-44ff-957d-2b2120ecaa28",
   "ratingStart": 1.4
  },
  {
   "name": "Matthew Rafaniello",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 133,
   "totalPointsAgainst": 125,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 8,
   "ppg": 19,
   "leagueRank": 29,
   "rating": 0,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.2,
   "playerId": "021fbd88-6b98-47eb-aa92-96ed959d8a4b",
   "ratingStart": -0.8
  },
  {
   "name": "Kevin Lew",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 134,
   "totalPointsAgainst": 127,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 7,
   "ppg": 19.1,
   "leagueRank": 28,
   "rating": 0.9,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.5,
   "playerId": "03886b04-b474-4dda-b7f3-eb4f4954399c",
   "ratingStart": 0
  },
  {
   "name": "Shawn Mayer",
   "gender": "Male",
   "team": "Pickleball HQ",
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
   "leagueRank": 32,
   "rating": 0.7,
   "ratingGames": 7,
   "confidence": 36,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -0.3,
   "playerId": "af3ce205-4f9a-4382-8128-4a20fe26737b",
   "ratingStart": 0.8
  },
  {
   "name": "Ritesh Patel",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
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
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 7,
   "ppg": 18.9,
   "leagueRank": 33,
   "rating": 0.8,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.2,
   "playerId": "e2f86c8b-755e-42a0-8828-f2965f4fbbe7",
   "ratingStart": 1.2
  },
  {
   "name": "Aseem Sharma",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 1,
   "outsideSub": false,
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
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 7,
   "ppg": 19,
   "leagueRank": 31,
   "rating": -0.7,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.1,
   "playerId": "efd507a8-9626-47ba-b98d-3406a951f838",
   "ratingStart": -1.6
  },
  {
   "name": "Laurence Whittam",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 126,
   "totalPointsAgainst": 127,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": -1,
   "ppg": 18,
   "leagueRank": 36,
   "rating": 1.4,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 1.1,
   "playerId": "0950b24a-62d0-4b35-9b74-8dcb3b61f818",
   "ratingStart": 0.8
  },
  {
   "name": "Jose Campos",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 124,
   "totalPointsAgainst": 127,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 57.1,
   "diff": -3,
   "ppg": 17.7,
   "leagueRank": 40,
   "rating": 0.4,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.6,
   "playerId": "197e3b9a-eded-4a87-8391-13a7c6d18c8f",
   "ratingStart": 0.3
  },
  {
   "name": "Matthew Wolkofsky",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 113,
   "totalPointsAgainst": 108,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 5,
   "ppg": 18.8,
   "leagueRank": 37,
   "rating": 0.8,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0,
   "playerId": "ff459940-e11e-4582-9096-185af859dfc0",
   "ratingStart": 0.2
  },
  {
   "name": "Dung Pham",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 119,
   "totalPointsAgainst": 118,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 1,
   "ppg": 19.8,
   "leagueRank": 41,
   "rating": -1.7,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.6,
   "playerId": "fed512a2-1ec3-42c8-b81d-fe88d4bcae63",
   "ratingStart": -1.5
  },
  {
   "name": "Aaron Sanchez",
   "gender": "Male",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 2,
   "losses": 2,
   "pointsWon": 74,
   "totalPointsAgainst": 75,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -1,
   "ppg": 18.5,
   "leagueRank": 38,
   "rating": 0.7,
   "ratingGames": 4,
   "confidence": 28,
   "strengthOfPartners": -2.5,
   "strengthOfOpponents": -0.3,
   "playerId": "2c36f9fd-14b2-4be0-b006-331d920b352f",
   "ratingStart": 0.2
  },
  {
   "name": "Jayadeep Reddy Kamireddy",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 111,
   "totalPointsAgainst": 112,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -1,
   "ppg": 18.5,
   "leagueRank": 44,
   "rating": 0,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.1,
   "playerId": "93805af5-9ac7-4fa5-8761-b7dab7f9dd9b",
   "ratingStart": 0.5
  },
  {
   "name": "Christopher Monzon",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 4,
   "losses": 4,
   "pointsWon": 147,
   "totalPointsAgainst": 149,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -2,
   "ppg": 18.4,
   "leagueRank": 42,
   "rating": -0.7,
   "ratingGames": 8,
   "confidence": 41,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.1,
   "playerId": "b205e6a7-d62d-42bf-b2d5-e7e5d0c109ec",
   "ratingStart": -0.5
  },
  {
   "name": "Zach Strickland",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 110,
   "totalPointsAgainst": 113,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -3,
   "ppg": 18.3,
   "leagueRank": 47,
   "rating": -0.1,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.5,
   "playerId": "e6deea54-c0bb-40c7-83d0-b65c6eb1fcb2",
   "ratingStart": 0.8
  },
  {
   "name": "Anthony Oliver",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 8,
   "wins": 4,
   "losses": 4,
   "pointsWon": 150,
   "totalPointsAgainst": 153,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 4,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -3,
   "ppg": 18.8,
   "leagueRank": 39,
   "rating": 1.4,
   "ratingGames": 8,
   "confidence": 44,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.7,
   "playerId": "e99589b9-dcaa-405f-ad41-0cda95a5f236",
   "ratingStart": 1.7
  },
  {
   "name": "Ryan Peixoto",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 111,
   "totalPointsAgainst": 115,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -4,
   "ppg": 18.5,
   "leagueRank": 46,
   "rating": -0.7,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.4,
   "playerId": "95fdba0f-fc53-412d-b050-19808558761f",
   "ratingStart": 0.3
  },
  {
   "name": "Ben Junker",
   "gender": "Male",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 137,
   "totalPointsAgainst": 127,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": 10,
   "ppg": 19.6,
   "leagueRank": 35,
   "rating": 0.4,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -1,
   "strengthOfOpponents": -0.3,
   "playerId": "f7020873-ee62-47ff-b080-f28aa19bf56b",
   "ratingStart": -0.9
  },
  {
   "name": "Jonathan Ye",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 128,
   "totalPointsAgainst": 123,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": 5,
   "ppg": 18.3,
   "leagueRank": 45,
   "rating": 1.2,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.2,
   "playerId": "4009508f-3759-4929-92e6-6bd9f850a74f",
   "ratingStart": 1.1
  },
  {
   "name": "Jesse Pettit",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 131,
   "totalPointsAgainst": 132,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": -1,
   "ppg": 18.7,
   "leagueRank": 43,
   "rating": 1.5,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.9,
   "playerId": "d6e30691-3b20-465b-8fa8-560017c20c15",
   "ratingStart": 1
  },
  {
   "name": "Nickolas Noone",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 127,
   "totalPointsAgainst": 131,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": -4,
   "ppg": 18.1,
   "leagueRank": 48,
   "rating": 0.8,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.4,
   "playerId": "6d960ed5-a7da-4345-b1ee-4ffe7e49675e",
   "ratingStart": 1.1
  },
  {
   "name": "Felipe Tellez",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 125,
   "totalPointsAgainst": 134,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": -9,
   "ppg": 17.9,
   "leagueRank": 52,
   "rating": -0.4,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.3,
   "playerId": "2ce370f9-8949-4f1d-8f43-f5a80f285a92",
   "ratingStart": 0.2
  },
  {
   "name": "Mike Esfahani",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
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
   "clutchLosses": 0,
   "winPct": 42.9,
   "diff": -11,
   "ppg": 17.9,
   "leagueRank": 50,
   "rating": -0.8,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.6,
   "playerId": "5309d94e-5f39-4cca-a25d-cba3773abe73",
   "ratingStart": -1.1
  },
  {
   "name": "Jack Schmidt",
   "gender": "Male",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 85,
   "totalPointsAgainst": 100,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 40,
   "diff": -15,
   "ppg": 17,
   "leagueRank": 54,
   "rating": -2.1,
   "ratingGames": 5,
   "confidence": 29,
   "strengthOfPartners": -2.1,
   "strengthOfOpponents": -0.4,
   "playerId": "9e4cc3dd-eb52-4836-b61d-5b09601bccd7",
   "ratingStart": -2.5
  },
  {
   "name": "Vi Quach",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 115,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": 5,
   "ppg": 19.2,
   "leagueRank": 49,
   "rating": 0.2,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.8,
   "playerId": "bab14d37-9fbb-46a2-a3a0-cf3d9820fe94",
   "ratingStart": 0.4
  },
  {
   "name": "Jason Rosenberg",
   "gender": "Male",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 110,
   "totalPointsAgainst": 117,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 33.3,
   "diff": -7,
   "ppg": 18.3,
   "leagueRank": 51,
   "rating": -0.7,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -1.9,
   "strengthOfOpponents": -0.4,
   "playerId": "ce12bbc9-1bf3-48fa-8c54-15afb33e1dcb",
   "ratingStart": -1.1
  },
  {
   "name": "Jeffrey Cooper",
   "gender": "Male",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 110,
   "totalPointsAgainst": 121,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -11,
   "ppg": 18.3,
   "leagueRank": 53,
   "rating": -0.7,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0,
   "playerId": "039bf1ef-ec42-4568-b0c6-49e514e8dba1",
   "ratingStart": 0.2
  },
  {
   "name": "David Aliquo",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 129,
   "totalPointsAgainst": 140,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 28.6,
   "diff": -11,
   "ppg": 18.4,
   "leagueRank": 55,
   "rating": 0.3,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0.9,
   "playerId": "ac3c96d1-826e-47ef-be99-6e97e16867b4",
   "ratingStart": 0.7
  },
  {
   "name": "Matthew Landis",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 127,
   "totalPointsAgainst": 138,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 28.6,
   "diff": -11,
   "ppg": 18.1,
   "leagueRank": 57,
   "rating": -0.7,
   "ratingGames": 7,
   "confidence": 36,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.5,
   "playerId": "ec3a5b94-4b3c-4467-a3fa-f23141cb8f69",
   "ratingStart": 0.3
  },
  {
   "name": "Henry Brenes",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 117,
   "totalPointsAgainst": 135,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 28.6,
   "diff": -18,
   "ppg": 16.7,
   "leagueRank": 59,
   "rating": 0.5,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 1.3,
   "playerId": "6a5e3aab-f58c-4083-8d31-e9b4492ec1e1",
   "ratingStart": 0.9
  },
  {
   "name": "Kevin Zhang",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 125,
   "totalPointsAgainst": 143,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 28.6,
   "diff": -18,
   "ppg": 17.9,
   "leagueRank": 56,
   "rating": -1,
   "ratingGames": 7,
   "confidence": 32,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.8,
   "playerId": "a745d19b-cba3-4564-8c57-9d08812c5108",
   "ratingStart": -0.7
  },
  {
   "name": "Joseph Walton",
   "gender": "Male",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 122,
   "totalPointsAgainst": 143,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 28.6,
   "diff": -21,
   "ppg": 17.4,
   "leagueRank": 58,
   "rating": -1.2,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.2,
   "playerId": "87bb696f-03f4-44cd-bd89-72107aef36c1",
   "ratingStart": -0.9
  },
  {
   "name": "Nesip Cengiz",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 118,
   "totalPointsAgainst": 139,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 28.6,
   "diff": -21,
   "ppg": 16.9,
   "leagueRank": 60,
   "rating": -0.5,
   "ratingGames": 7,
   "confidence": 36,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 1.3,
   "playerId": "c737d3dd-dfe2-4f58-a095-fb40fc601866",
   "ratingStart": -0.4
  },
  {
   "name": "Niman Ahmeti",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 117,
   "totalPointsAgainst": 139,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 28.6,
   "diff": -22,
   "ppg": 16.7,
   "leagueRank": 62,
   "rating": -1.7,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.1,
   "playerId": "40681083-620d-4293-829f-91121323135c",
   "ratingStart": -0.6
  },
  {
   "name": "Aleks Mirkovic",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 118,
   "totalPointsAgainst": 143,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 28.6,
   "diff": -25,
   "ppg": 16.9,
   "leagueRank": 63,
   "rating": -1.2,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.5,
   "playerId": "f006963a-4e8e-433d-8c9a-e278ac32ea9c",
   "ratingStart": 0.4
  },
  {
   "name": "Shymon Pankajakshan",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 2,
   "losses": 6,
   "pointsWon": 133,
   "totalPointsAgainst": 159,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 25,
   "diff": -26,
   "ppg": 16.6,
   "leagueRank": 65,
   "rating": -0.2,
   "ratingGames": 8,
   "confidence": 41,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.7,
   "playerId": "46bf7843-5d6d-4db2-a255-774126c2017a",
   "ratingStart": 1.5
  },
  {
   "name": "Giacomo Ward",
   "gender": "Male",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 1,
   "losses": 4,
   "pointsWon": 81,
   "totalPointsAgainst": 98,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 20,
   "diff": -17,
   "ppg": 16.2,
   "leagueRank": 67,
   "rating": -2.8,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": -1.9,
   "strengthOfOpponents": -0.9,
   "playerId": "b63ea04d-154d-4da3-bd90-d3125f4f41c9",
   "ratingStart": -2.4
  },
  {
   "name": "Seth Kaufmann",
   "gender": "Male",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 103,
   "totalPointsAgainst": 122,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 16.7,
   "diff": -19,
   "ppg": 17.2,
   "leagueRank": 66,
   "rating": -1.4,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.4,
   "playerId": "8c5b8075-b7ba-47b5-bee1-1e11cee6c905",
   "ratingStart": -0.2
  },
  {
   "name": "Gabe Lantos",
   "gender": "Male",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 92,
   "totalPointsAgainst": 122,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 16.7,
   "diff": -30,
   "ppg": 15.3,
   "leagueRank": 68,
   "rating": -0.6,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 1.8,
   "playerId": "87637937-3a92-4bbd-bc21-627094ef39c5",
   "ratingStart": -0.3
  },
  {
   "name": "Toby Athron",
   "gender": "Male",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 91,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 16.7,
   "diff": -33,
   "ppg": 15.2,
   "leagueRank": 69,
   "rating": -1.1,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 1.4,
   "playerId": "65e91297-9d8e-4aad-a836-8458adc59a75",
   "ratingStart": -0.4
  },
  {
   "name": "Paul Matzko",
   "gender": "Male",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 84,
   "totalPointsAgainst": 122,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 16.7,
   "diff": -38,
   "ppg": 14,
   "leagueRank": 72,
   "rating": -1.5,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 1.8,
   "playerId": "faab88e7-d3ba-4516-bdd0-e37c622ce5de",
   "ratingStart": -1.1
  },
  {
   "name": "David Bailey",
   "gender": "Male",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 85,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 16.7,
   "diff": -39,
   "ppg": 14.2,
   "leagueRank": 71,
   "rating": -1.6,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 1.9,
   "playerId": "5eb63fde-a52b-4ec5-a771-a1a8c3776732",
   "ratingStart": -1.7
  },
  {
   "name": "Simon Darlington",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 124,
   "totalPointsAgainst": 141,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 14.3,
   "diff": -17,
   "ppg": 17.7,
   "leagueRank": 64,
   "rating": -0.9,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 1.2,
   "playerId": "9ae1e374-e878-450b-9552-e80472590d9e",
   "ratingStart": -1.2
  },
  {
   "name": "Franco Napoletano",
   "gender": "Male",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 126,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 14.3,
   "diff": -19,
   "ppg": 18,
   "leagueRank": 61,
   "rating": 0.7,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 1.2,
   "playerId": "3ad66345-8802-4489-b13c-e5d5dc89dd5d",
   "ratingStart": 1
  },
  {
   "name": "Tom Matko",
   "gender": "Male",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 98,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 14.3,
   "diff": -47,
   "ppg": 14,
   "leagueRank": 73,
   "rating": -0.3,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 1.9,
   "playerId": "0ae368c3-2417-42c2-bf5b-5b9f314c9da5",
   "ratingStart": 1.3
  },
  {
   "name": "Eric Goldman",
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
   "leagueRank": 92,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "072dd3e0-43bd-4c1a-ba08-3dec77ae24a2"
  },
  {
   "name": "Anthony Solares",
   "gender": "Male",
   "team": "Pickle House",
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
   "leagueRank": 111,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "0adc78f0-0318-418d-bae1-f92d3ca5443d"
  },
  {
   "name": "Yinxing Lin",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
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
   "playerId": "100b45a8-5de7-4526-bc31-23e4587ba950"
  },
  {
   "name": "Luis Guzman",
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
   "leagueRank": 93,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "10eba8b1-6e12-4d4b-994c-8bc62f617909"
  },
  {
   "name": "Michael Vollmer",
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
   "leagueRank": 115,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "148387a8-f20a-44df-981d-0d9d2e7bf443"
  },
  {
   "name": "Nick Adams",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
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
   "leagueRank": 81,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "174b58b7-71e6-43ec-8264-c021a0d3a0aa"
  },
  {
   "name": "Lakshmikanth Chaluvadi",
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
   "leagueRank": 86,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "377302a4-12da-4449-bbfc-a28248436679"
  },
  {
   "name": "Ben CortéS",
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
   "leagueRank": 87,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "4d89659f-a86c-4416-93f2-5c868fe0e984"
  },
  {
   "name": "Jack Meara",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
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
   "playerId": "56b5eb0f-585d-4de2-9bc3-ae0cca5488d1"
  },
  {
   "name": "Prashanth Koshy",
   "gender": "Male",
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
   "leagueRank": 96,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "5b619b72-b78a-49ba-872d-c64db6084a67"
  },
  {
   "name": "Zach Victor",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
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
   "playerId": "689297e9-fd2b-4cb4-b21e-8f2576b58c6f"
  },
  {
   "name": "Brandon Calmo",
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
   "leagueRank": 84,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "79a3d198-0295-4bed-b0d7-bcda477d6b3a"
  },
  {
   "name": "Erik Lombardo",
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
   "leagueRank": 100,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "834f3d3e-bde3-4b30-af4c-d1eadb344dfd"
  },
  {
   "name": "Matthew Buffolino",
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
   "leagueRank": 83,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "89d7275a-1425-4d35-b75a-d2d5f93f99a6"
  },
  {
   "name": "Omar Torres",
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
   "leagueRank": 113,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "95c59647-7821-46fd-86d3-2300e6eb3da7"
  },
  {
   "name": "Thomas Nguyen",
   "gender": "Male",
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
   "leagueRank": 105,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "9c6d4e1a-71eb-4c19-af5b-7efc2758939a"
  },
  {
   "name": "Aidan Fredericks",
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
   "leagueRank": 90,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "a6d48fe9-1e3d-470b-8a0c-6061231f34ce"
  },
  {
   "name": "Steven Santiago",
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
   "leagueRank": 110,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "add792d2-e174-42b1-8bf8-bc9e2c2aa354"
  },
  {
   "name": "Ken Carlson",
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
   "leagueRank": 85,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "b93dc821-ad17-49b2-8561-0c9da7614364"
  },
  {
   "name": "Justin Pollock",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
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
   "playerId": "c0accbf8-5c7d-4af4-8f1b-6ebda068a52a"
  },
  {
   "name": "Tom Hadler",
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
   "leagueRank": 94,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "c5d07eb6-d276-4503-a077-c092e89c2ae8"
  },
  {
   "name": "Keith Brittingham",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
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
   "leagueRank": 26,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "c9f0e72d-9f24-4740-ae4e-79fb3628e2f0"
  },
  {
   "name": "Danny Ruiz",
   "gender": "Male",
   "team": "Pickle House",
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
   "leagueRank": 109,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "cf86f914-08ca-4df6-9cdb-74a23afc2478"
  },
  {
   "name": "Chris Machuzak",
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
   "leagueRank": 101,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "dba4c9d8-6ffb-49ae-99d1-79c341a68de7"
  },
  {
   "name": "Mark Kot",
   "gender": "Male",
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
   "leagueRank": 97,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "e652b254-402f-46be-90e9-ed5fcd575154"
  },
  {
   "name": "Jon Palabay",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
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
   "leagueRank": 106,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "34f3ac90-3b92-469c-8ae9-b88fea16ffa1"
  },
  {
   "name": "Jonathan Wong",
   "gender": "Male",
   "team": "Pickleball HQ",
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
   "leagueRank": 118,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "6bc511e7-c686-4a9b-866a-d109aed9104d"
  },
  {
   "name": "Edwin Garcia",
   "gender": "Male",
   "team": "Pickle House",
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
   "playerId": "a4310f70-ee30-4e55-b189-2efd837b7189"
  },
  {
   "name": "Jared Rapoport",
   "gender": "Male",
   "team": "Ballers Philly",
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
   "leagueRank": 108,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "b19f3a31-ce60-4c40-b903-1fd60c95f649"
  },
  {
   "name": "Brian “Bubba” Falco",
   "gender": "Male",
   "team": "Premiere",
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
   "leagueRank": 89,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "f53cbe34-439d-4183-8c32-7264fbca23fa"
  },
  {
   "name": "Sam Junker",
   "gender": "Male",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 3,
   "wins": 0,
   "losses": 3,
   "pointsWon": 47,
   "totalPointsAgainst": 63,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -16,
   "ppg": 15.7,
   "leagueRank": 78,
   "rating": -2.9,
   "ratingGames": 3,
   "confidence": 23,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": -0.5,
   "playerId": "2bd6809a-4764-4edc-a79d-4f625bf9470d",
   "ratingStart": -2.2
  },
  {
   "name": "Michael Dyba",
   "gender": "Male",
   "team": "Forward",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 0,
   "losses": 5,
   "pointsWon": 80,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -25,
   "ppg": 16,
   "leagueRank": 76,
   "rating": -4.4,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -0.3,
   "playerId": "c81acb97-fe8a-46b2-a6f5-611133095f5b",
   "ratingStart": -4.3
  },
  {
   "name": "Carlos Hernandez",
   "gender": "Male",
   "team": "Forward",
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
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -25,
   "ppg": 14.8,
   "leagueRank": 80,
   "rating": -4.5,
   "ratingGames": 4,
   "confidence": 28,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -0.6,
   "playerId": "e2cadea3-93ad-4e20-8d63-a8ce8e60dabe",
   "ratingStart": -3.3
  },
  {
   "name": "Stephen Villani",
   "gender": "Male",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 0,
   "losses": 7,
   "pointsWon": 118,
   "totalPointsAgainst": 147,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 0,
   "diff": -29,
   "ppg": 16.9,
   "leagueRank": 70,
   "rating": -0.7,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 1.1,
   "playerId": "cc8cfbf1-a6d3-40d7-99a9-eb20343774eb",
   "ratingStart": -0.2
  },
  {
   "name": "Ed Villaverde",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 0,
   "losses": 7,
   "pointsWon": 117,
   "totalPointsAgainst": 147,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 0,
   "diff": -30,
   "ppg": 16.7,
   "leagueRank": 77,
   "rating": -2.4,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.4,
   "playerId": "3edc72f0-c23d-4ad5-9842-cde023cd7514",
   "ratingStart": -0.9
  },
  {
   "name": "Jason Rubilotta",
   "gender": "Male",
   "team": "Flemington",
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
   "clutchLosses": 3,
   "winPct": 0,
   "diff": -33,
   "ppg": 15.5,
   "leagueRank": 75,
   "rating": -0.8,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 1.8,
   "playerId": "a614a6ea-fcba-464e-afbd-d57c043d4582",
   "ratingStart": -0.7
  },
  {
   "name": "Alex Lawrason",
   "gender": "Male",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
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
   "leagueRank": 74,
   "rating": 0.6,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 2.3,
   "playerId": "b925cfcd-a7a4-4c6c-a604-5b7997bceebb",
   "ratingStart": 1.1
  },
  {
   "name": "Michael Capone",
   "gender": "Male",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 0,
   "losses": 6,
   "pointsWon": 84,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -42,
   "ppg": 14,
   "leagueRank": 79,
   "rating": -2.1,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 1.5,
   "playerId": "97cffaba-9558-4b66-be2a-d117631f33ef",
   "ratingStart": -0.9
  }
 ],
 "teams": [
  {
   "name": "Premiere",
   "w": 1,
   "l": 0,
   "pf": 673,
   "pa": 499,
   "gw": 29,
   "gl": 3,
   "diff": 174,
   "gameDiff": 26,
   "power": 1.7,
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
     29,
     3
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Ballers Philly",
   "w": 1,
   "l": 0,
   "pf": 644,
   "pa": 580,
   "gw": 22,
   "gl": 10,
   "diff": 64,
   "gameDiff": 12,
   "power": -0.3,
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
     22,
     10
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Dill Dinkers Newport",
   "w": 1,
   "l": 0,
   "pf": 640,
   "pa": 586,
   "gw": 21,
   "gl": 11,
   "diff": 54,
   "gameDiff": 10,
   "power": 0.8,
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
     21,
     11
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Pickleball Kingdom Hillsborough",
   "w": 1,
   "l": 0,
   "pf": 603,
   "pa": 581,
   "gw": 17,
   "gl": 15,
   "diff": 22,
   "gameDiff": 2,
   "power": 0.4,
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
     17,
     15
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Pickleball HQ",
   "w": 0,
   "l": 1,
   "pf": 581,
   "pa": 603,
   "gw": 15,
   "gl": 17,
   "diff": -22,
   "gameDiff": -2,
   "power": 0,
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
     15,
     17
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Pickle Juice Blackwood",
   "w": 0,
   "l": 1,
   "pf": 586,
   "pa": 640,
   "gw": 11,
   "gl": 21,
   "diff": -54,
   "gameDiff": -10,
   "power": 0.1,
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
     11,
     21
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Forward",
   "w": 0,
   "l": 1,
   "pf": 580,
   "pa": 644,
   "gw": 10,
   "gl": 22,
   "diff": -64,
   "gameDiff": -12,
   "power": -1.3,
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
     10,
     22
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Flemington",
   "w": 0,
   "l": 1,
   "pf": 499,
   "pa": 673,
   "gw": 3,
   "gl": 29,
   "diff": -174,
   "gameDiff": -26,
   "power": -0.7,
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
     3,
     29
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Pickle House",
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
   "reportedPod": "North",
   "podName": "North",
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
   "home": "Flemington",
   "away": "Premiere",
   "time": "2026-12-08T19:00:00",
   "complete": true,
   "homePoints": 499,
   "awayPoints": 673,
   "homeGW": 3,
   "awayGW": 29,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Alex Lawrason",
      "Michael Capone"
     ],
     "a": [
      "Sam Forin",
      "Daniel Bradley"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Tom Matko",
      "Jason Rubilotta"
     ],
     "a": [
      "Daniel Xie",
      "Michael Mazzola"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "David Bailey",
      "Toby Athron"
     ],
     "a": [
      "Paul Iacullo",
      "Jason Ilkowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Paul Matzko",
      "Gabe Lantos"
     ],
     "a": [
      "Leonard Krenek",
      "Alfonse Calato"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Alex Lawrason",
      "Tom Matko"
     ],
     "a": [
      "Daniel Bradley",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "David Bailey",
      "Jason Rubilotta"
     ],
     "a": [
      "Sam Forin",
      "Michael Mazzola"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Michael Capone",
      "Toby Athron"
     ],
     "a": [
      "Paul Iacullo",
      "Leonard Krenek"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Stephen Villani",
      "Franco Napoletano"
     ],
     "a": [
      "Jason Ilkowitz",
      "Garrett Gross"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Franco Napoletano",
      "Tom Matko"
     ],
     "a": [
      "Alfonse Calato",
      "Sam Forin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Michael Capone",
      "Jason Rubilotta"
     ],
     "a": [
      "Daniel Xie",
      "Paul Iacullo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Paul Matzko",
      "Toby Athron"
     ],
     "a": [
      "Daniel Bradley",
      "Garrett Gross"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Stephen Villani",
      "Gabe Lantos"
     ],
     "a": [
      "Leonard Krenek",
      "Michael Mazzola"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Alex Lawrason",
      "Franco Napoletano"
     ],
     "a": [
      "Sam Forin",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Gabe Lantos",
      "Toby Athron"
     ],
     "a": [
      "Daniel Bradley",
      "Leonard Krenek"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "David Bailey",
      "Paul Matzko"
     ],
     "a": [
      "Jason Ilkowitz",
      "Michael Mazzola"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Stephen Villani",
      "Michael Capone"
     ],
     "a": [
      "Paul Iacullo",
      "Garrett Gross"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Gabe Lantos",
      "Tom Matko"
     ],
     "a": [
      "Sam Forin",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Paul Matzko",
      "David Bailey"
     ],
     "a": [
      "Daniel Bradley",
      "Michael Mazzola"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Franco Napoletano",
      "Jason Rubilotta"
     ],
     "a": [
      "Garrett Gross",
      "Paul Iacullo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Stephen Villani",
      "Alex Lawrason"
     ],
     "a": [
      "Jason Ilkowitz",
      "Leonard Krenek"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Alex Lawrason",
      "Toby Athron"
     ],
     "a": [
      "Sam Forin",
      "Michael Mazzola"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Tom Matko",
      "Michael Capone"
     ],
     "a": [
      "Alfonse Calato",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Franco Napoletano",
      "Gabe Lantos"
     ],
     "a": [
      "Jason Ilkowitz",
      "Leonard Krenek"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Stephen Villani",
      "David Bailey"
     ],
     "a": [
      "Daniel Bradley",
      "Garrett Gross"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Alex Lawrason",
      "Gabe Lantos"
     ],
     "a": [
      "Daniel Bradley",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Tom Matko",
      "Paul Matzko"
     ],
     "a": [
      "Michael Mazzola",
      "Alfonse Calato"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Franco Napoletano",
      "Michael Capone"
     ],
     "a": [
      "Paul Iacullo",
      "Sam Forin"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Stephen Villani",
      "Jason Rubilotta"
     ],
     "a": [
      "Garrett Gross",
      "Jason Ilkowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Alex Lawrason",
      "Paul Matzko"
     ],
     "a": [
      "Sam Forin",
      "Daniel Bradley"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Jason Rubilotta",
      "David Bailey"
     ],
     "a": [
      "Michael Mazzola",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Franco Napoletano",
      "Toby Athron"
     ],
     "a": [
      "Paul Iacullo",
      "Jason Ilkowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Stephen Villani",
      "Tom Matko"
     ],
     "a": [
      "Leonard Krenek",
      "Alfonse Calato"
     ]
    }
   ],
   "subs": [
    "Franco Napoletano"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Forward",
   "away": "Ballers Philly",
   "time": "2026-12-08T19:30:00",
   "complete": true,
   "homePoints": 580,
   "awayPoints": 644,
   "homeGW": 10,
   "awayGW": 22,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Aaron Sanchez",
      "Jeffrey Cooper"
     ],
     "a": [
      "Carlos Lichty",
      "Zach Strickland"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Sam Junker",
      "Ben Junker"
     ],
     "a": [
      "Jeffrey Mcshane",
      "Christopher Moscony"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Matt Demarco",
      "Joseph Walton"
     ],
     "a": [
      "Dung Pham",
      "Vi Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Michael Dyba",
      "Jason Rosenberg"
     ],
     "a": [
      "Hamad Rashid",
      "Brenton Pham"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Giacomo Ward",
      "Seth Kaufmann"
     ],
     "a": [
      "Tang Vu",
      "Ben Van Handel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jack Schmidt",
      "Ben Junker"
     ],
     "a": [
      "Josh Mermelstein",
      "Hamad Rashid"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jason Rosenberg",
      "Joseph Walton"
     ],
     "a": [
      "Carlos Lichty",
      "Zach Strickland"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Carlos Hernandez",
      "Matt Demarco"
     ],
     "a": [
      "Jeffrey Mcshane",
      "Christopher Moscony"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Matt Demarco",
      "Seth Kaufmann"
     ],
     "a": [
      "Brenton Pham",
      "Vi Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Jack Schmidt",
      "Michael Dyba"
     ],
     "a": [
      "Ben Van Handel",
      "Josh Mermelstein"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Carlos Hernandez",
      "Joseph Walton"
     ],
     "a": [
      "Dung Pham",
      "Hamad Rashid"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Aaron Sanchez",
      "Giacomo Ward"
     ],
     "a": [
      "Zach Strickland",
      "Tang Vu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jeffrey Cooper",
      "Ben Junker"
     ],
     "a": [
      "Dung Pham",
      "Carlos Lichty"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sam Junker",
      "Jack Schmidt"
     ],
     "a": [
      "Josh Mermelstein",
      "Jeffrey Mcshane"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Jason Rosenberg",
      "Joseph Walton"
     ],
     "a": [
      "Ben Van Handel",
      "Tang Vu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Carlos Hernandez",
      "Giacomo Ward"
     ],
     "a": [
      "Vi Quach",
      "Christopher Moscony"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Matt Demarco",
      "Ben Junker"
     ],
     "a": [
      "Brenton Pham",
      "Christopher Moscony"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Michael Dyba",
      "Joseph Walton"
     ],
     "a": [
      "Carlos Lichty",
      "Vi Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jeffrey Cooper",
      "Seth Kaufmann"
     ],
     "a": [
      "Zach Strickland",
      "Tang Vu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Aaron Sanchez",
      "Jack Schmidt"
     ],
     "a": [
      "Dung Pham",
      "Jeffrey Mcshane"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sam Junker",
      "Giacomo Ward"
     ],
     "a": [
      "Hamad Rashid",
      "Brenton Pham"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jason Rosenberg",
      "Jeffrey Cooper"
     ],
     "a": [
      "Josh Mermelstein",
      "Ben Van Handel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Seth Kaufmann",
      "Ben Junker"
     ],
     "a": [
      "Carlos Lichty",
      "Dung Pham"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jack Schmidt",
      "Michael Dyba"
     ],
     "a": [
      "Tang Vu",
      "Jeffrey Mcshane"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Matt Demarco",
      "Joseph Walton"
     ],
     "a": [
      "Zach Strickland",
      "Vi Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Carlos Hernandez",
      "Jason Rosenberg"
     ],
     "a": [
      "Josh Mermelstein",
      "Hamad Rashid"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Giacomo Ward",
      "Seth Kaufmann"
     ],
     "a": [
      "Brenton Pham",
      "Christopher Moscony"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ben Junker",
      "Jeffrey Cooper"
     ],
     "a": [
      "Ben Van Handel",
      "Carlos Lichty"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Seth Kaufmann",
      "Joseph Walton"
     ],
     "a": [
      "Carlos Lichty",
      "Jeffrey Mcshane"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jeffrey Cooper",
      "Matt Demarco"
     ],
     "a": [
      "Dung Pham",
      "Vi Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Ben Junker",
      "Jason Rosenberg"
     ],
     "a": [
      "Zach Strickland",
      "Christopher Moscony"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Michael Dyba",
      "Aaron Sanchez"
     ],
     "a": [
      "Brenton Pham",
      "Ben Van Handel"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 1,
   "home": "Dill Dinkers Newport",
   "away": "Pickle Juice Blackwood",
   "time": "2026-12-08T19:30:00",
   "complete": true,
   "homePoints": 640,
   "awayPoints": 586,
   "homeGW": 21,
   "awayGW": 11,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Matthew Landis",
      "Brad Landis"
     ],
     "a": [
      "Aleks Mirkovic",
      "Nickolas Noone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Dylan Tjio",
      "Jayadeep Reddy Kamireddy"
     ],
     "a": [
      "Jesse Pettit",
      "Mike Esfahani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Alex Bey",
      "Prithvi Arora"
     ],
     "a": [
      "Henry Brenes",
      "Anthony Oliver"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Savan Patel",
      "Leland Weinert"
     ],
     "a": [
      "Simon Darlington",
      "Kevin Zhang"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Dylan Tjio",
      "Savan Patel"
     ],
     "a": [
      "Jesse Pettit",
      "Simon Darlington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jayadeep Reddy Kamireddy",
      "Felipe Tellez"
     ],
     "a": [
      "Aleks Mirkovic",
      "Anthony Oliver"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Matthew Landis",
      "Prithvi Arora"
     ],
     "a": [
      "David Aliquo",
      "Nickolas Noone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Brad Landis",
      "Leland Weinert"
     ],
     "a": [
      "Mike Esfahani",
      "Kevin Zhang"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Matthew Landis",
      "Felipe Tellez"
     ],
     "a": [
      "Nickolas Noone",
      "Anthony Oliver"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Savan Patel",
      "Dylan Tjio"
     ],
     "a": [
      "Aleks Mirkovic",
      "Simon Darlington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Alex Bey",
      "Brad Landis"
     ],
     "a": [
      "David Aliquo",
      "Henry Brenes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Willie Simmons",
      "Leland Weinert"
     ],
     "a": [
      "Kevin Zhang",
      "Mike Esfahani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Matthew Landis",
      "Prithvi Arora"
     ],
     "a": [
      "Anthony Oliver",
      "Jesse Pettit"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Willie Simmons",
      "Leland Weinert"
     ],
     "a": [
      "Nickolas Noone",
      "Kevin Zhang"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jayadeep Reddy Kamireddy",
      "Savan Patel"
     ],
     "a": [
      "Henry Brenes",
      "Simon Darlington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Alex Bey",
      "Felipe Tellez"
     ],
     "a": [
      "Mike Esfahani",
      "David Aliquo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Leland Weinert",
      "Dylan Tjio"
     ],
     "a": [
      "Kevin Zhang",
      "Anthony Oliver"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Alex Bey",
      "Savan Patel"
     ],
     "a": [
      "Simon Darlington",
      "Nickolas Noone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Prithvi Arora",
      "Brad Landis"
     ],
     "a": [
      "David Aliquo",
      "Henry Brenes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jayadeep Reddy Kamireddy",
      "Felipe Tellez"
     ],
     "a": [
      "Jesse Pettit",
      "Aleks Mirkovic"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Willie Simmons",
      "Prithvi Arora"
     ],
     "a": [
      "Simon Darlington",
      "Jesse Pettit"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Felipe Tellez",
      "Savan Patel"
     ],
     "a": [
      "Henry Brenes",
      "Aleks Mirkovic"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Brad Landis",
      "Matthew Landis"
     ],
     "a": [
      "David Aliquo",
      "Anthony Oliver"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Dylan Tjio",
      "Jayadeep Reddy Kamireddy"
     ],
     "a": [
      "Mike Esfahani",
      "Nickolas Noone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Prithvi Arora",
      "Felipe Tellez"
     ],
     "a": [
      "Jesse Pettit",
      "Henry Brenes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Leland Weinert",
      "Dylan Tjio"
     ],
     "a": [
      "Kevin Zhang",
      "David Aliquo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Willie Simmons",
      "Matthew Landis"
     ],
     "a": [
      "Aleks Mirkovic",
      "Mike Esfahani"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Alex Bey",
      "Brad Landis"
     ],
     "a": [
      "Anthony Oliver",
      "Simon Darlington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Alex Bey",
      "Willie Simmons"
     ],
     "a": [
      "Kevin Zhang",
      "Jesse Pettit"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Prithvi Arora",
      "Brad Landis"
     ],
     "a": [
      "Aleks Mirkovic",
      "Henry Brenes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Matthew Landis",
      "Felipe Tellez"
     ],
     "a": [
      "David Aliquo",
      "Nickolas Noone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Savan Patel",
      "Jayadeep Reddy Kamireddy"
     ],
     "a": [
      "Mike Esfahani",
      "Anthony Oliver"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 1,
   "home": "Pickleball HQ",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2026-12-08T19:30:00",
   "complete": true,
   "homePoints": 581,
   "awayPoints": 603,
   "homeGW": 15,
   "awayGW": 17,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Laurence Whittam",
      "Nesip Cengiz"
     ],
     "a": [
      "Corey Chen",
      "Ritesh Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Shawn Mayer",
      "Shymon Pankajakshan"
     ],
     "a": [
      "George Vega Jr",
      "Christopher Monzon"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Aseem Sharma",
      "Matthew Rafaniello"
     ],
     "a": [
      "Ed Villaverde",
      "Matthew Wolkofsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kevin Lew",
      "Niman Ahmeti"
     ],
     "a": [
      "Lou Gomez",
      "Ryan Peixoto"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jose Campos",
      "Kevin Lew"
     ],
     "a": [
      "Corey Chen",
      "Ritesh Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Laurence Whittam",
      "Nesip Cengiz"
     ],
     "a": [
      "George Vega Jr",
      "Jonathan Ye"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Aseem Sharma",
      "Shymon Pankajakshan"
     ],
     "a": [
      "Ryan Peixoto",
      "Lou Gomez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Matthew Rafaniello",
      "Shawn Mayer"
     ],
     "a": [
      "Ed Villaverde",
      "Christopher Monzon"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Kevin Lew",
      "Laurence Whittam"
     ],
     "a": [
      "George Vega Jr",
      "Ritesh Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Jose Campos",
      "Shymon Pankajakshan"
     ],
     "a": [
      "Matthew Wolkofsky",
      "Corey Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Matthew Rafaniello",
      "Shawn Mayer"
     ],
     "a": [
      "Ed Villaverde",
      "Christopher Monzon"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Niman Ahmeti",
      "Nesip Cengiz"
     ],
     "a": [
      "Lou Gomez",
      "Jonathan Ye"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Shymon Pankajakshan",
      "Jose Campos"
     ],
     "a": [
      "George Vega Jr",
      "Ritesh Patel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Laurence Whittam",
      "Aseem Sharma"
     ],
     "a": [
      "Jonathan Ye",
      "Ryan Peixoto"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kevin Lew",
      "Matthew Rafaniello"
     ],
     "a": [
      "Lou Gomez",
      "Matthew Wolkofsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Niman Ahmeti",
      "Nesip Cengiz"
     ],
     "a": [
      "Christopher Monzon",
      "Corey Chen"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Shawn Mayer",
      "Jose Campos"
     ],
     "a": [
      "Corey Chen",
      "Ed Villaverde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Laurence Whittam",
      "Aseem Sharma"
     ],
     "a": [
      "Christopher Monzon",
      "Jonathan Ye"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Shymon Pankajakshan",
      "Niman Ahmeti"
     ],
     "a": [
      "Ryan Peixoto",
      "Matthew Wolkofsky"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Kevin Lew",
      "Nesip Cengiz"
     ],
     "a": [
      "Lou Gomez",
      "George Vega Jr"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Matthew Rafaniello",
      "Nesip Cengiz"
     ],
     "a": [
      "George Vega Jr",
      "Lou Gomez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Shymon Pankajakshan",
      "Shawn Mayer"
     ],
     "a": [
      "Ritesh Patel",
      "Ed Villaverde"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jose Campos",
      "Niman Ahmeti"
     ],
     "a": [
      "Corey Chen",
      "Christopher Monzon"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Aseem Sharma",
      "Kevin Lew"
     ],
     "a": [
      "Jonathan Ye",
      "Ryan Peixoto"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Matthew Rafaniello",
      "Nesip Cengiz"
     ],
     "a": [
      "Corey Chen",
      "George Vega Jr"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Niman Ahmeti",
      "Shymon Pankajakshan"
     ],
     "a": [
      "Ritesh Patel",
      "Ryan Peixoto"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jose Campos",
      "Laurence Whittam"
     ],
     "a": [
      "Ed Villaverde",
      "Jonathan Ye"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Aseem Sharma",
      "Shawn Mayer"
     ],
     "a": [
      "Matthew Wolkofsky",
      "Christopher Monzon"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Shymon Pankajakshan",
      "Laurence Whittam"
     ],
     "a": [
      "Corey Chen",
      "George Vega Jr"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Shawn Mayer",
      "Aseem Sharma"
     ],
     "a": [
      "Ritesh Patel",
      "Jonathan Ye"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Matthew Rafaniello",
      "Niman Ahmeti"
     ],
     "a": [
      "Lou Gomez",
      "Christopher Monzon"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jose Campos",
      "Kevin Lew"
     ],
     "a": [
      "Ed Villaverde",
      "Matthew Wolkofsky"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": null,
   "week": 2,
   "home": "Flemington",
   "away": "Pickleball HQ",
   "time": "2026-12-15T19:00:00",
   "complete": false,
   "games": [
    {
     "t": "male",
     "h": [
      "Toby Athron",
      "Michael Capone"
     ],
     "a": [
      "Jose Campos",
      "Shymon Pankajakshan"
     ]
    },
    {
     "t": "male",
     "h": [
      "Tom Matko",
      "Lakshmikanth Chaluvadi"
     ],
     "a": [
      "Matthew Rafaniello",
      "Laurence Whittam"
     ]
    },
    {
     "t": "male",
     "h": [
      "Alex Lawrason",
      "Ken Carlson"
     ],
     "a": [
      "Kevin Lew",
      "Jonathan Wong"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Gabe Lantos",
      "Tom Hadler"
     ],
     "a": [
      "Aseem Sharma",
      "Omar Torres"
     ]
    },
    {
     "t": "male",
     "h": [
      "Alex Lawrason",
      "Tom Matko"
     ],
     "a": [
      "Shymon Pankajakshan",
      "Jose Campos"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jason Rubilotta",
      "Ken Carlson"
     ],
     "a": [
      "Kevin Lew",
      "Jonathan Wong"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Toby Athron",
      "Michael Capone"
     ],
     "a": [
      "Shawn Mayer",
      "Laurence Whittam"
     ]
    },
    {
     "t": "male",
     "h": [
      "Stephen Villani",
      "Lakshmikanth Chaluvadi"
     ],
     "a": [
      "Niman Ahmeti",
      "Omar Torres"
     ]
    },
    {
     "t": "male",
     "h": [
      "Alex Lawrason",
      "Tom Hadler"
     ],
     "a": [
      "Jose Campos",
      "Omar Torres"
     ]
    },
    {
     "t": "male",
     "h": [
      "Tom Matko",
      "Lakshmikanth Chaluvadi"
     ],
     "a": [
      "Matthew Rafaniello",
      "Laurence Whittam"
     ]
    },
    {
     "t": "male",
     "h": [
      "Stephen Villani",
      "Michael Capone"
     ],
     "a": [
      "Nesip Cengiz",
      "Niman Ahmeti"
     ]
    },
    {
     "t": "male",
     "h": [
      "Gabe Lantos",
      "Toby Athron"
     ],
     "a": [
      "Aseem Sharma",
      "Shymon Pankajakshan"
     ]
    },
    {
     "t": "male",
     "h": [
      "Stephen Villani",
      "Lakshmikanth Chaluvadi"
     ],
     "a": [
      "Aseem Sharma",
      "Shymon Pankajakshan"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jason Rubilotta",
      "Ken Carlson"
     ],
     "a": [
      "Matthew Rafaniello",
      "Shawn Mayer"
     ]
    },
    {
     "t": "male",
     "h": [
      "Gabe Lantos",
      "Toby Athron"
     ],
     "a": [
      "Nesip Cengiz",
      "Niman Ahmeti"
     ]
    },
    {
     "t": "male",
     "h": [
      "Tom Matko",
      "Tom Hadler"
     ],
     "a": [
      "Jose Campos",
      "Laurence Whittam"
     ]
    },
    {
     "t": "male",
     "h": [
      "Toby Athron",
      "Alex Lawrason"
     ],
     "a": [
      "Laurence Whittam",
      "Niman Ahmeti"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jason Rubilotta",
      "Lakshmikanth Chaluvadi"
     ],
     "a": [
      "Matthew Rafaniello",
      "Shawn Mayer"
     ]
    },
    {
     "t": "male",
     "h": [
      "Stephen Villani",
      "Michael Capone"
     ],
     "a": [
      "Nesip Cengiz",
      "Kevin Lew"
     ]
    },
    {
     "t": "male",
     "h": [
      "Tom Matko",
      "Tom Hadler"
     ],
     "a": [
      "Shymon Pankajakshan",
      "Omar Torres"
     ]
    },
    {
     "t": "male",
     "h": [
      "Stephen Villani",
      "Tom Matko"
     ],
     "a": [
      "Laurence Whittam",
      "Nesip Cengiz"
     ]
    },
    {
     "t": "male",
     "h": [
      "Gabe Lantos",
      "Tom Hadler"
     ],
     "a": [
      "Matthew Rafaniello",
      "Kevin Lew"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jason Rubilotta",
      "Michael Capone"
     ],
     "a": [
      "Aseem Sharma",
      "Shawn Mayer"
     ]
    },
    {
     "t": "male",
     "h": [
      "Alex Lawrason",
      "Ken Carlson"
     ],
     "a": [
      "Shymon Pankajakshan",
      "Jonathan Wong"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Gabe Lantos",
      "Stephen Villani"
     ],
     "a": [
      "Matthew Rafaniello",
      "Kevin Lew"
     ]
    },
    {
     "t": "male",
     "h": [
      "Toby Athron",
      "Alex Lawrason"
     ],
     "a": [
      "Shawn Mayer",
      "Jose Campos"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ken Carlson",
      "Tom Hadler"
     ],
     "a": [
      "Nesip Cengiz",
      "Jonathan Wong"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Jason Rubilotta",
      "Lakshmikanth Chaluvadi"
     ],
     "a": [
      "Omar Torres",
      "Aseem Sharma"
     ]
    },
    {
     "t": "male",
     "h": [
      "Alex Lawrason",
      "Tom Matko"
     ],
     "a": [
      "Kevin Lew",
      "Jose Campos"
     ]
    },
    {
     "t": "male",
     "h": [
      "Gabe Lantos",
      "Stephen Villani"
     ],
     "a": [
      "Omar Torres",
      "Niman Ahmeti"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ken Carlson",
      "Tom Hadler"
     ],
     "a": [
      "Nesip Cengiz",
      "Jonathan Wong"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Jason Rubilotta",
      "Michael Capone"
     ],
     "a": [
      "Shawn Mayer",
      "Aseem Sharma"
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 2,
   "home": "Dill Dinkers Newport",
   "away": "Forward",
   "time": "2026-12-15T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "male",
     "h": [
      "Dylan Tjio",
      "Prithvi Arora"
     ],
     "a": [
      "Jeffrey Cooper",
      "Matt Demarco"
     ]
    },
    {
     "t": "male",
     "h": [
      "Alex Bey",
      "Willie Simmons"
     ],
     "a": [
      "Aaron Sanchez",
      "Joseph Walton"
     ]
    },
    {
     "t": "male",
     "h": [
      "Felipe Tellez",
      "Savan Patel"
     ],
     "a": [
      "Michael Dyba",
      "Seth Kaufmann"
     ]
    },
    {
     "t": "male",
     "h": [
      "Leland Weinert",
      "Keith Brittingham"
     ],
     "a": [
      "Jack Schmidt",
      "Carlos Hernandez"
     ]
    },
    {
     "t": "male",
     "h": [
      "Prithvi Arora",
      "Yinxing Lin"
     ],
     "a": [
      "Aaron Sanchez",
      "Jeffrey Cooper"
     ]
    },
    {
     "t": "male",
     "h": [
      "Alex Bey",
      "Willie Simmons"
     ],
     "a": [
      "Matt Demarco",
      "Joseph Walton"
     ]
    },
    {
     "t": "male",
     "h": [
      "Dylan Tjio",
      "Jayadeep Reddy Kamireddy"
     ],
     "a": [
      "Sam Junker",
      "Ben Junker"
     ]
    },
    {
     "t": "male",
     "h": [
      "Felipe Tellez",
      "Savan Patel"
     ],
     "a": [
      "Seth Kaufmann",
      "Giacomo Ward"
     ]
    },
    {
     "t": "male",
     "h": [
      "Dylan Tjio",
      "Felipe Tellez"
     ],
     "a": [
      "Carlos Hernandez",
      "Ben Junker"
     ]
    },
    {
     "t": "male",
     "h": [
      "Savan Patel",
      "Jayadeep Reddy Kamireddy"
     ],
     "a": [
      "Sam Junker",
      "Jack Schmidt"
     ]
    },
    {
     "t": "male",
     "h": [
      "Leland Weinert",
      "Keith Brittingham"
     ],
     "a": [
      "Michael Dyba",
      "Giacomo Ward"
     ]
    },
    {
     "t": "male",
     "h": [
      "Alex Bey",
      "Prithvi Arora"
     ],
     "a": [
      "Seth Kaufmann",
      "Matt Demarco"
     ]
    },
    {
     "t": "male",
     "h": [
      "Prithvi Arora",
      "Felipe Tellez"
     ],
     "a": [
      "Joseph Walton",
      "Jeffrey Cooper"
     ]
    },
    {
     "t": "male",
     "h": [
      "Savan Patel",
      "Dylan Tjio"
     ],
     "a": [
      "Ben Junker",
      "Jack Schmidt"
     ]
    },
    {
     "t": "male",
     "h": [
      "Yinxing Lin",
      "Leland Weinert"
     ],
     "a": [
      "Sam Junker",
      "Giacomo Ward"
     ]
    },
    {
     "t": "male",
     "h": [
      "Alex Bey",
      "Keith Brittingham"
     ],
     "a": [
      "Aaron Sanchez",
      "Michael Dyba"
     ]
    },
    {
     "t": "male",
     "h": [
      "Alex Bey",
      "Prithvi Arora"
     ],
     "a": [
      "Jeffrey Cooper",
      "Matt Demarco"
     ]
    },
    {
     "t": "male",
     "h": [
      "Dylan Tjio",
      "Yinxing Lin"
     ],
     "a": [
      "Aaron Sanchez",
      "Joseph Walton"
     ]
    },
    {
     "t": "male",
     "h": [
      "Willie Simmons",
      "Leland Weinert"
     ],
     "a": [
      "Jack Schmidt",
      "Seth Kaufmann"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jayadeep Reddy Kamireddy",
      "Felipe Tellez"
     ],
     "a": [
      "Carlos Hernandez",
      "Sam Junker"
     ]
    },
    {
     "t": "male",
     "h": [
      "Prithvi Arora",
      "Keith Brittingham"
     ],
     "a": [
      "Ben Junker",
      "Sam Junker"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jayadeep Reddy Kamireddy",
      "Felipe Tellez"
     ],
     "a": [
      "Giacomo Ward",
      "Carlos Hernandez"
     ]
    },
    {
     "t": "male",
     "h": [
      "Yinxing Lin",
      "Leland Weinert"
     ],
     "a": [
      "Jack Schmidt",
      "Michael Dyba"
     ]
    },
    {
     "t": "male",
     "h": [
      "Alex Bey",
      "Savan Patel"
     ],
     "a": [
      "Seth Kaufmann",
      "Jeffrey Cooper"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jayadeep Reddy Kamireddy",
      "Keith Brittingham"
     ],
     "a": [
      "Joseph Walton",
      "Michael Dyba"
     ]
    },
    {
     "t": "male",
     "h": [
      "Prithvi Arora",
      "Dylan Tjio"
     ],
     "a": [
      "Matt Demarco",
      "Aaron Sanchez"
     ]
    },
    {
     "t": "male",
     "h": [
      "Felipe Tellez",
      "Leland Weinert"
     ],
     "a": [
      "Sam Junker",
      "Giacomo Ward"
     ]
    },
    {
     "t": "male",
     "h": [
      "Savan Patel",
      "Yinxing Lin"
     ],
     "a": [
      "Seth Kaufmann",
      "Ben Junker"
     ]
    },
    {
     "t": "male",
     "h": [
      "Yinxing Lin",
      "Prithvi Arora"
     ],
     "a": [
      "Matt Demarco",
      "Joseph Walton"
     ]
    },
    {
     "t": "male",
     "h": [
      "Dylan Tjio",
      "Savan Patel"
     ],
     "a": [
      "Aaron Sanchez",
      "Jeffrey Cooper"
     ]
    },
    {
     "t": "male",
     "h": [
      "Willie Simmons",
      "Leland Weinert"
     ],
     "a": [
      "Ben Junker",
      "Michael Dyba"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jayadeep Reddy Kamireddy",
      "Keith Brittingham"
     ],
     "a": [
      "Giacomo Ward",
      "Jack Schmidt"
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 2,
   "home": "Pickle Juice Blackwood",
   "away": "Ballers Philly",
   "time": "2026-12-15T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "male",
     "h": [
      "Anthony Oliver",
      "Jon Palabay"
     ],
     "a": [
      "Jared Rapoport",
      "Zach Strickland"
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
      "Nick Adams",
      "Simon Darlington"
     ],
     "a": [
      "Brenton Pham",
      "Tang Vu"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jesse Pettit",
      "Nickolas Noone"
     ],
     "a": [
      "Thomas Nguyen",
      "Carlos Lichty"
     ]
    },
    {
     "t": "male",
     "h": [
      "Kevin Zhang",
      "Zach Victor"
     ],
     "a": [
      "Hamad Rashid",
      "Josh Mermelstein"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jesse Pettit",
      "Justin Pollock"
     ],
     "a": [
      "Ben Van Handel",
      "Vi Quach"
     ]
    },
    {
     "t": "male",
     "h": [
      "Nick Adams",
      "David Aliquo"
     ],
     "a": [
      "Dung Pham",
      "Thomas Nguyen"
     ]
    },
    {
     "t": "male",
     "h": [
      "Zach Victor",
      "Kevin Zhang"
     ],
     "a": [
      "Zach Strickland",
      "Carlos Lichty"
     ]
    },
    {
     "t": "male",
     "h": [
      "Nickolas Noone",
      "Simon Darlington"
     ],
     "a": [
      "Hamad Rashid",
      "Tang Vu"
     ]
    },
    {
     "t": "male",
     "h": [
      "Anthony Oliver",
      "Kevin Zhang"
     ],
     "a": [
      "Carlos Lichty",
      "Vi Quach"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jon Palabay",
      "Justin Pollock"
     ],
     "a": [
      "Josh Mermelstein",
      "Dung Pham"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Simon Darlington",
      "Jesse Pettit"
     ],
     "a": [
      "Hamad Rashid",
      "Ben Van Handel"
     ]
    },
    {
     "t": "male",
     "h": [
      "Nickolas Noone",
      "David Aliquo"
     ],
     "a": [
      "Tang Vu",
      "Jared Rapoport"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Anthony Oliver",
      "Nick Adams"
     ],
     "a": [
      "Brenton Pham",
      "Thomas Nguyen"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jon Palabay",
      "Zach Victor"
     ],
     "a": [
      "Ben Van Handel",
      "Zach Strickland"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Simon Darlington",
      "Jesse Pettit"
     ],
     "a": [
      "Dung Pham",
      "Josh Mermelstein"
     ]
    },
    {
     "t": "male",
     "h": [
      "Kevin Zhang",
      "Justin Pollock"
     ],
     "a": [
      "Jared Rapoport",
      "Vi Quach"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Nick Adams",
      "Kevin Zhang"
     ],
     "a": [
      "Brenton Pham",
      "Josh Mermelstein"
     ]
    },
    {
     "t": "male",
     "h": [
      "Nickolas Noone",
      "David Aliquo"
     ],
     "a": [
      "Dung Pham",
      "Tang Vu"
     ]
    },
    {
     "t": "male",
     "h": [
      "Anthony Oliver",
      "Justin Pollock"
     ],
     "a": [
      "Thomas Nguyen",
      "Vi Quach"
     ]
    },
    {
     "t": "male",
     "h": [
      "Simon Darlington",
      "Zach Victor"
     ],
     "a": [
      "Jared Rapoport",
      "Zach Strickland"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Anthony Oliver",
      "Jesse Pettit"
     ],
     "a": [
      "Carlos Lichty",
      "Thomas Nguyen"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jon Palabay",
      "Zach Victor"
     ],
     "a": [
      "Ben Van Handel",
      "Tang Vu"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Nick Adams",
      "Nickolas Noone"
     ],
     "a": [
      "Brenton Pham",
      "Hamad Rashid"
     ]
    },
    {
     "t": "male",
     "h": [
      "David Aliquo",
      "Justin Pollock"
     ],
     "a": [
      "Vi Quach",
      "Josh Mermelstein"
     ]
    },
    {
     "t": "male",
     "h": [
      "Anthony Oliver",
      "Zach Victor"
     ],
     "a": [
      "Thomas Nguyen",
      "Zach Strickland"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jon Palabay",
      "Nickolas Noone"
     ],
     "a": [
      "Carlos Lichty",
      "Ben Van Handel"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Jesse Pettit",
      "David Aliquo"
     ],
     "a": [
      "Jared Rapoport",
      "Vi Quach"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Kevin Zhang",
      "Simon Darlington"
     ],
     "a": [
      "Hamad Rashid",
      "Josh Mermelstein"
     ]
    },
    {
     "t": "male",
     "h": [
      "Jon Palabay",
      "Justin Pollock"
     ],
     "a": [
      "Carlos Lichty",
      "Brenton Pham"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "male",
     "h": [
      "Nick Adams",
      "Jesse Pettit"
     ],
     "a": [
      "Tang Vu",
      "Jared Rapoport"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Nickolas Noone",
      "Anthony Oliver"
     ],
     "a": [
      "Dung Pham",
      "Ben Van Handel"
     ]
    },
    {
     "t": "male",
     "h": [
      "David Aliquo",
      "Zach Victor"
     ],
     "a": [
      "Zach Strickland",
      "Hamad Rashid"
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 2,
   "home": "Pickle House",
   "away": "Premiere",
   "time": "2026-12-15T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "male",
     "h": [
      "Michael Vollmer",
      "Edwin Garcia"
     ],
     "a": [
      "Paul Iacullo",
      "Daniel Xie"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Brandon Calmo",
      "Chris Machuzak"
     ],
     "a": [
      "Garrett Gross",
      "Brian “Bubba” Falco"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Eric Goldman",
      "Aidan Fredericks"
     ],
     "a": [
      "Erik Lombardo",
      "Jason Ilkowitz"
     ]
    },
    {
     "t": "male",
     "h": [
      "Danny Ruiz",
      "Luis Guzman"
     ],
     "a": [
      "Leonard Krenek",
      "Steven Santiago"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ben CortéS",
      "Danny Ruiz"
     ],
     "a": [
      "Erik Lombardo",
      "Brian “Bubba” Falco"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Brandon Calmo",
      "Eric Goldman"
     ],
     "a": [
      "Steven Santiago",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Machuzak",
      "Michael Vollmer"
     ],
     "a": [
      "Garrett Gross",
      "Paul Iacullo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Matthew Buffolino",
      "Aidan Fredericks"
     ],
     "a": [
      "Alfonse Calato",
      "Leonard Krenek"
     ]
    },
    {
     "t": "male",
     "h": [
      "Luis Guzman",
      "Danny Ruiz"
     ],
     "a": [
      "Leonard Krenek",
      "Steven Santiago"
     ]
    },
    {
     "t": "male",
     "h": [
      "Matthew Buffolino",
      "Eric Goldman"
     ],
     "a": [
      "Alfonse Calato",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "h": [
      "Brandon Calmo",
      "Chris Machuzak"
     ],
     "a": [
      "Erik Lombardo",
      "Jason Ilkowitz"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ben CortéS",
      "Edwin Garcia"
     ],
     "a": [
      "Garrett Gross",
      "Paul Iacullo"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Matthew Buffolino",
      "Eric Goldman"
     ],
     "a": [
      "Daniel Xie",
      "Erik Lombardo"
     ]
    },
    {
     "t": "male",
     "h": [
      "Danny Ruiz",
      "Brandon Calmo"
     ],
     "a": [
      "Alfonse Calato",
      "Steven Santiago"
     ]
    },
    {
     "t": "male",
     "h": [
      "Aidan Fredericks",
      "Michael Vollmer"
     ],
     "a": [
      "Garrett Gross",
      "Leonard Krenek"
     ]
    },
    {
     "t": "male",
     "h": [
      "Luis Guzman",
      "Ben CortéS"
     ],
     "a": [
      "Paul Iacullo",
      "Jason Ilkowitz"
     ]
    },
    {
     "t": "male",
     "h": [
      "Aidan Fredericks",
      "Luis Guzman"
     ],
     "a": [
      "Leonard Krenek",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "h": [
      "Eric Goldman",
      "Chris Machuzak"
     ],
     "a": [
      "Paul Iacullo",
      "Brian “Bubba” Falco"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Ben CortéS",
      "Brandon Calmo"
     ],
     "a": [
      "Garrett Gross",
      "Jason Ilkowitz"
     ]
    },
    {
     "t": "male",
     "h": [
      "Danny Ruiz",
      "Matthew Buffolino"
     ],
     "a": [
      "Erik Lombardo",
      "Steven Santiago"
     ]
    },
    {
     "t": "male",
     "h": [
      "Michael Vollmer",
      "Edwin Garcia"
     ],
     "a": [
      "Alfonse Calato",
      "Jason Ilkowitz"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Brandon Calmo",
      "Ben CortéS"
     ],
     "a": [
      "Paul Iacullo",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "h": [
      "Aidan Fredericks",
      "Luis Guzman"
     ],
     "a": [
      "Erik Lombardo",
      "Leonard Krenek"
     ]
    },
    {
     "t": "male",
     "h": [
      "Danny Ruiz",
      "Matthew Buffolino"
     ],
     "a": [
      "Garrett Gross",
      "Steven Santiago"
     ]
    },
    {
     "t": "male",
     "h": [
      "Ben CortéS",
      "Chris Machuzak"
     ],
     "a": [
      "Jason Ilkowitz",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "h": [
      "Edwin Garcia",
      "Eric Goldman"
     ],
     "a": [
      "Alfonse Calato",
      "Brian “Bubba” Falco"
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
      "Danny Ruiz",
      "Brandon Calmo"
     ],
     "a": [
      "Erik Lombardo",
      "Leonard Krenek"
     ]
    },
    {
     "t": "male",
     "h": [
      "Matthew Buffolino",
      "Luis Guzman"
     ],
     "a": [
      "Paul Iacullo",
      "Steven Santiago"
     ]
    },
    {
     "t": "male",
     "h": [
      "Aidan Fredericks",
      "Edwin Garcia"
     ],
     "a": [
      "Steven Santiago",
      "Daniel Xie"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Danny Ruiz",
      "Eric Goldman"
     ],
     "a": [
      "Erik Lombardo",
      "Brian “Bubba” Falco"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "male",
     "h": [
      "Brandon Calmo",
      "Matthew Buffolino"
     ],
     "a": [
      "Paul Iacullo",
      "Jason Ilkowitz"
     ]
    },
    {
     "t": "male",
     "h": [
      "Chris Machuzak",
      "Michael Vollmer"
     ],
     "a": [
      "Alfonse Calato",
      "Leonard Krenek"
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 3,
   "home": "Premiere",
   "away": "Pickle House",
   "time": "2026-12-22T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 3,
   "home": "Ballers Philly",
   "away": "Dill Dinkers Newport",
   "time": "2026-12-22T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 3,
   "home": "Forward",
   "away": "Pickle Juice Blackwood",
   "time": "2026-12-22T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 3,
   "home": "Pickleball HQ",
   "away": "Flemington",
   "time": "2026-12-22T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Premiere",
   "time": "2027-01-05T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Flemington",
   "away": "Pickle House",
   "time": "2027-01-05T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Ballers Philly",
   "away": "Forward",
   "time": "2027-01-05T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Pickle Juice Blackwood",
   "away": "Dill Dinkers Newport",
   "time": "2027-01-05T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Premiere",
   "away": "Pickleball HQ",
   "time": "2027-01-12T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Ballers Philly",
   "away": "Pickle Juice Blackwood",
   "time": "2027-01-12T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Pickle House",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2027-01-12T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Forward",
   "away": "Dill Dinkers Newport",
   "time": "2027-01-12T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Flemington",
   "time": "2027-01-19T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Dill Dinkers Newport",
   "away": "Ballers Philly",
   "time": "2027-01-19T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Pickle Juice Blackwood",
   "away": "Forward",
   "time": "2027-01-19T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Pickleball HQ",
   "away": "Pickle House",
   "time": "2027-01-19T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Pickleball HQ",
   "time": "2027-01-26T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Premiere",
   "away": "Flemington",
   "time": "2027-01-26T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Forward",
   "away": "Ballers Philly",
   "time": "2027-01-26T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Dill Dinkers Newport",
   "away": "Pickle Juice Blackwood",
   "time": "2027-01-26T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Pickleball Kingdom Hillsborough",
   "away": "Pickle House",
   "time": "2027-02-02T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Pickleball HQ",
   "away": "Premiere",
   "time": "2027-02-02T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Pickle Juice Blackwood",
   "away": "Ballers Philly",
   "time": "2027-02-02T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Dill Dinkers Newport",
   "away": "Forward",
   "time": "2027-02-02T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Premiere",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2027-02-09T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Forward",
   "away": "Pickle Juice Blackwood",
   "time": "2027-02-09T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Pickle House",
   "away": "Flemington",
   "time": "2027-02-09T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Ballers Philly",
   "away": "Dill Dinkers Newport",
   "time": "2027-02-09T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 11,
   "home": "Flemington",
   "away": "Pickleball Kingdom Hillsborough",
   "time": "2027-02-16T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 11,
   "home": "Pickle House",
   "away": "Pickleball HQ",
   "time": "2027-02-16T19:30:00",
   "complete": false
  }
 ],
 "playoffs": [],
 "extraPlayerIds": {
  "Kalpen Modi": "05e56a30-43ef-4324-a6f4-d306e5ef7103",
  "Frank Kong": "33baac8e-fe7f-4c97-8443-0687777b2ed2",
  "Rob Stever": "519426b7-932a-4dd5-9865-ebaadb3d226d",
  "Christopher Balan": "5fa834df-5bb9-4aac-9980-66962cb6f0a1",
  "Robert Maticchio": "730f2b12-9d9b-4016-accb-05a7a74f5244",
  "Eden Ksendzovsky": "75496a80-8064-40ae-ba4b-36c156d70885",
  "William Waggenspack": "8aaeb517-ab68-4f67-9b9b-e347909f52e7",
  "Gary White": "9a26eab9-96be-45e1-b380-2845a0e8e668",
  "Richard Damacela": "fc0abf38-c240-44e7-b6e1-67d0a2618d2e"
 },
 "availableSubs": [
  {
   "name": "Kalpen Modi",
   "playerId": "05e56a30-43ef-4324-a6f4-d306e5ef7103",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Frank Kong",
   "playerId": "33baac8e-fe7f-4c97-8443-0687777b2ed2",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jon Palabay",
   "playerId": "34f3ac90-3b92-469c-8ae9-b88fea16ffa1",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Franco Napoletano",
   "playerId": "3ad66345-8802-4489-b13c-e5d5dc89dd5d",
   "gender": "Male",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Rob Stever",
   "playerId": "519426b7-932a-4dd5-9865-ebaadb3d226d",
   "gender": "Male",
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Christopher Balan",
   "playerId": "5fa834df-5bb9-4aac-9980-66962cb6f0a1",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jonathan Wong",
   "playerId": "6bc511e7-c686-4a9b-866a-d109aed9104d",
   "gender": "Male",
   "team": "Pickleball HQ",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Robert Maticchio",
   "playerId": "730f2b12-9d9b-4016-accb-05a7a74f5244",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Eden Ksendzovsky",
   "playerId": "75496a80-8064-40ae-ba4b-36c156d70885",
   "gender": "Male",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "William Waggenspack",
   "playerId": "8aaeb517-ab68-4f67-9b9b-e347909f52e7",
   "gender": "Male",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Gary White",
   "playerId": "9a26eab9-96be-45e1-b380-2845a0e8e668",
   "gender": "Male",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Edwin Garcia",
   "playerId": "a4310f70-ee30-4e55-b189-2efd837b7189",
   "gender": "Male",
   "team": "Pickle House",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jared Rapoport",
   "playerId": "b19f3a31-ce60-4c40-b903-1fd60c95f649",
   "gender": "Male",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Brian “Bubba” Falco",
   "playerId": "f53cbe34-439d-4183-8c32-7264fbca23fa",
   "gender": "Male",
   "team": "Premiere",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Richard Damacela",
   "playerId": "fc0abf38-c240-44e7-b6e1-67d0a2618d2e",
   "gender": "Male",
   "team": "Pickleball Kingdom Hillsborough",
   "isCaptain": false,
   "outsideSub": true
  }
 ],
 "meta": {
  "matchesPlayed": 4,
  "provisionalMatches": 0,
  "weeks": "1",
  "totalPlayers": 109,
  "ratingHistoryWeeks": [
   {
    "week": 1,
    "label": "1",
    "seq": 0
   }
  ],
  "divisionSlug": "27ab7236",
  "hasPlayoffs": false,
  "typicalDay": "Tuesdays",
  "ratingStart": {
   "from": {
    "slug": "2026-fall",
    "label": "Fall 2026"
   },
   "dupr": true
  },
  "detailFile": "compiled/detail-27ab7236.js",
  "clubName": "",
  "divisionName": "3.5 Mens",
  "leagueType": "travel",
  "seasonSlug": "2026-winter",
  "seasonLabel": "Winter 2026",
  "seasonStatus": "current",
  "singleGender": "Male",
  "podCount": 2,
  "podNames": [
   "North",
   "South"
  ],
  "podSource": "api",
  "reportedPods": [
   "North",
   "South"
  ]
 }
};
  DATA.meta.asOf = "2026-12-15T20:41:52.719Z";
  window.DATA = DATA;
  window.CPL_DATASETS = window.CPL_DATASETS || {};
  window.CPL_DATASETS["27ab7236"] = DATA;
})();
