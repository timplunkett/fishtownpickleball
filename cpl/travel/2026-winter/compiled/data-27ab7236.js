(function () {
  const DATA = {
 "players": [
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
   "leagueRank": 1,
   "rating": 2.6,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": 2.1,
   "strengthOfOpponents": -1.1,
   "playerId": "77cbf169-63d7-4ce8-a5b7-9e930e1a9846",
   "ratingStart": 2.2
  },
  {
   "name": "Garrett Gross",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 17,
   "losses": 1,
   "pointsWon": 374,
   "totalPointsAgainst": 291,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 17,
   "genderLosses": 1,
   "clutchWins": 4,
   "clutchLosses": 0,
   "winPct": 94.4,
   "diff": 83,
   "ppg": 20.8,
   "leagueRank": 5,
   "rating": 1.8,
   "ratingGames": 18,
   "confidence": 62,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -0.6,
   "playerId": "5715e0bd-d15e-40e7-9719-de638108b00b",
   "ratingStart": 0.4
  },
  {
   "name": "Sam Forin",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 13,
   "losses": 1,
   "pointsWon": 292,
   "totalPointsAgainst": 234,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 1,
   "clutchWins": 5,
   "clutchLosses": 1,
   "winPct": 92.9,
   "diff": 58,
   "ppg": 20.9,
   "leagueRank": 7,
   "rating": 1.5,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 2.2,
   "strengthOfOpponents": -0.3,
   "playerId": "02ee33bb-1cb7-4890-8af1-1ef99a62ddcd",
   "ratingStart": 1.6
  },
  {
   "name": "Jonathan Wong",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 11,
   "losses": 1,
   "pointsWon": 250,
   "totalPointsAgainst": 196,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 1,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 91.7,
   "diff": 54,
   "ppg": 20.8,
   "leagueRank": 8,
   "rating": 0.6,
   "ratingGames": 12,
   "confidence": 50,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -1.4,
   "playerId": "6bc511e7-c686-4a9b-866a-d109aed9104d",
   "ratingStart": -0.2
  },
  {
   "name": "Daniel Xie",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 23,
   "wins": 21,
   "losses": 2,
   "pointsWon": 477,
   "totalPointsAgainst": 325,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 21,
   "genderLosses": 2,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 91.3,
   "diff": 152,
   "ppg": 20.7,
   "leagueRank": 2,
   "rating": 3.8,
   "ratingGames": 23,
   "confidence": 67,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.3,
   "playerId": "1e9cfa27-aa4b-4a04-a260-100b90d1d2e6",
   "ratingStart": 0.7
  },
  {
   "name": "Alex Bey",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 17,
   "losses": 2,
   "pointsWon": 389,
   "totalPointsAgainst": 316,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 17,
   "genderLosses": 2,
   "clutchWins": 5,
   "clutchLosses": 0,
   "winPct": 89.5,
   "diff": 73,
   "ppg": 20.5,
   "leagueRank": 6,
   "rating": 2.4,
   "ratingGames": 19,
   "confidence": 65,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.2,
   "playerId": "df50b777-55ba-476a-bff9-12f1f19a539b",
   "ratingStart": 0.5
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
   "leagueRank": 4,
   "rating": 2.7,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.6,
   "playerId": "be19bf10-b8a5-4626-8c10-f13ac708231d",
   "ratingStart": 1.6
  },
  {
   "name": "Michael Mazzola",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 13,
   "losses": 2,
   "pointsWon": 307,
   "totalPointsAgainst": 239,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 2,
   "clutchWins": 5,
   "clutchLosses": 1,
   "winPct": 86.7,
   "diff": 68,
   "ppg": 20.5,
   "leagueRank": 9,
   "rating": 1.7,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": -0.4,
   "playerId": "2d37c246-0ab5-45ca-bb7b-c869e24452b5",
   "ratingStart": 1.3
  },
  {
   "name": "Paul Iacullo",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 18,
   "losses": 3,
   "pointsWon": 431,
   "totalPointsAgainst": 341,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 18,
   "genderLosses": 3,
   "clutchWins": 6,
   "clutchLosses": 1,
   "winPct": 85.7,
   "diff": 90,
   "ppg": 20.5,
   "leagueRank": 10,
   "rating": 1,
   "ratingGames": 21,
   "confidence": 65,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.9,
   "playerId": "76ed2cc0-dd44-484b-80ad-27ce53e644d1",
   "ratingStart": 0.7
  },
  {
   "name": "Carlos Lichty",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 18,
   "losses": 3,
   "pointsWon": 435,
   "totalPointsAgainst": 350,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 18,
   "genderLosses": 3,
   "clutchWins": 6,
   "clutchLosses": 3,
   "winPct": 85.7,
   "diff": 85,
   "ppg": 20.7,
   "leagueRank": 3,
   "rating": 4,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 0.2,
   "playerId": "5c5c0d00-e20c-456e-b53e-890845310916",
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
   "leagueRank": 14,
   "rating": 1.8,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.2,
   "playerId": "f162d414-3460-4952-bfa7-2448415fdb32",
   "ratingStart": 1.2
  },
  {
   "name": "Jon Palabay",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 113,
   "totalPointsAgainst": 101,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 12,
   "ppg": 18.8,
   "leagueRank": 29,
   "rating": 0.3,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.4,
   "playerId": "34f3ac90-3b92-469c-8ae9-b88fea16ffa1",
   "ratingStart": -0.4
  },
  {
   "name": "Shawn Mayer",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 16,
   "losses": 4,
   "pointsWon": 403,
   "totalPointsAgainst": 323,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 16,
   "genderLosses": 4,
   "clutchWins": 6,
   "clutchLosses": 1,
   "winPct": 80,
   "diff": 80,
   "ppg": 20.2,
   "leagueRank": 12,
   "rating": 1.1,
   "ratingGames": 20,
   "confidence": 62,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -1.1,
   "playerId": "af3ce205-4f9a-4382-8128-4a20fe26737b",
   "ratingStart": 0.7
  },
  {
   "name": "Kevin Lew",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 16,
   "losses": 4,
   "pointsWon": 401,
   "totalPointsAgainst": 332,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 16,
   "genderLosses": 4,
   "clutchWins": 5,
   "clutchLosses": 1,
   "winPct": 80,
   "diff": 69,
   "ppg": 20.1,
   "leagueRank": 13,
   "rating": 1.6,
   "ratingGames": 20,
   "confidence": 66,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.3,
   "playerId": "03886b04-b474-4dda-b7f3-eb4f4954399c",
   "ratingStart": 0
  },
  {
   "name": "Joe Johnson",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 103,
   "totalPointsAgainst": 92,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 80,
   "diff": 11,
   "ppg": 20.6,
   "leagueRank": 38,
   "rating": 0.1,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.5,
   "playerId": "fc139d5b-7881-4bdf-bf06-91354a4deab7",
   "ratingStart": -0.4
  },
  {
   "name": "Aseem Sharma",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 15,
   "losses": 4,
   "pointsWon": 381,
   "totalPointsAgainst": 296,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 15,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 78.9,
   "diff": 85,
   "ppg": 20.1,
   "leagueRank": 11,
   "rating": 1.2,
   "ratingGames": 19,
   "confidence": 62,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.6,
   "playerId": "efd507a8-9626-47ba-b98d-3406a951f838",
   "ratingStart": -1.6
  },
  {
   "name": "Savan Patel",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 280,
   "totalPointsAgainst": 240,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 78.6,
   "diff": 40,
   "ppg": 20,
   "leagueRank": 15,
   "rating": 0.4,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.8,
   "playerId": "cfd1cb28-21ad-43c7-bbac-fa013f72aba4",
   "ratingStart": 0.5
  },
  {
   "name": "Nick Adams",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 10,
   "losses": 3,
   "pointsWon": 254,
   "totalPointsAgainst": 226,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 76.9,
   "diff": 28,
   "ppg": 19.5,
   "leagueRank": 18,
   "rating": -0.6,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -1.2,
   "playerId": "174b58b7-71e6-43ec-8264-c021a0d3a0aa",
   "ratingStart": 0.3
  },
  {
   "name": "Leonard Krenek",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 16,
   "losses": 5,
   "pointsWon": 420,
   "totalPointsAgainst": 360,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 16,
   "genderLosses": 5,
   "clutchWins": 5,
   "clutchLosses": 2,
   "winPct": 76.2,
   "diff": 60,
   "ppg": 20,
   "leagueRank": 19,
   "rating": 0.8,
   "ratingGames": 21,
   "confidence": 65,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.5,
   "playerId": "0834d1b4-cca5-4633-9ed9-41b158ee8132",
   "ratingStart": 0.6
  },
  {
   "name": "Leland Weinert",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 15,
   "losses": 5,
   "pointsWon": 403,
   "totalPointsAgainst": 334,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 15,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 75,
   "diff": 69,
   "ppg": 20.2,
   "leagueRank": 16,
   "rating": 0.8,
   "ratingGames": 20,
   "confidence": 64,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -1.2,
   "playerId": "3196f425-e79a-4def-b7c3-bc3205976ba3",
   "ratingStart": 0.1
  },
  {
   "name": "Anthony Oliver",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 23,
   "wins": 17,
   "losses": 6,
   "pointsWon": 460,
   "totalPointsAgainst": 393,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 17,
   "genderLosses": 6,
   "clutchWins": 7,
   "clutchLosses": 2,
   "winPct": 73.9,
   "diff": 67,
   "ppg": 20,
   "leagueRank": 17,
   "rating": 2.5,
   "ratingGames": 23,
   "confidence": 69,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -0.2,
   "playerId": "e99589b9-dcaa-405f-ad41-0cda95a5f236",
   "ratingStart": 1.7
  },
  {
   "name": "Nesip Cengiz",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 14,
   "losses": 5,
   "pointsWon": 370,
   "totalPointsAgainst": 339,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 14,
   "genderLosses": 5,
   "clutchWins": 6,
   "clutchLosses": 1,
   "winPct": 73.7,
   "diff": 31,
   "ppg": 19.5,
   "leagueRank": 27,
   "rating": 0.4,
   "ratingGames": 20,
   "confidence": 64,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.4,
   "playerId": "c737d3dd-dfe2-4f58-a095-fb40fc601866",
   "ratingStart": -0.4
  },
  {
   "name": "Steven Santiago",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 11,
   "losses": 4,
   "pointsWon": 304,
   "totalPointsAgainst": 275,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 4,
   "clutchWins": 5,
   "clutchLosses": 2,
   "winPct": 73.3,
   "diff": 29,
   "ppg": 20.3,
   "leagueRank": 23,
   "rating": 0.9,
   "ratingGames": 15,
   "confidence": 56,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0,
   "playerId": "add792d2-e174-42b1-8bf8-bc9e2c2aa354",
   "ratingStart": 1
  },
  {
   "name": "Jayadeep Reddy Kamireddy",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 13,
   "losses": 5,
   "pointsWon": 358,
   "totalPointsAgainst": 321,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 5,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 72.2,
   "diff": 37,
   "ppg": 19.9,
   "leagueRank": 21,
   "rating": 0.3,
   "ratingGames": 18,
   "confidence": 62,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.8,
   "playerId": "93805af5-9ac7-4fa5-8761-b7dab7f9dd9b",
   "ratingStart": 0.5
  },
  {
   "name": "Felipe Tellez",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 15,
   "losses": 6,
   "pointsWon": 401,
   "totalPointsAgainst": 347,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 15,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 54,
   "ppg": 19.1,
   "leagueRank": 25,
   "rating": 0.6,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.6,
   "playerId": "2ce370f9-8949-4f1d-8f43-f5a80f285a92",
   "ratingStart": 0.2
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
   "leagueRank": 22,
   "rating": -0.3,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.1,
   "playerId": "02225bc8-b771-4167-90dc-370a93c81153",
   "ratingStart": -1
  },
  {
   "name": "Justin Pollock",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 9,
   "losses": 4,
   "pointsWon": 253,
   "totalPointsAgainst": 227,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 4,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 69.2,
   "diff": 26,
   "ppg": 19.5,
   "leagueRank": 28,
   "rating": -1.4,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.8,
   "playerId": "c0accbf8-5c7d-4af4-8f1b-6ebda068a52a",
   "ratingStart": -2.6
  },
  {
   "name": "Jose Campos",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 13,
   "losses": 6,
   "pointsWon": 369,
   "totalPointsAgainst": 320,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 68.4,
   "diff": 49,
   "ppg": 19.4,
   "leagueRank": 30,
   "rating": 1,
   "ratingGames": 19,
   "confidence": 63,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": -0.3,
   "playerId": "197e3b9a-eded-4a87-8391-13a7c6d18c8f",
   "ratingStart": 0.3
  },
  {
   "name": "Matthew Rafaniello",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 19,
   "wins": 13,
   "losses": 6,
   "pointsWon": 372,
   "totalPointsAgainst": 341,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 6,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 68.4,
   "diff": 31,
   "ppg": 19.6,
   "leagueRank": 33,
   "rating": -0.5,
   "ratingGames": 19,
   "confidence": 63,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.6,
   "playerId": "021fbd88-6b98-47eb-aa92-96ed959d8a4b",
   "ratingStart": -0.8
  },
  {
   "name": "Jesse Pettit",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 14,
   "losses": 7,
   "pointsWon": 418,
   "totalPointsAgainst": 354,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 14,
   "genderLosses": 7,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 66.7,
   "diff": 64,
   "ppg": 19.9,
   "leagueRank": 20,
   "rating": 2.5,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.1,
   "playerId": "d6e30691-3b20-465b-8fa8-560017c20c15",
   "ratingStart": 1
  },
  {
   "name": "Jason Ilkowitz",
   "gender": "Male",
   "team": "Premiere",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 14,
   "losses": 7,
   "pointsWon": 408,
   "totalPointsAgainst": 368,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 14,
   "genderLosses": 7,
   "clutchWins": 5,
   "clutchLosses": 3,
   "winPct": 66.7,
   "diff": 40,
   "ppg": 19.4,
   "leagueRank": 36,
   "rating": 0.1,
   "ratingGames": 21,
   "confidence": 65,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -0.4,
   "playerId": "dcd4414c-5981-4a70-a4dc-fd943d6d5e17",
   "ratingStart": 0.4
  },
  {
   "name": "Laurence Whittam",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 12,
   "losses": 6,
   "pointsWon": 346,
   "totalPointsAgainst": 310,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 66.7,
   "diff": 36,
   "ppg": 19.2,
   "leagueRank": 32,
   "rating": 1.5,
   "ratingGames": 19,
   "confidence": 64,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0,
   "playerId": "0950b24a-62d0-4b35-9b74-8dcb3b61f818",
   "ratingStart": 0.8
  },
  {
   "name": "Matt Demarco",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 12,
   "losses": 6,
   "pointsWon": 349,
   "totalPointsAgainst": 317,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 66.7,
   "diff": 32,
   "ppg": 19.4,
   "leagueRank": 26,
   "rating": 2.2,
   "ratingGames": 18,
   "confidence": 61,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.1,
   "playerId": "6c182803-54c7-439a-b269-17b063a0b3a7",
   "ratingStart": 0.9
  },
  {
   "name": "Gary White",
   "gender": "Male",
   "team": "Premiere",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 120,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 10,
   "ppg": 20,
   "leagueRank": 44,
   "rating": 1.3,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 2.4,
   "strengthOfOpponents": 0.2,
   "playerId": "9a26eab9-96be-45e1-b380-2845a0e8e668",
   "ratingStart": 2.4
  },
  {
   "name": "Zach Victor",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 9,
   "losses": 5,
   "pointsWon": 278,
   "totalPointsAgainst": 257,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 5,
   "clutchWins": 5,
   "clutchLosses": 3,
   "winPct": 64.3,
   "diff": 21,
   "ppg": 19.9,
   "leagueRank": 34,
   "rating": -0.3,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.8,
   "playerId": "689297e9-fd2b-4cb4-b21e-8f2576b58c6f",
   "ratingStart": -0.1
  },
  {
   "name": "Prithvi Arora",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 22,
   "wins": 14,
   "losses": 8,
   "pointsWon": 425,
   "totalPointsAgainst": 390,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 14,
   "genderLosses": 8,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 63.6,
   "diff": 35,
   "ppg": 19.3,
   "leagueRank": 31,
   "rating": 1.9,
   "ratingGames": 22,
   "confidence": 67,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.5,
   "playerId": "91a1f6e0-eb47-44ff-957d-2b2120ecaa28",
   "ratingStart": 1.4
  },
  {
   "name": "Alfonse Calato",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 11,
   "wins": 7,
   "losses": 4,
   "pointsWon": 213,
   "totalPointsAgainst": 184,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 4,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 63.6,
   "diff": 29,
   "ppg": 19.4,
   "leagueRank": 35,
   "rating": 0.4,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -0.5,
   "playerId": "ca6af12a-17d5-44b7-a137-49789e9eac2c",
   "ratingStart": 0.7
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
   "leagueRank": 24,
   "rating": 2.5,
   "ratingGames": 8,
   "confidence": 44,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.5,
   "playerId": "b549a93c-acec-4419-9e30-5d8375518d2d",
   "ratingStart": 1.6
  },
  {
   "name": "Dylan Tjio",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 8,
   "losses": 5,
   "pointsWon": 244,
   "totalPointsAgainst": 215,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 61.5,
   "diff": 29,
   "ppg": 18.8,
   "leagueRank": 37,
   "rating": 1.5,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0,
   "playerId": "cfde52cc-d4a3-4d57-bf17-121d9c5eb4ea",
   "ratingStart": 1.2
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
   "leagueRank": 39,
   "rating": 1.1,
   "ratingGames": 7,
   "confidence": 42,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.7,
   "playerId": "e2f86c8b-755e-42a0-8828-f2965f4fbbe7",
   "ratingStart": 1.2
  },
  {
   "name": "Aleks Mirkovic",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 8,
   "losses": 6,
   "pointsWon": 258,
   "totalPointsAgainst": 260,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 6,
   "clutchWins": 5,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": -2,
   "ppg": 18.4,
   "leagueRank": 45,
   "rating": -0.5,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.2,
   "playerId": "f006963a-4e8e-433d-8c9a-e278ac32ea9c",
   "ratingStart": 0.4
  },
  {
   "name": "Eric Goldman",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 124,
   "totalPointsAgainst": 135,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 57.1,
   "diff": -11,
   "ppg": 17.7,
   "leagueRank": 47,
   "rating": 0,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.9,
   "playerId": "072dd3e0-43bd-4c1a-ba08-3dec77ae24a2",
   "ratingStart": 0.1
  },
  {
   "name": "Hamad Rashid",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 10,
   "losses": 8,
   "pointsWon": 345,
   "totalPointsAgainst": 335,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 8,
   "clutchWins": 5,
   "clutchLosses": 3,
   "winPct": 55.6,
   "diff": 10,
   "ppg": 19.2,
   "leagueRank": 41,
   "rating": 0,
   "ratingGames": 18,
   "confidence": 64,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.6,
   "playerId": "d2a90f0c-03ec-40af-af17-e1616571a1b8",
   "ratingStart": -0.6
  },
  {
   "name": "Niman Ahmeti",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 10,
   "losses": 8,
   "pointsWon": 331,
   "totalPointsAgainst": 329,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 8,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 55.6,
   "diff": 2,
   "ppg": 18.4,
   "leagueRank": 53,
   "rating": -1.3,
   "ratingGames": 18,
   "confidence": 63,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.6,
   "playerId": "40681083-620d-4293-829f-91121323135c",
   "ratingStart": -0.6
  },
  {
   "name": "Shymon Pankajakshan",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 11,
   "losses": 9,
   "pointsWon": 372,
   "totalPointsAgainst": 360,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 9,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 55,
   "diff": 12,
   "ppg": 18.6,
   "leagueRank": 48,
   "rating": -0.1,
   "ratingGames": 20,
   "confidence": 65,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": -0.4,
   "playerId": "46bf7843-5d6d-4db2-a255-774126c2017a",
   "ratingStart": 1.5
  },
  {
   "name": "David Aliquo",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 7,
   "losses": 6,
   "pointsWon": 253,
   "totalPointsAgainst": 238,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 6,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 53.8,
   "diff": 15,
   "ppg": 19.5,
   "leagueRank": 40,
   "rating": 1.3,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.2,
   "playerId": "ac3c96d1-826e-47ef-be99-6e97e16867b4",
   "ratingStart": 0.7
  },
  {
   "name": "Simon Darlington",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 10,
   "losses": 10,
   "pointsWon": 379,
   "totalPointsAgainst": 349,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 10,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": 30,
   "ppg": 19,
   "leagueRank": 43,
   "rating": -0.9,
   "ratingGames": 20,
   "confidence": 65,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.7,
   "playerId": "9ae1e374-e878-450b-9552-e80472590d9e",
   "ratingStart": -1.2
  },
  {
   "name": "Omar Torres",
   "gender": "Male",
   "team": "Pickleball HQ",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 115,
   "totalPointsAgainst": 108,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": 7,
   "ppg": 19.2,
   "leagueRank": 64,
   "rating": 0.1,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -0.7,
   "playerId": "95c59647-7821-46fd-86d3-2300e6eb3da7",
   "ratingStart": 0.4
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
   "leagueRank": 42,
   "rating": 1.1,
   "ratingGames": 6,
   "confidence": 39,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.5,
   "playerId": "ff459940-e11e-4582-9096-185af859dfc0",
   "ratingStart": 0.2
  },
  {
   "name": "Willie Simmons",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 16,
   "wins": 8,
   "losses": 8,
   "pointsWon": 310,
   "totalPointsAgainst": 306,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 8,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": 4,
   "ppg": 19.4,
   "leagueRank": 49,
   "rating": -0.7,
   "ratingGames": 16,
   "confidence": 61,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": -0.3,
   "playerId": "525db6fc-8fd4-42f1-97c6-51fb915cb21b",
   "ratingStart": 0.3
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
   "leagueRank": 46,
   "rating": -0.5,
   "ratingGames": 8,
   "confidence": 44,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.3,
   "playerId": "b205e6a7-d62d-42bf-b2d5-e7e5d0c109ec",
   "ratingStart": -0.5
  },
  {
   "name": "Yinxing Lin",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 108,
   "totalPointsAgainst": 112,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -4,
   "ppg": 18,
   "leagueRank": 76,
   "rating": -1.2,
   "ratingGames": 6,
   "confidence": 40,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": -0.9,
   "playerId": "100b45a8-5de7-4526-bc31-23e4587ba950",
   "ratingStart": 0.6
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
   "leagueRank": 51,
   "rating": -0.2,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.4,
   "playerId": "95fdba0f-fc53-412d-b050-19808558761f",
   "ratingStart": 0.3
  },
  {
   "name": "Joseph Walton",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 9,
   "losses": 10,
   "pointsWon": 355,
   "totalPointsAgainst": 363,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 10,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 47.4,
   "diff": -8,
   "ppg": 18.7,
   "leagueRank": 52,
   "rating": 0.2,
   "ratingGames": 19,
   "confidence": 65,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.3,
   "playerId": "87bb696f-03f4-44cd-bd89-72107aef36c1",
   "ratingStart": -0.9
  },
  {
   "name": "Ben Van Handel",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 19,
   "wins": 9,
   "losses": 10,
   "pointsWon": 331,
   "totalPointsAgainst": 363,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 10,
   "clutchWins": 5,
   "clutchLosses": 3,
   "winPct": 47.4,
   "diff": -32,
   "ppg": 17.4,
   "leagueRank": 65,
   "rating": -1.3,
   "ratingGames": 19,
   "confidence": 65,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.3,
   "playerId": "abb4e0e1-709f-425f-ac7d-b6209b29ddd0",
   "ratingStart": 0.2
  },
  {
   "name": "Keith Brittingham",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 6,
   "losses": 7,
   "pointsWon": 247,
   "totalPointsAgainst": 233,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 46.2,
   "diff": 14,
   "ppg": 19,
   "leagueRank": 56,
   "rating": -1.7,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -1.3,
   "playerId": "c9f0e72d-9f24-4740-ae4e-79fb3628e2f0",
   "ratingStart": -0.6
  },
  {
   "name": "Jeffrey Mcshane",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 6,
   "losses": 7,
   "pointsWon": 240,
   "totalPointsAgainst": 236,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 46.2,
   "diff": 4,
   "ppg": 18.5,
   "leagueRank": 55,
   "rating": -0.4,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -0.8,
   "playerId": "e6b9c2db-12bc-4252-8b44-07cbd31c55aa",
   "ratingStart": 0
  },
  {
   "name": "Aaron Sanchez",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 7,
   "losses": 9,
   "pointsWon": 287,
   "totalPointsAgainst": 305,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 9,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 43.8,
   "diff": -18,
   "ppg": 17.9,
   "leagueRank": 61,
   "rating": 0.2,
   "ratingGames": 16,
   "confidence": 62,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.1,
   "playerId": "2c36f9fd-14b2-4be0-b006-331d920b352f",
   "ratingStart": 0.2
  },
  {
   "name": "Brandon Calmo",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 7,
   "losses": 9,
   "pointsWon": 286,
   "totalPointsAgainst": 306,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 9,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 43.8,
   "diff": -20,
   "ppg": 17.9,
   "leagueRank": 57,
   "rating": 0.8,
   "ratingGames": 16,
   "confidence": 60,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 1.1,
   "playerId": "79a3d198-0295-4bed-b0d7-bcda477d6b3a",
   "ratingStart": 0.6
  },
  {
   "name": "Erik Lombardo",
   "gender": "Male",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 6,
   "losses": 8,
   "pointsWon": 260,
   "totalPointsAgainst": 252,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 42.9,
   "diff": 8,
   "ppg": 18.6,
   "leagueRank": 62,
   "rating": -0.7,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 1,
   "strengthOfOpponents": -0.3,
   "playerId": "834f3d3e-bde3-4b30-af4c-d1eadb344dfd",
   "ratingStart": -0.1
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
   "leagueRank": 50,
   "rating": 1.8,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 1,
   "playerId": "4009508f-3759-4929-92e6-6bd9f850a74f",
   "ratingStart": 1.1
  },
  {
   "name": "Nickolas Noone",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 9,
   "losses": 12,
   "pointsWon": 389,
   "totalPointsAgainst": 389,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 12,
   "clutchWins": 3,
   "clutchLosses": 7,
   "winPct": 42.9,
   "diff": 0,
   "ppg": 18.5,
   "leagueRank": 58,
   "rating": 0,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0,
   "playerId": "6d960ed5-a7da-4345-b1ee-4ffe7e49675e",
   "ratingStart": 1.1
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
   "leagueRank": 78,
   "rating": -1.1,
   "ratingGames": 7,
   "confidence": 43,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.6,
   "playerId": "5309d94e-5f39-4cca-a25d-cba3773abe73",
   "ratingStart": -1.1
  },
  {
   "name": "Thomas Nguyen",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 6,
   "losses": 8,
   "pointsWon": 261,
   "totalPointsAgainst": 276,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 8,
   "clutchWins": 4,
   "clutchLosses": 4,
   "winPct": 42.9,
   "diff": -15,
   "ppg": 18.6,
   "leagueRank": 60,
   "rating": -1,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.4,
   "playerId": "9c6d4e1a-71eb-4c19-af5b-7efc2758939a",
   "ratingStart": -1.4
  },
  {
   "name": "Lakshmikanth Chaluvadi",
   "gender": "Male",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 6,
   "losses": 8,
   "pointsWon": 245,
   "totalPointsAgainst": 263,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": -18,
   "ppg": 17.5,
   "leagueRank": 59,
   "rating": 0.5,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 0.7,
   "playerId": "377302a4-12da-4449-bbfc-a28248436679",
   "ratingStart": -0.7
  },
  {
   "name": "Zach Strickland",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 222,
   "totalPointsAgainst": 235,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 41.7,
   "diff": -13,
   "ppg": 18.5,
   "leagueRank": 63,
   "rating": -0.6,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0,
   "playerId": "e6deea54-c0bb-40c7-83d0-b65c6eb1fcb2",
   "ratingStart": 0.8
  },
  {
   "name": "Brian “Bubba” Falco",
   "gender": "Male",
   "team": "Premiere",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 96,
   "totalPointsAgainst": 89,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": 7,
   "ppg": 19.2,
   "leagueRank": 81,
   "rating": 0.3,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -0.2,
   "playerId": "f53cbe34-439d-4183-8c32-7264fbca23fa",
   "ratingStart": 0
  },
  {
   "name": "Matthew Buffolino",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 6,
   "losses": 9,
   "pointsWon": 282,
   "totalPointsAgainst": 286,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 9,
   "clutchWins": 3,
   "clutchLosses": 5,
   "winPct": 40,
   "diff": -4,
   "ppg": 18.8,
   "leagueRank": 54,
   "rating": 1.2,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 1.3,
   "playerId": "89d7275a-1425-4d35-b75a-d2d5f93f99a6",
   "ratingStart": -0.4
  },
  {
   "name": "Krunal Modi",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 86,
   "totalPointsAgainst": 92,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": -6,
   "ppg": 17.2,
   "leagueRank": 93,
   "rating": -0.5,
   "ratingGames": 5,
   "confidence": 35,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.4,
   "playerId": "6981b9f3-602e-46f8-b6d7-d50870bafb61",
   "ratingStart": -0.2
  },
  {
   "name": "Tang Vu",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 7,
   "losses": 11,
   "pointsWon": 319,
   "totalPointsAgainst": 349,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 11,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 38.9,
   "diff": -30,
   "ppg": 17.7,
   "leagueRank": 70,
   "rating": -1.2,
   "ratingGames": 18,
   "confidence": 65,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0,
   "playerId": "b9cd3f6d-4513-4966-881c-72f6cf5b7746",
   "ratingStart": -1.2
  },
  {
   "name": "Kevin Zhang",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 5,
   "losses": 8,
   "pointsWon": 239,
   "totalPointsAgainst": 252,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 38.5,
   "diff": -13,
   "ppg": 18.4,
   "leagueRank": 66,
   "rating": -0.6,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.3,
   "playerId": "a745d19b-cba3-4564-8c57-9d08812c5108",
   "ratingStart": -0.7
  },
  {
   "name": "Jared Rapoport",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 5,
   "losses": 8,
   "pointsWon": 231,
   "totalPointsAgainst": 250,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 38.5,
   "diff": -19,
   "ppg": 17.8,
   "leagueRank": 68,
   "rating": -0.1,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": 0.2,
   "playerId": "b19f3a31-ce60-4c40-b903-1fd60c95f649",
   "ratingStart": 0.4
  },
  {
   "name": "Christopher Moscony",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 5,
   "losses": 8,
   "pointsWon": 224,
   "totalPointsAgainst": 252,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 38.5,
   "diff": -28,
   "ppg": 17.2,
   "leagueRank": 74,
   "rating": -1.2,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0.1,
   "playerId": "f64241ba-e625-4065-b72f-777f5a8fb2bd",
   "ratingStart": -1.2
  },
  {
   "name": "Ben Junker",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 7,
   "losses": 12,
   "pointsWon": 339,
   "totalPointsAgainst": 365,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 12,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 36.8,
   "diff": -26,
   "ppg": 17.8,
   "leagueRank": 67,
   "rating": 0.6,
   "ratingGames": 19,
   "confidence": 65,
   "strengthOfPartners": -2.2,
   "strengthOfOpponents": 0.2,
   "playerId": "f7020873-ee62-47ff-b080-f28aa19bf56b",
   "ratingStart": -0.9
  },
  {
   "name": "Jason Rosenberg",
   "gender": "Male",
   "team": "Forward",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 4,
   "losses": 7,
   "pointsWon": 191,
   "totalPointsAgainst": 212,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 36.4,
   "diff": -21,
   "ppg": 17.4,
   "leagueRank": 75,
   "rating": -1,
   "ratingGames": 11,
   "confidence": 53,
   "strengthOfPartners": -1.6,
   "strengthOfOpponents": -0.3,
   "playerId": "ce12bbc9-1bf3-48fa-8c54-15afb33e1dcb",
   "ratingStart": -1.1
  },
  {
   "name": "Brenton Pham",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 4,
   "losses": 7,
   "pointsWon": 188,
   "totalPointsAgainst": 215,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 36.4,
   "diff": -27,
   "ppg": 17.1,
   "leagueRank": 79,
   "rating": -2.8,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": -0.7,
   "playerId": "8302852a-f3d0-449f-a45f-efa2757b56e0",
   "ratingStart": -1.7
  },
  {
   "name": "Vi Quach",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 12,
   "wins": 4,
   "losses": 8,
   "pointsWon": 216,
   "totalPointsAgainst": 226,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 33.3,
   "diff": -10,
   "ppg": 18,
   "leagueRank": 71,
   "rating": 0.1,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.1,
   "playerId": "bab14d37-9fbb-46a2-a3a0-cf3d9820fe94",
   "ratingStart": 0.4
  },
  {
   "name": "Chris Machuzak",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 102,
   "totalPointsAgainst": 113,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 33.3,
   "diff": -11,
   "ppg": 17,
   "leagueRank": 73,
   "rating": 0.4,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.9,
   "playerId": "dba4c9d8-6ffb-49ae-99d1-79c341a68de7",
   "ratingStart": -0.1
  },
  {
   "name": "Matthew Landis",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 4,
   "losses": 9,
   "pointsWon": 241,
   "totalPointsAgainst": 260,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 9,
   "clutchWins": 3,
   "clutchLosses": 6,
   "winPct": 30.8,
   "diff": -19,
   "ppg": 18.5,
   "leagueRank": 77,
   "rating": -0.6,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.6,
   "playerId": "ec3a5b94-4b3c-4467-a3fa-f23141cb8f69",
   "ratingStart": 0.3
  },
  {
   "name": "Anthony Solares",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 126,
   "totalPointsAgainst": 132,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 28.6,
   "diff": -6,
   "ppg": 18,
   "leagueRank": 69,
   "rating": 1.3,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 1.1,
   "playerId": "0adc78f0-0318-418d-bae1-f92d3ca5443d",
   "ratingStart": 1.2
  },
  {
   "name": "Henry Brenes",
   "gender": "Male",
   "team": "Pickle Juice Blackwood",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 4,
   "losses": 10,
   "pointsWon": 247,
   "totalPointsAgainst": 276,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 10,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 28.6,
   "diff": -29,
   "ppg": 17.6,
   "leagueRank": 82,
   "rating": -0.8,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.2,
   "playerId": "6a5e3aab-f58c-4083-8d31-e9b4492ec1e1",
   "ratingStart": 0.9
  },
  {
   "name": "Tom Hadler",
   "gender": "Male",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 114,
   "totalPointsAgainst": 143,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 28.6,
   "diff": -29,
   "ppg": 16.3,
   "leagueRank": 99,
   "rating": -1.3,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.6,
   "playerId": "c5d07eb6-d276-4503-a077-c092e89c2ae8",
   "ratingStart": -0.5
  },
  {
   "name": "Tom Matko",
   "gender": "Male",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 4,
   "losses": 10,
   "pointsWon": 229,
   "totalPointsAgainst": 282,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 10,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 28.6,
   "diff": -53,
   "ppg": 16.4,
   "leagueRank": 86,
   "rating": 0.1,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 1.3,
   "playerId": "0ae368c3-2417-42c2-bf5b-5b9f314c9da5",
   "ratingStart": 1.3
  },
  {
   "name": "Jeffrey Cooper",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 5,
   "losses": 13,
   "pointsWon": 320,
   "totalPointsAgainst": 358,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 13,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 27.8,
   "diff": -38,
   "ppg": 17.8,
   "leagueRank": 80,
   "rating": -0.9,
   "ratingGames": 18,
   "confidence": 63,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.4,
   "playerId": "039bf1ef-ec42-4568-b0c6-49e514e8dba1",
   "ratingStart": 0.2
  },
  {
   "name": "Seth Kaufmann",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 18,
   "wins": 5,
   "losses": 13,
   "pointsWon": 313,
   "totalPointsAgainst": 360,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 13,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 27.8,
   "diff": -47,
   "ppg": 17.4,
   "leagueRank": 83,
   "rating": -1.2,
   "ratingGames": 18,
   "confidence": 64,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.2,
   "playerId": "8c5b8075-b7ba-47b5-bee1-1e11cee6c905",
   "ratingStart": -0.2
  },
  {
   "name": "Dung Pham",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 3,
   "losses": 8,
   "pointsWon": 198,
   "totalPointsAgainst": 223,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 27.3,
   "diff": -25,
   "ppg": 18,
   "leagueRank": 84,
   "rating": -1.9,
   "ratingGames": 11,
   "confidence": 54,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.1,
   "playerId": "fed512a2-1ec3-42c8-b81d-fe88d4bcae63",
   "ratingStart": -1.5
  },
  {
   "name": "Edwin Garcia",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 3,
   "losses": 8,
   "pointsWon": 174,
   "totalPointsAgainst": 223,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 27.3,
   "diff": -49,
   "ppg": 15.8,
   "leagueRank": 91,
   "rating": -0.6,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 1.1,
   "playerId": "a4310f70-ee30-4e55-b189-2efd837b7189",
   "ratingStart": -0.4
  },
  {
   "name": "Luis Guzman",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 3,
   "losses": 9,
   "pointsWon": 226,
   "totalPointsAgainst": 244,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 6,
   "winPct": 25,
   "diff": -18,
   "ppg": 18.8,
   "leagueRank": 72,
   "rating": 0.3,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 1.1,
   "playerId": "10eba8b1-6e12-4d4b-994c-8bc62f617909",
   "ratingStart": -0.3
  },
  {
   "name": "Josh Mermelstein",
   "gender": "Male",
   "team": "Ballers Philly",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 17,
   "wins": 4,
   "losses": 13,
   "pointsWon": 294,
   "totalPointsAgainst": 332,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 13,
   "clutchWins": 0,
   "clutchLosses": 4,
   "winPct": 23.5,
   "diff": -38,
   "ppg": 17.3,
   "leagueRank": 88,
   "rating": -1.8,
   "ratingGames": 17,
   "confidence": 62,
   "strengthOfPartners": -1,
   "strengthOfOpponents": -0.4,
   "playerId": "ae0b50b8-595f-4b83-aa42-303d0b56843c",
   "ratingStart": -1.2
  },
  {
   "name": "Ben CortéS",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 3,
   "losses": 10,
   "pointsWon": 200,
   "totalPointsAgainst": 264,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 10,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 23.1,
   "diff": -64,
   "ppg": 15.4,
   "leagueRank": 95,
   "rating": -1.7,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 1,
   "playerId": "4d89659f-a86c-4416-93f2-5c868fe0e984",
   "ratingStart": -0.2
  },
  {
   "name": "Aidan Fredericks",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 11,
   "pointsWon": 240,
   "totalPointsAgainst": 279,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 11,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 21.4,
   "diff": -39,
   "ppg": 17.1,
   "leagueRank": 85,
   "rating": 0.4,
   "ratingGames": 14,
   "confidence": 56,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 1.6,
   "playerId": "a6d48fe9-1e3d-470b-8a0c-6061231f34ce",
   "ratingStart": -0.4
  },
  {
   "name": "Alex Lawrason",
   "gender": "Male",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 11,
   "pointsWon": 232,
   "totalPointsAgainst": 287,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 11,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 21.4,
   "diff": -55,
   "ppg": 16.6,
   "leagueRank": 90,
   "rating": 0.5,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 1.4,
   "playerId": "b925cfcd-a7a4-4c6c-a604-5b7997bceebb",
   "ratingStart": 1.1
  },
  {
   "name": "Sam Junker",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 11,
   "pointsWon": 226,
   "totalPointsAgainst": 287,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 11,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 21.4,
   "diff": -61,
   "ppg": 16.1,
   "leagueRank": 96,
   "rating": -2.8,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0,
   "playerId": "2bd6809a-4764-4edc-a79d-4f625bf9470d",
   "ratingStart": -2.2
  },
  {
   "name": "Paul Matzko",
   "gender": "Male",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 3,
   "losses": 11,
   "pointsWon": 208,
   "totalPointsAgainst": 278,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 11,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 21.4,
   "diff": -70,
   "ppg": 14.9,
   "leagueRank": 100,
   "rating": -1.6,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.9,
   "playerId": "faab88e7-d3ba-4516-bdd0-e37c622ce5de",
   "ratingStart": -1.1
  },
  {
   "name": "Danny Ruiz",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 16,
   "wins": 3,
   "losses": 13,
   "pointsWon": 288,
   "totalPointsAgainst": 329,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 13,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 18.8,
   "diff": -41,
   "ppg": 18,
   "leagueRank": 87,
   "rating": -0.4,
   "ratingGames": 16,
   "confidence": 57,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.9,
   "playerId": "cf86f914-08ca-4df6-9cdb-74a23afc2478",
   "ratingStart": 1
  },
  {
   "name": "Giacomo Ward",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 3,
   "losses": 13,
   "pointsWon": 260,
   "totalPointsAgainst": 316,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 13,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 18.8,
   "diff": -56,
   "ppg": 16.3,
   "leagueRank": 94,
   "rating": -2.2,
   "ratingGames": 16,
   "confidence": 61,
   "strengthOfPartners": -1.9,
   "strengthOfOpponents": -0.2,
   "playerId": "b63ea04d-154d-4da3-bd90-d3125f4f41c9",
   "ratingStart": -2.4
  },
  {
   "name": "Jack Schmidt",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 3,
   "losses": 13,
   "pointsWon": 261,
   "totalPointsAgainst": 328,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 13,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 18.8,
   "diff": -67,
   "ppg": 16.3,
   "leagueRank": 98,
   "rating": -2.6,
   "ratingGames": 16,
   "confidence": 61,
   "strengthOfPartners": -2.1,
   "strengthOfOpponents": -0.3,
   "playerId": "9e4cc3dd-eb52-4836-b61d-5b09601bccd7",
   "ratingStart": -2.5
  },
  {
   "name": "Michael Dyba",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 16,
   "wins": 3,
   "losses": 13,
   "pointsWon": 255,
   "totalPointsAgainst": 324,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 13,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 18.8,
   "diff": -69,
   "ppg": 15.9,
   "leagueRank": 101,
   "rating": -4.3,
   "ratingGames": 16,
   "confidence": 61,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.4,
   "playerId": "c81acb97-fe8a-46b2-a6f5-611133095f5b",
   "ratingStart": -4.3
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
   "leagueRank": 97,
   "rating": 0.9,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 1.2,
   "playerId": "3ad66345-8802-4489-b13c-e5d5dc89dd5d",
   "ratingStart": 1
  },
  {
   "name": "Stephen Villani",
   "gender": "Male",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 2,
   "losses": 12,
   "pointsWon": 245,
   "totalPointsAgainst": 285,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 12,
   "clutchWins": 0,
   "clutchLosses": 5,
   "winPct": 14.3,
   "diff": -40,
   "ppg": 17.5,
   "leagueRank": 92,
   "rating": -0.4,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": -1,
   "strengthOfOpponents": 0.7,
   "playerId": "cc8cfbf1-a6d3-40d7-99a9-eb20343774eb",
   "ratingStart": -0.2
  },
  {
   "name": "Richard Damacela",
   "gender": "Male",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 1,
   "losses": 7,
   "pointsWon": 144,
   "totalPointsAgainst": 162,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 7,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 12.5,
   "diff": -18,
   "ppg": 18,
   "leagueRank": 89,
   "rating": 0,
   "ratingGames": 8,
   "confidence": 44,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 0.7,
   "playerId": "fc0abf38-c240-44e7-b6e1-67d0a2618d2e",
   "ratingStart": -0.3
  },
  {
   "name": "Gabe Lantos",
   "gender": "Male",
   "team": "Flemington",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 2,
   "losses": 17,
   "pointsWon": 304,
   "totalPointsAgainst": 392,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 17,
   "clutchWins": 0,
   "clutchLosses": 5,
   "winPct": 10.5,
   "diff": -88,
   "ppg": 16,
   "leagueRank": 102,
   "rating": -1.7,
   "ratingGames": 20,
   "confidence": 65,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 0.6,
   "playerId": "87637937-3a92-4bbd-bc21-627094ef39c5",
   "ratingStart": -0.3
  },
  {
   "name": "Carlos Hernandez",
   "gender": "Male",
   "team": "Forward",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 1,
   "losses": 10,
   "pointsWon": 170,
   "totalPointsAgainst": 221,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 10,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 9.1,
   "diff": -51,
   "ppg": 15.5,
   "leagueRank": 105,
   "rating": -3.6,
   "ratingGames": 11,
   "confidence": 53,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -0.2,
   "playerId": "e2cadea3-93ad-4e20-8d63-a8ce8e60dabe",
   "ratingStart": -3.3
  },
  {
   "name": "Jason Rubilotta",
   "gender": "Male",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 1,
   "losses": 11,
   "pointsWon": 174,
   "totalPointsAgainst": 250,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 11,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 8.3,
   "diff": -76,
   "ppg": 14.5,
   "leagueRank": 107,
   "rating": -1.8,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 1.4,
   "playerId": "a614a6ea-fcba-464e-afbd-d57c043d4582",
   "ratingStart": -0.7
  },
  {
   "name": "Toby Athron",
   "gender": "Male",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 1,
   "losses": 11,
   "pointsWon": 171,
   "totalPointsAgainst": 250,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 11,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 8.3,
   "diff": -79,
   "ppg": 14.3,
   "leagueRank": 109,
   "rating": -2.4,
   "ratingGames": 12,
   "confidence": 55,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.9,
   "playerId": "65e91297-9d8e-4aad-a836-8458adc59a75",
   "ratingStart": -0.5
  },
  {
   "name": "David Bailey",
   "gender": "Male",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 1,
   "losses": 12,
   "pointsWon": 201,
   "totalPointsAgainst": 271,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 12,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 7.7,
   "diff": -70,
   "ppg": 15.5,
   "leagueRank": 104,
   "rating": -1.7,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": 1.1,
   "playerId": "5eb63fde-a52b-4ec5-a771-a1a8c3776732",
   "ratingStart": -1.7
  },
  {
   "name": "Ken Carlson",
   "gender": "Male",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 1,
   "losses": 13,
   "pointsWon": 223,
   "totalPointsAgainst": 292,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 13,
   "clutchWins": 1,
   "clutchLosses": 4,
   "winPct": 7.1,
   "diff": -69,
   "ppg": 15.9,
   "leagueRank": 103,
   "rating": -1.8,
   "ratingGames": 14,
   "confidence": 55,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": 0.5,
   "playerId": "b93dc821-ad17-49b2-8561-0c9da7614364",
   "ratingStart": -0.8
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
   "leagueRank": 121,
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
   "leagueRank": 117,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "5b619b72-b78a-49ba-872d-c64db6084a67"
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
   "leagueRank": 118,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "e652b254-402f-46be-90e9-ed5fcd575154"
  },
  {
   "name": "Tyler Davis",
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
   "playerId": "f60c7c16-50c7-49ba-85a2-feff7f86e7e7"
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
   "leagueRank": 108,
   "rating": -2.2,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0.7,
   "playerId": "3edc72f0-c23d-4ad5-9842-cde023cd7514",
   "ratingStart": -0.9
  },
  {
   "name": "Rob Stever",
   "gender": "Male",
   "team": "Flemington",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 0,
   "losses": 8,
   "pointsWon": 128,
   "totalPointsAgainst": 168,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -40,
   "ppg": 16,
   "leagueRank": 106,
   "rating": -1.9,
   "ratingGames": 8,
   "confidence": 42,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": 0.8,
   "playerId": "519426b7-932a-4dd5-9865-ebaadb3d226d",
   "ratingStart": -1.1
  },
  {
   "name": "Michael Vollmer",
   "gender": "Male",
   "team": "Pickle House",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 0,
   "losses": 11,
   "pointsWon": 150,
   "totalPointsAgainst": 231,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 11,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -81,
   "ppg": 13.6,
   "leagueRank": 111,
   "rating": -3.3,
   "ratingGames": 11,
   "confidence": 51,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 1,
   "playerId": "148387a8-f20a-44df-981d-0d9d2e7bf443",
   "ratingStart": -1
  },
  {
   "name": "Michael Capone",
   "gender": "Male",
   "team": "Flemington",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 0,
   "losses": 20,
   "pointsWon": 296,
   "totalPointsAgainst": 420,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 20,
   "clutchWins": 0,
   "clutchLosses": 6,
   "winPct": 0,
   "diff": -124,
   "ppg": 14.8,
   "leagueRank": 110,
   "rating": -2.6,
   "ratingGames": 20,
   "confidence": 65,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": 0.9,
   "playerId": "97cffaba-9558-4b66-be2a-d117631f33ef",
   "ratingStart": -0.9
  }
 ],
 "teams": [
  {
   "name": "Premiere",
   "w": 3,
   "l": 0,
   "pf": 1981,
   "pa": 1635,
   "gw": 75,
   "gl": 21,
   "diff": 346,
   "gameDiff": 54,
   "power": 1.3,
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
     75,
     21
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Dill Dinkers Newport",
   "w": 3,
   "l": 0,
   "pf": 1912,
   "pa": 1732,
   "gw": 63,
   "gl": 33,
   "diff": 180,
   "gameDiff": 30,
   "power": 0.6,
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
     63,
     33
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
   "w": 2,
   "l": 1,
   "pf": 1908,
   "pa": 1675,
   "gw": 68,
   "gl": 28,
   "diff": 233,
   "gameDiff": 40,
   "power": 0.5,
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
     68,
     28
    ],
    "female": [
     0,
     0
    ]
   }
  },
  {
   "name": "Pickle Juice Blackwood",
   "w": 2,
   "l": 1,
   "pf": 1885,
   "pa": 1781,
   "gw": 55,
   "gl": 41,
   "diff": 104,
   "gameDiff": 14,
   "power": 0.2,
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
     55,
     41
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
   "l": 2,
   "pf": 1799,
   "pa": 1868,
   "gw": 43,
   "gl": 53,
   "diff": -69,
   "gameDiff": -10,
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
     43,
     53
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
   "l": 3,
   "pf": 1712,
   "pa": 1927,
   "gw": 31,
   "gl": 65,
   "diff": -215,
   "gameDiff": -34,
   "power": -1.1,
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
     31,
     65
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
   "l": 2,
   "pf": 1136,
   "pa": 1308,
   "gw": 18,
   "gl": 46,
   "diff": -172,
   "gameDiff": -28,
   "power": -0.2,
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
     18,
     46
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
   "l": 3,
   "pf": 1571,
   "pa": 2000,
   "gw": 14,
   "gl": 82,
   "diff": -429,
   "gameDiff": -68,
   "power": -1.1,
   "powerRank": 5,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North",
   "fmt": {
    "mixed": [
     0,
     0
    ],
    "male": [
     14,
     82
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
   "a": "Leonard Krenek",
   "b": "Erik Lombardo",
   "team": "Premiere",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 2.1,
   "avgActual": 6,
   "avgExpected": 1,
   "aId": "0834d1b4-cca5-4633-9ed9-41b158ee8132",
   "bId": "834f3d3e-bde3-4b30-af4c-d1eadb344dfd"
  },
  {
   "a": "Giacomo Ward",
   "b": "Carlos Hernandez",
   "team": "Forward",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 2,
   "avgActual": -0.7,
   "avgExpected": -5.2,
   "aId": "b63ea04d-154d-4da3-bd90-d3125f4f41c9",
   "bId": "e2cadea3-93ad-4e20-8d63-a8ce8e60dabe"
  },
  {
   "a": "Felipe Tellez",
   "b": "Savan Patel",
   "team": "Dill Dinkers Newport",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.8,
   "avgActual": 8.7,
   "avgExpected": 4.4,
   "aId": "2ce370f9-8949-4f1d-8f43-f5a80f285a92",
   "bId": "cfd1cb28-21ad-43c7-bbac-fa013f72aba4"
  },
  {
   "a": "Jose Campos",
   "b": "Shawn Mayer",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.8,
   "avgActual": 8.3,
   "avgExpected": 4.7,
   "aId": "197e3b9a-eded-4a87-8391-13a7c6d18c8f",
   "bId": "af3ce205-4f9a-4382-8128-4a20fe26737b"
  },
  {
   "a": "Matthew Buffolino",
   "b": "Aidan Fredericks",
   "team": "Pickle House",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 1.6,
   "avgActual": 1.3,
   "avgExpected": -2.4,
   "aId": "89d7275a-1425-4d35-b75a-d2d5f93f99a6",
   "bId": "a6d48fe9-1e3d-470b-8a0c-6061231f34ce"
  },
  {
   "a": "Daniel Xie",
   "b": "Michael Mazzola",
   "team": "Premiere",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.3,
   "avgActual": 8.5,
   "avgExpected": 5.9,
   "aId": "1e9cfa27-aa4b-4a04-a260-100b90d1d2e6",
   "bId": "2d37c246-0ab5-45ca-bb7b-c869e24452b5"
  },
  {
   "a": "Simon Darlington",
   "b": "Anthony Oliver",
   "team": "Pickle Juice Blackwood",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.3,
   "avgActual": 5.7,
   "avgExpected": 2.6,
   "aId": "9ae1e374-e878-450b-9552-e80472590d9e",
   "bId": "e99589b9-dcaa-405f-ad41-0cda95a5f236"
  },
  {
   "a": "Leland Weinert",
   "b": "Keith Brittingham",
   "team": "Dill Dinkers Newport",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.3,
   "avgActual": 7,
   "avgExpected": 3.9,
   "aId": "3196f425-e79a-4def-b7c3-bc3205976ba3",
   "bId": "c9f0e72d-9f24-4740-ae4e-79fb3628e2f0"
  },
  {
   "a": "Justin Pollock",
   "b": "Jesse Pettit",
   "team": "Pickle Juice Blackwood",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.3,
   "avgActual": 6,
   "avgExpected": 2.9,
   "aId": "c0accbf8-5c7d-4af4-8f1b-6ebda068a52a",
   "bId": "d6e30691-3b20-465b-8fa8-560017c20c15"
  },
  {
   "a": "Matthew Rafaniello",
   "b": "Kevin Lew",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.1,
   "avgActual": 4.3,
   "avgExpected": 2.1,
   "aId": "021fbd88-6b98-47eb-aa92-96ed959d8a4b",
   "bId": "03886b04-b474-4dda-b7f3-eb4f4954399c"
  },
  {
   "a": "Carlos Lichty",
   "b": "Ben Van Handel",
   "team": "Ballers Philly",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1,
   "avgActual": 4.7,
   "avgExpected": 2.3,
   "aId": "5c5c0d00-e20c-456e-b53e-890845310916",
   "bId": "abb4e0e1-709f-425f-ac7d-b6209b29ddd0"
  },
  {
   "a": "Keith Brittingham",
   "b": "Alex Bey",
   "team": "Dill Dinkers Newport",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1,
   "avgActual": 4,
   "avgExpected": 1.7,
   "aId": "c9f0e72d-9f24-4740-ae4e-79fb3628e2f0",
   "bId": "df50b777-55ba-476a-bff9-12f1f19a539b"
  },
  {
   "a": "Sam Forin",
   "b": "Daniel Xie",
   "team": "Premiere",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 7,
   "avgExpected": 5.3,
   "aId": "02ee33bb-1cb7-4890-8af1-1ef99a62ddcd",
   "bId": "1e9cfa27-aa4b-4a04-a260-100b90d1d2e6"
  },
  {
   "a": "Matt Demarco",
   "b": "Joseph Walton",
   "team": "Forward",
   "n": 5,
   "w": 5,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 4.2,
   "avgExpected": 2.5,
   "aId": "6c182803-54c7-439a-b269-17b063a0b3a7",
   "bId": "87bb696f-03f4-44cd-bd89-72107aef36c1"
  },
  {
   "a": "Brenton Pham",
   "b": "Hamad Rashid",
   "team": "Ballers Philly",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 3,
   "avgExpected": 0.8,
   "aId": "8302852a-f3d0-449f-a45f-efa2757b56e0",
   "bId": "d2a90f0c-03ec-40af-af17-e1616571a1b8"
  },
  {
   "a": "Seth Kaufmann",
   "b": "Ben Junker",
   "team": "Forward",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 0.3,
   "avgExpected": -1.8,
   "aId": "8c5b8075-b7ba-47b5-bee1-1e11cee6c905",
   "bId": "f7020873-ee62-47ff-b080-f28aa19bf56b"
  },
  {
   "a": "Prithvi Arora",
   "b": "Alex Bey",
   "team": "Dill Dinkers Newport",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 5,
   "avgExpected": 3,
   "aId": "91a1f6e0-eb47-44ff-957d-2b2120ecaa28",
   "bId": "df50b777-55ba-476a-bff9-12f1f19a539b"
  },
  {
   "a": "Prithvi Arora",
   "b": "Matthew Landis",
   "team": "Dill Dinkers Newport",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.9,
   "avgActual": 0,
   "avgExpected": -1.7,
   "aId": "91a1f6e0-eb47-44ff-957d-2b2120ecaa28",
   "bId": "ec3a5b94-4b3c-4467-a3fa-f23141cb8f69"
  },
  {
   "a": "Shymon Pankajakshan",
   "b": "Aseem Sharma",
   "team": "Pickleball HQ",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 4.7,
   "avgExpected": 2.6,
   "aId": "46bf7843-5d6d-4db2-a255-774126c2017a",
   "bId": "efd507a8-9626-47ba-b98d-3406a951f838"
  },
  {
   "a": "Jonathan Wong",
   "b": "Nesip Cengiz",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 6.3,
   "avgExpected": 4.4,
   "aId": "6bc511e7-c686-4a9b-866a-d109aed9104d",
   "bId": "c737d3dd-dfe2-4f58-a095-fb40fc601866"
  },
  {
   "a": "Gabe Lantos",
   "b": "Stephen Villani",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.8,
   "avgActual": -1,
   "avgExpected": -2.9,
   "aId": "87637937-3a92-4bbd-bc21-627094ef39c5",
   "bId": "cc8cfbf1-a6d3-40d7-99a9-eb20343774eb"
  },
  {
   "a": "Nickolas Noone",
   "b": "David Aliquo",
   "team": "Pickle Juice Blackwood",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.8,
   "avgActual": 3.8,
   "avgExpected": 2.1,
   "aId": "6d960ed5-a7da-4345-b1ee-4ffe7e49675e",
   "bId": "ac3c96d1-826e-47ef-be99-6e97e16867b4"
  },
  {
   "a": "Jose Campos",
   "b": "Shymon Pankajakshan",
   "team": "Pickleball HQ",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": 0.8,
   "avgActual": 2.8,
   "avgExpected": 1.5,
   "aId": "197e3b9a-eded-4a87-8391-13a7c6d18c8f",
   "bId": "46bf7843-5d6d-4db2-a255-774126c2017a"
  },
  {
   "a": "Tom Matko",
   "b": "Alex Lawrason",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.7,
   "avgActual": -1,
   "avgExpected": -2.7,
   "aId": "0ae368c3-2417-42c2-bf5b-5b9f314c9da5",
   "bId": "b925cfcd-a7a4-4c6c-a604-5b7997bceebb"
  },
  {
   "a": "Kevin Lew",
   "b": "Aseem Sharma",
   "team": "Pickleball HQ",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.7,
   "avgActual": 5,
   "avgExpected": 3.4,
   "aId": "03886b04-b474-4dda-b7f3-eb4f4954399c",
   "bId": "efd507a8-9626-47ba-b98d-3406a951f838"
  },
  {
   "a": "Brandon Calmo",
   "b": "Matthew Buffolino",
   "team": "Pickle House",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 1.3,
   "avgExpected": -0.2,
   "aId": "79a3d198-0295-4bed-b0d7-bcda477d6b3a",
   "bId": "89d7275a-1425-4d35-b75a-d2d5f93f99a6"
  },
  {
   "a": "Paul Iacullo",
   "b": "Jason Ilkowitz",
   "team": "Premiere",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 4.2,
   "avgExpected": 3.1,
   "aId": "76ed2cc0-dd44-484b-80ad-27ce53e644d1",
   "bId": "dcd4414c-5981-4a70-a4dc-fd943d6d5e17"
  },
  {
   "a": "Michael Capone",
   "b": "Stephen Villani",
   "team": "Flemington",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": 0.6,
   "avgActual": -3,
   "avgExpected": -4.3,
   "aId": "97cffaba-9558-4b66-be2a-d117631f33ef",
   "bId": "cc8cfbf1-a6d3-40d7-99a9-eb20343774eb"
  },
  {
   "a": "Ben Van Handel",
   "b": "Josh Mermelstein",
   "team": "Ballers Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.6,
   "avgActual": 0,
   "avgExpected": -1.1,
   "aId": "abb4e0e1-709f-425f-ac7d-b6209b29ddd0",
   "bId": "ae0b50b8-595f-4b83-aa42-303d0b56843c"
  },
  {
   "a": "Anthony Oliver",
   "b": "Aleks Mirkovic",
   "team": "Pickle Juice Blackwood",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.6,
   "avgActual": 4.3,
   "avgExpected": 2.8,
   "aId": "e99589b9-dcaa-405f-ad41-0cda95a5f236",
   "bId": "f006963a-4e8e-433d-8c9a-e278ac32ea9c"
  },
  {
   "a": "Laurence Whittam",
   "b": "Nesip Cengiz",
   "team": "Pickleball HQ",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 2.4,
   "avgExpected": 1.4,
   "aId": "0950b24a-62d0-4b35-9b74-8dcb3b61f818",
   "bId": "c737d3dd-dfe2-4f58-a095-fb40fc601866"
  },
  {
   "a": "Carlos Lichty",
   "b": "Thomas Nguyen",
   "team": "Ballers Philly",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.6,
   "avgActual": 2,
   "avgExpected": 0.8,
   "aId": "5c5c0d00-e20c-456e-b53e-890845310916",
   "bId": "9c6d4e1a-71eb-4c19-af5b-7efc2758939a"
  },
  {
   "a": "Matthew Buffolino",
   "b": "Danny Ruiz",
   "team": "Pickle House",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.6,
   "avgActual": -0.5,
   "avgExpected": -1.6,
   "aId": "89d7275a-1425-4d35-b75a-d2d5f93f99a6",
   "bId": "cf86f914-08ca-4df6-9cdb-74a23afc2478"
  },
  {
   "a": "Jayadeep Reddy Kamireddy",
   "b": "Dylan Tjio",
   "team": "Dill Dinkers Newport",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 3.7,
   "avgExpected": 2.4,
   "aId": "93805af5-9ac7-4fa5-8761-b7dab7f9dd9b",
   "bId": "cfde52cc-d4a3-4d57-bf17-121d9c5eb4ea"
  },
  {
   "a": "Aaron Sanchez",
   "b": "Joseph Walton",
   "team": "Forward",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.5,
   "avgActual": 0.3,
   "avgExpected": -0.9,
   "aId": "2c36f9fd-14b2-4be0-b006-331d920b352f",
   "bId": "87bb696f-03f4-44cd-bd89-72107aef36c1"
  },
  {
   "a": "Garrett Gross",
   "b": "Jason Ilkowitz",
   "team": "Premiere",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 0.3,
   "avgActual": 3.5,
   "avgExpected": 2.9,
   "aId": "5715e0bd-d15e-40e7-9719-de638108b00b",
   "bId": "dcd4414c-5981-4a70-a4dc-fd943d6d5e17"
  },
  {
   "a": "Michael Dyba",
   "b": "Jason Rosenberg",
   "team": "Forward",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.3,
   "avgActual": -4,
   "avgExpected": -4.6,
   "aId": "c81acb97-fe8a-46b2-a6f5-611133095f5b",
   "bId": "ce12bbc9-1bf3-48fa-8c54-15afb33e1dcb"
  },
  {
   "a": "Felipe Tellez",
   "b": "Jayadeep Reddy Kamireddy",
   "team": "Dill Dinkers Newport",
   "n": 6,
   "w": 5,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 2.8,
   "avgExpected": 2.4,
   "aId": "2ce370f9-8949-4f1d-8f43-f5a80f285a92",
   "bId": "93805af5-9ac7-4fa5-8761-b7dab7f9dd9b"
  },
  {
   "a": "Nick Adams",
   "b": "Jesse Pettit",
   "team": "Pickle Juice Blackwood",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.3,
   "avgActual": 3.7,
   "avgExpected": 3,
   "aId": "174b58b7-71e6-43ec-8264-c021a0d3a0aa",
   "bId": "d6e30691-3b20-465b-8fa8-560017c20c15"
  },
  {
   "a": "Garrett Gross",
   "b": "Paul Iacullo",
   "team": "Premiere",
   "n": 6,
   "w": 6,
   "l": 0,
   "synergy": 0.2,
   "avgActual": 5.2,
   "avgExpected": 4.8,
   "aId": "5715e0bd-d15e-40e7-9719-de638108b00b",
   "bId": "76ed2cc0-dd44-484b-80ad-27ce53e644d1"
  },
  {
   "a": "Savan Patel",
   "b": "Dylan Tjio",
   "team": "Dill Dinkers Newport",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 3,
   "avgExpected": 2.5,
   "aId": "cfd1cb28-21ad-43c7-bbac-fa013f72aba4",
   "bId": "cfde52cc-d4a3-4d57-bf17-121d9c5eb4ea"
  },
  {
   "a": "Laurence Whittam",
   "b": "Aseem Sharma",
   "team": "Pickleball HQ",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.2,
   "avgActual": 2.7,
   "avgExpected": 2.1,
   "aId": "0950b24a-62d0-4b35-9b74-8dcb3b61f818",
   "bId": "efd507a8-9626-47ba-b98d-3406a951f838"
  },
  {
   "a": "Matthew Rafaniello",
   "b": "Nesip Cengiz",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.2,
   "avgActual": -0.2,
   "avgExpected": -0.7,
   "aId": "021fbd88-6b98-47eb-aa92-96ed959d8a4b",
   "bId": "c737d3dd-dfe2-4f58-a095-fb40fc601866"
  },
  {
   "a": "Shawn Mayer",
   "b": "Aseem Sharma",
   "team": "Pickleball HQ",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": 0.2,
   "avgActual": 4.4,
   "avgExpected": 4,
   "aId": "af3ce205-4f9a-4382-8128-4a20fe26737b",
   "bId": "efd507a8-9626-47ba-b98d-3406a951f838"
  },
  {
   "a": "Matt Demarco",
   "b": "Seth Kaufmann",
   "team": "Forward",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.1,
   "avgActual": 0.5,
   "avgExpected": 0.2,
   "aId": "6c182803-54c7-439a-b269-17b063a0b3a7",
   "bId": "8c5b8075-b7ba-47b5-bee1-1e11cee6c905"
  },
  {
   "a": "Sam Junker",
   "b": "Ben Junker",
   "team": "Forward",
   "n": 5,
   "w": 2,
   "l": 3,
   "synergy": 0,
   "avgActual": -2.4,
   "avgExpected": -2.4,
   "aId": "2bd6809a-4764-4edc-a79d-4f625bf9470d",
   "bId": "f7020873-ee62-47ff-b080-f28aa19bf56b"
  },
  {
   "a": "Josh Mermelstein",
   "b": "Hamad Rashid",
   "team": "Ballers Philly",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0,
   "avgActual": 0.5,
   "avgExpected": 0.4,
   "aId": "ae0b50b8-595f-4b83-aa42-303d0b56843c",
   "bId": "d2a90f0c-03ec-40af-af17-e1616571a1b8"
  },
  {
   "a": "Jeffrey Cooper",
   "b": "Matt Demarco",
   "team": "Forward",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0,
   "avgActual": 0,
   "avgExpected": 0,
   "aId": "039bf1ef-ec42-4568-b0c6-49e514e8dba1",
   "bId": "6c182803-54c7-439a-b269-17b063a0b3a7"
  },
  {
   "a": "Willie Simmons",
   "b": "Alex Bey",
   "team": "Dill Dinkers Newport",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0,
   "avgActual": 1.3,
   "avgExpected": 1.3,
   "aId": "525db6fc-8fd4-42f1-97c6-51fb915cb21b",
   "bId": "df50b777-55ba-476a-bff9-12f1f19a539b"
  },
  {
   "a": "Daniel Xie",
   "b": "Paul Iacullo",
   "team": "Premiere",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -0.1,
   "avgActual": 7.7,
   "avgExpected": 7.9,
   "aId": "1e9cfa27-aa4b-4a04-a260-100b90d1d2e6",
   "bId": "76ed2cc0-dd44-484b-80ad-27ce53e644d1"
  },
  {
   "a": "Carlos Lichty",
   "b": "Zach Strickland",
   "team": "Ballers Philly",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -0.1,
   "avgActual": 4,
   "avgExpected": 4.2,
   "aId": "5c5c0d00-e20c-456e-b53e-890845310916",
   "bId": "e6deea54-c0bb-40c7-83d0-b65c6eb1fcb2"
  },
  {
   "a": "Jack Schmidt",
   "b": "Michael Dyba",
   "team": "Forward",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.1,
   "avgActual": -5.5,
   "avgExpected": -5.2,
   "aId": "9e4cc3dd-eb52-4836-b61d-5b09601bccd7",
   "bId": "c81acb97-fe8a-46b2-a6f5-611133095f5b"
  },
  {
   "a": "Simon Darlington",
   "b": "Jesse Pettit",
   "team": "Pickle Juice Blackwood",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.1,
   "avgActual": 3,
   "avgExpected": 3.1,
   "aId": "9ae1e374-e878-450b-9552-e80472590d9e",
   "bId": "d6e30691-3b20-465b-8fa8-560017c20c15"
  },
  {
   "a": "Niman Ahmeti",
   "b": "Nesip Cengiz",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.1,
   "avgActual": -0.2,
   "avgExpected": 0,
   "aId": "40681083-620d-4293-829f-91121323135c",
   "bId": "c737d3dd-dfe2-4f58-a095-fb40fc601866"
  },
  {
   "a": "Zach Victor",
   "b": "Anthony Oliver",
   "team": "Pickle Juice Blackwood",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -0.1,
   "avgActual": 3.3,
   "avgExpected": 3.7,
   "aId": "689297e9-fd2b-4cb4-b21e-8f2576b58c6f",
   "bId": "e99589b9-dcaa-405f-ad41-0cda95a5f236"
  },
  {
   "a": "Luis Guzman",
   "b": "Aidan Fredericks",
   "team": "Pickle House",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.1,
   "avgActual": -2,
   "avgExpected": -1.9,
   "aId": "10eba8b1-6e12-4d4b-994c-8bc62f617909",
   "bId": "a6d48fe9-1e3d-470b-8a0c-6061231f34ce"
  },
  {
   "a": "Leonard Krenek",
   "b": "Steven Santiago",
   "team": "Premiere",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.2,
   "avgActual": 1.3,
   "avgExpected": 1.6,
   "aId": "0834d1b4-cca5-4633-9ed9-41b158ee8132",
   "bId": "add792d2-e174-42b1-8bf8-bc9e2c2aa354"
  },
  {
   "a": "Henry Brenes",
   "b": "Aleks Mirkovic",
   "team": "Pickle Juice Blackwood",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.3,
   "avgActual": -2,
   "avgExpected": -1.4,
   "aId": "6a5e3aab-f58c-4083-8d31-e9b4492ec1e1",
   "bId": "f006963a-4e8e-433d-8c9a-e278ac32ea9c"
  },
  {
   "a": "Toby Athron",
   "b": "Michael Capone",
   "team": "Flemington",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.4,
   "avgActual": -7.7,
   "avgExpected": -6.8,
   "aId": "65e91297-9d8e-4aad-a836-8458adc59a75",
   "bId": "97cffaba-9558-4b66-be2a-d117631f33ef"
  },
  {
   "a": "Luis Guzman",
   "b": "Danny Ruiz",
   "team": "Pickle House",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.4,
   "avgActual": -3,
   "avgExpected": -2.1,
   "aId": "10eba8b1-6e12-4d4b-994c-8bc62f617909",
   "bId": "cf86f914-08ca-4df6-9cdb-74a23afc2478"
  },
  {
   "a": "Jeffrey Cooper",
   "b": "Jason Rosenberg",
   "team": "Forward",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.5,
   "avgActual": -3.3,
   "avgExpected": -2.1,
   "aId": "039bf1ef-ec42-4568-b0c6-49e514e8dba1",
   "bId": "ce12bbc9-1bf3-48fa-8c54-15afb33e1dcb"
  },
  {
   "a": "Leland Weinert",
   "b": "Willie Simmons",
   "team": "Dill Dinkers Newport",
   "n": 5,
   "w": 3,
   "l": 2,
   "synergy": -0.5,
   "avgActual": 0.6,
   "avgExpected": 1.5,
   "aId": "3196f425-e79a-4def-b7c3-bc3205976ba3",
   "bId": "525db6fc-8fd4-42f1-97c6-51fb915cb21b"
  },
  {
   "a": "Matthew Rafaniello",
   "b": "Shawn Mayer",
   "team": "Pickleball HQ",
   "n": 5,
   "w": 4,
   "l": 1,
   "synergy": -0.5,
   "avgActual": 2.6,
   "avgExpected": 3.5,
   "aId": "021fbd88-6b98-47eb-aa92-96ed959d8a4b",
   "bId": "af3ce205-4f9a-4382-8128-4a20fe26737b"
  },
  {
   "a": "Nick Adams",
   "b": "Nickolas Noone",
   "team": "Pickle Juice Blackwood",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.5,
   "avgActual": -2.3,
   "avgExpected": -1.3,
   "aId": "174b58b7-71e6-43ec-8264-c021a0d3a0aa",
   "bId": "6d960ed5-a7da-4345-b1ee-4ffe7e49675e"
  },
  {
   "a": "Michael Capone",
   "b": "Jason Rubilotta",
   "team": "Flemington",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.6,
   "avgActual": -9,
   "avgExpected": -7.5,
   "aId": "97cffaba-9558-4b66-be2a-d117631f33ef",
   "bId": "a614a6ea-fcba-464e-afbd-d57c043d4582"
  },
  {
   "a": "Ben Van Handel",
   "b": "Tang Vu",
   "team": "Ballers Philly",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.6,
   "avgActual": -3.2,
   "avgExpected": -2.1,
   "aId": "abb4e0e1-709f-425f-ac7d-b6209b29ddd0",
   "bId": "b9cd3f6d-4513-4966-881c-72f6cf5b7746"
  },
  {
   "a": "Felipe Tellez",
   "b": "Prithvi Arora",
   "team": "Dill Dinkers Newport",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 1.7,
   "avgExpected": 3,
   "aId": "2ce370f9-8949-4f1d-8f43-f5a80f285a92",
   "bId": "91a1f6e0-eb47-44ff-957d-2b2120ecaa28"
  },
  {
   "a": "Kevin Lew",
   "b": "Jose Campos",
   "team": "Pickleball HQ",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.6,
   "avgActual": 1,
   "avgExpected": 2.3,
   "aId": "03886b04-b474-4dda-b7f3-eb4f4954399c",
   "bId": "197e3b9a-eded-4a87-8391-13a7c6d18c8f"
  },
  {
   "a": "Jeffrey Cooper",
   "b": "Aaron Sanchez",
   "team": "Forward",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -3.2,
   "avgExpected": -1.9,
   "aId": "039bf1ef-ec42-4568-b0c6-49e514e8dba1",
   "bId": "2c36f9fd-14b2-4be0-b006-331d920b352f"
  },
  {
   "a": "Sam Junker",
   "b": "Jack Schmidt",
   "team": "Forward",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.7,
   "avgActual": -7,
   "avgExpected": -5.4,
   "aId": "2bd6809a-4764-4edc-a79d-4f625bf9470d",
   "bId": "9e4cc3dd-eb52-4836-b61d-5b09601bccd7"
  },
  {
   "a": "Ben CortéS",
   "b": "Brandon Calmo",
   "team": "Pickle House",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -4.7,
   "avgExpected": -2.9,
   "aId": "4d89659f-a86c-4416-93f2-5c868fe0e984",
   "bId": "79a3d198-0295-4bed-b0d7-bcda477d6b3a"
  },
  {
   "a": "David Bailey",
   "b": "Paul Matzko",
   "team": "Flemington",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -0.8,
   "avgActual": -6.7,
   "avgExpected": -5.1,
   "aId": "5eb63fde-a52b-4ec5-a771-a1a8c3776732",
   "bId": "faab88e7-d3ba-4516-bdd0-e37c622ce5de"
  },
  {
   "a": "Laurence Whittam",
   "b": "Jose Campos",
   "team": "Pickleball HQ",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.8,
   "avgActual": 1,
   "avgExpected": 2.9,
   "aId": "0950b24a-62d0-4b35-9b74-8dcb3b61f818",
   "bId": "197e3b9a-eded-4a87-8391-13a7c6d18c8f"
  },
  {
   "a": "Toby Athron",
   "b": "Gabe Lantos",
   "team": "Flemington",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1,
   "avgActual": -7.7,
   "avgExpected": -5.3,
   "aId": "65e91297-9d8e-4aad-a836-8458adc59a75",
   "bId": "87637937-3a92-4bbd-bc21-627094ef39c5"
  },
  {
   "a": "Brandon Calmo",
   "b": "Danny Ruiz",
   "team": "Pickle House",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -1.2,
   "avgActual": -3.7,
   "avgExpected": -1.4,
   "aId": "79a3d198-0295-4bed-b0d7-bcda477d6b3a",
   "bId": "cf86f914-08ca-4df6-9cdb-74a23afc2478"
  },
  {
   "a": "Sam Forin",
   "b": "Michael Mazzola",
   "team": "Premiere",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": -1.3,
   "avgActual": 2,
   "avgExpected": 5.1,
   "aId": "02ee33bb-1cb7-4890-8af1-1ef99a62ddcd",
   "bId": "2d37c246-0ab5-45ca-bb7b-c869e24452b5"
  },
  {
   "a": "Toby Athron",
   "b": "Alex Lawrason",
   "team": "Flemington",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.3,
   "avgActual": -6.7,
   "avgExpected": -3.7,
   "aId": "65e91297-9d8e-4aad-a836-8458adc59a75",
   "bId": "b925cfcd-a7a4-4c6c-a604-5b7997bceebb"
  },
  {
   "a": "Sam Junker",
   "b": "Giacomo Ward",
   "team": "Forward",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.3,
   "avgActual": -7.3,
   "avgExpected": -4.4,
   "aId": "2bd6809a-4764-4edc-a79d-4f625bf9470d",
   "bId": "b63ea04d-154d-4da3-bd90-d3125f4f41c9"
  },
  {
   "a": "Jayadeep Reddy Kamireddy",
   "b": "Savan Patel",
   "team": "Dill Dinkers Newport",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -1.3,
   "avgActual": -0.3,
   "avgExpected": 2.6,
   "aId": "93805af5-9ac7-4fa5-8761-b7dab7f9dd9b",
   "bId": "cfd1cb28-21ad-43c7-bbac-fa013f72aba4"
  },
  {
   "a": "Michael Vollmer",
   "b": "Edwin Garcia",
   "team": "Pickle House",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -1.5,
   "avgActual": -9,
   "avgExpected": -5.9,
   "aId": "148387a8-f20a-44df-981d-0d9d2e7bf443",
   "bId": "a4310f70-ee30-4e55-b189-2efd837b7189"
  },
  {
   "a": "Seth Kaufmann",
   "b": "Giacomo Ward",
   "team": "Forward",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -1.6,
   "avgActual": -5.5,
   "avgExpected": -2.3,
   "aId": "8c5b8075-b7ba-47b5-bee1-1e11cee6c905",
   "bId": "b63ea04d-154d-4da3-bd90-d3125f4f41c9"
  },
  {
   "a": "Niman Ahmeti",
   "b": "Shymon Pankajakshan",
   "team": "Pickleball HQ",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.7,
   "avgActual": -5.7,
   "avgExpected": -1.6,
   "aId": "40681083-620d-4293-829f-91121323135c",
   "bId": "46bf7843-5d6d-4db2-a255-774126c2017a"
  },
  {
   "a": "Leonard Krenek",
   "b": "Alfonse Calato",
   "team": "Premiere",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.8,
   "avgActual": -1.2,
   "avgExpected": 2.4,
   "aId": "0834d1b4-cca5-4633-9ed9-41b158ee8132",
   "bId": "ca6af12a-17d5-44b7-a137-49789e9eac2c"
  },
  {
   "a": "Nick Adams",
   "b": "Simon Darlington",
   "team": "Pickle Juice Blackwood",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -1.9,
   "avgActual": -0.3,
   "avgExpected": 4.1,
   "aId": "174b58b7-71e6-43ec-8264-c021a0d3a0aa",
   "bId": "9ae1e374-e878-450b-9552-e80472590d9e"
  },
  {
   "a": "Erik Lombardo",
   "b": "Jason Ilkowitz",
   "team": "Premiere",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -2,
   "avgActual": -5.5,
   "avgExpected": -1.4,
   "aId": "834f3d3e-bde3-4b30-af4c-d1eadb344dfd",
   "bId": "dcd4414c-5981-4a70-a4dc-fd943d6d5e17"
  }
 ],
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
   "result": "away",
   "week": 2,
   "home": "Flemington",
   "away": "Pickleball HQ",
   "time": "2026-12-15T19:00:00",
   "complete": true,
   "homePoints": 536,
   "awayPoints": 663,
   "homeGW": 8,
   "awayGW": 24,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Alex Lawrason",
      "Ken Carlson"
     ],
     "a": [
      "Kevin Lew",
      "Jonathan Wong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Jason Rubilotta",
      "Ken Carlson"
     ],
     "a": [
      "Kevin Lew",
      "Jonathan Wong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 23,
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
     "ff": 0,
     "hs": 11,
     "as": 21,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 10,
     "as": 21,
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
     "ff": 0,
     "hs": 23,
     "as": 21,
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
     "ff": 0,
     "hs": 25,
     "as": 27,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 9,
     "as": 21,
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
     "ff": 0,
     "hs": 5,
     "as": 21,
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
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Alex Lawrason",
      "Ken Carlson"
     ],
     "a": [
      "Shymon Pankajakshan",
      "Jonathan Wong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 14,
     "as": 21,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Ken Carlson",
      "Tom Hadler"
     ],
     "a": [
      "Nesip Cengiz",
      "Jonathan Wong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 11,
     "as": 21,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Ken Carlson",
      "Tom Hadler"
     ],
     "a": [
      "Nesip Cengiz",
      "Jonathan Wong"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Jason Rubilotta",
      "Michael Capone"
     ],
     "a": [
      "Shawn Mayer",
      "Aseem Sharma"
     ]
    }
   ],
   "subs": [
    "Jonathan Wong"
   ]
  },
  {
   "result": "home",
   "week": 2,
   "home": "Dill Dinkers Newport",
   "away": "Forward",
   "time": "2026-12-15T19:30:00",
   "complete": true,
   "homePoints": 641,
   "awayPoints": 550,
   "homeGW": 23,
   "awayGW": 9,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 17,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 21,
     "as": 11,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 12,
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
     "ff": 0,
     "hs": 21,
     "as": 8,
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
     "ff": 0,
     "hs": 21,
     "as": 10,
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
     "ff": 0,
     "hs": 24,
     "as": 22,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 21,
     "as": 7,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 14,
     "as": 21,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 20,
     "as": 22,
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
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 21,
     "as": 16,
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
     "ff": 0,
     "hs": 21,
     "as": 17,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 12,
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
     "ff": 0,
     "hs": 21,
     "as": 14,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 22,
     "as": 24,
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
     "ff": 0,
     "hs": 27,
     "as": 25,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jayadeep Reddy Kamireddy",
      "Keith Brittingham"
     ],
     "a": [
      "Giacomo Ward",
      "Jack Schmidt"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 2,
   "home": "Pickle Juice Blackwood",
   "away": "Ballers Philly",
   "time": "2026-12-15T19:30:00",
   "complete": true,
   "homePoints": 657,
   "awayPoints": 559,
   "homeGW": 24,
   "awayGW": 8,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Anthony Oliver",
      "Jon Palabay"
     ],
     "a": [
      "Jared Rapoport",
      "Zach Strickland"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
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
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 21,
     "as": 14,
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
     "ff": 0,
     "hs": 21,
     "as": 17,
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
     "ff": 0,
     "hs": 21,
     "as": 23,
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
     "ff": 0,
     "hs": 26,
     "as": 28,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jon Palabay",
      "Justin Pollock"
     ],
     "a": [
      "Josh Mermelstein",
      "Dung Pham"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Nickolas Noone",
      "David Aliquo"
     ],
     "a": [
      "Tang Vu",
      "Jared Rapoport"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jon Palabay",
      "Zach Victor"
     ],
     "a": [
      "Ben Van Handel",
      "Zach Strickland"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Kevin Zhang",
      "Justin Pollock"
     ],
     "a": [
      "Jared Rapoport",
      "Vi Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 9,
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
     "ff": 0,
     "hs": 21,
     "as": 19,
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
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Simon Darlington",
      "Zach Victor"
     ],
     "a": [
      "Jared Rapoport",
      "Zach Strickland"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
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
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jon Palabay",
      "Zach Victor"
     ],
     "a": [
      "Ben Van Handel",
      "Tang Vu"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 21,
     "as": 15,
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
     "ff": 0,
     "hs": 22,
     "as": 20,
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
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Jon Palabay",
      "Nickolas Noone"
     ],
     "a": [
      "Carlos Lichty",
      "Ben Van Handel"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Jesse Pettit",
      "David Aliquo"
     ],
     "a": [
      "Jared Rapoport",
      "Vi Quach"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Jon Palabay",
      "Justin Pollock"
     ],
     "a": [
      "Carlos Lichty",
      "Brenton Pham"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Nick Adams",
      "Jesse Pettit"
     ],
     "a": [
      "Tang Vu",
      "Jared Rapoport"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 9,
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
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "David Aliquo",
      "Zach Victor"
     ],
     "a": [
      "Zach Strickland",
      "Hamad Rashid"
     ]
    }
   ],
   "subs": [
    "Jon Palabay",
    "Jared Rapoport"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Pickle House",
   "away": "Premiere",
   "time": "2026-12-15T19:30:00",
   "complete": true,
   "homePoints": 561,
   "awayPoints": 648,
   "homeGW": 9,
   "awayGW": 23,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Michael Vollmer",
      "Edwin Garcia"
     ],
     "a": [
      "Paul Iacullo",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Brandon Calmo",
      "Chris Machuzak"
     ],
     "a": [
      "Garrett Gross",
      "Brian “Bubba” Falco"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 23,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ben CortéS",
      "Danny Ruiz"
     ],
     "a": [
      "Erik Lombardo",
      "Brian “Bubba” Falco"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 11,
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
     "ff": 0,
     "hs": 18,
     "as": 21,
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
     "ff": 0,
     "hs": 11,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 12,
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
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Ben CortéS",
      "Edwin Garcia"
     ],
     "a": [
      "Garrett Gross",
      "Paul Iacullo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 20,
     "as": 22,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 22,
     "as": 24,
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
     "ff": 0,
     "hs": 14,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Eric Goldman",
      "Chris Machuzak"
     ],
     "a": [
      "Paul Iacullo",
      "Brian “Bubba” Falco"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 23,
     "as": 21,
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
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Michael Vollmer",
      "Edwin Garcia"
     ],
     "a": [
      "Alfonse Calato",
      "Jason Ilkowitz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 18,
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
     "ff": 0,
     "hs": 17,
     "as": 21,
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
     "ff": 0,
     "hs": 13,
     "as": 21,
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
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Edwin Garcia",
      "Eric Goldman"
     ],
     "a": [
      "Alfonse Calato",
      "Brian “Bubba” Falco"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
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
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Aidan Fredericks",
      "Edwin Garcia"
     ],
     "a": [
      "Steven Santiago",
      "Daniel Xie"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Danny Ruiz",
      "Eric Goldman"
     ],
     "a": [
      "Erik Lombardo",
      "Brian “Bubba” Falco"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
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
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Chris Machuzak",
      "Michael Vollmer"
     ],
     "a": [
      "Alfonse Calato",
      "Leonard Krenek"
     ]
    }
   ],
   "subs": [
    "Edwin Garcia",
    "Brian “Bubba” Falco"
   ]
  },
  {
   "result": "home",
   "week": 3,
   "home": "Premiere",
   "away": "Pickle House",
   "time": "2026-12-22T19:00:00",
   "complete": true,
   "homePoints": 660,
   "awayPoints": 575,
   "homeGW": 23,
   "awayGW": 9,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Sam Forin",
      "Gary White"
     ],
     "a": [
      "Aidan Fredericks",
      "Luis Guzman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Michael Mazzola",
      "Daniel Xie"
     ],
     "a": [
      "Anthony Solares",
      "Brandon Calmo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 8,
     "h": [
      "Paul Iacullo",
      "Jason Ilkowitz"
     ],
     "a": [
      "Ben CortéS",
      "Michael Vollmer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Steven Santiago",
      "Leonard Krenek"
     ],
     "a": [
      "Matthew Buffolino",
      "Danny Ruiz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Erik Lombardo",
      "Jason Ilkowitz"
     ],
     "a": [
      "Ben CortéS",
      "Brandon Calmo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Michael Mazzola",
      "Gary White"
     ],
     "a": [
      "Anthony Solares",
      "Danny Ruiz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Garrett Gross",
      "Paul Iacullo"
     ],
     "a": [
      "Edwin Garcia",
      "Michael Vollmer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sam Forin",
      "Daniel Xie"
     ],
     "a": [
      "Aidan Fredericks",
      "Matthew Buffolino"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Steven Santiago",
      "Garrett Gross"
     ],
     "a": [
      "Luis Guzman",
      "Danny Ruiz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Daniel Xie",
      "Gary White"
     ],
     "a": [
      "Aidan Fredericks",
      "Michael Vollmer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Michael Mazzola",
      "Leonard Krenek"
     ],
     "a": [
      "Matthew Buffolino",
      "Brandon Calmo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Erik Lombardo",
      "Paul Iacullo"
     ],
     "a": [
      "Ben CortéS",
      "Edwin Garcia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sam Forin",
      "Leonard Krenek"
     ],
     "a": [
      "Danny Ruiz",
      "Brandon Calmo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Daniel Xie",
      "Erik Lombardo"
     ],
     "a": [
      "Edwin Garcia",
      "Luis Guzman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Steven Santiago",
      "Paul Iacullo"
     ],
     "a": [
      "Matthew Buffolino",
      "Anthony Solares"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Garrett Gross",
      "Jason Ilkowitz"
     ],
     "a": [
      "Aidan Fredericks",
      "Ben CortéS"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Garrett Gross",
      "Gary White"
     ],
     "a": [
      "Matthew Buffolino",
      "Brandon Calmo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Paul Iacullo",
      "Leonard Krenek"
     ],
     "a": [
      "Danny Ruiz",
      "Ben CortéS"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Sam Forin",
      "Michael Mazzola"
     ],
     "a": [
      "Aidan Fredericks",
      "Edwin Garcia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Jason Ilkowitz",
      "Steven Santiago"
     ],
     "a": [
      "Anthony Solares",
      "Michael Vollmer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Daniel Xie",
      "Gary White"
     ],
     "a": [
      "Danny Ruiz",
      "Matthew Buffolino"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Michael Mazzola",
      "Jason Ilkowitz"
     ],
     "a": [
      "Anthony Solares",
      "Brandon Calmo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Steven Santiago",
      "Erik Lombardo"
     ],
     "a": [
      "Ben CortéS",
      "Michael Vollmer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Garrett Gross",
      "Paul Iacullo"
     ],
     "a": [
      "Aidan Fredericks",
      "Luis Guzman"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Leonard Krenek",
      "Steven Santiago"
     ],
     "a": [
      "Luis Guzman",
      "Edwin Garcia"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Jason Ilkowitz",
      "Erik Lombardo"
     ],
     "a": [
      "Matthew Buffolino",
      "Anthony Solares"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Sam Forin",
      "Daniel Xie"
     ],
     "a": [
      "Aidan Fredericks",
      "Ben CortéS"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Michael Mazzola",
      "Garrett Gross"
     ],
     "a": [
      "Danny Ruiz",
      "Brandon Calmo"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 5,
     "h": [
      "Leonard Krenek",
      "Erik Lombardo"
     ],
     "a": [
      "Edwin Garcia",
      "Michael Vollmer"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Daniel Xie",
      "Michael Mazzola"
     ],
     "a": [
      "Aidan Fredericks",
      "Matthew Buffolino"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 27,
     "as": 25,
     "h": [
      "Sam Forin",
      "Gary White"
     ],
     "a": [
      "Anthony Solares",
      "Danny Ruiz"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jason Ilkowitz",
      "Steven Santiago"
     ],
     "a": [
      "Brandon Calmo",
      "Luis Guzman"
     ]
    }
   ],
   "subs": [
    "Gary White",
    "Edwin Garcia"
   ]
  },
  {
   "result": "away",
   "week": 3,
   "home": "Ballers Philly",
   "away": "Dill Dinkers Newport",
   "time": "2026-12-22T19:30:00",
   "complete": true,
   "homePoints": 596,
   "awayPoints": 631,
   "homeGW": 13,
   "awayGW": 19,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Hamad Rashid",
      "Jared Rapoport"
     ],
     "a": [
      "Jayadeep Reddy Kamireddy",
      "Felipe Tellez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Christopher Moscony",
      "Tang Vu"
     ],
     "a": [
      "Alex Bey",
      "Leland Weinert"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Josh Mermelstein",
      "Ben Van Handel"
     ],
     "a": [
      "Keith Brittingham",
      "Willie Simmons"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Carlos Lichty",
      "Thomas Nguyen"
     ],
     "a": [
      "Prithvi Arora",
      "Matthew Landis"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Christopher Moscony",
      "Thomas Nguyen"
     ],
     "a": [
      "Willie Simmons",
      "Joe Johnson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Carlos Lichty",
      "Hamad Rashid"
     ],
     "a": [
      "Prithvi Arora",
      "Krunal Modi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Ben Van Handel",
      "Josh Mermelstein"
     ],
     "a": [
      "Alex Bey",
      "Leland Weinert"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jared Rapoport",
      "Jeffrey Mcshane"
     ],
     "a": [
      "Felipe Tellez",
      "Keith Brittingham"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Tang Vu",
      "Josh Mermelstein"
     ],
     "a": [
      "Alex Bey",
      "Keith Brittingham"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Jeffrey Mcshane",
      "Thomas Nguyen"
     ],
     "a": [
      "Jayadeep Reddy Kamireddy",
      "Joe Johnson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Christopher Moscony",
      "Carlos Lichty"
     ],
     "a": [
      "Willie Simmons",
      "Leland Weinert"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Jared Rapoport",
      "Ben Van Handel"
     ],
     "a": [
      "Matthew Landis",
      "Krunal Modi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jared Rapoport",
      "Thomas Nguyen"
     ],
     "a": [
      "Willie Simmons",
      "Keith Brittingham"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jeffrey Mcshane",
      "Hamad Rashid"
     ],
     "a": [
      "Jayadeep Reddy Kamireddy",
      "Joe Johnson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Carlos Lichty",
      "Tang Vu"
     ],
     "a": [
      "Felipe Tellez",
      "Krunal Modi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Josh Mermelstein",
      "Christopher Moscony"
     ],
     "a": [
      "Prithvi Arora",
      "Leland Weinert"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Carlos Lichty",
      "Thomas Nguyen"
     ],
     "a": [
      "Leland Weinert",
      "Matthew Landis"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Christopher Moscony",
      "Jared Rapoport"
     ],
     "a": [
      "Alex Bey",
      "Joe Johnson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Hamad Rashid",
      "Jeffrey Mcshane"
     ],
     "a": [
      "Jayadeep Reddy Kamireddy",
      "Krunal Modi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Tang Vu",
      "Ben Van Handel"
     ],
     "a": [
      "Felipe Tellez",
      "Prithvi Arora"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Tang Vu",
      "Josh Mermelstein"
     ],
     "a": [
      "Alex Bey",
      "Willie Simmons"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Jared Rapoport",
      "Hamad Rashid"
     ],
     "a": [
      "Keith Brittingham",
      "Joe Johnson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Jeffrey Mcshane",
      "Thomas Nguyen"
     ],
     "a": [
      "Felipe Tellez",
      "Krunal Modi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Ben Van Handel",
      "Carlos Lichty"
     ],
     "a": [
      "Prithvi Arora",
      "Matthew Landis"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Carlos Lichty",
      "Tang Vu"
     ],
     "a": [
      "Willie Simmons",
      "Prithvi Arora"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jeffrey Mcshane",
      "Ben Van Handel"
     ],
     "a": [
      "Leland Weinert",
      "Keith Brittingham"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Josh Mermelstein",
      "Christopher Moscony"
     ],
     "a": [
      "Alex Bey",
      "Felipe Tellez"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Thomas Nguyen",
      "Hamad Rashid"
     ],
     "a": [
      "Jayadeep Reddy Kamireddy",
      "Matthew Landis"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Carlos Lichty",
      "Hamad Rashid"
     ],
     "a": [
      "Alex Bey",
      "Keith Brittingham"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Tang Vu",
      "Christopher Moscony"
     ],
     "a": [
      "Prithvi Arora",
      "Leland Weinert"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Thomas Nguyen",
      "Ben Van Handel"
     ],
     "a": [
      "Matthew Landis",
      "Willie Simmons"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jeffrey Mcshane",
      "Jared Rapoport"
     ],
     "a": [
      "Jayadeep Reddy Kamireddy",
      "Felipe Tellez"
     ]
    }
   ],
   "subs": [
    "Krunal Modi",
    "Jared Rapoport",
    "Joe Johnson"
   ]
  },
  {
   "result": "away",
   "week": 3,
   "home": "Forward",
   "away": "Pickle Juice Blackwood",
   "time": "2026-12-22T19:30:00",
   "complete": true,
   "homePoints": 582,
   "awayPoints": 642,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Seth Kaufmann",
      "Ben Junker"
     ],
     "a": [
      "Anthony Oliver",
      "Zach Victor"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Jason Rosenberg",
      "Aaron Sanchez"
     ],
     "a": [
      "Justin Pollock",
      "Henry Brenes"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 7,
     "as": 21,
     "h": [
      "Jack Schmidt",
      "Sam Junker"
     ],
     "a": [
      "Jesse Pettit",
      "Simon Darlington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Matt Demarco",
      "Jeffrey Cooper"
     ],
     "a": [
      "Aleks Mirkovic",
      "Nickolas Noone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Giacomo Ward",
      "Carlos Hernandez"
     ],
     "a": [
      "Nick Adams",
      "Simon Darlington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Michael Dyba",
      "Jason Rosenberg"
     ],
     "a": [
      "Henry Brenes",
      "Nickolas Noone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Ben Junker",
      "Sam Junker"
     ],
     "a": [
      "Anthony Oliver",
      "Zach Victor"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jack Schmidt",
      "Joseph Walton"
     ],
     "a": [
      "Jesse Pettit",
      "Justin Pollock"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Seth Kaufmann",
      "Matt Demarco"
     ],
     "a": [
      "Nick Adams",
      "Jesse Pettit"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Joseph Walton",
      "Giacomo Ward"
     ],
     "a": [
      "Anthony Oliver",
      "Simon Darlington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Jeffrey Cooper",
      "Aaron Sanchez"
     ],
     "a": [
      "Henry Brenes",
      "Aleks Mirkovic"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Michael Dyba",
      "Ben Junker"
     ],
     "a": [
      "Zach Victor",
      "Justin Pollock"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Carlos Hernandez",
      "Ben Junker"
     ],
     "a": [
      "Jesse Pettit",
      "Nick Adams"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Giacomo Ward",
      "Seth Kaufmann"
     ],
     "a": [
      "Anthony Oliver",
      "Justin Pollock"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sam Junker",
      "Aaron Sanchez"
     ],
     "a": [
      "Henry Brenes",
      "Nickolas Noone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Michael Dyba",
      "Matt Demarco"
     ],
     "a": [
      "Zach Victor",
      "Aleks Mirkovic"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ben Junker",
      "Giacomo Ward"
     ],
     "a": [
      "Jesse Pettit",
      "Simon Darlington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Aaron Sanchez",
      "Matt Demarco"
     ],
     "a": [
      "Nickolas Noone",
      "Nick Adams"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Seth Kaufmann",
      "Jack Schmidt"
     ],
     "a": [
      "Aleks Mirkovic",
      "Anthony Oliver"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Joseph Walton",
      "Jeffrey Cooper"
     ],
     "a": [
      "Henry Brenes",
      "Justin Pollock"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Carlos Hernandez",
      "Sam Junker"
     ],
     "a": [
      "Zach Victor",
      "Aleks Mirkovic"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Giacomo Ward",
      "Aaron Sanchez"
     ],
     "a": [
      "Anthony Oliver",
      "Nick Adams"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Jason Rosenberg",
      "Jeffrey Cooper"
     ],
     "a": [
      "Nickolas Noone",
      "Jesse Pettit"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Seth Kaufmann",
      "Joseph Walton"
     ],
     "a": [
      "Henry Brenes",
      "Simon Darlington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Michael Dyba",
      "Jason Rosenberg"
     ],
     "a": [
      "Simon Darlington",
      "Anthony Oliver"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Jack Schmidt",
      "Jeffrey Cooper"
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
     "as": 15,
     "h": [
      "Matt Demarco",
      "Joseph Walton"
     ],
     "a": [
      "Nick Adams",
      "Nickolas Noone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sam Junker",
      "Ben Junker"
     ],
     "a": [
      "Zach Victor",
      "Justin Pollock"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Jack Schmidt",
      "Michael Dyba"
     ],
     "a": [
      "Nick Adams",
      "Simon Darlington"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Jason Rosenberg",
      "Jeffrey Cooper"
     ],
     "a": [
      "Jesse Pettit",
      "Justin Pollock"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Joseph Walton",
      "Aaron Sanchez"
     ],
     "a": [
      "Aleks Mirkovic",
      "Anthony Oliver"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Matt Demarco",
      "Seth Kaufmann"
     ],
     "a": [
      "Nickolas Noone",
      "Zach Victor"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 3,
   "home": "Pickleball HQ",
   "away": "Flemington",
   "time": "2026-12-22T19:30:00",
   "complete": true,
   "homePoints": 664,
   "awayPoints": 536,
   "homeGW": 29,
   "awayGW": 3,
   "games": [
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Laurence Whittam",
      "Nesip Cengiz"
     ],
     "a": [
      "Gabe Lantos",
      "Richard Damacela"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Kevin Lew",
      "Aseem Sharma"
     ],
     "a": [
      "Lakshmikanth Chaluvadi",
      "Rob Stever"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Shymon Pankajakshan",
      "Jose Campos"
     ],
     "a": [
      "David Bailey",
      "Paul Matzko"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Shawn Mayer",
      "Niman Ahmeti"
     ],
     "a": [
      "Ken Carlson",
      "Michael Capone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Shymon Pankajakshan",
      "Jose Campos"
     ],
     "a": [
      "Ken Carlson",
      "Paul Matzko"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Aseem Sharma",
      "Kevin Lew"
     ],
     "a": [
      "Rob Stever",
      "Richard Damacela"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Jonathan Wong",
      "Shawn Mayer"
     ],
     "a": [
      "Lakshmikanth Chaluvadi",
      "Michael Capone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 20,
     "as": 15,
     "h": [
      "Laurence Whittam",
      "Nesip Cengiz"
     ],
     "a": [
      "Gabe Lantos",
      "David Bailey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jose Campos",
      "Laurence Whittam"
     ],
     "a": [
      "Lakshmikanth Chaluvadi",
      "Richard Damacela"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Nesip Cengiz",
      "Matthew Rafaniello"
     ],
     "a": [
      "Ken Carlson",
      "Gabe Lantos"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Kevin Lew",
      "Shymon Pankajakshan"
     ],
     "a": [
      "Rob Stever",
      "David Bailey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Niman Ahmeti",
      "Jonathan Wong"
     ],
     "a": [
      "Paul Matzko",
      "Michael Capone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Jonathan Wong",
      "Nesip Cengiz"
     ],
     "a": [
      "Rob Stever",
      "Ken Carlson"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Shawn Mayer",
      "Kevin Lew"
     ],
     "a": [
      "David Bailey",
      "Richard Damacela"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Matthew Rafaniello",
      "Shymon Pankajakshan"
     ],
     "a": [
      "Michael Capone",
      "Gabe Lantos"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Aseem Sharma",
      "Laurence Whittam"
     ],
     "a": [
      "Lakshmikanth Chaluvadi",
      "Paul Matzko"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Aseem Sharma",
      "Jonathan Wong"
     ],
     "a": [
      "Rob Stever",
      "David Bailey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 6,
     "h": [
      "Jose Campos",
      "Shawn Mayer"
     ],
     "a": [
      "Michael Capone",
      "Paul Matzko"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Matthew Rafaniello",
      "Kevin Lew"
     ],
     "a": [
      "Lakshmikanth Chaluvadi",
      "Richard Damacela"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Laurence Whittam",
      "Niman Ahmeti"
     ],
     "a": [
      "Ken Carlson",
      "Gabe Lantos"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Kevin Lew",
      "Laurence Whittam"
     ],
     "a": [
      "Michael Capone",
      "Lakshmikanth Chaluvadi"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Niman Ahmeti",
      "Jonathan Wong"
     ],
     "a": [
      "Gabe Lantos",
      "David Bailey"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Shawn Mayer",
      "Aseem Sharma"
     ],
     "a": [
      "Ken Carlson",
      "Paul Matzko"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Nesip Cengiz",
      "Matthew Rafaniello"
     ],
     "a": [
      "Richard Damacela",
      "Rob Stever"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Matthew Rafaniello",
      "Shawn Mayer"
     ],
     "a": [
      "Michael Capone",
      "Gabe Lantos"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Niman Ahmeti",
      "Shymon Pankajakshan"
     ],
     "a": [
      "Lakshmikanth Chaluvadi",
      "Paul Matzko"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jonathan Wong",
      "Nesip Cengiz"
     ],
     "a": [
      "Ken Carlson",
      "Rob Stever"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kevin Lew",
      "Jose Campos"
     ],
     "a": [
      "David Bailey",
      "Richard Damacela"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Shymon Pankajakshan",
      "Nesip Cengiz"
     ],
     "a": [
      "David Bailey",
      "Paul Matzko"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jose Campos",
      "Shawn Mayer"
     ],
     "a": [
      "Ken Carlson",
      "Michael Capone"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Niman Ahmeti",
      "Matthew Rafaniello"
     ],
     "a": [
      "Gabe Lantos",
      "Richard Damacela"
     ]
    },
    {
     "t": "male",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Aseem Sharma",
      "Jonathan Wong"
     ],
     "a": [
      "Lakshmikanth Chaluvadi",
      "Rob Stever"
     ]
    }
   ],
   "subs": [
    "Rob Stever",
    "Jonathan Wong",
    "Richard Damacela"
   ]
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
  "Christopher Balan": "5fa834df-5bb9-4aac-9980-66962cb6f0a1",
  "Robert Maticchio": "730f2b12-9d9b-4016-accb-05a7a74f5244",
  "Eden Ksendzovsky": "75496a80-8064-40ae-ba4b-36c156d70885",
  "William Waggenspack": "8aaeb517-ab68-4f67-9b9b-e347909f52e7",
  "Jake Cohen": "a6be8670-4787-48dd-83ff-b2157062cb84"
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
   "name": "Krunal Modi",
   "playerId": "6981b9f3-602e-46f8-b6d7-d50870bafb61",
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
   "name": "Jake Cohen",
   "playerId": "a6be8670-4787-48dd-83ff-b2157062cb84",
   "gender": "Male",
   "team": "Ballers Philly",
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
   "team": "Flemington",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Joe Johnson",
   "playerId": "fc139d5b-7881-4bdf-bf06-91354a4deab7",
   "gender": "Male",
   "team": "Dill Dinkers Newport",
   "isCaptain": false,
   "outsideSub": true
  }
 ],
 "meta": {
  "matchesPlayed": 12,
  "provisionalMatches": 0,
  "weeks": "1-3",
  "totalPlayers": 115,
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
  "seasonStatus": "archived",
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
  DATA.meta.asOf = "2026-12-23T19:41:46.454Z";
  window.DATA = DATA;
  window.CPL_DATASETS = window.CPL_DATASETS || {};
  window.CPL_DATASETS["27ab7236"] = DATA;
})();
