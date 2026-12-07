// 2026 season data, through Qatar from the free jolpi.ca Ergast-compatible F1 API; finale result and final standings from formula1.com, 2026-12-06.
const DRIVERS = [
 {
  "pos": 1,
  "name": "Andrea Kimi Antonelli",
  "code": "ANT",
  "team": "Mercedes",
  "pts": 442,
  "wins": 10
 },
 {
  "pos": 2,
  "name": "Max Verstappen",
  "code": "VER",
  "team": "Red Bull",
  "pts": 341,
  "wins": 5
 },
 {
  "pos": 3,
  "name": "George Russell",
  "code": "RUS",
  "team": "Mercedes",
  "pts": 294,
  "wins": 3
 },
 {
  "pos": 4,
  "name": "Lando Norris",
  "code": "NOR",
  "team": "McLaren",
  "pts": 284,
  "wins": 3
 },
 {
  "pos": 5,
  "name": "Lewis Hamilton",
  "code": "HAM",
  "team": "Ferrari",
  "pts": 283,
  "wins": 1
 },
 {
  "pos": 6,
  "name": "Charles Leclerc",
  "code": "LEC",
  "team": "Ferrari",
  "pts": 262,
  "wins": 1
 },
 {
  "pos": 7,
  "name": "Oscar Piastri",
  "code": "PIA",
  "team": "McLaren",
  "pts": 200,
  "wins": 0
 },
 {
  "pos": 8,
  "name": "Isack Hadjar",
  "code": "HAD",
  "team": "Red Bull",
  "pts": 130,
  "wins": 0
 },
 {
  "pos": 9,
  "name": "Liam Lawson",
  "code": "LAW",
  "team": "RB F1 Team",
  "pts": 91,
  "wins": 0
 },
 {
  "pos": 10,
  "name": "Pierre Gasly",
  "code": "GAS",
  "team": "Alpine F1 Team",
  "pts": 54,
  "wins": 0
 }
];

const TEAMS = [
 {
  "pos": 1,
  "name": "Mercedes",
  "pts": 736,
  "wins": 13
 },
 {
  "pos": 2,
  "name": "Ferrari",
  "pts": 545,
  "wins": 2
 },
 {
  "pos": 3,
  "name": "Red Bull",
  "pts": 485,
  "wins": 5
 },
 {
  "pos": 4,
  "name": "McLaren",
  "pts": 484,
  "wins": 3
 },
 {
  "pos": 5,
  "name": "RB F1 Team",
  "pts": 116,
  "wins": 0
 },
 {
  "pos": 6,
  "name": "Alpine F1 Team",
  "pts": 89,
  "wins": 0
 },
 {
  "pos": 7,
  "name": "Haas F1 Team",
  "pts": 32,
  "wins": 0
 },
 {
  "pos": 8,
  "name": "Audi",
  "pts": 29,
  "wins": 0
 },
 {
  "pos": 9,
  "name": "Williams",
  "pts": 16,
  "wins": 0
 },
 {
  "pos": 10,
  "name": "Aston Martin",
  "pts": 7,
  "wins": 0
 },
 {
  "pos": 11,
  "name": "Cadillac",
  "pts": 0,
  "wins": 0
 }
];

const RACES = [
 {
  "round": 1,
  "name": "Australian Grand Prix",
  "date": "2026-03-08",
  "place": "Melbourne"
 },
 {
  "round": 2,
  "name": "Chinese Grand Prix",
  "date": "2026-03-15",
  "place": "Shanghai"
 },
 {
  "round": 3,
  "name": "Japanese Grand Prix",
  "date": "2026-03-29",
  "place": "Suzuka"
 },
 {
  "round": 4,
  "name": "Miami Grand Prix",
  "date": "2026-05-03",
  "place": "Miami"
 },
 {
  "round": 5,
  "name": "Canadian Grand Prix",
  "date": "2026-05-24",
  "place": "Montreal"
 },
 {
  "round": 6,
  "name": "Monaco Grand Prix",
  "date": "2026-06-07",
  "place": "Monte Carlo"
 },
 {
  "round": 7,
  "name": "Barcelona Grand Prix",
  "date": "2026-06-14",
  "place": "Barcelona"
 },
 {
  "round": 8,
  "name": "Austrian Grand Prix",
  "date": "2026-06-28",
  "place": "Spielberg"
 },
 {
  "round": 9,
  "name": "British Grand Prix",
  "date": "2026-07-05",
  "place": "Silverstone"
 },
 {
  "round": 10,
  "name": "Belgian Grand Prix",
  "date": "2026-07-19",
  "place": "Spa"
 },
 {
  "round": 11,
  "name": "Hungarian Grand Prix",
  "date": "2026-07-26",
  "place": "Budapest"
 },
 {
  "round": 12,
  "name": "Dutch Grand Prix",
  "date": "2026-08-23",
  "place": "Zandvoort"
 },
 {
  "round": 13,
  "name": "Italian Grand Prix",
  "date": "2026-09-06",
  "place": "Monza"
 },
 {
  "round": 14,
  "name": "Spanish Grand Prix",
  "date": "2026-09-13",
  "place": "Madrid"
 },
 {
  "round": 15,
  "name": "Azerbaijan Grand Prix",
  "date": "2026-09-26",
  "place": "Baku"
 },
 {
  "round": 16,
  "name": "Bahrain Grand Prix in Malaysia",
  "date": "2026-10-04",
  "place": "Kuala Lumpur"
 },
 {
  "round": 17,
  "name": "Singapore Grand Prix",
  "date": "2026-10-11",
  "place": "Marina Bay"
 },
 {
  "round": 18,
  "name": "United States Grand Prix",
  "date": "2026-10-25",
  "place": "Austin"
 },
 {
  "round": 19,
  "name": "Mexico City Grand Prix",
  "date": "2026-11-01",
  "place": "Mexico City"
 },
 {
  "round": 20,
  "name": "Brazilian Grand Prix",
  "date": "2026-11-08",
  "place": "S\u00e3o Paulo"
 },
 {
  "round": 21,
  "name": "Las Vegas Grand Prix",
  "date": "2026-11-22",
  "place": "Las Vegas"
 },
 {
  "round": 22,
  "name": "Qatar Grand Prix",
  "date": "2026-11-29",
  "place": "Lusail"
 },
 {
  "round": 23,
  "name": "Abu Dhabi Grand Prix",
  "date": "2026-12-06",
  "place": "Abu Dhabi"
 }
];
