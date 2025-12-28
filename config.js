// Base Haikal Hw Mods : Copyan Dari Base Dika


const fs = require('fs')
const chalk = require('chalk')




global.gr = 'https://t.me/h20studio'
global.ig = '@h20_scripter' // ubah aja
global.email = 'h20studiobusiness@gmail.com' //serah
global.region = 'indonesia' // serah
//—————「 Set Nama Own & Bot 」—————//
global.ownername = '𝙷20 [𝙱𝙾𝚃]' //ubah jadi nama mu, note tanda ' gausah di hapus!
//=================================================//
global.owner = ['6285724875555'] // ubah aja pake nomor lu
//==========================BY Hw Mods=======================//
global.keyopenai = process.env.OPENAI_API_KEY || '' // JANGAN hardcode API key! Set via environment variable
//====================BY Hw Mods=============================//
global.botname = '𝙷20 [𝙱𝙾𝚃]' //ubah jadi nama bot mu, note tanda ' gausah di hapus!
global.packname = '𝙷20 [𝙱𝙾𝚃]' // ubah aja ini nama sticker
global.author = 'H20 STUDIO' // ubah aja ini nama sticker
global.prefa = ['', '!', '.', ',', '🐤', '🗿']
global.sessionName = 'session' //Gausah Juga
global.sp = '⭔' // Gausah Juga
global.wlcm = []
global.wlcmm = []
global.anticall = true
//=================================================//
//Gausah Juga
global.limitawal = {
	premium: "Infinity",
	free: 100
}
//=================================================//
let file = require.resolve(__filename)
fs.watchFile(file, () => {
	fs.unwatchFile(file)
	console.log(chalk.redBright(`Update'${__filename}'`))
	delete require.cache[file]
	require(file)
})