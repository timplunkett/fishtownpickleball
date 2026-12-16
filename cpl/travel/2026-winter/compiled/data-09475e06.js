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
   "rating": 1.9,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.8,
   "playerId": "cc4dfaac-afe0-4769-874a-e5209bad2e8a",
   "ratingStart": -0.3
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
   "rating": 2.6,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.3,
   "playerId": "a4fb87af-daed-4bc9-9027-2a4b215c060c",
   "ratingStart": 0.1
  },
  {
   "name": "Jess Cox",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 4,
   "wins": 4,
   "losses": 0,
   "pointsWon": 84,
   "totalPointsAgainst": 71,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 0,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 100,
   "diff": 13,
   "ppg": 21,
   "leagueRank": 4,
   "rating": 0.4,
   "ratingGames": 4,
   "confidence": 25,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.2,
   "playerId": "e8a46252-99c1-405e-857c-d52d9550717a",
   "ratingStart": -0.6
  },
  {
   "name": "Maritoni Agatep",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 144,
   "totalPointsAgainst": 106,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 38,
   "ppg": 20.6,
   "leagueRank": 5,
   "rating": 2,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": -0.5,
   "playerId": "cb9b7db4-1854-4aba-93bd-2fc96f563e6c",
   "ratingStart": 1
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
   "leagueRank": 6,
   "rating": 1.3,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.6,
   "playerId": "d642dcb5-f300-4b91-98ac-c1b49e34bd85",
   "ratingStart": 0.4
  },
  {
   "name": "Sarah Law",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 133,
   "totalPointsAgainst": 102,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 31,
   "ppg": 19,
   "leagueRank": 10,
   "rating": 2.6,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": -0.3,
   "playerId": "b0666637-423b-42ed-b2a4-02a6d12164c2",
   "ratingStart": 2.4
  },
  {
   "name": "Christina Schulz",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 143,
   "totalPointsAgainst": 113,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 30,
   "ppg": 20.4,
   "leagueRank": 3,
   "rating": 3.8,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 1.3,
   "playerId": "e5286531-2721-41b9-b79b-c5476d7fb1cb",
   "ratingStart": 1.1
  },
  {
   "name": "Susan M Fett",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 6,
   "losses": 1,
   "pointsWon": 143,
   "totalPointsAgainst": 120,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 1,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 85.7,
   "diff": 23,
   "ppg": 20.4,
   "leagueRank": 8,
   "rating": 2.1,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": 0.9,
   "strengthOfOpponents": 0,
   "playerId": "91857142-d537-4b98-bbc2-481129371949",
   "ratingStart": 1.9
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
   "leagueRank": 7,
   "rating": 1.6,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.3,
   "playerId": "343d9ed5-c257-4043-98e3-fb3c6c21a537",
   "ratingStart": 0.8
  },
  {
   "name": "Janine Thompson",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 103,
   "totalPointsAgainst": 80,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 80,
   "diff": 23,
   "ppg": 20.6,
   "leagueRank": 9,
   "rating": 1.3,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": -0.3,
   "playerId": "e9c2ebf6-88d5-485d-be0f-8c71488231ae",
   "ratingStart": 0.6
  },
  {
   "name": "Esha Gajjar",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 5,
   "wins": 4,
   "losses": 1,
   "pointsWon": 100,
   "totalPointsAgainst": 91,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 1,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 80,
   "diff": 9,
   "ppg": 20,
   "leagueRank": 12,
   "rating": 0.3,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.2,
   "playerId": "947cf956-08c0-44d2-9bae-2458fd24c9d0",
   "ratingStart": -0.6
  },
  {
   "name": "Addy Aquino",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 6,
   "losses": 2,
   "pointsWon": 152,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 6,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 75,
   "diff": 28,
   "ppg": 19,
   "leagueRank": 15,
   "rating": 1.3,
   "ratingGames": 8,
   "confidence": 40,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": -0.3,
   "playerId": "1f688eb7-dd8a-4b49-a2a5-98cac5782835",
   "ratingStart": 1.3
  },
  {
   "name": "Vilayvanh Sysounthone",
   "gender": "Female",
   "team": "Montville",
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
   "leagueRank": 13,
   "rating": 1.2,
   "ratingGames": 4,
   "confidence": 27,
   "strengthOfPartners": 1.7,
   "strengthOfOpponents": 0.3,
   "playerId": "adcdbc67-29b2-4411-9d74-919d1c7abf0b",
   "ratingStart": 0.8
  },
  {
   "name": "Thania Padova",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 142,
   "totalPointsAgainst": 109,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 33,
   "ppg": 20.3,
   "leagueRank": 11,
   "rating": 2.5,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0,
   "playerId": "b8205aff-6aa6-4abc-886c-beb676c45c04",
   "ratingStart": 0.6
  },
  {
   "name": "Sarah Stangota",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 136,
   "totalPointsAgainst": 120,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 16,
   "ppg": 19.4,
   "leagueRank": 14,
   "rating": 0.3,
   "ratingGames": 7,
   "confidence": 35,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": -0.8,
   "playerId": "80fbbb8f-8f4d-4a6f-bc08-925f29df32ea",
   "ratingStart": -0.4
  },
  {
   "name": "Jennifer Minehan",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 5,
   "losses": 2,
   "pointsWon": 140,
   "totalPointsAgainst": 134,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 2,
   "clutchWins": 3,
   "clutchLosses": 1,
   "winPct": 71.4,
   "diff": 6,
   "ppg": 20,
   "leagueRank": 18,
   "rating": 1.1,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0,
   "strengthOfOpponents": 0,
   "playerId": "e379e47b-dcde-4adb-8cc6-76e5660c457e",
   "ratingStart": 1.3
  },
  {
   "name": "Dina Perrella",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 118,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 13,
   "ppg": 19.7,
   "leagueRank": 20,
   "rating": 0.8,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": 1.1,
   "strengthOfOpponents": 0,
   "playerId": "4c4297a1-6537-482c-aeee-beb3aa5c3eb1",
   "ratingStart": 0.6
  },
  {
   "name": "Carmina Lasam",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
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
   "leagueRank": 22,
   "rating": 0.1,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.3,
   "playerId": "c7d6417a-1519-48bd-831a-58e1714d70a9",
   "ratingStart": 0.3
  },
  {
   "name": "Virginie Boutin",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 117,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": 7,
   "ppg": 19.5,
   "leagueRank": 17,
   "rating": 0.5,
   "ratingGames": 6,
   "confidence": 34,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": -0.1,
   "playerId": "a5bd8b40-0fdc-4a92-b452-d0fe555d2abf",
   "ratingStart": -0.3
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
   "leagueRank": 29,
   "rating": -1,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 1.2,
   "strengthOfOpponents": -0.4,
   "playerId": "bfbefe4a-fa83-4446-9693-067b414321a5",
   "ratingStart": -0.4
  },
  {
   "name": "Carolyn Coonan",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 4,
   "losses": 2,
   "pointsWon": 109,
   "totalPointsAgainst": 110,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 66.7,
   "diff": -1,
   "ppg": 18.2,
   "leagueRank": 26,
   "rating": 0.2,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.5,
   "playerId": "a6669cc7-9c23-4088-8e49-e529dc9b46a8",
   "ratingStart": 0.3
  },
  {
   "name": "Susan Belanger",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 5,
   "losses": 3,
   "pointsWon": 154,
   "totalPointsAgainst": 153,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 5,
   "genderLosses": 3,
   "clutchWins": 3,
   "clutchLosses": 0,
   "winPct": 62.5,
   "diff": 1,
   "ppg": 19.3,
   "leagueRank": 21,
   "rating": 0.6,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.2,
   "playerId": "864e4dd6-eb0d-46bf-9f15-5a9848251509",
   "ratingStart": 0.5
  },
  {
   "name": "Ronnie Kostak",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 94,
   "totalPointsAgainst": 87,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 60,
   "diff": 7,
   "ppg": 18.8,
   "leagueRank": 27,
   "rating": 1.3,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 1.4,
   "strengthOfOpponents": 0.2,
   "playerId": "1a34ae87-9a09-4766-bdeb-dc8638846f24",
   "ratingStart": 1.8
  },
  {
   "name": "Rachel Mcgowan",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 93,
   "totalPointsAgainst": 90,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 60,
   "diff": 3,
   "ppg": 18.6,
   "leagueRank": 23,
   "rating": 0.3,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": -0.7,
   "strengthOfOpponents": -0.2,
   "playerId": "f1291bb6-abec-48c1-9730-68eaeead8426",
   "ratingStart": 0
  },
  {
   "name": "Ina Shuaipi",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 3,
   "losses": 2,
   "pointsWon": 88,
   "totalPointsAgainst": 98,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 2,
   "clutchWins": 2,
   "clutchLosses": 0,
   "winPct": 60,
   "diff": -10,
   "ppg": 17.6,
   "leagueRank": 35,
   "rating": -0.4,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 0.8,
   "strengthOfOpponents": 0.5,
   "playerId": "261fdcb3-6c64-4111-ab1b-92c21d2863bd",
   "ratingStart": 0.5
  },
  {
   "name": "Cj Pineda",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 0,
   "outsideSub": true,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 137,
   "totalPointsAgainst": 115,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 22,
   "ppg": 19.6,
   "leagueRank": 16,
   "rating": 3.1,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -0.9,
   "strengthOfOpponents": 0.5,
   "playerId": "ac5e76e4-8200-438e-b915-ee397f9af45c",
   "ratingStart": 1.4
  },
  {
   "name": "Lisa Viola",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 136,
   "totalPointsAgainst": 117,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 19,
   "ppg": 19.4,
   "leagueRank": 19,
   "rating": 0.8,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": -0.5,
   "playerId": "643d57f1-e4de-431d-b486-01fcc266501f",
   "ratingStart": -0.2
  },
  {
   "name": "Vanessa Rhoades",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 138,
   "totalPointsAgainst": 127,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 57.1,
   "diff": 11,
   "ppg": 19.7,
   "leagueRank": 25,
   "rating": 0.2,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.2,
   "playerId": "2d00c1a4-78ae-4fe3-9192-2622842e354d",
   "ratingStart": -0.1
  },
  {
   "name": "Elizabeth Biehl",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 131,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 7,
   "ppg": 18.7,
   "leagueRank": 28,
   "rating": 0.4,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": -0.2,
   "playerId": "a10029d9-c75f-4a33-98cd-6173faa99ddc",
   "ratingStart": 0.4
  },
  {
   "name": "Gabby Frieder",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 130,
   "totalPointsAgainst": 126,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 1,
   "winPct": 57.1,
   "diff": 4,
   "ppg": 18.6,
   "leagueRank": 31,
   "rating": 0.6,
   "ratingGames": 7,
   "confidence": 40,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.1,
   "playerId": "b3e8de81-d69a-4912-b366-f6b66ea6dd8e",
   "ratingStart": 0.7
  },
  {
   "name": "Gabriella Pernice",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 4,
   "losses": 3,
   "pointsWon": 124,
   "totalPointsAgainst": 123,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 3,
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 57.1,
   "diff": 1,
   "ppg": 17.7,
   "leagueRank": 24,
   "rating": 1.2,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": 1.3,
   "playerId": "494a4911-1fdd-4d1f-b8e4-3f60f0d9afc7",
   "ratingStart": 0.3
  },
  {
   "name": "Adele Hackney",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 3,
   "losses": 3,
   "pointsWon": 120,
   "totalPointsAgainst": 116,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 3,
   "clutchWins": 2,
   "clutchLosses": 3,
   "winPct": 50,
   "diff": 4,
   "ppg": 20,
   "leagueRank": 32,
   "rating": -0.7,
   "ratingGames": 6,
   "confidence": 31,
   "strengthOfPartners": 1.3,
   "strengthOfOpponents": -0.2,
   "playerId": "c1e41980-e98d-4208-aa10-dc04e407cf8f",
   "ratingStart": -0.4
  },
  {
   "name": "Jessica Wormeck",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 4,
   "losses": 4,
   "pointsWon": 143,
   "totalPointsAgainst": 144,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 4,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 50,
   "diff": -1,
   "ppg": 17.9,
   "leagueRank": 34,
   "rating": -1.1,
   "ratingGames": 8,
   "confidence": 40,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -0.9,
   "playerId": "b3448785-cc93-4aed-9940-a4cc2e7a66d9",
   "ratingStart": -0.8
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
   "leagueRank": 42,
   "rating": 0.1,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.1,
   "playerId": "8a8e0b35-1b88-44c9-914d-643787dc3ccd",
   "ratingStart": 0.9
  },
  {
   "name": "Christine Ziegler",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 4,
   "losses": 4,
   "pointsWon": 140,
   "totalPointsAgainst": 149,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 4,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 50,
   "diff": -9,
   "ppg": 17.5,
   "leagueRank": 36,
   "rating": -1.4,
   "ratingGames": 8,
   "confidence": 42,
   "strengthOfPartners": 0.3,
   "strengthOfOpponents": 0,
   "playerId": "63946930-2dca-489e-8158-028722c045f5",
   "ratingStart": -1.2
  },
  {
   "name": "Mary Brashier",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 135,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": 11,
   "ppg": 19.3,
   "leagueRank": 30,
   "rating": 2,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.6,
   "playerId": "8fb87112-3824-4d16-96d1-3f4abcb2ae45",
   "ratingStart": 1.2
  },
  {
   "name": "Tammy Dragon",
   "gender": "Female",
   "team": "Flemington",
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
   "clutchLosses": 1,
   "winPct": 42.9,
   "diff": 5,
   "ppg": 18.9,
   "leagueRank": 33,
   "rating": 1.3,
   "ratingGames": 7,
   "confidence": 37,
   "strengthOfPartners": -0.1,
   "strengthOfOpponents": 0.4,
   "playerId": "f4a55eec-b8bb-4826-ba80-aba2c6d91f1f",
   "ratingStart": 1
  },
  {
   "name": "Karen Kelly",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 3,
   "losses": 4,
   "pointsWon": 128,
   "totalPointsAgainst": 141,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 4,
   "clutchWins": 3,
   "clutchLosses": 2,
   "winPct": 42.9,
   "diff": -13,
   "ppg": 18.3,
   "leagueRank": 37,
   "rating": -0.3,
   "ratingGames": 7,
   "confidence": 35,
   "strengthOfPartners": -0.4,
   "strengthOfOpponents": 0.6,
   "playerId": "07767191-9167-4314-973d-3798ae6265a9",
   "ratingStart": -0.2
  },
  {
   "name": "Jennifer Kinkel",
   "gender": "Female",
   "team": "Dill Dinkers Hatboro",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 92,
   "totalPointsAgainst": 91,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": 1,
   "ppg": 18.4,
   "leagueRank": 40,
   "rating": -1.7,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.4,
   "playerId": "0dace2fb-e133-4556-9d90-288c0f41805a",
   "ratingStart": -2.1
  },
  {
   "name": "Jodi De Waal",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 89,
   "totalPointsAgainst": 90,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": -1,
   "ppg": 17.8,
   "leagueRank": 41,
   "rating": -1.6,
   "ratingGames": 5,
   "confidence": 29,
   "strengthOfPartners": -0.6,
   "strengthOfOpponents": -1,
   "playerId": "029d9ce1-1951-4439-8ec5-4792ecf1e957",
   "ratingStart": -1.6
  },
  {
   "name": "Missy Fox Decker",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 89,
   "totalPointsAgainst": 92,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": -3,
   "ppg": 17.8,
   "leagueRank": 38,
   "rating": 1.2,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.4,
   "playerId": "dd2bf155-cdc2-480c-9978-f3dbe796d749",
   "ratingStart": 1
  },
  {
   "name": "Bing Leng",
   "gender": "Female",
   "team": "Montville",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 2,
   "losses": 3,
   "pointsWon": 91,
   "totalPointsAgainst": 95,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 3,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 40,
   "diff": -4,
   "ppg": 18.2,
   "leagueRank": 44,
   "rating": 0.7,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": 1.6,
   "strengthOfOpponents": 0.7,
   "playerId": "9334d28c-6aab-4669-9297-799876b8ca16",
   "ratingStart": 1.8
  },
  {
   "name": "Sally Webb",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 3,
   "losses": 5,
   "pointsWon": 140,
   "totalPointsAgainst": 155,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 3,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 1,
   "winPct": 37.5,
   "diff": -15,
   "ppg": 17.5,
   "leagueRank": 43,
   "rating": 0.7,
   "ratingGames": 8,
   "confidence": 43,
   "strengthOfPartners": -0.3,
   "strengthOfOpponents": 0.8,
   "playerId": "3f572d6d-ebf9-407f-a3e0-999a7b995802",
   "ratingStart": 1.4
  },
  {
   "name": "Sherri Falsetti",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 2,
   "losses": 4,
   "pointsWon": 115,
   "totalPointsAgainst": 114,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 4,
   "clutchWins": 0,
   "clutchLosses": 3,
   "winPct": 33.3,
   "diff": 1,
   "ppg": 19.2,
   "leagueRank": 39,
   "rating": 0.3,
   "ratingGames": 6,
   "confidence": 36,
   "strengthOfPartners": 0.5,
   "strengthOfOpponents": -0.2,
   "playerId": "57f76666-8731-4408-9e83-fbab3d007fae",
   "ratingStart": 1
  },
  {
   "name": "Zyanya Flores",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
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
   "clutchWins": 1,
   "clutchLosses": 0,
   "winPct": 33.3,
   "diff": -13,
   "ppg": 17,
   "leagueRank": 46,
   "rating": -0.6,
   "ratingGames": 6,
   "confidence": 35,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.8,
   "playerId": "148bddd6-0d6a-468a-903d-84ba2da82239",
   "ratingStart": -0.1
  },
  {
   "name": "Lian Odonnell",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 2,
   "losses": 5,
   "pointsWon": 124,
   "totalPointsAgainst": 136,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 28.6,
   "diff": -12,
   "ppg": 17.7,
   "leagueRank": 45,
   "rating": 0,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 1.2,
   "playerId": "f74b8c41-058d-42b1-9e6b-a67cd0b65e91",
   "ratingStart": -0.2
  },
  {
   "name": "Vanessa Tortorice",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 8,
   "wins": 2,
   "losses": 6,
   "pointsWon": 140,
   "totalPointsAgainst": 161,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 2,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 25,
   "diff": -21,
   "ppg": 17.5,
   "leagueRank": 47,
   "rating": -1.6,
   "ratingGames": 8,
   "confidence": 42,
   "strengthOfPartners": 0.2,
   "strengthOfOpponents": 0.3,
   "playerId": "818811e5-0eb6-4611-8ac3-f65c10316305",
   "ratingStart": -1.1
  },
  {
   "name": "Lori Wild",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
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
   "clutchLosses": 0,
   "winPct": 20,
   "diff": -16,
   "ppg": 17.4,
   "leagueRank": 50,
   "rating": -2.6,
   "ratingGames": 5,
   "confidence": 29,
   "strengthOfPartners": 0,
   "strengthOfOpponents": -0.5,
   "playerId": "b1066a81-7537-4512-939d-5acbf11ef9aa",
   "ratingStart": -1.6
  },
  {
   "name": "Alexa Portaro",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 6,
   "wins": 1,
   "losses": 5,
   "pointsWon": 108,
   "totalPointsAgainst": 124,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 5,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 16.7,
   "diff": -16,
   "ppg": 18,
   "leagueRank": 48,
   "rating": -0.9,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.8,
   "playerId": "d644942e-27c4-4785-ae52-0d5714545ee8",
   "ratingStart": -0.8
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
   "leagueRank": 55,
   "rating": -1.5,
   "ratingGames": 6,
   "confidence": 37,
   "strengthOfPartners": -0.2,
   "strengthOfOpponents": 0.6,
   "playerId": "92deb15a-86c4-4f82-8e0e-d95f7bb6cb68",
   "ratingStart": -0.3
  },
  {
   "name": "Alyssa Krenek",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 124,
   "totalPointsAgainst": 143,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 2,
   "winPct": 14.3,
   "diff": -19,
   "ppg": 17.7,
   "leagueRank": 49,
   "rating": 0.2,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": 0.4,
   "strengthOfOpponents": 1.1,
   "playerId": "7a8e232f-7cb0-409f-ab0a-75c274ad2727",
   "ratingStart": 1.1
  },
  {
   "name": "Maureen Dazzo",
   "gender": "Female",
   "team": "Flemington",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 124,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 14.3,
   "diff": -21,
   "ppg": 17.7,
   "leagueRank": 51,
   "rating": -1.8,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": 0.7,
   "strengthOfOpponents": 0.4,
   "playerId": "4b63ffb6-e7b0-4c73-a2d7-529284e5ecf0",
   "ratingStart": -0.8
  },
  {
   "name": "Heidi Lipton",
   "gender": "Female",
   "team": "Pickleball Kingdom Tinton Falls",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": true,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 114,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 2,
   "winPct": 14.3,
   "diff": -31,
   "ppg": 16.3,
   "leagueRank": 54,
   "rating": -1.9,
   "ratingGames": 7,
   "confidence": 41,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 0.5,
   "playerId": "7fbaae89-bf6e-441a-b713-9b1db817dc5c",
   "ratingStart": -0.2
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
   "leagueRank": 53,
   "rating": -1.1,
   "ratingGames": 7,
   "confidence": 39,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 0.6,
   "playerId": "fa858fcb-0eed-4ab9-94ea-efec4132e791",
   "ratingStart": 0.1
  },
  {
   "name": "Whitney Situ",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 109,
   "totalPointsAgainst": 145,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 1,
   "clutchLosses": 1,
   "winPct": 14.3,
   "diff": -36,
   "ppg": 15.6,
   "leagueRank": 52,
   "rating": -0.2,
   "ratingGames": 7,
   "confidence": 38,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 1.4,
   "playerId": "35d708f3-cc15-44a3-9195-60137e836e26",
   "ratingStart": 1
  },
  {
   "name": "Genifer Lefkowitz",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 7,
   "wins": 1,
   "losses": 6,
   "pointsWon": 102,
   "totalPointsAgainst": 144,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 1,
   "genderLosses": 6,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 14.3,
   "diff": -42,
   "ppg": 14.6,
   "leagueRank": 56,
   "rating": -1.6,
   "ratingGames": 7,
   "confidence": 36,
   "strengthOfPartners": 0.6,
   "strengthOfOpponents": 1.6,
   "playerId": "b93c7239-a974-467a-991e-b49159902fcf",
   "ratingStart": 0
  },
  {
   "name": "Margo Langer",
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
   "leagueRank": 84,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "0ac4f132-2c5c-4a1b-92a6-350f1952aa75"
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
   "leagueRank": 77,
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
   "leagueRank": 101,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "1c8ac03f-c618-46c4-bed2-c8391c4e1028"
  },
  {
   "name": "Laura Casey",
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
   "leagueRank": 68,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "3ca41182-47cd-45bb-b242-b355681b0095"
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
   "leagueRank": 81,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "43e3e482-aa27-49c2-a18f-59a7abdbc7ba"
  },
  {
   "name": "Helen Goh",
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
   "leagueRank": 76,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "45230dff-64e7-49b9-b211-595fad5c3e40"
  },
  {
   "name": "Cristina Emerson",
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
   "leagueRank": 74,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "4a8f48fe-ce0b-4fce-9cbe-08cc6fa96bfb"
  },
  {
   "name": "Pamela Toy",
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
   "playerId": "53a2fafe-37e7-4673-ae8d-a6c36cf06003"
  },
  {
   "name": "Jennifer Lynch",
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
   "leagueRank": 87,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "54a0bc36-2277-4497-bb82-d8499157c1fe"
  },
  {
   "name": "Marie Chen",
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
   "leagueRank": 70,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "66df26d7-8f8c-44ee-8294-7501f7ce0760"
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
   "leagueRank": 75,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "6ecbb5ab-31f0-4238-a336-c384778fa3a7"
  },
  {
   "name": "Betsy Hansbury",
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
   "leagueRank": 78,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "708f285b-0855-47a2-a8b4-9c1459f65781"
  },
  {
   "name": "Shania Bui",
   "gender": "Female",
   "team": "Ballers Philly",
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
   "leagueRank": 66,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "714331ee-d124-483d-a89e-11d1431a7fca"
  },
  {
   "name": "Jacqueline Ho",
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
   "leagueRank": 80,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "7317ce16-29ce-4976-ae0f-e8af7440ec7b"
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
   "leagueRank": 91,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "82fdcfb0-fd11-4b4c-a12f-65bfe77ebde3"
  },
  {
   "name": "Jeannine Calhoun",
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
   "leagueRank": 67,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "85643f89-6cfc-4c76-8d09-0f0e4869a9dc"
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
   "leagueRank": 103,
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
   "leagueRank": 82,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "9e2b45ad-e99b-4786-915c-d89e1d1bfee2"
  },
  {
   "name": "Anh Pham",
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
   "leagueRank": 95,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "a638c75c-2426-422e-bd89-87df0a1a92eb"
  },
  {
   "name": "Joanne Rim",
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
   "leagueRank": 97,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "a6f156e3-7dfa-42ec-8c69-a73c25e55833"
  },
  {
   "name": "Stella Ott",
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
   "leagueRank": 93,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "a9c9b8dc-e4b6-49b3-9ec3-de99246526fa"
  },
  {
   "name": "Lisa Dinh",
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
   "leagueRank": 73,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "aaf27c02-6d20-4a96-835c-3084d799ac0f"
  },
  {
   "name": "Alina Allakhveranova",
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
   "leagueRank": 63,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "bbf13d1a-5393-4549-9d15-c5d2975f3e55"
  },
  {
   "name": "Kimberley Levins",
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
   "leagueRank": 86,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "c132bfd5-ae12-478d-86bc-e483f85cb26a"
  },
  {
   "name": "Sara Mizrahi",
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
   "playerId": "c190d722-7f9c-49a7-88ae-cbba5f19e7d0"
  },
  {
   "name": "Alexandra Pond",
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
   "leagueRank": 96,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "ca2c7d14-de39-45a1-805a-ff1ab5be31d9"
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
   "leagueRank": 69,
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
   "leagueRank": 88,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "da7ce23d-f915-469e-9ec1-d820d55b3b22"
  },
  {
   "name": "Cindy Walters",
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
   "leagueRank": 102,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "e1957c7a-4e30-47e1-bf43-fae97adcf183"
  },
  {
   "name": "Minjel Shah",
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
   "leagueRank": 98,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "e9933537-c449-42e8-b742-0fd7e4ea8619"
  },
  {
   "name": "Raffaella Pernice",
   "gender": "Female",
   "team": "Premiere",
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
   "leagueRank": 94,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "f886bdf8-6b28-4b31-9587-fe6d2e9aea4a"
  },
  {
   "name": "Thuy Le",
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
   "leagueRank": 85,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "f89874de-ee0c-486f-af7d-32e4aed59df8"
  },
  {
   "name": "Eileen Zhang",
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
   "leagueRank": 104,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "a97005b1-7cac-40b0-b0c0-c4e1a359418a"
  },
  {
   "name": "Shanasia Bagnol",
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
   "leagueRank": 64,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "d183236f-85a1-41a3-a26a-2f9bc04c3b07"
  },
  {
   "name": "Vy Conghuyen",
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
   "leagueRank": 71,
   "rating": null,
   "ratingGames": 0,
   "confidence": 0,
   "strengthOfPartners": null,
   "strengthOfOpponents": null,
   "playerId": "eada38ef-6a83-46be-bd30-0293173fe5ed"
  },
  {
   "name": "Nicci Galioto",
   "gender": "Female",
   "team": "Premiere",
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
   "clutchLosses": 2,
   "winPct": 0,
   "diff": -29,
   "ppg": 15.2,
   "leagueRank": 58,
   "rating": -0.6,
   "ratingGames": 5,
   "confidence": 30,
   "strengthOfPartners": -1.3,
   "strengthOfOpponents": 1.8,
   "playerId": "13c4d5cf-50d3-4156-95a0-aa4c45c19e20",
   "ratingStart": -0.5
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
   "leagueRank": 59,
   "rating": -2.8,
   "ratingGames": 5,
   "confidence": 31,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": -0.2,
   "playerId": "0d736ba1-d552-490a-a21c-8aa58bec268e",
   "ratingStart": -0.9
  },
  {
   "name": "Savannah Kwan",
   "gender": "Female",
   "team": "Premiere",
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
   "leagueRank": 57,
   "rating": -1.9,
   "ratingGames": 6,
   "confidence": 33,
   "strengthOfPartners": -0.8,
   "strengthOfOpponents": 1.5,
   "playerId": "723a730c-06c9-4a53-9275-53e2f98cce6f",
   "ratingStart": -2
  },
  {
   "name": "Sheila Ash",
   "gender": "Female",
   "team": "Picklr Newtown",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 0,
   "losses": 5,
   "pointsWon": 70,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -35,
   "ppg": 14,
   "leagueRank": 61,
   "rating": -2.2,
   "ratingGames": 5,
   "confidence": 32,
   "strengthOfPartners": 0.1,
   "strengthOfOpponents": 0.7,
   "playerId": "6997697d-b140-481f-a35f-d16f9712674f",
   "ratingStart": 0
  },
  {
   "name": "Samantha Calcutta",
   "gender": "Female",
   "team": "Premiere",
   "matches": 1,
   "outsideSub": false,
   "isCaptain": false,
   "gamesPlayed": 5,
   "wins": 0,
   "losses": 5,
   "pointsWon": 67,
   "totalPointsAgainst": 105,
   "mixedWins": 0,
   "mixedLosses": 0,
   "genderWins": 0,
   "genderLosses": 5,
   "clutchWins": 0,
   "clutchLosses": 0,
   "winPct": 0,
   "diff": -38,
   "ppg": 13.4,
   "leagueRank": 60,
   "rating": -1.6,
   "ratingGames": 5,
   "confidence": 33,
   "strengthOfPartners": -0.5,
   "strengthOfOpponents": 1.5,
   "playerId": "ef8658d8-6728-491e-8ecc-e20f7ef586d5",
   "ratingStart": -0.1
  }
 ],
 "teams": [
  {
   "name": "Montville",
   "w": 1,
   "l": 0,
   "pf": 640,
   "pa": 543,
   "gw": 24,
   "gl": 8,
   "diff": 97,
   "gameDiff": 16,
   "power": 1.3,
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
     8
    ]
   }
  },
  {
   "name": "Dill Dinkers Hatboro",
   "w": 1,
   "l": 0,
   "pf": 638,
   "pa": 573,
   "gw": 21,
   "gl": 11,
   "diff": 65,
   "gameDiff": 10,
   "power": 0.5,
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
     21,
     11
    ]
   }
  },
  {
   "name": "Picklr Newtown",
   "w": 1,
   "l": 0,
   "pf": 599,
   "pa": 613,
   "gw": 17,
   "gl": 15,
   "diff": -14,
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
   "name": "Flemington",
   "w": 0,
   "l": 1,
   "pf": 613,
   "pa": 599,
   "gw": 15,
   "gl": 17,
   "diff": 14,
   "gameDiff": -2,
   "power": 0,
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
   "name": "Pickleball Kingdom Tinton Falls",
   "w": 0,
   "l": 1,
   "pf": 573,
   "pa": 638,
   "gw": 11,
   "gl": 21,
   "diff": -65,
   "gameDiff": -10,
   "power": -0.3,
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
     11,
     21
    ]
   }
  },
  {
   "name": "Premiere",
   "w": 0,
   "l": 1,
   "pf": 543,
   "pa": 640,
   "gw": 8,
   "gl": 24,
   "diff": -97,
   "gameDiff": -16,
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
     8,
     24
    ]
   }
  },
  {
   "name": "Ballers Philly",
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
   "result": null,
   "week": 2,
   "home": "Flemington",
   "away": "Premiere",
   "time": "2026-12-16T19:00:00",
   "complete": false,
   "games": [
    {
     "t": "female",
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
     "h": [
      "Jeannine Calhoun",
      "Margo Langer"
     ],
     "a": [
      "Gabriella Pernice",
      "Alexa Portaro"
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 2,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Montville",
   "time": "2026-12-16T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "female",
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
     "h": [
      "Sally Webb",
      "Shanasia Bagnol"
     ],
     "a": [
      "Maritoni Agatep",
      "Addy Aquino"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Shanasia Bagnol",
      "Heidi Lipton"
     ],
     "a": [
      "Jess Cox",
      "Cindy Walters"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Shanasia Bagnol",
      "Zyanya Flores"
     ],
     "a": [
      "Sarah Law",
      "Addy Aquino"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Shanasia Bagnol",
      "Vanessa Tortorice"
     ],
     "a": [
      "Jess Cox",
      "Susan M Fett"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Shanasia Bagnol",
      "Zyanya Flores"
     ],
     "a": [
      "Jess Cox",
      "Susan M Fett"
     ],
     "hSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Vanessa Tortorice",
      "Shanasia Bagnol"
     ],
     "a": [
      "Jess Cox",
      "Vilayvanh Sysounthone"
     ],
     "hSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Sally Webb",
      "Shanasia Bagnol"
     ],
     "a": [
      "Maritoni Agatep",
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
     "h": [
      "Anh Pham",
      "Laura Casey"
     ],
     "a": [
      "Addy Aquino",
      "Susan M Fett"
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 2,
   "home": "Picklr Newtown",
   "away": "Ballers Philly",
   "time": "2026-12-16T19:30:00",
   "complete": false,
   "games": [
    {
     "t": "female",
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
     "h": [
      "Jacqueline Ho",
      "Jodi De Waal"
     ],
     "a": [
      "Helen Goh",
      "Vy Conghuyen"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Esha Gajjar",
      "Ina Shuaipi"
     ],
     "a": [
      "Jennifer Lynch",
      "Eileen Zhang"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Rachel Mcgowan",
      "Pam Mcdannell"
     ],
     "a": [
      "Vy Conghuyen",
      "Pamela Toy"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Esha Gajjar",
      "Ina Shuaipi"
     ],
     "a": [
      "Alexandra Pond",
      "Eileen Zhang"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
     "h": [
      "Ina Shuaipi",
      "Rachel Mcgowan"
     ],
     "a": [
      "Shania Bui",
      "Vy Conghuyen"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Virginie Boutin",
      "Pam Mcdannell"
     ],
     "a": [
      "Eileen Zhang",
      "Pamela Toy"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Esha Gajjar",
      "Lori Wild"
     ],
     "a": [
      "Vy Conghuyen",
      "Helen Goh"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Betsy Hansbury",
      "Pam Mcdannell"
     ],
     "a": [
      "Lisa Dinh",
      "Eileen Zhang"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Esha Gajjar",
      "Carolyn Coonan"
     ],
     "a": [
      "Thuy Le",
      "Eileen Zhang"
     ],
     "aSub": [
      0,
      1
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Lori Wild",
      "Betsy Hansbury"
     ],
     "a": [
      "Vy Conghuyen",
      "Lisa Dinh"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Lori Wild",
      "Pam Mcdannell"
     ],
     "a": [
      "Helen Goh",
      "Pamela Toy"
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Rachel Mcgowan",
      "Betsy Hansbury"
     ],
     "a": [
      "Vy Conghuyen",
      "Minjel Shah"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Betsy Hansbury",
      "Jodi De Waal"
     ],
     "a": [
      "Vy Conghuyen",
      "Lisa Dinh"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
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
     "h": [
      "Ina Shuaipi",
      "Virginie Boutin"
     ],
     "a": [
      "Eileen Zhang",
      "Jennifer Lynch"
     ],
     "aSub": [
      1,
      0
     ]
    },
    {
     "t": "female",
     "h": [
      "Missy Fox Decker",
      "Jacqueline Ho"
     ],
     "a": [
      "Minjel Shah",
      "Alexandra Pond"
     ]
    }
   ]
  },
  {
   "result": null,
   "week": 4,
   "home": "Montville",
   "away": "Dill Dinkers Hatboro",
   "time": "2026-12-30T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 4,
   "home": "Premiere",
   "away": "Ballers Philly",
   "time": "2026-12-30T19:30:00",
   "complete": false
  },
  {
   "result": null,
   "week": 4,
   "home": "Pickleball Kingdom Tinton Falls",
   "away": "Flemington",
   "time": "2026-12-30T19:30:00",
   "complete": false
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
  "Thuy Heng": "276b5c47-aaf3-43e4-b59e-009bc65f355b",
  "Quynh Nguyen": "4b57327b-cf8c-41d3-8b29-6884a8d927f1",
  "Tina Cros": "56a497f1-828c-4bec-ad2f-1ed1add39788",
  "Emily Sheetz": "7760e8c7-d01f-488c-8944-cbf18b8f6952",
  "Natalia Koontz": "ae015f4e-a359-406a-a394-b04d1ec288b7",
  "Jenny Miller": "d014337a-9f8c-4b82-832f-76a3b66856fa",
  "Julia Barskiy": "df9c862e-77bf-4719-9c64-9d5716907ea2"
 },
 "availableSubs": [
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
   "team": "Ballers Philly",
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
  "matchesPlayed": 3,
  "provisionalMatches": 0,
  "weeks": "1",
  "totalPlayers": 96,
  "ratingHistoryWeeks": [
   {
    "week": 1,
    "label": "1",
    "seq": 0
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
  "seasonStatus": "current",
  "singleGender": "Female",
  "podCount": 1,
  "podNames": null,
  "podSource": "schedule",
  "reportedPods": null
 }
};
  DATA.meta.asOf = "2026-12-16T02:41:35.846Z";
  window.DATA = DATA;
  window.CPL_DATASETS = window.CPL_DATASETS || {};
  window.CPL_DATASETS["09475e06"] = DATA;
})();
