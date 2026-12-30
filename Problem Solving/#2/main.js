const players = [
    { username: "Shadow", kills: 25, deaths: 10, wins: 8 },
    { username: "Ghost", kills: 12, deaths: 15, wins: 3 },
    { username: "Viper", kills: 30, deaths: 5, wins: 10 },
    { username: "Blaze", kills: 18, deaths: 12, wins: 6 },
    { username: "Frost", kills: 8, deaths: 20, wins: 2 }
];


const atleast10wins = players.filter((player)=>{
    return player.wins >= 10
})
console.log(atleast10wins)

const sortkills = players.sort((a, b)=> b.kills - a.kills)
console.log(sortkills)

const newList = players.map((player)=>{
    return {
        Username: player.username,
        Kills: player.kills
    }
})
console.log(newList)

const AllplayerAtleast5wins = players.every((player)=>{
    return player.wins >= 5
})
console.log(AllplayerAtleast5wins)

const firstplayerwithlessthan10death = players.find((player)=>{
    return player.deaths <= 10
})
console.log(firstplayerwithlessthan10death)
