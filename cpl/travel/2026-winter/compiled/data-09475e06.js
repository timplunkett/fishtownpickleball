(function () {
  const DATA = {
 "players": [
  {
   "name": "Thanh Dang",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 85,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 41,
   "ppg": 21,
   "leagueRank": 2,
   "rating": 1.8,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -1,
   "playerId": "cc4dfaac-afe0-4769-874a-e5209bad2e8a",
   "ratingStart": -0.3
  },
  {
   "name": "Alexandra Pond",
   "gender": "Female",
   "team": "Ballers Philly",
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
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 38,
   "ppg": 21,
   "leagueRank": 3,
   "rating": 2,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": -0.9,
   "playerId": "ca2c7d14-de39-45a1-805a-ff1ab5be31d9",
   "ratingStart": 0.9
  },
  {
   "name": "Krystal Johnson",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 6,
   "losses": 0,
   "pointsWon": 126,
   "totalPointsAgainst": 90,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 36,
   "ppg": 21,
   "leagueRank": 1,
   "rating": 2.5,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": -1.7,
   "strengthOfOpponents": -1,
   "playerId": "a4fb87af-daed-4bc9-9027-2a4b215c060c",
   "ratingStart": 0.1
  },
  {
   "name": "Jennifer Lynch",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 7,
   "losses": 0,
   "pointsWon": 147,
   "totalPointsAgainst": 115,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 0,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 32,
   "ppg": 21,
   "leagueRank": 4,
   "rating": -0.2,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": -1.1,
   "playerId": "54a0bc36-2277-4497-bb82-d8499157c1fe",
   "ratingStart": -1.3
  },
  {
   "name": "Sara Mizrahi",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 5,
   "losses": 0,
   "pointsWon": 105,
   "totalPointsAgainst": 80,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 0,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 25,
   "ppg": 21,
   "leagueRank": 14,
   "rating": 0.9,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.5,
   "playerId": "c190d722-7f9c-49a7-88ae-cbba5f19e7d0",
   "ratingStart": -0.4
  },
  {
   "name": "Kimberley Levins",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 5,
   "losses": 0,
   "pointsWon": 105,
   "totalPointsAgainst": 84,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 0,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 21,
   "ppg": 21,
   "leagueRank": 15,
   "rating": 1.6,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.1,
   "playerId": "c132bfd5-ae12-478d-86bc-e483f85cb26a",
   "ratingStart": 0.8
  },
  {
   "name": "Bronwen Henry",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 145,
   "totalPointsAgainst": 111,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 85.7,
   "diff": 34,
   "ppg": 20.7,
   "leagueRank": 5,
   "rating": 1.5,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": -0.4,
   "playerId": "d642dcb5-f300-4b91-98ac-c1b49e34bd85",
   "ratingStart": 0.3
  },
  {
   "name": "Minjel Shah",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 140,
   "totalPointsAgainst": 119,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 21,
   "ppg": 20,
   "leagueRank": 16,
   "rating": 0.2,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -1.3,
   "playerId": "e9933537-c449-42e8-b742-0fd7e4ea8619",
   "ratingStart": 0
  },
  {
   "name": "Eileen Zhang",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 123,
   "totalPointsAgainst": 83,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 40,
   "ppg": 20.5,
   "leagueRank": 6,
   "rating": 2.4,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.9,
   "playerId": "a97005b1-7cac-40b0-b0c0-c4e1a359418a",
   "ratingStart": 0.5
  },
  {
   "name": "Lisa Dinh",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 116,
   "totalPointsAgainst": 81,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 35,
   "ppg": 19.3,
   "leagueRank": 10,
   "rating": -0.2,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -1.4,
   "playerId": "aaf27c02-6d20-4a96-835c-3084d799ac0f",
   "ratingStart": -2.5
  },
  {
   "name": "Thuy Le",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 124,
   "totalPointsAgainst": 98,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 83.3,
   "diff": 26,
   "ppg": 20.7,
   "leagueRank": 12,
   "rating": 0.7,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": -1,
   "playerId": "f89874de-ee0c-486f-af7d-32e4aed59df8",
   "ratingStart": -0.3
  },
  {
   "name": "Shania Bui",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 122,
   "totalPointsAgainst": 104,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 18,
   "ppg": 20.3,
   "leagueRank": 11,
   "rating": 1.5,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -2.3,
   "strengthOfOpponents": -1,
   "playerId": "714331ee-d124-483d-a89e-11d1431a7fca",
   "ratingStart": 0.3
  },
  {
   "name": "Andria Hinton",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 122,
   "totalPointsAgainst": 108,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 14,
   "ppg": 20.3,
   "leagueRank": 9,
   "rating": 1.8,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 0,
   "playerId": "343d9ed5-c257-4043-98e3-fb3c6c21a537",
   "ratingStart": 0.8
  },
  {
   "name": "Marie Chen",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 5,
   "losses": 1,
   "pointsWon": 122,
   "totalPointsAgainst": 108,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 83.3,
   "diff": 14,
   "ppg": 20.3,
   "leagueRank": 20,
   "rating": 1.7,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 1,
   "playerId": "66df26d7-8f8c-44ee-8294-7501f7ce0760",
   "ratingStart": 1.2
  },
  {
   "name": "Maritoni Agatep",
   "gender": "Female",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 17,
   "losses": 4,
   "pointsWon": 428,
   "totalPointsAgainst": 332,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 17,
   "genderLosses": 4,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 81,
   "diff": 96,
   "ppg": 20.4,
   "leagueRank": 8,
   "rating": 3,
   "ratingGames": 21,
   "confidence": 65,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0.2,
   "playerId": "cb9b7db4-1854-4aba-93bd-2fc96f563e6c",
   "ratingStart": 1
  },
  {
   "name": "Kelsey Miller",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 93,
   "totalPointsAgainst": 85,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 8,
   "ppg": 18.6,
   "leagueRank": 39,
   "rating": 2.2,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.3,
   "playerId": "218e6e5d-e016-4509-9642-c40f2304d76b",
   "ratingStart": 1.9
  },
  {
   "name": "Christina Schulz",
   "gender": "Female",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 11,
   "losses": 3,
   "pointsWon": 275,
   "totalPointsAgainst": 222,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 78.6,
   "diff": 53,
   "ppg": 19.6,
   "leagueRank": 7,
   "rating": 3.5,
   "ratingGames": 14,
   "confidence": 58,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.6,
   "playerId": "e5286531-2721-41b9-b79b-c5476d7fb1cb",
   "ratingStart": 1.1
  },
  {
   "name": "Sarah Law",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 10,
   "losses": 3,
   "pointsWon": 250,
   "totalPointsAgainst": 203,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 76.9,
   "diff": 47,
   "ppg": 19.2,
   "leagueRank": 17,
   "rating": 2.5,
   "ratingGames": 13,
   "confidence": 57,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.1,
   "playerId": "b0666637-423b-42ed-b2a4-02a6d12164c2",
   "ratingStart": 2.4
  },
  {
   "name": "Cj Pineda",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 9,
   "losses": 3,
   "pointsWon": 242,
   "totalPointsAgainst": 193,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 75,
   "diff": 49,
   "ppg": 20.2,
   "leagueRank": 13,
   "rating": 3.7,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.6,
   "playerId": "ac5e76e4-8200-438e-b915-ee397f9af45c",
   "ratingStart": 1.4
  },
  {
   "name": "Stella Ott",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 3,
   "losses": 1,
   "pointsWon": 82,
   "totalPointsAgainst": 72,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 10,
   "ppg": 20.5,
   "leagueRank": 45,
   "rating": 1.2,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.5,
   "playerId": "a9c9b8dc-e4b6-49b3-9ec3-de99246526fa",
   "ratingStart": 0.4
  },
  {
   "name": "Ronnie Kostak",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 8,
   "losses": 3,
   "pointsWon": 218,
   "totalPointsAgainst": 189,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 72.7,
   "diff": 29,
   "ppg": 19.8,
   "leagueRank": 19,
   "rating": 1.9,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": 0.3,
   "playerId": "1a34ae87-9a09-4766-bdeb-dc8638846f24",
   "ratingStart": 1.8
  },
  {
   "name": "Janine Thompson",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 8,
   "losses": 3,
   "pointsWon": 217,
   "totalPointsAgainst": 191,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 72.7,
   "diff": 26,
   "ppg": 19.7,
   "leagueRank": 22,
   "rating": 0.5,
   "ratingGames": 11,
   "confidence": 53,
   "strengthOfPartners": 1.5,
   "strengthOfOpponents": -0.3,
   "playerId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae",
   "ratingStart": 0.6
  },
  {
   "name": "Dina Perrella",
   "gender": "Female",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 18,
   "wins": 13,
   "losses": 5,
   "pointsWon": 358,
   "totalPointsAgainst": 317,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 72.2,
   "diff": 41,
   "ppg": 19.9,
   "leagueRank": 21,
   "rating": 0.9,
   "ratingGames": 18,
   "confidence": 64,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0,
   "playerId": "4c4297a1-6537-482c-aeee-beb3aa5c3eb1",
   "ratingStart": 0.6
  },
  {
   "name": "Anh Pham",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 139,
   "totalPointsAgainst": 113,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 71.4,
   "diff": 26,
   "ppg": 19.9,
   "leagueRank": 18,
   "rating": 3.1,
   "ratingGames": 7,
   "confidence": 42,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.8,
   "playerId": "a638c75c-2426-422e-bd89-87df0a1a92eb",
   "ratingStart": 1.1
  },
  {
   "name": "Carmina Lasam",
   "gender": "Female",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 17,
   "wins": 12,
   "losses": 5,
   "pointsWon": 334,
   "totalPointsAgainst": 285,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 70.6,
   "diff": 49,
   "ppg": 19.6,
   "leagueRank": 23,
   "rating": 1.1,
   "ratingGames": 17,
   "confidence": 62,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.1,
   "playerId": "c7d6417a-1519-48bd-831a-58e1714d70a9",
   "ratingStart": 0.3
  },
  {
   "name": "Susan M Fett",
   "gender": "Female",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 13,
   "losses": 6,
   "pointsWon": 373,
   "totalPointsAgainst": 336,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 6,
   "clutchWins": 4,
   "clutchLosses": 1,
   "winPct": 68.4,
   "diff": 37,
   "ppg": 19.6,
   "leagueRank": 24,
   "rating": 1.8,
   "ratingGames": 19,
   "confidence": 65,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.3,
   "playerId": "91857142-d537-4b98-bbc2-481129371949",
   "ratingStart": 1.9
  },
  {
   "name": "Vilayvanh Sysounthone",
   "gender": "Female",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 10,
   "losses": 5,
   "pointsWon": 295,
   "totalPointsAgainst": 256,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 66.7,
   "diff": 39,
   "ppg": 19.7,
   "leagueRank": 25,
   "rating": 1.9,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.3,
   "playerId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b",
   "ratingStart": 0.8
  },
  {
   "name": "Cindy Walters",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 115,
   "totalPointsAgainst": 106,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 9,
   "ppg": 19.2,
   "leagueRank": 37,
   "rating": 0.8,
   "ratingGames": 6,
   "confidence": 39,
   "strengthOfPartners": 1,
   "strengthOfOpponents": 0,
   "playerId": "e1957c7a-4e30-47e1-bf43-fae97adcf183",
   "ratingStart": 1
  },
  {
   "name": "Pamela Toy",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 121,
   "totalPointsAgainst": 113,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 66.7,
   "diff": 8,
   "ppg": 20.2,
   "leagueRank": 27,
   "rating": -2,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -1.7,
   "playerId": "53a2fafe-37e7-4673-ae8d-a6c36cf06003",
   "ratingStart": -2.1
  },
  {
   "name": "Tatiana Gaban",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 111,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 1,
   "ppg": 18.5,
   "leagueRank": 32,
   "rating": -0.6,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": -0.1,
   "playerId": "bfbefe4a-fa83-4446-9693-067b414321a5",
   "ratingStart": -0.5
  },
  {
   "name": "Gabriella Pernice",
   "gender": "Female",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 9,
   "losses": 5,
   "pointsWon": 260,
   "totalPointsAgainst": 245,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 64.3,
   "diff": 15,
   "ppg": 18.6,
   "leagueRank": 26,
   "rating": 1,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.4,
   "playerId": "494a4911-1fdd-4d1f-b8e4-3f60f0d9afc7",
   "ratingStart": 0.3
  },
  {
   "name": "Jess Cox",
   "gender": "Female",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 16,
   "wins": 10,
   "losses": 6,
   "pointsWon": 304,
   "totalPointsAgainst": 303,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 6,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 62.5,
   "diff": 1,
   "ppg": 19,
   "leagueRank": 35,
   "rating": -0.6,
   "ratingGames": 16,
   "confidence": 60,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.4,
   "playerId": "e8a46252-99c1-405e-857c-d52d9550717a",
   "ratingStart": -0.6
  },
  {
   "name": "Addy Aquino",
   "gender": "Female",
   "team": "Montville",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 13,
   "losses": 8,
   "pointsWon": 394,
   "totalPointsAgainst": 366,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 13,
   "genderLosses": 8,
   "clutchWins": 4,
   "clutchLosses": 2,
   "winPct": 61.9,
   "diff": 28,
   "ppg": 18.8,
   "leagueRank": 30,
   "rating": 0.6,
   "ratingGames": 21,
   "confidence": 66,
   "strengthOfPartners": 1.9,
   "strengthOfOpponents": 0.4,
   "playerId": "1f688eb7-dd8a-4b49-a2a5-98cac5782835",
   "ratingStart": 1.3
  },
  {
   "name": "Shanasia Bagnol",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 8,
   "losses": 5,
   "pointsWon": 242,
   "totalPointsAgainst": 243,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 5,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 61.5,
   "diff": -1,
   "ppg": 18.6,
   "leagueRank": 31,
   "rating": 1.3,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.6,
   "playerId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07",
   "ratingStart": 1.3
  },
  {
   "name": "Esha Gajjar",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 12,
   "wins": 7,
   "losses": 5,
   "pointsWon": 214,
   "totalPointsAgainst": 228,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 58.3,
   "diff": -14,
   "ppg": 17.8,
   "leagueRank": 43,
   "rating": -0.8,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.1,
   "playerId": "947cf956-08c0-44d2-9bae-2458fd24c9d0",
   "ratingStart": -0.6
  },
  {
   "name": "Susan Belanger",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 12,
   "losses": 9,
   "pointsWon": 396,
   "totalPointsAgainst": 394,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 9,
   "clutchWins": 6,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 2,
   "ppg": 18.9,
   "leagueRank": 34,
   "rating": 0.8,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.6,
   "playerId": "864e4dd6-eb0d-46bf-9f15-5a9848251509",
   "ratingStart": 0.4
  },
  {
   "name": "Courtney Skolka",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 131,
   "totalPointsAgainst": 135,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 57.1,
   "diff": -4,
   "ppg": 18.7,
   "leagueRank": 33,
   "rating": 1.9,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 1.4,
   "playerId": "04e63587-956f-4c32-8ee3-4f255aad446c",
   "ratingStart": 1.5
  },
  {
   "name": "Sarah Stangota",
   "gender": "Female",
   "team": "Flemington",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 11,
   "losses": 9,
   "pointsWon": 370,
   "totalPointsAgainst": 372,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 9,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 55,
   "diff": -2,
   "ppg": 18.5,
   "leagueRank": 42,
   "rating": -0.1,
   "ratingGames": 20,
   "confidence": 66,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -0.4,
   "playerId": "80fbbb8f-8f4d-4a6f-bc08-925f29df32ea",
   "ratingStart": -0.4
  },
  {
   "name": "Rachel Mcgowan",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 6,
   "losses": 5,
   "pointsWon": 209,
   "totalPointsAgainst": 203,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 5,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 54.5,
   "diff": 6,
   "ppg": 19,
   "leagueRank": 29,
   "rating": 0.1,
   "ratingGames": 11,
   "confidence": 51,
   "strengthOfPartners": -1.4,
   "strengthOfOpponents": -0.9,
   "playerId": "f1291bb6-abec-48c1-9730-68eaeead8426",
   "ratingStart": 0
  },
  {
   "name": "Sally Webb",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 22,
   "wins": 12,
   "losses": 10,
   "pointsWon": 409,
   "totalPointsAgainst": 409,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 12,
   "genderLosses": 10,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 54.5,
   "diff": 0,
   "ppg": 18.6,
   "leagueRank": 40,
   "rating": 1.4,
   "ratingGames": 22,
   "confidence": 67,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 1.1,
   "playerId": "3f572d6d-ebf9-407f-a3e0-999a7b995802",
   "ratingStart": 1.4
  },
  {
   "name": "Jennifer Minehan",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 8,
   "losses": 7,
   "pointsWon": 285,
   "totalPointsAgainst": 290,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 7,
   "clutchWins": 5,
   "clutchLosses": 3,
   "winPct": 53.3,
   "diff": -5,
   "ppg": 19,
   "leagueRank": 38,
   "rating": 1.5,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.9,
   "playerId": "e379e47b-dcde-4adb-8cc6-76e5660c457e",
   "ratingStart": 1.3
  },
  {
   "name": "Mary Brashier",
   "gender": "Female",
   "team": "Flemington",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 22,
   "wins": 11,
   "losses": 11,
   "pointsWon": 420,
   "totalPointsAgainst": 407,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 11,
   "genderLosses": 11,
   "clutchWins": 6,
   "clutchLosses": 4,
   "winPct": 50,
   "diff": 13,
   "ppg": 19.1,
   "leagueRank": 36,
   "rating": 1.8,
   "ratingGames": 22,
   "confidence": 66,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.8,
   "playerId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45",
   "ratingStart": 1.1
  },
  {
   "name": "Thuy Heng",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 117,
   "totalPointsAgainst": 111,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 6,
   "ppg": 19.5,
   "leagueRank": 28,
   "rating": 0.6,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 1.1,
   "playerId": "276b5c47-aaf3-43e4-b59e-009bc65f355b",
   "ratingStart": -0.3
  },
  {
   "name": "Joanne Rim",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 4,
   "wins": 2,
   "losses": 2,
   "pointsWon": 80,
   "totalPointsAgainst": 75,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 5,
   "ppg": 20,
   "leagueRank": 71,
   "rating": 0.6,
   "ratingGames": 4,
   "confidence": 29,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.5,
   "playerId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833",
   "ratingStart": 0.7
  },
  {
   "name": "Cristina Emerson",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 114,
   "totalPointsAgainst": 113,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 50,
   "diff": 1,
   "ppg": 19,
   "leagueRank": 59,
   "rating": 1.3,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.9,
   "playerId": "4a8f48fe-ce0b-4fce-9cbe-08cc6fa96bfb",
   "ratingStart": 1.2
  },
  {
   "name": "Marina Mounelasy",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 100,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -5,
   "ppg": 16.7,
   "leagueRank": 56,
   "rating": 0.6,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.5,
   "playerId": "8a8e0b35-1b88-44c9-914d-643787dc3ccd",
   "ratingStart": 0.8
  },
  {
   "name": "Lisa Viola",
   "gender": "Female",
   "team": "Flemington",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 21,
   "wins": 10,
   "losses": 11,
   "pointsWon": 398,
   "totalPointsAgainst": 370,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 10,
   "genderLosses": 11,
   "clutchWins": 3,
   "clutchLosses": 6,
   "winPct": 47.6,
   "diff": 28,
   "ppg": 19,
   "leagueRank": 41,
   "rating": 1.4,
   "ratingGames": 21,
   "confidence": 67,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -0.2,
   "playerId": "643d57f1-e4de-431d-b486-01fcc266501f",
   "ratingStart": -0.3
  },
  {
   "name": "Gabby Frieder",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 15,
   "wins": 7,
   "losses": 8,
   "pointsWon": 279,
   "totalPointsAgainst": 285,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 8,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 46.7,
   "diff": -6,
   "ppg": 18.6,
   "leagueRank": 46,
   "rating": 0.8,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.9,
   "playerId": "b3e8de81-d69a-4912-b366-f6b66ea6dd8e",
   "ratingStart": 0.7
  },
  {
   "name": "Lian Odonnell",
   "gender": "Female",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 6,
   "losses": 7,
   "pointsWon": 240,
   "totalPointsAgainst": 251,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 7,
   "clutchWins": 4,
   "clutchLosses": 3,
   "winPct": 46.2,
   "diff": -11,
   "ppg": 18.5,
   "leagueRank": 49,
   "rating": -0.2,
   "ratingGames": 13,
   "confidence": 56,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.6,
   "playerId": "f74b8c41-058d-42b1-9e6b-a67cd0b65e91",
   "ratingStart": -0.2
  },
  {
   "name": "Savannah Kwan",
   "gender": "Female",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 5,
   "losses": 6,
   "pointsWon": 198,
   "totalPointsAgainst": 194,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 45.5,
   "diff": 4,
   "ppg": 18,
   "leagueRank": 44,
   "rating": -0.4,
   "ratingGames": 11,
   "confidence": 48,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.1,
   "playerId": "723a730c-06c9-4a53-9275-53e2f98cce6f",
   "ratingStart": -2
  },
  {
   "name": "Laura Casey",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 5,
   "losses": 6,
   "pointsWon": 198,
   "totalPointsAgainst": 200,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 45.5,
   "diff": -2,
   "ppg": 18,
   "leagueRank": 47,
   "rating": 0.6,
   "ratingGames": 11,
   "confidence": 53,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.3,
   "playerId": "3ca41182-47cd-45bb-b242-b355681b0095",
   "ratingStart": 0.1
  },
  {
   "name": "Elizabeth Biehl",
   "gender": "Female",
   "team": "Flemington",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 9,
   "losses": 11,
   "pointsWon": 359,
   "totalPointsAgainst": 371,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 11,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 45,
   "diff": -12,
   "ppg": 18,
   "leagueRank": 54,
   "rating": -0.1,
   "ratingGames": 20,
   "confidence": 66,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.1,
   "playerId": "a10029d9-c75f-4a33-98cd-6173faa99ddc",
   "ratingStart": 0.3
  },
  {
   "name": "Vanessa Rhoades",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 14,
   "wins": 6,
   "losses": 8,
   "pointsWon": 255,
   "totalPointsAgainst": 264,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": -9,
   "ppg": 18.2,
   "leagueRank": 55,
   "rating": -0.2,
   "ratingGames": 14,
   "confidence": 59,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.5,
   "playerId": "2d00c1a4-78ae-4fe3-9192-2622842e354d",
   "ratingStart": -0.1
  },
  {
   "name": "Vanessa Tortorice",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 19,
   "wins": 8,
   "losses": 11,
   "pointsWon": 343,
   "totalPointsAgainst": 361,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 8,
   "genderLosses": 11,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 42.1,
   "diff": -18,
   "ppg": 18.1,
   "leagueRank": 57,
   "rating": -1.2,
   "ratingGames": 19,
   "confidence": 65,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.2,
   "playerId": "818811e5-0eb6-4611-8ac3-f65c10316305",
   "ratingStart": -1.1
  },
  {
   "name": "Virginie Boutin",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 224,
   "totalPointsAgainst": 233,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 41.7,
   "diff": -9,
   "ppg": 18.7,
   "leagueRank": 48,
   "rating": 0,
   "ratingGames": 12,
   "confidence": 52,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": -0.2,
   "playerId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf",
   "ratingStart": -0.3
  },
  {
   "name": "Carolyn Coonan",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 5,
   "losses": 7,
   "pointsWon": 201,
   "totalPointsAgainst": 234,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 7,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 41.7,
   "diff": -33,
   "ppg": 16.8,
   "leagueRank": 63,
   "rating": -0.9,
   "ratingGames": 12,
   "confidence": 51,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.4,
   "playerId": "a6669cc7-9c23-4088-8e49-e529dc9b46a8",
   "ratingStart": 0.3
  },
  {
   "name": "Zyanya Flores",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 17,
   "wins": 7,
   "losses": 10,
   "pointsWon": 307,
   "totalPointsAgainst": 318,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 10,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 41.2,
   "diff": -11,
   "ppg": 18.1,
   "leagueRank": 58,
   "rating": -0.2,
   "ratingGames": 17,
   "confidence": 62,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.2,
   "playerId": "148bddd6-0d6a-468a-903d-84ba2da82239",
   "ratingStart": -0.2
  },
  {
   "name": "Tammy Dragon",
   "gender": "Female",
   "team": "Flemington",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 22,
   "wins": 9,
   "losses": 13,
   "pointsWon": 408,
   "totalPointsAgainst": 413,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 9,
   "genderLosses": 13,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 40.9,
   "diff": -5,
   "ppg": 18.5,
   "leagueRank": 52,
   "rating": 1.5,
   "ratingGames": 22,
   "confidence": 67,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0.7,
   "playerId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f",
   "ratingStart": 1
  },
  {
   "name": "Thania Padova",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 6,
   "losses": 9,
   "pointsWon": 277,
   "totalPointsAgainst": 275,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 40,
   "diff": 2,
   "ppg": 18.5,
   "leagueRank": 50,
   "rating": 1.2,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.7,
   "playerId": "b8205aff-6aa6-4abc-886c-beb676c45c04",
   "ratingStart": 0.6
  },
  {
   "name": "Bing Leng",
   "gender": "Female",
   "team": "Montville",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 4,
   "losses": 6,
   "pointsWon": 184,
   "totalPointsAgainst": 187,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 40,
   "diff": -3,
   "ppg": 18.4,
   "leagueRank": 60,
   "rating": 0,
   "ratingGames": 10,
   "confidence": 49,
   "strengthOfPartners": 1.8,
   "strengthOfOpponents": 0.3,
   "playerId": "9334d28c-6aab-4669-9297-799876b8ca16",
   "ratingStart": 1.8
  },
  {
   "name": "Heidi Lipton",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 18,
   "wins": 7,
   "losses": 11,
   "pointsWon": 323,
   "totalPointsAgainst": 350,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 7,
   "genderLosses": 11,
   "clutchWins": 4,
   "clutchLosses": 5,
   "winPct": 38.9,
   "diff": -27,
   "ppg": 17.9,
   "leagueRank": 61,
   "rating": -1.4,
   "ratingGames": 18,
   "confidence": 64,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0.3,
   "playerId": "7fbaae89-bf6e-441a-b713-9b1db817dc5c",
   "ratingStart": -0.2
  },
  {
   "name": "Jeannine Calhoun",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 5,
   "losses": 8,
   "pointsWon": 241,
   "totalPointsAgainst": 239,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 4,
   "winPct": 38.5,
   "diff": 2,
   "ppg": 18.5,
   "leagueRank": 51,
   "rating": 1.1,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.5,
   "playerId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc",
   "ratingStart": 0.2
  },
  {
   "name": "Jennifer Kinkel",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 4,
   "losses": 7,
   "pointsWon": 198,
   "totalPointsAgainst": 213,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 7,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 36.4,
   "diff": -15,
   "ppg": 18,
   "leagueRank": 62,
   "rating": -1.6,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": 0.7,
   "playerId": "0dace2fb-e133-4556-9d90-288c0f41805a",
   "ratingStart": -2.1
  },
  {
   "name": "Alyssa Krenek",
   "gender": "Female",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 265,
   "totalPointsAgainst": 266,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 9,
   "clutchWins": 1,
   "clutchLosses": 5,
   "winPct": 35.7,
   "diff": -1,
   "ppg": 18.9,
   "leagueRank": 53,
   "rating": 1.2,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.5,
   "playerId": "7a8e232f-7cb0-409f-ab0a-75c274ad2727",
   "ratingStart": 1.1
  },
  {
   "name": "Christine Ziegler",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 14,
   "wins": 5,
   "losses": 9,
   "pointsWon": 242,
   "totalPointsAgainst": 267,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 9,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 35.7,
   "diff": -25,
   "ppg": 17.3,
   "leagueRank": 67,
   "rating": -2,
   "ratingGames": 14,
   "confidence": 57,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.3,
   "playerId": "63946930-2dca-489e-8158-028722c045f5",
   "ratingStart": -1.2
  },
  {
   "name": "Helen Goh",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 115,
   "totalPointsAgainst": 119,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 33.3,
   "diff": -4,
   "ppg": 19.2,
   "leagueRank": 65,
   "rating": -3.5,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -1.8,
   "playerId": "45230dff-64e7-49b9-b211-595fad5c3e40",
   "ratingStart": -3.3
  },
  {
   "name": "Raffaella Pernice",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 3,
   "wins": 1,
   "losses": 2,
   "pointsWon": 51,
   "totalPointsAgainst": 57,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -6,
   "ppg": 17,
   "leagueRank": 90,
   "rating": -1,
   "ratingGames": 3,
   "confidence": 24,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -0.7,
   "playerId": "f886bdf8-6b28-4b31-9587-fe6d2e9aea4a",
   "ratingStart": -0.2
  },
  {
   "name": "Nicci Galioto",
   "gender": "Female",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 9,
   "wins": 3,
   "losses": 6,
   "pointsWon": 158,
   "totalPointsAgainst": 169,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 33.3,
   "diff": -11,
   "ppg": 17.6,
   "leagueRank": 64,
   "rating": -0.7,
   "ratingGames": 9,
   "confidence": 45,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.1,
   "playerId": "13c4d5cf-50d3-4156-95a0-aa4c45c19e20",
   "ratingStart": -0.5
  },
  {
   "name": "Betsy Hansbury",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 94,
   "totalPointsAgainst": 109,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -15,
   "ppg": 15.7,
   "leagueRank": 69,
   "rating": -0.7,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": -1.8,
   "strengthOfOpponents": -0.3,
   "playerId": "708f285b-0855-47a2-a8b4-9c1459f65781",
   "ratingStart": -0.3
  },
  {
   "name": "Adele Hackney",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 4,
   "losses": 9,
   "pointsWon": 239,
   "totalPointsAgainst": 257,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 9,
   "clutchWins": 2,
   "clutchLosses": 5,
   "winPct": 30.8,
   "diff": -18,
   "ppg": 18.4,
   "leagueRank": 66,
   "rating": -1.1,
   "ratingGames": 13,
   "confidence": 54,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.3,
   "playerId": "c1e41980-e98d-4208-aa10-dc04e407cf8f",
   "ratingStart": -0.4
  },
  {
   "name": "Vy Conghuyen",
   "gender": "Female",
   "team": "Ballers Philly",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 123,
   "totalPointsAgainst": 133,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 28.6,
   "diff": -10,
   "ppg": 17.6,
   "leagueRank": 74,
   "rating": -2.6,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -1.1,
   "strengthOfOpponents": -1.5,
   "playerId": "eada38ef-6a83-46be-bd30-0293173fe5ed",
   "ratingStart": -2
  },
  {
   "name": "Karen Kelly",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 18,
   "wins": 5,
   "losses": 13,
   "pointsWon": 310,
   "totalPointsAgainst": 359,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 13,
   "clutchWins": 3,
   "clutchLosses": 3,
   "winPct": 27.8,
   "diff": -49,
   "ppg": 17.2,
   "leagueRank": 72,
   "rating": -1.6,
   "ratingGames": 18,
   "confidence": 64,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 0.5,
   "playerId": "07767191-9167-4314-973d-3798ae6265a9",
   "ratingStart": -0.3
  },
  {
   "name": "Alexa Portaro",
   "gender": "Female",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 3,
   "losses": 8,
   "pointsWon": 202,
   "totalPointsAgainst": 221,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 27.3,
   "diff": -19,
   "ppg": 18.4,
   "leagueRank": 68,
   "rating": -1.5,
   "ratingGames": 11,
   "confidence": 52,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 0.1,
   "playerId": "d644942e-27c4-4785-ae52-0d5714545ee8",
   "ratingStart": -0.8
  },
  {
   "name": "Lori Wild",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 11,
   "wins": 3,
   "losses": 8,
   "pointsWon": 195,
   "totalPointsAgainst": 216,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 27.3,
   "diff": -21,
   "ppg": 17.7,
   "leagueRank": 70,
   "rating": -2.7,
   "ratingGames": 11,
   "confidence": 49,
   "strengthOfPartners": -1,
   "strengthOfOpponents": -1.2,
   "playerId": "b1066a81-7537-4512-939d-5acbf11ef9aa",
   "ratingStart": -1.6
  },
  {
   "name": "Jodi De Waal",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 3,
   "losses": 8,
   "pointsWon": 184,
   "totalPointsAgainst": 214,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 8,
   "clutchWins": 1,
   "clutchLosses": 3,
   "winPct": 27.3,
   "diff": -30,
   "ppg": 16.7,
   "leagueRank": 75,
   "rating": -3.8,
   "ratingGames": 11,
   "confidence": 49,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": -1.8,
   "playerId": "029d9ce1-1951-4439-8ec5-4792ecf1e957",
   "ratingStart": -1.6
  },
  {
   "name": "Ina Shuaipi",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 11,
   "wins": 3,
   "losses": 8,
   "pointsWon": 186,
   "totalPointsAgainst": 224,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 27.3,
   "diff": -38,
   "ppg": 16.9,
   "leagueRank": 73,
   "rating": -1.1,
   "ratingGames": 11,
   "confidence": 50,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.6,
   "playerId": "261fdcb3-6c64-4111-ab1b-92c21d2863bd",
   "ratingStart": 0.5
  },
  {
   "name": "Jessica Wormeck",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 15,
   "wins": 4,
   "losses": 11,
   "pointsWon": 241,
   "totalPointsAgainst": 291,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 11,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 26.7,
   "diff": -50,
   "ppg": 16.1,
   "leagueRank": 83,
   "rating": -3.1,
   "ratingGames": 15,
   "confidence": 59,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.8,
   "playerId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9",
   "ratingStart": -0.9
  },
  {
   "name": "Genifer Lefkowitz",
   "gender": "Female",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 3,
   "losses": 9,
   "pointsWon": 193,
   "totalPointsAgainst": 232,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 25,
   "diff": -39,
   "ppg": 16.1,
   "leagueRank": 79,
   "rating": -1.1,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 1,
   "playerId": "b93c7239-a974-467a-991e-b49159902fcf",
   "ratingStart": 0
  },
  {
   "name": "Margo Langer",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 3,
   "losses": 9,
   "pointsWon": 203,
   "totalPointsAgainst": 246,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 3,
   "clutchLosses": 4,
   "winPct": 25,
   "diff": -43,
   "ppg": 16.9,
   "leagueRank": 81,
   "rating": -3.2,
   "ratingGames": 12,
   "confidence": 53,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": -0.1,
   "playerId": "0ac4f132-2c5c-4a1b-92a6-350f1952aa75",
   "ratingStart": -2.2
  },
  {
   "name": "Whitney Situ",
   "gender": "Female",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 12,
   "wins": 3,
   "losses": 9,
   "pointsWon": 196,
   "totalPointsAgainst": 241,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 9,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 25,
   "diff": -45,
   "ppg": 16.3,
   "leagueRank": 78,
   "rating": -0.5,
   "ratingGames": 12,
   "confidence": 54,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.9,
   "playerId": "35d708f3-cc15-44a3-9195-60137e836e26",
   "ratingStart": 1
  },
  {
   "name": "Maureen Dazzo",
   "gender": "Female",
   "team": "Flemington",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 13,
   "wins": 3,
   "losses": 10,
   "pointsWon": 223,
   "totalPointsAgainst": 264,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 10,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 23.1,
   "diff": -41,
   "ppg": 17.2,
   "leagueRank": 80,
   "rating": -2.6,
   "ratingGames": 13,
   "confidence": 55,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": -0.3,
   "playerId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "ratingStart": -0.8
  },
  {
   "name": "Jacqueline Ho",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 1,
   "losses": 4,
   "pointsWon": 83,
   "totalPointsAgainst": 103,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 20,
   "diff": -20,
   "ppg": 16.6,
   "leagueRank": 76,
   "rating": -1.6,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": -1.5,
   "strengthOfOpponents": -0.1,
   "playerId": "7317ce16-29ce-4976-ae0f-e8af7440ec7b",
   "ratingStart": -1
  },
  {
   "name": "Missy Fox Decker",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 2,
   "losses": 8,
   "pointsWon": 166,
   "totalPointsAgainst": 197,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 8,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 20,
   "diff": -31,
   "ppg": 16.6,
   "leagueRank": 77,
   "rating": 0,
   "ratingGames": 10,
   "confidence": 48,
   "strengthOfPartners": -2.2,
   "strengthOfOpponents": 0.1,
   "playerId": "dd2bf155-cdc2-480c-9978-f3dbe796d749",
   "ratingStart": 1
  },
  {
   "name": "Sheila Ash",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 10,
   "wins": 2,
   "losses": 8,
   "pointsWon": 160,
   "totalPointsAgainst": 206,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 8,
   "clutchWins": 2,
   "clutchLosses": 2,
   "winPct": 20,
   "diff": -46,
   "ppg": 16,
   "leagueRank": 85,
   "rating": -2.4,
   "ratingGames": 10,
   "confidence": 49,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 0,
   "playerId": "6997697d-b140-481f-a35f-d16f9712674f",
   "ratingStart": 0
  },
  {
   "name": "Sherri Falsetti",
   "gender": "Female",
   "team": "Flemington",
   "matches": 3,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 20,
   "wins": 4,
   "losses": 16,
   "pointsWon": 333,
   "totalPointsAgainst": 400,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 16,
   "clutchWins": 1,
   "clutchLosses": 5,
   "winPct": 20,
   "diff": -67,
   "ppg": 16.7,
   "leagueRank": 84,
   "rating": -1.7,
   "ratingGames": 20,
   "confidence": 67,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.3,
   "playerId": "57f76666-8731-4408-9e83-fbab3d007fae",
   "ratingStart": 1
  },
  {
   "name": "Virginia Kenny",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 88,
   "totalPointsAgainst": 114,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 16.7,
   "diff": -26,
   "ppg": 14.7,
   "leagueRank": 87,
   "rating": -1.6,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0.6,
   "playerId": "92deb15a-86c4-4f82-8e0e-d95f7bb6cb68",
   "ratingStart": -0.4
  },
  {
   "name": "Jessica Leggett",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 121,
   "totalPointsAgainst": 143,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 14.3,
   "diff": -22,
   "ppg": 17.3,
   "leagueRank": 82,
   "rating": 0.4,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 1.6,
   "playerId": "bbfc0925-e607-497d-917e-aa193137f0d7",
   "ratingStart": 1.3
  },
  {
   "name": "Amy Wondrack",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 111,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 14.3,
   "diff": -34,
   "ppg": 15.9,
   "leagueRank": 86,
   "rating": -1.1,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": -1.2,
   "strengthOfOpponents": 0.6,
   "playerId": "fa858fcb-0eed-4ab9-94ea-efec4132e791",
   "ratingStart": 0.1
  },
  {
   "name": "Laura Govan",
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
   "leagueRank": 98,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "110b981a-77ae-42b0-8200-4e30e9ce157a"
  },
  {
   "name": "Christina Vuong",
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
   "leagueRank": 108,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "1c8ac03f-c618-46c4-bed2-c8391c4e1028"
  },
  {
   "name": "Jennifer Kasnadi",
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
   "leagueRank": 100,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "43e3e482-aa27-49c2-a18f-59a7abdbc7ba"
  },
  {
   "name": "Aurelle Genzlinger",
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
   "leagueRank": 97,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "6ecbb5ab-31f0-4238-a336-c384778fa3a7"
  },
  {
   "name": "Claire Nguyen",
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
   "leagueRank": 105,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "82fdcfb0-fd11-4b4c-a12f-65bfe77ebde3"
  },
  {
   "name": "Abby Zhang",
   "gender": "Female",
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
   "leagueRank": 109,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "98abb8c4-ac0b-4c10-b711-3c4a188429a2"
  },
  {
   "name": "Patricia Kavanaugh",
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
   "leagueRank": 101,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "9e2b45ad-e99b-4786-915c-d89e1d1bfee2"
  },
  {
   "name": "Andie Chao",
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
   "leagueRank": 94,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "d070507f-0cb9-4a5f-a138-7e7e962e3c9a"
  },
  {
   "name": "Pam Mcdannell",
   "gender": "Female",
   "team": "Picklr Newtown",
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
   "playerId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "name": "Quynh Nguyen",
   "gender": "Female",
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
   "leagueRank": 106,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "4b57327b-cf8c-41d3-8b29-6884a8d927f1"
  },
  {
   "name": "Holli Lish",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 0,
   "losses": 5,
   "pointsWon": 74,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -31,
   "ppg": 14.8,
   "leagueRank": 88,
   "rating": -3.1,
   "ratingGames": 5,
   "confidence": 34,
   "strengthOfPartners": -2,
   "strengthOfOpponents": -1.1,
   "playerId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "ratingStart": -0.9
  },
  {
   "name": "Alina Allakhveranova",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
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
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -37,
   "ppg": 14.8,
   "leagueRank": 91,
   "rating": -1.5,
   "ratingGames": 6,
   "confidence": 38,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 1.5,
   "playerId": "bbf13d1a-5393-4549-9d15-c5d2975f3e55",
   "ratingStart": -0.2
  },
  {
   "name": "Samantha Calcutta",
   "gender": "Female",
   "team": "Premiere",
   "matches": 2,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 9,
   "wins": 0,
   "losses": 9,
   "pointsWon": 124,
   "totalPointsAgainst": 189,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 9,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 0,
   "diff": -65,
   "ppg": 13.8,
   "leagueRank": 89,
   "rating": -2.8,
   "ratingGames": 9,
   "confidence": 49,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 1.1,
   "playerId": "ef8658d8-6728-491e-8ecc-e20f7ef586d5",
   "ratingStart": -0.1
  }
 ],
 "teams": [
  {
   "name": "Montville",
   "w": 3,
   "l": 0,
   "pf": 1912,
   "pa": 1698,
   "gw": 66,
   "gl": 30,
   "diff": 214,
   "gameDiff": 36,
   "power": 1.3,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North / South",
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
     66,
     30
    ]
   }
  },
  {
   "name": "Ballers Philly",
   "w": 1,
   "l": 0,
   "pf": 651,
   "pa": 549,
   "gw": 24,
   "gl": 8,
   "diff": 102,
   "gameDiff": 16,
   "power": -0.2,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "South",
   "podName": "North / South",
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
     8
    ]
   }
  },
  {
   "name": "Dill Dinkers Hatboro",
   "w": 1,
   "l": 1,
   "pf": 1228,
   "pa": 1228,
   "gw": 31,
   "gl": 33,
   "diff": 0,
   "gameDiff": -2,
   "power": 0.5,
   "powerRank": 1,
   "pod": 1,
   "reportedPod": "South",
   "podName": "North / South",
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
     31,
     33
    ]
   }
  },
  {
   "name": "Premiere",
   "w": 1,
   "l": 1,
   "pf": 1153,
   "pa": 1215,
   "gw": 26,
   "gl": 38,
   "diff": -62,
   "gameDiff": -12,
   "power": 0.1,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North / South",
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
     38
    ]
   }
  },
  {
   "name": "Picklr Newtown",
   "w": 1,
   "l": 1,
   "pf": 1148,
   "pa": 1264,
   "gw": 25,
   "gl": 39,
   "diff": -116,
   "gameDiff": -14,
   "power": -1,
   "powerRank": 3,
   "pod": 1,
   "reportedPod": "South",
   "podName": "North / South",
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
   "name": "Pickleball Kingdom Tinton Falls",
   "w": 1,
   "l": 2,
   "pf": 1801,
   "pa": 1838,
   "gw": 47,
   "gl": 49,
   "diff": -37,
   "gameDiff": -2,
   "power": 0.3,
   "powerRank": 2,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North / South",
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
     47,
     49
    ]
   }
  },
  {
   "name": "Flemington",
   "w": 0,
   "l": 3,
   "pf": 1771,
   "pa": 1872,
   "gw": 37,
   "gl": 59,
   "diff": -101,
   "gameDiff": -22,
   "power": -0.4,
   "powerRank": 4,
   "pod": 1,
   "reportedPod": "North",
   "podName": "North / South",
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
     59
    ]
   }
  }
 ],
 "duos": [
  {
   "a": "Gabriella Pernice",
   "b": "Christina Schulz",
   "team": "Premiere",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 2.6,
   "avgActual": 8,
   "avgExpected": 2.8,
   "aId": "494a4911-1fdd-4d1f-b8e4-3f60f0d9afc7",
   "bId": "e5286531-2721-41b9-b79b-c5476d7fb1cb"
  },
  {
   "a": "Lisa Viola",
   "b": "Elizabeth Biehl",
   "team": "Flemington",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 2.2,
   "avgActual": 6.7,
   "avgExpected": 1.6,
   "aId": "643d57f1-e4de-431d-b486-01fcc266501f",
   "bId": "a10029d9-c75f-4a33-98cd-6173faa99ddc"
  },
  {
   "a": "Sally Webb",
   "b": "Susan Belanger",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.8,
   "avgActual": 3.7,
   "avgExpected": -0.6,
   "aId": "3f572d6d-ebf9-407f-a3e0-999a7b995802",
   "bId": "864e4dd6-eb0d-46bf-9f15-5a9848251509"
  },
  {
   "a": "Karen Kelly",
   "b": "Zyanya Flores",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 1.8,
   "avgActual": 2,
   "avgExpected": -2.2,
   "aId": "07767191-9167-4314-973d-3798ae6265a9",
   "bId": "148bddd6-0d6a-468a-903d-84ba2da82239"
  },
  {
   "a": "Vanessa Tortorice",
   "b": "Shanasia Bagnol",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 4,
   "l": 0,
   "synergy": 1.5,
   "avgActual": 3.5,
   "avgExpected": 0.4,
   "aId": "818811e5-0eb6-4611-8ac3-f65c10316305",
   "bId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07"
  },
  {
   "a": "Vanessa Rhoades",
   "b": "Adele Hackney",
   "team": "Dill Dinkers Hatboro",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 1.4,
   "avgActual": 0.8,
   "avgExpected": -2,
   "aId": "2d00c1a4-78ae-4fe3-9192-2622842e354d",
   "bId": "c1e41980-e98d-4208-aa10-dc04e407cf8f"
  },
  {
   "a": "Carmina Lasam",
   "b": "Maritoni Agatep",
   "team": "Montville",
   "n": 5,
   "w": 5,
   "l": 0,
   "synergy": 1.4,
   "avgActual": 7,
   "avgExpected": 4.5,
   "aId": "c7d6417a-1519-48bd-831a-58e1714d70a9",
   "bId": "cb9b7db4-1854-4aba-93bd-2fc96f563e6c"
  },
  {
   "a": "Susan M Fett",
   "b": "Vilayvanh Sysounthone",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.3,
   "avgActual": 6,
   "avgExpected": 3.1,
   "aId": "91857142-d537-4b98-bbc2-481129371949",
   "bId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b"
  },
  {
   "a": "Dina Perrella",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 1.3,
   "avgActual": 3.7,
   "avgExpected": 0.6,
   "aId": "4c4297a1-6537-482c-aeee-beb3aa5c3eb1",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Addy Aquino",
   "b": "Maritoni Agatep",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 1.2,
   "avgActual": 5.5,
   "avgExpected": 3.2,
   "aId": "1f688eb7-dd8a-4b49-a2a5-98cac5782835",
   "bId": "cb9b7db4-1854-4aba-93bd-2fc96f563e6c"
  },
  {
   "a": "Nicci Galioto",
   "b": "Savannah Kwan",
   "team": "Premiere",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 1.1,
   "avgActual": 2.8,
   "avgExpected": 0.6,
   "aId": "13c4d5cf-50d3-4156-95a0-aa4c45c19e20",
   "bId": "723a730c-06c9-4a53-9275-53e2f98cce6f"
  },
  {
   "a": "Christina Schulz",
   "b": "Lian Odonnell",
   "team": "Premiere",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.9,
   "avgActual": 4.3,
   "avgExpected": 2.2,
   "aId": "e5286531-2721-41b9-b79b-c5476d7fb1cb",
   "bId": "f74b8c41-058d-42b1-9e6b-a67cd0b65e91"
  },
  {
   "a": "Jeannine Calhoun",
   "b": "Mary Brashier",
   "team": "Flemington",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.9,
   "avgActual": 4,
   "avgExpected": 1.9,
   "aId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc",
   "bId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45"
  },
  {
   "a": "Whitney Situ",
   "b": "Savannah Kwan",
   "team": "Premiere",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": 0.8,
   "avgActual": 0.3,
   "avgExpected": -1.4,
   "aId": "35d708f3-cc15-44a3-9195-60137e836e26",
   "bId": "723a730c-06c9-4a53-9275-53e2f98cce6f"
  },
  {
   "a": "Maureen Dazzo",
   "b": "Tammy Dragon",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.7,
   "avgActual": -0.3,
   "avgExpected": -2.1,
   "aId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Christine Ziegler",
   "b": "Tammy Dragon",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.7,
   "avgActual": 0,
   "avgExpected": -1.7,
   "aId": "63946930-2dca-489e-8158-028722c045f5",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Lisa Viola",
   "b": "Mary Brashier",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.7,
   "avgActual": 3,
   "avgExpected": 1.4,
   "aId": "643d57f1-e4de-431d-b486-01fcc266501f",
   "bId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45"
  },
  {
   "a": "Jennifer Kinkel",
   "b": "Jennifer Minehan",
   "team": "Dill Dinkers Hatboro",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.7,
   "avgActual": 0,
   "avgExpected": -1.6,
   "aId": "0dace2fb-e133-4556-9d90-288c0f41805a",
   "bId": "e379e47b-dcde-4adb-8cc6-76e5660c457e"
  },
  {
   "a": "Sarah Law",
   "b": "Maritoni Agatep",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.5,
   "avgActual": 5.7,
   "avgExpected": 4.5,
   "aId": "b0666637-423b-42ed-b2a4-02a6d12164c2",
   "bId": "cb9b7db4-1854-4aba-93bd-2fc96f563e6c"
  },
  {
   "a": "Sherri Falsetti",
   "b": "Sarah Stangota",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.4,
   "avgActual": -1.7,
   "avgExpected": -2.7,
   "aId": "57f76666-8731-4408-9e83-fbab3d007fae",
   "bId": "80fbbb8f-8f4d-4a6f-bc08-925f29df32ea"
  },
  {
   "a": "Susan Belanger",
   "b": "Cj Pineda",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 3,
   "l": 0,
   "synergy": 0.3,
   "avgActual": 4.3,
   "avgExpected": 3.7,
   "aId": "864e4dd6-eb0d-46bf-9f15-5a9848251509",
   "bId": "ac5e76e4-8200-438e-b915-ee397f9af45c"
  },
  {
   "a": "Genifer Lefkowitz",
   "b": "Christina Schulz",
   "team": "Premiere",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.3,
   "avgActual": 1.7,
   "avgExpected": 1,
   "aId": "b93c7239-a974-467a-991e-b49159902fcf",
   "bId": "e5286531-2721-41b9-b79b-c5476d7fb1cb"
  },
  {
   "a": "Zyanya Flores",
   "b": "Heidi Lipton",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.3,
   "avgActual": -0.7,
   "avgExpected": -1.4,
   "aId": "148bddd6-0d6a-468a-903d-84ba2da82239",
   "bId": "7fbaae89-bf6e-441a-b713-9b1db817dc5c"
  },
  {
   "a": "Lisa Viola",
   "b": "Jessica Wormeck",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.2,
   "avgActual": 0.3,
   "avgExpected": -0.1,
   "aId": "643d57f1-e4de-431d-b486-01fcc266501f",
   "bId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9"
  },
  {
   "a": "Alyssa Krenek",
   "b": "Alexa Portaro",
   "team": "Premiere",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0.2,
   "avgActual": -0.2,
   "avgExpected": -0.5,
   "aId": "7a8e232f-7cb0-409f-ab0a-75c274ad2727",
   "bId": "d644942e-27c4-4785-ae52-0d5714545ee8"
  },
  {
   "a": "Sherri Falsetti",
   "b": "Lisa Viola",
   "team": "Flemington",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": 0.1,
   "avgActual": 1.3,
   "avgExpected": 1.2,
   "aId": "57f76666-8731-4408-9e83-fbab3d007fae",
   "bId": "643d57f1-e4de-431d-b486-01fcc266501f"
  },
  {
   "a": "Ina Shuaipi",
   "b": "Esha Gajjar",
   "team": "Picklr Newtown",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": 0.1,
   "avgActual": -3.7,
   "avgExpected": -4,
   "aId": "261fdcb3-6c64-4111-ab1b-92c21d2863bd",
   "bId": "947cf956-08c0-44d2-9bae-2458fd24c9d0"
  },
  {
   "a": "Mary Brashier",
   "b": "Tammy Dragon",
   "team": "Flemington",
   "n": 6,
   "w": 4,
   "l": 2,
   "synergy": 0,
   "avgActual": 1.3,
   "avgExpected": 1.3,
   "aId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45",
   "bId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f"
  },
  {
   "a": "Dina Perrella",
   "b": "Maritoni Agatep",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": 0,
   "avgActual": 3,
   "avgExpected": 3,
   "aId": "4c4297a1-6537-482c-aeee-beb3aa5c3eb1",
   "bId": "cb9b7db4-1854-4aba-93bd-2fc96f563e6c"
  },
  {
   "a": "Margo Langer",
   "b": "Jeannine Calhoun",
   "team": "Flemington",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": 0,
   "avgActual": -2.2,
   "avgExpected": -2.2,
   "aId": "0ac4f132-2c5c-4a1b-92a6-350f1952aa75",
   "bId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc"
  },
  {
   "a": "Ronnie Kostak",
   "b": "Bing Leng",
   "team": "Montville",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.1,
   "avgActual": -0.7,
   "avgExpected": -0.3,
   "aId": "1a34ae87-9a09-4766-bdeb-dc8638846f24",
   "bId": "9334d28c-6aab-4669-9297-799876b8ca16"
  },
  {
   "a": "Gabriella Pernice",
   "b": "Alexa Portaro",
   "team": "Premiere",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.1,
   "avgActual": -0.3,
   "avgExpected": 0,
   "aId": "494a4911-1fdd-4d1f-b8e4-3f60f0d9afc7",
   "bId": "d644942e-27c4-4785-ae52-0d5714545ee8"
  },
  {
   "a": "Dina Perrella",
   "b": "Carmina Lasam",
   "team": "Montville",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -0.1,
   "avgActual": 1.8,
   "avgExpected": 1.9,
   "aId": "4c4297a1-6537-482c-aeee-beb3aa5c3eb1",
   "bId": "c7d6417a-1519-48bd-831a-58e1714d70a9"
  },
  {
   "a": "Carmina Lasam",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.1,
   "avgActual": -0.7,
   "avgExpected": -0.4,
   "aId": "c7d6417a-1519-48bd-831a-58e1714d70a9",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Maureen Dazzo",
   "b": "Mary Brashier",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.2,
   "avgActual": -1.7,
   "avgExpected": -1.3,
   "aId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "bId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45"
  },
  {
   "a": "Susan M Fett",
   "b": "Jess Cox",
   "team": "Montville",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.2,
   "avgActual": -1.3,
   "avgExpected": -0.8,
   "aId": "91857142-d537-4b98-bbc2-481129371949",
   "bId": "e8a46252-99c1-405e-857c-d52d9550717a"
  },
  {
   "a": "Dina Perrella",
   "b": "Bing Leng",
   "team": "Montville",
   "n": 3,
   "w": 2,
   "l": 1,
   "synergy": -0.3,
   "avgActual": 1.3,
   "avgExpected": 2,
   "aId": "4c4297a1-6537-482c-aeee-beb3aa5c3eb1",
   "bId": "9334d28c-6aab-4669-9297-799876b8ca16"
  },
  {
   "a": "Addy Aquino",
   "b": "Susan M Fett",
   "team": "Montville",
   "n": 4,
   "w": 3,
   "l": 1,
   "synergy": -0.3,
   "avgActual": 1,
   "avgExpected": 1.7,
   "aId": "1f688eb7-dd8a-4b49-a2a5-98cac5782835",
   "bId": "91857142-d537-4b98-bbc2-481129371949"
  },
  {
   "a": "Sarah Stangota",
   "b": "Jessica Wormeck",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.5,
   "avgActual": -2,
   "avgExpected": -0.8,
   "aId": "80fbbb8f-8f4d-4a6f-bc08-925f29df32ea",
   "bId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9"
  },
  {
   "a": "Sherri Falsetti",
   "b": "Jessica Wormeck",
   "team": "Flemington",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -5,
   "avgExpected": -3.5,
   "aId": "57f76666-8731-4408-9e83-fbab3d007fae",
   "bId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9"
  },
  {
   "a": "Vanessa Tortorice",
   "b": "Susan Belanger",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -1.7,
   "avgExpected": -0.1,
   "aId": "818811e5-0eb6-4611-8ac3-f65c10316305",
   "bId": "864e4dd6-eb0d-46bf-9f15-5a9848251509"
  },
  {
   "a": "Karen Kelly",
   "b": "Susan Belanger",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -0.7,
   "avgActual": -3.7,
   "avgExpected": -2.1,
   "aId": "07767191-9167-4314-973d-3798ae6265a9",
   "bId": "864e4dd6-eb0d-46bf-9f15-5a9848251509"
  },
  {
   "a": "Virginie Boutin",
   "b": "Lori Wild",
   "team": "Picklr Newtown",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -0.8,
   "avgActual": -2,
   "avgExpected": -0.5,
   "aId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf",
   "bId": "b1066a81-7537-4512-939d-5acbf11ef9aa"
  },
  {
   "a": "Sarah Stangota",
   "b": "Elizabeth Biehl",
   "team": "Flemington",
   "n": 6,
   "w": 3,
   "l": 3,
   "synergy": -0.8,
   "avgActual": -1.5,
   "avgExpected": -0.1,
   "aId": "80fbbb8f-8f4d-4a6f-bc08-925f29df32ea",
   "bId": "a10029d9-c75f-4a33-98cd-6173faa99ddc"
  },
  {
   "a": "Sherri Falsetti",
   "b": "Mary Brashier",
   "team": "Flemington",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -0.9,
   "avgActual": -5,
   "avgExpected": -2.8,
   "aId": "57f76666-8731-4408-9e83-fbab3d007fae",
   "bId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45"
  },
  {
   "a": "Addy Aquino",
   "b": "Carmina Lasam",
   "team": "Montville",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1,
   "avgActual": 0,
   "avgExpected": 2,
   "aId": "1f688eb7-dd8a-4b49-a2a5-98cac5782835",
   "bId": "c7d6417a-1519-48bd-831a-58e1714d70a9"
  },
  {
   "a": "Karen Kelly",
   "b": "Sally Webb",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.1,
   "avgActual": -3.7,
   "avgExpected": -1.2,
   "aId": "07767191-9167-4314-973d-3798ae6265a9",
   "bId": "3f572d6d-ebf9-407f-a3e0-999a7b995802"
  },
  {
   "a": "Sally Webb",
   "b": "Shanasia Bagnol",
   "team": "Pickleball Kingdom Tinton Falls",
   "n": 4,
   "w": 1,
   "l": 3,
   "synergy": -1.1,
   "avgActual": -2.5,
   "avgExpected": -0.3,
   "aId": "3f572d6d-ebf9-407f-a3e0-999a7b995802",
   "bId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07"
  },
  {
   "a": "Sheila Ash",
   "b": "Missy Fox Decker",
   "team": "Picklr Newtown",
   "n": 4,
   "w": 0,
   "l": 4,
   "synergy": -1.2,
   "avgActual": -6.7,
   "avgExpected": -4.2,
   "aId": "6997697d-b140-481f-a35f-d16f9712674f",
   "bId": "dd2bf155-cdc2-480c-9978-f3dbe796d749"
  },
  {
   "a": "Addy Aquino",
   "b": "Sarah Law",
   "team": "Montville",
   "n": 4,
   "w": 2,
   "l": 2,
   "synergy": -1.3,
   "avgActual": -1.7,
   "avgExpected": 0.8,
   "aId": "1f688eb7-dd8a-4b49-a2a5-98cac5782835",
   "bId": "b0666637-423b-42ed-b2a4-02a6d12164c2"
  },
  {
   "a": "Vilayvanh Sysounthone",
   "b": "Janine Thompson",
   "team": "Montville",
   "n": 3,
   "w": 1,
   "l": 2,
   "synergy": -1.5,
   "avgActual": -1.3,
   "avgExpected": 2.3,
   "aId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b",
   "bId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae"
  },
  {
   "a": "Vanessa Rhoades",
   "b": "Jennifer Minehan",
   "team": "Dill Dinkers Hatboro",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -1.8,
   "avgActual": -6,
   "avgExpected": -1.9,
   "aId": "2d00c1a4-78ae-4fe3-9192-2622842e354d",
   "bId": "e379e47b-dcde-4adb-8cc6-76e5660c457e"
  },
  {
   "a": "Thania Padova",
   "b": "Adele Hackney",
   "team": "Dill Dinkers Hatboro",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -2.3,
   "avgActual": -6.3,
   "avgExpected": -0.9,
   "aId": "b8205aff-6aa6-4abc-886c-beb676c45c04",
   "bId": "c1e41980-e98d-4208-aa10-dc04e407cf8f"
  },
  {
   "a": "Christine Ziegler",
   "b": "Lisa Viola",
   "team": "Flemington",
   "n": 3,
   "w": 0,
   "l": 3,
   "synergy": -2.5,
   "avgActual": -6.7,
   "avgExpected": -0.9,
   "aId": "63946930-2dca-489e-8158-028722c045f5",
   "bId": "643d57f1-e4de-431d-b486-01fcc266501f"
  }
 ],
 "matches": [
  {
   "result": "home",
   "week": 1,
   "home": "Picklr Newtown",
   "away": "Flemington",
   "time": "2026-12-09T19:00:00",
   "complete": true,
   "homePoints": 599,
   "awayPoints": 613,
   "homeGW": 17,
   "awayGW": 15,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Esha Gajjar",
      "Andria Hinton"
     ],
     "a": [
      "Lisa Viola",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Krystal Johnson",
      "Carolyn Coonan"
     ],
     "a": [
      "Tammy Dragon",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lori Wild",
      "Virginie Boutin"
     ],
     "a": [
      "Jessica Wormeck",
      "Sarah Stangota"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Ina Shuaipi",
      "Rachel Mcgowan"
     ],
     "a": [
      "Elizabeth Biehl",
      "Sherri Falsetti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Esha Gajjar",
      "Andria Hinton"
     ],
     "a": [
      "Mary Brashier",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Krystal Johnson",
      "Carolyn Coonan"
     ],
     "a": [
      "Tammy Dragon",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Lori Wild",
      "Virginie Boutin"
     ],
     "a": [
      "Jessica Wormeck",
      "Sarah Stangota"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Rachel Mcgowan",
      "Missy Fox Decker"
     ],
     "a": [
      "Sherri Falsetti",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sheila Ash",
      "Carolyn Coonan"
     ],
     "a": [
      "Lisa Viola",
      "Sherri Falsetti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Ina Shuaipi",
      "Andria Hinton"
     ],
     "a": [
      "Mary Brashier",
      "Maureen Dazzo"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Virginie Boutin",
      "Krystal Johnson"
     ],
     "a": [
      "Elizabeth Biehl",
      "Sarah Stangota"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Rachel Mcgowan",
      "Missy Fox Decker"
     ],
     "a": [
      "Jessica Wormeck",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 30,
     "as": 28,
     "h": [
      "Esha Gajjar",
      "Ina Shuaipi"
     ],
     "a": [
      "Sherri Falsetti",
      "Lisa Viola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Missy Fox Decker",
      "Sheila Ash"
     ],
     "a": [
      "Tammy Dragon",
      "Mary Brashier"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Krystal Johnson",
      "Jodi De Waal"
     ],
     "a": [
      "Jessica Wormeck",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Rachel Mcgowan",
      "Holli Lish"
     ],
     "a": [
      "Sarah Stangota",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Missy Fox Decker",
      "Holli Lish"
     ],
     "a": [
      "Elizabeth Biehl",
      "Lisa Viola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Andria Hinton",
      "Carolyn Coonan"
     ],
     "a": [
      "Tammy Dragon",
      "Mary Brashier"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Rachel Mcgowan",
      "Lori Wild"
     ],
     "a": [
      "Sarah Stangota",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Krystal Johnson",
      "Jodi De Waal"
     ],
     "a": [
      "Maureen Dazzo",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Missy Fox Decker",
      "Sheila Ash"
     ],
     "a": [
      "Elizabeth Biehl",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Virginie Boutin",
      "Carolyn Coonan"
     ],
     "a": [
      "Maureen Dazzo",
      "Lisa Viola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Andria Hinton",
      "Ina Shuaipi"
     ],
     "a": [
      "Mary Brashier",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jodi De Waal",
      "Holli Lish"
     ],
     "a": [
      "Jessica Wormeck",
      "Sherri Falsetti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Andria Hinton",
      "Virginie Boutin"
     ],
     "a": [
      "Maureen Dazzo",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Esha Gajjar",
      "Krystal Johnson"
     ],
     "a": [
      "Mary Brashier",
      "Sherri Falsetti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lori Wild",
      "Jodi De Waal"
     ],
     "a": [
      "Sarah Stangota",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Sheila Ash",
      "Holli Lish"
     ],
     "a": [
      "Jessica Wormeck",
      "Lisa Viola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Lori Wild",
      "Esha Gajjar"
     ],
     "a": [
      "Elizabeth Biehl",
      "Christine Ziegler"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Ina Shuaipi",
      "Carolyn Coonan"
     ],
     "a": [
      "Mary Brashier",
      "Lisa Viola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Virginie Boutin",
      "Sheila Ash"
     ],
     "a": [
      "Tammy Dragon",
      "Sarah Stangota"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 27,
     "h": [
      "Jodi De Waal",
      "Holli Lish"
     ],
     "a": [
      "Maureen Dazzo",
      "Jessica Wormeck"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "home",
   "week": 1,
   "home": "Dill Dinkers Hatboro",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2026-12-09T19:30:00",
   "complete": true,
   "homePoints": 638,
   "awayPoints": 573,
   "homeGW": 21,
   "awayGW": 11,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jennifer Minehan",
      "Gabby Frieder"
     ],
     "a": [
      "Cj Pineda",
      "Vanessa Tortorice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Thania Padova",
      "Tatiana Gaban"
     ],
     "a": [
      "Susan Belanger",
      "Sally Webb"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Bronwen Henry",
      "Vanessa Rhoades"
     ],
     "a": [
      "Karen Kelly",
      "Amy Wondrack"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Jennifer Kinkel",
      "Marina Mounelasy"
     ],
     "a": [
      "Heidi Lipton",
      "Virginia Kenny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Adele Hackney",
      "Vanessa Rhoades"
     ],
     "a": [
      "Karen Kelly",
      "Sally Webb"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Gabby Frieder",
      "Jennifer Kinkel"
     ],
     "a": [
      "Susan Belanger",
      "Vanessa Tortorice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Marina Mounelasy",
      "Thania Padova"
     ],
     "a": [
      "Cj Pineda",
      "Heidi Lipton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Thanh Dang",
      "Bronwen Henry"
     ],
     "a": [
      "Virginia Kenny",
      "Amy Wondrack"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Thanh Dang",
      "Adele Hackney"
     ],
     "a": [
      "Susan Belanger",
      "Karen Kelly"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Tatiana Gaban",
      "Jennifer Minehan"
     ],
     "a": [
      "Vanessa Tortorice",
      "Amy Wondrack"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Gabby Frieder",
      "Marina Mounelasy"
     ],
     "a": [
      "Cj Pineda",
      "Zyanya Flores"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 10,
     "h": [
      "Bronwen Henry",
      "Thania Padova"
     ],
     "a": [
      "Virginia Kenny",
      "Sally Webb"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Tatiana Gaban",
      "Vanessa Rhoades"
     ],
     "a": [
      "Susan Belanger",
      "Zyanya Flores"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jennifer Kinkel",
      "Marina Mounelasy"
     ],
     "a": [
      "Vanessa Tortorice",
      "Sally Webb"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Bronwen Henry",
      "Jennifer Minehan"
     ],
     "a": [
      "Cj Pineda",
      "Heidi Lipton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Thanh Dang",
      "Adele Hackney"
     ],
     "a": [
      "Karen Kelly",
      "Virginia Kenny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Jennifer Minehan",
      "Adele Hackney"
     ],
     "a": [
      "Susan Belanger",
      "Karen Kelly"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Bronwen Henry",
      "Vanessa Rhoades"
     ],
     "a": [
      "Virginia Kenny",
      "Vanessa Tortorice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Thania Padova",
      "Marina Mounelasy"
     ],
     "a": [
      "Sally Webb",
      "Zyanya Flores"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Thanh Dang",
      "Gabby Frieder"
     ],
     "a": [
      "Heidi Lipton",
      "Amy Wondrack"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Gabby Frieder",
      "Jennifer Kinkel"
     ],
     "a": [
      "Susan Belanger",
      "Cj Pineda"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Tatiana Gaban",
      "Thania Padova"
     ],
     "a": [
      "Amy Wondrack",
      "Zyanya Flores"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Jennifer Minehan",
      "Bronwen Henry"
     ],
     "a": [
      "Heidi Lipton",
      "Sally Webb"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Vanessa Rhoades",
      "Thanh Dang"
     ],
     "a": [
      "Karen Kelly",
      "Vanessa Tortorice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Tatiana Gaban",
      "Marina Mounelasy"
     ],
     "a": [
      "Cj Pineda",
      "Virginia Kenny"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Jennifer Kinkel",
      "Jennifer Minehan"
     ],
     "a": [
      "Vanessa Tortorice",
      "Amy Wondrack"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Adele Hackney",
      "Vanessa Rhoades"
     ],
     "a": [
      "Susan Belanger",
      "Heidi Lipton"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Gabby Frieder",
      "Thania Padova"
     ],
     "a": [
      "Sally Webb",
      "Zyanya Flores"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Adele Hackney",
      "Thania Padova"
     ],
     "a": [
      "Karen Kelly",
      "Zyanya Flores"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Jennifer Minehan",
      "Vanessa Rhoades"
     ],
     "a": [
      "Cj Pineda",
      "Sally Webb"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Gabby Frieder",
      "Tatiana Gaban"
     ],
     "a": [
      "Heidi Lipton",
      "Amy Wondrack"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Thanh Dang",
      "Bronwen Henry"
     ],
     "a": [
      "Susan Belanger",
      "Vanessa Tortorice"
     ]
    }
   ],
   "subs": [
    "Marina Mounelasy",
    "Cj Pineda",
    "Thanh Dang"
   ]
  },
  {
   "result": "away",
   "week": 1,
   "home": "Premiere",
   "away": "Montville",
   "time": "2026-12-09T20:00:00",
   "complete": true,
   "homePoints": 543,
   "awayPoints": 640,
   "homeGW": 8,
   "awayGW": 24,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 21,
     "h": [
      "Lian Odonnell",
      "Christina Schulz"
     ],
     "a": [
      "Bing Leng",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Nicci Galioto",
      "Genifer Lefkowitz"
     ],
     "a": [
      "Sarah Law",
      "Maritoni Agatep"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Alexa Portaro",
      "Gabriella Pernice"
     ],
     "a": [
      "Carmina Lasam",
      "Addy Aquino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Whitney Situ",
      "Savannah Kwan"
     ],
     "a": [
      "Susan M Fett",
      "Vilayvanh Sysounthone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Alyssa Krenek",
      "Samantha Calcutta"
     ],
     "a": [
      "Bing Leng",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Lian Odonnell",
      "Genifer Lefkowitz"
     ],
     "a": [
      "Maritoni Agatep",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Gabriella Pernice",
      "Christina Schulz"
     ],
     "a": [
      "Dina Perrella",
      "Susan M Fett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Alexa Portaro",
      "Nicci Galioto"
     ],
     "a": [
      "Addy Aquino",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Christina Schulz",
      "Lian Odonnell"
     ],
     "a": [
      "Bing Leng",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Samantha Calcutta",
      "Savannah Kwan"
     ],
     "a": [
      "Maritoni Agatep",
      "Addy Aquino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Alyssa Krenek",
      "Gabriella Pernice"
     ],
     "a": [
      "Carmina Lasam",
      "Dina Perrella"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Genifer Lefkowitz",
      "Whitney Situ"
     ],
     "a": [
      "Sarah Law",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Genifer Lefkowitz",
      "Christina Schulz"
     ],
     "a": [
      "Bing Leng",
      "Maritoni Agatep"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Savannah Kwan",
      "Whitney Situ"
     ],
     "a": [
      "Ronnie Kostak",
      "Dina Perrella"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Lian Odonnell",
      "Nicci Galioto"
     ],
     "a": [
      "Sarah Law",
      "Addy Aquino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Alyssa Krenek",
      "Gabriella Pernice"
     ],
     "a": [
      "Susan M Fett",
      "Vilayvanh Sysounthone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lian Odonnell",
      "Genifer Lefkowitz"
     ],
     "a": [
      "Bing Leng",
      "Dina Perrella"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Samantha Calcutta",
      "Whitney Situ"
     ],
     "a": [
      "Sarah Law",
      "Ronnie Kostak"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Alyssa Krenek",
      "Alexa Portaro"
     ],
     "a": [
      "Carmina Lasam",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Savannah Kwan",
      "Nicci Galioto"
     ],
     "a": [
      "Susan M Fett",
      "Addy Aquino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Alyssa Krenek",
      "Alexa Portaro"
     ],
     "a": [
      "Sarah Law",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Gabriella Pernice",
      "Genifer Lefkowitz"
     ],
     "a": [
      "Maritoni Agatep",
      "Addy Aquino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Samantha Calcutta",
      "Savannah Kwan"
     ],
     "a": [
      "Carmina Lasam",
      "Susan M Fett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Whitney Situ",
      "Christina Schulz"
     ],
     "a": [
      "Janine Thompson",
      "Vilayvanh Sysounthone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Alexa Portaro",
      "Whitney Situ"
     ],
     "a": [
      "Jess Cox",
      "Dina Perrella"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Alyssa Krenek",
      "Lian Odonnell"
     ],
     "a": [
      "Maritoni Agatep",
      "Carmina Lasam"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Nicci Galioto",
      "Savannah Kwan"
     ],
     "a": [
      "Susan M Fett",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Gabriella Pernice",
      "Christina Schulz"
     ],
     "a": [
      "Sarah Law",
      "Addy Aquino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Lian Odonnell",
      "Alexa Portaro"
     ],
     "a": [
      "Carmina Lasam",
      "Addy Aquino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Alyssa Krenek",
      "Christina Schulz"
     ],
     "a": [
      "Jess Cox",
      "Susan M Fett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Genifer Lefkowitz",
      "Whitney Situ"
     ],
     "a": [
      "Dina Perrella",
      "Maritoni Agatep"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Samantha Calcutta",
      "Gabriella Pernice"
     ],
     "a": [
      "Janine Thompson",
      "Vilayvanh Sysounthone"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 2,
   "home": "Flemington",
   "away": "Premiere",
   "time": "2026-12-16T19:00:00",
   "complete": true,
   "homePoints": 575,
   "awayPoints": 610,
   "homeGW": 14,
   "awayGW": 18,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Lisa Viola",
      "Sherri Falsetti"
     ],
     "a": [
      "Alyssa Krenek",
      "Whitney Situ"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Elizabeth Biehl",
      "Margo Langer"
     ],
     "a": [
      "Christina Schulz",
      "Savannah Kwan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Mary Brashier",
      "Jeannine Calhoun"
     ],
     "a": [
      "Cristina Emerson",
      "Lian Odonnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Tammy Dragon",
      "Maureen Dazzo"
     ],
     "a": [
      "Gabriella Pernice",
      "Alexa Portaro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Lisa Viola",
      "Christine Ziegler"
     ],
     "a": [
      "Alyssa Krenek",
      "Genifer Lefkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Elizabeth Biehl",
      "Mary Brashier"
     ],
     "a": [
      "Cristina Emerson",
      "Samantha Calcutta"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Tammy Dragon",
      "Jeannine Calhoun"
     ],
     "a": [
      "Christina Schulz",
      "Gabriella Pernice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Sarah Stangota",
      "Maureen Dazzo"
     ],
     "a": [
      "Lian Odonnell",
      "Nicci Galioto"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Lisa Viola",
      "Margo Langer"
     ],
     "a": [
      "Savannah Kwan",
      "Whitney Situ"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Mary Brashier",
      "Maureen Dazzo"
     ],
     "a": [
      "Alyssa Krenek",
      "Alexa Portaro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sarah Stangota",
      "Sherri Falsetti"
     ],
     "a": [
      "Christina Schulz",
      "Gabriella Pernice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Tammy Dragon",
      "Christine Ziegler"
     ],
     "a": [
      "Lian Odonnell",
      "Raffaella Pernice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Maureen Dazzo",
      "Margo Langer"
     ],
     "a": [
      "Nicci Galioto",
      "Savannah Kwan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Mary Brashier",
      "Jeannine Calhoun"
     ],
     "a": [
      "Cristina Emerson",
      "Lian Odonnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Sarah Stangota",
      "Elizabeth Biehl"
     ],
     "a": [
      "Christina Schulz",
      "Genifer Lefkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Christine Ziegler",
      "Sherri Falsetti"
     ],
     "a": [
      "Gabriella Pernice",
      "Raffaella Pernice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Mary Brashier",
      "Sherri Falsetti"
     ],
     "a": [
      "Alyssa Krenek",
      "Cristina Emerson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 24,
     "h": [
      "Tammy Dragon",
      "Christine Ziegler"
     ],
     "a": [
      "Christina Schulz",
      "Lian Odonnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sarah Stangota",
      "Elizabeth Biehl"
     ],
     "a": [
      "Alexa Portaro",
      "Raffaella Pernice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 7,
     "h": [
      "Lisa Viola",
      "Jeannine Calhoun"
     ],
     "a": [
      "Samantha Calcutta",
      "Whitney Situ"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Elizabeth Biehl",
      "Maureen Dazzo"
     ],
     "a": [
      "Savannah Kwan",
      "Whitney Situ"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jeannine Calhoun",
      "Margo Langer"
     ],
     "a": [
      "Nicci Galioto",
      "Genifer Lefkowitz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Tammy Dragon",
      "Sherri Falsetti"
     ],
     "a": [
      "Cristina Emerson",
      "Gabriella Pernice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Lisa Viola",
      "Christine Ziegler"
     ],
     "a": [
      "Alyssa Krenek",
      "Alexa Portaro"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Lisa Viola",
      "Elizabeth Biehl"
     ],
     "a": [
      "Genifer Lefkowitz",
      "Christina Schulz"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 11,
     "as": 21,
     "h": [
      "Maureen Dazzo",
      "Margo Langer"
     ],
     "a": [
      "Nicci Galioto",
      "Savannah Kwan"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Sarah Stangota",
      "Sherri Falsetti"
     ],
     "a": [
      "Samantha Calcutta",
      "Gabriella Pernice"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Tammy Dragon",
      "Mary Brashier"
     ],
     "a": [
      "Alyssa Krenek",
      "Whitney Situ"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Mary Brashier",
      "Tammy Dragon"
     ],
     "a": [
      "Christina Schulz",
      "Cristina Emerson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Christine Ziegler",
      "Sherri Falsetti"
     ],
     "a": [
      "Alyssa Krenek",
      "Lian Odonnell"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Sarah Stangota",
      "Lisa Viola"
     ],
     "a": [
      "Genifer Lefkowitz",
      "Samantha Calcutta"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Jeannine Calhoun",
      "Margo Langer"
     ],
     "a": [
      "Gabriella Pernice",
      "Alexa Portaro"
     ]
    }
   ],
   "subs": []
  },
  {
   "result": "away",
   "week": 2,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Montville",
   "time": "2026-12-16T19:30:00",
   "complete": true,
   "homePoints": 565,
   "awayPoints": 617,
   "homeGW": 12,
   "awayGW": 20,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Zyanya Flores",
      "Alina Allakhveranova"
     ],
     "a": [
      "Sarah Law",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Sally Webb",
      "Shanasia Bagnol"
     ],
     "a": [
      "Maritoni Agatep",
      "Addy Aquino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Laura Casey",
      "Vanessa Tortorice"
     ],
     "a": [
      "Susan M Fett",
      "Cindy Walters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Heidi Lipton",
      "Anh Pham"
     ],
     "a": [
      "Carmina Lasam",
      "Jess Cox"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Sally Webb",
      "Anh Pham"
     ],
     "a": [
      "Sarah Law",
      "Addy Aquino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Shanasia Bagnol",
      "Heidi Lipton"
     ],
     "a": [
      "Jess Cox",
      "Cindy Walters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Karen Kelly",
      "Alina Allakhveranova"
     ],
     "a": [
      "Carmina Lasam",
      "Maritoni Agatep"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Zyanya Flores",
      "Susan Belanger"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Susan M Fett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Shanasia Bagnol",
      "Zyanya Flores"
     ],
     "a": [
      "Sarah Law",
      "Addy Aquino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Laura Casey",
      "Vanessa Tortorice"
     ],
     "a": [
      "Carmina Lasam",
      "Maritoni Agatep"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Karen Kelly",
      "Anh Pham"
     ],
     "a": [
      "Jess Cox",
      "Dina Perrella"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Susan Belanger",
      "Sally Webb"
     ],
     "a": [
      "Susan M Fett",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Shanasia Bagnol",
      "Vanessa Tortorice"
     ],
     "a": [
      "Jess Cox",
      "Susan M Fett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Sally Webb",
      "Anh Pham"
     ],
     "a": [
      "Maritoni Agatep",
      "Dina Perrella"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Zyanya Flores",
      "Heidi Lipton"
     ],
     "a": [
      "Cindy Walters",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Susan Belanger",
      "Alina Allakhveranova"
     ],
     "a": [
      "Addy Aquino",
      "Vilayvanh Sysounthone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Susan Belanger",
      "Sally Webb"
     ],
     "a": [
      "Maritoni Agatep",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Karen Kelly",
      "Vanessa Tortorice"
     ],
     "a": [
      "Dina Perrella",
      "Carmina Lasam"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Laura Casey",
      "Alina Allakhveranova"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Cindy Walters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Heidi Lipton",
      "Anh Pham"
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
      "Karen Kelly",
      "Sally Webb"
     ],
     "a": [
      "Carmina Lasam",
      "Addy Aquino"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Susan Belanger",
      "Alina Allakhveranova"
     ],
     "a": [
      "Maritoni Agatep",
      "Dina Perrella"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Shanasia Bagnol",
      "Zyanya Flores"
     ],
     "a": [
      "Jess Cox",
      "Susan M Fett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Heidi Lipton",
      "Laura Casey"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Karen Kelly",
      "Zyanya Flores"
     ],
     "a": [
      "Sarah Law",
      "Susan M Fett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Susan Belanger",
      "Anh Pham"
     ],
     "a": [
      "Addy Aquino",
      "Cindy Walters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Laura Casey",
      "Alina Allakhveranova"
     ],
     "a": [
      "Dina Perrella",
      "Carmina Lasam"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Vanessa Tortorice",
      "Shanasia Bagnol"
     ],
     "a": [
      "Jess Cox",
      "Vilayvanh Sysounthone"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Sally Webb",
      "Shanasia Bagnol"
     ],
     "a": [
      "Maritoni Agatep",
      "Sarah Law"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Heidi Lipton",
      "Vanessa Tortorice"
     ],
     "a": [
      "Dina Perrella",
      "Janine Thompson"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Susan Belanger",
      "Karen Kelly"
     ],
     "a": [
      "Vilayvanh Sysounthone",
      "Cindy Walters"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Anh Pham",
      "Laura Casey"
     ],
     "a": [
      "Addy Aquino",
      "Susan M Fett"
     ]
    }
   ],
   "subs": [
    "Shanasia Bagnol"
   ]
  },
  {
   "result": "away",
   "week": 2,
   "home": "Picklr Newtown",
   "away": "Ballers Philly",
   "time": "2026-12-16T19:30:00",
   "complete": true,
   "homePoints": 549,
   "awayPoints": 651,
   "homeGW": 8,
   "awayGW": 24,
   "games": [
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
      "Shania Bui",
      "Pamela Toy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Betsy Hansbury",
      "Carolyn Coonan"
     ],
     "a": [
      "Minjel Shah",
      "Alexandra Pond"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Jacqueline Ho",
      "Jodi De Waal"
     ],
     "a": [
      "Helen Goh",
      "Vy Conghuyen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Ina Shuaipi"
     ],
     "a": [
      "Jennifer Lynch",
      "Eileen Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Virginie Boutin",
      "Lori Wild"
     ],
     "a": [
      "Shania Bui",
      "Helen Goh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Jacqueline Ho",
      "Jodi De Waal"
     ],
     "a": [
      "Jennifer Lynch",
      "Minjel Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Rachel Mcgowan",
      "Sheila Ash"
     ],
     "a": [
      "Vy Conghuyen",
      "Pamela Toy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Ina Shuaipi"
     ],
     "a": [
      "Alexandra Pond",
      "Eileen Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Ina Shuaipi",
      "Rachel Mcgowan"
     ],
     "a": [
      "Shania Bui",
      "Vy Conghuyen"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Betsy Hansbury",
      "Carolyn Coonan"
     ],
     "a": [
      "Thuy Le",
      "Jennifer Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Missy Fox Decker",
      "Sheila Ash"
     ],
     "a": [
      "Lisa Dinh",
      "Alexandra Pond"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Virginie Boutin",
      "Esha Gajjar"
     ],
     "a": [
      "Eileen Zhang",
      "Pamela Toy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Rachel Mcgowan",
      "Jacqueline Ho"
     ],
     "a": [
      "Shania Bui",
      "Lisa Dinh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Missy Fox Decker",
      "Sheila Ash"
     ],
     "a": [
      "Thuy Le",
      "Minjel Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Esha Gajjar",
      "Lori Wild"
     ],
     "a": [
      "Vy Conghuyen",
      "Helen Goh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 23,
     "as": 25,
     "h": [
      "Ina Shuaipi",
      "Virginie Boutin"
     ],
     "a": [
      "Jennifer Lynch",
      "Alexandra Pond"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Esha Gajjar",
      "Rachel Mcgowan"
     ],
     "a": [
      "Shania Bui",
      "Helen Goh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 18,
     "as": 21,
     "h": [
      "Ina Shuaipi",
      "Carolyn Coonan"
     ],
     "a": [
      "Thuy Le",
      "Alexandra Pond"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 12,
     "as": 21,
     "h": [
      "Betsy Hansbury",
      "Lori Wild"
     ],
     "a": [
      "Lisa Dinh",
      "Eileen Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Missy Fox Decker",
      "Jodi De Waal"
     ],
     "a": [
      "Minjel Shah",
      "Pamela Toy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Missy Fox Decker",
      "Jodi De Waal"
     ],
     "a": [
      "Shania Bui",
      "Pamela Toy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 8,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Carolyn Coonan"
     ],
     "a": [
      "Thuy Le",
      "Eileen Zhang"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Rachel Mcgowan",
      "Sheila Ash"
     ],
     "a": [
      "Minjel Shah",
      "Jennifer Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 11,
     "h": [
      "Lori Wild",
      "Betsy Hansbury"
     ],
     "a": [
      "Vy Conghuyen",
      "Lisa Dinh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Lori Wild",
      "Jodi De Waal"
     ],
     "a": [
      "Helen Goh",
      "Pamela Toy"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 14,
     "as": 21,
     "h": [
      "Esha Gajjar",
      "Carolyn Coonan"
     ],
     "a": [
      "Lisa Dinh",
      "Thuy Le"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Virginie Boutin",
      "Jacqueline Ho"
     ],
     "a": [
      "Alexandra Pond",
      "Jennifer Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Rachel Mcgowan",
      "Betsy Hansbury"
     ],
     "a": [
      "Vy Conghuyen",
      "Minjel Shah"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Betsy Hansbury",
      "Jodi De Waal"
     ],
     "a": [
      "Vy Conghuyen",
      "Lisa Dinh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sheila Ash",
      "Carolyn Coonan"
     ],
     "a": [
      "Thuy Le",
      "Helen Goh"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Ina Shuaipi",
      "Virginie Boutin"
     ],
     "a": [
      "Eileen Zhang",
      "Jennifer Lynch"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Missy Fox Decker",
      "Jacqueline Ho"
     ],
     "a": [
      "Minjel Shah",
      "Alexandra Pond"
     ]
    }
   ],
   "subs": [
    "Eileen Zhang",
    "Vy Conghuyen"
   ]
  },
  {
   "result": "home",
   "week": 4,
   "home": "Montville",
   "away": "Dill Dinkers Hatboro",
   "time": "2026-12-30T19:30:00",
   "complete": true,
   "homePoints": 655,
   "awayPoints": 590,
   "homeGW": 22,
   "awayGW": 10,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Marie Chen",
      "Vilayvanh Sysounthone"
     ],
     "a": [
      "Gabby Frieder",
      "Thuy Heng"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Maritoni Agatep",
      "Addy Aquino"
     ],
     "a": [
      "Jessica Leggett",
      "Courtney Skolka"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Carmina Lasam",
      "Jess Cox"
     ],
     "a": [
      "Jennifer Minehan",
      "Vanessa Rhoades"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 12,
     "h": [
      "Ronnie Kostak",
      "Bing Leng"
     ],
     "a": [
      "Thania Padova",
      "Adele Hackney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Maritoni Agatep",
      "Ronnie Kostak"
     ],
     "a": [
      "Jennifer Minehan",
      "Jennifer Kinkel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Addy Aquino",
      "Susan M Fett"
     ],
     "a": [
      "Gabby Frieder",
      "Adele Hackney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Jess Cox",
      "Stella Ott"
     ],
     "a": [
      "Thania Padova",
      "Thuy Heng"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Bing Leng",
      "Marie Chen"
     ],
     "a": [
      "Vanessa Rhoades",
      "Courtney Skolka"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Dina Perrella",
      "Jess Cox"
     ],
     "a": [
      "Thania Padova",
      "Jennifer Kinkel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Carmina Lasam",
      "Maritoni Agatep"
     ],
     "a": [
      "Vanessa Rhoades",
      "Jessica Leggett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Marie Chen",
      "Ronnie Kostak"
     ],
     "a": [
      "Jennifer Minehan",
      "Thuy Heng"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Vilayvanh Sysounthone",
      "Addy Aquino"
     ],
     "a": [
      "Gabby Frieder",
      "Courtney Skolka"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Susan M Fett",
      "Bing Leng"
     ],
     "a": [
      "Jennifer Kinkel",
      "Courtney Skolka"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Dina Perrella",
      "Ronnie Kostak"
     ],
     "a": [
      "Vanessa Rhoades",
      "Adele Hackney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 25,
     "as": 23,
     "h": [
      "Maritoni Agatep",
      "Marie Chen"
     ],
     "a": [
      "Jennifer Minehan",
      "Jessica Leggett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Addy Aquino",
      "Stella Ott"
     ],
     "a": [
      "Thania Padova",
      "Gabby Frieder"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Dina Perrella",
      "Bing Leng"
     ],
     "a": [
      "Adele Hackney",
      "Jessica Leggett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 13,
     "as": 21,
     "h": [
      "Vilayvanh Sysounthone",
      "Jess Cox"
     ],
     "a": [
      "Jennifer Minehan",
      "Thuy Heng"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Ronnie Kostak",
      "Marie Chen"
     ],
     "a": [
      "Gabby Frieder",
      "Courtney Skolka"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 17,
     "h": [
      "Susan M Fett",
      "Joanne Rim"
     ],
     "a": [
      "Thania Padova",
      "Jennifer Kinkel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Maritoni Agatep",
      "Jess Cox"
     ],
     "a": [
      "Adele Hackney",
      "Jessica Leggett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Addy Aquino",
      "Susan M Fett"
     ],
     "a": [
      "Vanessa Rhoades",
      "Gabby Frieder"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Carmina Lasam",
      "Dina Perrella"
     ],
     "a": [
      "Thania Padova",
      "Thuy Heng"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Joanne Rim",
      "Stella Ott"
     ],
     "a": [
      "Jennifer Minehan",
      "Jennifer Kinkel"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 16,
     "as": 21,
     "h": [
      "Addy Aquino",
      "Carmina Lasam"
     ],
     "a": [
      "Gabby Frieder",
      "Thuy Heng"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Joanne Rim",
      "Vilayvanh Sysounthone"
     ],
     "a": [
      "Jessica Leggett",
      "Courtney Skolka"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Dina Perrella",
      "Maritoni Agatep"
     ],
     "a": [
      "Jennifer Minehan",
      "Vanessa Rhoades"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Susan M Fett",
      "Stella Ott"
     ],
     "a": [
      "Thania Padova",
      "Adele Hackney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Maritoni Agatep",
      "Carmina Lasam"
     ],
     "a": [
      "Jennifer Kinkel",
      "Courtney Skolka"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 15,
     "as": 21,
     "h": [
      "Dina Perrella",
      "Bing Leng"
     ],
     "a": [
      "Vanessa Rhoades",
      "Adele Hackney"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Vilayvanh Sysounthone",
      "Marie Chen"
     ],
     "a": [
      "Thania Padova",
      "Jessica Leggett"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 26,
     "h": [
      "Ronnie Kostak",
      "Joanne Rim"
     ],
     "a": [
      "Jennifer Minehan",
      "Gabby Frieder"
     ]
    }
   ],
   "subs": [
    "Courtney Skolka",
    "Thuy Heng",
    "Jessica Leggett"
   ]
  },
  {
   "result": null,
   "week": 4,
   "home": "Premiere",
   "away": "Ballers Philly",
   "time": "2026-12-30T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "female",
     "h": [
      "Cristina Emerson",
      "Samantha Calcutta"
     ],
     "a": [
      "Shania Bui",
      "Pamela Toy"
     ]
    },
    {
     "t": "female",
     "h": [
      "Lian Odonnell",
      "Christina Schulz"
     ],
     "a": [
      "Thuy Le",
      "Lisa Dinh"
     ]
    },
    {
     "t": "female",
     "h": [
      "Whitney Situ",
      "Savannah Kwan"
     ],
     "a": [
      "Helen Goh",
      "Jennifer Kasnadi"
     ]
    },
    {
     "t": "female",
     "h": [
      "Abby Zhang",
      "Genifer Lefkowitz"
     ],
     "a": [
      "Alexandra Pond",
      "Jennifer Lynch"
     ]
    },
    {
     "t": "female",
     "h": [
      "Lian Odonnell",
      "Christina Schulz"
     ],
     "a": [
      "Shania Bui",
      "Pamela Toy"
     ]
    },
    {
     "t": "female",
     "h": [
      "Nicci Galioto",
      "Savannah Kwan"
     ],
     "a": [
      "Thuy Le",
      "Quynh Nguyen"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Gabriella Pernice",
      "Cristina Emerson"
     ],
     "a": [
      "Jennifer Lynch",
      "Helen Goh"
     ]
    },
    {
     "t": "female",
     "h": [
      "Abby Zhang",
      "Alexa Portaro"
     ],
     "a": [
      "Alexandra Pond",
      "Lisa Dinh"
     ]
    },
    {
     "t": "female",
     "h": [
      "Christina Schulz",
      "Gabriella Pernice"
     ],
     "a": [
      "Shania Bui",
      "Lisa Dinh"
     ]
    },
    {
     "t": "female",
     "h": [
      "Lian Odonnell",
      "Cristina Emerson"
     ],
     "a": [
      "Thuy Le",
      "Jennifer Lynch"
     ]
    },
    {
     "t": "female",
     "h": [
      "Whitney Situ",
      "Nicci Galioto"
     ],
     "a": [
      "Alexandra Pond",
      "Jennifer Kasnadi"
     ]
    },
    {
     "t": "female",
     "h": [
      "Alexa Portaro",
      "Genifer Lefkowitz"
     ],
     "a": [
      "Pamela Toy",
      "Helen Goh"
     ]
    },
    {
     "t": "female",
     "h": [
      "Cristina Emerson",
      "Lian Odonnell"
     ],
     "a": [
      "Shania Bui",
      "Helen Goh"
     ]
    },
    {
     "t": "female",
     "h": [
      "Christina Schulz",
      "Gabriella Pernice"
     ],
     "a": [
      "Lisa Dinh",
      "Quynh Nguyen"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Whitney Situ",
      "Savannah Kwan"
     ],
     "a": [
      "Jennifer Lynch",
      "Thuy Le"
     ]
    },
    {
     "t": "female",
     "h": [
      "Abby Zhang",
      "Genifer Lefkowitz"
     ],
     "a": [
      "Pamela Toy",
      "Jennifer Kasnadi"
     ]
    },
    {
     "t": "female",
     "h": [
      "Abby Zhang",
      "Whitney Situ"
     ],
     "a": [
      "Shania Bui",
      "Quynh Nguyen"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Genifer Lefkowitz",
      "Savannah Kwan"
     ],
     "a": [
      "Lisa Dinh",
      "Jennifer Kasnadi"
     ]
    },
    {
     "t": "female",
     "h": [
      "Cristina Emerson",
      "Gabriella Pernice"
     ],
     "a": [
      "Alexandra Pond",
      "Thuy Le"
     ]
    },
    {
     "t": "female",
     "h": [
      "Lian Odonnell",
      "Samantha Calcutta"
     ],
     "a": [
      "Pamela Toy",
      "Jennifer Lynch"
     ]
    },
    {
     "t": "female",
     "h": [
      "Abby Zhang",
      "Christina Schulz"
     ],
     "a": [
      "Shania Bui",
      "Alexandra Pond"
     ]
    },
    {
     "t": "female",
     "h": [
      "Nicci Galioto",
      "Samantha Calcutta"
     ],
     "a": [
      "Jennifer Lynch",
      "Jennifer Kasnadi"
     ]
    },
    {
     "t": "female",
     "h": [
      "Genifer Lefkowitz",
      "Gabriella Pernice"
     ],
     "a": [
      "Pamela Toy",
      "Helen Goh"
     ]
    },
    {
     "t": "female",
     "h": [
      "Whitney Situ",
      "Alexa Portaro"
     ],
     "a": [
      "Lisa Dinh",
      "Thuy Le"
     ]
    },
    {
     "t": "female",
     "h": [
      "Abby Zhang",
      "Lian Odonnell"
     ],
     "a": [
      "Shania Bui",
      "Jennifer Lynch"
     ]
    },
    {
     "t": "female",
     "h": [
      "Gabriella Pernice",
      "Alexa Portaro"
     ],
     "a": [
      "Lisa Dinh",
      "Helen Goh"
     ]
    },
    {
     "t": "female",
     "h": [
      "Nicci Galioto",
      "Savannah Kwan"
     ],
     "a": [
      "Alexandra Pond",
      "Quynh Nguyen"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Christina Schulz",
      "Cristina Emerson"
     ],
     "a": [
      "Thuy Le",
      "Jennifer Kasnadi"
     ]
    },
    {
     "t": "female",
     "h": [
      "Abby Zhang",
      "Lian Odonnell"
     ],
     "a": [
      "Jennifer Lynch",
      "Jennifer Kasnadi"
     ]
    },
    {
     "t": "female",
     "h": [
      "Savannah Kwan",
      "Christina Schulz"
     ],
     "a": [
      "Lisa Dinh",
      "Quynh Nguyen"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Whitney Situ",
      "Alexa Portaro"
     ],
     "a": [
      "Alexandra Pond",
      "Helen Goh"
     ]
    },
    {
     "t": "female",
     "h": [
      "Samantha Calcutta",
      "Genifer Lefkowitz"
     ],
     "a": [
      "Thuy Le",
      "Pamela Toy"
     ]
    }
   ]
  },
  {
   "result": "home",
   "week": 4,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Flemington",
   "time": "2026-12-30T19:30:00",
   "complete": true,
   "homePoints": 663,
   "awayPoints": 583,
   "homeGW": 24,
   "awayGW": 8,
   "games": [
    {
     "t": "female",
     "ff": 0,
     "hs": 24,
     "as": 22,
     "h": [
      "Sally Webb",
      "Kimberley Levins"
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
     "as": 16,
     "h": [
      "Cj Pineda",
      "Susan Belanger"
     ],
     "a": [
      "Mary Brashier",
      "Sherri Falsetti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Shanasia Bagnol",
      "Vanessa Tortorice"
     ],
     "a": [
      "Jeannine Calhoun",
      "Margo Langer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Karen Kelly",
      "Zyanya Flores"
     ],
     "a": [
      "Sarah Stangota",
      "Jessica Wormeck"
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
      "Mary Brashier",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kelsey Miller",
      "Vanessa Tortorice"
     ],
     "a": [
      "Tammy Dragon",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Laura Casey",
      "Karen Kelly"
     ],
     "a": [
      "Lisa Viola",
      "Margo Langer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 31,
     "as": 29,
     "h": [
      "Shanasia Bagnol",
      "Heidi Lipton"
     ],
     "a": [
      "Sherri Falsetti",
      "Sarah Stangota"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 28,
     "as": 26,
     "h": [
      "Cj Pineda",
      "Susan Belanger"
     ],
     "a": [
      "Mary Brashier",
      "Lisa Viola"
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
      "Tammy Dragon",
      "Sherri Falsetti"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Heidi Lipton",
      "Zyanya Flores"
     ],
     "a": [
      "Elizabeth Biehl",
      "Sarah Stangota"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Kimberley Levins",
      "Sara Mizrahi"
     ],
     "a": [
      "Jeannine Calhoun",
      "Margo Langer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Kelsey Miller",
      "Susan Belanger"
     ],
     "a": [
      "Mary Brashier",
      "Lisa Viola"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 17,
     "as": 21,
     "h": [
      "Sally Webb",
      "Karen Kelly"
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
     "as": 10,
     "h": [
      "Cj Pineda",
      "Vanessa Tortorice"
     ],
     "a": [
      "Sherri Falsetti",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 16,
     "h": [
      "Laura Casey",
      "Sara Mizrahi"
     ],
     "a": [
      "Elizabeth Biehl",
      "Sarah Stangota"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 9,
     "as": 21,
     "h": [
      "Kelsey Miller",
      "Heidi Lipton"
     ],
     "a": [
      "Mary Brashier",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Sally Webb",
      "Kimberley Levins"
     ],
     "a": [
      "Tammy Dragon",
      "Sarah Stangota"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 10,
     "as": 21,
     "h": [
      "Shanasia Bagnol",
      "Karen Kelly"
     ],
     "a": [
      "Lisa Viola",
      "Elizabeth Biehl"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 9,
     "h": [
      "Laura Casey",
      "Zyanya Flores"
     ],
     "a": [
      "Sherri Falsetti",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 20,
     "as": 22,
     "h": [
      "Susan Belanger",
      "Laura Casey"
     ],
     "a": [
      "Mary Brashier",
      "Sarah Stangota"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Shanasia Bagnol",
      "Vanessa Tortorice"
     ],
     "a": [
      "Tammy Dragon",
      "Margo Langer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 22,
     "as": 20,
     "h": [
      "Cj Pineda",
      "Kimberley Levins"
     ],
     "a": [
      "Lisa Viola",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 18,
     "h": [
      "Sara Mizrahi",
      "Zyanya Flores"
     ],
     "a": [
      "Elizabeth Biehl",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 14,
     "h": [
      "Cj Pineda",
      "Sally Webb"
     ],
     "a": [
      "Mary Brashier",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Heidi Lipton",
      "Zyanya Flores"
     ],
     "a": [
      "Lisa Viola",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kelsey Miller",
      "Sara Mizrahi"
     ],
     "a": [
      "Sherri Falsetti",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 19,
     "as": 21,
     "h": [
      "Susan Belanger",
      "Vanessa Tortorice"
     ],
     "a": [
      "Sarah Stangota",
      "Margo Langer"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 23,
     "h": [
      "Shanasia Bagnol",
      "Sally Webb"
     ],
     "a": [
      "Mary Brashier",
      "Tammy Dragon"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 13,
     "h": [
      "Susan Belanger",
      "Kimberley Levins"
     ],
     "a": [
      "Lisa Viola",
      "Jessica Wormeck"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 15,
     "h": [
      "Kelsey Miller",
      "Karen Kelly"
     ],
     "a": [
      "Sherri Falsetti",
      "Jeannine Calhoun"
     ]
    },
    {
     "t": "female",
     "ff": 0,
     "hs": 21,
     "as": 19,
     "h": [
      "Laura Casey",
      "Heidi Lipton"
     ],
     "a": [
      "Elizabeth Biehl",
      "Margo Langer"
     ]
    }
   ],
   "subs": [
    "Kelsey Miller",
    "Cj Pineda",
    "Shanasia Bagnol"
   ]
  },
  {
   "result": null,
   "week": 5,
   "home": "Flemington",
   "away": "Dill Dinkers Hatboro",
   "time": "2027-01-06T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Picklr Newtown",
   "away": "Premiere",
   "time": "2027-01-06T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 5,
   "home": "Ballers Philly",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2027-01-06T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Premiere",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2027-01-13T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Flemington",
   "away": "Montville",
   "time": "2027-01-13T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 6,
   "home": "Ballers Philly",
   "away": "Picklr Newtown",
   "time": "2027-01-13T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Picklr Newtown",
   "away": "Dill Dinkers Hatboro",
   "time": "2027-01-20T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Premiere",
   "time": "2027-01-20T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 7,
   "home": "Ballers Philly",
   "away": "Montville",
   "time": "2027-01-20T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Dill Dinkers Hatboro",
   "away": "Premiere",
   "time": "2027-01-27T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Montville",
   "away": "Picklr Newtown",
   "time": "2027-01-27T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 8,
   "home": "Flemington",
   "away": "Ballers Philly",
   "time": "2027-01-27T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Flemington",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2027-02-03T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Ballers Philly",
   "away": "Dill Dinkers Hatboro",
   "time": "2027-02-03T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 9,
   "home": "Montville",
   "away": "Premiere",
   "time": "2027-02-03T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Picklr Newtown",
   "time": "2027-02-10T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Montville",
   "away": "Flemington",
   "time": "2027-02-10T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 10,
   "home": "Dill Dinkers Hatboro",
   "away": "Ballers Philly",
   "time": "2027-02-10T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 11,
   "home": "Premiere",
   "away": "Flemington",
   "time": "2027-02-17T19:00:00",
   "complete": false
  },
  {
   "result": null,
   "week": 11,
   "home": "Montville",
   "away": "Pickleball Kingdom Tinton Falls",
   "time": "2027-02-17T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 11,
   "home": "Dill Dinkers Hatboro",
   "away": "Picklr Newtown",
   "time": "2027-02-17T19:30:00",
   "complete": false
  }
 ],
 "playoffs": [],
 "extraPlayerIds": {
  "Ariane Abadi": "25df407c-f249-4c32-838c-09cd2b88e9e6",
  "Tina Cros": "56a497f1-828c-4bec-ad2f-1ed1add39788",
  "Hien Do": "5fe741a3-6764-46ca-a3c4-6130303ab075",
  "Emily Sheetz": "7760e8c7-d01f-488c-8944-cbf18b8f6952",
  "Natalia Koontz": "ae015f4e-a359-406a-a394-b04d1ec288b7",
  "Jenny Miller": "d014337a-9f8c-4b82-832f-76a3b66856fa",
  "Julia Barskiy": "df9c862e-77bf-4719-9c64-9d5716907ea2"
 },
 "availableSubs": [
  {
   "name": "Courtney Skolka",
   "playerId": "04e63587-956f-4c32-8ee3-4f255aad446c",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Kelsey Miller",
   "playerId": "218e6e5d-e016-4509-9642-c40f2304d76b",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Ariane Abadi",
   "playerId": "25df407c-f249-4c32-838c-09cd2b88e9e6",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Thuy Heng",
   "playerId": "276b5c47-aaf3-43e4-b59e-009bc65f355b",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Quynh Nguyen",
   "playerId": "4b57327b-cf8c-41d3-8b29-6884a8d927f1",
   "gender": "Female",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Tina Cros",
   "playerId": "56a497f1-828c-4bec-ad2f-1ed1add39788",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Hien Do",
   "playerId": "5fe741a3-6764-46ca-a3c4-6130303ab075",
   "gender": "Female",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Emily Sheetz",
   "playerId": "7760e8c7-d01f-488c-8944-cbf18b8f6952",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Marina Mounelasy",
   "playerId": "8a8e0b35-1b88-44c9-914d-643787dc3ccd",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Eileen Zhang",
   "playerId": "a97005b1-7cac-40b0-b0c0-c4e1a359418a",
   "gender": "Female",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Cj Pineda",
   "playerId": "ac5e76e4-8200-438e-b915-ee397f9af45c",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Natalia Koontz",
   "playerId": "ae015f4e-a359-406a-a394-b04d1ec288b7",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Jessica Leggett",
   "playerId": "bbfc0925-e607-497d-917e-aa193137f0d7",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Thanh Dang",
   "playerId": "cc4dfaac-afe0-4769-874a-e5209bad2e8a",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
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
   "name": "Shanasia Bagnol",
   "playerId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Julia Barskiy",
   "playerId": "df9c862e-77bf-4719-9c64-9d5716907ea2",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "isCaptain": false,
   "outsideSub": true
  },
  {
   "name": "Vy Conghuyen",
   "playerId": "eada38ef-6a83-46be-bd30-0293173fe5ed",
   "gender": "Female",
   "team": "Ballers Philly",
   "isCaptain": false,
   "outsideSub": true
  }
 ],
 "meta": {
  "matchesPlayed": 8,
  "provisionalMatches": 0,
  "weeks": "1-4",
  "totalPlayers": 101,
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
    "week": 4,
    "label": "4",
    "seq": 2
   }
  ],
  "divisionSlug": "09475e06",
  "hasPlayoffs": false,
  "typicalDay": "Wednesdays",
  "ratingStart": {
   "from": {
    "slug": "2026-fall",
    "label": "Fall 2026"
   },
   "dupr": true
  },
  "detailFile": "compiled/detail-09475e06.js",
  "clubName": "",
  "divisionName": "3.5 Womens",
  "leagueType": "travel",
  "seasonSlug": "2026-winter",
  "seasonLabel": "Winter 2026",
  "seasonStatus": "archived",
  "singleGender": "Female",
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
   "crossPodMatchups": 12,
   "totalMatchups": 30,
   "reported": {
    "North": [
     "Flemington",
     "Montville",
     "Pickleball Kingdom Tinton Falls",
     "Premiere"
    ],
    "South": [
     "Ballers Philly",
     "Dill Dinkers Hatboro",
     "Picklr Newtown"
    ]
   },
   "schedule": {
    "Pod 1": [
     "Ballers Philly",
     "Dill Dinkers Hatboro",
     "Flemington",
     "Montville",
     "Pickleball Kingdom Tinton Falls",
     "Picklr Newtown",
     "Premiere"
    ]
   }
  }
 }
};
  DATA.meta.asOf = "2026-12-31T06:55:37.857Z";
  window.DATA = DATA;
  window.CPL_DATASETS = window.CPL_DATASETS || {};
  window.CPL_DATASETS["09475e06"] = DATA;
})();
