const players = [
    { username: "Shadow", kills: 25, deaths: 10, wins: 8 },
    { username: "Ghost", kills: 12, deaths: 15, wins: 3 },
    { username: "Viper", kills: 30, deaths: 5, wins: 10 },
    { username: "Blaze", kills: 18, deaths: 12, wins: 6 },
    { username: "Frost", kills: 8, deaths: 20, wins: 2 }
];
 
players.filter((player)=>{
    if (player.kills >= 15) {
        return player
    }
}).map((Pusername)=>[
    console.log(Pusername.username)
])

const highestNofwins = players.reduce((accu, item)=>{
    if (accu.wins <= item.wins) {
        return item
    } else{
        return accu
    }
}, players[0])
console.log(`Most wins: ${highestNofwins.username}`)

const totalkills = players.reduce((accu, item)=>{
    return accu + item.kills
}, 0)
console.log(totalkills)

const averageNofwins = players.reduce((accu, item)=>{
    return accu + item.wins / players.length
}, 0)
console.log(averageNofwins)
