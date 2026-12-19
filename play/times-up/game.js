(function(){'use strict';
const MANIFEST=[{"p":"assets/amb/base-vine2-p.webp","s":3796,"v":"b0a7687a"},{"p":"assets/amb/base-vine2.webp","s":3748,"v":"8ee8a536"},{"p":"assets/amb/base-vine3-p.webp","s":1296,"v":"1511c2aa"},{"p":"assets/amb/base-vine3.webp","s":1126,"v":"9f613fd0"},{"p":"assets/amb/heads-flag1-p.webp","s":4158,"v":"20a17967"},{"p":"assets/amb/heads-flag1.webp","s":5032,"v":"601b9196"},{"p":"assets/amb/heads-flag3-p.webp","s":1622,"v":"14ff9063"},{"p":"assets/amb/heads-flag3.webp","s":1736,"v":"a2b3b164"},{"p":"assets/amb/heads-flag4-p.webp","s":1624,"v":"7eba4e30"},{"p":"assets/amb/heads-flag4.webp","s":1848,"v":"82becfd4"},{"p":"assets/amb/heads-flag6-p.webp","s":4142,"v":"5dccd428"},{"p":"assets/amb/heads-flag6.webp","s":5818,"v":"eb094d6b"},{"p":"assets/amb/hole-book.webp","s":5606,"v":"02fb4edb"},{"p":"assets/amb/hole-cup.webp","s":3458,"v":"c99794b3"},{"p":"assets/amb/hole-jar.webp","s":3664,"v":"64259282"},{"p":"assets/amb/hole-lampL-p.webp","s":4138,"v":"c3867d56"},{"p":"assets/amb/hole-lampL.webp","s":6622,"v":"36ae7ec9"},{"p":"assets/amb/hole-lampR-p.webp","s":6422,"v":"394ec0eb"},{"p":"assets/amb/hole-lampR.webp","s":12632,"v":"48a0dfe5"},{"p":"assets/amb/hole-watch.webp","s":18278,"v":"8b01c0b6"},{"p":"assets/amb/tea-lan1-p.webp","s":1622,"v":"0854932c"},{"p":"assets/amb/tea-lan1.webp","s":2748,"v":"03e11bea"},{"p":"assets/amb/tea-lan2-p.webp","s":3188,"v":"385984cf"},{"p":"assets/amb/tea-lan2.webp","s":5622,"v":"869de7c9"},{"p":"assets/amb/tea-lan3-p.webp","s":2702,"v":"8b436df8"},{"p":"assets/amb/tea-lan3.webp","s":5660,"v":"95f2aa2c"},{"p":"assets/amb/tea-lan4-p.webp","s":2344,"v":"edae858c"},{"p":"assets/amb/tea-lan4.webp","s":4220,"v":"a2358751"},{"p":"assets/amb/tea-lan5-p.webp","s":2324,"v":"60b1dbb3"},{"p":"assets/amb/tea-lan5.webp","s":4178,"v":"49b17d01"},{"p":"assets/amb/tea-lan6-p.webp","s":3242,"v":"18de233a"},{"p":"assets/amb/tea-lan6.webp","s":5544,"v":"7e7fecb8"},{"p":"assets/amb/tea-lan7-p.webp","s":2860,"v":"b3ec6012"},{"p":"assets/amb/tea-lan7.webp","s":5410,"v":"a5426cdf"},{"p":"assets/amb/tea-lan8-p.webp","s":2222,"v":"38b37a5b"},{"p":"assets/amb/tea-lan8.webp","s":2910,"v":"a24f01ee"},{"p":"assets/anim/cat.win.pack.mp4","s":190832,"v":"e0ee9c59"},{"p":"assets/anim/cat.win.webm","s":216438,"v":"27acf118"},{"p":"assets/anim/caterpillar.idle-hookah.pack.mp4","s":280794,"v":"96c13fd4"},{"p":"assets/anim/caterpillar.idle-hookah.webm","s":302149,"v":"feffcd74"},{"p":"assets/anim/caterpillar.idle-ring.pack.mp4","s":143222,"v":"742fc9f7"},{"p":"assets/anim/caterpillar.idle-ring.webm","s":192726,"v":"2df26b1c"},{"p":"assets/anim/caterpillar.win.pack.mp4","s":157743,"v":"81b838f2"},{"p":"assets/anim/caterpillar.win.webm","s":156204,"v":"ae31d201"},{"p":"assets/anim/clubs.fight-hit.pack.mp4","s":206079,"v":"0b03d1b6"},{"p":"assets/anim/clubs.fight-hit.webm","s":232961,"v":"b5138294"},{"p":"assets/anim/clubs.fight-L.pack.mp4","s":210123,"v":"db0d82de"},{"p":"assets/anim/clubs.fight-L.webm","s":256183,"v":"c7fa28b6"},{"p":"assets/anim/clubs.fight-R.pack.mp4","s":193956,"v":"ddefd50d"},{"p":"assets/anim/clubs.fight-R.webm","s":259297,"v":"1d1b23db"},{"p":"assets/anim/clubs.idle-miss.pack.mp4","s":231614,"v":"f6bba0bb"},{"p":"assets/anim/clubs.idle-miss.webm","s":346185,"v":"9d0b7711"},{"p":"assets/anim/clubs.idle-spit.pack.mp4","s":200875,"v":"66dc235f"},{"p":"assets/anim/clubs.idle-spit.webm","s":267194,"v":"d60a26e4"},{"p":"assets/anim/clubs.idle-yawn.pack.mp4","s":229851,"v":"27b96758"},{"p":"assets/anim/clubs.idle-yawn.webm","s":237872,"v":"fbe3021a"},{"p":"assets/anim/clubs.win.pack.mp4","s":132790,"v":"fa011ec0"},{"p":"assets/anim/clubs.win.webm","s":195441,"v":"4ab933c5"},{"p":"assets/anim/crown.win.pack.mp4","s":167165,"v":"b1d2fb3a"},{"p":"assets/anim/crown.win.webm","s":194040,"v":"301c1d84"},{"p":"assets/anim/diamonds.fight-hit.pack.mp4","s":157583,"v":"59e0060a"},{"p":"assets/anim/diamonds.fight-hit.webm","s":196274,"v":"54966c44"},{"p":"assets/anim/diamonds.fight-L.pack.mp4","s":179594,"v":"4229b3ff"},{"p":"assets/anim/diamonds.fight-L.webm","s":247131,"v":"a20f2d89"},{"p":"assets/anim/diamonds.fight-R.pack.mp4","s":165693,"v":"10b720ea"},{"p":"assets/anim/diamonds.fight-R.webm","s":240967,"v":"bd21cd4c"},{"p":"assets/anim/diamonds.idle-feather.pack.mp4","s":197695,"v":"74a3f8f1"},{"p":"assets/anim/diamonds.idle-feather.webm","s":264230,"v":"8992949b"},{"p":"assets/anim/diamonds.idle-poke.pack.mp4","s":184777,"v":"40871bfb"},{"p":"assets/anim/diamonds.idle-poke.webm","s":247576,"v":"af459773"},{"p":"assets/anim/diamonds.win.pack.mp4","s":122836,"v":"5ce0d438"},{"p":"assets/anim/diamonds.win.webm","s":179782,"v":"c72f5128"},{"p":"assets/anim/hat.win.pack.mp4","s":188162,"v":"2475e018"},{"p":"assets/anim/hat.win.webm","s":335371,"v":"005c1b59"},{"p":"assets/anim/hearts.fight-hit.pack.mp4","s":215493,"v":"9fdc7146"},{"p":"assets/anim/hearts.fight-hit.webm","s":248620,"v":"7d887be8"},{"p":"assets/anim/hearts.fight-L.pack.mp4","s":176687,"v":"05d4778c"},{"p":"assets/anim/hearts.fight-L.webm","s":218358,"v":"1d5c6d18"},{"p":"assets/anim/hearts.fight-R.pack.mp4","s":221422,"v":"abfaaeec"},{"p":"assets/anim/hearts.fight-R.webm","s":309657,"v":"0f8ed8dc"},{"p":"assets/anim/hearts.idle-polish.pack.mp4","s":262972,"v":"f0f1ce9b"},{"p":"assets/anim/hearts.idle-polish.webm","s":303272,"v":"6eb1589b"},{"p":"assets/anim/hearts.idle-yawn.pack.mp4","s":252496,"v":"fd94d0a0"},{"p":"assets/anim/hearts.idle-yawn.webm","s":293825,"v":"b8806e9a"},{"p":"assets/anim/hearts.win.pack.mp4","s":144225,"v":"974b3dfa"},{"p":"assets/anim/hearts.win.webm","s":233494,"v":"bd290636"},{"p":"assets/anim/hole.win.pack.mp4","s":250000,"v":"03b0304c"},{"p":"assets/anim/hole.win.webm","s":283325,"v":"dd98e388"},{"p":"assets/anim/rabbit.bait.pack.mp4","s":1335896,"v":"4afd131a"},{"p":"assets/anim/rabbit.bait.webm","s":2099101,"v":"715be229"},{"p":"assets/anim/rabbit.bigwin.pack.mp4","s":961154,"v":"0b13eada"},{"p":"assets/anim/rabbit.bigwin.webm","s":1560193,"v":"7ec91188"},{"p":"assets/anim/rabbit.bored.pack.mp4","s":1461452,"v":"0e7936ff"},{"p":"assets/anim/rabbit.bored.webm","s":2371379,"v":"c6e4e4c4"},{"p":"assets/anim/rabbit.drink.pack.mp4","s":1631679,"v":"3918aa88"},{"p":"assets/anim/rabbit.drink.webm","s":2912848,"v":"c4aace95"},{"p":"assets/anim/rabbit.flinch.pack.mp4","s":1587830,"v":"12f746e3"},{"p":"assets/anim/rabbit.flinch.webm","s":2583168,"v":"2d92f88b"},{"p":"assets/anim/rabbit.idle.pack.mp4","s":1695691,"v":"be589300"},{"p":"assets/anim/rabbit.idle.webm","s":2309350,"v":"b95db3ff"},{"p":"assets/anim/rabbit.joy.pack.mp4","s":766290,"v":"26ee5713"},{"p":"assets/anim/rabbit.joy.webm","s":1701426,"v":"a3c62f64"},{"p":"assets/anim/rabbit.max.pack.mp4","s":961154,"v":"0b13eada"},{"p":"assets/anim/rabbit.max.webm","s":1560193,"v":"6432ee05"},{"p":"assets/anim/rabbit.multi.pack.mp4","s":1391769,"v":"cfd13670"},{"p":"assets/anim/rabbit.multi.webm","s":2442706,"v":"3afc3796"},{"p":"assets/anim/rabbit.throw.pack.mp4","s":1502847,"v":"95bd393e"},{"p":"assets/anim/rabbit.throw.webm","s":2723847,"v":"6fb3f064"},{"p":"assets/anim/spades.fight-hit.pack.mp4","s":140253,"v":"e227268b"},{"p":"assets/anim/spades.fight-hit.webm","s":166882,"v":"38c104a8"},{"p":"assets/anim/spades.fight-L.pack.mp4","s":186663,"v":"ff00c8c1"},{"p":"assets/anim/spades.fight-L.webm","s":246796,"v":"5dc50697"},{"p":"assets/anim/spades.fight-R.pack.mp4","s":183969,"v":"0346178b"},{"p":"assets/anim/spades.fight-R.webm","s":250561,"v":"bf1e557a"},{"p":"assets/anim/spades.idle-sneeze.pack.mp4","s":172557,"v":"b9d35af6"},{"p":"assets/anim/spades.idle-sneeze.webm","s":217973,"v":"3f6b64e5"},{"p":"assets/anim/spades.idle-trip.pack.mp4","s":193079,"v":"864f7a70"},{"p":"assets/anim/spades.idle-trip.webm","s":272903,"v":"209dd0d1"},{"p":"assets/anim/spades.win.pack.mp4","s":90394,"v":"dd8c8232"},{"p":"assets/anim/spades.win.webm","s":123373,"v":"67336f5d"},{"p":"assets/anim/watch.win.pack.mp4","s":190097,"v":"e4e13da3"},{"p":"assets/anim/watch.win.webm","s":429801,"v":"e6fabc20"},{"p":"assets/audio/bagChime.mp3","s":4747,"v":"5bada18a"},{"p":"assets/audio/bagChime.ogg","s":6328,"v":"7c2d4019"},{"p":"assets/audio/bagSlap.mp3","s":4433,"v":"890f0f02"},{"p":"assets/audio/bagSlap.ogg","s":6111,"v":"08b42b29"},{"p":"assets/audio/bagTrigger.mp3","s":9762,"v":"60ad8485"},{"p":"assets/audio/bagTrigger.ogg","s":9417,"v":"84953657"},{"p":"assets/audio/bigOrder.mp3","s":155629,"v":"35a0cf6d"},{"p":"assets/audio/bigOrder.ogg","s":91421,"v":"620f3e88"},{"p":"assets/audio/broke.mp3","s":11643,"v":"ab9dba0e"},{"p":"assets/audio/broke.ogg","s":11011,"v":"85226c94"},{"p":"assets/audio/buyCancel.mp3","s":1925,"v":"e87c0d5c"},{"p":"assets/audio/buyCancel.ogg","s":4462,"v":"0e6c0ae6"},{"p":"assets/audio/buyConfirm.mp3","s":4433,"v":"97e3e83d"},{"p":"assets/audio/buyConfirm.ogg","s":6008,"v":"f07f4e93"},{"p":"assets/audio/clang.mp3","s":4747,"v":"af0454d5"},{"p":"assets/audio/clang.ogg","s":6639,"v":"8aad9b51"},{"p":"assets/audio/click.mp3","s":1925,"v":"e87c0d5c"},{"p":"assets/audio/click.ogg","s":4462,"v":"0e6c0ae6"},{"p":"assets/audio/countBell.mp3","s":9135,"v":"b3f6dc47"},{"p":"assets/audio/countBell.ogg","s":9503,"v":"45a8e30b"},{"p":"assets/audio/countBoom.mp3","s":4433,"v":"890f0f02"},{"p":"assets/audio/countBoom.ogg","s":6111,"v":"08b42b29"},{"p":"assets/audio/deposit.mp3","s":4433,"v":"97e3e83d"},{"p":"assets/audio/deposit.ogg","s":6008,"v":"f07f4e93"},{"p":"assets/audio/fanfare0.mp3","s":155629,"v":"35a0cf6d"},{"p":"assets/audio/fanfare0.ogg","s":91421,"v":"cd672746"},{"p":"assets/audio/fanfare1.mp3","s":155629,"v":"35a0cf6d"},{"p":"assets/audio/fanfare1.ogg","s":91421,"v":"43849f2a"},{"p":"assets/audio/fanfare2.mp3","s":155629,"v":"35a0cf6d"},{"p":"assets/audio/fanfare2.ogg","s":91421,"v":"a08cbf00"},{"p":"assets/audio/fanfare3.mp3","s":155629,"v":"35a0cf6d"},{"p":"assets/audio/fanfare3.ogg","s":91421,"v":"32b036d8"},{"p":"assets/audio/fanfare4.mp3","s":155629,"v":"35a0cf6d"},{"p":"assets/audio/fanfare4.ogg","s":91421,"v":"f59a9e5b"},{"p":"assets/audio/lastTick.mp3","s":5060,"v":"9006ff0e"},{"p":"assets/audio/lastTick.ogg","s":6997,"v":"16b8ecbd"},{"p":"assets/audio/line.mp3","s":4433,"v":"97e3e83d"},{"p":"assets/audio/line.ogg","s":6008,"v":"f07f4e93"},{"p":"assets/audio/lose.mp3","s":11643,"v":"ab9dba0e"},{"p":"assets/audio/lose.ogg","s":11011,"v":"85226c94"},{"p":"assets/audio/musicBase.mp3","s":467741,"v":"166e6d5f"},{"p":"assets/audio/musicBase.ogg","s":343241,"v":"6ca43804"},{"p":"assets/audio/musicRush.mp3","s":384045,"v":"67db6d68"},{"p":"assets/audio/musicRush.ogg","s":272824,"v":"35f43c4e"},{"p":"assets/audio/ping.mp3","s":4747,"v":"5bada18a"},{"p":"assets/audio/ping.ogg","s":6328,"v":"7c2d4019"},{"p":"assets/audio/reelStop.mp3","s":4433,"v":"890f0f02"},{"p":"assets/audio/reelStop.ogg","s":6111,"v":"08b42b29"},{"p":"assets/audio/rush1.mp3","s":9762,"v":"60ad8485"},{"p":"assets/audio/rush1.ogg","s":9417,"v":"84953657"},{"p":"assets/audio/rush2.mp3","s":9762,"v":"60ad8485"},{"p":"assets/audio/rush2.ogg","s":9417,"v":"84953657"},{"p":"assets/audio/rush3.mp3","s":9762,"v":"60ad8485"},{"p":"assets/audio/rush3.ogg","s":9417,"v":"84953657"},{"p":"assets/audio/rushEnd.mp3","s":9135,"v":"b3f6dc47"},{"p":"assets/audio/rushEnd.ogg","s":9503,"v":"45a8e30b"},{"p":"assets/audio/sizzle.mp3","s":1925,"v":"3eae083d"},{"p":"assets/audio/sizzle.ogg","s":4443,"v":"e90dded6"},{"p":"assets/audio/spin.mp3","s":6941,"v":"f757ea0b"},{"p":"assets/audio/spin.ogg","s":7763,"v":"a0aec648"},{"p":"assets/audio/spinBed.mp3","s":56886,"v":"3eb7e280"},{"p":"assets/audio/spinBed.ogg","s":42184,"v":"1c250e3d"},{"p":"assets/audio/splat.mp3","s":4747,"v":"af0454d5"},{"p":"assets/audio/splat.ogg","s":6639,"v":"8aad9b51"},{"p":"assets/audio/tease.mp3","s":18853,"v":"c4d4d51a"},{"p":"assets/audio/tease.ogg","s":13892,"v":"f3df1465"},{"p":"assets/audio/tick.mp3","s":1925,"v":"3eae083d"},{"p":"assets/audio/tick.ogg","s":4443,"v":"e90dded6"},{"p":"assets/audio/watchVanish.mp3","s":6941,"v":"b4144b1f"},{"p":"assets/audio/watchVanish.ogg","s":8100,"v":"fb96b083"},{"p":"assets/audio/whoosh.mp3","s":5687,"v":"d7aed6b5"},{"p":"assets/audio/whoosh.ogg","s":7596,"v":"4172d321"},{"p":"assets/audio/winSmall.mp3","s":7881,"v":"66172600"},{"p":"assets/audio/winSmall.ogg","s":9384,"v":"c3e4536f"},{"p":"assets/audio/winTiny.mp3","s":4433,"v":"97e3e83d"},{"p":"assets/audio/winTiny.ogg","s":6008,"v":"f07f4e93"},{"p":"assets/bg/base.webp","s":193618,"v":"7b6a4f98"},{"p":"assets/bg/ground-base.webp","s":41382,"v":"7b587f69"},{"p":"assets/bg/ground-heads.webp","s":27262,"v":"ced9bdb9"},{"p":"assets/bg/ground-hole.webp","s":47264,"v":"e53f7320"},{"p":"assets/bg/ground-tea.webp","s":52846,"v":"5aab4df9"},{"p":"assets/letters/curious.webp","s":208172,"v":"e04f207b"},{"p":"assets/letters/curiouser.webp","s":162110,"v":"639b1332"},{"p":"assets/letters/digits.json","s":460,"v":"9c5fee84"},{"p":"assets/letters/digits.webp","s":153782,"v":"0fea8162"},{"p":"assets/letters/down-the-rabbit-hole.webp","s":132270,"v":"4f1393b0"},{"p":"assets/letters/drink-me.webp","s":178894,"v":"d61d83cc"},{"p":"assets/letters/features.webp","s":33510,"v":"49b4ca12"},{"p":"assets/letters/free-spins.webp","s":46284,"v":"31d5e8a9"},{"p":"assets/letters/hole-wipe.webp","s":363846,"v":"aa9a6ae3"},{"p":"assets/letters/how-it-works.webp","s":26936,"v":"cb600154"},{"p":"assets/letters/mad-as-a-hatter.webp","s":152272,"v":"7d26be0a"},{"p":"assets/letters/mad-tea-party.webp","s":200118,"v":"24c7f946"},{"p":"assets/letters/now-or-never.webp","s":152692,"v":"af1cd0b9"},{"p":"assets/letters/off-the-clock.webp","s":150626,"v":"413a6bb9"},{"p":"assets/letters/off-with-their-heads.webp","s":135808,"v":"abc1b92b"},{"p":"assets/letters/rabbit-holes.webp","s":33394,"v":"72346ec2"},{"p":"assets/letters/running-late.webp","s":156078,"v":"3a8ba806"},{"p":"assets/letters/settings.webp","s":32958,"v":"d74c2867"},{"p":"assets/letters/times-up.webp","s":162922,"v":"2d11c53f"},{"p":"assets/loader/hooligans-logo.webp","s":13818,"v":"10e92930"},{"p":"assets/loader/title-hood.svg","s":3133,"v":"51565af7"},{"p":"assets/rabbit/clips.json","s":1179,"v":"2bcadd2f"},{"p":"assets/rabbit/pose-bait.webp","s":73966,"v":"e7ac4f36"},{"p":"assets/rabbit/pose-bigwin.webp","s":76654,"v":"8d9c6d21"},{"p":"assets/rabbit/pose-bored.webp","s":81636,"v":"0b632c79"},{"p":"assets/rabbit/pose-drink.webp","s":123868,"v":"7a18d9ed"},{"p":"assets/rabbit/pose-flinch.webp","s":75522,"v":"c3acb71c"},{"p":"assets/rabbit/pose-idle.webp","s":87910,"v":"c105d586"},{"p":"assets/rabbit/pose-joy.webp","s":83640,"v":"ecefc458"},{"p":"assets/rabbit/pose-max.webp","s":104764,"v":"8bebd142"},{"p":"assets/rabbit/pose-multi.webp","s":68604,"v":"817a9d61"},{"p":"assets/rabbit/pose-throw.webp","s":80168,"v":"826db607"},{"p":"assets/scenes/curious-p.webp","s":148204,"v":"f2b59390"},{"p":"assets/scenes/curious.webp","s":173512,"v":"e3c7c51a"},{"p":"assets/scenes/curiouser-p.webp","s":155280,"v":"c4e3a0fa"},{"p":"assets/scenes/curiouser.webp","s":201244,"v":"bbd3d651"},{"p":"assets/scenes/end-p.webp","s":106088,"v":"a82d5277"},{"p":"assets/scenes/end.webp","s":283492,"v":"f3210285"},{"p":"assets/scenes/hatter-p.webp","s":91224,"v":"8f68c258"},{"p":"assets/scenes/hatter.webp","s":255148,"v":"2dce4a5e"},{"p":"assets/scenes/intro-1-p.webp","s":79602,"v":"87f015da"},{"p":"assets/scenes/intro-1.webp","s":192676,"v":"7f30aa5c"},{"p":"assets/scenes/intro-2-p.webp","s":91396,"v":"b0b215e8"},{"p":"assets/scenes/intro-2.webp","s":258910,"v":"1db13a43"},{"p":"assets/scenes/intro-3-p.webp","s":163264,"v":"1c7b0282"},{"p":"assets/scenes/intro-3.webp","s":162294,"v":"8441356a"},{"p":"assets/scenes/max-p.webp","s":164476,"v":"2e9f79fd"},{"p":"assets/scenes/max.webp","s":205390,"v":"338b3734"},{"p":"assets/scenes/offclock-p.webp","s":90842,"v":"1c186f41"},{"p":"assets/scenes/offclock.webp","s":242890,"v":"00bdd192"},{"p":"assets/sprite/cat.win.0.webp","s":126418,"v":"901f5ca6"},{"p":"assets/sprite/caterpillar.idle-hookah.0.webp","s":486522,"v":"b9ff4d35"},{"p":"assets/sprite/caterpillar.idle-ring.0.webp","s":179138,"v":"aede79e5"},{"p":"assets/sprite/caterpillar.win.0.webp","s":109068,"v":"74c2a3ae"},{"p":"assets/sprite/clubs.fight-hit.0.webp","s":245406,"v":"9a8f2461"},{"p":"assets/sprite/clubs.fight-L.0.webp","s":228620,"v":"4ded6f93"},{"p":"assets/sprite/clubs.fight-R.0.webp","s":220550,"v":"a4efe6ed"},{"p":"assets/sprite/clubs.idle-miss.0.webp","s":261710,"v":"41ccd6cb"},{"p":"assets/sprite/clubs.idle-spit.0.webp","s":220798,"v":"8d750cb2"},{"p":"assets/sprite/clubs.idle-yawn.0.webp","s":260200,"v":"005beff5"},{"p":"assets/sprite/clubs.win.0.webp","s":75586,"v":"13f5e726"},{"p":"assets/sprite/crown.win.0.webp","s":101192,"v":"f998cf47"},{"p":"assets/sprite/diamonds.fight-hit.0.webp","s":189914,"v":"62bd8504"},{"p":"assets/sprite/diamonds.fight-L.0.webp","s":211372,"v":"f6f3b096"},{"p":"assets/sprite/diamonds.fight-R.0.webp","s":198286,"v":"bfcf5c12"},{"p":"assets/sprite/diamonds.idle-feather.0.webp","s":245504,"v":"3aae80cc"},{"p":"assets/sprite/diamonds.idle-poke.0.webp","s":229914,"v":"13c3a1b4"},{"p":"assets/sprite/diamonds.win.0.webp","s":85782,"v":"2268d8c4"},{"p":"assets/sprite/hat.win.0.webp","s":110352,"v":"5ec0daaa"},{"p":"assets/sprite/hearts.fight-hit.0.webp","s":269724,"v":"fd75bcaf"},{"p":"assets/sprite/hearts.fight-L.0.webp","s":187762,"v":"d0f9261c"},{"p":"assets/sprite/hearts.fight-R.0.webp","s":233624,"v":"1842b46b"},{"p":"assets/sprite/hearts.idle-polish.0.webp","s":323868,"v":"34a089d4"},{"p":"assets/sprite/hearts.idle-yawn.0.webp","s":324462,"v":"aa417ccc"},{"p":"assets/sprite/hearts.win.0.webp","s":77874,"v":"dac20d44"},{"p":"assets/sprite/hole.win.0.webp","s":116188,"v":"c9992370"},{"p":"assets/sprite/rabbit.bait.0.webp","s":1561712,"v":"38beb0e0"},{"p":"assets/sprite/rabbit.bigwin.0.webp","s":1803892,"v":"42a0a750"},{"p":"assets/sprite/rabbit.bored.0.webp","s":1720716,"v":"62f0844a"},{"p":"assets/sprite/rabbit.drink.0.webp","s":1898770,"v":"e82ec367"},{"p":"assets/sprite/rabbit.flinch.0.webp","s":1824512,"v":"cff2d765"},{"p":"assets/sprite/rabbit.idle.0.webp","s":2399856,"v":"85007887"},{"p":"assets/sprite/rabbit.joy.0.webp","s":1144080,"v":"1aed833a"},{"p":"assets/sprite/rabbit.max.0.webp","s":1803892,"v":"42a0a750"},{"p":"assets/sprite/rabbit.multi.0.webp","s":1621634,"v":"a5a4b740"},{"p":"assets/sprite/rabbit.throw.0.webp","s":1713292,"v":"7706356a"},{"p":"assets/sprite/spades.fight-hit.0.webp","s":181472,"v":"99256e38"},{"p":"assets/sprite/spades.fight-L.0.webp","s":227484,"v":"26dd3c45"},{"p":"assets/sprite/spades.fight-R.0.webp","s":211104,"v":"98a6820f"},{"p":"assets/sprite/spades.idle-sneeze.0.webp","s":211412,"v":"6822e4e0"},{"p":"assets/sprite/spades.idle-trip.0.webp","s":229998,"v":"c23a25f0"},{"p":"assets/sprite/spades.win.0.webp","s":60146,"v":"e2fbfdc0"},{"p":"assets/sprite/watch.win.0.webp","s":124880,"v":"e73e5ea6"},{"p":"assets/stage5/bg-1.webp","s":464630,"v":"a9015e59"},{"p":"assets/stage5/bg-2.webp","s":309810,"v":"b54e6b05"},{"p":"assets/stage5/bg-3.webp","s":333602,"v":"d743c3fb"},{"p":"assets/stage5/logo.webp","s":169202,"v":"2b4458d2"},{"p":"assets/stage5/tier-big.webp","s":318384,"v":"485a0578"},{"p":"assets/stage5/tier-huge.webp","s":348566,"v":"c1cc3c58"},{"p":"assets/stage5/tier-max.webp","s":411556,"v":"9b951b6f"},{"p":"assets/stage5/title-1.webp","s":104070,"v":"1e510388"},{"p":"assets/stage5/title-2.webp","s":88288,"v":"593c7de0"},{"p":"assets/stage5/title-3.webp","s":95536,"v":"11022b53"},{"p":"assets/sym/cat.webp","s":41956,"v":"46315b7b"},{"p":"assets/sym/caterpillar.webp","s":37604,"v":"0d0b4b9e"},{"p":"assets/sym/clubs.webp","s":28826,"v":"be66f14d"},{"p":"assets/sym/crown.webp","s":38128,"v":"b44cfeeb"},{"p":"assets/sym/diamonds.webp","s":26102,"v":"7a1b0f7c"},{"p":"assets/sym/hat.webp","s":36878,"v":"a3f6d1eb"},{"p":"assets/sym/hearts.webp","s":25978,"v":"2720420f"},{"p":"assets/sym/hole.webp","s":46386,"v":"44d535bf"},{"p":"assets/sym/spades.webp","s":22376,"v":"a96941f9"},{"p":"assets/sym/watch-red.webp","s":57968,"v":"12936955"},{"p":"assets/sym/watch.webp","s":59620,"v":"7fd91458"},{"p":"assets/symidle/cat-char.webp","s":17372,"v":"1aab9e34"},{"p":"assets/symidle/cat-grin.webp","s":6092,"v":"148943a0"},{"p":"assets/symidle/cat-tile.webp","s":29806,"v":"d2c91c5f"},{"p":"assets/symidle/caterpillar-char.webp","s":11406,"v":"113b11b8"},{"p":"assets/symidle/caterpillar-mask.webp","s":258,"v":"04662020"},{"p":"assets/symidle/caterpillar-tile.webp","s":29176,"v":"8bdb9c39"},{"p":"assets/symidle/clubs-char.webp","s":16810,"v":"127db776"},{"p":"assets/symidle/clubs-letter.webp","s":5858,"v":"1755d1b0"},{"p":"assets/symidle/clubs-tile.webp","s":14660,"v":"cd66d8fc"},{"p":"assets/symidle/crown-body.webp","s":62734,"v":"7af0a358"},{"p":"assets/symidle/crown-char.webp","s":21300,"v":"fc06298b"},{"p":"assets/symidle/crown-shine.webp","s":6764,"v":"e4418c21"},{"p":"assets/symidle/crown-tile.webp","s":20504,"v":"7ba2582f"},{"p":"assets/symidle/diamonds-char.webp","s":13680,"v":"d72334b8"},{"p":"assets/symidle/diamonds-letter.webp","s":5428,"v":"457aec3f"},{"p":"assets/symidle/diamonds-tile.webp","s":13480,"v":"03d84de9"},{"p":"assets/symidle/hat-char.webp","s":23272,"v":"4514b715"},{"p":"assets/symidle/hat-cup.webp","s":6116,"v":"84634e83"},{"p":"assets/symidle/hat-tile.webp","s":19184,"v":"439a96e5"},{"p":"assets/symidle/hearts-char.webp","s":19588,"v":"a403f169"},{"p":"assets/symidle/hearts-letter.webp","s":5704,"v":"4b4c934e"},{"p":"assets/symidle/hearts-tile.webp","s":10688,"v":"bea850b9"},{"p":"assets/symidle/hole-char.webp","s":28694,"v":"d97acf51"},{"p":"assets/symidle/hole-plate.webp","s":8132,"v":"d02c3830"},{"p":"assets/symidle/hole-tile.webp","s":48208,"v":"1a82d756"},{"p":"assets/symidle/spades-char.webp","s":10800,"v":"b05730a4"},{"p":"assets/symidle/spades-letter.webp","s":6204,"v":"a3ad6b01"},{"p":"assets/symidle/spades-tile.webp","s":12368,"v":"1642b877"},{"p":"assets/ui/btn-auto.webp","s":7484,"v":"41b880dd"},{"p":"assets/ui/btn-bonus.webp","s":9508,"v":"6792bcf3"},{"p":"assets/ui/btn-h.webp","s":8186,"v":"fdc58676"},{"p":"assets/ui/btn-info.webp","s":3628,"v":"a65e9629"},{"p":"assets/ui/btn-menu.webp","s":4958,"v":"e2a2767d"},{"p":"assets/ui/btn-minus.webp","s":4036,"v":"03437af3"},{"p":"assets/ui/btn-plus.webp","s":4686,"v":"837da8d3"},{"p":"assets/ui/btn-settings.webp","s":6618,"v":"b13ce3e1"},{"p":"assets/ui/btn-sound.webp","s":5982,"v":"d8002674"},{"p":"assets/ui/btn-spin.webp","s":15088,"v":"fefbc239"},{"p":"assets/ui/btn-turbo-2.webp","s":6528,"v":"25960c8c"},{"p":"assets/ui/btn-turbo-off.webp","s":5534,"v":"68f19b49"},{"p":"assets/ui/btn-turbo.webp","s":5906,"v":"542d88d7"},{"p":"assets/ui/frame.webp","s":115050,"v":"3e7ce229"},{"p":"assets/ui/layout.json","s":3416,"v":"2992906c"},{"p":"assets/ui/plate-1.webp","s":6110,"v":"b4a06524"},{"p":"assets/ui/plate-2.webp","s":5794,"v":"b29f4c11"},{"p":"assets/ui/plate-3.webp","s":5404,"v":"dd9da9c6"},{"p":"assets/ui/slab-face.webp","s":3794,"v":"863f1a79"},{"p":"assets/ui/slab.webp","s":6414,"v":"77e933bf"},{"p":"assets/ui/tier-well.webp","s":1072,"v":"63782383"},{"p":"assets/ui/win-dust.webp","s":1252,"v":"ac94149b"},{"p":"assets/ui/win-frame-corners.webp","s":12434,"v":"02c2c3c4"},{"p":"assets/ui/win-frame.webp","s":19416,"v":"3b0bdd3d"},{"p":"assets/ui/win-twinkle.webp","s":2190,"v":"ff8b7875"}];
// ---- 00-config.js
// API base: ?rgs= (local testing), else FRIES5_RGS at build time, else the live casino.
const Q = new URLSearchParams(location.search);
const LIVE_RGS = 'https://demo-rgs.invalid';
const BUILD_RGS = 'https://demo-rgs.invalid';
const LOCAL_PAGE = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
function pickRgs() { const q = Q.get('rgs'); if (LOCAL_PAGE && q && /^https?:\/\//.test(q)) return q.replace(/\/+$/, ''); return BUILD_RGS.startsWith('http') ? BUILD_RGS : LIVE_RGS; }
const RGS = pickRgs();
const TEST_SPEED = LOCAL_PAGE && +Q.get('speed') > 0 ? +Q.get('speed') : 1;   // ?speed=0.1 runs the animations 10x faster, local pages only
// The game no longer follows the device's "Reduce Motion" setting (Oz 2026-11-22: on his phone "most animations are broken, we
// don't see the graffiti can, and the timing is weird"). With that setting on, the game used to drop the spray can, freeze Hank,
// stop the symbol animations and shorten pauses, which reads as a broken game, not a calmer one. A slot is its animation; every
// device now gets the same game. RM stays as a constant so the reduced paths are easy to bring back behind a setting.
const RM = false;
const UA = navigator.userAgent;
const APPLE_MOBILE = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const SAFARI = /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(UA);
// Safari paints a layer taller than 2048 device pixels in tiles, and an iPhone short of memory lets tiles go blank while the layer moves:
// a reel strip was 20 symbols tall (about 4200 px on an iPhone), so its symbols vanished mid-spin. Each symbol gets a small layer of its own there (css .own-layers);
// the slam-down drop (art pass 2) moves each symbol on its own, so this still holds.
if (APPLE_MOBILE || SAFARI || Q.has('ownlayers')) document.documentElement.classList.add('own-layers');
let STILLS = Q.has('stills');   // held poses and CSS squash instead of clips
let PACKED = !STILLS && LOCAL_PAGE && Q.has('packed');   // H.264 clips with alpha packed beside the colour: kept for testing only (?packed=1 on local pages)
let SPRITES = !STILLS && !PACKED && (APPLE_MOBILE || SAFARI || (LOCAL_PAGE && Q.has('sprites')));   // no VP9 alpha: WebP sprite sheets, no video decoder at all; ?sprites=1 forces it on local pages

const API = 1e6;
const SID_KEY = 'timesup.sid', BET_KEY = 'timesup.bet', MUTE_KEY = 'timesup.mute', TURBO_KEY = 'timesup.turbo', VOL_KEY = 'timesup.vol';
const SID_RE = /^[A-Za-z0-9_-]{16,64}$/;
const SYM = ['hat','cat','crown','caterpillar','hearts','spades','clubs','diamonds','hole','watch'];
const PREMIUM = 4;   // symbols 0 to 3 are the Wonderland characters; 4 to 7 the card guards
const SYMBOL_NAME = { 0: "Hatter's Hat", 1: 'Cheshire Cat', 2: "Queen's Crown", 3: 'Caterpillar', 4: 'Hearts Guard', 5: 'Spades Guard', 6: 'Clubs Guard', 7: 'Diamonds Guard', 8: 'Rabbit Hole', 9: 'Stopwatch' };   // the math still calls these by the FRIES food names; only what the player reads changes
const LOOPED = new Set([]);   // the Rabbit's bait clip plays once (FRIES looped its tease)
const BORED_AFTER = 8000, DRINK_MIN = 20000, DRINK_SPAN = 20000;   // Time's Up: bored after 8 s with no spin (once per wait), a Drink Me sip every 20 to 40 s of idle
const SCRATCH_MIN = 9000, SCRATCH_SPAN = 7000;   // Hank breathes at rest, and every 9 to 16 seconds scratches or wipes his hands on his apron (was a frozen frame and one scratch every 22 to 38 s; player feedback: the mascot is lifeless)
const BG_OF_TIER = { 0: 'base', 1: 'hole', 2: 'tea', 3: 'heads' };
const THEME_OF_TIER = { 0: 'theme-base', 1: 'theme-hole', 2: 'theme-tea', 3: 'theme-heads' };
const WIN_TIERS = [[10, 'Curious'], [50, 'Curiouser'], [250, 'Mad As A Hatter'], [1000, 'Off The Clock']];   // the top tier, Time's Up, is the max win
const MAX_TIER_NAME = "Time's Up";
// the three bonuses, by the math's Rush tier (3, 4 or 5 Rabbit Holes); the math still sends the FRIES Rush names
const BONUS = { 1: { name: 'Down The Rabbit Hole', holes: 3 }, 2: { name: 'Mad Tea Party', holes: 4 }, 3: { name: 'Off With Their Heads', holes: 5 } };
const bonusName = r => (r && BONUS[r.tier] ? BONUS[r.tier].name : (r && r.name) || '');
const LOTTERY = new Set(['BON']);
const BUY_ORDER = ['SALT', 'ORDER', 'BON', 'LUNCH', 'DINNER'];
const ARMABLE = new Set(['SALT', 'ORDER', 'BON']);   // buys that stay on, spin after spin
const ARM_CONFIRM = new Set(['ORDER', 'BON']);   // the dear ones ask once before they switch on (Oz 2026-11-18: the Secret Menu buys are switches too)
// Time's Up v2 math facts for the rules page (times-up-v2.json): the values a watch can show (weight above 0), the timers per
// bonus and tier, and what each bonus opens with. The API does not send these.
const TU_RULES = {
  values: { S: [1, 2, 3], M: [5, 10, 15, 20, 25, 50], L: [25, 50, 75, 100, 250] },
  timers: { 1: { S: 3, M: 2, L: 1 }, 2: { S: 4, M: 3, L: 2 }, 3: { S: 5, M: 4, L: 3 } },
  openers: { 1: '1 Small watch, timer 2', 2: '1 Small watch, timer 2, and 1 Medium watch, timer 5', 3: '3 Medium or Large watches on random cells, timer 5 each' },
};

// ---- 10-util.js
const $ = id => document.getElementById(id);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private window: keep going without it */ } },
};

// One clock for every pause: turbo and a slam (press Spin while it plays) shorten pauses already running.
const TURBO = 2.2;
// sup = Super Turbo: turbo pace, and every reel lands at the same moment.
// hold = Spin or Space is being held down: a temporary Super Turbo for as long as it is held (Oz 2026-11-21: "like a hold down for
// turbo button"). It does not touch the player's own speed setting, which is kept in _turbo and _sup.
const Time = { _turbo: false, _sup: false, hold: false, slam: false,
  get turbo() { return this._turbo || this.hold; }, set turbo(v) { this._turbo = !!v; },
  get sup() { return this._sup || this.hold; }, set sup(v) { this._sup = !!v; } };
// how much faster than written a Hank clip runs right now: the same clock as every pause (turbo, and a skip's x6), so his arm and
// the baskets it throws stay together when a spin is skipped (Oz 2026-11-21). Browsers play video up to 16x.
// A skip no longer runs him nine times as fast: that read as Hank "tweaking out" (Oz 2026-11-23). His clip goes up to about three
// times its pace at most, and the baskets wait for his arm (Hank.reach), so the two still leave together.
const clipSpeed = (r, cap) => Math.min(cap || 3.2, r * turboRate() * (Time.slam ? 1.6 : 1));   // cap: a dud throw may run faster (art pass)
const turboRate = () => (Time.turbo ? TURBO : 1);   // the factor video clips use, so a clip and its wait stay together
const rate = () => turboRate() * (Time.slam ? 6 : 1) / TEST_SPEED;
async function wait(ms) { let left = ms; while (left > 0) { const r = rate(), step = Math.min(left / r, 30); await sleep(Math.max(step, 1)); left -= Math.max(step, 1) * r; } }

const fmtMoney = units => (units / API).toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtX = x => (+x).toLocaleString('en-US', { minimumFractionDigits: (+x >= 100 || Number.isInteger(+x)) ? 0 : 2, maximumFractionDigits: +x >= 100 ? 0 : 2 }) + 'x';   // 25,000x and 36.05x, never 25,000.00x
const fmtPrice = n => (+n).toLocaleString('en-US', { maximumFractionDigits: 2 }) + 'x';
const fmtPlain = n => (+n).toLocaleString('en-US', { maximumFractionDigits: 2 });
const tokenText = v => v == null || v === '' || +v === 1 ? '' : 'x' + v;   // A8-WINS (mock reviews r1 r3, and the rules): a plain watch (x1) shows no multiplier plate, on the board or anywhere else

// long numbers shrink to fit their ticket instead of being cut off
function fitText(e, text, room) { e.textContent = text; e.style.setProperty('--k', Math.min(1, room / text.length).toFixed(3)); }

const TRACE = [];
function trace(ev, data) { TRACE.push({ ev, data, t: Math.round(performance.now()) }); if (!LOCAL_PAGE && TRACE.length > 4000) TRACE.splice(0, 1000); }

const toastEl = () => $('toast'); let toastT = 0;
function toast(msg, ms = 3200, sticky = false) { const t = toastEl(); t.textContent = msg; t.classList.add('on'); trace('toast', msg); clearTimeout(toastT); if (!sticky) toastT = setTimeout(() => t.classList.remove('on'), ms); }
function toastClear() { clearTimeout(toastT); toastEl().classList.remove('on'); }

// ---- 20-api.js
// Server client. Every number the player sees about money starts here.
class ApiError extends Error { constructor(code, status, message) { super(message || code); this.code = code; this.status = status; } }

const CALL_TIMEOUT_MS = 20000;
async function rawCall(path, body) {
  // a hung request counts as a lost connection: the caller asks the server what happened
  const signal = AbortSignal.timeout ? AbortSignal.timeout(CALL_TIMEOUT_MS) : undefined;
  let res;
  try {
    res = await fetch(RGS + path, Object.assign({ signal }, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}));
  } catch (e) { throw new ApiError('ERR_NET', 0, e && e.name === 'TimeoutError' ? 'timeout' : 'network'); }
  const j = await res.json().catch(() => null);
  if (!j && signal && signal.aborted) throw new ApiError('ERR_NET', 0, 'timeout');
  if (!res.ok || !j || j.error) throw new ApiError((j && j.code) || 'ERR_HTTP', res.status, j && j.message);
  return j;
}

// ERR_RATE: the contract says wait 60ms and retry. The player sees it if it keeps happening.
async function apiCall(path, body) {
  for (let i = 0; ; i++) {
    try { return await rawCall(path, body); }
    catch (e) {
      if (e.code !== 'ERR_RATE' || i >= 20) throw e;
      if (i >= 1) toast('The server is busy. Retrying...', 1500);
      trace('rateRetry', { path, i });
      await sleep(60 + i * 40);
    }
  }
}

function makeSid() { const b = new Uint8Array(12); crypto.getRandomValues(b); return 't' + Array.from(b, x => x.toString(16).padStart(2, '0')).join(''); }
function loadSid() {
  let id = store.get(SID_KEY);
  if (!id || id[0] !== 't' || !SID_RE.test(id)) { id = makeSid(); store.set(SID_KEY, id); }
  return id;
}

const Server = {
  sid: null,
  game: () => apiCall('/game?game=timesup').then(g => { const L = { BASE: 'Spin', SALT: 'Drink Me', ORDER: 'Running Late', LUNCH: 'Down The Rabbit Hole', DINNER: 'Mad Tea Party', BON: 'Now Or Never' }; ((g && g.modes) || []).forEach(m => { if (L[m.name]) m.label = L[m.name]; }); return g; }),
  auth: () => apiCall('/wallet/authenticate', { sessionID: Server.sid }),
  deposit: amount => apiCall('/wallet/deposit', { sessionID: Server.sid, amount }),
  play: (mode, amount, cost) => apiCall('/wallet/play', { sessionID: Server.sid, mode, amount, cost }),
  endRound: () => apiCall('/wallet/end-round', { sessionID: Server.sid }),
  balance: () => apiCall('/wallet/balance', { sessionID: Server.sid }),
  history: () => apiCall('/wallet/history', { sessionID: Server.sid, limit: 100 }),
};

const ERR_TEXT = {
  ERR_IPB: 'Not enough play money for that.',
  ERR_GEN: 'Server error. No money moved. Try again.',
  ERR_GLE: 'The casino is full right now. Try again in a while.',
  ERR_RATE: 'Too many spins at once. Give it a second.',
  ERR_NET: 'Cannot reach the server. Check your connection.',
  ERR_HTTP: 'The server sent something unexpected. Try again.',
  ERR_IS: 'Your session was not found. Reconnecting...',
  ERR_STALE: 'The menu just changed. Nothing was charged. Check the new price and try again.',
  GAME_DOWN: 'The game is down for a moment. Nothing was charged. Try again soon.',
};
function errText(e) {
  if (e.code === 'ERR_GLE' && e.status !== 429) return 'You reached the $1,000,000 play-money limit.';
  return ERR_TEXT[e.code] || ('Server said no: ' + (e.message || e.code));
}

// ---- 30-audio.js
// Sounds. Sound effects: ElevenLabs takes brought in by tools/sfx/import_el.py. Music: Suno tracks cut by tools/sfx/suno_loop.py (both 2026-11-18; the code-made set from tools/sfx/make_all.py is in git history):
// no samples, nothing downloaded, nothing to license. They arrive after the board is up (loadLateAssets) and are
// decoded once the first tap has started audio. Until a sound's file is in, its old synthesised version plays instead.
// the music sits above the effects (Oz 2026-11-18): at the default sliders it plays at 0.44, the effects bus at 0.33
const MASTER_VOL = 0.55, SFX_GAIN = 0.6, MUSIC_GAIN = 1.0, MUSIC_KEY = 'timesup.music', MUSIC_VOL_KEY = 'timesup.musicvol';
const STAMPEDE_PEAK = 1.38;   // seconds into stampede.ogg where the crowd is loudest
const AUDIO_EXT = (() => { try { const a = document.createElement('audio'); return a.canPlayType('audio/ogg; codecs="vorbis"') === 'probably' ? 'ogg' : 'mp3'; } catch (e) { return 'mp3'; } })();
// loop files hold LOOP_PAD seconds of wrap-around on both ends; the loop itself is exactly this long (tools/sfx/loops.json)
const LOOP_PAD = 0.25, LOOPS = { spinBed: 3, sizzleBed: 5, musicBase: 38.400091, musicRush: 31.438707 };   // Time's Up: base-4 and bonus-4 (audio/loops, cut by suno_loop.py), the 3 s ElevenLabs spinBed
// a loop file may carry the song's own opening before the loop (tools/sfx/suno_loop.py ... intro): it plays once, then the loop holds
const LOOP_INTRO = {};
// a6: win-sound ranks for the one-voice rule (higher wins; board sounds have no rank)
const WIN_PRI = { fanfare0: 3, fanfare1: 3, fanfare2: 3, fanfare3: 3, fanfare4: 3, rush1: 3, rush2: 3, rush3: 3, rushEnd: 3, bigOrder: 3, bagTrigger: 3,
  countBoom: 2, countBell: 2, winSmall: 2, winTiny: 2, lose: 2, bagChime: 2, tick: 1, line: 1, ping: 1 };
const Sfx = {
  ctx: null, master: null, noise: null, muted: store.get(MUTE_KEY) === '1', vol: (v => (v === null || v === undefined || v === '' || isNaN(+v)) ? 1 : Math.max(0, Math.min(1, +v / 100)))(store.get(VOL_KEY)), beds: new Set(),
  musicOn: store.get(MUSIC_KEY) !== '0', musicBus: null, sfxBus: null, music: null, musicWant: 'musicBase',
  files: {}, busy: {}, buf: {}, stats: {}, fallbacks: {},
  // one Sound switch over everything (Engine guideline 107: a single control has to silence all audio); the two switches under it stay as they were
  soundOn: store.get('timesup.sound') !== '0',
  setSound(on) { this.soundOn = !!on; if (!on) this._hbStop('sound off'); store.set('timesup.sound', on ? '1' : '0'); this._apply(); this.setMusicVolume(this.musicVol * 100); this._musicSync(); },
  _level() { return this.muted || !this.soundOn ? 0 : MASTER_VOL * this.vol; },
  // music has its own level and its own switch: the Sound effects switch and slider do not touch it (Oz 2026-11-18)
  musicVol: (v => (v === null || v === undefined || v === '' || isNaN(+v)) ? 0.8 : Math.max(0, Math.min(1, +v / 100)))(store.get(MUSIC_VOL_KEY)),
  _musicLevel() { return this.musicOn && this.soundOn ? MUSIC_GAIN * MASTER_VOL * this.musicVol : 0; },
  init() {
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume().then(() => this._musicSync()).catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try {
      const c = this.ctx = new AC();
      const comp = c.createDynamicsCompressor(); comp.connect(c.destination);
      this.master = c.createGain(); this.master.gain.value = this._level(); this.master.connect(comp);
      this.sfxBus = c.createGain(); this.sfxBus.gain.value = SFX_GAIN; this.sfxBus.connect(this.master);
      this.musicBus = c.createGain(); this.musicBus.gain.value = this._musicLevel();   // past the master, so only its own controls move it
      // v19: the heat shelf (musicHeat): flat at rest, it brightens the bonus music as the board's multipliers add up
      this.heat = c.createBiquadFilter(); this.heat.type = 'highshelf'; this.heat.frequency.value = 2800; this.heat.gain.value = 0;
      this.musicBus.connect(this.heat); this.heat.connect(comp);
      const len = c.sampleRate * 1.2 | 0, buf = this.noise = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      // iPhone: a silent buffer started inside the first tap unlocks the context for good
      const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, c.sampleRate); s.connect(c.destination); s.start(0);
      if (c.state !== 'running') c.resume().then(() => this._musicSync()).catch(() => {}); else this._musicSync();
      Object.keys(this.files).forEach(n => this._decode(n));
    } catch (e) { this.ctx = null; }
  },
  suspend() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {}); },
  setMuted(m) {
    this.muted = m; store.set(MUTE_KEY, m ? '1' : '0'); this._apply(); if (m) this._hbStop('muted');
  },
  setVolume(pct) { this.vol = Math.max(0, Math.min(1, pct / 100)); store.set(VOL_KEY, Math.round(pct)); this._apply(); },
  setMusicVolume(pct) { this.musicVol = Math.max(0, Math.min(1, pct / 100)); store.set(MUSIC_VOL_KEY, Math.round(pct)); if (this.musicBus) { const t = this.ctx.currentTime, g = this.musicBus.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(this._musicLevel(), t + 0.03); } },
  setMusic(on) {
    this.musicOn = !!on; store.set(MUSIC_KEY, on ? '1' : '0');
    if (this.musicBus) { const t = this.ctx.currentTime, g = this.musicBus.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(this._musicLevel(), t + 0.3); }
    this._musicSync();
  },
  _apply() {
    if (!this.master) return;
    const t = this.ctx.currentTime, g = this.master.gain;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(this._level(), t + 0.03);
  },
  _ok() { return this.ctx && this.ctx.state === 'running' && !this.muted && this.soundOn; },
  _pitch() { return 1 + (Math.random() - .5) * .08; },   // about 4 percent either way, so repeats do not sound stamped

  // ---- the made sounds: files in, decoded, played ----
  // called by loadLateAssets for each assets/audio/ file in this browser's format
  attach(p) {
    const m = /([\w-]+)\.(ogg|mp3)$/.exec(p); if (!m) return;
    this.files[m[1]] = Assets.url(p); if (Assets.blobs && Assets.blobs[p]) (this.blobs || (this.blobs = {}))[m[1]] = Assets.blobs[p];
    if (this.ctx) this._decode(m[1]);
  },
  // Decoding is queued, two files at a time: the base-game music first (it has to be playing when the game opens), short sounds next, the Rush music last. All 38 at once on the first tap
  // made a phone stutter through its first spins (Oz 2026-11-18: reels blinking while spinning).
  _decode(name) {
    if (this.buf[name] || this.busy[name] || !this.files[name]) return;
    const q = this._q || (this._q = []); if (!q.includes(name)) { if (name === 'musicBase') q.unshift(name); else if (name.startsWith('music')) q.push(name); else { const i = q.findIndex(n => n.startsWith('music')); q.splice(i < 0 ? q.length : i, 0, name); } }
    this._pump();
  },
  _pump() {
    const q = this._q || []; this._run = this._run || 0;
    while (this._run < 2 && q.length) { const n = q.shift(); if (this.buf[n] || this.busy[n]) continue; this._run++; this._decodeNow(n).then(() => { this._run--; this._pump(); }); }
  },
  _decodeNow(name) {
    const c = this.ctx; this.busy[name] = true;
    const bl = this.blobs && this.blobs[name];   // read the downloaded file straight from memory; fetching its blob: address is blocked on Stake Engine
    return (bl && bl.arrayBuffer ? bl.arrayBuffer() : fetch(this.files[name]).then(r => r.arrayBuffer())).then(ab => new Promise((ok, no) => { const p = c.decodeAudioData(ab, ok, no); if (p && p.catch) p.catch(no); }))
      .then(b => { this.buf[name] = b; if (name.startsWith('music')) this._musicSync(); })
      .catch(e => { trace('audioDecodeFailed', name + ': ' + String(e && (e.message || e)).slice(0, 120) + ' @ ' + String(this.files[name]).slice(0, 80)); })
      .then(() => { this.busy[name] = false; });
  },
  // one buffer through the effects bus. Returns false when the file is not in yet, so the caller plays the synth instead.
  _play(name, { rate = 1, vol = 1, at = 0, vary = false } = {}) {
    if (!this._ok()) return true;   // muted or not started: nothing plays, and no fallback either
    const b = this.buf[name]; if (!b) { this.fallbacks[name] = (this.fallbacks[name] || 0) + 1; return false; }
    if (!this._admit(name, at)) return true;
    if (vary) { rate *= 1 + (Math.random() - .5) * .07; vol *= 0.85 + Math.random() * .15; }
    const c = this.ctx, g = c.createGain(); g.connect(this.sfxBus);
    const s = this._src(name, { rate, vol, at }, g);
    const live = { name, s, g }; (this.live || (this.live = new Set())).add(live);
    if (WIN_PRI[name]) this.lastWin = name;
    s.onended = () => { this.live.delete(live); s.disconnect(); g.disconnect(); };
    return true;
  },
  // may this sound start now? (the one-voice rule for win sounds and the turbo rules). It also cuts what the new sound replaces.
  _admit(name, at) {
    // a6 (Oz: "the audio gets super cluttered during win screens, only one audio at a time"): win sounds take one voice. A win sound
    // never starts over a louder one that is still playing (it is skipped), and it cuts any other win sound of its own rank or below.
    // The same sound may repeat over itself (the count ticks). Board sounds (reels, throws, landings) are not in this.
    const pri = WIN_PRI[name] || 0;
    if (pri && !at && this.live) {
      for (const l of this.live) { const lp = WIN_PRI[l.name] || 0; if (lp > pri && l.name !== name) { this.stats.skipped = (this.stats.skipped || 0) + 1; return true; } }
      for (const l of [...this.live]) { const lp = WIN_PRI[l.name] || 0; if (lp && lp <= pri && l.name !== name) this._cut(l); }
    }
    // a6 turbo (Oz: "the sound queues overlap when on turbo"): at turbo pace a sound never layers over itself, scheduled echoes are
    // dropped, and at most two sounds play at once (the oldest is cut). Each new spin also hushes the last one (spin() below).
    if ((Time.turbo || Time.slam) && this.live) {
      if (at) return true;
      for (const l of [...this.live]) if (l.name === name) this._cut(l);
      while (this.live.size >= 2) this._cut(this.live.values().next().value);
    }
    return true;
  },
  // one decoded file into dest: rate (pitch), vol, at (seconds from now), off (seconds into the file), lp / hp (filter cutoffs in Hz)
  _src(name, { rate = 1, vol = 1, at = 0, off = 0, lp = 0, hp = 0 }, dest) {
    const c = this.ctx, b = this.buf[name], s = c.createBufferSource(), g = c.createGain();
    s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol;
    let n = s; for (const [type, f] of [['lowpass', lp], ['highpass', hp]]) if (f) { const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; n.connect(fl); n = fl; }
    n.connect(g); g.connect(dest); s.start(c.currentTime + at, Math.max(0, Math.min(off, b.duration - 0.05)));
    this.stats[name] = (this.stats[name] || 0) + 1;
    const tr = this.trail || (this.trail = []); tr.push({ cue: this._cue || name, name, rate: +rate.toFixed(3), vol: +vol.toFixed(2), at, off, lp, hp, t: +c.currentTime.toFixed(2) }); if (tr.length > 120) tr.shift();
    return s;
  },
  // a low thump through dest: a sine falling from f to about half, with its octave on top so a phone speaker can hear it. Returns its oscillators.
  _thump(t, f, vol, dur, dest) {
    const c = this.ctx, out = [];
    for (const [type, k, v] of [['sine', 1, vol], ['triangle', 2, vol * .3]]) {
      const o = c.createOscillator(), g = c.createGain(); o.type = type;
      o.frequency.setValueAtTime(f * k, t); o.frequency.exponentialRampToValueAtTime(f * k * .55, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.02); out.push(o);
    }
    return out;
  },
  // a layered stinger that counts as ONE win sound (tag) for the one-voice rule: the layers never cut each other, and the next win
  // sound cuts them all together. Each layer is [file, options] or ['~boom', { at, f, vol, dur }] for a synth thump.
  // dur fades the whole stack out by then. Turbo and Super Turbo keep it short: no later hits, and 1.2 s (0.8 s) at most.
  _stack(tag, layers, { dur = 0, duck = 0 } = {}) {
    if (!this._ok()) return true;
    if (!this.buf[layers[0][0]]) { this.fallbacks[tag] = (this.fallbacks[tag] || 0) + 1; return false; }
    if (!this._admit(tag, 0)) return true;
    const fast = Time.turbo || Time.slam, c = this.ctx, t = c.currentTime;
    if (fast) dur = Math.min(dur || 9, Time.sup || Time.slam ? 0.8 : 1.2);
    const g = c.createGain(), all = []; g.connect(this.sfxBus); this._cue = tag;
    for (const [name, o = {}] of layers) {
      if (fast && o.at) continue;
      if (name === '~boom') { all.push(...this._thump(t + (o.at || 0), o.f, o.vol, o.dur || .35, g)); (this.trail || (this.trail = [])).push({ cue: tag, name, f: o.f, vol: o.vol, at: o.at || 0 }); }
      else if (this.buf[name]) all.push(this._src(name, o, g));
    }
    this._cue = null;
    if (dur) { g.gain.setValueAtTime(1, t + Math.max(0, dur - 0.35)); g.gain.linearRampToValueAtTime(0, t + dur); all.forEach(s => { if (s.buffer) s.stop(t + dur + 0.02); }); }   // the synth thumps already end on their own
    const live = { name: tag, s: all[0], g, all }; (this.live || (this.live = new Set())).add(live);
    if (WIN_PRI[tag]) this.lastWin = tag;
    let left = all.length; all.forEach(s => { s.onended = () => { if (--left) return; this.live.delete(live); g.disconnect(); }; });
    if (duck) this._duck(dur ? Math.min(duck, dur) : duck);
    return true;
  },
  // a seamless loop: plays from LOOP_PAD to LOOP_PAD + its length, which is seamless even with an MP3 decoder's offset
  _loop(name, vol, bus, from) {
    const c = this.ctx, b = this.buf[name], I = LOOP_INTRO[name] || 0, L = Math.min(LOOPS[name], b.duration - LOOP_PAD - I - 0.01);
    const s = c.createBufferSource(), g = c.createGain(), t = c.currentTime;
    s.buffer = b; s.loop = true; s.loopStart = LOOP_PAD + I; s.loopEnd = LOOP_PAD + I + L;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.05);
    s.connect(g); g.connect(bus); s.start(t, LOOP_PAD + (from === undefined ? I + Math.random() * L : from));   // from 0 = from the top, the intro included
    this.stats[name] = (this.stats[name] || 0) + 1;
    return { s, g };
  },
  // a held bed that fades in and out; returns its stop. Runs muted too, so unmuting mid-bed just works.
  _bedFile(name, synth) {
    if (!this.ctx || this.ctx.state !== 'running') return () => {};
    if (!this.buf[name]) { this.fallbacks[name] = (this.fallbacks[name] || 0) + 1; return synth(); }
    const { s, g } = this._loop(name, 1, this.sfxBus), c = this.ctx;
    const stop = () => { if (!this.beds.delete(stop)) return; const e = c.currentTime; g.gain.cancelScheduledValues(e); g.gain.setValueAtTime(g.gain.value, e); g.gain.linearRampToValueAtTime(0, e + 0.08); s.stop(e + 0.1); };
    this.beds.add(stop); return stop;
  },
  // ---- music: one loop at a time, base game or Rush, crossfaded. Music off stops the loop outright. ----
  _musicSync() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const want = this.musicOn && this.soundOn ? this.musicWant : null, cur = this.music;
    if (cur && cur.name === want) return;
    if (want && !this.buf[want]) return;   // not in yet: whatever plays keeps playing until it is
    const c = this.ctx, e = c.currentTime;
    if (cur) { cur.g.gain.cancelScheduledValues(e); cur.g.gain.setValueAtTime(cur.g.gain.value, e); cur.g.gain.linearRampToValueAtTime(0, e + 0.6); cur.s.stop(e + 0.65); this.music = null; }
    if (!want) return;
    const n = this._loop(want, 1, this.musicBus, 0); n.name = want;
    n.g.gain.cancelScheduledValues(e); n.g.gain.setValueAtTime(0, e); n.g.gain.linearRampToValueAtTime(1, e + (cur ? 0.6 : 1.5));
    this.music = n; this.musicHeat(0);   // a new loop starts cool
  },
  _musicTo(name) { this.musicWant = name; this._musicSync(); },
  // v19 (roast + polish bar line 24: bonus music that builds with the live multiplier total): k 0..1 lifts the bonus loop by up to 4%
  // in tempo and pitch and opens a 4 dB high shelf over half a second, so a board full of big watches sounds hotter than an empty one.
  // Only the bonus loop heats; the base game and a muted game are untouched. Undo: make this a no-op.
  musicHeat(k) {
    if (!this.ctx || !this.heat) return;
    k = this.music && this.music.name === 'musicRush' ? Math.max(0, Math.min(1, +k || 0)) : 0;
    const t = this.ctx.currentTime; this._heatK = k;
    this.heat.gain.setTargetAtTime(4 * k, t, .25);
    if (this.music && this.music.s && this.music.s.playbackRate) this.music.s.playbackRate.setTargetAtTime(1 + .04 * k, t, .3);
  },
  // big moments push the music down for a while so the stinger owns the room
  _duck(sec) {
    if (!this.musicBus || !this.musicOn) return;
    const t = this.ctx.currentTime, g = this.musicBus.gain, lo = this._musicLevel() * 0.1;   // a6: the music all but steps aside under a win sound (was 30%)
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(lo, t + 0.08);
    g.setValueAtTime(lo, t + sec); g.linearRampToValueAtTime(this._musicLevel(), t + sec + 0.8);
  },
  // a6: fade a playing sound out fast (the one-voice rule for win sounds)
  _cut(l) { const t = this.ctx.currentTime; try { l.g.gain.cancelScheduledValues(t); l.g.gain.setValueAtTime(l.g.gain.value, t); l.g.gain.linearRampToValueAtTime(0, t + 0.07); } catch (e) {} for (const s of l.all || [l.s]) try { s.stop(t + 0.08); } catch (e) {} this.live.delete(l); },

  // ---- the heartbeat under a teased reel: a lub-dub thump pair, 84 bpm on the first teased reel and 8 bpm quicker on each one after
  // (100 bpm on the third), started by tease(n) and stopped when the teased reel lands (its heavy reelStop), when the spin's reel bed
  // stops, on a skip (slam), at the end of the round (stopBeds), when sound or effects are switched off, and after 8 s whatever happens.
  _hbStart(n) {
    this._hbStop('next');
    if (!this._ok() || Time.slam) return;
    const c = this.ctx, g = c.createGain(), bpm = Math.min(108, 84 + n * 8), period = 60 / bpm, t0 = c.currentTime;
    g.gain.value = 1; g.connect(this.sfxBus);
    const hb = this._hb = { g, period, bpm, n, next: t0 + 0.06, until: t0 + 8, beats: 0, oscs: new Set(), timer: 0 };
    const pump = () => {
      if (this._hb !== hb) return;
      while (hb.next < c.currentTime + 0.25) {
        if (hb.next > hb.until) return this._hbStop('cap');
        for (const [dt, f, v] of [[0, 56, .85], [period * .3, 48, .6]]) for (const o of this._thump(hb.next + dt, f, v, .15, g)) { hb.oscs.add(o); o.onended = () => hb.oscs.delete(o); }
        hb.next += period; hb.beats++;
      }
    };
    hb.timer = setInterval(pump, 60); pump();
    this.hbLog = (this.hbLog || []).concat({ ev: 'start', n, bpm, t: +t0.toFixed(2) }).slice(-40);
  },
  _hbStop(why) {
    const hb = this._hb; if (!hb) return; this._hb = null; clearInterval(hb.timer);
    const t = this.ctx.currentTime;
    try { hb.g.gain.cancelScheduledValues(t); hb.g.gain.setValueAtTime(hb.g.gain.value, t); hb.g.gain.linearRampToValueAtTime(0, t + 0.04); } catch (e) {}
    for (const o of hb.oscs) try { o.stop(t + 0.05); } catch (e) {}
    setTimeout(() => { try { hb.g.disconnect(); } catch (e) {} }, 200);
    this.hbLog = (this.hbLog || []).concat({ ev: 'stop', why, beats: hb.beats, t: +t.toFixed(2) }).slice(-40);
  },

  // ---- old synth kit, still used as the fallback ----
  tone(freq, dur, { type = 'square', vol = 0.2, at = 0, to = null, attack = 0.004, pitch = this._pitch() } = {}) {
    if (!this._ok()) return; const c = this.ctx, t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq * pitch, t); if (to) o.frequency.exponentialRampToValueAtTime(to * pitch, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  },
  burst(dur, { vol = 0.2, at = 0, filter = 'bandpass', f = 1800, to = null, q = 1 } = {}) {
    if (!this._ok()) return; const c = this.ctx, t = c.currentTime + at, s = c.createBufferSource(), g = c.createGain(), fl = c.createBiquadFilter();
    s.buffer = this.noise; s.loop = true; fl.type = filter; fl.Q.value = q; fl.frequency.setValueAtTime(f, t); if (to) fl.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(this.master); s.start(t, Math.random()); s.stop(t + dur + 0.02);
  },
  // a tune stays in tune: its notes share one pitch
  notes(list, step, opt) { const pitch = opt.pitch || this._pitch(); list.forEach((n, i) => this.tone(n, opt.dur || step * 1.6, Object.assign({}, opt, { at: i * step, pitch }))); },
  bed({ filter = 'bandpass', f = 900, q = 1, vol = 0.05 } = {}) {
    if (!this.ctx || this.ctx.state !== 'running') return () => {};
    const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), fl = c.createBiquadFilter(), t = c.currentTime;
    s.buffer = this.noise; s.loop = true; fl.type = filter; fl.frequency.value = f; fl.Q.value = q;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.05);
    s.connect(fl); fl.connect(g); g.connect(this.master); s.start(t, Math.random());
    const stop = () => { if (!this.beds.delete(stop)) return; const e = c.currentTime; g.gain.cancelScheduledValues(e); g.gain.setValueAtTime(g.gain.value, e); g.gain.linearRampToValueAtTime(0, e + 0.06); s.stop(e + 0.08); };
    this.beds.add(stop); return stop;
  },
  stopBeds() { Array.from(this.beds).forEach(s => s()); this._hbStop('round end'); this._tierLv = null; this._musicTo('musicBase'); },   // a round is over: back to the base-game music

  // ---- the cues the game calls ----
  click() { this._play('click', { vary: true }) || SYNTH.click.call(this); },
  spin() { if ((Time.turbo || Time.slam) && this.live) for (const l of [...this.live]) this._cut(l); this._play('spin') || SYNTH.spin.call(this); },
  spinBed() { const bed = this._bedFile('spinBed', () => SYNTH.spinBed.call(this)), stop = () => { bed(); this._hbStop('reels down'); }; this._spinStop = stop; return stop; },   // the reels are all down: no heartbeat either
  // the player skipped: the reel whirr stops on the spot, so the landing thunks are all that is left to hear (Oz 2026-11-18)
  // ...and the build-up sounds that were timed to the slow reels (the tease roll, the spin whoosh) are cut with it, so nothing
  // drags on after the board has already landed
  slam() {
    this._hbStop('skip');
    if (this._spinStop) { this._spinStop(); this._spinStop = null; }
    if (this.live && this.ctx) { const t = this.ctx.currentTime; for (const l of this.live) if (l.name === 'tease' || l.name === 'spin') { try { l.g.gain.cancelScheduledValues(t); l.g.gain.setValueAtTime(l.g.gain.value, t); l.g.gain.linearRampToValueAtTime(0, t + 0.05); l.s.stop(t + 0.06); } catch (e) { /* already over */ } } }
  },
  // heavy: the last reel, or a teased reel slamming down: the same thud, lower and louder, with the Rabbit Hole slap deep under it
  reelStop(heavy) { if (heavy) this._hbStop('landed'); if (!this._play('reelStop', heavy ? { rate: .8, vol: 1.3 } : { vary: true })) return SYNTH.reelStop.call(this); if (heavy) this._play('bagSlap', { rate: .55, vol: .35 }); },
  // n: Bags landed so far this spin; the chime climbs a pentatonic step for each one
  bag(n) {
    if (!this._play('bagSlap', { vary: true })) return SYNTH.bag.call(this, n);
    const steps = [0, 2, 4, 7, 9, 12, 14, 16], k = steps[Math.max(0, Math.min(steps.length - 1, (n | 0) - 1))];
    this._play('bagChime', { rate: Math.pow(2, k / 12), at: 0.035 });
  },
  // n: how many reels have teased already this spin; each one sits a little higher, and its heartbeat runs a little quicker.
  // Called with no n (the Now Or Never card) it is the riser alone: no reel is crawling, so no heartbeat.
  tease(n) { if (Time.slam) return; const k = n | 0; this._play('tease', { rate: Math.pow(1.06, Math.min(k, 5)) }) || SYNTH.tease.call(this, k); if (n !== undefined) this._hbStart(k); },   // a skipped spin has no time for a build-up
  tossWarn() {},   // Time's Up: the swing whoosh at the release does this job
  lastTick() { this._play('lastTick', { vol: 1.1 }) || SYNTH.tick.call(this); },
  // v19 (roast, polish bar line 24: tension that escalates): two or more watches reaching their last spin on the same tick get a
  // sting of their own, the last tick with a clang and a low thump per extra watch (up to three), climbing in pitch with the count
  lastTickMany(n) {
    const k = Math.max(2, Math.min(4, n | 0)), up = Math.pow(2, (k - 2) * 2 / 12);
    const L = [['lastTick', { vol: 1.1, rate: up }], ['clang', { rate: .85 * up, vol: .4, at: .04 }]];
    for (let i = 0; i < k - 1; i++) L.push(['~boom', { f: 52 + i * 8, vol: .5, at: .08 + i * .11, dur: .22 }]);
    if (!this._stack('lastTick', L, { dur: .9, duck: .6 })) this.lastTick();
  },
  vanish() { this._play('watchVanish') || SYNTH.sizzle.call(this); },
  whoosh() { this._play('whoosh', { vary: true }) || SYNTH.whoosh.call(this); },
  splat() { this._play('splat', { vary: true }) || SYNTH.splat.call(this); },
  clang() { this._play('clang', { vary: true }) || SYNTH.clang.call(this); },
  // v: the basket's multiplier; bigger values ping higher, up to almost an octave
  ping(v) { const n = Math.min(1, Math.log((+v || 0) + 1) / Math.log(101)); this._play('ping', { rate: 1 + n * 0.85, vary: true }) || SYNTH.ping.call(this, v); },
  sizzle() { this._play('sizzle', { vary: true }) || SYNTH.sizzle.call(this); },
  sizzleBed() { return () => {}; },   // Time's Up has no tier-win bed
  winTiny() { this._play('winTiny', { vary: true }) || SYNTH.winTiny.call(this); },
  winSmall() { this._play('winSmall') || SYNTH.winSmall.call(this); },
  line() { this._play('line', { vary: true }) || SYNTH.line.call(this); },
  // the holes land: bright and on the board. The hit pitched by hole count (a whole step per hole past 3), its body an octave down
  // under a lowpass, a shimmer copy an octave up through a highpass just after it, and the Rabbit Hole slap deep under the front.
  bagTrigger(n) {
    const k = Math.pow(2, (Math.max(3, Math.min(6, n | 0)) - 3) * 2 / 12);
    if (!this._stack('bagTrigger', [['bagTrigger', { rate: k, vol: 1 }], ['bagTrigger', { rate: k / 2, vol: .5, lp: 500 }], ['bagSlap', { rate: .6, vol: .7 }],
      ['bagTrigger', { rate: k * 2, vol: .3, hp: 2200, at: .06 }]], { dur: 1.4, duck: 1.4 })) SYNTH.bagTrigger.call(this, n);
  },
  // tier stingers: one 9.7 s recording (every fanfare file and bigOrder are the same take), so each tier is made bigger than the one
  // before by pitch (whole steps up), gain, how far into the swell it starts (the take builds for 2.5 s; higher tiers jump in hotter),
  // how long it rings, an octave copy on top, a deep copy under it, front hits, and on the top tiers later hits that keep climbing.
  // While a tier card is up, a count step into a higher tier (countHit) plays that tier's stinger, so the sound climbs with the words.
  fanfare(lv) {
    lv = Math.max(0, Math.min(4, lv | 0)); this._tierLv = lv;
    const f = 'fanfare' + lv, T = [[1, .75, 0, 2.2], [1.122, .9, .5, 3], [1.26, 1, .8, 3.8], [1.335, 1.1, 1, 4.6], [1.498, 1.2, 1.2, 6]][lv], [rate, vol, off, dur] = T;
    const L = [[f, { rate, vol, off }]];
    if (lv >= 1) L.push([f, { rate: rate * 2, vol: [0, .2, .28, .32, .38][lv], off, at: lv === 1 ? .12 : .1, hp: 900 }], ['countBoom', { rate: [1, 1, .85, .8, .75][lv], vol: [0, .55, .8, .9, 1][lv] }]);
    if (lv >= 2) L.push([lv >= 3 ? 'bigOrder' : f, { rate: rate / 2, vol: [0, 0, .35, .45, .55][lv], off, lp: [0, 0, 600, 500, 700][lv] }], ['bagSlap', { rate: [0, 0, .7, .66, .6][lv], vol: [0, 0, .45, .55, .8][lv] }], ['~boom', { f: [0, 0, 62, 56, 50][lv], vol: [0, 0, .5, .6, .8][lv], dur: .45 }]);
    if (lv >= 3) L.push(['countBoom', { rate: .95, vol: .7, at: .55 }], ['clang', { rate: .9, vol: .35, at: .55 }], ['~boom', { f: 60, vol: .55, at: .55 }]);
    if (lv === 4) L.push(['clang', { rate: .7, vol: .45 }], ['countBoom', { rate: 1.05, vol: .8, at: 1.15 }], ['clang', { rate: 1.05, vol: .45, at: 1.15 }], ['~boom', { f: 70, vol: .5, at: 1.15 }],
      [f, { rate: 2, vol: .25, off: 3, at: 2, hp: 1500 }]);
    if (!this._stack(f, L, { dur, duck: dur })) SYNTH.fanfare.call(this, lv);
  },
  tick() { this._play('tick', { vary: true }) || SYNTH.tick.call(this); },
  // art pass 2, the time's up moment, from sounds already in the set: the hands' fast sweep is the tick run quick and high, the stamp
  // is the Rabbit Hole slap pitched down with a soft clang under it; a watch on its last spin ticks softly as that spin starts
  sweep() { if (!this._play('tick', { rate: 1.7, vol: .8 })) return SYNTH.tick.call(this); this._play('tick', { rate: 1.9, vol: .7, at: .07 }); this._play('tick', { rate: 2.1, vol: .6, at: .13 }); },
  stamp() { if (!this._play('bagSlap', { rate: .74, vol: 1 })) return SYNTH.splat.call(this); this._play('clang', { rate: .8, vol: .35, at: .01 }); },
  softTick() { this._play('tick', { rate: .9, vol: .45 }) || SYNTH.tick.call(this); },
  countHit(lv) {
    if (this._tierLv != null && lv > this._tierLv && lv <= 4) return this.fanfare(lv);   // a step up into a bigger tier: its own stinger
    if (!this._play('countBoom')) return SYNTH.countHit.call(this, lv);   // a6: the boom alone (the bell on top was a second voice)
  },
  lose() { this._play('lose') || SYNTH.lose.call(this); },
  // the three bonus intros (one shared recording, the same take as the trigger), each its own colour so none sounds like the holes landing:
  // 1 is darker and lower (3 steps down, lowpass), a boom under it and a muffled second hit; 2 is the take as recorded with a fifth on
  // top and a second hit a step higher; 3 is brighter and higher (3 steps up) with an octave shimmer, a deep copy, and two more hits climbing.
  rush(tier = 1) {
    tier = Math.max(1, Math.min(3, tier | 0)); const f = 'rush' + tier;
    const L = [
      [[f, { rate: .84, vol: 1, lp: 2400 }], ['countBoom', { rate: .8, vol: .7 }], ['~boom', { f: 52, vol: .5 }], [f, { rate: .84, vol: .4, lp: 1500, at: .32 }]],
      [[f, { rate: 1, vol: 1.05 }], [f, { rate: 1.498, vol: .35, at: .04 }], ['countBoom', { rate: .9, vol: .75 }], [f, { rate: 1.122, vol: .6, at: .3 }]],
      [[f, { rate: 1.19, vol: 1.1 }], [f, { rate: 2.38, vol: .35, hp: 1500 }], [f, { rate: .595, vol: .55, lp: 500 }], ['bagSlap', { rate: .62, vol: .7 }], ['clang', { rate: .8, vol: .35 }],
        ['~boom', { f: 48, vol: .7 }], [f, { rate: 1.335, vol: .65, at: .28 }], [f, { rate: 1.498, vol: .6, at: .56 }]],
    ][tier - 1];
    if (!this._stack(f, L, { dur: [1.6, 1.8, 2.4][tier - 1], duck: [1.6, 1.8, 2.4][tier - 1] })) SYNTH.rush.call(this, tier);
    this._musicTo('musicRush');
  },
  rushEnd() { this._play('rushEnd') || SYNTH.rushEnd.call(this); this._musicTo('musicBase'); },
  // One recorded stampede (ElevenLabs, 2026-11-20); a bigger Rush plays it a touch lower and louder. The recording swells to its peak
  // STAMPEDE_PEAK seconds in. It is started part-way in, so that peak always lands on the middle of the transition (where the dust
  // closes over the screen), and it is faded out as the transition ends: in Turbo and Super Turbo the sound is as short as the picture.
  stampede() {},   // Time's Up: the clock wipe ticks with Sfx.tick
  // the max win takeover: the take deep and dark (4 steps down, lowpass) straight into its swell, with the slap and a boom under the front
  bigOrder() { if (!this._stack('bigOrder', [['bigOrder', { rate: .8, vol: 1.2, off: 1, lp: 1800 }], ['bagSlap', { rate: .55, vol: .8 }], ['~boom', { f: 45, vol: .8, dur: .6 }]], { dur: 3.5, duck: 3.5 })) SYNTH.bigOrder.call(this); },
  buyConfirm() { this._play('buyConfirm') || SYNTH.buyConfirm.call(this); },
  buyCancel() { this._play('buyCancel') || SYNTH.buyCancel.call(this); },
  deposit() { this._play('deposit') || SYNTH.deposit.call(this); },
  broke() { this._play('broke') || SYNTH.broke.call(this); },
};

// The old oscillator versions, called with this = Sfx. They play only while a cue's file is not decoded yet.
const SYNTH = {
  click() { this.tone(520, 0.05, { vol: 0.12 }); },
  spin() { this.burst(0.35, { vol: 0.3, f: 500, to: 2400 }); },
  spinBed() { return this.bed({ f: 900, vol: 0.05 }); },
  reelStop() { this.tone(150, 0.09, { type: 'triangle', vol: 0.32, to: 70 }); this.tone(420, 0.06, { type: 'triangle', vol: 0.16, to: 180 }); this.burst(0.05, { vol: 0.1, f: 3000 }); },
  bag(n) { this.tone(95, 0.22, { type: 'sine', vol: 0.5, to: 45 }); this.tone(330 * Math.pow(1.26, n), 0.3, { type: 'triangle', vol: 0.22, at: 0.04 }); },
  tease(n = 0) {
    const k = Math.pow(1.06, n);
    for (let i = 0; i < 3; i++) {
      this.tone(60 * k, 0.12, { type: 'sine', vol: 0.3, at: i * 0.42 }); this.tone(55 * k, 0.12, { type: 'sine', vol: 0.24, at: i * 0.42 + 0.16 });
      this.tone(180 * k, 0.12, { type: 'triangle', vol: 0.12, at: i * 0.42 }); this.tone(165 * k, 0.12, { type: 'triangle', vol: 0.1, at: i * 0.42 + 0.16 });
    }
  },
  tossWarn() { this.tone(520, 0.12, { type: 'triangle', vol: 0.2, to: 780 }); this.tone(620, 0.16, { type: 'triangle', vol: 0.2, at: 0.13, to: 1040 }); },
  whoosh() { this.burst(0.3, { vol: 0.4, f: 700, to: 2600, q: 2 }); },
  splat() { this.burst(0.14, { vol: 0.3, filter: 'lowpass', f: 2200, to: 200 }); this.tone(170, 0.11, { type: 'triangle', vol: 0.3, to: 80 }); },
  clang() { [810, 1370, 2120].forEach((f, i) => this.tone(f, 0.32, { type: 'square', vol: 0.09, at: i * 0.008 })); this.burst(0.08, { vol: 0.2, f: 5000 }); },
  ping(v) { const n = Math.min(1, Math.log(v + 1) / Math.log(101)); this.tone(620 + n * 900, 0.16, { type: 'triangle', vol: 0.26 }); this.tone((620 + n * 900) * 1.5, 0.2, { type: 'sine', vol: 0.16, at: 0.05 }); },
  sizzle() { this.burst(0.28, { vol: 0.13, filter: 'highpass', f: 4200 }); },
  sizzleBed() { return this.bed({ filter: 'highpass', f: 4200, q: 0.7, vol: 0.035 }); },
  winTiny() { this.tone(660, 0.1, { type: 'triangle', vol: 0.09 }); },
  winSmall() { this.notes([523, 659, 784], 0.07, { type: 'triangle', vol: 0.18, dur: 0.14 }); },
  line() { this.tone(880, 0.08, { type: 'triangle', vol: 0.14 }); },
  bagTrigger(n) { const k = Math.pow(2, (n - 3) * 2 / 12); this.tone(80, 0.4, { type: 'sine', vol: 0.5, to: 40 }); this.notes([392 * k, 494 * k, 587 * k, 784 * k], 0.09, { type: 'triangle', vol: 0.24, dur: 0.26, at: 0.05, pitch: 1 }); },
  fanfare(lv) {
    const seqs = [[523, 659, 784, 1047], [523, 659, 784, 1047, 1319], [392, 523, 659, 784, 1047, 1319], [392, 523, 659, 784, 1047, 1319, 1568], [392, 523, 659, 784, 1047, 1319, 1568, 2093]];
    this.notes(seqs[lv], 0.11, { type: 'sawtooth', vol: [.10, .13, .16, .20, .24][lv], dur: 0.24, pitch: 1 }); this.notes(seqs[lv].map(f => f / 2), 0.11, { type: 'square', vol: 0.08, dur: 0.24, pitch: 1 });
  },
  tick() { this.tone(1200, 0.03, { vol: 0.05 }); },
  countHit(lv) { this.tone(110, 0.28, { type: 'sine', vol: 0.45, to: 55 }); this.tone(1047 + lv * 131, 0.22, { type: 'triangle', vol: 0.2 }); this.burst(0.12, { vol: 0.14, f: 3200 }); },
  lose() { this.tone(330, 0.3, { type: 'sawtooth', vol: 0.14 }); this.tone(294, 0.3, { type: 'sawtooth', vol: 0.14, at: 0.3 }); this.tone(262, 0.9, { type: 'sawtooth', vol: 0.15, at: 0.6, to: 150 }); },
  rush(tier = 1) { const k = Math.pow(2, [0, 3, 7][tier - 1] / 12); this.notes([262, 330, 392, 523, 392, 523, 659].map(f => f * k), 0.09, { type: 'square', vol: 0.13, dur: 0.16, pitch: 1 }); this.burst(0.6, { vol: 0.14, f: 900, to: 4000, at: 0.1 }); },
  rushEnd() { this.notes([659, 523, 392], 0.13, { type: 'triangle', vol: 0.16, dur: 0.24 }); },
  // placeholder until a recorded stampede is in: a low rumble that swells, a hail of footfalls, and the mob's roar on top
  stampede(tier, dur) {
    this.burst(dur, { vol: .30 + tier * .05, filter: 'lowpass', f: 90, to: 240, q: .7 });
    this.burst(dur * .8, { vol: .05 + tier * .02, filter: 'bandpass', f: 500, to: 1100, q: .6, at: dur * .1 });
    const n = Math.round(dur * (14 + tier * 8));
    for (let i = 0; i < n; i++) { const at = (i + Math.random() * .8) * dur * .85 / n, k = Math.sin(Math.PI * Math.min(1, at / (dur * .85))); this.tone(52 + Math.random() * 46, .09, { type: 'sine', vol: (.10 + tier * .04) * (.35 + k), at, to: 38, pitch: 1 }); }
  },
  bigOrder() { for (let i = 0; i < 6; i++) this.tone(80 + i * 40, 0.3, { type: 'sawtooth', vol: 0.2, at: i * 0.2 }); this.burst(1.3, { vol: 0.3, filter: 'lowpass', f: 300, to: 5000 }); },
  buyConfirm() { this.notes([523, 784], 0.08, { type: 'triangle', vol: 0.2, dur: 0.14 }); },
  buyCancel() { this.notes([494, 370], 0.08, { type: 'triangle', vol: 0.14, dur: 0.12 }); },
  deposit() { this.notes([988, 1319, 1568], 0.07, { type: 'triangle', vol: 0.18, dur: 0.16 }); },
  broke() { this.tone(180, 0.14, { type: 'square', vol: 0.09 }); this.tone(150, 0.2, { type: 'square', vol: 0.09, at: 0.15 }); },
};
// read-only peek for the audio tests: which files decoded, how many buffers each cue started, which fell back to synth
window.__friesAudio = { get ext() { return AUDIO_EXT; }, get stampedeAt() { return Sfx.stampedeAt || null; }, get loaded() { return Object.keys(Sfx.buf); }, get stats() { return Object.assign({}, Sfx.stats); }, get fallbacks() { return Object.assign({}, Sfx.fallbacks); },
  get state() { return Sfx.ctx ? Sfx.ctx.state : 'none'; }, get level() { return Sfx.master ? Sfx.master.gain.value : null; }, get music() { return Sfx.music ? Sfx.music.name : null; }, get musicOn() { return Sfx.musicOn; }, get beds() { return Sfx.beds.size; }, get musicLevel() { return Sfx.musicBus ? Sfx.musicBus.gain.value : null; },
  get trail() { return (Sfx.trail || []).slice(); }, get heart() { return { on: !!Sfx._hb, bpm: Sfx._hb ? Sfx._hb.bpm : 0, log: (Sfx.hbLog || []).slice() }; }, get live() { return Sfx.live ? [...Sfx.live].map(l => l.name) : []; },
  cue(name, ...a) { if (typeof Sfx[name] === 'function' && !name.startsWith('_')) { const r = Sfx[name](...a); if (typeof r === 'function') setTimeout(r, 600); } } };   // tests fire each cue once

// ---- 40-assets.js
// The kit the first spin needs is fetched before play, with a byte-accurate bar; everything else follows in the background.
const Assets = {
  urls: {}, have: p => !!Assets.urls[p], url: p => Assets.urls[p],
  sym: id => Assets.urls[`assets/sym/${SYM[id]}.webp`],
  key: k => Assets.urls[`assets/sym/${k}.webp`],
  anim: k => Assets.urls[`assets/anim/${k}.win.${PACKED ? 'pack.mp4' : 'webm'}`],
  hank: k => Assets.urls[`assets/anim/rabbit.${k}.${PACKED ? 'pack.mp4' : 'webm'}`],
  pose: k => Assets.urls[`assets/rabbit/pose-${k}.webp`],
  ui: k => Assets.urls[`assets/ui/${k}.webp`],
  art: k => Assets.urls[`assets/stage5/${k}.webp`],   // Stage 5 art (logo, titles, bonus backgrounds, tier art): missing = the stand-in
  bg: k => Assets.urls[`assets/bg/${k}.webp`] || Assets.urls[`assets/stage5/bg-${{ hole: 1, tea: 2, heads: 3 }[k]}.webp`],
};

async function fetchOne(entry, onBytes) {
  for (let i = 0; i < 3; i++) {
    let got = 0;
    try {
      const res = await fetch(entry.p + '?v=' + entry.v);
      if (!res.ok) throw new Error('http ' + res.status);
      let blob;
      if (res.body && res.body.getReader) {
        const r = res.body.getReader(), parts = [];
        for (;;) { const { done, value } = await r.read(); if (done) break; parts.push(value); got += value.length; onBytes(value.length); }
        blob = new Blob(parts, { type: entry.p.endsWith('.mp4') ? 'video/mp4' : res.headers.get('content-type') || '' });   // Safari will not play a blob with no type
      } else { blob = await res.blob(); if (entry.p.endsWith('.mp4')) blob = blob.slice(0, blob.size, 'video/mp4'); got = blob.size; onBytes(got); }
      // a .webm clip plays from its own address when this host will not play video from memory (see mediaFromMemory): the download above has put it in the browser's cache
      Assets.urls[entry.p] = entry.p.endsWith('.webm') && Assets.direct ? entry.p + '?v=' + entry.v : URL.createObjectURL(blob);
      if (entry.p.startsWith('assets/audio/')) (Assets.blobs || (Assets.blobs = {}))[entry.p] = blob;   // audio is decoded from the blob itself: Stake Engine's hosting forbids fetching blob: addresses (connect-src), which left every sound on its synth fallback there
      if (entry.p.startsWith('assets/sprite/')) Sprites.blobs[entry.p] = blob;   // decoded later, only when its clip is about to play
      return true;
    } catch (e) { onBytes(-got); await sleep(300 * (i + 1)); }
  }
  return false;
}

// Stake Engine's hosting refuses to play a video handed over from memory (a blob: address: "Media load rejected by URL safety check").
// The alpha check below then failed, the game took the browser for one without see-through video, and every player on Engine got the
// small 12-frames-a-second sprite Hank and sprite symbol clips (found 2026-11-20; Oz: "the engine version is super blurry"). So: try one
// clip from memory; if the host refuses it, every clip is played from its own address instead.
async function mediaFromMemory(url) {
  if (!url || !url.startsWith('blob:')) return true;
  const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto';
  try { return await Promise.race([new Promise(r => { v.onloadedmetadata = () => r(true); v.onerror = () => r(false); v.src = url; }), sleep(4000).then(() => true)]); }
  finally { v.removeAttribute('src'); v.load(); }
}
function useDirectMedia() {
  Assets.direct = true; trace('directMedia');
  for (const e of MANIFEST) if (e.p.endsWith('.webm') && Assets.urls[e.p] && Assets.urls[e.p].startsWith('blob:')) { URL.revokeObjectURL(Assets.urls[e.p]); Assets.urls[e.p] = e.p + '?v=' + e.v; }
}
// A real check, not a guess: decode a frame and read a corner pixel. Opaque corner means this browser drops the alpha channel.
async function videoHasAlpha(url) {
  const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url;
  try {
    await Promise.race([new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = no; }), sleep(4000).then(() => { throw new Error('timeout'); })]);
    v.currentTime = 0.1;
    await Promise.race([new Promise(ok => { v.onseeked = ok; }), sleep(1500)]);
    const c = document.createElement('canvas'); c.width = 32; c.height = 56;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(v, 0, 0, 32, 56);
    const a = x.getImageData(1, 1, 1, 1).data[3];
    return a < 40;
  } catch (e) { return false; } finally { v.removeAttribute('src'); v.load(); }
}

// Rabbit clips held back until first needed (video paths only; sprite sheets already decode on demand)
const LAZY_CLIP = /^assets\/anim\/rabbit\.(bored|bigwin|bait|flinch|drink|max|joy)\.(webm|pack\.mp4)$/;
// what the first spin cannot do without
const BLOCKING = /^assets\/(sym\/|ui\/|bg\/base\.|anim\/rabbit\.idle\.|sprite\/rabbit\.idle\.|rabbit\/pose-idle\.|stage5\/logo\.)/;
const isPack = e => e.p.endsWith('.pack.mp4'), isVideo = e => e.p.endsWith('.webm') || isPack(e);
const isSprite = e => e.p.startsWith('assets/sprite/');
const isAudio = e => e.p.startsWith('assets/audio/');
const usable = e => isAudio(e) ? e.p.endsWith('.' + AUDIO_EXT) : isSprite(e) ? !STILLS && SPRITES : !isVideo(e) || (!STILLS && !SPRITES && isPack(e) === PACKED);   // a phone only ever downloads the set it can play; sounds come in one format
// symbols decoded once and held, so a reel never lands on a picture that is still being decoded
const Decoded = [];
function predecode() {
  const urls = Object.keys(Assets.urls).filter(p => /^assets\/(sym|ui)\//.test(p)).map(p => Assets.urls[p]);
  return Promise.race([Promise.all(urls.map(u => { const im = new Image(); im.src = u; Decoded.push(im); return im.decode ? im.decode().catch(() => {}) : 0; })), sleep(2000)]);
}

async function loadAssets(onProgress) {
  if (PACKED && !canPlayPacked()) { PACKED = false; STILLS = true; trace('noPacked'); }
  const list = MANIFEST.filter(e => BLOCKING.test(e.p) && usable(e));
  const total = list.reduce((n, e) => n + e.s, 0) || 1; let got = 0;
  const failed = [];
  const queue = list.slice().sort((a, b) => a.s - b.s);
  const worker = async () => { while (queue.length) { const e = queue.shift(); const ok = await fetchOne(e, n => { got += n; onProgress(Math.min(1, got / total)); }); if (!ok) failed.push(e.p); } };
  await Promise.all(Array.from({ length: 6 }, worker));
  trace('assets', { files: list.length, bytes: total, failed: failed.length });
  if (!STILLS && !PACKED && !SPRITES) {
    if ((LOCAL_PAGE && Q.has('direct')) || !(await mediaFromMemory(Assets.hank('idle')))) useDirectMedia();   // v19: ?direct=1 on local pages plays clips from their address like Engine does (tests only)
    const idle = Assets.hank('idle');
    if (!idle || !(await videoHasAlpha(idle))) {
      trace('noAlpha');
      const sheets = MANIFEST.filter(e => e.p.startsWith('assets/sprite/rabbit.idle.'));   // this browser drops alpha from video: sprite sheets need no decoder
      SPRITES = true;
      const ok = sheets.length && (await Promise.all(sheets.map(e => fetchOne(e, () => {})))).every(Boolean);
      if (!ok) { SPRITES = false; STILLS = true; }
    }
  }
  await predecode();
  // the board cannot run without its symbols; the clips and art all have fallbacks
  const needed = SYM.map(s => `assets/sym/${s}.webp`).filter(p => failed.includes(p));
  if (needed.length) throw new Error('symbols failed to load');
  return failed;
}

// After the Go button is up: the rest, stills first, each put to use the moment it is in memory. Until then everything has a fallback.
async function loadLateAssets() {
  // the rare Rabbit clips (bored, bigwin, bait, flinch, drink, max) are not fetched here: Hank.lazy() fetches one on its first need
  const late = MANIFEST.filter(e => !BLOCKING.test(e.p) && usable(e) && !e.p.startsWith('assets/loader/') && !LAZY_CLIP.test(e.p) && !e.p.startsWith('assets/scenes/'));   // the loading screen's own art is in already; the painted card scenes come after, by Scenes.prefetch
  const need = e => !isSprite(e) ? 0 : /rabbit\.throw\./.test(e.p) ? 0 : /\.win\./.test(e.p) && !/^assets\/sprite\/rabbit/.test(e.p) ? 1 : /rabbit\.(bigwin|multi|bait|flinch)\./.test(e.p) ? 2 : 3;   // sprites in the order a round needs them
  const first = e => /\/musicBase\./.test(e.p) ? 0 : /^assets\/bg\/|^assets\/stage5\/(bg|title)-|^assets\/letters\//.test(e.p) ? 1 : 2;   // then the stampede's crowd and sound: a Rush can start on the first spins, and without them it has no stampede (seen on Engine 2026-11-20)
  const queue = late.slice().sort((a, b) => first(a) - first(b) || isVideo(a) - isVideo(b) || need(a) - need(b) || a.s - b.s);
  const worker = async () => { while (queue.length) { const e = queue.shift(); if (!(await fetchOne(e, () => {}))) { trace('lateClipFailed', e.p); continue; }
    if (isAudio(e)) { Sfx.attach(e.p); continue; }
    if (e.p.startsWith('assets/bg/')) applyArt();
    if (isSprite(e)) { const k = /^assets\/sprite\/(.+)\.\d+\.webp$/.exec(e.p); if (k && Sprites.have(k[1])) { if (k[1].startsWith('rabbit.')) Hank.attach(k[1].slice(7)); else Clips.attach(k[1].replace(/\.win$/, '')); } continue; }
    const hank = /rabbit\.(\w+)\.(?:pack\.mp4|webm)$/.exec(e.p), sym = /([\w-]+)\.win\.(?:pack\.mp4|webm)$/.exec(e.p);
    if (hank) Hank.attach(hank[1]); else if (sym) Clips.attach(sym[1]); } };
  await Promise.all(Array.from({ length: 2 }, worker));   // two at a time, so the board and the first rounds keep the bandwidth
  trace('lateClips', { files: late.length });
  Scenes.prefetch();   // then the card scenes, for this screen shape only, one at a time
}

// ---- 45-unpack.js
// Packed clips, for browsers with no VP9 alpha (iPhone, Safari): one H.264 video, colour on the left half and alpha on the right.
// One shared WebGL context joins the halves; the result is copied into ordinary 2D canvases.
const INK_RGB = [0x1a / 255, 0x14 / 255, 0x10 / 255];   // what tools/pack-clips.js flattened the colour over
const Unpack = {
  gl: null, cv: null, tex: null, up: null, dead: false, vids: [], lastV: null, lastT: -1, size: 640,
  init() {
    if (this.gl) return true; if (this.dead) return false;
    const cv = this.cv || document.createElement('canvas'); if (!this.direct) cv.width = cv.height = this.size;
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: LOCAL_PAGE });
    if (!gl) { this.dead = true; return false; }
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}'));
    // the colour was laid over the ink, so taking the ink back out leaves clean edges with no dark fringe
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision mediump float;varying vec2 u;uniform sampler2D t;uniform float h;const vec3 k=vec3(${INK_RGB.map(x => x.toFixed(4)).join(',')});
void main(){float x=clamp(u.x*.5,h,.5-h);float a=texture2D(t,vec2(.5+x,u.y)).r;vec3 c=texture2D(t,vec2(x,u.y)).rgb;gl_FragColor=vec4(clamp(c-k*(1.-a),0.,a),a);}`));
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { this.dead = true; return false; }
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    this.up = gl.getUniformLocation(p, 'h'); gl.clearColor(0, 0, 0, 0);
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); this.dead = true; this.gl = null; goStills(); });
    this.gl = gl; this.cv = cv; return true;
  },
  // paints the video's current frame into a 2D context. False means there is no real frame yet, so the caller keeps what is showing
  draw(v, ctx, w, h) {
    if (this.dead || !this.init() || v.readyState < 2 || !v.videoWidth) return false;
    const gl = this.gl;
    try {
      if (v !== this.lastV || v.currentTime !== this.lastT) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v); this.lastV = v; this.lastT = v.currentTime; }
      gl.viewport(0, 0, w, h); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(this.up, .5 / v.videoWidth); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!v._pkOk) {   // an iPhone can hand back an empty picture before the first real frame: never show that
        const px = new Uint8Array(4); let seen = false;
        for (let i = 1; i < 6 && !seen; i++) for (let j = 1; j < 6 && !seen; j++) { gl.readPixels((w * i / 6) | 0, (h * j / 6) | 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); seen = px[3] > 8; }
        if (!seen) return false;
        v._pkOk = true;
      }
      if (!this.direct) { ctx.clearRect(0, 0, w, h); ctx.drawImage(this.cv, 0, this.size - h, w, h, 0, 0, w, h); }   // Hank is direct: his canvas is the WebGL one, because copying WebGL into 2D every frame is what made him stutter on iPhone
      return true;
    } catch (e) { trace('unpackError', String(e)); return false; }
  },
  // iPhones only decode a video that has been played, and in Low Power Mode only after a tap: run each one for a moment
  add(v) { this.vids.push(v); this.prime(v); },
  prime(v) {
    if (v._primed || v._priming) return; v._priming = true;
    const p = v.play();
    if (!p) { v._priming = false; return; }
    p.then(() => { v._priming = false; v._primed = true; if (v._claimed) return; v.pause(); try { v.currentTime = 0; } catch (e) { /* not ready yet */ } }, () => { v._priming = false; });
  },
  primeAll() { this.vids.forEach(v => this.prime(v)); },
};
// the file's own URL, for a phone that refuses to play the in-memory copy
function packDirect(p) { const e = MANIFEST.find(x => x.p === p); return e ? e.p + '?v=' + e.v : ''; }
function retryDirect(v, p) { if (!PACKED || v._direct) return false; const u = packDirect(p); if (!u) return false; v._direct = true; trace('packDirect', p); v._primed = v._priming = false; v.src = u; v.load(); Unpack.prime(v); return true; }
function canPlayPacked() { return !!document.createElement('video').canPlayType('video/mp4; codecs="avc1.640028"') && Unpack.init(); }
function goStills() { if (STILLS) return; STILLS = true; PACKED = SPRITES = false; document.body.classList.remove('packed'); document.body.classList.add('stills'); trace('stills'); Hank.pose(Hank.name); Clips.stopAll(); }

// ---- 46-sprite-meta.js
// Written by tools/sprite-clips.js (symbol clips) and tools/rabbit-sprites.py (Petrik): frame layout of each sprite sheet clip. Do not edit by hand.
const SPRITE_META = {"cat.win":{"fps":12,"n":25,"w":192,"h":192,"cols":5,"per":25,"sheets":1},"caterpillar.idle-hookah":{"fps":12,"n":58,"w":192,"h":192,"cols":8,"per":58,"sheets":1},"caterpillar.idle-ring":{"fps":12,"n":36,"w":192,"h":192,"cols":6,"per":36,"sheets":1},"caterpillar.win":{"fps":12,"n":23,"w":192,"h":192,"cols":5,"per":23,"sheets":1},"clubs.fight-L":{"fps":12,"n":36,"w":192,"h":192,"cols":6,"per":36,"sheets":1},"clubs.fight-R":{"fps":12,"n":36,"w":192,"h":192,"cols":6,"per":36,"sheets":1},"clubs.fight-hit":{"fps":12,"n":40,"w":192,"h":192,"cols":7,"per":40,"sheets":1},"clubs.idle-miss":{"fps":12,"n":41,"w":192,"h":192,"cols":7,"per":41,"sheets":1},"clubs.idle-spit":{"fps":12,"n":34,"w":192,"h":192,"cols":6,"per":34,"sheets":1},"clubs.idle-yawn":{"fps":12,"n":41,"w":192,"h":192,"cols":7,"per":41,"sheets":1},"clubs.win":{"fps":12,"n":20,"w":192,"h":192,"cols":5,"per":20,"sheets":1},"crown.win":{"fps":12,"n":21,"w":192,"h":192,"cols":5,"per":21,"sheets":1},"diamonds.fight-L":{"fps":12,"n":36,"w":192,"h":192,"cols":6,"per":36,"sheets":1},"diamonds.fight-R":{"fps":12,"n":33,"w":192,"h":192,"cols":6,"per":33,"sheets":1},"diamonds.fight-hit":{"fps":12,"n":34,"w":192,"h":192,"cols":6,"per":34,"sheets":1},"diamonds.idle-feather":{"fps":12,"n":41,"w":192,"h":192,"cols":7,"per":41,"sheets":1},"diamonds.idle-poke":{"fps":12,"n":41,"w":192,"h":192,"cols":7,"per":41,"sheets":1},"diamonds.win":{"fps":12,"n":23,"w":192,"h":192,"cols":5,"per":23,"sheets":1},"hat.win":{"fps":12,"n":23,"w":192,"h":192,"cols":5,"per":23,"sheets":1},"hearts.fight-L":{"fps":12,"n":24,"w":192,"h":192,"cols":5,"per":24,"sheets":1},"hearts.fight-R":{"fps":12,"n":32,"w":192,"h":192,"cols":6,"per":32,"sheets":1},"hearts.fight-hit":{"fps":12,"n":35,"w":192,"h":192,"cols":6,"per":35,"sheets":1},"hearts.idle-polish":{"fps":12,"n":41,"w":192,"h":192,"cols":7,"per":41,"sheets":1},"hearts.idle-yawn":{"fps":12,"n":41,"w":192,"h":192,"cols":7,"per":41,"sheets":1},"hearts.win":{"fps":12,"n":25,"w":192,"h":192,"cols":5,"per":25,"sheets":1},"hole.win":{"fps":12,"n":21,"w":192,"h":192,"cols":5,"per":21,"sheets":1},"rabbit.bait":{"fps":24,"n":87,"w":561,"h":461,"sheets":1,"bytes":26028300,"fr":[[0,0,0,197,328,156,75],[0,199,0,197,328,156,75],[0,398,0,197,328,156,75],[0,597,0,197,328,156,75],[0,796,0,196,328,156,75],[0,994,0,196,328,156,75],[0,1192,0,196,328,156,75],[0,1390,0,196,328,156,75],[0,1588,0,197,328,156,75],[0,1787,0,197,328,156,75],[0,3240,330,198,327,155,76],[0,923,660,199,325,155,78],[0,183,660,200,326,155,77],[0,1124,660,201,325,154,78],[0,856,989,202,323,154,80],[0,1060,989,204,323,154,80],[0,1266,989,205,323,153,80],[0,1473,989,207,323,152,80],[0,3426,989,207,322,152,81],[0,1682,989,207,323,151,80],[0,1327,660,205,324,150,79],[0,1534,660,201,324,149,79],[0,385,660,169,326,148,77],[0,3440,330,167,327,147,76],[0,3609,330,165,327,147,76],[0,3776,330,165,327,147,76],[0,1737,660,165,324,147,79],[0,1904,660,166,324,146,79],[0,1891,989,167,323,146,80],[0,2072,660,167,324,146,79],[0,2060,989,167,323,146,80],[0,2229,989,167,323,146,80],[0,2398,989,167,323,146,80],[0,2567,989,167,323,146,80],[0,2736,989,167,323,146,80],[0,2905,989,167,323,146,80],[0,2241,660,167,324,146,79],[0,2410,660,167,324,146,79],[0,2579,660,167,324,146,79],[0,2748,660,167,324,146,79],[0,2917,660,167,324,146,79],[0,3086,660,167,324,146,79],[0,3255,660,167,324,146,79],[0,3424,660,167,324,146,79],[0,3593,660,167,324,146,79],[0,3762,660,167,324,146,79],[0,0,989,167,324,146,79],[0,169,989,167,324,146,79],[0,338,989,167,324,146,79],[0,507,989,167,324,146,79],[0,3635,989,169,322,145,81],[0,3806,989,169,322,145,81],[0,349,1315,170,321,144,82],[0,0,1315,171,322,144,81],[0,3074,989,172,323,144,80],[0,173,1315,174,322,145,81],[0,3248,989,176,323,147,80],[0,676,989,178,324,149,79],[0,556,660,180,326,152,77],[0,0,660,181,327,154,76],[0,738,660,183,326,157,77],[0,1986,0,186,328,159,75],[0,2174,0,188,328,160,75],[0,2364,0,189,328,160,75],[0,2555,0,189,328,160,75],[0,2746,0,195,328,159,75],[0,2943,0,197,328,158,75],[0,3142,0,198,328,158,75],[0,3342,0,203,328,157,75],[0,3547,0,200,328,157,75],[0,3749,0,197,328,156,75],[0,0,330,189,328,156,75],[0,191,330,184,328,156,75],[0,377,330,187,328,156,75],[0,566,330,193,328,156,75],[0,761,330,198,328,156,75],[0,961,330,203,328,156,75],[0,1166,330,207,328,156,75],[0,1375,330,210,328,156,75],[0,1587,330,211,328,156,75],[0,1800,330,211,328,156,75],[0,2013,330,210,328,156,75],[0,2225,330,208,328,156,75],[0,2435,330,206,328,156,75],[0,2643,330,197,328,156,75],[0,2842,330,197,328,156,75],[0,3041,330,197,328,156,75]]},"rabbit.bigwin":{"fps":24,"n":105,"w":561,"h":461,"sheets":1,"bytes":31458184,"fr":[[0,0,0,263,337,145,66],[0,530,0,264,333,144,70],[0,1062,0,262,330,145,73],[0,2898,999,258,326,147,77],[0,1637,1329,256,324,147,79],[0,3718,1329,249,322,151,81],[0,0,1657,247,322,148,81],[0,249,1657,253,322,136,81],[0,504,1657,257,322,127,81],[0,1777,1657,256,320,121,83],[0,3214,1329,250,323,120,80],[0,1895,1329,241,324,122,79],[0,3158,999,219,326,137,77],[0,666,1329,205,325,145,78],[0,873,1329,192,325,153,78],[0,1067,1329,186,325,156,78],[0,2138,1329,184,324,156,79],[0,3379,999,182,326,156,77],[0,3563,999,181,326,156,77],[0,2166,999,181,327,156,76],[0,2349,999,181,327,156,76],[0,1590,0,182,328,156,75],[0,1774,0,184,328,156,75],[0,1960,0,186,328,156,75],[0,2148,0,189,328,156,75],[0,2339,0,192,328,156,75],[0,2533,0,195,328,156,75],[0,2730,0,198,328,156,75],[0,2930,0,201,328,156,75],[0,3133,0,204,328,156,75],[0,3339,0,206,328,156,75],[0,3547,0,207,328,156,75],[0,3756,0,208,328,156,75],[0,0,339,208,328,156,75],[0,210,339,207,328,156,75],[0,419,339,206,328,156,75],[0,627,339,204,328,156,75],[0,833,339,202,328,156,75],[0,1037,339,200,328,156,75],[0,1239,339,198,328,156,75],[0,1439,339,195,328,156,75],[0,1636,339,193,328,156,75],[0,1831,339,191,328,156,75],[0,2024,339,190,328,156,75],[0,2216,339,189,328,156,75],[0,2407,339,189,328,156,75],[0,2598,339,189,328,156,75],[0,2789,339,190,328,156,75],[0,2981,339,191,328,156,75],[0,3174,339,192,328,156,75],[0,3368,339,197,328,156,75],[0,3567,339,197,328,156,75],[0,3766,339,197,328,156,75],[0,0,669,197,328,156,75],[0,199,669,197,328,156,75],[0,398,669,192,328,156,75],[0,592,669,191,328,156,75],[0,785,669,190,328,156,75],[0,977,669,189,328,156,75],[0,1168,669,189,328,156,75],[0,1359,669,189,328,156,75],[0,1550,669,190,328,156,75],[0,1742,669,191,328,156,75],[0,1935,669,193,328,156,75],[0,2130,669,195,328,156,75],[0,2327,669,198,328,156,75],[0,2527,669,200,328,156,75],[0,2729,669,202,328,156,75],[0,2933,669,204,328,156,75],[0,3139,669,206,328,156,75],[0,3347,669,207,328,156,75],[0,3556,669,208,328,156,75],[0,3766,669,208,328,156,75],[0,0,999,207,328,156,75],[0,209,999,206,328,156,75],[0,417,999,204,328,156,75],[0,623,999,201,328,156,75],[0,826,999,198,328,156,75],[0,1026,999,195,328,156,75],[0,1223,999,192,328,156,75],[0,1417,999,189,328,156,75],[0,1608,999,186,328,156,75],[0,1796,999,184,328,156,75],[0,1982,999,182,328,156,75],[0,2532,999,181,327,156,76],[0,2715,999,181,327,156,76],[0,3746,999,181,326,156,77],[0,0,1329,182,326,156,77],[0,2324,1329,184,324,156,79],[0,1255,1329,186,325,156,78],[0,1443,1329,192,325,153,78],[0,2510,1329,205,324,145,79],[0,184,1329,219,326,137,77],[0,2717,1329,237,324,126,79],[0,3466,1329,250,323,120,80],[0,2035,1657,256,320,121,83],[0,763,1657,257,322,127,81],[0,1022,1657,252,322,137,81],[0,1276,1657,247,322,148,81],[0,1525,1657,250,322,150,81],[0,2956,1329,256,324,147,79],[0,405,1329,259,326,146,77],[0,1326,0,262,330,145,73],[0,796,0,264,333,144,70],[0,265,0,263,337,145,66]]},"rabbit.bored":{"fps":24,"n":89,"w":561,"h":461,"sheets":1,"bytes":26379648,"fr":[[0,1024,0,197,328,156,75],[0,1223,0,197,328,156,75],[0,1422,0,196,328,156,75],[0,1620,0,196,328,156,75],[0,1818,0,196,328,156,75],[0,2016,0,197,328,156,75],[0,2215,0,197,328,156,75],[0,2414,0,198,328,156,75],[0,2570,331,198,326,156,77],[0,2614,0,199,328,156,75],[0,2815,0,199,328,156,75],[0,1382,331,201,327,155,76],[0,3016,0,202,328,155,75],[0,0,0,202,329,155,74],[0,204,0,203,329,155,74],[0,409,0,203,329,155,74],[0,614,0,203,329,155,74],[0,819,0,203,329,155,74],[0,3220,0,204,328,154,75],[0,3426,0,204,328,154,75],[0,3632,0,204,328,154,75],[0,3838,0,203,328,154,75],[0,0,331,202,328,154,75],[0,204,331,202,328,154,75],[0,1585,331,201,327,154,76],[0,1788,331,200,327,154,76],[0,2770,331,200,326,153,77],[0,1396,661,199,324,153,79],[0,3416,661,199,323,152,80],[0,1597,661,198,324,152,79],[0,779,989,197,322,151,81],[0,3617,661,197,323,150,80],[0,3816,661,197,323,150,80],[0,0,989,196,323,150,80],[0,198,989,197,323,149,80],[0,1797,661,197,324,149,79],[0,1996,661,198,324,149,79],[0,802,661,199,325,149,78],[0,2196,661,200,324,149,79],[0,2972,331,201,326,149,77],[0,3175,331,202,326,149,77],[0,3379,331,204,326,149,77],[0,3585,331,205,326,149,77],[0,3792,331,206,326,149,77],[0,0,661,207,326,149,77],[0,209,661,208,326,149,77],[0,2398,661,208,324,149,79],[0,2608,661,208,324,149,79],[0,2818,661,207,324,150,79],[0,1003,661,205,325,152,78],[0,3027,661,202,324,155,79],[0,397,989,197,323,159,80],[0,1169,989,193,321,163,82],[0,978,989,189,322,167,81],[0,1364,989,184,321,171,82],[0,0,1314,179,318,176,85],[0,181,1314,178,318,177,85],[0,361,1314,178,318,177,85],[0,541,1314,178,318,177,85],[0,721,1314,178,318,177,85],[0,901,1314,179,318,177,85],[0,1082,1314,180,318,177,85],[0,2283,989,181,319,177,84],[0,2466,989,181,319,177,84],[0,2649,989,181,319,178,84],[0,2832,989,182,319,178,84],[0,3016,989,182,319,178,84],[0,1264,1314,183,318,178,85],[0,3200,989,183,319,178,84],[0,3385,989,183,319,178,84],[0,3570,989,183,319,178,84],[0,3755,989,182,319,178,84],[0,1732,989,182,320,178,83],[0,1916,989,182,320,178,83],[0,2100,989,181,320,178,83],[0,1550,989,180,321,178,82],[0,596,989,181,323,175,80],[0,3231,661,183,324,172,79],[0,1210,661,184,325,169,78],[0,419,661,186,326,166,77],[0,1990,331,188,327,163,76],[0,2180,331,189,327,161,76],[0,408,331,189,328,160,75],[0,599,331,190,328,158,75],[0,791,331,191,328,157,75],[0,607,661,193,326,156,77],[0,2371,331,197,327,156,76],[0,984,331,197,328,156,75],[0,1183,331,197,328,156,75]]},"rabbit.drink":{"fps":24,"n":94,"w":561,"h":461,"sheets":1,"bytes":28734752,"fr":[[0,2772,781,197,328,156,75],[0,2971,781,197,328,156,75],[0,3170,781,196,328,156,75],[0,3368,781,196,328,156,75],[0,3566,781,195,328,157,75],[0,3763,781,193,328,160,75],[0,3487,1115,190,327,163,76],[0,2643,1445,185,326,168,77],[0,3396,1445,184,325,170,78],[0,3582,1445,183,325,171,78],[0,3767,1445,185,323,170,80],[0,2830,1445,185,326,170,77],[0,3679,1115,186,327,169,76],[0,3867,1115,187,327,169,76],[0,0,1115,187,328,169,75],[0,189,1115,188,328,168,75],[0,379,1115,187,328,169,75],[0,356,781,185,331,170,72],[0,543,781,184,331,171,72],[0,1108,781,181,330,174,73],[0,3064,402,177,332,177,71],[0,3243,402,177,332,177,71],[0,3422,402,176,332,177,71],[0,3600,402,176,332,177,71],[0,3778,402,175,332,177,71],[0,0,781,175,332,177,71],[0,1291,781,175,330,177,73],[0,729,781,175,331,177,72],[0,1468,781,175,330,177,73],[0,177,781,177,332,175,71],[0,2870,402,192,335,165,68],[0,2457,402,202,341,156,62],[0,2018,402,219,349,145,54],[0,1554,402,234,354,133,49],[0,1064,402,249,362,124,41],[0,799,402,263,369,116,34],[0,0,402,277,377,108,26],[0,3314,0,285,384,105,19],[0,3019,0,293,389,101,14],[0,2429,0,298,395,99,8],[0,1220,0,299,397,99,6],[0,1827,0,302,396,99,7],[0,1521,0,304,397,98,6],[0,612,0,301,399,101,4],[0,0,0,305,400,100,3],[0,307,0,303,400,102,3],[0,915,0,303,399,102,4],[0,2131,0,296,396,107,7],[0,2729,0,288,390,111,13],[0,3601,0,277,384,118,19],[0,279,402,264,377,125,26],[0,545,402,252,370,131,33],[0,1315,402,237,362,139,41],[0,1790,402,226,353,144,50],[0,2239,402,216,344,149,59],[0,2661,402,207,337,152,66],[0,906,781,200,331,155,72],[0,1645,781,195,329,157,74],[0,3017,1445,193,326,158,77],[0,0,1445,192,327,158,76],[0,194,1445,191,327,158,76],[0,387,1445,192,327,157,76],[0,581,1445,191,327,157,76],[0,774,1445,191,327,157,76],[0,967,1445,193,327,156,76],[0,568,1115,194,328,156,75],[0,764,1115,194,328,156,75],[0,960,1115,195,328,156,75],[0,1157,1115,196,328,156,75],[0,1355,1115,196,328,156,75],[0,1553,1115,197,328,156,75],[0,1752,1115,194,328,159,75],[0,1948,1115,188,328,166,75],[0,2138,1115,182,328,172,75],[0,1162,1445,181,327,174,76],[0,1345,1445,181,327,174,76],[0,1528,1445,182,327,174,76],[0,3212,1445,182,326,174,77],[0,1712,1445,183,327,174,76],[0,1897,1445,184,327,174,76],[0,2322,1115,184,328,174,75],[0,2083,1445,185,327,174,76],[0,1842,781,185,329,174,74],[0,2029,781,185,329,174,74],[0,2270,1445,185,327,174,76],[0,2216,781,185,329,174,74],[0,2457,1445,184,327,174,76],[0,2403,781,183,329,175,74],[0,2588,781,182,329,175,74],[0,2508,1115,181,328,175,75],[0,2691,1115,198,328,157,75],[0,2891,1115,196,328,157,75],[0,3089,1115,197,328,156,75],[0,3288,1115,197,328,156,75]]},"rabbit.flinch":{"fps":24,"n":94,"w":561,"h":461,"sheets":1,"bytes":27028428,"fr":[[0,585,343,197,328,156,75],[0,784,343,197,328,156,75],[0,2876,1004,197,326,156,77],[0,3075,1004,196,326,157,77],[0,2299,1333,194,322,159,81],[0,2495,1333,194,322,159,81],[0,2882,1333,189,316,163,87],[0,2691,1333,189,317,163,86],[0,2552,0,235,334,123,69],[0,2789,0,235,334,123,69],[0,1568,0,246,339,120,64],[0,1816,0,246,339,120,64],[0,1052,0,256,340,121,63],[0,1310,0,256,340,121,63],[0,0,0,261,341,123,62],[0,263,0,261,341,123,62],[0,526,0,261,341,125,62],[0,789,0,261,341,125,62],[0,2064,0,242,337,143,66],[0,2308,0,242,335,143,68],[0,983,343,223,328,159,75],[0,1208,343,223,328,159,75],[0,1953,674,218,327,159,76],[0,2173,674,218,327,159,76],[0,1147,1333,208,325,159,78],[0,3273,1004,208,326,159,77],[0,3483,1004,197,326,159,77],[0,3682,1004,197,326,159,77],[0,1357,1333,188,325,159,78],[0,2393,674,189,327,159,76],[0,2584,674,185,327,159,76],[0,2771,674,185,327,159,76],[0,2958,674,186,327,159,76],[0,3146,674,186,327,159,76],[0,3334,674,189,327,159,76],[0,3525,674,189,327,159,76],[0,3716,674,193,327,159,76],[0,0,1004,193,327,159,76],[0,195,1004,196,327,159,76],[0,393,1004,196,327,159,76],[0,1433,343,199,328,159,75],[0,1634,343,199,328,159,75],[0,1835,343,201,328,159,75],[0,2038,343,201,328,159,75],[0,2241,343,202,328,159,75],[0,2445,343,202,328,159,75],[0,2649,343,201,328,159,75],[0,2852,343,201,328,159,75],[0,3055,343,199,328,159,75],[0,3256,343,199,328,159,75],[0,3026,0,196,329,159,74],[0,3224,0,196,329,159,74],[0,3422,0,194,329,159,74],[0,3618,0,194,329,159,74],[0,3814,0,193,329,159,74],[0,0,343,193,329,159,74],[0,195,343,193,329,159,74],[0,390,343,193,329,159,74],[0,3457,343,192,328,161,75],[0,3651,343,192,328,161,75],[0,591,1004,191,327,164,76],[0,784,1004,191,327,164,76],[0,977,1004,189,327,168,76],[0,1168,1004,189,327,168,76],[0,3845,343,189,328,169,75],[0,0,674,189,328,169,75],[0,191,674,190,328,168,75],[0,383,674,190,328,168,75],[0,575,674,191,328,167,75],[0,768,674,191,328,167,75],[0,3881,1004,192,326,166,77],[0,0,1333,192,326,166,77],[0,1359,1004,189,327,167,76],[0,1550,1004,189,327,167,76],[0,194,1333,186,326,168,77],[0,1741,1004,185,327,169,76],[0,382,1333,183,326,170,77],[0,567,1333,183,326,170,77],[0,1547,1333,179,325,173,78],[0,1928,1004,179,327,173,76],[0,2109,1004,184,327,168,76],[0,1728,1333,184,325,168,78],[0,2295,1004,189,327,163,76],[0,1914,1333,189,325,163,78],[0,2486,1004,192,327,160,76],[0,2105,1333,192,325,160,78],[0,752,1333,194,326,158,77],[0,2680,1004,194,327,158,76],[0,961,674,196,328,156,75],[0,1159,674,196,328,156,75],[0,1357,674,196,328,156,75],[0,948,1333,197,326,156,77],[0,1555,674,197,328,156,75],[0,1754,674,197,328,156,75]]},"rabbit.idle":{"fps":24,"n":134,"w":561,"h":461,"sheets":1,"bytes":36852192,"fr":[[0,195,671,197,328,156,75],[0,394,671,197,328,156,75],[0,1199,1662,197,326,156,77],[0,593,671,197,328,156,75],[0,792,671,197,328,156,75],[0,991,671,197,328,156,75],[0,1190,671,197,328,156,75],[0,1389,671,197,328,156,75],[0,1588,671,197,328,156,75],[0,1787,671,197,328,156,75],[0,1986,671,197,328,156,75],[0,2185,671,197,328,156,75],[0,2384,671,197,328,156,75],[0,2583,671,197,328,156,75],[0,2782,671,197,328,156,75],[0,2981,671,197,328,156,75],[0,3180,671,197,328,156,75],[0,3379,671,197,328,156,75],[0,3578,671,197,328,156,75],[0,3777,671,197,328,156,75],[0,0,1002,197,328,156,75],[0,199,1002,197,328,156,75],[0,398,1002,197,328,156,75],[0,597,1002,197,328,156,75],[0,796,1002,197,328,156,75],[0,995,1002,197,328,156,75],[0,1393,1332,197,327,156,76],[0,1592,1332,200,327,153,76],[0,1430,1991,216,317,137,86],[0,1648,1991,212,309,141,94],[0,2293,1991,218,287,135,116],[0,2726,1991,213,282,140,121],[0,3153,1991,210,280,143,123],[0,2941,1991,210,281,143,122],[0,2513,1991,211,286,142,117],[0,2075,1991,216,294,137,109],[0,1862,1991,211,305,142,98],[0,1021,1991,204,323,149,80],[0,1794,1332,197,327,156,76],[0,2520,337,197,329,156,74],[0,1993,1332,197,327,156,76],[0,3567,1662,197,325,156,78],[0,2192,1332,197,327,156,76],[0,2391,1332,197,327,156,76],[0,2590,1332,197,327,156,76],[0,1398,1662,197,326,156,77],[0,3766,1662,197,325,156,78],[0,2789,1332,197,327,156,76],[0,0,1991,197,325,156,78],[0,1597,1662,197,326,156,77],[0,1194,1002,197,328,156,75],[0,1393,1002,197,328,156,75],[0,1592,1002,197,328,156,75],[0,1791,1002,196,328,156,75],[0,1989,1002,196,328,156,75],[0,1796,1662,196,326,156,77],[0,2187,1002,195,328,157,75],[0,2384,1002,195,328,157,75],[0,2719,337,194,329,157,74],[0,2915,337,193,329,158,74],[0,3110,337,193,329,158,74],[0,3305,337,193,329,158,74],[0,3500,337,192,329,158,74],[0,2988,1332,192,327,158,76],[0,1994,1662,190,326,159,77],[0,2581,1002,191,328,158,75],[0,2774,1002,192,328,157,75],[0,3182,1332,192,327,157,76],[0,3376,1332,191,327,157,76],[0,3569,1332,193,327,155,76],[0,3764,1332,194,327,155,76],[0,0,1662,194,327,155,76],[0,2186,1662,194,326,155,77],[0,2382,1662,195,326,155,77],[0,2579,1662,196,326,155,77],[0,2968,1002,196,328,155,75],[0,3166,1002,197,328,155,75],[0,3365,1002,198,328,155,75],[0,3565,1002,198,328,155,75],[0,3765,1002,196,328,156,75],[0,196,1662,199,327,155,76],[0,397,1662,200,327,154,76],[0,2777,1662,199,326,155,77],[0,406,1991,202,324,153,79],[0,1227,1991,201,323,154,80],[0,610,1991,203,324,152,79],[0,815,1991,204,324,152,79],[0,199,1991,205,325,151,78],[0,599,1662,206,327,151,76],[0,0,1332,208,328,150,75],[0,3694,337,208,329,150,74],[0,3343,0,209,332,150,71],[0,207,337,211,331,149,72],[0,420,337,212,331,149,72],[0,634,337,213,331,149,72],[0,1222,0,213,333,149,70],[0,1437,0,213,333,149,70],[0,1652,0,214,333,149,70],[0,1868,0,214,333,149,70],[0,2084,0,214,333,149,70],[0,2300,0,213,333,149,70],[0,849,337,213,331,149,72],[0,1064,337,212,331,149,72],[0,2515,0,211,333,149,70],[0,3554,0,211,332,149,71],[0,1278,337,211,331,149,72],[0,1491,337,211,331,149,72],[0,3767,0,211,332,149,71],[0,1704,337,210,331,149,72],[0,2728,0,208,333,151,70],[0,1916,337,208,331,150,72],[0,814,0,208,334,150,69],[0,0,337,205,332,152,71],[0,2938,0,203,333,153,70],[0,0,0,203,335,152,68],[0,205,0,203,335,152,68],[0,410,0,201,335,153,68],[0,613,0,199,335,154,68],[0,3143,0,198,333,154,70],[0,1024,0,196,334,155,69],[0,2126,337,196,331,155,72],[0,2324,337,194,330,156,73],[0,210,1332,194,328,156,75],[0,406,1332,193,328,156,75],[0,601,1332,193,328,156,75],[0,0,671,193,329,156,74],[0,2978,1662,193,326,156,77],[0,807,1662,193,327,156,76],[0,3173,1662,193,326,156,77],[0,1002,1662,195,327,156,76],[0,3368,1662,197,326,156,77],[0,796,1332,197,328,156,75],[0,995,1332,197,328,156,75],[0,1194,1332,197,328,156,75]]},"rabbit.joy":{"fps":24,"n":57,"w":561,"h":461,"sheets":1,"bytes":20599260,"fr":[[0,0,0,264,332,153,71],[0,2959,0,298,328,134,75],[0,1968,334,318,322,122,81],[0,3384,334,327,315,117,88],[0,758,664,318,305,120,98],[0,1782,664,291,297,131,106],[0,2760,664,259,291,139,112],[0,3676,664,228,285,146,118],[0,627,980,206,282,149,121],[0,0,980,197,285,149,118],[0,3282,664,195,290,150,113],[0,2075,664,194,297,150,106],[0,1398,664,190,303,151,100],[0,378,664,188,309,151,94],[0,0,664,187,314,151,89],[0,3002,334,189,317,152,86],[0,2288,334,195,322,153,81],[0,1764,334,202,323,153,80],[0,699,334,209,327,154,76],[0,3259,0,215,328,155,75],[0,532,0,219,329,156,74],[0,753,0,221,329,156,74],[0,976,0,221,329,156,74],[0,1199,0,219,329,156,74],[0,1420,0,218,329,156,74],[0,1640,0,215,329,156,74],[0,3476,0,199,328,156,75],[0,3677,0,196,328,156,75],[0,3875,0,196,328,156,75],[0,0,334,196,328,156,75],[0,198,334,199,328,156,75],[0,1857,0,215,329,156,74],[0,2074,0,218,329,156,74],[0,2294,0,219,329,156,74],[0,910,334,220,327,156,76],[0,2515,0,221,329,156,74],[0,2738,0,219,329,156,74],[0,1132,334,215,327,155,76],[0,1349,334,209,327,154,76],[0,1560,334,202,324,153,79],[0,2485,334,195,322,153,81],[0,3193,334,189,317,152,86],[0,189,664,187,314,151,89],[0,568,664,188,309,151,94],[0,1590,664,190,303,151,100],[0,2271,664,194,297,150,106],[0,3479,664,195,290,150,113],[0,199,980,196,285,149,118],[0,835,980,206,282,149,121],[0,397,980,228,285,146,118],[0,3021,664,259,291,139,112],[0,2467,664,291,297,131,106],[0,1078,664,318,305,120,98],[0,3713,334,327,315,117,88],[0,2682,334,318,322,122,81],[0,399,334,298,328,134,75],[0,266,0,264,332,153,71]]},"rabbit.max":{"fps":24,"n":105,"w":561,"h":461,"sheets":1,"bytes":31458184,"fr":[[0,0,0,263,337,145,66],[0,530,0,264,333,144,70],[0,1062,0,262,330,145,73],[0,2898,999,258,326,147,77],[0,1637,1329,256,324,147,79],[0,3718,1329,249,322,151,81],[0,0,1657,247,322,148,81],[0,249,1657,253,322,136,81],[0,504,1657,257,322,127,81],[0,1777,1657,256,320,121,83],[0,3214,1329,250,323,120,80],[0,1895,1329,241,324,122,79],[0,3158,999,219,326,137,77],[0,666,1329,205,325,145,78],[0,873,1329,192,325,153,78],[0,1067,1329,186,325,156,78],[0,2138,1329,184,324,156,79],[0,3379,999,182,326,156,77],[0,3563,999,181,326,156,77],[0,2166,999,181,327,156,76],[0,2349,999,181,327,156,76],[0,1590,0,182,328,156,75],[0,1774,0,184,328,156,75],[0,1960,0,186,328,156,75],[0,2148,0,189,328,156,75],[0,2339,0,192,328,156,75],[0,2533,0,195,328,156,75],[0,2730,0,198,328,156,75],[0,2930,0,201,328,156,75],[0,3133,0,204,328,156,75],[0,3339,0,206,328,156,75],[0,3547,0,207,328,156,75],[0,3756,0,208,328,156,75],[0,0,339,208,328,156,75],[0,210,339,207,328,156,75],[0,419,339,206,328,156,75],[0,627,339,204,328,156,75],[0,833,339,202,328,156,75],[0,1037,339,200,328,156,75],[0,1239,339,198,328,156,75],[0,1439,339,195,328,156,75],[0,1636,339,193,328,156,75],[0,1831,339,191,328,156,75],[0,2024,339,190,328,156,75],[0,2216,339,189,328,156,75],[0,2407,339,189,328,156,75],[0,2598,339,189,328,156,75],[0,2789,339,190,328,156,75],[0,2981,339,191,328,156,75],[0,3174,339,192,328,156,75],[0,3368,339,197,328,156,75],[0,3567,339,197,328,156,75],[0,3766,339,197,328,156,75],[0,0,669,197,328,156,75],[0,199,669,197,328,156,75],[0,398,669,192,328,156,75],[0,592,669,191,328,156,75],[0,785,669,190,328,156,75],[0,977,669,189,328,156,75],[0,1168,669,189,328,156,75],[0,1359,669,189,328,156,75],[0,1550,669,190,328,156,75],[0,1742,669,191,328,156,75],[0,1935,669,193,328,156,75],[0,2130,669,195,328,156,75],[0,2327,669,198,328,156,75],[0,2527,669,200,328,156,75],[0,2729,669,202,328,156,75],[0,2933,669,204,328,156,75],[0,3139,669,206,328,156,75],[0,3347,669,207,328,156,75],[0,3556,669,208,328,156,75],[0,3766,669,208,328,156,75],[0,0,999,207,328,156,75],[0,209,999,206,328,156,75],[0,417,999,204,328,156,75],[0,623,999,201,328,156,75],[0,826,999,198,328,156,75],[0,1026,999,195,328,156,75],[0,1223,999,192,328,156,75],[0,1417,999,189,328,156,75],[0,1608,999,186,328,156,75],[0,1796,999,184,328,156,75],[0,1982,999,182,328,156,75],[0,2532,999,181,327,156,76],[0,2715,999,181,327,156,76],[0,3746,999,181,326,156,77],[0,0,1329,182,326,156,77],[0,2324,1329,184,324,156,79],[0,1255,1329,186,325,156,78],[0,1443,1329,192,325,153,78],[0,2510,1329,205,324,145,79],[0,184,1329,219,326,137,77],[0,2717,1329,237,324,126,79],[0,3466,1329,250,323,120,80],[0,2035,1657,256,320,121,83],[0,763,1657,257,322,127,81],[0,1022,1657,252,322,137,81],[0,1276,1657,247,322,148,81],[0,1525,1657,250,322,150,81],[0,2956,1329,256,324,147,79],[0,405,1329,259,326,146,77],[0,1326,0,262,330,145,73],[0,796,0,264,333,144,70],[0,265,0,263,337,145,66]]},"rabbit.multi":{"fps":24,"n":92,"w":561,"h":461,"sheets":1,"bytes":26983944,"fr":[[0,2061,335,197,328,156,75],[0,2260,335,197,328,156,75],[0,2459,335,196,328,156,75],[0,2657,335,197,328,156,75],[0,2856,335,200,328,156,75],[0,3058,335,206,328,155,75],[0,3822,996,212,326,155,77],[0,3319,666,221,327,154,76],[0,0,335,229,329,153,74],[0,231,335,238,329,152,74],[0,471,335,246,329,151,74],[0,719,335,253,329,150,74],[0,974,335,259,329,150,74],[0,3266,335,264,328,149,75],[0,3532,335,268,328,148,75],[0,3802,335,270,328,148,75],[0,0,1325,271,326,148,77],[0,3542,666,272,327,147,76],[0,3816,666,270,327,148,76],[0,0,996,265,327,148,76],[0,267,996,257,327,149,76],[0,526,996,247,327,150,76],[0,775,996,233,327,151,76],[0,1010,996,219,327,151,76],[0,1231,996,204,327,152,76],[0,273,1325,191,326,153,77],[0,466,1325,186,326,154,77],[0,0,666,186,328,154,75],[0,188,666,189,328,153,75],[0,1437,996,207,327,151,76],[0,1235,335,235,329,148,74],[0,1472,335,264,329,146,74],[0,379,666,292,328,145,75],[0,673,666,318,328,144,75],[0,654,1325,349,326,144,77],[0,1646,996,380,327,144,76],[0,2028,996,409,327,145,76],[0,2439,996,415,327,146,76],[0,2856,996,205,327,147,76],[0,3063,996,204,327,147,76],[0,1005,1325,202,326,148,77],[0,993,666,201,328,149,75],[0,1196,666,201,328,149,75],[0,1399,666,201,328,149,75],[0,1602,666,200,328,150,75],[0,1804,666,200,328,150,75],[0,2006,666,199,328,151,75],[0,2207,666,196,328,155,75],[0,3269,996,189,327,162,76],[0,1389,1325,184,325,166,78],[0,1209,1325,178,326,171,77],[0,2044,1325,173,324,171,79],[0,1575,1325,164,325,170,78],[0,1741,1325,155,325,169,78],[0,1898,1325,144,325,169,78],[0,2405,666,142,328,169,75],[0,1738,335,141,329,170,74],[0,3557,0,140,330,171,73],[0,1019,0,138,331,173,72],[0,1159,0,136,331,175,72],[0,1297,0,134,331,177,72],[0,450,0,134,332,177,71],[0,586,0,134,332,177,71],[0,722,0,134,332,177,71],[0,1433,0,134,331,177,72],[0,1569,0,134,331,177,72],[0,1705,0,134,331,177,72],[0,1841,0,134,331,177,72],[0,1977,0,134,331,177,72],[0,2113,0,134,331,177,72],[0,2249,0,136,331,175,72],[0,2387,0,139,331,172,72],[0,2528,0,142,331,169,72],[0,2672,0,142,331,169,72],[0,2816,0,142,331,169,72],[0,2960,0,142,331,169,72],[0,3699,0,142,330,169,73],[0,3104,0,142,331,169,72],[0,3248,0,142,331,169,72],[0,0,0,143,333,170,70],[0,145,0,148,333,170,70],[0,295,0,153,333,169,70],[0,858,0,159,332,168,71],[0,3392,0,163,331,165,72],[0,3843,0,165,330,164,73],[0,2549,666,171,328,160,75],[0,3460,996,174,327,158,76],[0,1881,335,178,329,156,74],[0,3636,996,184,327,156,76],[0,2722,666,197,328,156,75],[0,2921,666,197,328,156,75],[0,3120,666,197,328,156,75]]},"rabbit.throw":{"fps":24,"n":94,"w":561,"h":461,"sheets":1,"bytes":26938064,"fr":[[0,1868,334,197,328,156,75],[0,2067,334,197,328,156,75],[0,2266,334,196,328,156,75],[0,2464,334,196,328,156,75],[0,2662,334,199,328,156,75],[0,2863,334,207,328,156,75],[0,3072,334,216,328,157,75],[0,3290,334,228,328,157,75],[0,3520,334,241,328,158,75],[0,3026,0,253,329,158,74],[0,3281,0,262,329,159,74],[0,3545,0,268,329,159,74],[0,3815,0,269,329,159,74],[0,0,334,265,329,160,74],[0,2663,665,256,327,160,76],[0,3763,334,244,328,160,75],[0,0,665,228,328,159,75],[0,230,665,209,328,159,75],[0,2921,665,190,327,159,76],[0,3113,665,174,327,159,76],[0,3289,665,179,327,159,76],[0,3470,665,186,327,158,76],[0,3658,665,192,327,157,76],[0,3852,665,200,327,156,76],[0,441,665,221,328,154,75],[0,267,334,269,329,152,74],[0,431,0,310,330,150,73],[0,743,0,343,330,149,73],[0,1088,0,374,330,148,73],[0,1464,0,192,330,148,73],[0,664,665,191,328,148,75],[0,538,334,193,329,148,74],[0,0,995,193,327,149,76],[0,2065,995,192,326,150,77],[0,195,995,192,327,151,76],[0,2259,995,193,326,151,77],[0,2454,995,192,326,152,77],[0,2648,995,191,326,152,77],[0,389,995,191,327,152,76],[0,582,995,192,327,152,76],[0,776,995,192,327,152,76],[0,970,995,189,327,156,76],[0,3169,995,183,325,162,78],[0,2841,995,178,326,167,77],[0,3354,995,175,325,172,78],[0,1336,1324,176,323,172,80],[0,1676,1324,176,322,172,81],[0,1854,1324,174,322,173,81],[0,2030,1324,174,322,173,81],[0,359,1324,174,324,173,79],[0,1161,995,174,327,173,76],[0,1337,995,171,327,173,76],[0,1658,0,165,330,173,73],[0,136,0,157,331,174,72],[0,1825,0,143,330,176,73],[0,0,0,134,332,177,71],[0,1970,0,134,330,177,73],[0,295,0,134,331,177,72],[0,2106,0,134,330,177,73],[0,2242,0,138,330,173,73],[0,857,665,142,328,169,75],[0,733,334,144,329,167,74],[0,879,334,145,329,166,74],[0,3021,995,146,326,165,77],[0,1510,995,147,327,164,76],[0,535,1324,147,324,164,79],[0,3531,995,146,325,165,78],[0,684,1324,148,324,166,79],[0,834,1324,154,324,167,79],[0,2206,1324,156,322,168,81],[0,1514,1324,160,323,168,80],[0,990,1324,166,324,166,79],[0,1158,1324,176,324,163,79],[0,3679,995,177,325,162,78],[0,3858,995,178,325,161,78],[0,0,1324,178,325,160,78],[0,180,1324,177,325,160,78],[0,1001,665,178,328,159,75],[0,1659,995,178,327,160,76],[0,1026,334,188,329,159,74],[0,1216,334,199,329,157,74],[0,2382,0,206,330,157,73],[0,2590,0,213,330,157,73],[0,2805,0,219,330,156,73],[0,1181,665,222,328,156,75],[0,1417,334,224,329,156,74],[0,1839,995,224,327,156,76],[0,1643,334,223,329,156,74],[0,1405,665,221,328,156,75],[0,1628,665,218,328,156,75],[0,1848,665,216,328,156,75],[0,2066,665,197,328,156,75],[0,2265,665,197,328,156,75],[0,2464,665,197,328,156,75]]},"spades.fight-L":{"fps":12,"n":41,"w":192,"h":192,"cols":7,"per":41,"sheets":1},"spades.fight-R":{"fps":12,"n":36,"w":192,"h":192,"cols":6,"per":36,"sheets":1},"spades.fight-hit":{"fps":12,"n":35,"w":192,"h":192,"cols":6,"per":35,"sheets":1},"spades.idle-sneeze":{"fps":12,"n":40,"w":192,"h":192,"cols":7,"per":40,"sheets":1},"spades.idle-trip":{"fps":12,"n":39,"w":192,"h":192,"cols":7,"per":39,"sheets":1},"spades.win":{"fps":12,"n":19,"w":192,"h":192,"cols":5,"per":19,"sheets":1},"watch.win":{"fps":12,"n":17,"w":192,"h":192,"cols":5,"per":17,"sheets":1}};

// ---- 47-sprites.js
// Sprite sheet clips for iPhones and Safari: no video decoder, no WebGL. A SpriteClip acts like the slice of
// HTMLVideoElement that Hank and Clips use (play, pause, currentTime, playbackRate, loop, ended, readyState, events),
// so all the timing in 50-hank.js runs unchanged. Sheets are decoded only when a clip is about to play, and the
// least recently used ones are released when the decoded total passes the budget.
const SPRITE_KEEP = new Set(['rabbit.idle', 'rabbit.throw', 'rabbit.bigwin']);
// decoded bytes kept at once (Olly: an iPhone tab blanks or dies well above this); idle, throw and win stay, the rest is decoded to play and released after.
// Olly 2026-11-11: at 60 MB a session released and re-decoded sheets 24 times mid-round, so the budget holds idle + throw + win + every symbol clip + the biggest other Hank clip.
// Olly 2026-11-13: worked out from the sheets now. The fixed 100 MB stopped holding that set when Hank went to 300x534 (it needs 128 MB): 29 sheet releases and re-decodes in 20 Order Up spins.
const sheetBytes = m => m.bytes || m.sheets * m.cols * m.w * Math.ceil(m.per / m.cols) * m.h * 4;   // Petrik's sheets (tools/rabbit-sprites.py) carry their own size
const SPRITE_BUDGET = (() => {
  const e = Object.entries(SPRITE_META), sum = l => l.reduce((a, [, m]) => a + sheetBytes(m), 0);
  const kept = sum(e.filter(([k]) => SPRITE_KEEP.has(k))), syms = sum(e.filter(([k]) => !k.startsWith('rabbit.') && !/\.(idle|fight)-/.test(k)));   // guard idle clips: decoded to play, released right after (61-idle-fx.js), so one at a time is enough
  const other = Math.max(0, ...e.filter(([k]) => k.startsWith('rabbit.') && !SPRITE_KEEP.has(k)).map(([, m]) => sheetBytes(m)));
  const guard = Math.max(0, ...e.filter(([k]) => /\.(idle|fight)-/.test(k)).map(([, m]) => sheetBytes(m)));
  return Math.max(100 * 1048576, kept + syms + other + 2 * guard + 1048576);
})();
class SpriteClip {
  constructor(key) {
    const m = SPRITE_META[key];
    Object.assign(this, { key, m, n: m.n, fps: m.fps, duration: m.n / m.fps, videoWidth: m.w, videoHeight: m.h, loop: false, paused: true, ended: false, seeking: false, error: null, readyState: 1, dataset: {}, bitmaps: null, used: 0 });
    this._t = 0; this._t0 = 0; this._r = 1; this._ev = {}; this._on = false;
    this.classList = { add: () => { this._on = true; }, remove: () => { this._on = false; }, contains: () => this._on, toggle: (c, f) => { this._on = f === undefined ? !this._on : !!f; } };
  }
  get bytes() { return sheetBytes(this.m); }
  // time stands still until the pictures are decoded, so a clip always opens on its first frame
  _now() { return this.paused || this.ended || !this.bitmaps ? this._t : Math.min(this.duration, this._t + (performance.now() - this._t0) / 1000 * this._r); }
  get currentTime() { return this._now(); }
  set currentTime(x) { this._t = Math.max(0, Math.min(+x || 0, this.duration)); this._t0 = performance.now(); this.ended = false; }
  get playbackRate() { return this._r; }
  set playbackRate(r) { this._t = this._now(); this._t0 = performance.now(); this._r = r; }
  // Hank swaps clips on this, like a video's first painted frame. Without it every swap waited out his 160 ms timer
  // while the new clip's clock ran, so the clip came in two or three frames late (Olly fix 2).
  requestVideoFrameCallback(cb) { this.load().then(() => requestAnimationFrame(t => cb(t, { mediaTime: this._now() }))); return 0; }
  play() {
    if (this.ended) { this._t = 0; this.ended = false; }
    if (this.paused) { this.paused = false; this._t0 = performance.now(); Sprites.playing.add(this); }
    this.used = performance.now(); this.load(); Sprites.kick(); this._emit('playing');
    return Promise.resolve();
  }
  pause() { if (this.paused) return; this._t = this._now(); this.paused = true; Sprites.playing.delete(this); }
  addEventListener(t, f, o) { (this._ev[t] = this._ev[t] || []).push({ f, once: !!(o && o.once) }); }
  removeEventListener(t, f) { if (this._ev[t]) this._ev[t] = this._ev[t].filter(x => x.f !== f); }
  _emit(t) { const l = this._ev[t]; if (!l || !l.length) return; this._ev[t] = l.filter(x => !x.once); l.forEach(x => { try { x.f(); } catch (e) { trace('spriteEventError', String(e)); } }); }
  // decodes every sheet of this clip; resolves when it can draw
  load() {
    if (this.bitmaps) return Promise.resolve(true);
    if (this._loading) return this._loading;
    const urls = Array.from({ length: this.m.sheets }, (_, i) => `assets/sprite/${this.key}.${i}.webp`);
    this._loading = Promise.all(urls.map(p => Sprites.decode(p))).then(bm => {
      this._loading = null;
      if (bm.some(b => !b)) { this.error = { code: 4 }; trace('spriteDecodeFailed', this.key); this._emit('error'); return false; }
      this.bitmaps = bm; this.readyState = 4; Sprites.bytes += this.bytes; this._t0 = performance.now();
      Sprites.trim(this); this._emit('loadeddata'); return true;
    });
    return this._loading;
  }
  release() { if (!this.bitmaps) return; this.bitmaps.forEach(b => { if (b.close) b.close(); }); this.bitmaps = null; this.readyState = 1; Sprites.bytes -= this.bytes; }
  // the frame for the current time into a 2D context; false while nothing is decoded, so the caller keeps its last picture
  drawTo(ctx, w, h) {
    if (!this.bitmaps) return false;
    const m = this.m, i = Math.min(m.n - 1, Math.floor(this._now() * m.fps));
    ctx.clearRect(0, 0, w, h);
    // Petrik: each frame is cut to his box and packed (fr: sheet, x, y, w, h on the sheet, then x, y on his canvas), drawn back at its own spot
    if (m.fr) { const f = m.fr[i], kx = w / m.w, ky = h / m.h; ctx.drawImage(this.bitmaps[f[0]], f[1], f[2], f[3], f[4], f[5] * kx, f[6] * ky, f[3] * kx, f[4] * ky); }
    else { const s = Math.floor(i / m.per), j = i % m.per; ctx.drawImage(this.bitmaps[s], (j % m.cols) * m.w, Math.floor(j / m.cols) * m.h, m.w, m.h, 0, 0, w, h); }
    this.lastFrame = i;
    return true;
  }
}
const Sprites = {
  playing: new Set(), clips: new Set(), bytes: 0, raf: 0, blobs: {},
  make(key) { if (!SPRITE_META[key]) return null; const c = new SpriteClip(key); this.clips.add(c); return c; },
  have(key) { const m = SPRITE_META[key]; return !!m && Array.from({ length: m.sheets }, (_, i) => `assets/sprite/${key}.${i}.webp`).every(p => this.blobs[p]); },
  async decode(p) {
    const blob = this.blobs[p]; if (!blob) return null;
    try { if (window.createImageBitmap) return await createImageBitmap(blob); } catch (e) { trace('spriteBitmapFallback', p); }
    const im = new Image(); im.src = Assets.urls[p];
    try { await im.decode(); return im; } catch (e) { return null; }
  },
  // over budget: release the clips used longest ago, never the one asking, a playing one or Hank's resting pose
  trim(keep) {
    if (this.bytes <= SPRITE_BUDGET) return;
    const old = [...this.clips].filter(c => c.bitmaps && c !== keep && c.paused && !SPRITE_KEEP.has(c.key) && c !== Hank.cur).sort((a, b) => a.used - b.used);
    for (const c of old) { if (this.bytes <= SPRITE_BUDGET) break; c.release(); trace('spriteRelease', c.key); }
  },
  // decoding a big sheet takes a moment: done between rounds, never in the middle of one
  whenIdle(fn) { const go = () => { if (typeof busy !== 'undefined' && busy) setTimeout(go, 250); else fn(); }; go(); },
  // one clock for every playing clip: ends, loops and the ended event, like a video would
  kick() { if (!this.raf) this.raf = requestAnimationFrame(() => this._tick()); },
  _tick() {
    this.raf = 0;
    for (const c of [...this.playing]) {
      if (!c.bitmaps || c._now() < c.duration) continue;
      if (c.loop) { c._t = 0; c._t0 = performance.now(); continue; }
      c._t = c.duration; c.ended = true; c.paused = true; this.playing.delete(c); c._emit('ended');
    }
    if (this.playing.size) this.kick();
  },
};

// ---- 48-clip-geo.js
// Written by tools/tu-assets.py: where the symbol rests in each win clip, and where the art sits in each still. Do not edit by hand.
const CLIP_GEO = {"cat": {"w": 560, "h": 560, "rx": 108, "ry": 110, "rw": 344, "rh": 340}, "caterpillar": {"w": 560, "h": 560, "rx": 111, "ry": 110, "rw": 339, "rh": 340}, "clubs": {"w": 560, "h": 560, "rx": 110, "ry": 112, "rw": 340, "rh": 337}, "crown": {"w": 560, "h": 560, "rx": 111, "ry": 110, "rw": 339, "rh": 340}, "diamonds": {"w": 560, "h": 560, "rx": 110, "ry": 110, "rw": 340, "rh": 340}, "hat": {"w": 560, "h": 560, "rx": 120, "ry": 110, "rw": 320, "rh": 340}, "hearts": {"w": 578, "h": 578, "rx": 119, "ry": 120, "rw": 340, "rh": 339}, "hole": {"w": 560, "h": 560, "rx": 107, "ry": 110, "rw": 347, "rh": 340}, "spades": {"w": 560, "h": 560, "rx": 111, "ry": 110, "rw": 339, "rh": 340}, "watch": {"w": 560, "h": 560, "rx": 110, "ry": 110, "rw": 341, "rh": 340}};
const STILL_GEO = {"cat": {"x": 0.0147, "y": 0.0149, "w": 0.9706, "h": 0.9702}, "caterpillar": {"x": 0.0147, "y": 0.0147, "w": 0.9705, "h": 0.9706}, "clubs": {"x": 0.0118, "y": 0.0147, "w": 0.9765, "h": 0.9706}, "crown": {"x": 0.0147, "y": 0.0147, "w": 0.9705, "h": 0.9706}, "diamonds": {"x": 0.0118, "y": 0.0118, "w": 0.9765, "h": 0.9765}, "hat": {"x": 0.0156, "y": 0.0147, "w": 0.9688, "h": 0.9735}, "hearts": {"x": 0.0118, "y": 0.0118, "w": 0.9765, "h": 0.9765}, "hole": {"x": 0.0118, "y": 0.012, "w": 0.9765, "h": 0.964}, "spades": {"x": 0.0118, "y": 0.0118, "w": 0.9765, "h": 0.9765}, "watch": {"x": 0.0111, "y": 0.0111, "w": 0.9778, "h": 0.9722}};

// ---- 49-layout-data.js
// Written by tools/tu-assets.py from build/one-screen/assets/manifest.json: art sizes, the frame opening and the Rabbit silhouette. Do not edit by hand.
const LAYOUT_DATA = {"images":{"rabbit":[1168,960],"hat":[321,340],"cat":[340,336],"crown":[339,340],"caterpillar":[339,340],"hearts":[338,340],"spades":[338,340],"clubs":[337,340],"diamonds":[338,340],"watch":[360,360],"watch-red":[360,360],"hole":[340,333],"btn-menu":[176,176],"btn-sound":[176,176],"btn-info":[176,176],"btn-settings":[176,176],"btn-turbo":[170,176],"btn-minus":[176,176],"btn-plus":[177,176],"plate-1":[328,178],"plate-2":[328,178],"plate-3":[307,178],"btn-spin":[337,336],"frame":[2025,1440],"background":[2730,1536]},"frameOpening":[157,117,1727,1233],"rabbitSoleY":832,"rabbitProfile":{"right":[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.4221,0.4264,0.4315,0.4375,0.4443,0.4495,0.4563,0.4589,0.4606,0.4615,0.4615,0.4615,0.4606,0.4589,0.4572,0.4563,0.4563,0.464,0.47,0.4717,0.4743,0.4777,0.4795,0.4863,0.4923,0.4923,0.4923,0.488,0.4812,0.4812,0.4803,0.47,0.5599,0.5839,0.5856,0.5916,0.5925,0.5916,0.5925,0.5925,0.5916,0.601,0.6027,0.6027,0.5985,0.6019,0.6113,0.6173,0.6207,0.6224,0.6224,0.6224,0.6216,0.619,0.6156,0.6096,0.6002,0.494,0.482,0.4726,0.4717,0.4837,0.5308,0.542,0.5471,0.5488,0.5471,0.5205,0.3878,0.3818,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],"left":[1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.4084,0.3065,0.3057,0.3065,0.3074,0.3091,0.3108,0.3134,0.3168,0.3185,0.3211,0.3262,0.3339,0.3442,0.3545,0.3647,0.3724,0.3784,0.3759,0.3716,0.369,0.3673,0.3639,0.3562,0.351,0.3527,0.3519,0.3579,0.3604,0.3682,0.3733,0.3613,0.3579,0.3519,0.345,0.3382,0.3305,0.3228,0.3176,0.3151,0.3116,0.3005,0.2979,0.2962,0.2928,0.2902,0.2834,0.286,0.2868,0.2834,0.2834,0.2842,0.2894,0.2954,0.3091,0.3322,0.3322,0.3322,0.333,0.3348,0.3622,0.3587,0.3553,0.3502,0.3433,0.3305,0.3245,0.3219,0.3219,0.3271,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0]},"clip":[1168,960]};

// ---- 50-hank.js
const NOOP2D = { clearRect() {}, drawImage() {} };
// While a clip loops on a card (playUntil), it repeats only the part where he moves. The big win clip stands on his rest pose for its
// first 0.4 s and from 2.4 s to its end (measured, frame distance to the rest frame), so a card showed the plain rest pose 60% of the
// time (Oz 2026-11-26: "the plain frightened rest pose" on the end card). Both ends of the window are near the rest frame: no jump.
// a13 (Oz 2026-11-29: "the rabbit petrik should not move from his spot ever, even when theres a win he is grounded there"): joy, bigwin
// and max are re-cut from their grounded frames only (joy 65-93, bigwin 41-93; max, which fainted and slid, plays the bigwin cut),
// each played forward then back, so they loop end to start with his feet on the same spot every frame. Old cuts in git before d906b18.
const LOOP_WIN = { bigwin: [0.04, 4.33], joy: [0.04, 2.33] };
// how far each jumping clip has his feet off the ground, 12 samples a second, 0 to 100 (100 = 180 px of the 960 px clip frame): the card's
// ground shadow shrinks and fades with it (CardRabbit._lift). Measured from the clips' lowest opaque row, art pass 3.
const CLIP_LIFT = {};   // a13: no clip lifts him off the ground any more (was the jump heights of joy and bigwin)
// his own pace per clip (Oz 2026-11-26: "him swinging the watch is way too fast"): the resting loop, where the watch swings on its chain,
// runs at 0.7, a lazy pendulum; every other clip at its own speed (the throws and jumps are timed to events and read right)
// 2026-11-30 (reviewer: "rabbit animations appear in like 20 FPS"): played at 0.7 the 24 fps clip showed 16.8 new pictures a second.
// The slow pace is now in the file itself (tools/tu-idle-inbetween.py: 134 frames, optical-flow in-betweens), so it plays at 1.
const CLIP_RATE = { idle: 1 };
const IDLE_BEATS = ['bored', 'drink'], BEAT_MIN = 9000, BEAT_SPAN = 9000;   // the waiting beats and their spacing after the first (see _planScratch)
function loopWin(v, name, looping) {
  const w = LOOP_WIN[name]; if (!w || v._lw || !v.requestVideoFrameCallback) return; v._lw = true;
  const chk = () => { if (looping() && !v.paused && v.currentTime >= w[1]) { try { v.currentTime = w[0]; } catch (e) { /* not ready */ } } v.requestVideoFrameCallback(chk); };
  v.requestVideoFrameCallback(chk);
}
// Chef Hank: one stacked <video> per clip so a swap never shows an empty frame.
const Hank = {
  vids: {}, pend: {}, shown: null, cur: null, name: 'idle', tok: 0, swapN: 0, poseTimer: 0, scratchTimer: 0, resting: false, failed: {}, live: false, cv: null, ctx: null, pv: null, pt: -1,
  async init() {
    if (PACKED || SPRITES) this._startPacked();
    if (!STILLS) await this.attach('idle');
    // packed: an iPhone may only start decoding after the first tap, so a slow idle clip is not a failure. Hank holds his pose until it comes in
    if (!STILLS && !this.vids.idle && (!(PACKED || SPRITES) || this.failed.idle)) {
      const late = !(PACKED || SPRITES) && !this.failed.idle;   // v19: the idle clip is only slow (still downloading), not broken
      STILLS = true; PACKED = SPRITES = false; document.body.classList.remove('packed');
      if (late) this._waitLate();
    }
    if (STILLS) { this.pose('idle'); document.body.classList.add('stills'); return; }
    this.pose('idle');
    await this.idle();
  },
  // v19 (Oz 2026-12-04: Petrik frozen on Engine over a slow connection): his idle clip gets 6 s at start-up; past that the game used to
  // drop to still poses for the whole session, even though the clip kept downloading and came in a minute later. Now the late clip
  // wins: the moment it is in (and he is resting on his idle pose, so no win pose is cut short) the game leaves stills and he animates
  // again, symbol win clips included. A clip that errors (not just slow) still leaves him on stills. Undo: drop the _waitLate call.
  _waitLate() {
    trace('hankLateWait');
    const t = setInterval(() => {
      if (!STILLS || this.failed.idle) { clearInterval(t); return; }
      if (!this.vids.idle || this.name !== 'idle') return;
      clearInterval(t);
      STILLS = false; document.body.classList.remove('stills'); trace('hankLate', Math.round(performance.now()));
      this.idle(true);
    }, 500);
  },
  // a clip joins only once it has a decoded frame, so play() can trust whatever is in vids
  attach(c) {
    if (SPRITES) return this._attachSprite(c);
    const url = Assets.hank(c); if (!url || STILLS || this.vids[c]) return Promise.resolve();
    if (this.pend[c]) return this.pend[c];   // asked for twice while still loading: one video per clip, ever. A second one would be left on screen with nothing to take it away (two Hanks)
    const v = document.createElement('video');
    Object.assign(v, { muted: true, playsInline: true, preload: 'auto', loop: LOOPED.has(c), disablePictureInPicture: true });
    v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.className = 'hankv'; v.dataset.clip = c; v.src = url;
    v.addEventListener('ended', () => this._ended(v)); loopWin(v, c, () => !!v._loop && this.name === c);
    $(PACKED ? 'clipHost' : 'hank').appendChild(v);   // packed: the picture comes from the canvas, the video only has to keep decoding
    const ready = Promise.race([new Promise(r => { v.addEventListener('loadeddata', () => { /* Time's Up: every Rabbit clip shares one 1168x960 canvas, so no wide-frame placement */   /* an action clip in the wide frame: placed so his resting pose sits exactly on the tall clips' (see .hankv.wide) */ this.vids[c] = v; r(); }, { once: true }); v.addEventListener('error', () => { if (retryDirect(v, `assets/anim/rabbit.${c}.pack.mp4`)) return; this.failed[c] = true; r(); if (PACKED && c === 'idle' && !this.vids.idle) goStills(); }); }), sleep(6000)]);
    if (PACKED) Unpack.add(v);
    this.pend[c] = ready;
    return ready;
  },
  // sprites: the clip counts as present at once; it decodes when it is about to play (idle and the common clips decode now)
  _attachSprite(c) {
    if (STILLS || this.vids[c] || !Sprites.have('rabbit.' + c)) return Promise.resolve();
    const v = Sprites.make('rabbit.' + c); v.loop = LOOPED.has(c); v.dataset.clip = c;
    v.addEventListener('ended', () => this._ended(v));
    v.addEventListener('error', () => { this.failed[c] = true; delete this.vids[c]; });
    this.vids[c] = v;
    if (c === 'idle') return Promise.race([v.load(), sleep(6000)]);   // a slow decode is not a failure: idle() already made this clip current, so it paints the moment it is ready; only a decode error drops it
    if (HANK_PREDECODE.has(c)) Sprites.whenIdle(() => v.load());
    return Promise.resolve();
  },
  _ended(v) {
    if (this.cur !== v || v.dataset.clip !== this.name) return;   // a newer clip is already on its way in: this one must not cancel it
    if (!v._loop) { this.idle(); return; }
    try { v.currentTime = v._loop.tail ? Math.max(0, v.duration - v._loop.tail) : (LOOP_WIN[v.dataset.clip] || [0])[0]; } catch (e) { /* not ready yet */ }
    const p = v.play(); if (p) p.catch(() => {});
  },
  pose(c) { const u = Assets.pose(c) || Assets.pose('idle'); if (u) $('hankStill').src = u; $('hank').className = STILLS || ((PACKED || SPRITES) && !this.live) ? 'pose pose-' + c : ''; },
  _unpose() { const h = $('hank'); if (h.classList.contains('pose-show')) { h.classList.remove('pose-show'); const u = Assets.pose('idle'); if (u) $('hankStill').src = u; } },
  _startPacked() {
    document.body.classList.add('packed', 'packed-wait');
    const cv = this.cv = el('canvas', ''); cv.id = 'hankPack';   // packed draws through WebGL, sprites through plain 2D; both reuse the packed classes for showing the canvas
    if (SPRITES) { const m = SPRITE_META['rabbit.idle']; cv.width = m.w; cv.height = m.h; this.ctx = cv.getContext('2d'); }
    else { cv.width = 720; cv.height = 1280; this.unp = Object.assign(Object.create(Unpack), { gl: null, cv, tex: null, up: null, dead: false, direct: true, lastV: null, lastT: -1, vids: [], texW: 0, texH: 0 }); }
    $('hank').insertBefore(cv, $('bubble'));
    const tick = () => { if (STILLS) return; requestAnimationFrame(tick); this._paint(); }; tick();   // stops for good once the game falls back to stills
  },
  // the current clip into the canvas; if there is no new frame the last picture simply stays up, so a swap is never blank
  _paint() {
    const v = this.cur; if (!(PACKED || SPRITES) || !v || v.readyState < 2 || v.seeking) return;
    { const w = LOOP_WIN[v.dataset.clip]; if (w && v._loop && this.name === v.dataset.clip && !v.paused && v.currentTime >= w[1]) v.currentTime = w[0]; }   // see LOOP_WIN
    if (SPRITES) { const f = Math.min(v.n - 1, Math.floor(v.currentTime * v.fps)); if (v === this.pv && f === this.pt) return; if (!v.drawTo(this.ctx, this.cv.width, this.cv.height)) return; this.paints = (this.paints || 0) + 1; this.pv = v; this.pt = f; this.cv.dataset.clip = v.dataset.clip; if (!this.live) { this.live = true; document.body.classList.remove('packed-wait'); $('hank').className = ''; } return; }
    if (v === this.pv && v.currentTime === this.pt) return;
    if (!v._pkOk && !Unpack.draw(v, NOOP2D, 64, 64)) return;   // first frame of a clip is checked off screen, so an undecoded frame never wipes Hank off his own canvas
    if (!this.unp.draw(v, null, this.cv.width, this.cv.height)) return;
    this.paints = (this.paints || 0) + 1;
    this.pv = v; this.pt = v.currentTime; this.cv.dataset.clip = v.dataset.clip;
    if (!this.live) { this.live = true; document.body.classList.remove('packed-wait'); $('hank').className = ''; }
  },
  _rest(on) { this.resting = on; $('hankStage').classList.toggle('resting', on); if (!on) this._breathe(false); },
  // Resting Hank breathes on his own canvas. Scaling the video element itself moved him in whole-pixel steps (the browser snaps a video
  // layer to the pixel grid), which read as jitter (Oz 2026-11-20). Here the resting frame is redrawn every frame at a fractional size,
  // so he glides. One slow cosine: no stop-start at either end. iPhone (packed, sprites) and stills keep the CSS breath.
  _breathe(on) {
    cancelAnimationFrame(this.braf); this.braf = 0;
    const host = $('hank');
    if (!on || RM || STILLS || PACKED || SPRITES) { host.classList.remove('breathing'); return; }   // iPhone paths are left alone: memory there is tight
    const src = this.cur; if (!src || src.readyState < 2) return;
    const sw = src.videoWidth, sh = src.videoHeight; if (!sw || !sh) return;
    // The canvas is twice the clip's own pixel size (1.5 times on a phone) and the browser fits it to the screen as it fits the video.
    // Measured fine ink detail against the plain video (tests/hank-breath-sharp.js): 94 to 99% this way, 83 to 92% at the clip's own
    // size, 64 to 79% for the first version, which shrank the frame and redrew that (Oz 2026-11-20: "he's blurry"). Letting the browser
    // scale a once-painted canvas was tried too: 67%, and jumpier.
    const full = this.bfull || (this.bfull = document.createElement('canvas')); full.width = sw; full.height = sh; full.getContext('2d').drawImage(src, 0, 0, sw, sh);
    let c = this.bc; if (!c) { c = this.bc = el('canvas', ''); c.id = 'hankBreath'; host.appendChild(c); }
    const K = matchMedia('(pointer: coarse)').matches ? 1.5 : 2, cw = Math.round(sw * K), ch = Math.round(sh * K), pad = Math.ceil(ch * .02), t0 = performance.now(); let drawn = -1e9;
    if (c.width !== cw || c.height !== ch + pad) { c.width = cw; c.height = ch + pad; }
    c.style.top = (-pad / ch * 100) + '%'; c.style.height = ((ch + pad) / ch * 100) + '%';
    const x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
    const tick = now => {
      this.braf = requestAnimationFrame(tick);
      if (now - drawn < 40) return; drawn = now;   // about 24 repaints a second: his head moves under a twentieth of a pixel between them
      const sc = 1 + BREATH * (.5 - .5 * Math.cos((now - t0) / BREATH_MS * 2 * Math.PI));
      x.clearRect(0, 0, cw, ch + pad); x.drawImage(full, 0, pad + ch * RABBIT_SOLE * (1 - sc), cw, ch * sc);   // grows upward from the soles of his shoes
    };
    tick(t0); host.classList.add('breathing');
  },
  // Now and then he does a bit of business (a scratch, wiping his hands on his apron), alternating. It starts at the end of a breath,
  // where the breathing loop is back on the resting pose, so nothing jumps.
  // Time's Up idle director (Oz 2026-11-26: "the bunny runs the same animations for the whole time"). While the game waits he does a bit
  // of business now and then: the first beat BORED_AFTER ms after the last spin, then one every 9 to 18 s for as long as nobody spins,
  // bored and the Drink Me sip taking turns, never the same one twice in a row. Before, bored came once per wait, the sip every 20 to
  // 40 s, and both are rare clips that were only fetched on their first need, which never came: on the video path neither ever played.
  // Each beat starts at the end of an idle loop, where the clip is back on the resting pose.
  _planScratch() {
    clearTimeout(this.scratchTimer);
    const now = performance.now(); if (!this.quietSince) this.quietSince = now;
    if (!this.beatsAsked) { this.beatsAsked = true; for (const c of IDLE_BEATS) this.lazy(c); }   // fetched once, the first time he rests
    if (!this.nextBeat || this.nextBeat < now) this.nextBeat = this.beatN ? now + BEAT_MIN + Math.random() * BEAT_SPAN : this.quietSince + BORED_AFTER;
    this.scratchTimer = setTimeout(() => {
      const v = this.vids.idle, ready = IDLE_BEATS.filter(c => this.vids[c] && c !== this.lastBeat), clip = ready.includes('bored') && !this.beatN ? 'bored' : ready[Math.floor(Math.random() * ready.length)];
      if (!this.resting || document.hidden || !v || !clip || (typeof busy !== 'undefined' && busy)) { this.nextBeat = performance.now() + 1500; this._planScratch(); return; }   // busy, hidden or not fetched yet: look again shortly
      const left = v.duration && !v.paused ? (v.duration - (v.currentTime % v.duration)) * 1000 / (v.playbackRate || 1) : 0;   // real time to the loop's end
      this.scratchTimer = setTimeout(() => { if (!this.resting || document.hidden || (typeof busy !== 'undefined' && busy)) { this._planScratch(); return; }
        this.lastBeat = clip; this.beatN = (this.beatN || 0) + 1; this.nextBeat = 0;
        trace('idleBeat', clip); this.play(clip); }, Math.max(0, left - 40));
    }, Math.max(0, this.nextBeat - now));
  },
  // a spin starts: the wait is over, so the next beat comes BORED_AFTER ms after the next quiet begins
  woke() { this.quietSince = 0; this.beatN = 0; this.nextBeat = 0; },
  // the win reaction: a win of 10x or more gets the jump for joy or the big win, taking turns; 5x to 10x the big win
  winClip(pay) {
    if (pay < 10) return 'bigwin';
    const c = this.lastWin === 'joy' || !this.vids.joy ? 'bigwin' : 'joy'; this.lastWin = c; return c;
  },
  // The resting Hank breathes: the idle clip is his breathing loop (two slow breaths, made to start and end on the resting pose).
  // With reduced motion he holds its first frame.
  // force: cut to rest now, whatever is playing (a bonus is starting, or play is fast and the last spin's clip must not run on)
  async idle(force) {
    const v = this.vids.idle;
    if (this.cur === v && v && this.resting && this.name === 'idle' && (RM || !v.paused)) return;   // already resting: do not restart the breath
    // An action clip that is still playing is left to finish: it ends on the resting pose and comes back here by itself (_ended).
    // Cutting it short snapped him to rest with an arm still out. The tease is a loop and the Big Order has its own release: those stop now.
    const c = this.cur;
    if (!force && c && c !== v && !STILLS && c.dataset && !LOOPED.has(c.dataset.clip) && !c._loop && !c.loop && !c.paused && !c.ended && c.duration && c.duration - c.currentTime > .15 && this.name === c.dataset.clip) return;
    trace('hank', 'rest');
    this.name = 'idle'; CardRabbit.follow('idle'); clearTimeout(this.scratchTimer); this._unpose();
    const tok = ++this.tok;
    Object.values(this.vids).forEach(x => { x._loop = null; });
    this._rest(true);
    if (STILLS || !v) { this.pose('idle'); return; }
    v.loop = !RM; v.playbackRate = CLIP_RATE.idle;
    if (PACKED) v._pkOk = false;   // a rewound clip can hand an iPhone an empty first frame again: re-check before it reaches the screen
    if (RM) v.pause();
    if (v.currentTime > 0) { try { v.currentTime = 0; } catch (e) { /* not ready yet */ } }
    const shown = RM ? (v.seeking ? this._onFrame(v) : Promise.resolve()) : this._onFrame(v);
    if (!RM) { const p = v.play(); if (p) p.catch(() => {}); }
    await shown;
    if (tok !== this.tok) return;
    this._swap(v);
    this._planScratch();
  },
  // a rare clip is fetched the first time it is needed (or when a round that will need it starts); resolves once it can play
  lazy(name) {
    if (STILLS || SPRITES || this.vids[name] || this.failed[name]) return Promise.resolve(!!this.vids[name]);
    if (this.lazyP && this.lazyP[name]) return this.lazyP[name];
    const p = `assets/anim/rabbit.${name}.${PACKED ? 'pack.mp4' : 'webm'}`, e = MANIFEST.find(x => x.p === p); if (!e) return Promise.resolve(false);
    trace('lazyClip', name);
    return ((this.lazyP || (this.lazyP = {}))[name] = (Assets.have(p) ? Promise.resolve(true) : fetchOne(e, () => {})).then(ok => ok ? this.attach(name).then(() => !!this.vids[name]) : false));
  },
  // resolves once the clip is in and can play (or failed, or after ms): a rare clip is fetched, a common one waits for the late queue
  want(name, ms = 8000) {
    if (STILLS || this.vids[name]) return Promise.resolve(!!this.vids[name]);
    if (LAZY_CLIP.test(`assets/anim/rabbit.${name}.webm`)) return Promise.race([this.lazy(name), sleep(ms).then(() => false)]);
    const t0 = performance.now();
    return new Promise(res => { const tick = () => { if (this.vids[name] || this.failed[name] || STILLS || performance.now() - t0 > ms) return res(!!this.vids[name]); setTimeout(tick, 80); }; tick(); });
  },
  // the clips a card is about to play, in before the card comes up (at most ms, so a slow line never holds the game)
  ready(names, ms = 2500) { return Promise.race([Promise.all(names.map(n => this.want(n, ms))), sleep(ms)]); },
  // resolves once the new clip is on screen; hold keeps a pose up instead of timing back to idle; loop: {done, tail} from playUntil
  async play(name, opts = {}) {
    const { rate: r = 1, hold = false, cap = 0, loop = null } = opts;
    trace('hank', name);
    clearTimeout(this.scratchTimer); this._rest(false);
    this.name = name; CardRabbit.follow(name);
    const tok = ++this.tok;
    const v = this.vids[name];
    Object.values(this.vids).forEach(x => { if (x !== v) x._loop = null; });
    clearTimeout(this.poseTimer);
    if (STILLS || !v) {
      this.pose(name);
      if (STILLS) { if (!LOOPED.has(name) && !hold) this.poseTimer = setTimeout(() => { if (this.tok === tok) this.idle(); }, 1500 / Math.max(rate(), 1)); return; }
      // not in yet: its still stands in (E9: the fallback says so) and the clip starts the moment it is in, unless something newer was
      // asked for meanwhile (its event has already happened). Before, the still timed back to rest after 1.5 s and the clip never
      // played: a first bonus showed the plain rest pose on the intro, tier and end cards (Oz 2026-11-26)
      trace('clipFallback', { clip: name, to: 'still', why: 'loading' }); $('hank').classList.add('pose-show');
      if (!LOOPED.has(name) && !hold) this.poseTimer = setTimeout(() => { if (this.tok === tok) this.idle(); }, 6000);   // it never came: back to rest
      this.want(name, 6000).then(ok => { if (ok && this.tok === tok && this.name === name && !(loop && loop.done)) { trace('clipLate', name); this.play(name, opts); } });
      return;
    }
    if (loop && !loop.done) v._loop = { tail: loop.tail || 0 };
    if (this.cur === v && !v.paused && !v.ended) return;   // already on: let it run instead of restarting it
    v._claimed = true;
    v._r = r; v._cap = cap; v.playbackRate = clipSpeed(r, cap);
    if (PACKED) v._pkOk = false;   // a rewound clip can hand an iPhone an empty first frame again: re-check before it reaches the screen
    if (v.currentTime > 0) try { v.currentTime = 0; } catch (e) { /* not ready yet */ }
    const shown = this._onFrame(v);
    const p = v.play(); if (p) p.catch(() => { v._claimed = false; /* a blocked play: Hank keeps the current clip */ });
    await shown;
    if (tok !== this.tok) return;
    this._swap(v);
  },
  // resolves when the named clip has played to second t of its own time (his arm is where the throw leaves it), whatever speed it
  // runs at. Also resolves if that clip is no longer the one playing, or after maxMs, so nothing can hang on him.
  reach(name, t, maxMs) {
    const v = this.vids[name], t0 = performance.now();
    return new Promise(res => { const tick = () => { if (!v || STILLS || this.name !== name || v.ended || v.currentTime >= t || performance.now() - t0 > maxMs) return res(); setTimeout(tick, 16); }; tick(); });
  },
  // the named clip, if it is the one playing, goes on at a new pace (the throw's wind-up runs fast, the rest at its own pace)
  setRate(name, r) { const v = this.vids[name]; if (!v || this.name !== name || v.ended) return; v._r = r; v._cap = 0; try { v.playbackRate = clipSpeed(r); } catch (e) { /* out of range on this browser: it keeps its speed */ } },
  // a skip, or the speed setting changed: the clip that is playing follows the game's clock at once
  resync() { const v = this.cur; if (v && v !== this.vids.idle && !v.paused && v._r) { try { v.playbackRate = clipSpeed(v._r, v._cap); } catch (e) { /* out of range on this browser: it keeps its speed */ } } },
  // The new clip goes on first and the old one stays up for two more screen frames, then leaves. A clip that was hidden needs a
  // frame or two before the browser actually draws it, and taking the old one away in the same instant left Hank missing for a
  // frame at every hand-off (Oz 2026-11-19: "his character disappears/flashes once in a while").
  _swap(v) {
    this._unpose();
    const old = this.cur; this.cur = v;
    if (old === v) { if (!v.classList.contains('pre')) v.classList.add('on'); return; }
    // The new clip fades in on top of the one that is really on screen, which stays fully up underneath until the fade is over and
    // only then leaves (Oz 2026-11-20, player feedback: "in places the frames jump from one to the next"). No moment is see-through.
    // Never more than two: the clip the player is looking at (shown) and the one coming in. A hand-off that is overtaken by the next
    // one before it reached the screen leaves at once. Before, each overtaken clip stayed up until the newest had drawn, and fast
    // rounds stacked three Hanks in different poses for half a second (Oz 2026-11-20: "an overlay of one hank over another").
    const keep = this.shown && this.shown !== v && this.shown.classList && this.shown.classList.contains('on') ? this.shown : (old && old !== v ? old : null);
    this._drop(x => x !== v && x !== keep);
    for (const x of this._layers()) x.classList.remove('top');
    if (!keep) { v.classList.remove('pre'); v.classList.add('on', 'top'); this.shown = v; return; }
    // Until the new clip has really drawn a fresh frame it is in the page but see-through ('pre'). On Engine the clips stream from
    // the network and a rewind can take over a second; shown early, the clip sat there on a stale frame over the breathing Hank
    // underneath: two Hanks, one over the other (measured on Engine v36: 1.2 s). Only one Hank is ever visible until the fade.
    if (!v.classList.contains('on')) v.classList.add('pre');
    // The old clip leaves only after the new one has really put a picture on screen. A clip that was hidden (or has never played)
    // can take a few hundred milliseconds to present its first frame in a real browser; removing the old one on a timer left a
    // moment with no Hank at all (caught on the live site 2026-11-20: a faint ghost of him over the jukebox).
    const sw = ++this.swapN;
    const go = () => { if (sw !== this.swapN) return;
      // Fast play (turbo, a held Spin, a skipped spin): a clean cut, the old clip leaves in the same frame the new one shows. The soft
      // fade puts two half-seen Hanks in different poses on screen for a moment; at normal pace that reads as a blend, but with a
      // hand-off every second it read as a second Hank (Oz 2026-11-21: "double hank still appears when i quick spin bag or nothing").
      // Time's Up art pass: always a clean cut. Every Rabbit clip starts and ends on the same rest frame, so the cut is invisible,
      // while the fade showed two Rabbits at once (round 3 reviewer: two heads and two watches).
      const cut = true;
      v.classList.remove('pre'); v.classList.toggle('cut', cut); v.classList.add('on', 'top'); this.shown = v;
      if (cut) this._drop(x => x !== this.cur); else setTimeout(() => { if (sw !== this.swapN) return; this._drop(x => x !== this.cur); }, 150); };
    let done = false; const once = () => { if (done) return; done = true; go(); };
    if (v.requestVideoFrameCallback && !v.paused) v.requestVideoFrameCallback(once); else requestAnimationFrame(() => requestAnimationFrame(once));
    setTimeout(once, 1500);   // never wait for ever: a clip that will not draw still takes over
  },
  // every Hank clip in the page, also one this object has lost track of
  _layers() { const dom = [...document.querySelectorAll('.hankv')]; for (const x of Object.values(this.vids)) if (x.classList && !dom.includes(x)) dom.push(x); return dom; },
  // takes clips off the screen, rewound so their next turn opens on frame 0
  _drop(which) { for (const x of this._layers()) { if (!which(x) || !(x.classList.contains('on') || x.classList.contains('pre'))) continue; x.classList.remove('on', 'top', 'pre'); if (x !== this.cur) { x.pause(); try { x.currentTime = 0; } catch (e) { /* not ready yet */ } } } },
  // the frame that counts is one after the rewind: a callback during the seek would be the stale last frame
  _onFrame(v) {
    const sought = v.seeking ? new Promise(res => v.addEventListener('seeked', res, { once: true })) : Promise.resolve();
    return Promise.race([
      sought.then(() => new Promise(res => { if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(() => res()); else v.addEventListener('playing', () => res(), { once: true }); })),
      sleep(160),
    ]);
  },
  // keeps the clip going until the promise settles, then lets it finish. tail: replay only the last seconds instead of the whole clip
  playUntil(name, until, { rate: r = 1, tail = 0 } = {}) {
    const loop = { done: false, tail };
    this.play(name, { rate: r, hold: true, loop });
    const tok = this.tok;
    until.then(() => { loop.done = true; const v = this.vids[name]; if (v) v._loop = null;
      if (this.tok === tok && this.name === name && (STILLS || $('hank').classList.contains('pose-show'))) this.idle(); });   // still only: back to rest; a clip finishes its pass
  },
};
function say(text) { const b = $('bubble'); if (!text) { b.classList.remove('on'); return; } b.textContent = text; b.classList.add('on'); }

// Symbol win clips: one decoder per symbol, painted into as many cell canvases as need it.
const CLIP_PX = 360;   // the size of a win clip with no entry in CLIP_GEO
// A symbol's win clip is drawn on a canvas that floats over the whole board frame, not inside its cell (Oz 2026-11-20). Since the
// reviewer's "the teapot suddenly expands outside of the frame" (2026-11-30) every Time's Up clip keeps its art inside its own tile:
// a cup, tail or weapon that rose past the tile now slips behind the tile's frame, and the watch dips a little (tools/tu-symwin.py,
// checked by stake/qa/tu-symwin.js), so nothing here has to clip the canvas. The canvas is sized and
// placed so the symbol's resting shape in the clip lies exactly on the still it replaces (numbers in 48-clip-geo.js, tools/clip-geo.py).
const clipSize = key => { const g = CLIP_GEO[key]; return g ? [g.w, g.h] : [CLIP_PX, CLIP_PX]; };
function placeClip(t, key) {
  const g = CLIP_GEO[key], s = STILL_GEO[key], cv = t.canvas, im = t.hide; if (!g || !s || !im || cv.parentNode !== $('clipLayer')) return;
  const fr = $('clipLayer').getBoundingClientRect(), r = im.getBoundingClientRect(), cs = getComputedStyle(im);
  const pl = parseFloat(cs.paddingLeft) || 0, pt = parseFloat(cs.paddingTop) || 0, bw = r.width - pl - (parseFloat(cs.paddingRight) || 0), bh = r.height - pt - (parseFloat(cs.paddingBottom) || 0);
  // the still is drawn "contain" at its own shape: some are not square (the Hat 321x340, the Rabbit Hole 340x333), and STILL_GEO is a
  // share of each side, so a square guess drew those clips up to 2% too big and the tile grew a px or two as the clip took over (SYMWIN)
  const nw = im.naturalWidth || 1, nh = im.naturalHeight || 1, q = Math.min(bw / nw, bh / nh), dw = nw * q, dh = nh * q;
  const ix = r.left + pl + (bw - dw) / 2, iy = r.top + pt + (bh - dh) / 2;
  const k = s.h * dh / g.rh, cx = ix + (s.x + s.w / 2) * dw, cy = iy + (s.y + s.h / 2) * dh;      // scale: the still's art height over the clip's resting height
  cv.style.width = (g.w * k).toFixed(2) + 'px'; cv.style.height = (g.h * k).toFixed(2) + 'px';
  cv.style.left = (cx - (g.rx + g.rw / 2) * k - fr.left).toFixed(2) + 'px'; cv.style.top = (cy - (g.ry + g.rh / 2) * k - fr.top).toFixed(2) + 'px';
}
addEventListener('resize', () => { for (const run of Clips.runs) if (run.key) run.targets.forEach(t => placeClip(t, run.key)); });
const BREATH_CANVAS = false;
const BREATH = .012, BREATH_MS = 3800;   // how far he swells and how long one breath takes
const RABBIT_SOLE = 832 / 960;   // his soles, share of the clip canvas (ui/layout.json rabbitSoleY)
const HANK_PREDECODE = new Set(['throw', 'multi', 'bigwin', 'joy']);   // win plays on every Rush intro, tier win, bag trigger and win over 20x (Olly fix 3)   // sprites: the clip most rounds use is decoded ahead (between rounds); the others decode as they start
const PACKED_CLIP_LIMIT = 9;   // an iPhone runs out of video decoders; past this a symbol wiggles instead
// a still that wins bounces, glows and gets a light sweeping across it, cut to its own outline (the picture is the mask), so it stays razor sharp at any size
const shine = (t, on) => {
  let sh = t.host.querySelector(':scope > .shine');
  if (!on) { if (sh) sh.remove(); return; }
  if (sh || RM || !t.hide) return;
  const src = t.hide.currentSrc || t.hide.src; if (!src) return;
  sh = el('i', 'shine' + (t.hide.classList.contains('sym') ? ' on-sym' : '')); sh.style.setProperty('--m', `url("${src}")`); t.host.appendChild(sh);
};
const wig = (t, on) => { t.host.classList.toggle('wiggle', on); if (t.hide && t.hide.classList.contains('sym')) t.hide.classList.toggle('s-wig', on); shine(t, on); };   // no clip yet: the symbol itself squashes, nothing drawn around it
// baskets win as their own clean picture with a bounce: their clips were soft and carried green edges from the keying (Oz 2026-11-19)
const STILL_WIN = new Set(['watch-red']);   // every symbol, the watch and the Rabbit Hole have a real win clip (Stage 5)   // the Bag too: its clip was soft, lost the still's glow and had green specks
// how many frames a video has presented: a webm win clip runs at about 24 fps, the screen at 60, so the cells are only repainted
// when the clip has a new picture (Gate 5 perf, the webm twin of Olly fix 1)
function vfCount(v) { if (!v.__vfOn) { v.__vfOn = true; v.__vf = 0; const cb = () => { v.__vf++; v.requestVideoFrameCallback(cb); }; v.requestVideoFrameCallback(cb); } return v.__vf; }
const Clips = {
  vids: {}, runs: new Set(), raf: 0,
  attach(k) {
    if (STILL_WIN.has(k)) return;
    if (SPRITES) { if (STILLS || this.vids[k] || !Sprites.have(k + '.win')) return; const v = Sprites.make(k + '.win'); this.vids[k] = v; return; }   // decoded when its symbol wins, released when memory runs short
    const url = Assets.anim(k); if (!url || STILLS || this.vids[k]) return;
    const v = document.createElement('video'); Object.assign(v, { muted: true, playsInline: true, preload: 'auto' }); v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.src = url;
    v.addEventListener('loadeddata', () => { this.vids[k] = v; }, { once: true }); $('clipHost').appendChild(v);
    if (PACKED) { this.vids[k] = v; v.addEventListener('error', () => retryDirect(v, `assets/anim/${k}.win.pack.mp4`)); Unpack.add(v); }   // an iPhone may hold a clip at no decoded frame until it is played, so it counts as available from the start
  },
  // loop: a line win's symbols keep playing their clip over and over until the next spin clears the board (Oz 2026-11-18);
  // the promise still settles after the first pass, so the round moves on at the pace it always had
  play(key, targets, r, loop) {
    const v = STILL_WIN.has(key) ? null : this.vids[key];
    if (STILLS || !v || (!PACKED && !SPRITES && v.readyState < 2) || (PACKED && [...this.runs].filter(x => x.v).length >= PACKED_CLIP_LIMIT)) { targets.forEach(t => { wig(t, true); if (STILL_WIN.has(key)) { const r = t.host.getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + r.height / 2, 'spark', 10); } }); const run = { fallback: true, targets }; this.runs.add(run); return wait(key === 'hole' ? 1500 : 800).then(() => { if (!loop) this._end(run); }); }   // the Bags get the time their clip used to take, so the trigger sound and Hank's cheer still land   // a looping win keeps bouncing until the next spin clears the board
    const run = { v, targets, key }; this.runs.add(run);
    if ((PACKED || SPRITES) && v.readyState < 2) targets.forEach(t => wig(t, true));   // still decoding: the symbol reacts right away and the clip takes over at its first frame
    trace('clip', { key, n: targets.length }); v._claimed = true;
    const [cw, ch] = clipSize(key); run.w = cw; run.h = ch;
    targets.forEach(t => { t.canvas.width = cw; t.canvas.height = ch; placeClip(t, key); });
    if (!PACKED && !SPRITES) {   // webm: the cells' canvases hold only the pixels they show (at most 2 per css px), not the clip's full 560 (Gate 5 perf)
      let css = 0; for (const t of targets) css = Math.max(css, t.canvas.getBoundingClientRect().width);
      const s = css ? Math.min(1, css * Math.min(2, devicePixelRatio || 1) / cw) : 1;
      if (s < .98) { run.w = Math.max(1, Math.round(cw * s)); run.h = Math.max(1, Math.round(ch * s)); targets.forEach(t => { t.canvas.width = run.w; t.canvas.height = run.h; }); } }
    v.loop = !!loop; v.playbackRate = Math.min(4, r * turboRate()); try { v.currentTime = 0; } catch (e) { /* ignore */ }
    const p = v.play(); if (p) p.catch(() => {});
    if (!this.raf) this.raf = requestAnimationFrame(() => this._tick());
    const dur = (v.duration || 2.5) * 1000 / r;   // measured at normal speed: wait() applies turbo itself
    const lineDur = Math.min(dur, 1500);   // a looping line win holds the round for at most this long: the new clips run about four seconds, and the round must keep its pace
    if (loop) return new Promise(res => { run.res = res; run.stop = () => {}; wait(lineDur + 200).then(() => { if (run.res) { run.res = null; res(); } }); });
    return new Promise(res => { run.res = res; const stop = () => this._end(run); v.addEventListener('ended', stop, { once: true }); run.stop = stop; wait(dur + 200).then(stop); });
  },
  _tick() {
    this.raf = 0; if (!this.runs.size || this.hushed) return;
    for (const run of this.runs) {
      if (run.fallback || run.v.readyState < 2 || run.v.seeking) continue;
      const CW = run.w, CH = run.h;
      // the still stays up until the clip has a real frame, so a cell is never blank
      if (SPRITES) { const c0 = run.targets[0].canvas; c0._x = c0._x || c0.getContext('2d');
      const f = Math.min(run.v.n - 1, Math.floor(run.v.currentTime * run.v.fps)); if (run.live && f === run.f) continue;   // same picture as last frame: nothing to draw (Olly fix 1)
      if (!run.v.drawTo(c0._x, CW, CH)) continue; run.f = f;
        if (!run.live) { run.live = true; run.targets.forEach(t => { wig(t, false); this._swap(run, t); }); }
        for (const t of run.targets.slice(1)) { const c = t.canvas, x = c._x || (c._x = c.getContext('2d')); x.clearRect(0, 0, CW, CH); x.drawImage(c0, 0, 0); } continue; }
      if (!run.live) { if (run.v.currentTime <= 0) continue; if (PACKED) { const t0 = run.targets[0], c0 = t0.canvas; c0._x = c0._x || c0.getContext('2d'); if (!Unpack.draw(run.v, c0._x, CW, CH)) continue; } run.live = true; run.targets.forEach(t => wig(t, false)); run.targets.forEach(t => { this._swap(run, t); }); }
      if (PACKED) { const c0 = run.targets[0].canvas; Unpack.draw(run.v, c0._x, CW, CH); for (const t of run.targets.slice(1)) { const c = t.canvas, x = c._x || (c._x = c.getContext('2d')); x.clearRect(0, 0, CW, CH); x.drawImage(c0, 0, 0); } continue; }
      if (run.v.requestVideoFrameCallback) { const fc = vfCount(run.v); if (run.drawn && fc === run.fc) continue; run.fc = fc; run.drawn = true; }   // no new video frame since the last paint: the cells already show it (Gate 5 perf)
      // the video is decoded into the first cell once, the others copy that canvas: one video upload a frame, not one per cell (Gate 5 perf)
      { const c0 = run.targets[0].canvas, x0 = c0._x || (c0._x = c0.getContext('2d')); x0.clearRect(0, 0, CW, CH); x0.drawImage(run.v, 0, 0, CW, CH);
        for (const t of run.targets.slice(1)) { const c = t.canvas, x = c._x || (c._x = c.getContext('2d')); x.clearRect(0, 0, CW, CH); x.drawImage(c0, 0, 0); } } }
    this.raf = requestAnimationFrame(() => this._tick());
  },
  // the clip fades in over the still for a moment, and only then the still goes: a straight swap showed as a small jump in size and sharpness (reviewer 2026-11-20)
  _swap(run, t) {
    t.canvas.classList.add('on');
    const hide = () => { if (!this.runs.has(run) || !t.hide) return; if (t.hide.classList.contains('prem') || t.hide.classList.contains('low')) t.hide.classList.add('clipping'); else t.hide.style.visibility = 'hidden'; };   // the picture stays, only its art goes: the premium's rim and the low's well stay put under the clip (A4)
    if (RM) hide(); else setTimeout(hide, 110);
  },
  _end(run) {
    if (!this.runs.has(run)) return; this.runs.delete(run);
    if (run.fallback) { run.targets.forEach(t => wig(t, false)); return; }
    if (run.v) { run.v.removeEventListener('ended', run.stop); if (![...this.runs].some(x => x.v === run.v)) { run.v.pause(); run.v.loop = false; } }   // another line may still be using the same clip
    run.targets.forEach(t => { wig(t, false); t.canvas.classList.remove('on'); if (t.hide) { t.hide.style.visibility = ''; t.hide.classList.remove('clipping'); } });
    if (run.res) run.res();
  },
  stopAll() { for (const run of Array.from(this.runs)) this._end(run); },
  // a full-screen card is up (the board sits dimmed under it): looping line wins hold their frame instead of decoding and repainting
  // every cell under the card (art pass perf: the card, its clockwork and its Rabbit keep the frame budget), and go on after
  hush(on) {
    if (!!on === !!this.hushed) return; this.hushed = !!on;
    for (const run of this.runs) if (run.v && !run.fallback && run.v.loop) { if (on) run.v.pause(); else { const p = run.v.play(); if (p) p.catch(() => {}); } }
    if (!on && this.runs.size && !this.raf) this.raf = requestAnimationFrame(() => this._tick());
  },
};

// ---- 60-board.js
// The 5x4 board. Reels, cell effects, sticky baskets and thrown baskets. Draws only what it is told.
// Art pass 2, the slam-down drop (Oz 2026-11-26: "the slot doesnt spin like a reel it drops the things in"). A reel is its four
// cells and nothing else: one picture per cell, and the strip itself never moves. On a spin the pictures fall out of the board (bottom
// row first, reel by reel left to right) and wait below it, out of view; only then is the next picture written into each one and
// decoded, so no picture ever changes in view. At its stop the reel's pictures fall in from above and slam into their cells, bottom
// row first: a fast fall, a stretched hit, a squash, a little rebound. Everything is a transform on the four pictures (Web
// Animations), so nothing is laid out while the board drops.
const R = 5, H = 4;
const randSym = () => (Math.random() * 8) | 0;
// A4 (Oz 2026-11-27: "all the symbols look like premiums"): a premium wears the bronze carved rim, a low card guard sits smaller in a
// dark stone well (tu-skin.css, A4 block). The cell under a symbol knows which, so its win ring and shine fit the art's own size.
const symTier = s => s < PREMIUM ? 'prem' : s < 8 ? 'low' : 'spec';
function tierCell(r, h, s) { const c = typeof Board !== 'undefined' && Board.cells[r * H + h]; if (c) c.dataset.t = symTier(s); }
// DROP, the feel at normal speed (ms). out: the fall out; outRow / outReel: the stagger between rows and between reels; fall: the
// fall in; row: the stagger between rows landing; settle: squash and rebound after the hit; far: how far above or below the board a
// picture waits (in its own heights); peek: how much of its bottom picture a teased reel lets hang into view (%); tease: the extra
// held breath of a teased reel at its stop
// Round 4 (mock Engine review: "every spin clears the board to an empty dark rectangle"): a reel's pictures no longer leave all at
// once at the press. Each reel falls out only just before its own stop (Board.startAll gets the director's schedule), so the old
// pictures are still falling out of one reel while the reel before it slams in; a reel is empty for about a tenth of a second and
// only one or two at a time. The pictures fall out just past the bottom edge and fall in from just above the top (not from 5 heights
// away), so they are in view for the whole move. (A5 replaced the per-reel fall out and the held reels: see DROP below.)
// lead: real ms of slack between a reel being clear and its stop; lag: the first two reels go that much later (their stops come a
// little after the clock in a real browser: a decode, a busy frame), so they stand empty for less
// Oz 2026-11-26 ("they shrink hella" as they land): the landing is a hard slam with only a light squash. The picture keeps its full
// size while it falls, hits at full size, squashes by SQUASH (3.5%, 5% on a teased reel) for a moment, rebounds by under 1% and ends
// at exactly none; settle (the squash and rebound) is 120 ms, was 190 ms with a 20% squash and a 7% narrow stretch at the hit.
// A5 (Oz 2026-11-27: "speed up the previous board's removal, because when you get into the bait animation the previous board stays.
// They all need to drop when the first one gets in, but I love the order and timing they come in"): the old board leaves as one quick
// wave, left to right (outWave between reels), and every reel is clear before the first new picture lands, held and teased reels
// too. The way the new pictures come in (lead, stagger, fall, row, settle, tease) is exactly as before. out: 250 -> 200, outRow 22 -> 16.
const DROP = { out: 200, outRow: 16, outReel: 100, outWave: 50, fall: 270, row: 40, settle: 120, far: 520, peek: 58, tease: 460, lead: 24, lag: 60 };
const SQUASH = { hit: .035, teased: .05 };
const reduced = () => RM || document.documentElement.classList.contains('rm');

class Reel {
  constructor(i) {
    this.i = i; this.el = el('div', 'reel'); this.strip = el('div', 'strip'); this.el.appendChild(this.strip); this.dust = el('div', 'dust'); this.el.appendChild(this.dust);
    this.items = []; for (let n = 0; n < H; n++) { const im = el('img', 'sym'); im.alt = ''; im.draggable = false; this.strip.appendChild(im); this.items.push(im); }
    this.anims = new Set(); this.out = null; this.outEnd = null; this.held = false; this.swap = null; this.next = null; this.hang = null; this.pos = 0;
    this.current = [randSym(), randSym(), randSym(), randSym()]; this.paint(this.current);
    this.el.style.setProperty('--rd', (i * 0.22).toFixed(2) + 's'); this.el.classList.add('rest');   // the first board: reels come alive left to right
  }
  set(n, s) { const im = this.items[n]; if (!im || im._s === s) return; im._s = s; im._fresh = true; im.src = Assets.sym(s); im.classList.toggle('prem', s < PREMIUM); im.classList.toggle('low', s >= PREMIUM && s < 8); im.dataset.s = s; tierCell(this.i, n, s); }   // an unchanged picture is not touched, so it needs no new decode
  // waits for pictures that just changed, briefly: a slow phone must not land on half-decoded symbols, and nothing waits forever
  ready() { const fresh = this.items.filter(i => i._fresh); fresh.forEach(i => { i._fresh = false; }); if (!fresh.length || !fresh[0].decode) return Promise.resolve(); return Promise.race([Promise.all(fresh.map(i => i.decode().catch(() => {}))), sleep(250)]); }
  // every animation stays in the set until it is cancelled, finished ones too: a finished fall-out still holds its picture below the
  // board (fill), and would show again if it were left running behind a landing that has ended
  _anim(target, frames, opts) { const a = target.animate(frames, opts); this.anims.add(a); a.finished.catch(() => this.anims.delete(a)); return a; }
  _drop(list) { list.forEach(a => { a.cancel(); this.anims.delete(a); }); }
  _stopAll() { this._drop([...this.anims]); this.hang = null; this.held = false; this.items.forEach(i => i.classList.remove('falling')); if (this.outEnd) { const e = this.outEnd; this.outEnd = null; e(); } }
  paint(syms) {
    this._stopAll(); this.out = this.swap = this.next = null; this.pos = 0;
    this.current = syms.slice(); for (let n = 0; n < H; n++) this.set(n, syms[n]);
  }
  // the spin: the reel's pictures fall out, bottom row first, starting after "after" (real ms) so that they are gone just as the reel's
  // stop comes. this.out resolves once they are out of view, and only then (never on a cancel that leaves them in view).
  // after null: the reel waits, pictures in view, until release() (Board.stopping starts it off the director's real stops)
  start(after = this.i * DROP.outReel) {
    this.el.classList.remove('rest'); clearTimeout(this._restT); this.el.style.setProperty('--rd', '0s');
    this._stopAll(); this.swap = this.next = null; this.pinned = false;
    this.out = new Promise(ok => { this.outEnd = ok; });
    this.pos = -100 * H - 4;   // the next pictures wait as a column just above the board, so the fall in shows from its first frame
    if (after == null) { this.held = true; this._outAnims = []; } else this._goOut(after);
  }
  _goOut(after) {
    const sp = rate(), rm = reduced(), outs = [];
    this.held = false; this._outAnims = [];
    this.items.forEach((im, h) => {
      im.classList.add('falling');   // a picture under a watch shows while it moves, so the board drops behind the watch
      const delay = Math.max(0, after) + (H - 1 - h) * DROP.outRow / sp, tilt = ((Math.random() - .5) * 14).toFixed(1);
      const a = rm ? this._anim(im, [{ opacity: 1 }, { opacity: 0 }], { duration: 120 / sp, delay: Math.max(0, after), fill: 'forwards' })
        : this._anim(im, [{ transform: 'translateY(0) rotate(0deg)' }, { transform: `translateY(${(H - h) * 100 + 6}%) rotate(${tilt}deg)` }],
          { duration: DROP.out / sp, delay, easing: 'cubic-bezier(.55,0,1,.6)', fill: 'forwards' });
      this._outAnims.push(a); outs.push(a.finished);
    });
    Promise.all(outs).then(() => { if (this.outEnd) { const e = this.outEnd; this.outEnd = null; e(); } }, () => {});
  }
  // a tease pins the reels after it: one that has not started to fall out keeps its pictures in view until its own stop
  hold() {
    if (!this.outEnd) return; this.pinned = true; if (this.held) return;
    if (!this._outAnims || !this._outAnims.length) return;
    const t = this._outAnims[0].effect.getComputedTiming(); if (t.progress != null) { this.pinned = false; return; }   // already falling
    this._drop(this._outAnims); this._outAnims = []; this.held = true;
    this.items.forEach(i => i.classList.remove('falling'));
  }
  // force: the reel's own stop (a pinned reel goes only then)
  release(after = 0, force) { if (!this.held || (this.pinned && !force)) return; this.pinned = false; this._goOut(after); }
  // the pictures the reel will land on, written as soon as they have fallen out of view, so they are decoded long before the stop
  prep(final) {
    const out = this.out || Promise.resolve(); this.next = final;
    this.swap = out.then(() => { if (this.next !== final) return; for (let n = 0; n < H; n++) this.set(n, final[n]); return this.ready(); });
    return this.swap;
  }
  // the tease: the reel's pictures drop to just above the board and hang there trembling, the bottom one peeking in, until the stop
  crawl() {
    if (reduced() || Time.slam) return;
    const token = {}; this.hang = token;
    (this.swap || Promise.resolve()).then(() => {
      if (this.hang !== token || Time.slam) return;
      const y = -100 * H + DROP.peek, olds = [...this.anims];
      this.items.forEach((im, h) => {
        this._anim(im, [{ transform: `translateY(${this.pos}%)` }, { transform: `translateY(${y + 6}%)`, offset: .75 }, { transform: `translateY(${y}%)` }],
          { duration: 170, delay: (H - 1 - h) * 14, easing: 'cubic-bezier(.3,0,.6,1)', fill: 'both' });
      });
      this._drop(olds); this.pos = y;
      token.shake = this._anim(this.strip, [{ transform: 'translateX(-1.6%) rotate(-1.2deg)' }, { transform: 'translateX(1.6%) rotate(1.2deg)' }],
        { duration: 70, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    });
  }
  // the stop: the pictures fall in from above and slam into their cells, bottom row first. onImpact fires as the top picture hits
  // (the reel is down). Each hit is read off the landing itself, not off a timer: a skip speeds a landing up while it is running
  // (Board.slam), and a timer set at its old length fired late, so a reel that was already landing came down after the ones skipped
  // behind it (Oz 2026-11-21: "it needs to skip from the reel its currently on then thru the rest of them in order").
  async stop(final, onImpact) {
    this.current = final.slice(); Board.stopping(this.i); if (this.held) this.release(0, true);
    if (!this.swap || this.next !== final) this.prep(final);
    // a9 reel guard (the FRIES stuck reel, Oz 2026-11-28): no wait in a stop may hang for ever. If the fall-out or the decode never
    // reports back, the landing pictures are written directly after 3 s and the reel lands anyway
    let swapped = false; await Promise.race([Promise.resolve(this.swap).then(() => { swapped = true; }), sleep(3000)]);
    if (!swapped) { trace('reelSwapLate', { r: this.i }); this._stopAll(); for (let n = 0; n < H; n++) this.set(n, final[n]); }
    if (LOCAL_PAGE && +Q.get('breakreel') === this.i + 1) await new Promise(() => {});   // local pages only: this reel's stop never ends, to prove the round still ends and the reel is put down (stake/qa/turbo-stuck.js)
    const hang = this.hang && this.hang.shake ? this.hang : null; this.hang = null;
    if (hang && !Time.slam) {   // a teased reel holds its breath a little longer, shaking harder and sagging in, before it lets go
      hang.shake.updatePlaybackRate(1.7); const olds = [...this.anims].filter(a => a !== hang.shake);
      this.items.forEach(im => this._anim(im, [{ transform: `translateY(${this.pos}%)` }, { transform: `translateY(${this.pos + 12}%)` }], { duration: DROP.tease, easing: 'ease-in', fill: 'forwards' }));
      this._drop(olds); this.pos += 12;
      await wait(DROP.tease);
    }
    if (!Board.landing) { Board.landing = true; Board.hurryOut(this); }   // A5: the first picture of the spin starts to fall in: no old picture may still be in view when it lands
    const sp = rate(), rm = reduced(), teased = !!hang, from = this.pos;
    const fall = (teased ? DROP.fall * .85 : DROP.fall) / sp, gap = (Time.sup ? DROP.row * .6 : DROP.row) / sp, settle = DROP.settle / sp, olds = [...this.anims];
    const lands = this.items.map((im, h) => {
      const delay = (H - 1 - h) * gap;
      if (rm) return { a: this._anim(im, [{ opacity: 0, transform: 'translateY(-8%)' }, { opacity: 1, transform: 'none' }], { duration: 140 / sp, delay, fill: 'backwards' }), hit: delay, im };
      const tot = fall + settle, f = fall / tot, q = teased ? SQUASH.teased : SQUASH.hit;
      // squash about the cell's foot (transform-origin 50% 100%): the picture's bottom stays on the cell floor, its top dips a little
      const a = this._anim(im, [
        { transform: `translateY(${from}%)`, transformOrigin: '50% 100%', easing: 'cubic-bezier(.5,0,.95,.55)' },
        { transform: 'translateY(0) scale(1)', transformOrigin: '50% 100%', offset: f, easing: 'cubic-bezier(.2,.7,.4,1)' },
        { transform: `translateY(0) scale(${(1 + q * .6).toFixed(3)},${(1 - q).toFixed(3)})`, transformOrigin: '50% 100%', offset: f + (1 - f) * .3, easing: 'ease-in-out' },
        { transform: 'translateY(0) scale(.996,1.006)', transformOrigin: '50% 100%', offset: f + (1 - f) * .68, easing: 'ease-out' },
        { transform: 'none', transformOrigin: '50% 100%' }], { duration: tot, delay, fill: 'backwards', id: 'land' });
      return { a, hit: delay + fall, im };
    });
    this._drop(olds);   // the landing is on screen before the old pose goes: no frozen frame
    this.pos = 0;
    let n = 0;
    const hitCell = l => {
      l.done = true; l.im.classList.remove('falling'); n++;
      if (l === lands[H - 1] && !rm) Board.dust(this.i, teased || this.i === R - 1);
      if (l === lands[0]) { this.el.classList.add('rest'); trace('reelLand', { r: this.i, teased }); if (!rm) Board.jolt(teased ? 7 : this.i === R - 1 ? 5 : 3); if (onImpact) onImpact(); }   // its symbols start their idle motion as the reel hits (Oz 2026-11-19)
    };
    const order = lands.slice().reverse();   // bottom to top: a cell only hits after the ones under it
    const watch = () => {
      for (const l of order) { if (l.done) continue; const st = l.a.playState; if (st === 'idle' || st === 'finished' || (+l.a.currentTime || 0) >= l.hit) hitCell(l); else break; }
      if (n < H) requestAnimationFrame(watch);
    };
    clearTimeout(this._restT); requestAnimationFrame(watch);
    const longest = Math.max(...lands.map(l => { const t = l.a.effect && l.a.effect.getComputedTiming ? l.a.effect.getComputedTiming() : null; return t ? (+t.endTime || 0) : 0; }), 400);
    await Promise.race([Promise.all(lands.map(l => l.a.finished.catch(() => {}))), sleep(longest + 2500)]);   // a9 reel guard: a landing that never finishes does not hold the reel
    for (const l of order) if (!l.done) hitCell(l);
    this._drop([...this.anims]);   // landed: the pictures rest with no animation on them
  }
  img(row) { return this.items[row]; }
}

const Board = {
  // a9 reel guard (FRIES stuck reel, Oz 2026-11-28): the last word after every spin. Whatever went wrong on the way, no reel may still
  // be moving once its round's reels are done: a reel that is, is put down on its symbols at once and the trace says which one.
  settle(grid) { this.reels.forEach((x, r) => { const live = [...x.anims].filter(a => a.pending || a.playState === 'running'), notRest = !x.el.classList.contains('rest');
    if (!live.length && !notRest) return;
    trace('reelForced', { r, live: live.length, rest: !notRest });
    if (grid && grid[r]) x.paint(grid[r]); else x._stopAll(); x.el.classList.add('rest'); }); },
  // a skip: everything falling right now finishes fast, in place, so the order of the reels is kept; a hanging reel stops shaking
  slam() { for (const r of this.reels) for (const a of [...r.anims]) { if (a.effect && a.effect.getTiming().iterations === Infinity) { a.cancel(); r.anims.delete(a); } else if (a.playState === 'running') a.updatePlaybackRate(6); } },
  // the board jumps a few pixels as a reel slams down: the board only, under the painted frame (a transform on the frame would carry
  // the fixed bonus bar with it, see FX.shake)
  jolt(px) { const b = $('board'); if (!b || RM) return; if (this._jolt) this._jolt.cancel(); this._jolt = b.animate([{ transform: 'none' }, { transform: `translateY(${px}px)`, offset: .22 }, { transform: `translateY(${(-px * .35).toFixed(1)}px)`, offset: .55 }, { transform: 'none' }], { duration: 170 }); },
  // a puff of moonlit dust and a few gold sparks at the foot of a reel that just landed: one drawn layer per reel, moved and faded
  // on the compositor (particles on the page canvas cost about a sixth of the frames of a spin with the CPU slowed 4x)
  dust(r, heavy) { const x = this.reels[r]; if (!x || RM) return; const s = heavy ? 1.4 : 1;
    x.dust.animate([{ opacity: 0, transform: 'translateY(30%)' }, { opacity: heavy ? 1 : .8, transform: 'translateY(0)', offset: .22 }, { opacity: 0, transform: `translateY(${-14 * s}%)` }],
      { duration: heavy ? 560 : 440, easing: 'cubic-bezier(.2,.7,.4,1)' }); },
  reels: [], cells: [], baskets: new Map(), els: {},
  init() {
    const rs = $('reels'), cs = $('cells');
    for (let r = 0; r < R; r++) { const reel = new Reel(r); rs.appendChild(reel.el); this.reels.push(reel); }
    for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) {
      const c = el('div', 'cell'); c.style.left = (r * 20) + '%'; c.style.top = (h * 25) + '%';
      const cv = el('canvas', 'cv'); $('clipLayer').appendChild(cv); cs.appendChild(c); this.cells[r * H + h] = c; c._cv = cv;   // the clip canvas floats over the board frame (see placeClip)
    }
    this.reels.forEach((x, r) => x.items.forEach((im, h) => tierCell(r, h, im._s)));   // the first board was painted before its cells existed
    Well.init();
  },
  cell(r, h) { return this.cells[r * H + h]; },
  cellCenter(r, h) { const b = $('board').getBoundingClientRect(); return { x: b.left + (r + .5) * b.width / R, y: b.top + (h + .5) * b.height / H, w: b.width / R, h: b.height / H }; },
  // plan: { lead, stagger } in real ms, when the director will call each reel's stop (lead + r * stagger).
  // A5: with a plan, the whole old board falls out in one wave timed off the first stop: reel 0 is clear just as its stop comes (as
  // before) and each reel after it goes outWave later, so the last one is gone well before the first new picture hits the cell floor
  // (lead + fall). The wave is checked against the first landing: if a slow phone stretched it, the rest goes at once.
  startAll(plan) {
    const sp = rate(), outMs = (DROP.out + (H - 1) * DROP.outRow) / sp + DROP.lead; this.plan = plan ? { ...plan, outMs } : null;
    const first = plan ? Math.max(0, plan.lead - outMs + DROP.lag / sp) : 0, wave = DROP.outWave / sp;
    this.landing = false; this.reels.forEach((x, r) => x.start(!plan ? r * DROP.outReel / sp : first + r * wave));
    Sfx.spin();
  },
  // the old pictures still waiting or falling go now, fast, in their order, so they are gone within about half the first fall
  hurryOut(except) {
    for (const x of this.reels) { if (x === except || !x.outEnd) continue;
      if (x.held) { x.pinned = false; x._goOut(0); }
      for (const a of x._outAnims || []) { if (a.playState === 'finished') continue; const t = a.effect.getTiming(), now = +a.currentTime || 0;
        if (now < t.delay) a.effect.updateTiming({ delay: now + (t.delay - now) * .25 }); a.updatePlaybackRate(Math.max(a.playbackRate, 2.2)); } }
  },
  // reel r's stop has come. A5: every reel is already on its way out by then (nothing waits for a stop any more)
  stopping() {},
  // a tease at reel r. A5: the reels after it no longer keep their old pictures (Oz: the old board must be gone when the first new
  // picture lands, bait spins included); the teased reel's own crawl and the held breath of the reels after it are unchanged
  holdAfter() {},
  // each resting premium's own drawn extra while the game waits for a spin: cheese drips off the fries, steam off the burger, the chicken
  // glints, the shake fizzes (three-star review 2026-11-23: no shared shine). The art's own motion is in game.css (tools/idle-css.py).
  idleFx(on) {
    this.cells.forEach(c => { const o = c.querySelector(':scope > .ifx'); if (o) o.remove(); });
    if (!on || RM) return;
    this.reels.forEach((x, r) => { for (let h = 0; h < H; h++) { const im = x.items[h], k = IDLE_FX[im._s];
      if (!k || im.classList.contains('s-shade') || im.classList.contains('s-hit') || im.classList.contains('under-bk')) continue;
      const f = el('div', 'ifx'); f.style.setProperty('--d', (-(r * 1.37 + h * 0.83) % 3).toFixed(2) + 's'); f.innerHTML = k; this.cell(r, h).appendChild(f); } });
  },
  resetFx() { this.idleFx(false); Clips.stopAll(); this.cells.forEach(c => c.classList.remove('hit', 'shade', 'wiggle')); this.reels.forEach(x => x.items.slice(0, 4).forEach(i => i.classList.remove('s-shade', 's-hit', 's-pop', 's-dead', 's-bag', 's-wig'))); this.baskets.forEach(b => b.el.classList.remove('winning', 'dimmed')); if (typeof LinePops !== 'undefined') LinePops.clear(); if (typeof WinFrames !== 'undefined') WinFrames.clear(); hideLineLabel(); },
  clearBaskets() { this.baskets.forEach(b => b.el.remove()); this.baskets.clear(); this.syncUnder(); },
  // a basket has no box of its own (the reels spin around it), so the symbol resting under it is hidden instead
  // A basket is only its picture: nothing is painted behind it, and the reel is NOT cut away either (Oz 2026-11-19: "the background
  // of the wild needs to let the other symbols spin behind it"). While the reel turns, its symbols pass behind the basket and show
  // around it and through the gaps in its picture. Only the symbol that comes to rest under a basket is hidden.
  syncUnder() {
    this.reels.forEach((x, r) => {
      for (let h = 0; h < H; h++) x.items[h].classList.toggle('under-bk', this.baskets.has(this.key(r, h)));
      if (x.el.style.clipPath) { x.el.style.clipPath = ''; x.el.style.webkitClipPath = ''; }
    });
  },
  key: (r, h) => r + ':' + h,
  // A watch (the FRIES basket): the gold stopwatch, its countdown dial drawn in code (lit gold segments = spins left, the last one red
  // and pulsing) and its multiplier printed in the house font. left is undefined in the base game: base watches pay on their spin only.
  makeBasket(r, h, tier, value, left) {
    const k = this.key(r, h), old = this.baskets.get(k); if (old) old.el.remove();
    const d = el('div', 'bk tier' + tier + (r % 2 ? ' col2' : '')); d.style.left = (r * 20) + '%'; d.style.top = (h * 25) + '%';
    const im = el('img', 'bkimg'); im.alt = ''; im.draggable = false; im.src = basketSrc(tier); d.appendChild(im);
    const dial = el('div', 'dial'); d.appendChild(dial);
    const cv = el('canvas', 'cv'); d.appendChild(cv);
    const t = el('div', 'token', '<span></span>'); d.appendChild(t); t.firstChild.textContent = tokenText(value); t.classList.toggle('blank', !tokenText(value));   // no number, no plaque (Gate 5)
    // the spins left, a numeral on its own badge in the watch's corner (bonus only). Round 4: it lives on its own layer over the win
    // lines and their labels (#leftsLayer), in a box over the watch's cell that copies the watch's state classes
    const lc = el('div', 'lcell', '<div class="lefts"><b></b></div>'), lf = lc.firstChild; lc.style.left = d.style.left; lc.style.top = d.style.top; lc.dataset.k = k;
    leftsLayer().appendChild(lc); d._lw = lc;
    new MutationObserver(() => { lc.className = 'lcell ' + d.className.replace(/\bbk\b/, '').trim(); }).observe(d, { attributes: true, attributeFilter: ['class'] });
    d.dataset.reel = r; d.dataset.row = h; d.dataset.tier = tier; d.dataset.value = value;
    $('baskets').appendChild(d);
    const obj = { el: d, img: im, cv, token: t, dial, lefts: lf, tier, value, r, h, left: undefined }; this.baskets.set(k, obj); this.setLeft(obj, left); this.syncUnder(); Strip.sync(); return obj;
  },
  setToken(b, value) { b.value = value; b.el.dataset.value = value; b.token.firstChild.textContent = tokenText(value); b.token.classList.toggle('blank', !tokenText(value)); Strip.sync(); },
  setLeft(b, left) {
    const last = left === 1; b.left = left; b.el.dataset.left = left == null ? '' : left;
    b.el.classList.toggle('last', last); b.el.classList.toggle('timed', left != null);
    const src = Assets.sym(9); if (src && b.img.getAttribute('src') !== src) b.img.src = src;   // the last tick keeps the plain watch: only the dial goes red (style bible)
    b.dial.innerHTML = dialSvg(left == null ? 0 : left, last);
    setLefts(b, left == null || left < 1 ? '' : String(left));
    Strip.sync();
  },
  // the watch's time is up (Gate 5 drawn vanish, watchVanish below): its hands race, the timer ring and the multiplier go with
  // it at once, then the watch shatters into pieces of its own art, gold sparks and fairy-light motes. Its cell shows the
  // symbol under it again as soon as it breaks. Nothing of the watch stays behind.
  vanish(b, opts) {
    const k = this.key(b.r, b.h); if (this.baskets.get(k) === b) this.baskets.delete(k);
    watchVanish(b, () => this.syncUnder(), opts);
    Strip.sync();
  },
  // the server's final word on the board after a spin
  reconcile(list) {
    const seen = new Set(); let mismatch = 0;
    for (const b of list) {
      const k = this.key(b.reel, b.row); seen.add(k); const cur = this.baskets.get(k);
      if (!cur || cur.tier !== b.tier) { mismatch++; this.makeBasket(b.reel, b.row, b.tier, b.value, b.left); }
      else { if (cur.value !== b.value) { mismatch++; this.setToken(cur, b.value); } if (cur.left !== b.left) this.setLeft(cur, b.left); }
    }
    for (const [k, b] of this.baskets) if (!seen.has(k)) { mismatch++; b.el.remove(); this.baskets.delete(k); }
    this.syncUnder(); Strip.sync();
    trace('reconcile', { mismatch, n: list.length });
  },
};
function basketSrc() { return Assets.sym(9); }

// A5 (Oz 2026-11-27: "for the bonus screen, the board needs to change into that background, it can't be the same background as
// always"): in each bonus the board's well (the stone behind the reels) becomes that bonus's own painted scene, cut from its Stage 5
// backdrop: the tunnel for Down The Rabbit Hole, the tea table for Mad Tea Party, the rose hedge path for Off With Their Heads, dimmed
// so the symbols stay on top; while it is up the lows lose their dark stone seat, so the scene shows round them. It follows the stage the director sets (the body's theme class), so it needs no call of its own.
// The change is a clock wipe: a gold hand sweeps once round the board and the new well comes in behind it; at the end of the bonus
// the hand sweeps back and takes it away. A wipe waits until the board can be seen (not under the clock-hand stampede or a full
// screen card), so the player sees it: the bonus well comes in as the intro card goes, and leaves after the total card.
const WELL = { in: 900, out: 950, names: ['hole', 'tea', 'heads'] };
const Well = {
  el: null, hand: null, want: 'base', tok: 0, layer: null, angle: false,
  init() {
    const b = $('board'); if (!b || this.el) return;
    const w = el('div', '', '<i class="bw-hand"></i>'); w.id = 'boardWell'; w.setAttribute('aria-hidden', 'true'); b.insertBefore(w, b.firstChild);
    this.el = w; this.hand = w.firstChild;
    try { CSS.registerProperty({ name: '--bw', syntax: '<angle>', inherits: false, initialValue: '360deg' }); this.angle = true; } catch (e) { this.angle = !!e && e.name === 'InvalidModificationError'; }   // already registered: fine; no registerProperty (older Safari): a plain fade
    new MutationObserver(() => this.sync()).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    this.sync();
  },
  name() { const m = /\btheme-(\w+)/.exec(document.body.className); return m && WELL.names.includes(m[1]) ? m[1] : 'base'; },
  sync() { const n = this.name(); if (n === this.want) return; this.want = n; const tok = ++this.tok; this.whenSeen(tok, () => this.go(n, tok)); },
  seen: () => !document.getElementById('stampede') && !document.querySelector('#moment.on'),
  // seen, then a little more: a card's painted scene fades out for about 0.45 s after the card itself is gone
  whenSeen(tok, fn) { const t0 = performance.now(); const step = () => { if (tok !== this.tok) return; if (this.seen() || performance.now() - t0 > 20000) setTimeout(() => { if (tok === this.tok) fn(); }, 480); else requestAnimationFrame(step); }; step(); },
  // one sweep of the hand and the wipe edge with it: forward brings a layer in, back takes it away
  sweep(layer, fwd, ms) {
    const rm = reduced(), from = fwd ? 0 : 366, to = fwd ? 366 : 0, o = { duration: ms, easing: 'cubic-bezier(.45,.05,.4,1)', fill: 'forwards' };
    if (rm || !this.angle) return layer.animate([{ opacity: fwd ? 0 : 1 }, { opacity: fwd ? 1 : 0 }], { duration: rm ? 300 : ms * .6, fill: 'forwards' }).finished.catch(() => {});
    layer.style.setProperty('--bw', from + 'deg');
    this.hand.getAnimations().forEach(a => a.cancel());
    this.hand.animate([{ transform: `rotate(${from}deg)`, opacity: 0 }, { opacity: 1, offset: .08 }, { opacity: 1, offset: .9 }, { transform: `rotate(${to}deg)`, opacity: 0 }], o);
    return layer.animate([{ '--bw': from + 'deg' }, { '--bw': to + 'deg' }], o).finished.catch(() => {});
  },
  async go(n, tok) {
    const old = this.layer;
    if (n === 'base') { if (!old) return; this.layer = null; trace('wellOut', old.dataset.bg); await this.sweep(old, false, WELL.out); old.remove(); if (!this.layer) this.el.parentNode.classList.remove('bw-on'); return; }   // the lows get their stone seat back once the scene is gone
    let u = Assets.bg(n); for (let i = 0; i < 30 && !u; i++) { await sleep(100); u = Assets.bg(n); }
    if (tok !== this.tok || !u) { if (!u) trace('wellMissing', n); return; }
    const L = el('div', 'bw'); L.dataset.bg = n; L.style.setProperty('--bwi', `url("${u}")`); this.el.insertBefore(L, this.hand); this.layer = L;
    const im = new Image(); im.src = u; await Promise.race([im.decode().catch(() => {}), sleep(500)]);
    if (tok !== this.tok) { L.remove(); return; }
    trace('wellIn', n); this.el.parentNode.classList.add('bw-on'); await this.sweep(L, true, WELL.in);
    if (old && old !== this.layer) old.remove();
  },
};
// the badge layer over the win pops (#pops); a watch element leaving #baskets (vanish, reconcile, a new board) takes its badge with it
function leftsLayer() {
  let L = $('leftsLayer'); if (L) return L;
  L = el('div', ''); L.id = 'leftsLayer'; L.setAttribute('aria-hidden', 'true'); $('board').appendChild(L);
  new MutationObserver(ms => { for (const m of ms) for (const n of m.removedNodes) if (n._lw) n._lw.remove(); }).observe($('baskets'), { childList: true });
  return L;
}
function setLefts(b, text) { if (!b.lefts) return; const n = b.lefts.firstChild || b.lefts.appendChild(el('b', '')); n.textContent = text; }   // one gold stopwatch for every tier: the multiplier shows the tier
// The countdown ring (port of the one-screen makeDial): 5 segments round the rim, gold = spins left, the last one red with a glow.
// A dark bed hides the art's own empty slots. Drawn in a 100 x 100 box laid over the watch picture.
const DIAL = { r: 40.5 / 1.06, band: 8.5 / 1.06, start: -52, span: 308, gap: 11, cy: .8 };
function dialSvg(lit, last) {
  const { r, band, start, span, gap, cy } = DIAL, seg = (span - gap * 4) / 5, rad = a => a * Math.PI / 180;
  const arc = (R, a0, a1) => { const x0 = 50 + R * Math.cos(rad(a0)), y0 = 50 + cy + R * Math.sin(rad(a0)), x1 = 50 + R * Math.cos(rad(a1)), y1 = 50 + cy + R * Math.sin(rad(a1));
    return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${R.toFixed(2)} ${R.toFixed(2)} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };
  let glow = '', s = `<path d="${arc(r, start - 3, start + span + 3)}" stroke="#121B24" stroke-width="${(band + 2).toFixed(2)}" fill="none"/>`;
  for (let i = 0; i < 5; i++) {
    const a0 = start + i * (seg + gap), a1 = a0 + seg, on = i < lit, col = on ? (last ? '#E0352B' : '#F0B429') : '#3D5560';
    s += `<path d="${arc(r, a0 - .7, a1 + .7)}" stroke="#0D1218" stroke-width="${(band + 3.3).toFixed(2)}" fill="none"/><path d="${arc(r, a0, a1)}" stroke="${col}" stroke-width="${band.toFixed(2)}" fill="none"/>`;
    if (on) { s += `<path d="${arc(r + band * .22, a0 + 2, a1 - 2)}" stroke="${last ? '#F0574A' : '#FFE6A0'}" stroke-width="${(band * .22).toFixed(2)}" fill="none"/>`;
      if (last) glow += `<path class="glow" d="${arc(r, a0, a1)}" stroke="#E0352B" stroke-opacity=".55" stroke-width="${(band * 2.4).toFixed(2)}" stroke-linecap="round" fill="none"/>`; }
    else s += `<path d="${arc(r - band * .25, a0 + 2, a1 - 2)}" stroke="#1E2A33" stroke-width="${(band * .18).toFixed(2)}" fill="none"/>`;
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${glow}${s}</svg>`;
}
function hideLineLabel() { $('lineLabel').classList.remove('on'); }
function lineLabel(html) { const l = $('lineLabel'); l.innerHTML = html; l.classList.add('on'); }

// Particles and thrown baskets live in a page-wide layer so they can cross from Hank to the board.
// One canvas for every particle (Olly fix 5). Gate 5 perf (Olly): the screen size is read on resize, never inside the frame
// (innerWidth in the frame forced a layout on every busy frame and was most of this canvas's cost); the canvas draws at a
// pixel ratio capped at 1.5 on phones and 2 elsewhere; only the box the particles covered last frame is cleared; particles are
// drawn kind by kind from one sprite each, off-screen ones are skipped, dead ones go back to a pool, and the frame loop stops
// when the last one is gone. Phones hold fewer live particles.
const FX_KINDS = ['smoke', 'oil', 'spark', 'mote'];   // drawn in this order: the motes rise over the sparks, as before
const FX = {
  ps: [], free: [], cv: null, ctx: null, raf: 0, art: {}, W: 0, H: 0, dpr: 1, phone: false, box: null,
  _size() {
    this.W = innerWidth; this.H = innerHeight; this.phone = Math.min(this.W, this.H) < 500 || this.W < 520;
    this.dpr = Math.min(this.phone ? 1.5 : 2, devicePixelRatio || 1);
    const w = Math.round(this.W * this.dpr), h = Math.round(this.H * this.dpr);
    if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; }
    this.box = null;   // a resize wipes the canvas
  },
  _ensure() {
    if (this.cv) return;
    this.cv = el('canvas', 'fxcv'); $('fly').appendChild(this.cv); this.ctx = this.cv.getContext('2d');
    this._size(); addEventListener('resize', () => this._size());
  },
  // how many new particles fit: up to 90 live from bursts (60 on a phone), up to 120 with the vanish motes (80 on a phone)
  _room(want, motes) { const cap = (motes ? 120 : 90) * (this.phone ? 2 / 3 : 1); return Math.max(0, Math.min(want, Math.floor(cap - this.ps.length))); },
  _add(o) { const p = this.free.pop() || {}; p.x = o.x; p.y = o.y; p.tx = o.tx; p.ty = o.ty; p.rot = o.rot; p.t0 = o.t0; p.dur = o.dur; p.kind = o.kind; p.size = o.size || 0; this.ps.push(p); },
  _go() { if (!this.raf) this.raf = requestAnimationFrame(() => this._tick()); },
  burst(x, y, kind, count) {
    if (RM) return; this._ensure(); const n = this._room(count, false); if (!n) return;
    const now = performance.now();
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, d = 30 + Math.random() * 90;
      this._add({ x, y, tx: Math.cos(a) * d, ty: Math.sin(a) * d - 20 + 70, rot: (Math.random() * 500) * Math.PI / 180, t0: now, dur: 420 + Math.random() * 300, kind }); }
    this._go();
  },
  _sprite(kind, dpr) {   // each particle drawn once, glow included, then stamped
    const k = kind + dpr; if (this.art[k]) return this.art[k];
    const s = Math.ceil(24 * dpr), c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'); x.translate(s / 2, s / 2); x.scale(dpr, dpr);
    if (kind === 'spark') { x.shadowColor = '#F0B429'; x.shadowBlur = 6; x.rotate(Math.PI / 4); x.fillStyle = '#FFE6A0'; x.fillRect(-3.5, -3.5, 7, 7); }
    else if (kind === 'mote') { const g = x.createRadialGradient(0, 0, 0, 0, 0, 11); g.addColorStop(0, 'rgba(255,253,240,1)'); g.addColorStop(.25, 'rgba(255,246,214,.85)'); g.addColorStop(1, 'rgba(255,240,200,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 11, 0, Math.PI * 2); x.fill(); }
    else if (kind === 'smoke') { const g = x.createRadialGradient(0, 0, 0, 0, 0, 11); g.addColorStop(0, 'rgba(242,237,228,.9)'); g.addColorStop(.6, 'rgba(220,214,200,.55)'); g.addColorStop(1, 'rgba(220,214,200,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 11, 0, Math.PI * 2); x.fill(); }
    else { x.beginPath(); x.arc(0, 0, 4.5, 0, Math.PI * 2); x.fillStyle = '#6CB8BE'; x.shadowColor = '#407A89'; x.shadowBlur = 5; x.fill(); }
    return (this.art[k] = c);
  },
  _tick() {
    this.raf = 0; const x = this.ctx, dpr = this.dpr, W = this.W, H = this.H, now = performance.now();
    let live = 0;   // dead particles back to the pool, in place
    for (let i = 0; i < this.ps.length; i++) { const p = this.ps[i]; if (now - p.t0 < p.dur) this.ps[live++] = p; else this.free.push(p); }
    this.ps.length = live;
    x.setTransform(1, 0, 0, 1, 0, 0);
    const b = this.box; if (b) x.clearRect(b[0], b[1], b[2] - b[0], b[3] - b[1]); else x.clearRect(0, 0, this.cv.width, this.cv.height);
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const kind of FX_KINDS) {
      let img = null;
      for (const p of this.ps) {
        if (p.kind !== kind) continue; const t = (now - p.t0) / p.dur; if (t < 0) continue;
        const e = 1 - Math.pow(1 - t, 3), px = p.x + p.tx * e, py = p.y + p.ty * e,
          sc = kind === 'smoke' ? (p.size / 12) * (.6 + 1.1 * e) : kind === 'mote' ? (p.size / 12) * (1 + .25 * Math.sin(t * 19 + p.x)) : 1 - .5 * e,
          r = 17 * sc + 1;   // half the stamp's diagonal, in css px
        if (px + r < 0 || py + r < 0 || px - r > W || py - r > H) continue;   // off screen
        const a = kind === 'mote' ? Math.min(1, t * 6) * (1 - t) * (.6 + .4 * Math.sin(t * 23 + p.y)) : 1 - t; if (a <= 0.004) continue;
        if (!img) img = this._sprite(kind, dpr);
        const m = dpr * sc, ang = p.rot * e, cs = Math.cos(ang) * m, sn = Math.sin(ang) * m;
        x.globalAlpha = a; x.setTransform(cs, sn, -sn, cs, px * dpr, py * dpr); x.drawImage(img, -12, -12, 24, 24);
        if (px - r < x0) x0 = px - r; if (py - r < y0) y0 = py - r; if (px + r > x1) x1 = px + r; if (py + r > y1) y1 = py + r;
      }
    }
    x.globalAlpha = 1;
    this.box = x1 > x0 ? [Math.max(0, Math.floor(x0 * dpr) - 2), Math.max(0, Math.floor(y0 * dpr) - 2), Math.min(this.cv.width, Math.ceil(x1 * dpr) + 2), Math.min(this.cv.height, Math.ceil(y1 * dpr) + 2)] : [0, 0, 0, 0];
    if (this.ps.length) this._go();
    else { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, this.cv.width, this.cv.height); this.box = [0, 0, 0, 0]; }
  },
  // the poof of a watch whose time is up: bone-white smoke balls swell and fade, a few gold glints fall
  puff(x, y, w) {
    if (RM) return; this._ensure(); const now = performance.now();
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + Math.random() * .4, d = w * (.12 + Math.random() * .2);
      this._add({ x, y, tx: Math.cos(a) * d, ty: Math.sin(a) * d - w * .08, rot: 0, t0: now, dur: 520 + Math.random() * 200, kind: 'smoke', size: w * (.18 + Math.random() * .1) }); }
    for (let i = 0; i < 5; i++) { const a = Math.random() * Math.PI * 2, d = w * .3; this._add({ x, y, tx: Math.cos(a) * d, ty: Math.sin(a) * d + w * .25, rot: Math.random() * 6, t0: now, dur: 600, kind: 'spark' }); }
    this._go();
  },
  // fairy-light motes for a vanishing watch: soft white specks that drift up and twinkle out (the scene's own motes)
  motes(x, y, w, count) {
    if (RM) return; this._ensure(); const n = this._room(count, true); if (!n) return; const now = performance.now();
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, d = w * (.08 + Math.random() * .3);
      this._add({ x: x + Math.cos(a) * d * .5, y: y + Math.sin(a) * d * .5, tx: Math.cos(a) * d * .6, ty: -w * (.25 + Math.random() * .45), rot: 0, t0: now + Math.random() * 120, dur: 700 + Math.random() * 450, kind: 'mote', size: w * (.05 + Math.random() * .04) }); }
    this._go();
  },
  // margins, not a transform: a transform would make the frame the containing block of the fixed bonus bar and carry it over the reels on phones (Gate 5)
  shake(strength) { if (RM) return; const b = $('boardFrame'); const k = []; for (let i = 0; i < 10; i++) k.push({ marginLeft: `${(Math.random() - .5) * strength}px`, marginTop: `${(Math.random() - .5) * strength}px` }); k.push({ marginLeft: '0px', marginTop: '0px' }); b.animate(k, { duration: 380 }); },
};

// A watch whose time is up (Gate 5, replaces the white smoke puff). Three beats, about 0.85 s at normal speed:
//  1. 0 to 0.3 s: its hands race round the dial (two drawn hands over the face, ink and gold like the art), the watch shivers and
//     glows gold; the timer ring and the multiplier fade out in the first 0.16 s (css .bk.vanish), so no arc is ever left behind.
//  2. at 0.3 s it shatters: the picture is cut into 13 pieces of its own art (clip-path on copies of the same image) that burst
//     out, spin and fall away; gold sparks and fairy-light motes rise from the face. The cell shows its symbol again.
//  3. by about 0.85 s every piece is gone and the watch element is removed.
// Everything flies in #fly (page layer), placed from the picture's own box, so it follows wherever the watch is drawn.
// Reduced motion: the watch just fades out.
const VANISH = { face: { x: .484, y: .557 }, hand: .2, race: 300, burst: 560 };
// the two drawn hands over the watch face (ink and gold like the art), in #fly, placed from the picture's own box
function watchHands(b) {
  const r = b.img.getBoundingClientRect(), cx = r.left + r.width * VANISH.face.x, cy = r.top + r.height * VANISH.face.y, L = r.width * VANISH.hand;
  const hands = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); hands.setAttribute('class', 'vhands'); hands.setAttribute('viewBox', '-50 -50 100 100');
  Object.assign(hands.style, { left: (cx - L) + 'px', top: (cy - L) + 'px', width: 2 * L + 'px', height: 2 * L + 'px' });
  hands.innerHTML = '<g class="vh-m"><path d="M0 8L-3.2 0L0-46L3.2 0Z" fill="#14202A"/><path d="M0 4L-1.3 0L0-40L1.3 0Z" fill="#F0B429"/></g>'
    + '<g class="vh-h"><path d="M0 7L-4.2 0L0-30L4.2 0Z" fill="#14202A"/><path d="M0 3L-1.8 0L0-25L1.8 0Z" fill="#F0B429"/></g><circle r="5.5" fill="#14202A"/><circle r="3" fill="#FFE6A0"/>';
  $('fly').appendChild(hands); return hands;
}
// opts.race: how long the hands race before it breaks (ms at normal speed). A watch that already had its time's up moment
// (timesUpSweep below) keeps its hands, now standing at 12, and its stamp, and breaks almost at once.
function watchVanish(b, done, opts = {}) {
  const sp = Math.max(rate(), .5), race = (opts.race != null ? opts.race : VANISH.race) / sp, burst = VANISH.burst / sp, img = b.img, r = img.getBoundingClientRect();
  b.el.classList.add('vanish'); b.el.style.setProperty('--race', race + 'ms');
  const stamp = b._stamp; b._stamp = null;
  const finish = () => { b.el.remove(); if (stamp) stamp.remove(); done(); };
  if (RM || !r.width) { if (b._hands) { b._hands.remove(); b._hands = null; } setTimeout(finish, 200); return; }
  const fly = $('fly');
  // 1. the hands race (or, after the time's up moment, they stand at 12 with the stamp on the face)
  let hands = b._hands; b._hands = null;
  if (!hands) {
    hands = watchHands(b);
    hands.querySelector('.vh-m').animate([{ transform: 'rotate(40deg)' }, { transform: 'rotate(1480deg)' }], { duration: race, easing: 'cubic-bezier(.4,0,.9,.6)', fill: 'forwards' });
    hands.querySelector('.vh-h').animate([{ transform: 'rotate(-60deg)' }, { transform: 'rotate(300deg)' }], { duration: race, easing: 'cubic-bezier(.4,0,.9,.6)', fill: 'forwards' });
  }
  setTimeout(() => {
    // 2. it breaks
    const src = img.currentSrc || img.src, now = img.getBoundingClientRect(), W = now.width, H = now.height, fx = W * VANISH.face.x, fy = H * VANISH.face.y;
    img.style.visibility = 'hidden'; hands.remove(); done();
    if (stamp) stamp.animate([{ opacity: 1 }, { transform: stamp.style.transform + ' translateY(30%) scale(.8)', opacity: 0 }], { duration: burst * .55, easing: 'ease-in', fill: 'forwards' });
    if (opts.onBreak) opts.onBreak();
    const box = { left: now.left + 'px', top: now.top + 'px', width: W + 'px', height: H + 'px' };
    for (const poly of watchShards()) {
      const p = el('div', 'vshard'); Object.assign(p.style, box, { backgroundImage: `url("${src}")`, clipPath: `polygon(${poly.pts.map(([x, y]) => (x * 100).toFixed(1) + '% ' + (y * 100).toFixed(1) + '%').join(',')})`, transformOrigin: `${(poly.c[0] * 100).toFixed(1)}% ${(poly.c[1] * 100).toFixed(1)}%` });
      fly.appendChild(p);
      const dx = poly.c[0] * W - fx, dy = poly.c[1] * H - fy, dist = Math.hypot(dx, dy) || 1, push = W * (.28 + Math.random() * .3);
      const tx = dx / dist * push, ty = dy / dist * push * .8, fall = H * (.35 + Math.random() * .35), spin = (Math.random() - .5) * 540;
      p.animate([
        { transform: 'translate(0,0) rotate(0deg) scale(1)', opacity: 1, filter: 'brightness(1.5)' },
        { transform: `translate(${tx * .55}px,${ty * .55 - H * .06}px) rotate(${spin * .45}deg) scale(.92)`, opacity: 1, filter: 'brightness(1.15)', offset: .35 },
        { transform: `translate(${tx}px,${ty + fall}px) rotate(${spin}deg) scale(.6)`, opacity: 0, filter: 'brightness(1)' }],
        { duration: burst * (.85 + Math.random() * .3), easing: 'cubic-bezier(.2,.6,.5,1)', fill: 'forwards' }).finished.catch(() => {}).then(() => p.remove());
    }
    FX.burst(now.left + fx, now.top + fy, 'spark', 12); FX.motes(now.left + fx, now.top + fy, W, 14);
    setTimeout(finish, burst * 1.15 + 40);
  }, race);
}
// Art pass 2, the time's up moment (round 3 streamer: "the watch running out, the game's namesake, barely happens"). Before the
// watch breaks: its hands sweep fast to 12 and stand there, the watch shakes and its ring goes dark (timesUpSweep), then a drawn
// TIME'S UP stamp slams onto its face (timesUpStamp). watchVanish then breaks it as before, hands and stamp going with it.
function timesUpSweep(b, ms) {
  const sp = Math.max(rate(), .5), d = ms / sp;
  b.el.classList.remove('last', 'ticked'); b.el.classList.add('expiring'); b.el.style.setProperty('--sweep', d + 'ms');
  b.dial.innerHTML = dialSvg(0, false); setLefts(b, '');
  if (RM || !b.img.getBoundingClientRect().width) return;
  const hands = b._hands = watchHands(b), m0 = 60 + Math.random() * 240, h0 = 30 + Math.random() * 300;
  hands.querySelector('.vh-m').animate([{ transform: `rotate(${m0}deg)` }, { transform: 'rotate(1080deg)' }], { duration: d, easing: 'cubic-bezier(.3,0,.25,1)', fill: 'forwards' });
  hands.querySelector('.vh-h').animate([{ transform: `rotate(${h0}deg)` }, { transform: 'rotate(720deg)' }], { duration: d, easing: 'cubic-bezier(.3,0,.25,1)', fill: 'forwards' });
}
function timesUpStamp(b, ms, tilt, scale = 1) {
  const sp = Math.max(rate(), .5), d = ms / sp, r = b.img.getBoundingClientRect(), src = Letters.word("Time's Up");
  if (!r.width) return null;
  // a rubber-stamp plate (red ink rim on a dark slate) with the drawn lettering on it, so the gold words read on the gold watch
  const st = el('div', 'tu-stamp', src ? `<img src="${src}" alt="" draggable="false">` : '<span>TIME&#39;S UP</span>');
  const w = r.width * 1.08 * scale, fin = `translate(-50%,-50%) rotate(${tilt}deg)`;
  Object.assign(st.style, { left: (r.left + r.width * .5) + 'px', top: (r.top + r.height * .56) + 'px', width: w + 'px', fontSize: (w * .17) + 'px', transform: fin });
  $('fly').appendChild(st); b._stamp = st;
  b.el.classList.remove('stamped'); void b.el.offsetWidth; b.el.classList.add('stamped');
  const done = () => st.classList.add('landed');
  if (RM) { done(); return st; }
  st.animate([{ transform: `${fin} scale(2.3)`, opacity: 0 }, { transform: `${fin} scale(.9)`, opacity: 1, offset: .7 }, { transform: `${fin} scale(1)`, opacity: 1 }],
    { duration: d, easing: 'cubic-bezier(.5,0,.75,0)' }).finished.catch(() => {}).then(done);
  setTimeout(() => FX.burst(r.left + r.width * .5, r.top + r.height * .56, 'smoke', 5), d * .7);
  return st;
}

// Art pass 2: the live-watch strip in the bonus bar. One chip per ticking watch, in board order: a small watch with its spins
// left on the face (red and pulsing on its last spin) and its multiplier beside it (a plain watch has none). A watch whose time is up
// stays on the strip crossed out until the next spin starts. Drawn from Board.baskets, so it always agrees with the board; each
// change to a watch asks for one redraw on the next frame.
const Strip = {
  gone: [], raf: 0,
  max() { return innerWidth < 520 || document.documentElement.dataset.layout === 'portrait' ? 6 : 8; },
  newSpin() { this.gone = []; this.sync(); },
  tooWide() {
    const b = $('rushbar'); if (!b) return false; const r = b.getBoundingClientRect(); if (!r.width) return false;
    if (r.left < 4 || r.right > innerWidth - 4 || b.scrollHeight > b.clientHeight + 2 || b.scrollWidth > b.clientWidth + 2) return true;
    const lg = $('sideLogo'), l = lg && getComputedStyle(lg).visibility !== 'hidden' ? lg.getBoundingClientRect() : null;
    return !!(l && l.width && !(r.right <= l.left || l.right <= r.left || r.bottom <= l.top || l.bottom <= r.top));
  },
  out(list) { for (const b of list) this.gone.push({ r: b.r, h: b.h, value: b.value, left: 0, out: true }); this.draw(); },
  sync() { if (this.raf) return; this.raf = requestAnimationFrame(() => { this.raf = 0; this.draw(); }); },
  draw() {
    const s = $('wstrip'); if (!s) return;
    const out = new Set(this.gone.map(c => c.r + ':' + c.h)), live = [...Board.baskets.values()].filter(b => b.left != null && !out.has(b.r + ':' + b.h)).map(b => ({ r: b.r, h: b.h, value: b.value, left: b.left }));
    const all = live.concat(this.gone).sort((a, b) => a.r - b.r || a.h - b.h), icon = Assets.sym(9) || '';
    // a chip whose count just dropped pops for 0.45 s (kept across redraws in that time, so a redraw does not cut it short)
    const prev = this.seen || {}, now = {}, tN = performance.now(), tk = this.tickT || (this.tickT = {});
    for (const c of all) if (!c.out) { const k = c.r + ':' + c.h; now[k] = c.left; if (prev[k] != null && prev[k] > c.left) tk[k] = tN + 450; }
    const tick = c => !c.out && (tk[c.r + ':' + c.h] || 0) > tN;
    const chip = c => `<i class="wc${c.out ? ' out' : c.left === 1 ? ' last' : ''}${tick(c) ? ' tick' : ''}" data-k="${c.r}:${c.h}"><span class="wi"><img src="${icon}" alt="" draggable="false"><b>${c.out ? '' : +c.left}</b></span>${tokenText(c.value) ? `<em>${esc(tokenText(c.value))}</em>` : ''}</i>`;
    const build = max => { const shown = all.slice(0, all.length > max ? max - 1 : max), more = all.length - shown.length; return shown.map(chip).join('') + (more > 0 ? `<i class="wc more">+${more}</i>` : ''); };
    s.classList.toggle('empty', !all.length);
    // as many chips as the bar has room for: it may not leave the screen, cover the logo or outgrow its box; the rest become "+k".
    // If not every watch fits beside the bonus name, the name steps aside (it was on the intro card) to make room for more chips.
    const bar = $('rushbar'), fit = (lo, tight) => { bar.classList.toggle('tight', tight);
      for (let max = Math.min(this.max(), all.length); ; max--) { const html = build(max); if (s.innerHTML !== html) s.innerHTML = html; if (!this.tooWide()) return max >= all.length; if (max <= lo) return false; } };
    if (!fit(1, false)) fit(2, true);
    this.seen = now;
  },
};

// 13 pieces of the watch picture (unit square): an inner ring of 5 round the face and an outer ring of 8, jittered each vanish
function watchShards() {
  const c = VANISH.face, cl = v => Math.min(1.08, Math.max(-.08, v)), pt = (a, rad) => [cl(c.x + Math.cos(a) * rad), cl(c.y + Math.sin(a) * rad)];
  const ring = (n, off) => Array.from({ length: n }, (_, i) => off + (i + (Math.random() - .5) * .35) / n * Math.PI * 2), out = [];
  const inner = ring(5, Math.random()), r1 = .2 + Math.random() * .06;
  for (let i = 0; i < 5; i++) { const a0 = inner[i], a1 = inner[(i + 1) % 5] + (i === 4 ? Math.PI * 2 : 0), pts = [[c.x, c.y], pt(a0, r1), pt((a0 + a1) / 2, r1 * 1.08), pt(a1, r1)];
    out.push({ pts, c: [(c.x * 2 + pts[1][0] + pts[3][0]) / 4, (c.y * 2 + pts[1][1] + pts[3][1]) / 4] }); }
  const outer = ring(8, Math.random()), R = .9;
  for (let i = 0; i < 8; i++) { const a0 = outer[i], a1 = outer[(i + 1) % 8] + (i === 7 ? Math.PI * 2 : 0), am = (a0 + a1) / 2;
    out.push({ pts: [pt(a0, r1 * .96), pt(am, r1), pt(a1, r1 * .96), pt(a1, R), pt(am, R * 1.05), pt(a0, R)], c: pt(am, .42) }); }
  return out;
}

// his hand at the release, share of the clip canvas (Oz rule 2026-11-25: 0.62 / 0.45)
const HAND = { x: .62, y: .45 };
function handPoint() { const r = $('hank').getBoundingClientRect(); return { x: r.left + r.width * HAND.x, y: r.top + r.height * HAND.y }; }

// one basket through the air, from a point to a cell, resolving when it lands
// bow: 0 flies straight, 1 or -1 bends the flight to that side and sets the spin direction
function throwBasket(from, r, h, tier, bow = 0, ms = 380) {
  const to = Board.cellCenter(r, h);

  const f = el('img', 'flyer'); f.alt = ''; f.src = basketSrc(tier || 'S'); f.style.width = to.w * .95 + 'px';
  f.style.left = '0'; f.style.top = '0'; $('fly').appendChild(f);
  const dur = ms / Math.max(rate(), .5), steps = 14, frames = [], arc = Math.max(60, Math.abs(to.x - from.x) * .25 + 50);
  for (let i = 0; i <= steps; i++) { const t = i / steps; const x = from.x + (to.x - from.x) * t + Math.sin(t * Math.PI) * bow * to.w * .7, y = from.y + (to.y - from.y) * t - Math.sin(t * Math.PI) * arc;
    frames.push({ transform: `translate(${x - to.w * .475}px,${y - to.w * .475}px) rotate(${t * (bow < 0 ? -720 : 720)}deg) scale(${.7 + .3 * t})` }); }
  const a = f.animate(frames, { duration: dur, easing: 'linear', fill: 'forwards' });
  return a.finished.catch(() => {}).then(() => { f.remove(); return to; });
}

// ---- 61-idle-fx.js
// Time's Up character idles (art pass 2, Oz 2026-11-26: "idle animation just needs to affect what is in the tile not the tile itself").
// Every symbol still is split in two pictures (O-output/60-fries-wonderland/art/symanim, _process/38-symbol-anim.md): the tile
// (stone frame and panel, the character painted out) and the character alone, the still's own pixels. Board.idleFx puts both over
// each resting symbol, hidden; while the game waits for a spin, SymIdle now and then shows them on one symbol (two on a laptop),
// keeps the tile perfectly still and plays only the character's own move, then hides them again. At rest tile + character are the
// still, so the swap is invisible. Never during a spin, a win, a card or a moment, never right after a landing, not with reduced motion.
const IDLE_SYMS = ['hat', 'cat', 'crown', 'caterpillar', 'hearts', 'spades', 'clubs', 'diamonds', 'hole'];   // SYM order; the watch (a basket) has its own life
// fx, fy: the pivot (the character's feet or base) as a share of the still picture; part: an extra layer that moves on its own
const IDLE_ART = {
  hat: { fx: .5, fy: .86, part: 'cup', ms: 2300 },
  cat: { fx: .52, fy: .78, part: 'grin', ms: 3400 },
  crown: { fx: .5, fy: .82, parts: 'crown', ms: 3000 },   // the crown body holds still; the jewels catch the light one by one, then the heart finial springs (CROWN_PARTS)
  caterpillar: { fx: .52, fy: .6, ms: 2400 },
  hearts: { fx: .52, fy: .9, ms: 1900, top: 'letter' },
  spades: { fx: .5, fy: .9, ms: 2000, top: 'letter' },
  clubs: { fx: .5, fy: .9, ms: 2100, top: 'letter' },
  diamonds: { fx: .48, fy: .9, ms: 2000, top: 'letter' },
  hole: { fx: .53, fy: .45, ms: 2600, top: 'plate' },   // the tunnel turns and pulls in round its mouth; the stone and roots stay; top: a still layer over it (A5: the BONUS plate, part of the tile)
  // A9 letters (Oz 2026-11-28: "put letters on the guards"): each guard's top layer is its card index (tools/tu-letters.py), so the
  // index stays put over the tile while the guard moves under it, exactly where the still and the win clip carry it
};
// Polish bar line 5 ("frame still, art moves", no rigid rock plus shine). B2: the crown is three layers cut from its own char picture
// (tools/tu-crown-parts.py, layer pipeline proof in _process/symbols/crown): the body, which never moves; the heart finial, which bobs
// on a spring at its own base and settles (the stem is carried up under it, so a bob opens no hole); and the shine, the jewels lit in
// their own colours, shown one jewel at a time through a small circle, so the stones catch the light one by one. Same canvas, same
// place: at rest body + finial ARE the still pixel for pixel and the shine is hidden. Coordinates are shares of the picture (339 x 340).
const CROWN_PARTS = {
  pivot: [49.9, 34.1],   // the finial's base: the point of its heart, where it meets the stem
  // the finial's outline (tools/tu-crown-parts.py FINIAL_POLY): the finial is the char picture itself drawn through it, so at rest it
  // renders exactly like the still (a re-encoded finial picture came out a level or two off in Chrome)
  finial: [[56.64, 16.76], [56.05, 16.76], [55.75, 16.47], [53.69, 16.47], [52.21, 17.06], [51.33, 17.94], [50.15, 18.53], [48.97, 17.65], [46.31, 16.47], [44.25, 16.76], [43.07, 17.35], [40.71, 19.71], [39.82, 21.76], [39.82, 24.12], [39.53, 24.71], [40.12, 25.29], [41.0, 27.06], [42.18, 28.24], [42.18, 28.82], [43.07, 29.71], [43.66, 29.71], [43.36, 29.41], [43.66, 29.12], [44.25, 29.12], [49.85, 34.12], [55.46, 29.12], [57.23, 29.12], [57.52, 29.41], [56.93, 29.71], [57.52, 29.71], [58.11, 29.12], [58.11, 28.53], [59.59, 26.76], [60.18, 25.59], [60.18, 25.0], [60.77, 24.41], [60.47, 23.82], [60.47, 21.47], [59.88, 20.0], [59.29, 19.12]],
  // [x, y, r]: left pearl, the stones along the band left to right, right pearl, then up the middle: big heart, small heart, dot
  jewels: [[16.1, 39.1, 3.1], [24.8, 62.1, 4.1], [34.7, 62.5, 4.0], [30.7, 74.1, 1.8], [39.1, 75.7, 2.2], [50.0, 76.3, 2.2], [60.6, 75.7, 2.2], [69.2, 74.1, 1.9], [65.2, 62.6, 3.8], [75.2, 61.6, 4.3], [84.1, 39.3, 2.9], [50.3, 57.2, 7.5], [49.9, 43.7, 2.4], [50.1, 38.8, 1.5]],
};
// drawn exactly like the char picture (same padding, contain): a box of its own with a transform resampled them softer than the still.
// play() places the finial's pivot and each stone's circle in px once it knows where the picture sits (crownFit).
// order: body, finial, then the shines on top (an opacity animation composites a picture, and anything drawn above it gets composited
// too and lands half a pixel off the still: so nothing still sits above the shines). The shines only ever hold stones of the body.
const crownParts = u => `<img class="sia-cb" alt="" src="${u('body')}"><img class="sia-cf" alt="" src="${u('char')}">` +
  CROWN_PARTS.jewels.map(() => `<img class="sia-j" alt="" src="${u('shine')}">`).join('');
const crownFit = (el, ox, oy, dw, dh) => {
  const f = el.querySelector('.sia-cf'); if (!f) return;
  f.style.clipPath = `polygon(${CROWN_PARTS.finial.map(([x, y]) => `${(ox + x / 100 * dw).toFixed(2)}px ${(oy + y / 100 * dh).toFixed(2)}px`).join(',')})`;
  f.style.transformOrigin = `${(ox + CROWN_PARTS.pivot[0] / 100 * dw).toFixed(1)}px ${(oy + CROWN_PARTS.pivot[1] / 100 * dh).toFixed(1)}px`;
  el.querySelectorAll('.sia-j').forEach((j, i) => { const [x, y, r] = CROWN_PARTS.jewels[i];
    j.style.clipPath = `circle(${((r + 1.5) / 100 * dw).toFixed(1)}px at ${(ox + x / 100 * dw).toFixed(1)}px ${(oy + y / 100 * dh).toFixed(1)}px)`; });
};
const IDLE_FX = {};
IDLE_SYMS.forEach((k, s) => Object.defineProperty(IDLE_FX, s, { enumerable: true, get() {
  const u = n => Assets.urls[`assets/symidle/${k}-${n}.webp`], a = IDLE_ART[k];
  if (!u('tile') || !u('char') || (a.part && !u(a.part)) || (a.top && !u(a.top)) || (a.parts === 'crown' && !['body', 'shine'].every(u))) return undefined;   // not loaded yet: this symbol has no idle this round
  SymIdle.start();
  const steam = k === 'hat' ? '<svg class="sia-s" viewBox="0 0 100 100" aria-hidden="true"><g><circle cx="47" cy="9" r="3.2"/><circle cx="51" cy="5.5" r="2.4"/></g><g><circle cx="56" cy="10" r="2.6"/><circle cx="59" cy="6.6" r="1.9"/></g></svg>' : '';
  return `<i class="sia" data-k="${k}"><img class="sia-t" alt="" src="${u('tile')}"><b class="sia-w"><img class="sia-c" alt="" src="${u('char')}">` +
    (a.part ? `<img class="sia-p" alt="" src="${u(a.part)}">` : '') + (a.parts === 'crown' ? crownParts(u) : '') + (a.glint ? `<i class="sia-g" style="--m:url('${u('char')}')"></i><i class="sia-h" style="--m:url('${u('char')}');--gx:${a.gem[0] * 100}%;--gy:${a.gem[1] * 100}%"></i>` : '') + steam + '</b>' + (a.top ? `<img class="sia-t" alt="" src="${u(a.top)}">` : '') + '</i>';
} }));

// each move: keyframes for the character wrapper (w), the character picture (c), its part (p), the crown's glint (g) and gem (h);
// s = the hat's steam. Every move starts and ends on the rest pose.
const IDLE_MOVES = {
  hat: {   // hops, tips its brim one way and the other, lands with a squash; the teacup rattles on landing and puffs steam
    w: [{ transform: 'none' }, { transform: 'scale(1.03,.95)', offset: .12 }, { transform: 'translateY(-5%) scale(.98,1.03) rotate(-3deg)', offset: .28 }, { transform: 'translateY(-6%) rotate(6deg)', offset: .4 },
      { transform: 'scale(1.04,.95) rotate(-1deg)', offset: .54 }, { transform: 'rotate(1deg)', offset: .64 }, { transform: 'none', offset: .74 }, { transform: 'none' }],
    p: [{ transform: 'none' }, { transform: 'none', offset: .5 }, { transform: 'rotate(-7deg)', offset: .56 }, { transform: 'rotate(6deg)', offset: .62 }, { transform: 'rotate(-4deg)', offset: .68 }, { transform: 'rotate(3deg)', offset: .74 }, { transform: 'rotate(-1.5deg)', offset: .8 }, { transform: 'none', offset: .86 }, { transform: 'none' }],
    s: true,
  },
  cat: {   // fades almost away, grin and eyes stay, drifts a little, comes back
    w: [{ transform: 'none' }, { transform: 'none', offset: .1 }, { transform: 'translateX(3%)', offset: .45 }, { transform: 'translateX(-2%)', offset: .7 }, { transform: 'none', offset: .9 }, { transform: 'none' }],
    c: [{ opacity: 1 }, { opacity: 1, offset: .08 }, { opacity: .2, offset: .3 }, { opacity: .15, offset: .6 }, { opacity: 1, offset: .88 }, { opacity: 1 }],
  },
  crown: {   // the body never moves; the light walks the jewels (j), then the heart finial (f) springs up on its base, bounces and settles
    // no w: any animation on the wrapper (even a do-nothing one) made the browser draw the whole crown half a pixel off the still;
    // play() times the move on a target-less anchor instead
    // f runs from 56% to 96% of the move (fAt). It animates registered custom properties (tu-skin.css: --cfy % up, --cfr deg,
    // --cfx / --cfs scale), never transform or opacity: a transform or opacity animation, even paused or waiting, makes Chrome give the
    // picture a layer of its own, drawn about 0.7 px off the still. On the main thread the finial at rest is the still to the pixel.
    fAt: [.56, .96],
    f: [{ '--cfy': 0, '--cfr': 0, '--cfx': 1, '--cfs': 1 }, { '--cfy': 0, '--cfr': 0, '--cfx': 1.04, '--cfs': .9, offset: .1, easing: 'ease-out' },
      { '--cfy': -3, '--cfr': -3, '--cfx': .97, '--cfs': 1.07, offset: .28, easing: 'ease-in-out' }, { '--cfy': 0, '--cfr': 2, '--cfx': 1.03, '--cfs': .94, offset: .45 },
      { '--cfy': -1.2, '--cfr': -1, '--cfx': .99, '--cfs': 1.03, offset: .6 }, { '--cfy': 0, '--cfr': 0, '--cfx': 1.01, '--cfs': .98, offset: .75 },
      { '--cfy': -.3, '--cfr': 0, '--cfx': 1, '--cfs': 1, offset: .88 }, { '--cfy': 0, '--cfr': 0, '--cfx': 1, '--cfs': 1 }],
    j: CROWN_PARTS.jewels.length,   // one after another (see play)
  },
  caterpillar: {   // rears up and wriggles side to side, settles with a squash (only where his hookah clips cannot play: see CHAR_CLIP_GAP)
    w: [{ transform: 'none' }, { transform: 'scale(.97,1.08) translateY(-2%)', offset: .18 }, { transform: 'scale(.98,1.07) translateY(-2%) skewX(-5deg)', offset: .3 }, { transform: 'scale(.98,1.07) translateY(-2%) skewX(5deg)', offset: .42 },
      { transform: 'scale(.98,1.06) translateY(-2%) skewX(-4deg)', offset: .54 }, { transform: 'scale(.99,1.05) translateY(-1%) skewX(3deg)', offset: .64 }, { transform: 'scale(1.03,.96)', offset: .78 }, { transform: 'none', offset: .88 }, { transform: 'none' }],
  },
  hearts: {   // the stout guard puffs up and thumps down twice: shield and halberd stamp with him
    w: [{ transform: 'none' }, { transform: 'scale(1.03,1.04) translateY(-2.5%)', offset: .14 }, { transform: 'scale(1.06,.93)', offset: .24 }, { transform: 'none', offset: .32 },
      { transform: 'scale(1.03,1.04) translateY(-2.5%)', offset: .44 }, { transform: 'scale(1.06,.93)', offset: .54 }, { transform: 'scale(.99,1.01)', offset: .62 }, { transform: 'none', offset: .7 }, { transform: 'none' }],
  },
  spades: {   // the pikeman snaps up to attention, holds, and stamps the pike down
    w: [{ transform: 'none' }, { transform: 'scale(.96,1.07)', offset: .16 }, { transform: 'scale(.97,1.06)', offset: .46 }, { transform: 'scale(1.04,.95)', offset: .56 }, { transform: 'scale(.99,1.02)', offset: .64 }, { transform: 'none', offset: .72 }, { transform: 'none' }],
  },
  clubs: {   // heaves the mace back, then smashes forward and down
    w: [{ transform: 'none' }, { transform: 'rotate(-6deg) scale(.98,1.04)', offset: .3, easing: 'cubic-bezier(.6,0,.9,.4)' }, { transform: 'rotate(5deg) scale(1.05,.93)', offset: .42 }, { transform: 'rotate(4deg) scale(1.04,.95)', offset: .52 },
      { transform: 'rotate(-1deg)', offset: .64 }, { transform: 'none', offset: .74 }, { transform: 'none' }],
  },
  diamonds: {   // a lunge forward with the rapier, a spring back and a little flourish; the card keeps facing front
    w: [{ transform: 'none' }, { transform: 'translateX(-2%) skewX(4deg)', offset: .14 }, { transform: 'translateX(6%) skewX(-8deg) scale(1.02,.97)', offset: .3 }, { transform: 'translateX(5%) skewX(-7deg) scale(1.02,.97)', offset: .4 },
      { transform: 'translateX(-1%) rotate(-2deg)', offset: .56 }, { transform: 'rotate(2deg)', offset: .66 }, { transform: 'none', offset: .76 }, { transform: 'none' }],
  },
  hole: {   // the tunnel swirls: a slow turn one way with a pull inward, back the other way, settles
    w: [{ transform: 'none' }, { transform: 'rotate(-7deg) scale(1.06)', offset: .35 }, { transform: 'rotate(4deg) scale(1.03)', offset: .7 }, { transform: 'none' }],
  },
};

// ---- The four card guards act (Oz 2026-11-27: "I want all the card guys to have an actual animation, not just a flip and turn").
// Each guard has a few real character clips (Flow, keyed, art/guards-idle in the Time's Up project folder): the character alone,
// 340 px, lying exactly on its char layer; first and last frame ARE that layer. The tile layer under it never moves: the clip
// only takes the character picture's place while it plays. Picked at random, never the same move twice running on one cell,
// and rare (one guard clip every GUARD_GAP across the whole board): lows mostly sit still. Two DIFFERENT guards side by side
// may scuffle: one lunges toward the shared edge (fight-L / fight-R) while the other flinches (fight-hit), each inside its own
// tile, started so the blow lands on the flinch. No clip in this browser yet: the guard keeps its small CSS move, just as rare.
// GUARD_CLIP_META is written by art/guards-idle/tools/pack_guards.py: frames, and the hit / flinch frame of the fight clips (24 fps).
const GUARD_CLIP_META = {"clubs.idle-miss":{"frames":83},"clubs.idle-yawn":{"frames":83},"clubs.idle-spit":{"frames":69},"diamonds.idle-poke":{"frames":82},"diamonds.idle-feather":{"frames":83},"hearts.idle-yawn":{"frames":83},"hearts.idle-polish":{"frames":83},"spades.idle-trip":{"frames":79},"spades.idle-sneeze":{"frames":80},"hearts.fight-L":{"frames":48,"hit":9},"hearts.fight-R":{"frames":65,"hit":14},"hearts.fight-hit":{"frames":70,"flinch":4},"spades.fight-L":{"frames":83,"hit":20},"spades.fight-R":{"frames":72,"hit":17},"spades.fight-hit":{"frames":71,"flinch":2},"clubs.fight-L":{"frames":72,"hit":18},"clubs.fight-R":{"frames":73,"hit":21},"clubs.fight-hit":{"frames":81,"flinch":5},"diamonds.fight-L":{"frames":72,"hit":26},"diamonds.fight-R":{"frames":67,"hit":23},"diamonds.fight-hit":{"frames":69,"flinch":4},"caterpillar.idle-hookah":{"frames":117},"caterpillar.idle-ring":{"frames":72}};
const GUARD_SUITS = ['hearts', 'spades', 'clubs', 'diamonds'];
// A8-UI (polish bar line 6, Oz agreed 2026-11-28: "lows sit still at rest"): the four guards are out of the resting idle pool, clips
// and CSS moves alike; their win clips are not touched. Every path below stays (the acted clips cost 276 credits): set GUARD_IDLE to
// true to bring them back. ?guardidle=1 on local pages turns it on for a test run.
const GUARD_IDLE_ON = false;   // the flag: off
const GUARD_IDLE = GUARD_IDLE_ON || (LOCAL_PAGE && Q.get('guardidle') === '1');
const GUARD_GAP = [14000, 26000], FIGHT_GAP = [28000, 50000], FIGHT_ODDS = .5;   // ms between guard moves anywhere on the board; fights rarer still
// ---- The caterpillar smokes (a6, Oz 2026-11-27: "the worm needs to smoke his square up and pull a hookah out of nowhere for his idle affect").
// Same clip route as the guards (art/cat-idle in the Time's Up project folder): a hookah pops into his hands, he puffs and blows smoke
// that hazes his own panel (the smoke is baked into the clip and cut to the panel inside the frame, so it never leaves his tile), it
// clears, the hookah is gone, rest pose. A second, shorter clip blows smoke rings. Picked at random, never the same twice running on
// one cell, and rare: one caterpillar clip every CHAR_CLIP_GAP across the board; between them he sits still.
const CHAR_CLIP_GAP = { caterpillar: [12000, 22000] };
const GuardClip = {
  have(b) { if (STILLS || !GUARD_CLIP_META[b]) return false; if (SPRITES) return Sprites.have(b); return !!Assets.urls[`assets/anim/${b}.${PACKED ? 'pack.mp4' : 'webm'}`]; },
  moves(k) { return Object.keys(GUARD_CLIP_META).filter(b => b.startsWith(k + '.idle-') && this.have(b)); },
  // a player for one clip: open() resolves once its first frame can be drawn (null: give up, the CSS move plays instead)
  open(b) {
    const m = GUARD_CLIP_META[b], P = { b, m, dur: m.frames / 24 };
    if (SPRITES) {
      const c = Sprites.make(b); if (!c) return Promise.resolve(null);
      Object.assign(P, { c, dur: c.duration, now: () => c.currentTime, ended: () => c.ended, draw: (x, w, h) => c.drawTo(x, w, h), play: () => c.play(), stop: () => { c.pause(); c.release(); Sprites.clips.delete(c); } });
      return Promise.race([c.load(), sleep(2500).then(() => false)]).then(ok => ok ? P : (P.stop(), null));
    }
    const v = document.createElement('video'); Object.assign(v, { muted: true, playsInline: true, preload: 'auto' }); v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
    v.src = Assets.urls[`assets/anim/${b}.${PACKED ? 'pack.mp4' : 'webm'}`];
    Object.assign(P, { v, now: () => v.currentTime, ended: () => v.ended, play: () => { const q = v.play(); if (q) q.catch(() => {}); },
      draw: (x, w, h) => { if (v.readyState < 2) return false; if (PACKED) return Unpack.draw(v, x, w, h); x.clearRect(0, 0, w, h); x.drawImage(v, 0, 0, w, h); return true; },
      stop: () => { v.pause(); v.removeAttribute('src'); v.load(); } });
    return Promise.race([new Promise(res => { if (v.readyState >= 2) res(true); v.addEventListener('loadeddata', () => res(true), { once: true }); v.addEventListener('error', () => res(false), { once: true }); }), sleep(2500).then(() => false)])
      .then(ok => ok ? P : (P.stop(), null));
  },
};
const gapMs = ([a, b]) => (a + Math.random() * (b - a)) * (LOCAL_PAGE && +Q.get('guardgap') > 0 ? +Q.get('guardgap') : 1);   // ?guardgap=0.05 on local pages: test runs

const SymIdle = {
  playing: new Set(), last: '', lastCell: null, timer: 0, next: 0, guardNext: 0, fightNext: 0, charNext: {},
  reduced: () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches),
  max: () => (window.matchMedia && matchMedia('(pointer:coarse)').matches) || innerWidth < 760 ? 1 : 2,   // a phone keeps one going at a time
  // the game is waiting for a spin and nothing else is on screen
  calm() {
    const d = document.documentElement, b = document.body;
    return !RM && !this.reduced() && !document.hidden && !b.classList.contains('busy') && !d.classList.contains('moment') && !busy
      && !document.querySelector('.modal.on, #boardOverlay.on, #moment.on, .cell.hit') && !Clips.runs.size;
  },
  start() { if (!this.timer) this.timer = setTimeout(() => this.tick(), 600); if (!this.obs) this.watch(); },
  // an overlay taken away mid-move (a spin starts) gives its still back at once, before the next paint
  watch() {
    const host = document.getElementById('cells'); if (!host) return;
    this.obs = new MutationObserver(() => { for (const p of [...this.playing]) if (!p.el.isConnected) this.done(p); });
    this.obs.observe(host, { childList: true, subtree: true });
  },
  tick() {
    this.timer = setTimeout(() => this.tick(), 450 + Math.random() * 500);
    const now = performance.now(), all = [...document.querySelectorAll('#cells .ifx > .sia')];
    for (const el of all) if (!el._seen) { el._seen = now; this.fit(el); }
    if (!all.length || this.playing.size >= this.max() || now < this.next) return;
    if (!this.calm()) { this.next = now + 1800; return; }   // a win or a card: the board must be calm for a while before anyone moves
    // only a while after the board came to rest (the overlays are made when the round ends), never the same cell twice running
    // a guard only when the board-wide guard gap has run out (the lows mostly sit still)
    const ok = all.filter(el => now - el._seen > 1800 && ![...this.playing].some(p => p.el === el) && el.parentNode !== this.lastCell && this.still(el)
      && (!GUARD_SUITS.includes(el.dataset.k) || (GUARD_IDLE && now >= this.guardNext)) && (!CHAR_CLIP_GAP[el.dataset.k] || now >= (this.charNext[el.dataset.k] || 0)));
    if (!ok.length) return;
    const fresh = ok.filter(el => el.dataset.k !== this.last), from = fresh.length ? fresh : ok;
    const pick = from[Math.floor(Math.random() * from.length)];
    if (GUARD_SUITS.includes(pick.dataset.k)) {
      this.guardNext = now + gapMs(GUARD_GAP);
      const foe = now >= this.fightNext && !this.playing.size && Math.random() < FIGHT_ODDS ? this.foe(pick) : null;
      if (foe) { this.fightNext = now + gapMs(FIGHT_GAP); this.fight(pick, foe); } else this.play(pick);
    } else {
      if (CHAR_CLIP_GAP[pick.dataset.k]) this.charNext[pick.dataset.k] = now + gapMs(CHAR_CLIP_GAP[pick.dataset.k]);
      this.play(pick);
    }
    this.next = now + 900 + Math.random() * 1700;   // the next one starts a little later, so they never all go at once
  },
  // the resting still under an overlay, if it may idle (not shaded, not under a watch, not winning)
  still(el) {
    const cell = el.parentNode && el.parentNode.parentNode, i = Board.cells.indexOf(cell); if (i < 0) return null;
    const reel = Board.reels[Math.floor(i / H)], im = reel && reel.items[i % H];
    if (!im || ['s-shade', 's-hit', 's-wig', 'clipping', 'under-bk'].some(c => im.classList.contains(c))) return null;
    return im;
  },
  // the overlay box is laid exactly over the still's own box (the cells and the strip pictures are not the same boxes on every layout);
  // the pictures inside it are drawn like the still (same padding, contain, rounded corners)
  fit(el, im) {
    const f = el.parentNode; f.style.cssText += ';transform:none;aspect-ratio:auto;left:0;top:0;width:100%;height:100%';
    if (!im) return;
    const c = f.parentNode.getBoundingClientRect(), r = im.getBoundingClientRect();
    if (!r.width || !c.width) return;
    // v18 polish bar line 5: the box is the still's own layout box to the 1/64 px, never rounded. Rounding it to whole device pixels
    // made it up to half a pixel wider or taller than the still (181 x 162 over 181.05 x 161.56 on a 1920 laptop), so the tile picture
    // inside was scaled and placed a little differently and its gold rim shimmered while an idle played. Laid out on the very same
    // fractional box, the browser snaps both pictures to the same device pixels at every size and DPR, so the swap is pixel exact.
    const px = v => v + 'px';
    f.style.left = px(r.left - c.left); f.style.top = px(r.top - c.top); f.style.width = px(r.width); f.style.height = px(r.height);
    el.style.setProperty('--sr', getComputedStyle(im).borderTopLeftRadius);   // b2: the still's own corner, so the tile's corners never change when the layers swap in
  },
  // a guard's horizontal neighbour that is a different guard, resting and free, with the fight clips for both
  foe(el) {
    const cell = el.parentNode && el.parentNode.parentNode, i = Board.cells.indexOf(cell); if (i < 0) return null;
    const r = Math.floor(i / H), h = i % H, k = el.dataset.k, out = [];
    for (const rr of [r - 1, r + 1]) {
      const c = rr >= 0 && rr < R && Board.cells[rr * H + h], o = c && c.querySelector('.ifx > .sia'); if (!o) continue;
      const k2 = o.dataset.k; if (!GUARD_SUITS.includes(k2) || k2 === k || !this.still(o) || [...this.playing].some(p => p.el === o)) continue;
      if (this.pairOk(el, o) || this.pairOk(o, el)) out.push(o);
    }
    return out.length ? out[Math.floor(Math.random() * out.length)] : null;
  },
  side(a, b) { const i = Board.cells.indexOf(a.parentNode.parentNode), j = Board.cells.indexOf(b.parentNode.parentNode); return Math.sign(Math.floor(j / H) - Math.floor(i / H)); },   // +1: b is to the right of a
  pairOk(att, def) { return GuardClip.have(`${att.dataset.k}.fight-${this.side(att, def) > 0 ? 'R' : 'L'}`) && GuardClip.have(`${def.dataset.k}.fight-hit`); },
  // a scuffle across the shared edge: one lunges at the other (each stays inside its own tile), the other flinches as the blow lands
  fight(a, b, first) {
    let att = first || (Math.random() < .5 ? a : b), def = att === a ? b : a;
    if (!this.pairOk(att, def)) [att, def] = [def, att];
    if (!this.pairOk(att, def)) return this.play(a);
    const ba = `${att.dataset.k}.fight-${this.side(att, def) > 0 ? 'R' : 'L'}`, bd = `${def.dataset.k}.fight-hit`;
    const ha = GUARD_CLIP_META[ba].hit / 24, fd = GUARD_CLIP_META[bd].flinch / 24, t0 = Math.max(ha, fd);
    trace('guardFight', { a: ba, d: bd });
    return this.clips([{ el: att, b: ba, delay: (t0 - ha) * 1000, mark: GUARD_CLIP_META[ba].hit }, { el: def, b: bd, delay: (t0 - fd) * 1000, mark: GUARD_CLIP_META[bd].flinch }], true);
  },
  // play guard clips (one idle, or a fight pair started together); false when a clip cannot play here
  async clips(list, fight) {
    const ps = [];
    for (const o of list) { const im = this.still(o.el); if (!im) { ps.forEach(p => this.done(p)); return false; } const p = { el: o.el, im, anims: [], b: o.b, o }; ps.push(p); this.playing.add(p); }
    this.last = list[0].el.dataset.k; this.lastCell = list[0].el.parentNode;
    const players = await Promise.all(ps.map(p => GuardClip.open(p.b)));
    if (players.some(x => !x) || ps.some(p => !this.playing.has(p) || !p.el.isConnected) || (!this.calm() && !this.forced)) {
      players.forEach(x => x && x.stop()); ps.forEach(p => this.done(p));
      if (!fight && players.every(x => !x) && list[0].el.isConnected) this.play(list[0].el, true);   // no clip after all: the small CSS move
      return false;
    }
    const t0 = performance.now();
    ps.forEach((p, j) => {
      const el = p.el, P = p.clip = players[j], w = el.querySelector('.sia-w'), ch = el.querySelector('.sia-c');
      el.parentNode.parentNode._guardLast = p.b;
      this.fit(el, p.im);
      { const r = el.getBoundingClientRect(), sp = getComputedStyle(p.im).paddingTop; el.style.setProperty('--sp', parseFloat(sp) ? sp : (r.width * .035) + 'px'); }   // v18 line 5: the still's exact padding, not rounded   // the still's own padding (a low sits smaller in its cell), like the CSS moves
      const cv = document.createElement('canvas'); cv.className = 'sia-v'; cv.width = ch.naturalWidth || 340; cv.height = ch.naturalHeight || 340;   // the char picture's own size: the clip is drawn just like it
      const cs = getComputedStyle(ch); cv.style.cssText = `position:absolute;inset:0;width:100%;height:100%;box-sizing:border-box;padding:${cs.paddingTop};border-radius:${cs.borderTopLeftRadius};object-fit:${cs.objectFit || 'contain'};display:block;max-width:none`;
      // b2 (polish bar line 5): a clip with a panel mask (the caterpillar) is drawn through it, so its rim stays the still's own pixels
      const mk = Assets.urls[`assets/symidle/${el.dataset.k}-mask.webp`];
      if (mk) cv.style.cssText += `;-webkit-mask:url('${mk}') center/contain no-repeat content-box;mask:url('${mk}') center/contain no-repeat content-box`;
      w.appendChild(cv); p.cv = cv; p.x = cv.getContext('2d');
      el.classList.add('on'); p.im.classList.add('sia-hide');
      trace('symIdle', { k: el.dataset.k, clip: p.b, cell: Board.cells.indexOf(el.parentNode.parentNode) });
      p.timer = setTimeout(() => { if (!this.playing.has(p)) return; p.started = performance.now(); P.play(); trace('guardStart', { b: p.b, at: Math.round(p.started - t0) }); }, p.o.delay || 0);
      const loop = () => {
        if (!this.playing.has(p)) return;
        if (p.started && P.draw(p.x, cv.width, cv.height)) {
          if (!p.live) { p.live = true; ch.style.visibility = 'hidden'; }   // the clip's first frame is the char layer itself: a hard cut nobody sees
          if (p.o.mark != null && !p.marked && P.now() * 24 >= p.o.mark) { p.marked = true; trace('guardMark', { b: p.b, t: Math.round(performance.now()), frame: +(P.now() * 24).toFixed(1) }); }
        }
        if (p.started && (P.ended() || P.now() >= P.dur - .001 || performance.now() - p.started > P.dur * 1000 + 1500)) { this.done(p); return; }
        p.raf = requestAnimationFrame(loop);
      };
      p.raf = requestAnimationFrame(loop);
    });
    return true;
  },
  // a guard (or the caterpillar): one of its clips at random, never the move this cell played last
  playGuard(el, move) {
    const k = el.dataset.k, all = GuardClip.moves(k); if (!all.length) return null;
    const last = el.parentNode.parentNode._guardLast, from = move ? [`${k}.idle-${move}`] : all.filter(b => b !== last);
    const list = from.length ? from : all;
    return this.clips([{ el, b: list[Math.floor(Math.random() * list.length)] }]);
  },
  async play(el, css) {
    if (!css && GuardClip.moves(el.dataset.k).length) return this.playGuard(el);   // a guard or the caterpillar with its clips in
    const k = el.dataset.k, im = this.still(el), m = IDLE_MOVES[k]; if (!im || !m) return;
    const p = { el, im, anims: [] }; this.playing.add(p); this.last = k; this.lastCell = el.parentNode;
    await Promise.all([...el.querySelectorAll('img')].map(i => (i.decode ? i.decode().catch(() => {}) : 0)));
    if (!el.isConnected || !this.calm()) { this.done(p); return; }
    this.fit(el, im);
    const a = IDLE_ART[k], w = el.querySelector('.sia-w'), ch = el.querySelector('.sia-c');
    // the pivot in px inside the cell: the still is drawn contain inside the padded box
    // the pictures take the still's own padding (a low sits smaller in its cell than a premium: tier look, A4)
    // b2: the overlay is shown before it is measured (.sia is display:none until .on, so every pivot came out of a 0 x 0 box)
    el.classList.add('on'); im.classList.add('sia-hide');
    const r = el.getBoundingClientRect(), pad = parseFloat(getComputedStyle(im).paddingTop) || r.width * .035, bw = r.width - 2 * pad, bh = r.height - 2 * pad;
    el.style.setProperty('--sp', pad + 'px');   // v18 line 5: the still's exact padding (6.328 px, not 6.33), so the pictures sit where the still's do
    const ar = (ch.naturalWidth || 1) / (ch.naturalHeight || 1), dw = Math.min(bw, bh * ar), dh = dw / ar;
    w.style.transformOrigin = `${(pad + (bw - dw) / 2 + a.fx * dw).toFixed(1)}px ${(pad + (bh - dh) / 2 + a.fy * dh).toFixed(1)}px`;
    if (a.parts === 'crown') crownFit(el, pad + (bw - dw) / 2, pad + (bh - dh) / 2, dw, dh);
    trace('symIdle', { k });
    const o = { duration: a.ms, easing: 'ease-in-out', fill: 'both' }, go = (sel, kf) => { const e = el.querySelector(sel); if (e && kf) p.anims.push(e.animate(kf, o)); };
    if (!m.w) { const t = new Animation(new KeyframeEffect(null, [], o), document.timeline); t.play(); p.anims.push(t); }   // the crown: a timeline anchor that draws nothing
    go('.sia-w', m.w); go('.sia-c', m.c); go('.sia-p', m.p); go('.sia-g', m.g); go('.sia-h', m.h); if (m.f) { const e = el.querySelector('.sia-cf'); if (e) p.anims.push(e.animate(m.f, { duration: a.ms * (m.fAt[1] - m.fAt[0]), delay: a.ms * m.fAt[0], easing: 'linear', fill: 'none' })); }
    if (m.j) el.querySelectorAll('.sia-j').forEach((e, j) => { const t = .04 + j * (.48 / m.j);   // the light walks the stones in the first half, the finial springs after it
      p.anims.push(e.animate([{ '--jo': 0 }, { '--jo': 0, offset: t }, { '--jo': 1, offset: t + .05, easing: 'ease-out' }, { '--jo': 0, offset: Math.min(.98, t + .16) }, { '--jo': 0 }], o)); });   // --jo, not opacity (see f)
    if (m.s) el.querySelectorAll('.sia-s g').forEach((g, j) => p.anims.push(g.animate([{ transform: 'translateY(0)', opacity: 0 }, { opacity: 0, offset: .52 + j * .06 }, { opacity: .9, offset: .64 + j * .06 }, { transform: 'translateY(-9%)', opacity: 0 }], o)));
    p.anims[0].finished.then(() => this.done(p), () => this.done(p));
  },
  done(p) {
    if (!this.playing.has(p)) return; this.playing.delete(p);
    p.anims.forEach(x => { try { x.cancel(); } catch (e) { /* gone */ } });
    if (p.o) {   // a guard clip: the char layer comes back first, then the clip goes (both are the rest pose)
      clearTimeout(p.timer); cancelAnimationFrame(p.raf); const ch = p.el.querySelector('.sia-c'); if (ch) ch.style.visibility = '';
      if (p.cv) p.cv.remove(); if (p.clip) p.clip.stop();
      if ([...this.playing].some(q => q.el === p.el)) return;
    }
    p.el.classList.remove('on'); p.im.classList.remove('sia-hide');
  },
};
// the layers load in the background after the first screen: once they are all in, a waiting board gets its overlays (once)
(function bootIdle() {
  const ready = () => IDLE_SYMS.every(k => Assets.urls[`assets/symidle/${k}-char.webp`]) && typeof Board !== 'undefined' && Board.reels && Board.reels.length;
  const t = setInterval(() => {
    if (!ready()) return;
    clearInterval(t);
    if (!document.querySelector('#cells .ifx > .sia') && !document.body.classList.contains('busy') && !busy) Board.idleFx(true);
  }, 1000);
})();
SymIdle.GC = GuardClip; SymIdle.META = GUARD_CLIP_META;   // for the QA probes (stake/qa/tu-guards.js)

// ---- 62-frame.js
// Time's Up: the board frame is painted stone art (assets/ui/frame.webp), no drawn checker band
const FrameChecks = { draw() {} };

// ---- 63-layout.js
// Time's Up layout (port of the approved one-screen layout, GATE 4, build/one-screen/game.js): picked by aspect, not by device.
//   aspect >= 1.2  landscape: the Rabbit beside the board; BALANCE, WIN and BET as bare text along the bottom edge; the bonus
//                  group (bonus slab, info, sound) bottom left and the spin group (spin, turbo, autoplay) bottom right
//   0.7 to 1.2     tall: the same, the board usually above the two groups
//   < 0.7          portrait: the board full width, the Rabbit perched on the frame's top-left corner, under the board a text row
//                  (BALANCE, BET) and the two groups with WIN between them
// (Void-style HUD, 2026-11-26: no bar, no plates; menu, rules and settings live in the info panel.)
// Every piece is placed in screen pixels (fixed position, set inline here); the background always covers the window.
// Where the Rabbit can draw, over every frame of every clip and pose (tools/rabbit-reach.py): 100 rows of his clip canvas, each the
// [left, right] it reaches, in hundredths of the canvas width. The logo is kept out of it (round 4: the jump's ears covered the logo).
const RABBIT_REACH = [[0,0],[30,34],[29,35],[29,36],[29,37],[29,38],[30,40],[18,41],[17,42],[17,42],[17,50],[17,50],[18,50],[18,51],[19,51],[19,51],[20,51],[21,51],[21,53],[22,61],[23,63],[23,64],[23,65],[23,65],[23,65],[24,67],[24,73],[24,74],[24,75],[25,75],[26,75],[26,75],[25,75],[24,75],[24,75],[25,96],[25,98],[25,99],[22,99],[21,100],[21,100],[21,100],[21,100],[21,100],[22,99],[20,99],[20,98],[20,96],[20,88],[20,88],[20,89],[20,89],[21,89],[21,89],[21,88],[21,88],[13,87],[10,86],[8,83],[5,83],[5,82],[6,82],[8,81],[11,75],[18,76],[10,76],[8,83],[7,83],[6,83],[5,83],[4,82],[2,82],[1,82],[1,81],[3,81],[24,80],[24,79],[25,77],[27,76],[27,83],[28,84],[28,84],[29,84],[29,84],[30,84],[29,84],[28,83],[27,82],[27,66],[27,64],[27,51],[27,52],[35,52],[36,52],[37,51],[40,52],[41,52],[45,50],[45,49],[0,0]];
// a15 (overlap check 2026-11-30, his idle ear 4 px past the window at 390x844 and his watch over the pillar at 1200x675): the reach of
// every clip except the throw/multi watch swing (measured from the webm alpha, tools: scratchpad env2.py), per row of the canvas
const RABBIT_REACH_R = [0,0.336,0.345,0.353,0.364,0.377,0.388,0.401,0.406,0.412,0.415,0.418,0.424,0.436,0.451,0.485,0.492,0.507,0.530,0.542,0.557,0.559,0.557,0.555,0.555,0.572,0.579,0.574,0.561,0.571,0.583,0.584,0.583,0.569,0.584,0.590,0.596,0.602,0.605,0.605,0.655,0.656,0.662,0.665,0.667,0.667,0.668,0.672,0.672,0.668,0.684,0.689,0.699,0.711,0.716,0.721,0.725,0.725,0.727,0.725,0.725,0.725,0.727,0.727,0.727,0.727,0.725,0.723,0.718,0.711,0.706,0.692,0.660,0.627,0.525,0.549,0.554,0.554,0.554,0.554,0.554,0.562,0.574,0.584,0.590,0.593,0.593,0.588,0.557,0.377,0.374,0.365,0,0,0,0,0,0,0,0];
const RABBIT_REACH_L = [1,0.311,0.303,0.303,0.303,0.304,0.306,0.186,0.181,0.181,0.183,0.184,0.189,0.193,0.200,0.205,0.212,0.219,0.227,0.232,0.237,0.244,0.251,0.258,0.246,0.246,0.249,0.253,0.251,0.246,0.246,0.243,0.246,0.255,0.251,0.248,0.249,0.287,0.287,0.277,0.261,0.260,0.248,0.241,0.229,0.227,0.220,0.219,0.219,0.220,0.215,0.215,0.219,0.217,0.217,0.219,0.220,0.208,0.210,0.212,0.203,0.196,0.195,0.195,0.196,0.200,0.200,0.207,0.217,0.237,0.267,0.272,0.277,0.285,0.289,0.289,0.291,0.289,0.285,0.287,0.289,0.292,0.297,0.303,0.308,0.297,0.289,0.282,0.279,0.279,0.280,0.294,1,1,1,1,1,1,1,1];
const REACH_TOP = RABBIT_REACH.findIndex(([a, b]) => b > a) / 100;   // the highest row any clip draws in, share of the canvas
// A9-HUD (2026-11-28): the HUD is the two-cluster layout (hudVariant 'f', Oz's pick of direction: The Foundry as the reference);
// ?hud=a|b|c shows the three earlier options, ?hud=void the Void-style HUD of round 4 (the code below that hudVariant replaces)
const HV = (() => { const v = String((typeof Q !== 'undefined' && Q.get('hud')) || '').toLowerCase(); return v === 'void' ? '' : /^[abcf]$/.test(v) ? v : 'f'; })();
if (HV) document.documentElement.dataset.hud = HV;
// v19 (polish bar line 21, volatility you can see): a Carved Slab plaque under the logo on the play screen, "Win up to 33,333x", the
// number from the math (GAME.maxWin), and on a big plaque a second row with the top watch (the largest GAME.tiers value, x250). The
// numbers are the drawn numerals. Layout places it (or hides it where it has no clear room); it sits in the backdrop layer like the logo.
const MaxPlate = {
  key: '', wait: 0,
  ready() {
    if (typeof GAME === 'undefined' || !GAME || !(+GAME.maxWin > 0)) { if (!this.wait) this.wait = setTimeout(() => { this.wait = 0; Layout.apply(); }, 400); return false; }
    return true;
  },
  top() { const v = [].concat(...Object.values(GAME.tiers || {})).map(Number).filter(n => n > 1); return v.length ? Math.max(...v) : 0; },
  el() {
    let e = $('maxPlate'); if (e) return e;
    e = el('div', '', ''); e.id = 'maxPlate'; e.setAttribute('role', 'note'); e.hidden = true;
    const lg = $('sideLogo'); if (lg && lg.parentNode) lg.parentNode.insertBefore(e, lg.nextSibling); else document.body.appendChild(e);
    return e;
  },
  place(r) {
    const e = this.el(); if (!r) { e.hidden = true; return; }
    const two = r[3] >= 56, top = this.top(), key = `${GAME.maxWin}|${two ? top : ''}`;
    if (key !== this.key) { this.key = key;
      e.innerHTML = `<span class="mp-row"><span class="mp-l">Win up to</span> <b class="mp-n">${esc(fmtPlain(GAME.maxWin) + 'x')}</b></span>` +
        (two && top ? `<span class="mp-row mp-2"><span class="mp-l">Watches up to</span> <b class="mp-n">${esc('x' + fmtPlain(top))}</b></span>` : '');
      this.paint(); }
    e.classList.toggle('two', two); e.hidden = false;
    e.style.cssText = `left:${r[0].toFixed(1)}px;top:${r[1].toFixed(1)}px;width:${r[2].toFixed(1)}px;height:${r[3].toFixed(1)}px;--mp:${r[3].toFixed(1)}px`;
    this.r = r; this.fit();
  },
  // the words always sit inside the plate with a margin: a long number on a narrow plate sets them a little smaller
  fit() {
    const e = $('maxPlate'), r = this.r; if (!e || e.hidden || !r) return;
    e.style.removeProperty('--mpk');
    const wide = Math.max(0, ...[...e.children].map(c => c.offsetWidth)), room = r[2] - 6 - r[3] * .5;
    if (wide > room) e.style.setProperty('--mpk', (room / wide).toFixed(3));
  },
  // the drawn numerals once their sheet is in (the display font stands in until then)
  paint(k = 0) {
    if (typeof Numerals === 'undefined') return;
    if (Numerals.ok) { document.querySelectorAll('#maxPlate .mp-n').forEach(n => Numerals.paint(n)); this.fit(); return; }
    if (k < 60) setTimeout(() => this.paint(k + 1), 250);
  },
};
const Layout = (() => {
  const D = LAYOUT_DATA, IM = D.images, RP = D.rabbitProfile, OPEN = D.frameOpening;
  const FRW = IM.frame[0], FRH = IM.frame[1], FR = FRW / FRH, SIDE = OPEN[0] / FRW, TOPB = OPEN[1] / FRH;
  const RW = IM.rabbit[0], RH = IM.rabbit[1], SOLE = D.rabbitSoleY / RH;
  const FIG = SOLE - RP.right.findIndex(v => v > 0) / 100;   // his figure, share of the canvas height (the clip canvas has headroom)
  const FACE = 0.245, MIN_Q = 0.87, leftMost = Math.min(...RP.left, ...RABBIT_REACH_L);
  const OPB = (OPEN[1] + OPEN[3]) / FRH, CELLW = OPEN[2] / 5 / FRW;
  const asp = n => IM[n][0] / IM[n][1];
  const reachOf = (f0, f1) => { const a = Math.max(0, Math.floor(f0 * 100)), b = Math.min(100, Math.ceil(f1 * 100)); let r = 0; for (let i = a; i < b; i++) r = Math.max(r, RP.right[i], RABBIT_REACH_R[i] - SWING); return r; };
  function rabbitBox(fig, sy, left) { const rh = fig / FIG, sc = rh / RH, tw = RW * sc, tx = left - leftMost * tw; return { rh, fig, sc, tw, tx, top: sy - SOLE * rh, sy }; }
  const reachIn = (r, y0, y1) => { const f0 = (y0 - r.top) / r.rh, f1 = (y1 - r.top) / r.rh; return f1 <= 0 || f0 >= 1 ? -1e9 : r.tx + (reachOf(f0, f1) + SWING) * r.tw; };
  // a13 (overlap check, Oz 2026-11-29 "nothing can overlap anything"): the profile is his rest pose; his pocket watch swings up to
  // about 7% of the clip's width further right in his idle and throw clips, so that much is kept clear of the frame too
  const SWING = 0.12;
  // a13: he used to reach over 60% of the left pillar up top and half a cell into the reels lower down; now his whole reach (watch
  // included) ends left of the frame's drawn stone (its picture starts 10 px in from its left edge)
  const FRAME_IN = 10 / FRW;
  const minFrameX = (r, fy, fw, fh) => reachIn(r, fy, fy + fh) - FRAME_IN * fw;
  const px = v => v.toFixed(1) + 'px';
  // a7 (Oz: "make sure we support super widescreens"): the game is laid out in a stage no wider than MAXAR x its height, centred;
  // OX is that stage's left edge on screen. The forest background still covers the whole window.
  const MAXAR = 2.1; let OX = 0;
  // a7 (Oz, phone: "the symbols are very small ... times up thing is also super tiny"): portrait Petrik a step smaller (was 1.05 of the
  // board's height) so the logo beside him can be drawn bigger
  // and the stone frame drawn 12% taller there, so a cell is about square (the width-bound board left its symbols height-bound)
  const PH_RABBIT = 0.56, PH_TALL = 1.12;
  function box(id, x, y, w, h) { const e = $(id); if (!e) return; const s = e.style; s.position = 'fixed'; s.left = px(x + OX); s.top = px(y); s.width = px(w); s.height = px(h); s.margin = '0'; s.transform = ''; e.dataset.laid = '1'; }
  // centre (cx, cy), height h, width from the art's shape
  const put = (id, art, cx, cy, h) => { const w = h * asp(art); box(id, cx - w / 2, cy - h / 2, w, h); };
  const buyOn = () => { const b = $('btnBuy'); return b && !b.hidden; };
  // ---- the Void-style HUD (2026-11-26): bare text and two corner groups, no bar ----
  // BALANCE, BET and WIN are a small accent label over a big white number with no plate. The bonus group (bonus slab, info, sound)
  // sits bottom left, the spin group (spin slab, turbo, autoplay) bottom right; menu, rules and settings live in the info panel.
  const sq = (id, cx, cy, s) => box(id, cx - s / 2, cy - s / 2, s, s);
  // the text blocks: (x, top, width) in screen pixels; L label px, N number px, set on :root for the CSS
  function texts(o) {
    const { L, N, top, bal, win, bet } = o, tH = textH(L, N), a = Math.round(N * 1.1), g = Math.max(3, Math.round(N * 0.18));
    box('balTicket', bal[0], top, bal[1], tH);
    if (win) box('winTicket', win[0], top + (o.winDy || 0), win[1], tH);
    // bet: [down] number [up], the arrows level with the number
    const gw = bet[1], gx = bet[0], ny = top + L * 1.2 + N * 0.55;
    box('betTicket', gx, top, gw, tH);
    sq('betDown', gx + a / 2, ny, a); sq('betUp', gx + gw - a / 2, ny, a);
    const bb = document.querySelector('#betTicket .betbox'); if (bb) { bb.style.left = px(a + g); bb.style.right = px(a + g); }
    const rs = document.documentElement.style; rs.setProperty('--hl', px(L)); rs.setProperty('--hn', px(N));
  }
  const textH = (L, N) => Math.ceil(L * 1.2 + N * 1.15);
  // ==== A9-HUD (2026-11-28, player feedback via Oz: "UI is ugly", "stuff just doesn't seem placed right", the HUD and buttons) ====
  // Three HUD options behind ?hud=a|b|c; no param keeps the Void-style HUD above. The Features menu itself is unchanged.
  //   a  carved HUD bar: one Carved Slab bar along the bottom, the numbers in inset wells, the buttons seated in it, Spin raised on
  //      a stone crown at its right end
  //   b  controls by the board: Spin on the board's right side with turbo/autoplay over it and the bet arrows under it, the Features
  //      stone with info/sound under Petrik's feet, a row of small plates under the board (balance, WIN centred, bet)
  //   c  refined minimal: no bar; one row under the board on one centre line, its ends on the board's edges, two button sizes,
  //      dark glass plates behind the numbers
  // Every rect is in stage pixels (box() adds the stage offset). Decorations (the bar, wells, crown) are divs in #a9hud, under the HUD.
  const decoUsed = new Set();
  function deco(name, x, y, w, h) {
    let host = $('a9hud');
    if (!host) { host = document.createElement('div'); host.id = 'a9hud'; host.setAttribute('aria-hidden', 'true'); const hud = $('hud'); (hud ? hud.parentNode : document.body).insertBefore(host, hud || null); }
    let e = host.querySelector('.a9-' + name);
    if (!e) { e = document.createElement('div'); e.className = 'a9d a9-' + name; host.appendChild(e); }
    e.style.cssText = `left:${px(x + OX)};top:${px(y)};width:${px(w)};height:${px(h)}`; e.hidden = false; decoUsed.add(name);
  }
  function decoEnd() { const host = $('a9hud'); if (host) host.querySelectorAll('.a9d').forEach(e => { const n = e.className.split(' ')[1].slice(3); if (!decoUsed.has(n)) e.hidden = true; }); decoUsed.clear(); }
  // the three numbers on plates: each ticket is its plate rect; bet: [x, y, w, h] plus the room kept for arrows inside it (bin px each side)
  function plates(L, N, bal, win, bet, bin) {
    box('balTicket', ...bal); box('winTicket', ...win); box('betTicket', ...bet);
    const bb = document.querySelector('#betTicket .betbox'); if (bb) { bb.style.left = px(bin || 0); bb.style.right = px(bin || 0); }
    const rs = document.documentElement.style; rs.setProperty('--hl', px(L)); rs.setProperty('--hn', px(N));
  }
  // the biggest centred board in one of the regions [bottom, xMin, xMax] (top m) leaving Petrik standing on line sy; the board sits
  // down on its region's bottom (the HUD keeps one gap to it) as far as Petrik allows
  function boardIn(Wd, Hd, m, sy, regions, topIn) {
    const deskLogo = Wd >= 1100 && Hd >= 560 ? (() => { const w = Math.round(Math.min(Wd * 0.17, Hd * 0.29)); return [w, Math.round(w * 837 / 1024)]; })() : null;
    const qMax = deskLogo ? 0.9 : 1.1, qMin = deskLogo ? 0.5 : 0.72, top = topIn || m;
    // a13: first a pass that keeps Petrik within 0.2 of his full size (the board gives up a little instead), then the old full range
    // v21: every pass first asks for the centred spot only (Petrik may shrink to qMin for it); the old bottom/top spots come last
    const fit = g => fitQ(g, Math.max(qMin, qMax - 0.2), 0.75, true) || fitQ(g, qMin, 0.4, true) || fitQ(g, Math.max(qMin, qMax - 0.2), 0.75) || fitQ(g, qMin, 0);
    const fitQ = ([bottom, xMin, xMax], qLo, fhLo, centredOnly) => {
      if (deskLogo) xMin = Math.max(xMin, m + deskLogo[0] + m);
      const fhMax = Math.min(bottom - top, (xMax - xMin) / FR);
      for (let fh = Math.floor(fhMax); fh > Math.max(30, fhMax * fhLo); fh -= 1) {
        const fw = fh * FR;
        for (let q = qMax; q >= qLo - 1e-6; q -= 0.02) {
          const r = rabbitBox(q * fh, sy, m); if (r.top < m * 0.5) continue;
          if (deskLogo && r.top + REACH_TOP * r.rh < m + deskLogo[1] + m * 0.5) continue;
          // a13: tried where the board will finally sit (down on its region's bottom) before the top: Petrik's whole reach must clear it there
          // v21: the centred spot first (reels centred on every slot, Oz 2026-12-09), then the region's bottom, then the top
          const fyC = Math.min(Math.max(top, (Hd - fh) / 2), bottom - fh);
          if (centredOnly && Math.abs(fyC + fh / 2 - Hd / 2) > Hd * 0.01) continue;
          for (const fy of centredOnly ? [fyC] : [fyC, Math.max(top, bottom - fh), top]) {
            const fx = Math.max(minFrameX(r, fy, fw, fh), xMin, (Wd - fw) / 2);
            if (centredOnly && fx + fw / 2 - Wd / 2 > Wd * 0.01) continue;   // v21: centred across too, or Petrik shrinks / the board steps down
            if (fx + fw <= xMax + 0.5) return { fx, fy, fh, fw, r, bottom, xMin, xMax };
          }
        }
      }
      return null;
    };
    let best = null; for (const g of regions) { const f = fit(g); if (f && (!best || f.fh > best.fh)) best = f; }
    if (!best) { const g = regions[0], fh = Math.max(40, (g[0] - top) * 0.6); best = { fh, fw: fh * FR, fx: (Wd - fh * FR) / 2, r: rabbitBox(fh * 0.6, sy, m), bottom: g[0], xMin: g[1], xMax: g[2] }; }
    let Fx = best.fx, Fw = best.fw, Fh = best.fh, Fy = best.fy != null ? best.fy : top, centred = false;
    for (let k = 1; k >= 0.88 - 1e-6; k -= 0.004) {
      const fw = best.fw * k, fh = best.fh * k, fx = (Wd - fw) / 2;
      if (fx >= best.xMin - 0.5 && fx + fw <= best.xMax + 0.5 && fx >= minFrameX(best.r, Fy, fw, fh) - 0.5) { Fx = fx; Fw = fw; Fh = fh; centred = true; break; }
    }
    if (!centred) Fx += Math.max(0, Math.min((Wd - Fw) / 2 - Fx, best.xMax - (Fx + Fw)));
    // v21 (Oz: "why is the slot not centered on the screen and its lower"): the board's centre goes on the window's centre, kept inside
    // its region (top .. bottom) and clear of Petrik's reach; it used to be pushed down onto the HUD line, 15% low at 1920x1080
    { const want = Math.min(Math.max(top, (Hd - Fh) / 2), best.bottom - Fh);
      let pick = null; for (let d = 0; d <= Hd && pick == null; d += 1) for (const y of [want - d, want + d]) {
        if (y < top - 0.5 || y + Fh > best.bottom + 0.5) continue; if (minFrameX(best.r, y, Fw, Fh) <= Fx + 0.5) { pick = y; break; } }
      if (pick != null) Fy = pick; }
    return { Fx, Fy, Fw, Fh, Rb: best.r };
  }
  // portrait: the board full width, Petrik perched on its top-left corner, the HUD (hudH tall) under it; returns the board and Petrik
  function boardPortrait(Wd, Hd, m, hudH, gap, topPad = 0) {
    let fw = Wd - 2 * Math.max(2, m * 0.25), rh, sink, fh;
    for (;;) { fh = fw / FR * PH_TALL; sink = TOPB * fh * 0.45;
      // v20: rh is his figure's height (rabbitBox takes the figure, not the clip canvas), so the room above the board is rh itself;
      // it was rh * SOLE, which let his ears run off the top on short phones (390x540) and iPad portrait
      // v21: sized so the board can sit centred: the HUD fits in the half below it, Petrik in the half above
      const half = (Hd - fh) / 2, okBelow = half >= m + gap + hudH;
      rh = Math.min(PH_RABBIT * fh, half - m - topPad + sink);
      if ((okBelow && rh >= PH_RABBIT * fh * 0.9) || fw < Wd * 0.25) break; fw -= 2; }   // square windows: the board steps down until it sits centred
    if (!((Hd - fh) / 2 >= m + gap + hudH)) rh = Math.min(PH_RABBIT * fh, Hd - 2 * m - topPad - fh - gap - hudH + sink);   // no centred fit: old stack
    const total = rh - sink + fh + gap + hudH, y0 = m + topPad + Math.max(0, (Hd - 2 * m - topPad - total) / 2);
    // v21: the board's own centre on the window's centre where Petrik above and the HUD below still fit (was the whole stack centred)
    const lo = m + topPad + rh - sink, hi = Hd - m - gap - hudH - fh;
    const Fx = (Wd - fw) / 2, Fy = hi >= lo ? Math.min(Math.max((Hd - fh) / 2, lo), hi) : y0 + rh - sink;
    return { Fx, Fy, Fw: fw, Fh: fh, Rb: rabbitBox(rh, Fy + sink, Math.max(m, Fx + SIDE * fw * 0.15)) };
  }
  // label and number sizes that fit a plate of inner height ih
  const fitLN = (L, N, ih) => [L, Math.max(13, Math.min(N, Math.floor((ih - L * 1.2) / 1.12)))];
  function hudVariant(mode, Wd, Hd, m) {
    const port = mode === 'portrait', small = Hd <= 300;
    const L0 = port ? Math.max(12, Math.round(Wd * 0.03)) : small ? 12 : Math.max(12, Math.round(Hd * 0.0135));
    const N0 = port ? Math.max(18, Math.round(Wd * 0.056)) : small ? 17 : Math.max(20, Math.round(Hd * 0.03));
    const buy = buyOn();
    // ---------------- F: two clusters by the board (Oz 2026-11-28: "move the buttons closer so they are in the same vicinity",
    // The Foundry as the reference). Left of the board, low: the Features stone with info and sound hugging its upper-right corner,
    // BALANCE right under it; Petrik stands on that cluster. Right of the board, low: Spin with turbo and autoplay hugging its
    // upper-left corner, BET right under it with the arrows either side of the value. WIN on a plate under the board's centre.
    // Portrait: WIN under the board, then the two clusters side by side. Nothing floats alone, nothing lines the bottom edge. ----
    if (HV === 'f') {
      const [L, N] = port ? [L0, N0] : small ? [12, 16] : [L0, N0];
      const ph = textH(L, N) + 2 * Math.max(4, Math.round(N * 0.3)), a = Math.round(ph * 0.5), bin = a + Math.max(4, Math.round(a * 0.35));
      const balW0 = Math.round(N * 6.2), betW0 = Math.round(N * 4.6) + 2 * bin, winW = Math.round(N * 6.8);
      // one cluster: a big stone (size B) with two small stones (s) tucked against its upper corner on the board side (side -1: they
      // sit on its left, +1: on its right), touching its rim, and a plate (w x ph) centred under it
      const cluster = (bx, top, Bs, s, g, side, plate, pw) => {
        const cx = bx + Bs / 2, cy = top + Bs / 2, tuck = 0;   // touching, not overlapping: one clean tap target each (the art's soft edge reads as tucked)
        const sx = side < 0 ? bx - s / 2 - 2 + tuck : bx + Bs + s / 2 + 2 - tuck, sy0 = top + s / 2 - Math.round(s * 0.12);
        const py = top + Bs + g, px0 = cx - pw / 2;
        return { cx, cy, s1: [sx, sy0], s2: [sx, sy0 + s + g * 0.6], plate: [px0, py, pw, ph] };
      };
      if (!port) {
        const SP = small ? 54 : Math.round(Math.max(60, Math.min(Hd * 0.17, 190))), F = buy ? Math.round(SP * 0.9) : 0, s = Math.round(SP * 0.38);
        const g = Math.max(4, Math.round(SP * 0.05)), G = Math.max(8, Math.round(SP * 0.14)), tuck = 0;
        const RW = Math.max(SP + s - tuck, betW0), LW = Math.max(F + s - tuck, balW0);
        const bottom = Hd - Math.max(3, Math.round(m * 0.6));          // the clusters' plates sit on this line
        const lTop = bottom - ph - g - (F || s * 2);                    // the left cluster's top: Petrik stands on it
        // Oz 2026-11-29: "move the win block at the top of the screen": WIN sits on a plate at the top, the board starts under it
        const winTop = Math.max(2, Math.round(m * 0.45)), sy = lTop - Math.round(s * 0.14) - Math.round(g * 0.5);
        // the plates under Spin and Features are wider than their stones: keep the board clear of their overhang (the board now runs to the bottom line)
        const ovR = Math.max(0, betW0 / 2 - s - SP / 2), ovL = Math.max(0, balW0 / 2 - s - (F || s) / 2);
        let B = boardIn(Wd, Hd, m, sy, [[bottom, m + LW + G + ovL, Wd - m - RW - G - ovR]], m);
        {  // on a short window Spin is pushed in from the window edge and its plate can still reach under the board: then the board stops above the plate row
          const bR0 = B.Fx + B.Fw, sx0 = Math.min(bR0 + G + s, Wd - m - SP - Math.max(0, (betW0 - SP) / 2)), plL = sx0 + SP / 2 - betW0 / 2;
          const fx0 = Math.max(m + Math.max(0, (balW0 - (F || s)) / 2), B.Fx - G - s - (F || s)), plR = fx0 + (F || s) / 2 + balW0 / 2;
          if (plL < bR0 + 2 || plR > B.Fx - 2) B = boardIn(Wd, Hd, m, sy, [[bottom - ph - g, m + LW + G, Wd - m - RW - G]], m);
        }
        const bR = B.Fx + B.Fw, bB = B.Fy + B.Fh;
        // right: Spin hugging the board, its plate on the bottom line
        const rTop = bottom - ph - g - SP, spinX = Math.min(bR + G + (s - tuck), Wd - m - SP - Math.max(0, (betW0 - SP) / 2));
        const R = cluster(spinX, rTop, SP, s, g, -1, null, betW0);
        sq('spin', R.cx, R.cy, SP); sq('btnTurbo', R.s1[0], R.s1[1], s); sq('btnAuto', R.s2[0], R.s2[1], s);
        // left: the Features stone under Petrik's feet, as near the board as he allows
        // Oz 2026-11-29: "only the spin moved closer not the bonus buy stuff": the Features cluster mirrors Spin, its small stones
        // hugging the board's left edge with the same gap G (it used to sit under Petrik's feet, out in the corner)
        const fw = F || s;
        const fx = Math.max(m + Math.max(0, (balW0 - fw) / 2), B.Fx - G - (s - tuck) - fw);
        const Lc = cluster(fx, bottom - ph - g - fw, fw, s, g, 1, null, balW0);
        if (buy) sq('btnBuy', Lc.cx, Lc.cy, F);
        sq('btnRules', Lc.s1[0], Lc.s1[1], s); sq('btnSound', Lc.s2[0], Lc.s2[1], s);
        // Oz 2026-11-29: "move petrik over a little bit so he stands over the bonus buy symbol": his feet's middle (from his
        // drawn rows just above the sole) slides onto the Features stone's centre, as far as the board leaves him room
        { const r0 = B.Rb, i1 = Math.min(99, Math.floor(SOLE * 100)), rows = [];
          for (let i = Math.max(0, i1 - 6); i <= i1; i++) if (RP.right[i] > RP.left[i]) rows.push((RP.left[i] + RP.right[i]) / 2);
          const fc = rows.length ? rows.reduce((p, v) => p + v, 0) / rows.length : 0.42;
          const sh = d => ({ ...r0, tx: r0.tx + d });
          let dx = Lc.cx - (r0.tx + fc * r0.tw);
          dx = Math.max(dx, Math.round(m * 0.3) - (r0.tx + leftMost * r0.tw));
          while (dx > 0 && minFrameX(sh(dx), B.Fy, B.Fw, B.Fh) > B.Fx + 0.5) dx -= 1;
          B.Rb = sh(dx); }
        // Oz 2026-11-29: "move the win block to the top of the reel": WIN sits centred on the frame's top stone, the board takes the window's top again
        const win = [B.Fx + B.Fw / 2 - winW / 2, Math.max(2, Math.round(Math.min(B.Fy + TOPB * B.Fh / 2 - ph / 2, B.Fy + TOPB * B.Fh - ph - 1))), winW, ph];
        plates(L, N, Lc.plate, win, R.plate, bin);
        const bet = R.plate; sq('betDown', bet[0] + bin / 2 + 1, bet[1] + bet[3] / 2, a); sq('betUp', bet[0] + bet[2] - bin / 2 - 1, bet[1] + bet[3] / 2, a);
        box('replayInfo', win[0], win[1], win[2], ph);
        const q = Math.round(SP * 0.24);
        deco('poolR', R.s1[0] - s / 2 - q, rTop - q, SP + s + 2 * q, SP + g + ph + 2 * q);
        deco('poolL', Lc.cx - fw / 2 - q, Lc.cy - fw / 2 - q, fw + s + 2 * q, fw + g + ph + 2 * q);
        return { ...B, spinH: SP, alt: null };
      }
      // portrait: WIN on a plate over the board's top-right corner (the logo holds the top centre, Petrik the top-left), the clusters under the board
      const g = Math.max(3, Math.round(Wd * 0.012)), SP = Math.round(Math.min(Wd * 0.29, Hd * 0.14)), F = buy ? Math.round(SP * 0.86) : 0, s = Math.round(SP * 0.38);
      const tuck = 0, hudH = Math.max(SP, F) + g + ph, winTop = Math.max(2, Math.round(m * 0.45));
      const B = boardPortrait(Wd, Hd, m, hudH, Math.max(g, Math.round(m * 0.8)));
      const wy = Math.max(winTop, B.Fy + TOPB * B.Fh * 0.45 - ph - g), cTop = B.Fy + B.Fh + Math.max(g, Math.round(m * 0.8)), Bh = Math.max(SP, F);
      // v21: on a square window the centred board is narrow; the HUD spans up to 1.5x its width (centred) so BET and the keys keep room
      const Hw = Math.max(B.Fw, Math.min(Wd - 2 * m, B.Fw * 1.5)), Hx = (Wd - Hw) / 2;
      const balW = Math.min(balW0, (Hw - g) / 2), betW = Math.min(betW0, (Hw - g) / 2);
      const fw = F || s, fx = Hx + Math.max(0, (balW - fw) / 2);
      const Lc = cluster(fx, cTop + Bh - fw, fw, s, g, 1, null, balW);
      const spx = Hx + Hw - SP - Math.max(0, (betW - SP) / 2);
      const R = cluster(spx, cTop + Bh - SP, SP, s, g, -1, null, betW);
      Lc.plate[1] = R.plate[1] = cTop + Bh + g;
      if (buy) sq('btnBuy', Lc.cx, Lc.cy, F);
      sq('btnRules', Lc.s1[0], Lc.s1[1], s); sq('btnSound', Lc.s2[0], Lc.s2[1], s);
      sq('spin', R.cx, R.cy, SP); sq('btnTurbo', R.s1[0], R.s1[1], s); sq('btnAuto', R.s2[0], R.s2[1], s);
      const ww = Math.min(winW, B.Fw * 0.5), win = [B.Fx + B.Fw / 2 - ww / 2, Math.max(2, Math.round(Math.min(B.Fy + TOPB * B.Fh / 2 - ph / 2, B.Fy + TOPB * B.Fh - ph - 1))), ww, ph];   // portrait too: centred on the frame's top stone
      plates(L, N, Lc.plate, win, R.plate, bin);
      const bet = R.plate; sq('betDown', bet[0] + bin / 2 + 1, bet[1] + ph / 2, a); sq('betUp', bet[0] + bet[2] - bin / 2 - 1, bet[1] + ph / 2, a);
      box('replayInfo', win[0], win[1], win[2], ph);
      return { ...B, spinH: SP, winY: win[1] };
    }
    // ---------------- A: the carved HUD bar ----------------
    if (HV === 'a') {
      if (!port) {
        const BH = small ? 42 : Math.round(Math.max(52, Math.min(Hd * 0.098, 118))), pad = Math.max(4, Math.round(BH * 0.13)), ih = BH - 2 * pad;
        const g = Math.max(4, Math.round(BH * 0.09)), [L, N] = fitLN(L0, N0, ih * 0.92);
        const barX = m, barW = Wd - 2 * m, barY = Hd - BH - Math.max(2, Math.round(m * 0.35)), barB = barY + BH, cyB = barY + BH / 2;
        const SP = Math.round(BH * 1.5), cr = Math.round(pad * 0.9), crownW = SP + 2 * cr, crownX = barX + barW - crownW;
        const spinTop = barB - pad - SP, crownTop = spinTop - cr;
        const sy = barY + Math.round(pad * 0.3);
        const B = boardIn(Wd, Hd, m, sy, [[crownTop - m * 0.6, m, Wd - m], [barY - m * 0.6, m, crownX - m * 0.6]]);
        deco('bar', barX, barY, barW, BH); deco('crown', crownX, crownTop, crownW, barB - crownTop);
        sq('spin', crownX + crownW / 2, spinTop + SP / 2, SP);
        const F = buy ? Math.round(BH * 0.92) : 0, s = Math.round(ih * 0.86);
        let x = barX + pad + Math.round(pad * 0.4);
        if (buy) { sq('btnBuy', x + F / 2, cyB, F); x += F + g; }
        sq('btnRules', x + s / 2, cyB, s); x += s + g; sq('btnSound', x + s / 2, cyB, s); x += s;
        let xr = crownX - Math.round(pad * 0.6);
        sq('btnAuto', xr - s / 2, cyB, s); xr -= s + g; sq('btnTurbo', xr - s / 2, cyB, s); xr -= s;
        // the wells: balance at the left, bet (arrows inside) at the right, WIN under the board's centre
        const G = Math.round(g * 1.6), x0 = x + G, x1 = xr - G, room = x1 - x0, wy = barY + pad, wh = ih, a = Math.round(wh * 0.7), bin = a + Math.round(g * 0.9);
        let balW = Math.round(N * 6.6), winW = Math.round(N * 7.2), betW = Math.round(N * 5.4) + 2 * bin;
        const need = balW + winW + betW + 2 * G; if (need > room) { const k = (room - 2 * G) / (need - 2 * G); balW *= k; winW *= k; betW = Math.max(2 * bin + N * 3, betW * k); }
        const bal = [x0, wy, balW, wh], bet = [x1 - betW, wy, betW, wh];
        const wcx = Math.min(Math.max(B.Fx + B.Fw / 2, x0 + balW + G + winW / 2), x1 - betW - G - winW / 2), win = [wcx - winW / 2, wy, winW, wh];
        deco('wbal', ...bal); deco('wwin', ...win); deco('wbet', ...bet);
        plates(L, N, bal, win, bet, bin);
        sq('betDown', bet[0] + pad * 0.5 + a / 2, cyB, a); sq('betUp', bet[0] + betW - pad * 0.5 - a / 2, cyB, a);
        box('replayInfo', x0, barY, x1 - x0, BH);
        const rx = B.Fx + B.Fw + m;
        return { ...B, spinH: SP, alt: [rx, B.Fy + B.Fh * .16, Wd - m - rx, Math.min(B.Fh * .68, crownTop - m - (B.Fy + B.Fh * .16))] };
      }
      // portrait: the bar under the board, two rows: the controls (Features | Spin on its crown, centred | a 2x2 of small stones)
      // over three wells (balance, WIN, bet with its arrows)
      const pad = Math.max(4, Math.round(Wd * 0.014)), g = Math.max(3, Math.round(Wd * 0.012)), s = Math.round(Math.min(Wd * 0.088, Hd * 0.05)), cH = 2 * s + g;
      const SP = Math.round(Math.min(Wd * 0.28, cH * 1.5)), cr = pad, rise = SP + cr - cH - pad + Math.round(pad * 0.5);
      const [L, N] = fitLN(L0, N0, 999), wh = textH(L, N) + 2 * Math.round(pad * 0.8), BH = 2 * pad + cH + g + wh;
      const B = boardPortrait(Wd, Hd, m, BH + rise, Math.max(g, Math.round(m * 0.8)));
      const barX = m, barW = Wd - 2 * m, barY = B.Fy + B.Fh + Math.max(g, Math.round(m * 0.8)) + rise, cy = barY + pad + cH / 2;
      deco('bar', barX, barY, barW, BH);
      const scx = Wd / 2, spinTop = barY + pad + cH - SP; deco('crown', scx - SP / 2 - cr, spinTop - cr, SP + 2 * cr, barY + pad + cH - spinTop + cr + pad);
      sq('spin', scx, spinTop + SP / 2, SP);
      if (buy) sq('btnBuy', barX + pad + cH / 2, cy, cH);
      const gx = barX + barW - pad - cH, gy = barY + pad;
      sq('btnRules', gx + s / 2, gy + s / 2, s); sq('btnSound', gx + s + g + s / 2, gy + s / 2, s);
      sq('btnTurbo', gx + s / 2, gy + s + g + s / 2, s); sq('btnAuto', gx + s + g + s / 2, gy + s + g + s / 2, s);
      const wy = barY + pad + cH + g, ww = (barW - 2 * pad - 2 * g) / 3, a = Math.round(wh * 0.62), bin = a + Math.round(g * 0.8);
      const bal = [barX + pad, wy, ww, wh], win = [barX + pad + ww + g, wy, ww, wh], bet = [barX + pad + 2 * (ww + g), wy, ww, wh];
      deco('wbal', ...bal); deco('wwin', ...win); deco('wbet', ...bet);
      plates(L, N, bal, win, bet, bin);
      sq('betDown', bet[0] + g * 0.6 + a / 2, wy + wh / 2, a); sq('betUp', bet[0] + ww - g * 0.6 - a / 2, wy + wh / 2, a);
      box('replayInfo', barX + pad, wy, barW - 2 * pad, wh);
      return { ...B, spinH: SP };
    }
    // ---------------- B: the controls by the board ----------------
    if (HV === 'b') {
      if (!port) {
        const SP = small ? 52 : Math.round(Math.max(56, Math.min(Hd * 0.16, 176))), s = Math.round(SP * 0.42), F = buy ? Math.round(SP * 0.8) : 0;
        const g = Math.max(4, Math.round(SP * 0.07)), G = Math.max(6, Math.round(SP * 0.12)), [L, N] = small ? [12, 16] : [L0, N0];
        const ph = textH(L, N) + 2 * Math.max(4, Math.round(N * 0.32)), a = Math.round(ph * 0.66);
        const balW = Math.round(N * 6.4), winW = Math.round(N * 7.2), betW = Math.round(N * 5.4);
        const RC = Math.max(SP, 2 * s + g, betW + 2 * (a + g)), LC = Math.max(F + g + s, balW);
        const rowY = Hd - m * 0.6 - ph, bottom = rowY - g;
        // Petrik stands on the Features group: his line is its top, the group sits on the board's bottom line
        const sy = bottom - Math.max(F, 2 * s + g) - Math.round(g * 0.5);
        const B = boardIn(Wd, Hd, m, sy, [[bottom, m + LC + G, Wd - m - RC - G]]);
        const bB = B.Fy + B.Fh, rcx = B.Fx + B.Fw + G + RC / 2, mid = B.Fy + B.Fh / 2;
        const ch = s + g + SP + g + s, ct = Math.min(Math.max(mid - ch / 2, m), bB - ch);
        sq('btnTurbo', rcx - g / 2 - s / 2, ct + s / 2, s); sq('btnAuto', rcx + g / 2 + s / 2, ct + s / 2, s);
        sq('spin', rcx, ct + s + g + SP / 2, SP);
        const ay = ct + s + g + SP + g + s / 2; sq('betDown', rcx - g / 2 - s / 2, ay, s); sq('betUp', rcx + g / 2 + s / 2, ay, s);
        // the Features group under his feet (as near his feet's middle as the board allows), info and sound stacked at its left
        const feet = B.Rb.tx + 0.42 * B.Rb.tw, gw = F + (F ? g : 0) + s, gh = Math.max(F, 2 * s + g);
        const gx = Math.max(m, Math.min(feet - gw / 2, B.Fx - G - gw)), gyB = bottom;
        sq('btnRules', gx + s / 2, gyB - gh / 2 - g / 2 - s / 2, s); sq('btnSound', gx + s / 2, gyB - gh / 2 + g / 2 + s / 2, s);
        if (buy) sq('btnBuy', gx + s + g + F / 2, gyB - gh / 2, F);
        // the plates row under the board: balance under the Features group, WIN under the board's centre, bet under Spin
        const ry = bB + g + Math.round((Hd - m * 0.6 - bB - g - ph) / 2);
        const bal = [Math.max(m, gx + gw / 2 - balW / 2), ry, balW, ph], win = [B.Fx + B.Fw / 2 - winW / 2, ry, winW, ph], bet = [rcx - betW / 2, ry, betW, ph];
        plates(L, N, bal, win, bet, 0);
        box('replayInfo', bal[0], ry, bet[0] + betW - bal[0], ph);
        // the betDown/betUp under Spin step the bet; the plate shows it
        return { ...B, spinH: SP, alt: null };
      }
      // portrait: small plates (balance, WIN, bet) right under the board, then one row: Features, info/sound | Spin (centred) |
      // turbo/autoplay, bet down/up
      const g = Math.max(3, Math.round(Wd * 0.014)), [L, N] = [L0, N0], ph = textH(L, N) + 2 * Math.max(3, Math.round(N * 0.26));
      const SP = Math.round(Math.min(Wd * 0.26, Hd * 0.13)), s = Math.round(SP * 0.46), F = buy ? Math.round(SP * 0.82) : 0;
      const hudH = ph + g * 2 + SP;
      const B = boardPortrait(Wd, Hd, m, hudH, Math.max(g, Math.round(m * 0.8)));
      // the row is centred as a whole (Features is wider than the bet arrows' column)
      const ry = B.Fy + B.Fh + Math.max(g, Math.round(m * 0.8)), cy = ry + ph + 2 * g + SP / 2, cx = B.Fx + B.Fw / 2 + (F ? (F - s) / 2 : -(g + s) / 2);
      const pw0 = (B.Fw - 2 * g) / 3;
      plates(L, N, [B.Fx, ry, pw0, ph], [B.Fx + pw0 + g, ry, pw0, ph], [B.Fx + 2 * (pw0 + g), ry, pw0, ph], 0);
      sq('spin', cx, cy, SP);
      let xl = cx - SP / 2 - g * 1.5;
      sq('btnRules', xl - s / 2, cy - g / 2 - s / 2, s); sq('btnSound', xl - s / 2, cy + g / 2 + s / 2, s); xl -= s + g;
      if (buy) sq('btnBuy', xl - F / 2, cy, F);
      let xr = cx + SP / 2 + g * 1.5;
      sq('btnTurbo', xr + s / 2, cy - g / 2 - s / 2, s); sq('btnAuto', xr + s / 2, cy + g / 2 + s / 2, s); xr += s + g;
      sq('betUp', xr + s / 2, cy - g / 2 - s / 2, s); sq('betDown', xr + s / 2, cy + g / 2 + s / 2, s);
      box('replayInfo', B.Fx, ry, B.Fw, ph);
      return { ...B, spinH: SP };
    }
    // ---------------- C: refined minimal ----------------
    {
      const P0 = port ? Math.round(Math.min(Wd * 0.19, Hd * 0.1)) : small ? 40 : Math.round(Math.max(44, Math.min(Hd * 0.088, 100)));
      const g = Math.max(4, Math.round(P0 * 0.1)), G = Math.max(8, Math.round(P0 * 0.3));
      // portrait: four small stones between Features and Spin, kept a clear gap apart
      const s = Math.round(port ? Math.min(P0 * 0.62, (Wd - 2 * m - 2 * P0 - 6 * g * 1.5 - G) / 4) : P0 * 0.62);
      const [L, N] = port ? [L0, N0] : small ? [12, 16] : [L0, N0];
      const ph = Math.max(s, textH(L, N) + 2 * Math.max(3, Math.round(N * 0.22))), P = Math.max(P0, ph), a = Math.round(ph * 0.56), bin = a + Math.round(g * 1.2);
      const balW = Math.round(N * 6.2), winW = Math.round(N * 6.8), betW = Math.round(N * 5.2) + 2 * bin;
      const F = buy ? P : 0, lw = F + (F ? g : 0) + 2 * s + g, rw = P + g + 2 * s + g;
      if (!port) {
        const rowH = P, rowY = Hd - Math.max(3, m * 0.6) - rowH, sy = rowY - Math.round(m * 0.3);
        const B = boardIn(Wd, Hd, m, sy, [[rowY - G * 0.7, m, Wd - m]]);
        const cy = rowY + rowH / 2;
        // the row spans the board's width, or wider (centred on the board) when it needs more room
        const need = lw + rw + balW + winW + betW + 2 * g + 2 * G;
        let x0 = B.Fx, x1 = B.Fx + B.Fw; if (x1 - x0 < need) { const c = B.Fx + B.Fw / 2; x0 = Math.max(m, c - need / 2); x1 = Math.min(Wd - m, x0 + need); x0 = Math.max(m, x1 - need); }
        let x = x0; if (buy) { sq('btnBuy', x + F / 2, cy, F); x += F + g; }
        sq('btnRules', x + s / 2, cy, s); x += s + g; sq('btnSound', x + s / 2, cy, s); x += s;
        let xr = x1; sq('spin', xr - P / 2, cy, P); xr -= P + g; sq('btnAuto', xr - s / 2, cy, s); xr -= s + g; sq('btnTurbo', xr - s / 2, cy, s); xr -= s;
        const k = Math.min(1, (xr - x - 2 * G - 2 * g) / (balW + winW + betW)), bw = balW * k, ww = winW * k, tw = Math.max(betW * k, 2 * bin + N * 3);
        const py = cy - ph / 2, bal = [x + G, py, bw, ph], bet = [xr - G - tw, py, tw, ph];
        const wcx = Math.min(Math.max(B.Fx + B.Fw / 2, bal[0] + bw + g + ww / 2), bet[0] - g - ww / 2), win = [wcx - ww / 2, py, ww, ph];
        plates(L, N, bal, win, bet, bin);
        sq('betDown', bet[0] + g * 0.7 + a / 2, cy, a); sq('betUp', bet[0] + tw - g * 0.7 - a / 2, cy, a);
        box('replayInfo', bal[0], py, bet[0] + tw - bal[0], ph);
        return { ...B, spinH: P, alt: null };
      }
      // portrait: three equal plates spanning the board, then the controls row with its ends on the board's edges
      const hudH = ph + G * 0.6 + P;
      const B = boardPortrait(Wd, Hd, m, hudH, Math.max(g, Math.round(m * 0.8)));
      const ry = B.Fy + B.Fh + Math.max(g, Math.round(m * 0.8)), pw0 = (B.Fw - 2 * g) / 3, bin2 = Math.min(bin, pw0 * 0.24);
      const bet = [B.Fx + 2 * (pw0 + g), ry, pw0, ph];
      plates(L, N, [B.Fx, ry, pw0, ph], [B.Fx + pw0 + g, ry, pw0, ph], bet, bin2);
      const ac = Math.min(a, bin2 - 2); sq('betDown', bet[0] + bin2 / 2 + 1, ry + ph / 2, ac); sq('betUp', bet[0] + pw0 - bin2 / 2 - 1, ry + ph / 2, ac);
      const cy = ry + ph + G * 0.6 + P / 2;
      let x = B.Fx; if (buy) { sq('btnBuy', x + F / 2, cy, F); x += F + g * 1.5; }
      sq('btnRules', x + s / 2, cy, s); x += s + g * 1.5; sq('btnSound', x + s / 2, cy, s);
      let xr = B.Fx + B.Fw; sq('spin', xr - P / 2, cy, P); xr -= P + g * 1.5; sq('btnAuto', xr - s / 2, cy, s); xr -= s + g * 1.5; sq('btnTurbo', xr - s / 2, cy, s);
      box('replayInfo', B.Fx, ry, B.Fw, ph);
      return { ...B, spinH: P };
    }
  }
  let last = null;
  function apply() {
    const W0 = innerWidth, Hd = innerHeight; if (!W0 || !Hd) return;
    const Wd = Math.min(W0, Math.round(Hd * MAXAR)); OX = Math.round((W0 - Wd) / 2);
    // v20 (Oz: "move reels a bit down on the mobile screen because the first row is half visible"): a phone whose browser bars
    // leave a short window (390x540) fell into 'tall', where the board runs to the top and WIN sits on the first row. A portrait
    // window (taller than wide) takes the portrait layout too: the board then sits under WIN. iPad portrait (768x1024) had the same
    // fault, a stamp-sized board under the buttons.
    // v21: a short window not much wider than tall (360-480 x 320) has no room for the side clusters either: it stacks like a phone
    const ar = Wd / Hd, phone = W0 <= Hd || (Hd < 480 && W0 < Hd * 1.3);
    const mode = phone ? 'portrait' : ar >= 1.2 ? 'landscape' : ar >= 0.7 ? 'tall' : 'portrait';
    const m = Math.max(4, Math.round(Math.min(Wd, Hd) * 0.016));
    let Fx, Fy, Fw, Fh, Rb, spinH, winY = null;
    let logoAlt = null;
    if (HV) { const V = hudVariant(mode, Wd, Hd, m); ({ Fx, Fy, Fw, Fh, Rb, spinH } = V); logoAlt = V.alt || null; winY = V.winY; }   // A9-HUD: ?hud=a|b|c
    else if (mode !== 'portrait') {
      const L = Hd <= 300 ? 12 : Math.max(12, Math.round(Hd * 0.0135)), N = Hd <= 300 ? 17 : Math.max(20, Math.round(Hd * 0.03)), tH = textH(L, N);
      const S = Math.round(Math.max(44, Math.min(Hd * (mode === 'tall' ? 0.13 : 0.15), 170))), s = Math.round(S * 0.44), g = Math.max(3, Math.round(m * 0.5));
      // A5-UI: Spin a step bigger than the Features stone (SP), both groups centred on one line, the small stones stacked level with it
      const SP = Math.round(S * 1.16);
      spinH = SP;
      const textTop = Hd - Math.max(2, m * 0.5) - tH, cTop = textTop - Math.max(2, m * 0.3) - SP, cy = cTop + SP / 2, cw = SP + g + s, sTop = cy - s - g / 2;
      // right: spin in the corner, turbo and autoplay stacked at its left
      sq('spin', Wd - m - SP / 2, cy, SP);
      sq('btnTurbo', Wd - m - SP - g - s / 2, sTop + s / 2, s); sq('btnAuto', Wd - m - SP - g - s / 2, sTop + s + g + s / 2, s);
      // left: the Features stone in the corner, info and sound stacked at its right
      sq('btnBuy', m + S / 2, cy, S);
      const ix = buyOn() ? m + S + g + s / 2 : m + s / 2;
      sq('btnRules', ix, sTop + s / 2, s); sq('btnSound', ix, sTop + s + g + s / 2, s);
      // the biggest board that leaves room for the Rabbit (standing on the line of the corner groups) and the two groups:
      // either beside them (down to the text row) or above them (full width)
      const sy = cTop - m * 0.3, top = m;
      // A5-UI (Oz 2026-11-27, desktop only): the Time's Up logo stands big right above Petrik in a left column of its own,
      // Petrik a little smaller under it, the board pushed right of that column. deskLogo = [width, height] of that spot.
      const deskLogo = Wd >= 1100 && Hd >= 560 ? (() => { const w = Math.round(Math.min(Wd * 0.17, Hd * 0.29)); return [w, Math.round(w * 837 / 1024)]; })() : null;
      const qMax = deskLogo ? 0.9 : 1.1, qMin = deskLogo ? 0.5 : 0.72;
      // a13: first a pass that keeps Petrik within 0.2 of his full size (the board gives up a little instead), then the old full range
      const fit = (bottom, xMin, xMax) => fitQ(bottom, xMin, xMax, Math.max(qMin, qMax - 0.2), 0.75) || fitQ(bottom, xMin, xMax, qMin, 0);
      const fitQ = (bottom, xMin, xMax, qLo, fhLo) => {
        if (deskLogo) xMin = Math.max(xMin, m + deskLogo[0] + m);
        const fhMax = Math.min(bottom - top, (xMax - xMin) / FR);
        for (let fh = Math.floor(fhMax); fh > Math.max(30, fhMax * fhLo); fh -= 1) {
          const fw = fh * FR;
          for (let q = qMax; q >= qLo - 1e-6; q -= 0.02) {
            const r = rabbitBox(q * fh, sy, m); if (r.top < m * 0.5) continue;
            if (deskLogo && r.top + REACH_TOP * r.rh < m + deskLogo[1] + m * 0.5) continue;   // no pose of his (the jump's ears) reaches the logo
            const fx = Math.max(minFrameX(r, top, fw, fh), xMin, (Wd - fw) / 2);
            if (fx + fw <= xMax + 0.5) return { fx, fh, fw, r, bottom, xMax, xMin };
          }
        }
        return null;
      };
      const A = fit(textTop - m * 0.4, m + cw + m * 0.4, Wd - m - cw - m * 0.4), B = fit(cTop - m * 0.4, m, Wd - m);
      let best = A && (!B || A.fh >= B.fh) ? A : B;
      if (!best) { const fh = (cTop - 2 * m) * 0.6; best = { fh, fw: fh * FR, fx: (Wd - fh * FR) / 2, r: rabbitBox(fh * 0.6, sy, m), bottom: cTop, xMax: Wd - m }; }
      Fx = best.fx; Fy = top; Fw = best.fw; Fh = best.fh; Rb = best.r;
      // a6 (Oz 2026-11-27: "center the reels on screen"): the board sits in the middle of the window. Where Petrik, the logo column
      // or a corner group would be in the way of a centred board, it gives up a little size (down to 88%) to stay centred.
      for (let k = 1; k >= 0.88 - 1e-6; k -= 0.004) {
        const fw = Fw * k, fh = Fh * k, fx = (Wd - fw) / 2;
        if (fx >= (best.xMin || m) - 0.5 && fx + fw <= best.xMax + 0.5 && fx >= minFrameX(Rb, Fy, fw, fh) - 0.5) { Fx = fx; Fw = fw; Fh = fh; best.centred = true; break; }
      }
      const spare = best.bottom - (Fy + Fh);
      for (let d = Math.floor(spare / 2); d > 0; d -= 1) if (minFrameX(Rb, Fy + d, Fw, Fh) <= Fx) { Fy += d; break; }
      if (!best.centred) Fx += Math.max(0, Math.min((Wd - Fw) / 2 - Fx, best.xMax - (Fx + Fw)));   // no centred fit: as near the middle as it goes
      // text row: BALANCE left, WIN under the board's centre, BET right (under the spin group)
      const betW = Math.min(Math.round(N * 6.6), Math.round(Wd * 0.3)), winW = Math.round(Math.min(N * 7.5, Wd * 0.3));
      const betX = Wd - m - betW, cx = Math.min(Math.max(Fx + Fw / 2, m + winW / 2 + N * 3), betX - winW / 2 - g);
      const winX = cx - winW / 2;
      texts({ L, N, top: textTop, bal: [m, Math.max(N * 3, winX - g - m)], win: [winX, winW], bet: [betX, betW] });
      box('replayInfo', m, textTop - tH * 0.1, Wd - 2 * m - cw - m, tH * 1.1);
    } else {
      // portrait: under the board a text row (BALANCE left, BET right), then the corner groups with WIN between them
      const L = Math.max(12, Math.round(Wd * 0.03)), N = Math.max(18, Math.round(Wd * 0.056)), tH = textH(L, N);
      const S0 = Math.round(Math.min(Wd * 0.24, Hd * 0.13)), s = Math.round(S0 * 0.46), g = Math.max(3, Math.round(m * 0.6));
      const SP = Math.round(S0 * 1.14), S = SP, SB = S0;   // A5-UI: the row is as tall as the bigger Spin; the Features stone keeps S0
      spinH = SP;
      let fw = Wd - 2 * Math.max(2, m * 0.25), rh, sink, fh;
      for (;;) { fh = fw / FR * PH_TALL; sink = TOPB * fh * 0.45;
        const above = Hd - 2 * m - fh - g - tH - g - S; rh = Math.min(PH_RABBIT * fh, (above + sink) / SOLE);
        if (rh >= PH_RABBIT * fh * 0.9 || fw < Wd * 0.7) break; fw -= 2; }
      const total = rh * SOLE - sink + fh + g + tH + g + S, y0 = m + Math.max(0, (Hd - 2 * m - total) / 2);
      Fw = fw; Fh = fh; Fx = (Wd - fw) / 2; Fy = y0 + rh * SOLE - sink;
      Rb = rabbitBox(rh, Fy + sink, Math.max(m, Fx + SIDE * fw * 0.15));
      const tTop = Fy + fh + g, cTop = tTop + tH + g, cy = cTop + S / 2, sTop = cy - s - g / 2;
      sq('spin', Wd - m - SP / 2, cy, SP);
      sq('btnTurbo', Wd - m - SP - g - s / 2, sTop + s / 2, s); sq('btnAuto', Wd - m - SP - g - s / 2, sTop + s + g + s / 2, s);
      sq('btnBuy', m + SB / 2, cy, SB);
      const ix = buyOn() ? m + SB + g + s / 2 : m + s / 2;
      sq('btnRules', ix, sTop + s / 2, s); sq('btnSound', ix, sTop + s + g + s / 2, s);
      const half = (Wd - 2 * m - g) / 2, gl = m + SB + 2 * g + s, gr = Wd - m - SP - 2 * g - s;
      texts({ L, N, top: tTop, bal: [m, half], bet: [Wd - m - Math.min(half, N * 6.6), Math.min(half, N * 6.6)], win: [gl, Math.max(N * 3, gr - gl)], winDy: tH + g + (S - tH) / 2 });
      box('replayInfo', m, tTop, Wd - 2 * m, tH);
    }
    box('boardFrame', Fx, Fy, Fw, Fh);
    // the game logo (Stage 5 art), as FRIES placed it: big where the scene has room for it, hidden where it has none
    // (it is on the loading screen and the splash either way). Landscape: above the Rabbit; tall: beside him under the board;
    // portrait: right of him, above the small stones on the frame.
    { const lg = $('sideLogo'), LA = 1024 / 837, figTop = Rb.top + (SOLE - FIG) * Rb.rh, fx0 = Rb.tx + Rb.tw * 0.62;
      let r = null, alt = null;
      if (mode === 'landscape') { r = [m, m, Fx - 2 * m, figTop - 2 * m]; const rx = Fx + Fw + m; if (!(Wd >= 1100 && Hd >= 560)) alt = HV ? logoAlt : [rx, Fy + Fh * .16, Wd - m - rx, Fh * .68]; }   // alt: beside the board on the right, under the bonus bar
      else if (mode === 'tall') r = [fx0, Fy + Fh + m, Wd - m - fx0, Hd - Fy - Fh - 2 * m - (spinH || 0) * 1.05];
      else { const sY = winY != null ? Math.min(winY + m, Fy + Fh * TOPB * 0.4) : Fy + Fh * TOPB * 0.4; r = [fx0, m, Wd - m - fx0, sY - 2 * m]; }   // portrait: the logo stays above the WIN plate
      // the biggest logo in its spot that no pose of the Rabbit draws over (centred, else pushed to the spot's far side or top);
      // landscape takes the spot beside the board instead when the one over the Rabbit has no clear room
      const hits = (x, y, w, h) => { for (let i = 0; i < 100; i++) { const [a, b] = RABBIT_REACH[i]; if (b <= a) continue;
        const y0 = Rb.top + i / 100 * Rb.rh, y1 = y0 + Rb.rh / 100; if (y1 <= y || y0 >= y + h) continue;
        if (Rb.tx + a / 100 * Rb.tw < x + w && Rb.tx + b / 100 * Rb.tw > x) return true; } return false; };
      const fit = q => { if (!q || q[2] <= 0 || q[3] <= 0) return null;
        for (let h = Math.min(q[3], q[2] / LA, Hd * (mode === 'landscape' && Wd >= 1100 && Hd >= 560 ? .42 : .24)); h >= 56; h -= 2) { const w = h * LA;
          for (const [fx, fy] of [[.5, .5], [1, .5], [.5, 0], [1, 0]]) { const x = q[0] + (q[2] - w) * fx, y = q[1] + (q[3] - h) * fy; if (!hits(x, y, w, h)) return { h, x, y }; } }
        return null; };
      // v19 (polish bar line 21, volatility you can see): the max-win plaque sits right under the logo, so logo and plaque are fitted
      // together: the biggest logo whose plaque, centred under it (else flush with its right edge), also clears the Rabbit's reach. If
      // that would shrink the logo below 70% of its own best size, the logo keeps its place and the plaque is not shown.
      const MP = MaxPlate.ready(), mpH = h => h * .25 >= 56 ? Math.min(70, h * .25) : Math.max(28, Math.min(40, h * .17)), mpG = h => Math.max(8, Math.round(h * .06));
      const fitP = q => { const b0 = fit(q); if (!b0 || !MP) return b0;
        for (const al of [.5, 1]) for (let h = b0.h; h >= Math.max(56, b0.h * .7); h -= 2) { const lw = h * LA, ph = mpH(h), g = mpG(h), T = h + g + ph, w = Math.min(lw, Math.max(lw * .86, ph * (ph >= 56 ? 3.6 : 5.8)));
          if (T > q[3] || lw > q[2]) continue;
          for (const [fx, fy] of [[.5, .5], [1, .5], [.5, 0], [1, 0]]) { const x = q[0] + (q[2] - lw) * fx, y = q[1] + (q[3] - T) * fy; if (hits(x, y, lw, h)) continue;
            const px0 = Math.max(q[0], Math.min(q[0] + q[2] - w, x + (lw - w) * al)); if (!hits(px0, y + h + g, w, ph)) return { h, x, y, plate: [px0, y + h + g, w, ph] }; } }
        return b0; };
      let best = fitP(r); if (alt) { const b = fitP(alt); if (b && (!best || b.h > best.h * 1.15 || (b.plate && !best.plate && b.h > best.h * .8))) best = b; }
      const lh = best ? best.h : 0;
      MaxPlate.place(best && best.plate && lg && lg.getAttribute('src') ? best.plate.map((v, i) => i ? v : v + OX) : null);
      if (r) { const rs = document.documentElement.style; rs.setProperty('--lx', px(r[0] + OX)); rs.setProperty('--ly', px(r[1])); rs.setProperty('--lw', px(r[2])); rs.setProperty('--lh', px(r[3])); }   // portrait: the bonus bar takes this spot
      if (lg) { const on = !!lg.getAttribute('src') && !!best; lg.hidden = !on; document.documentElement.classList.toggle('sidelogo', on);
        if (on) { const lw = lh * LA; lg.style.cssText = `position:fixed;left:${px(best.x + OX)};top:${px(best.y)};width:${px(lw)};height:${px(lh)}`; } } }
    box('hank', Rb.tx, Rb.top, Rb.tw, Rb.rh);
    if (HV) decoEnd();
    // the background covers the window; the forest's clearing sits behind the board
    const bs = Math.max(W0 / IM.background[0], Hd / IM.background[1]), bw = IM.background[0] * bs, bh = IM.background[1] * bs;
    const bx = (W0 - bw) * (mode === 'landscape' ? 0.5 : 0.42), by = (Hd - bh) / 2;
    document.querySelectorAll('.bg').forEach(b => { b.style.backgroundSize = `${px(bw)} ${px(bh)}`; b.style.backgroundPosition = `${px(bx)} ${px(by)}`; });
    const fx = $('bgfx'); if (fx) fx.style.cssText = `left:${px(bx)};top:${px(by)};width:${px(bw)};height:${px(bh)}`;
    const R = v => Math.round(v), cw = Fw * OPEN[2] / FRW / 5, ch = Fh * OPEN[3] / FRH / 4;
    document.documentElement.dataset.layout = mode;
    document.documentElement.style.setProperty('--cell', px(Math.min(cw, ch)));
    last = { mode, viewport: [W0, Hd], stage: [OX, Wd], boardRect: [Fx + OX, Fy, Fw, Fh], symbolPx: R(Math.min(cw, ch) * 0.93), cellPx: [R(cw), R(ch)], boardPx: [R(Fw), R(Fh)], rabbitPx: R(Rb.fig), rabbitFacePx: R(Rb.fig * FACE), spinPx: R(spinH),
      smallBtnPx: R(($('btnRules') || {}).offsetHeight || 0), platePx: R(($('betTicket') || {}).offsetHeight || 0) };
    // a14 (reviewer 2026-11-30: "the Win box ... is not actually aligned in the middle"): the frame art's reel window sits a few px right
    // of the frame picture's centre, so WIN was centred on the picture, not the reels. Centre it on the reel window itself.
    { const wt = $('winTicket'); if (wt && wt.dataset.laid === '1') { const cx = Fx + OX + Fw * (OPEN[0] + OPEN[2] / 2) / FRW; let wl = cx - wt.offsetWidth / 2; /* a15: on phones Petrik stands over the board's top-left corner; WIN steps right just enough to clear his reach (watch included) */ const wy = parseFloat(wt.style.top) || 0, clear = reachIn(Rb, wy, wy + wt.offsetHeight) + OX + 4; if (clear > wl) wl = Math.min(clear, Fx + OX + Fw - wt.offsetWidth); wt.style.left = px(wl); } }
    if (typeof hudFit === 'function') hudFit();
    if (typeof rushFit === 'function') rushFit();   // a13: the bonus bar re-splits round the WIN plate once WIN has its new place
    return last;
  }
  return { apply, get last() { return last; } };
})();
addEventListener('resize', () => requestAnimationFrame(() => Layout.apply()));

// ---- 64-motes.js
// Fairy-light dust motes over the background (Oz 2026-11-25: "white light fair spirits that are like little dust specs").
// One canvas in #bgs: over the forest art, under the board frame, the Rabbit and the UI, so a mote never covers a symbol.
// Tiny soft white points (#F2EDE4 core, faint cool #CFE3F0 glow; no warm colour), a few big soft near ones for depth. Each drifts
// lazily upward with its own sideways sway, breathes (alpha on a 1.5 to 4 s period) and fades in and out at the ends of its life.
// Denser on the forest sides and low near the toadstools, thinner over the board. One pre-drawn sprite, a fixed pool, no
// allocation per frame. Every scene, base and the 3 bonuses, gets the same count and drift (Oz 2026-11-25). Reduced motion: drawn once,
// still and dimmer. Motes.cost is the average ms a frame it takes.
const Motes = (() => {
  let cv = null, x = null, W = 0, H = 0, dpr = 1, raf = 0, last = 0, tier = 0, sprite = null, pool = [], want = 0, costAcc = 0, costN = 0;
  const mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;   // one query, read every frame (Gate 5 perf)
  const reduce = () => RM || !!(mq && mq.matches);
  function makeSprite() {   // 64 px: a white core in a cool blue-white glow
    const s = document.createElement('canvas'); s.width = s.height = 64; const g = s.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(242,237,228,1)'); gr.addColorStop(.28, 'rgba(242,237,228,.95)'); gr.addColorStop(.5, 'rgba(207,227,240,.42)'); gr.addColorStop(1, 'rgba(207,227,240,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return s;
  }
  // where a new mote starts: the forest sides more than the board, low (toadstools) more than high
  function place(p, fresh) {
    const L = typeof Layout !== 'undefined' && Layout.last, b = L && L.boardRect;
    let px = 0, py = 0;
    for (let k = 0; k < 8; k++) {
      px = Math.random() < .6 ? (Math.random() < .5 ? Math.random() * W * .3 : W * (.7 + Math.random() * .3)) : Math.random() * W;   // the forest sides get most of them
      py = fresh ? Math.random() * H : H * (.55 + Math.random() * .5);
      const overBoard = b && px > b[0] && px < b[0] + b[2] && py > b[1] && py < b[1] + b[3];
      if (!overBoard || Math.random() < .22) break;
    }
    const k = H / 1080, near = Math.random() < .12;
    p.x = px; p.y = py; p.near = near;
    p.r = (near ? 5 + Math.random() * 3 : 1.5 + Math.random() * 1.5) * Math.max(.6, k);
    p.vy = -(8 + Math.random() * 12) * Math.max(.6, k);
    p.amp = (5 + Math.random() * 14) * Math.max(.6, k); p.w = (.25 + Math.random() * .45) * Math.PI * 2 / 3; p.ph = Math.random() * 6.283;
    p.tw = 1.5 + Math.random() * 2.5; p.tph = Math.random() * 6.283;
    p.life = 7 + Math.random() * 8; p.age = fresh ? Math.random() * p.life : 0; p.a = near ? .38 : 1;
    return p;
  }
  function size() {
    W = innerWidth; H = innerHeight; dpr = Math.min(1.5, devicePixelRatio || 1);
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    want = Math.min(W, H) < 500 || W < 520 ? 18 : 35;
    while (pool.length < want) pool.push(place({}, true));
    if (pool.length > want) pool.length = want;
  }
  function draw(dt) {
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
    const still = reduce();
    for (const p of pool) {
      if (!still) { p.age += dt; if (p.age >= p.life || p.y < -20) place(p, false); p.y += p.vy * dt; }
      const sx = p.x + Math.sin(p.ph + p.age * p.w) * p.amp;
      const fade = Math.min(1, p.age / 1.2, (p.life - p.age) / 1.2), breathe = .7 + .3 * Math.sin(p.tph + p.age * 6.283 / p.tw);
      const a = Math.max(0, p.a * (still ? .45 : fade * breathe)); if (a < .01) continue;
      const d = p.r * (p.near ? 2.6 : 3.2);   // the sprite's core is a fifth of it: near ones are softer
      x.globalAlpha = a; x.drawImage(sprite, sx - d, p.y - d, d * 2, d * 2);
    }
    x.globalAlpha = 1;
  }
  function frame(now) {
    raf = 0; if (document.hidden || !cv) return;
    const t0 = performance.now(), dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    draw(dt);
    costAcc += performance.now() - t0; costN++;
    if (!reduce()) raf = requestAnimationFrame(frame);
  }
  return {
    start() {
      if (cv) return; cv = el('canvas', ''); cv.id = 'motes'; const host = $('bgs'), before = $('sideLogo'); host.insertBefore(cv, before || null);
      x = cv.getContext('2d'); sprite = makeSprite(); size(); last = performance.now();
      addEventListener('resize', () => { if (cv) size(); if (reduce()) draw(0); });
      document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf && cv) { last = performance.now(); raf = requestAnimationFrame(frame); } });
      if (reduce()) { draw(0); trace('motes', { still: true }); } else raf = requestAnimationFrame(frame);
    },
    setTier(t) { tier = t | 0; if (cv) size(); },
    get cost() { return costN ? +(costAcc / costN).toFixed(3) : 0; },
    get count() { return pool.length; },
  };
})();

// ---- 65-ground.js
// Petrik's ground (Engine review, 2026-11-30: "Mascot is floating in the Super Bonus"). Each bonus brought its own backdrop, and
// a painted backdrop cannot line up with his feet at every window size, so a piece of ground is drawn under him and moves with him:
// a mossy forest mound (base), a root-bound earth mound (Down The Rabbit Hole), an old tea crate (Mad Tea Party) and a garden
// flagstone (Off With Their Heads), each with a soft contact shadow where his soles press on it. Art: assets/bg/ground-<scene>.webp
// (O-output/60-fries-wonderland/art/stage7-perch). Where he stands on the board frame's top stone (portrait) the stone is his
// ground and the perch steps aside. The perch is scenery, not a HUD piece: it lies in the stack between the backdrop and Petrik,
// under the HUD, so the Features stone and its small stones stand on it the way they stand on the forest floor. It is sized down
// until it clears the board frame and the side logo, stays inside the window, and never moves him.
const Ground = (() => {
  const D = LAYOUT_DATA, RH = D.images.rabbit[1], SOLE = D.rabbitSoleY / RH, RP = D.rabbitProfile;
  // his feet: the drawn span of the profile rows just above the sole line, share of the clip width
  let fl = 1, fr = 0;
  { const i1 = Math.min(99, Math.floor(SOLE * 100)); for (let i = i1 - 5; i <= i1; i++) if (RP.right[i] > RP.left[i]) { fl = Math.min(fl, RP.left[i]); fr = Math.max(fr, RP.right[i]); } }
  // per scene: the art's size, where on it his soles stand (share of its height, the middle of its flat top) and its centre across
  const ART = {
    base: { w: 720, h: 239, stand: 0.27, cx: 0.5 },
    hole: { w: 720, h: 254, stand: 0.25, cx: 0.5 },
    tea: { w: 720, h: 323, stand: 0.30, cx: 0.47 },
    heads: { w: 720, h: 172, stand: 0.27, cx: 0.5 },
  };
  const SCENES = Object.keys(ART);
  const WIDE = 2.1, NARROW = 1.25;   // perch width as a multiple of his foot span: as wide as fits, never narrower than his stance
  let el = null, imgs = {}, cur = 'base';
  const px = v => v.toFixed(1) + 'px';
  function make() {
    const hank = $('hank'); if (!hank || el) return el;
    el = document.createElement('div'); el.id = 'perch'; el.setAttribute('aria-hidden', 'true'); el.hidden = true;
    for (const n of SCENES) { const im = document.createElement('img'); im.alt = ''; im.className = 'g g-' + n; im.decoding = 'async'; im.draggable = false; el.appendChild(im); imgs[n] = im; }
    const sh = document.createElement('i'); sh.className = 'shade'; el.appendChild(sh);
    hank.parentNode.insertBefore(el, hank);
    // the scene follows the backdrop that is up (Director toggles .bg.on); the perch cross-fades with it
    const bgs = $('bgs'); if (bgs && window.MutationObserver) new MutationObserver(() => sync()).observe(bgs, { subtree: true, attributes: true, attributeFilter: ['class'] });
    return el;
  }
  function scene() { const on = document.querySelector('#bgs > .bg.on'); const n = on && on.dataset.bg; return ART[n] ? n : 'base'; }
  function sync() {
    if (!el) return; const n = scene();
    for (const k of SCENES) { const u = Assets.url(`assets/bg/ground-${k}.webp`); if (u && imgs[k].getAttribute('src') !== u) imgs[k].src = u; imgs[k].classList.toggle('on', k === n); }
    if (n !== cur) { cur = n; document.documentElement.dataset.ground = n; place(); }
  }
  const rectOf = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; };
  const hits = (a, b, tol = 1) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > tol && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > tol;
  function place() {
    if (!make()) return;
    const hank = $('hank'), s = hank.style;
    const off = () => { el.hidden = true; document.documentElement.classList.remove('perched'); };
    if (hank.dataset.laid !== '1') return off();
    const hx = parseFloat(s.left), hy = parseFloat(s.top), hw = parseFloat(s.width), hh = parseFloat(s.height);
    if (!(hw > 0 && hh > 0)) return off();
    const soleY = hy + SOLE * hh, f0 = hx + fl * hw, f1 = hx + fr * hw, fc = (f0 + f1) / 2, fw = f1 - f0;
    // on the frame's top stone already (portrait): that stone is his ground
    const fr0 = $('boardFrame'), F = fr0 && fr0.dataset.laid === '1' ? rectOf(fr0) : null;
    if (F && fc > F[0] && fc < F[2] && soleY >= F[1] - 2 && soleY <= F[1] + (F[3] - F[1]) * 0.12) return off();
    // what the perch must stay clear of: the board frame and the side logo (the HUD stones are drawn over it, like over the backdrop)
    const others = [F, (() => { const lg = $('sideLogo'); return lg && !lg.hidden && lg.getClientRects().length ? rectOf(lg) : null; })()].filter(Boolean);
    const W0 = innerWidth, H0 = innerHeight, A = ART[cur] || ART.base;
    let box = null;
    for (let k = WIDE; k >= NARROW - 1e-6; k -= 0.05) {
      const w = fw * k, h = w * A.h / A.w, x = Math.max(1, Math.min(fc - A.cx * w, W0 - 1 - w)), y = soleY - A.stand * h;
      const r = [x, y, x + w, y + h];
      if (y + h > H0 - 1) continue;
      if (others.some(o => hits(r, o))) continue;
      box = { x, y, w, h }; break;
    }
    if (!box) {   // no room for a whole one (a very short window): the narrowest perch, its foot fading out softly (.fade) above whatever is under it
      const w = fw * NARROW, h = w * A.h / A.w, x = Math.max(1, Math.min(fc - A.cx * w, W0 - 1 - w)), y = soleY - A.stand * h;
      let bot = Math.min(H0 - 1, y + h); for (const o of others) if (o[0] < x + w && o[2] > x && o[1] > soleY) bot = Math.min(bot, o[1] - 2);
      box = { x, y, w, h: Math.max(4, bot - y), full: h };
    }
    el.hidden = false; el.classList.toggle('fade', !!box.full); document.documentElement.classList.add('perched');
    el.style.cssText = `left:${px(box.x)};top:${px(box.y)};width:${px(box.w)};height:${px(box.h)}`;
    el.style.setProperty('--gh', px(box.full || box.h));
    el.style.setProperty('--sx', px(fc - box.x)); el.style.setProperty('--sy', px(soleY - box.y)); el.style.setProperty('--sw', px(fw * 1.25));
  }
  function apply() { if (!make()) return; sync(); place(); }
  // Layout places Petrik on every resize and art arrival; the perch follows right after
  const lay = Layout.apply; Layout.apply = function () { const r = lay.apply(this, arguments); try { apply(); } catch (e) { trace('groundErr', String(e)); } return r; };
  return { apply, scene: () => cur };
})();

// ---- 70-director.js
// Turns a resolved round from the server into a show, step by step, in order. All pay figures come from round.state.
let GAME = null;   // /game?game=fries5
let Show = null;   // the round on screen: { bet, finalX, tier }

// the server's x-bet figures, shown in dollars. Display only: the money that counts is always round.payout.
const dollars = x => fmtMoney(Math.round(x * Show.bet));
const showsCents = x => dollars(x) !== '$0.00';
// on a tier win the final figure belongs to the count-up: nothing may show it first
// a base-game tier win keeps its total for the tier card; a free spin always counts into the bar's Total and WIN, the last one too (Gate 5)
const spoils = (spin, isFree) => !isFree && !!Show.tier && spin.total >= Show.finalX;
// a8 (mock reviews r1, r2: "the header Total and the WIN box already show the final number before the card counts up"): in a bonus
// that ends on a tier card, the free spin that reaches the final total does not count into the bar's Total or WIN. Its lines still
// pop their own money; the total arrives on the tier card, which counts on from the figure the bar was showing.
const holdsFinal = (spin, isFree) => isFree && !!Show.tier && spin.total >= Show.finalX;
// a8 (r1: "the count jumps $10.58 to $22.19"): every count-up reads at most 50 ms of clock per frame, so a slow frame (a tier switch,
// a decode) pauses the count for that frame instead of jumping it
const countDt = (now, last) => Math.min(50, Math.max(0, now - last));

// The WIN box and the bonus bar's Total are one figure, painted together, so they agree at every moment (Gate 5: the bar said
// "Total 0x" while WIN already showed money).
const Meter = {
  shown: 0, tok: 0, text: '$0.00',
  paint(text) { this.text = text; fitText($('win'), text, 11); const t = $('rbTotal'); if (t) t.textContent = text; },
  set(text) { this.tok++; this.paint(text); },
  // counts up to the server's running total. x is in multiples of the bet; the box shows dollars.
  // a5 pacing: the count reads the clock every frame (progress += frame time x rate()), so a Spin press or tap that skips the spin
  // mid-count speeds this count up too (it used to fix its length when it started)
  to(x, ms = 320, always) { if ((!always && Show.tier && x >= Show.finalX) || x === this.shown) return Promise.resolve();
    const from = this.shown; this.shown = x; const tok = ++this.tok; let k = 0, last = performance.now();
    return new Promise(done => { const step = () => { if (tok !== this.tok) return done(); const now = performance.now(); k = ms > 0 ? Math.min(1, k + countDt(now, last) * rate() / ms) : 1; last = now; this.paint(dollars(k === 1 ? x : from + (x - from) * k * k)); if (k < 1) requestAnimationFrame(step); else done(); }; step(); }); },
  reset() { this.shown = 0; this.set('$0.00'); },
};

// a5 pacing (Oz 2026-11-27: "the win screens don't take their time showing the player how much they won, it feels like I'm in
// turbo mode at base speed"). calm(normal, fast): the beat at normal speed, and the old quicker beat that Turbo and Super Turbo
// (and a held Spin) keep. Every beat still runs on wait() or rate(), so a tap or a Spin press skips it as before.
const calm = (normal, fast) => (Time.turbo ? fast : normal);
// a9 (players: "so many animations in the bonus", "the hit animations take too long", "counting up the multi"; Oz 2026-11-28: about
// 40% faster): at normal speed the bonus's throws, hits, combines and holds run at A9.bonus of their a5/a6 length, the base game's
// throws and hits at A9.base. Turbo (and a held Spin) keep their beats exactly. brisk(): the factor; quick(normal, fast): calm() with it.
// a12 (Oz 2026-11-29: "slow bonus gameplay down again by like 30% of what it is rn"): bonus .45 x 1.3 = .585
// a13 (Oz 2026-11-29: bonus "feels like I'm playing it on turbo", "slow it down to like 1.2s per full round"): the bonus's throws, hits
// and holds run at the base game's factor; its WIN count is about 1.2 s (meterMs) and every count-up starts slow and speeds up (k*k)
const A9 = { bonus: .75, base: .75 };
// a13b (Oz 2026-11-29: "money count up is still way too fast, slow it down like 80%"): every money count-up at normal speed runs 1.64x as
// long (WIN box, win banner, big-win card, total-win card; was 1.8, Oz: "way to slow speed it up 10%"); Turbo keeps its counts
const COUNT_SLOW = 1.64, slowCount = ms => (Time.turbo ? ms : Math.round(ms * COUNT_SLOW));
const brisk = () => (Time.turbo ? 1 : UI.rushing ? A9.bonus : A9.base);
const quick = (normal, fast) => (Time.turbo ? fast : Math.round(normal * brisk()));
// how long the WIN box counts a line win, by its size in x-bet: about 0.5 s for change, 1.1 s at 10x, up to 1.9 s (was 0.36 or 0.56 s)
// a9: the bonus's count runs at A9.bonus; the base game's WIN count keeps its a5 length (Oz asked for it; only its throws and hits got quicker)
// v17 (Oz 2026-12-02: "if its not a hit that shows up with a play card ... it needs to be quick dopamine hits on the wins"): a
// win with no big-win card and no peak banner counts fast (about 0.4 to 0.5 s, no COUNT_SLOW) and gets out of the way quickly
const SNAP = { pre: 140, post: 150, postBig: 500, postFree: 380, clip: 2.4 };
const snapMs = pay => calm(Math.min(650, Math.round(350 + 160 * Math.log10(1 + Math.max(0, pay)))), pay >= 2 ? 560 : 360);
const meterMs = pay => slowCount(UI.rushing && !Time.turbo ? 1200 : calm(Math.min(1900, Math.round(520 + 520 * Math.log10(1 + Math.max(0, pay)))), pay >= 2 ? 560 : 360));

function setStage(tier) {
  document.body.className = document.body.className.replace(/theme-\w+/g, '').trim() + ' ' + THEME_OF_TIER[tier];
  const name = BG_OF_TIER[tier];
  document.querySelectorAll('.bg').forEach(b => { if (!b.closest('#stampede')) b.classList.toggle('on', b.dataset.bg === name); });   // not the still copy of the old screen that the stampede is rolling away
  $('heat').classList.toggle('on', tier > 0);
  if (typeof Motes !== 'undefined') Motes.setTier(tier);
  trace('bg', name);
}
function rushbar(html) { const b = $('rushbar'); if (html) { b.innerHTML = html; b.classList.add('on'); rushFit(); } else { b.classList.remove('on'); b.innerHTML = ''; const w = $('winTicket'); if (w) w.style.translate = ''; } }
// a13 (Oz 2026-11-29, bonus bar under the WIN plate: "its overlayed", "nothing can overlap anything"): when the bar and the WIN plate
// share a row, the bar opens a gap the plate's width in its middle: the bonus name on its own plate left of WIN, spin count and total right
function rushFit() {
  const b = $('rushbar'), w = $('winTicket'); if (!b || !b.classList.contains('on')) return;
  b.classList.remove('split'); b.style.removeProperty('--rbg'); b.style.removeProperty('--rbx'); b.style.removeProperty('--rby'); b.style.removeProperty('font-size'); if (w) w.style.translate = '';
  if (!w) return;
  let r = b.getBoundingClientRect(); const c = w.getBoundingClientRect();
  if (!(c.width && r.left < c.right && c.left < r.right && r.top < c.bottom && c.top < r.bottom)) return;
  b.style.setProperty('--rbg', Math.round(c.width + 14) + 'px'); b.classList.add('split');
  // the gap is centred on the WIN plate itself (the bar hangs off the board, WIN off the frame: a few px apart), and the text steps down
  // until both plates sit inside the frame's width, clear of the logo and Petrik
  const fr = $('boardFrame'), F = fr && fr.getBoundingClientRect(); let fs = parseFloat(getComputedStyle(b).fontSize), x = 0;
  for (let k = 0; k < 16; k++) {
    r = b.getBoundingClientRect(); x += (c.left + c.width / 2) - (r.left + r.width / 2); b.style.setProperty('--rbx', x.toFixed(1) + 'px'); r = b.getBoundingClientRect();
    if (!F || !F.width || (r.left >= F.left - 1 && r.right <= F.right + 1) || fs <= 9) break;
    fs -= 1; b.style.fontSize = fs + 'px';
  }
  // Oz 2026-11-29 ("move it up just a little so it sits perfectly in between"): WIN's centre on the bar plates' centre line
  const P = b.querySelector('.rbL').getBoundingClientRect(), W = w.getBoundingClientRect(); let dy = Math.round((P.top + P.height / 2) - (W.top + W.height / 2));
  // a14: WIN is taller than the plates, so on short screens (1024x768) its top went past the window; the bar and WIN step down together
  const lack = Math.ceil(3 - (W.top + dy)); if (lack > 0) { b.style.setProperty('--rby', lack + 'px'); dy += lack; }
  if (dy) w.style.translate = `0 ${dy}px`;
}
addEventListener('resize', () => requestAnimationFrame(() => requestAnimationFrame(rushFit)));
// The big moments (a win tier, the Rush intro, the end-of-Rush total) fill the whole screen, not just the board (three-star review
// 2026-11-23: "no total win screen", "no real bonus intro"). They draw in #moment, a layer over the whole diner with light rays
// behind the card; everything else (lottery cards, the miss, the takeover) stays on the board.
const FULL = /^(tierwin|intro|receipt|endcard)\b/;
// the bonus's drawn title card (Stage 5 art, assets/stage5/title-<tier>.webp); missing = the typed name on slate (stand-in)
function titleArt(tier) { const p = `assets/stage5/title-${tier}.webp`, e = MANIFEST.find(x => x.p === p); return e ? `${p}?v=${e.v}` : ''; }
// the win-tier frames (Stage 5): big for tiers 0-1, huge for 2-3, max for Time's Up; the tier name is printed in the empty centre
const TIER_ART = ['big', 'big', 'huge', 'huge', 'max'];
function tierArt(lv) { const p = `assets/stage5/tier-${TIER_ART[lv] || 'big'}.webp`, e = MANIFEST.find(x => x.p === p); return e ? `${p}?v=${e.v}` : ''; }
// the whole Rabbit on a card: his pose picture cropped to his figure (the clip canvas has wide empty margins, and placing the whole
// canvas pushed him off the left edge), so the card can place him fully on screen (Gate 5)
const RABBIT_BOX = { bigwin: [311, 91, 840, 737], joy: [251, 35, 916, 831], max: [32, 360, 969, 944], idle: [330, 162, 728, 834] };   // his pixels in the 1168 x 960 pose
function rabbitFig(k) {
  if (!Assets.pose(k)) k = 'idle'; const u = Assets.pose(k); if (!u) return '';
  const [x0, y0, x1, y1] = RABBIT_BOX[k] || RABBIT_BOX.idle, w = x1 - x0, h = y1 - y0;
  return `<div class="ov-rabbit fig-${k}" style="aspect-ratio:${w}/${h}"><img src="${u}" alt="" style="width:${(1168 / w * 100).toFixed(2)}%;left:${(-x0 / w * 100).toFixed(2)}%;top:${(-y0 / h * 100).toFixed(2)}%"></div>`;
}
// fetched and decoded early, so the title is on the card the moment the crowd has passed
setTimeout(() => { for (const t of [1, 2, 3]) { const u = titleArt(t); if (u) { const im = new Image(); im.src = u; if (im.decode) im.decode().catch(() => {}); } } }, 4000);
function momentEl() { let m = $('moment'); if (!m) { m = el('div', ''); m.id = 'moment'; m.addEventListener('click', tapped); document.body.appendChild(m); } return m; }
function overlay(cls, html) {
  const full = FULL.test(cls), o = full ? momentEl() : $('boardOverlay'), other = full ? $('boardOverlay') : $('moment');
  if (other) { other.className = ''; other.innerHTML = ''; }
  Scenes.off();   // a card after a card: the old scene fades out under the new one
  o.className = 'on ' + cls; o.innerHTML = full ? `${Scenes.html()}<div class="mo-card">${html}</div>` : html;
  document.documentElement.classList.toggle('moment', full);
  if (full) { const m = /\blv(\d)/.exec(cls), t = /\btier-(\d)/.exec(cls), on = document.querySelector('#bgs .bg.on, .bg.on');
    const onUrl = on ? (/url\("?([^")]+)"?\)/.exec(getComputedStyle(on).backgroundImage) || [])[1] : '';
    const fb = Assets.bg(t ? BG_OF_TIER[+t[1]] : on && on.dataset.bg || 'base') || onUrl || Assets.bg('base');   // the scene's stand-in until it lands: this card's own backdrop (or whatever forest is up), darkened
    // Oz 2026-11-29: "make the win screen pop up transparent": a big-win card gets no scene, the board stays in view under it
    if (!/\btierwin\b/.test(cls)) Scenes.mount(o, m ? SCENE_LV[+m[1]] : /^intro/.test(cls) ? 'intro-' + (t ? t[1] : 1) : /^endcard/.test(cls) ? 'end' : null, fb); CardRabbit.mount(o); Clips.hush(true); }
  fitTierCard(o);
  return o;
}
// Oz 2026-11-29: "never made win count ups background transparent they just cover the slot board, they need to be centered onto whatever
// screen they are playing": the big-win card (frame art, count, sub line) is sized to sit inside the board and centred on the board on
// every window size; nothing dims or covers the rest of the game
function fitTierCard(o) {
  const c = o && o.querySelector('.mo-card'), f = $('boardFrame'); if (!c) return;
  if (!f || !/\btierwin\b/.test(o.className)) { c.style.cssText = ''; return; }
  const r = f.getBoundingClientRect(), w = Math.min(r.width * 0.86, r.height * 1.45);
  c.style.cssText = `position:absolute;left:${(r.left + r.width / 2).toFixed(1)}px;top:${(r.top + r.height / 2).toFixed(1)}px;width:${w.toFixed(1)}px;transform:translate(-50%,-50%);margin:0;padding:0`;
  o.style.setProperty('--tcw', w.toFixed(1) + 'px');
  // Oz 2026-11-29: "theres so much going on maybe we make like a better background distinguisher for when we count up": the board
  // under the card is blurred and darkened (the board only; Petrik and the HUD stay sharp), so the count reads at a glance
  let v = o.querySelector('.tw-veil'); if (!v) { v = el('div', 'tw-veil'); o.insertBefore(v, o.firstChild); }
  v.style.cssText = `left:${r.left.toFixed(1)}px;top:${r.top.toFixed(1)}px;width:${r.width.toFixed(1)}px;height:${r.height.toFixed(1)}px`;
  // v18 (Engine mock 2026-12-03: "31.75x your bet" cut off below the card at 1200x675): the whole card, its sub line and tap prompt
  // included, fits inside the board; a card taller than the board shrinks until it does (room kept for the tap prompt added later)
  const room = r.height * .9, ch = c.offsetHeight;
  if (ch > room) { const w2 = w * room / ch; c.style.width = w2.toFixed(1) + 'px'; o.style.setProperty('--tcw', w2.toFixed(1) + 'px'); }
}
addEventListener('resize', () => { const o = $('moment'); if (o && /\btierwin\b/.test(o.className)) requestAnimationFrame(() => fitTierCard(o)); });
function overlayOff() { CardRabbit.stop(); Scenes.off(); Clips.hush(false); for (const o of [$('boardOverlay'), $('moment')]) if (o) { o.className = ''; o.innerHTML = ''; } document.documentElement.classList.remove('moment'); }
// a held moment the player can tap through
const BAG_WORD = ['', 'One', 'Two', 'Three', 'Four', 'Five'];
const holesWord = n => `${BAG_WORD[n] || n} Rabbit Hole${n === 1 ? '' : 's'}`;
let tapResolve = null;
function holdOrTap(ms) { return Promise.race([wait(ms), new Promise(r => { tapResolve = r; })]).then(() => { tapResolve = null; }); }
function tapped() { if (tapResolve) tapResolve(); }
// A win screen stays up until the player taps it, presses Spin or hits Space (Oz 2026-11-19: "the win screen needs to be tap to continue").
// Autoplay keeps the timed close so a run never stalls on a win, and so do automated test browsers (navigator.webdriver); ?taps=1 forces the wait there.
function holdForTap(ms) {
  const timed = (typeof Auto !== 'undefined' && Auto.left > 0) || TEST_SPEED !== 1 || (navigator.webdriver && !Q.has('taps'));
  if (timed) return holdOrTap(ms);
  trace('waitTap');
  return new Promise(r => { tapResolve = r; }).then(() => { tapResolve = null; });
}

// Bag Or Nothing and Mystery Bag: Bags always land on reels 1 and 2, and reel 3 decides whether you are in (the math fills the reels
// in order). So the suspense belongs on reel 3 only (Oz 2026-11-19: "the first two always land and the third one determines if you
// get in"): after it, a miss has nothing left to hope for and a hit is already won. One exception: on Mystery Bag with four Bags
// showing, reel 5 still decides between the Dinner and the Late Night Rush.
let LottoMode = null, lottoIntroFor = null;
// The bait on the reel that decides: a soft golden glow round it, nothing more (Oz 2026-11-20, after two drawn versions:
// "just give it a little glow"). Plain CSS, no art to load.
// A5 (Oz 2026-11-27: "there's this little watch that shows up and spins, I don't like how it looks ... highlight the reel from the
// top down during bait, make the clock gold"): the ghost clock is gone. Gold light pours down the held reel from a gold crown at its
// top: the column fills with light top to bottom, its gold edges draw down with it, then a bright band keeps sweeping down the
// column and gold sparks fall through it (tu-skin.css, A5-BOARD block).
const Glow = {
  el: null, reel: null,
  on(reel) {
    this.off(true); this.reel = reel;
    let g = this.el; if (!g) { g = this.el = el('div', '', '<i class="tg-pour"></i><i class="tg-sweep"></i><i class="tg-spark"></i><i class="tg-cap"></i>'); g.id = 'reelGlow'; }
    const host = reel.el.parentNode; if (g.parentNode !== host) host.appendChild(g);
    g.style.left = reel.el.offsetLeft + 'px'; g.style.width = reel.el.offsetWidth + 'px';
    // a7 bait: the pour was drawn in fixed pixels for a laptop reel (about 210 px wide), so on a phone reel (about 67 px) the edges,
    // halo and sparks came out three times too heavy. --tgk is this reel's width over the laptop one; the A7-BAIT block scales by it.
    g.style.setProperty('--tgk', Math.max(.25, Math.min(1.6, reel.el.offsetWidth / 210)).toFixed(3));
    g.classList.remove('out'); void g.offsetWidth; g.classList.add('on');
    trace('glow', reel.el.offsetLeft);
  },
  off(now) { const g = this.el; if (g) g.classList.remove('big'); if (this.reel) this.reel.el.classList.remove('tease'); this.reel = null; if (!g || !g.classList.contains('on')) return; g.classList.remove('on'); if (!now) g.classList.add('out'); },
};
// Real anticipation on a near trigger in the base game (three-star review 2026-11-23: "there is no real anticipation effect").
// Two Bags showing: the board leans in, what has landed dims, the Bags on the board call out, and diner marquee bulbs chase
// round the reel that decides. A second tease on the same spin runs hotter. Lottery spins (Bag Or Nothing, Mystery Bag) keep
// only the soft glow Oz asked for. Everything clears the moment the last reel is down.
const Antic = {
  on(level) { const f = $('boardFrame'); if (!f || LottoMode || Time.slam) return false; f.classList.add('antic'); f.classList.toggle('antic2', level > 0); trace('antic', level); return true; },
  off() { const f = $('boardFrame'); if (f) f.classList.remove('antic', 'antic2'); },
};
const teaseOpen = (r, bags) => !LottoMode || r <= 2 || (LottoMode === 'MYSTERY' && r === 4 && bags === 4);
// a9 reel guard (FRIES stuck reel, Oz 2026-11-28): however the spin goes, every reel ends down on its symbols, and no landing
// that never reports back can hold the round for ever (8 real seconds, then Board.settle puts the reels down)
const reelsDone = (stops, why) => { let late = false; return Promise.race([Promise.all(stops), sleep(8000).then(() => { late = true; })]).then(() => { if (late) trace('reelsTimeout', { n: stops.length, why }); }); };
async function playReels(spin, isFree) {
  try { return await playReelsRun(spin, isFree); }
  catch (e) { trace('reelsError', String((e && e.stack) || e).slice(0, 300)); throw e; }
  finally { Board.settle(spin.grid); }
}
async function playReelsRun(spin, isFree) {
  Time.slam = false;   // a skip lasts for the spin it was pressed in: the next spin of a Rush plays at its own pace again (Oz 2026-11-18)
  trace('reels', { kind: spin.kind, i: spin.i, bags: spin.bags });
  Board.resetFx();
  if (!isFree) Board.clearBaskets();
  Hank.idle(true);   // Time's Up rule (Oz 2026-11-25): the Rabbit stays on idle while the reels spin; his reactions start only after the event
  const lead = Time.sup ? (isFree ? 150 : 240) : Time.turbo ? (isFree ? 200 : 330) : (isFree ? 320 : LottoMode ? 420 : 380);   // a9: a free spin's first stop back to 0.32 s at normal speed (a5 had 0.42 s)   // a5: a free spin's reels run a little longer before the first stop (was 320)
  const stagger = () => (Time.sup ? 0 : Time.turbo ? 110 : isFree ? 160 : LottoMode ? 170 : 180) * turboRate();   // a9: free spins stop 0.16 s apart again at normal speed   // a5: free spins stop 0.2 s apart (was 0.16 s)   // real milliseconds between stops, whatever the speed setting
  Board.startAll({ lead: lead / rate(), stagger: stagger() / rate() });   // each reel falls out just before its own stop (round 4: no empty board)
  spin.grid.forEach((g, r) => Board.reels[r].prep(g));
  const stopBed = Sfx.spinBed();
  await wait(lead);   // Gate 5 pacing: the board is down in about 1.8 s (was 3.0 s); a teased reel still crawls   // a lottery spin gets to its deciding reel quickly: the first two reels are never in doubt   // normal speed lets the reels run before the first stop; turbo keeps the old pace
  // turbo: the same one-by-one stop, only quicker. Super Turbo: no gap at all, the whole board lands together (Oz 2026-11-19)
  const stops = []; let bagsSoFar = 0, landed = 0, teases = 0, takeover = null, crawling = null, rushOut = false;
  for (let r = 0; r < R; r++) {
    const reel = Board.reels[r];
    // reels land left to right, always: a teased reel crawls in slowly, so the reels after it wait until it is down
    // (on Bag Or Nothing only reel 3 is teased, and reel 4 was landing first: Oz 2026-11-19)
    if (crawling) { await reelsDone([crawling], 'crawl'); crawling = null;
      // Bag Or Nothing and Mystery Bag: the glowing reel just landed without its Bag. Nothing is left to hope for, so the rest of the
      // board comes down at once and the game moves on (Oz 2026-11-20: "if it does not get it right away just make it go fast")
      if (LottoMode && !teaseOpen(r, bagsSoFar) && spin.kind === 'bait') { rushOut = true; Time.slam = true; Board.slam(); Hank.idle(); say(''); } }
    const teasedBefore = teases;
    if (r === R - 1 && isBigOrder(spin)) {
      await reelsDone(stops, 'takeover');
      takeover = await bigOrderTakeover();
    } else if (!isFree && bagsSoFar >= 2 && spin.i !== -1 && teaseOpen(r, bagsSoFar)) {   // a bought Lunch or Dinner spin-in (i -1) already paid for its Rush: no tease
      // two Bags showing and reels still to come: Hank holds his breath and the next reel crawls
      Board.holdAfter(r);   // the reels after the tease keep their pictures until their own stop
      await reelsDone(stops, 'tease');   // the Bag that set this off has to be on the board first
      if (!teases && !Time.slam && !Time.hold) Hank.play('bait');   // the near trigger has happened: two Rabbit Holes are down   // a skipped or held spin has no time for his nervous look: he stays as he is
      trace('tease', { atReel: r, bags: bagsSoFar });
      say(`${holesWord(bagsSoFar)}. Come on...`); Sfx.tease(teases++);
      Glow.on(reel); if (Antic.on(teases - 1) && Glow.el) Glow.el.classList.add('big');
      // a lottery spin shows this on every spin, so it is a short beat and the reel lands at full speed: no slow crawl each time
      if (LottoMode) await wait(520); else { reel.crawl(); await wait(600); }   // the crawl-speed landing adds the rest of the suspense
    } else if (r > 0 && stagger() > 0 && !rushOut) await wait(stagger());
    const bagRows = []; for (let h = 0; h < H; h++) if (spin.grid[r][h] === 8) bagRows.push(h);
    bagsSoFar += bagRows.length;
    if (r + 1 < R && !isFree && bagsSoFar >= 2 && spin.i !== -1 && teaseOpen(r + 1, bagsSoFar) && !(r + 1 === R - 1 && isBigOrder(spin))) Board.holdAfter(r + 1);   // the next reel is teased: the ones after it keep their pictures until their own stops
    const heavy = r === R - 1 || teases > teasedBefore;
    stops.push(reel.stop(spin.grid[r], () => {
      if (!Time.sup || r === 0 || teases) Sfx.reelStop(heavy);   // one thud for a board that lands together; the last reel and a teased one land heavier
      if (r === R - 1) stopBed();
      if (Glow.reel === reel) Glow.off();
      for (const h of bagRows) {
        landed++; const c = Board.cellCenter(r, h);
        Sfx.bag(landed); FX.burst(c.x, c.y, 'oil', 8); reel.img(h).classList.add('s-pop', 's-bag');
        trace('bagLand', { r, h, n: landed });
      }
    }));
    if (teases > teasedBefore) crawling = stops[stops.length - 1];
  }
  await reelsDone(stops, 'end');
  stopBed();
  Board.reels.forEach(x => x.items.slice(0, 4).forEach(i => i.classList.remove('s-bag')));
  Glow.off(); Antic.off();
  if (teases) { Hank.idle(); say(''); }
  return takeover;
}

const isBigOrder = spin => spin.event === 'BIG_ORDER' || spin.kind === 'max';
function tossClip(spin) { return (spin.toss && spin.toss.thrown >= 2) || isBigOrder(spin) ? 'multi' : 'throw'; }
// the frame where the watch leaves his hand: throw 1.1 s (frame 27), multi 1.6 s (frame 39) of the 24 fps v2 clips (Oz rule 2026-11-25)
const RELEASE = { throw: 1.1, multi: 1.6 };
// how fast the wind-up runs, up to the release (Gate 5 pacing): throw about 0.55 s, multi about 0.64 s of waiting
const LEAD = { throw: 2, multi: 2.5 }, LEAD_CALM = { throw: 1.3, multi: 1.6 };   // a6: normal speed winds up about 0.85 s / 1 s
// a9: at normal speed the wind-up runs this much quicker again (throw / multi: bonus about 0.47 s / 0.55 s, base about 0.64 s / 0.75 s); Turbo keeps LEAD
const leadCalm = clip => LEAD_CALM[clip] / Math.max(.55, brisk());   // never past .55: the multi clip would hit its rate cap
// art pass: a base throw whose watches pay nothing this spin (the book says so) runs its wind-up at this pace and flies short, about 0.5 s in all
const DUD_LEAD = 4.5;
// the left a watch shows when it lands: the server's figure for that cell this spin (undefined in the base game)
const leftAt = (spin, r, h) => { const b = (spin.baskets || []).find(x => x.reel === r && x.row === h); return b ? b.left : undefined; };

// a5 (Oz 2026-11-27: "when wilds bounce around on a filled-up screen it takes a while for them to land. They must only bounce once
// before finding somewhere to land"). The book's steps are kept as they are: every landing lands on its own cell with its own value,
// in the book's order of cells, and the board is reconciled with spin.baskets after, so nothing the math decided changes. Only the
// flights are drawn differently: a watch thrown from his hand onto a live watch bounces off it (clang, Watch Split!) and both
// halves fly from there straight to a cell. A further bounce in the book (a half landing on yet another live watch) is not drawn:
// its two halves leave from the first bounce cell instead. So every flight has at most one bounce, and a bounce chain of 22 (seen in
// the sample books) is one bounce and a fan of flights, not 22 bounces one after another.
// Plan: each step with where it leaves from (null: his hand; else the bounce it came off). air is the same last-in first-out
// stack of split halves the old player kept.
function tossPlan(steps) {
  const air = [], plan = [], landing = new Map(); let dropped = 0;
  for (const st of steps) {
    const src = air.pop() || null, k = Board.key(st.reel, st.row);
    if (st.bounce) {
      if (src) { air.push(src, src); dropped++; continue; }   // a bounce off a bounce: not drawn, its halves leave from the first bounce
      const p = { st, src: null, waitFor: landing.get(k) || null }; plan.push(p); air.push(p, p); continue;   // waitFor: the watch it hits, when it lands in this same toss
    }
    const p = { st, src }; plan.push(p); landing.set(k, p);
  }
  return { plan, dropped };
}

// takeover: the Big Order's running clip, when this toss belongs to one
async function runToss(spin, takeover, dud) {
  const toss = spin.toss; if (!toss) return;
  const landing = toss.steps.filter(s => !s.bounce).length; if (!landing) return;
  const clip = tossClip(spin), clipRate = takeover ? 1 : dud ? calm(DUD_LEAD * .7, DUD_LEAD) : calm(leadCalm(clip), LEAD[clip]);   // a6 (Oz: "Petrik still throws it too fast"): a fuller wind-up at normal speed, Turbo as before
  trace('toss', { thrown: toss.thrown, steps: toss.steps.length, landing, clip, openers: toss.steps.filter(s => s.opener).length, dud: !!dud });
  say(landing >= 2 ? `The Rabbit throws ${landing} watches!` : 'The Rabbit throws a watch!');
  // the clip starts only now, after every reel has landed (Oz rule 2026-11-25). Its wind-up runs fast (Gate 5 pacing: 1.1 to
  // 1.6 s of waiting became about 0.55 to 0.65 s) and the clip drops back to its own pace at the release. The swing whoosh leads the release.
  if (!takeover) Hank.play(clip, { rate: clipRate, cap: dud ? DUD_LEAD : 0 });
  wait(Math.max(0, RELEASE[clip] / clipRate * 1000 - 300)).then(() => Sfx.whoosh());
  // the watches leave when his hand does: the wait is read off the clip itself, so it holds at any speed and through a skip
  if (Hank.vids[clip] && !STILLS) await Hank.reach(clip, RELEASE[clip], 2600); else await wait(Math.max(0, RELEASE[clip] / clipRate * 1000 - (takeover ? (performance.now() - takeover.t0) * rate() : 0)));
  if (!takeover) Hank.setRate(clip, dud ? 2 : 1);   // a dud: he gets back to rest quickly too
  trace('release', { clip });
  const { plan, dropped } = tossPlan(toss.steps), many = plan.length > 6;
  trace('tossPlan', { flights: plan.length, bounces: plan.filter(p => p.st.bounce).length, dropped, fromBounce: plan.filter(p => p.src).length });
  // his throws leave in pairs, a beat apart; the halves of a bounce leave the moment it has hit. A watch shows its multiplier a
  // beat after it lands (a5: held longer at normal speed so the number reads)
  const pairGap = dud ? calm(320, 230) : many ? quick(680, 475) : quick(780, 530),   // a6: pairs leave further apart at normal speed (a9: by brisk())
    reveal = dud ? 30 : quick(many ? 170 : 240, many ? 95 : 150);
  const done = p => p.landed || (p.landed = new Promise(r => { p.land = r; }));
  plan.forEach(done);
  const fly = async (p, bow) => {
    const st = p.st, k = Board.key(st.reel, st.row);
    if (p.src) await p.src.landed;   // a half leaves its bounce cell once the watch has hit it
    if (p.waitFor) await Promise.race([p.waitFor.landed, wait(3000)]);   // the watch it bounces off is on the board first
    const from = p.src ? Board.cellCenter(p.src.st.reel, p.src.st.row) : handPoint();
    const cur = st.bounce && Board.baskets.get(k);
    trace('flight', { r: st.reel, h: st.row, bounce: !!st.bounce, from: p.src ? p.src.st.reel + ':' + p.src.st.row : 'hand', bounces: p.src ? 1 : 0 });
    const to = await throwBasket(from, st.reel, st.row, st.bounce ? (cur ? cur.tier : 'S') : st.tier, bow, dud ? calm(300, 200) : quick(700, 380));   // a9: 0.32 s in the bonus, 0.53 s in the base game   // a6: the watch hangs in the air about 0.7 s at normal speed (was 0.38 s); Turbo keeps 0.38 s
    if (st.bounce) {
      trace('bounce', { r: st.reel, h: st.row });
      Sfx.clang(); FX.burst(to.x, to.y, 'spark', 16); FX.shake(5);
      if (cur) { cur.el.classList.remove('landed'); void cur.el.offsetWidth; cur.el.classList.add('landed'); }
      say('Watch Split!'); p.land(); return;
    }
    trace('land', { r: st.reel, h: st.row, tier: st.tier, v: st.value });
    const left = leftAt(spin, st.reel, st.row), b = Board.makeBasket(st.reel, st.row, st.tier, st.value, left);
    b.el.classList.add('landed', 'closed');
    if (left === 1) { Sfx.lastTick(); trace('lastTick', 'land'); } else Sfx.splat();
    FX.burst(to.x, to.y, st.tier === 'L' ? 'spark' : 'oil', st.tier === 'L' ? 14 : 8);
    p.land();
    await wait(reveal);
    b.el.classList.remove('closed'); b.el.classList.add('reveal'); Sfx.ping(st.value);
    trace('reveal', { r: st.reel, h: st.row, v: st.value, text: b.token.textContent });
  };
  const hand = plan.filter(p => !p.src), jobs = [];
  plan.filter(p => p.src).forEach((p, i) => jobs.push(fly(p, i % 2 ? -1 : 1)));   // each waits for its own bounce
  for (let i = 0; i < hand.length; i += 2) {
    const pair = hand.slice(i, i + 2), lastPair = i + 2 >= hand.length;
    if (takeover && lastPair) takeover.release();
    if (i) Sfx.whoosh();
    pair.forEach((p, j) => jobs.push(fly(p, pair.length === 2 ? (j ? -1 : 1) : 0)));
    if (!lastPair) await wait(pairGap);
  }
  await Promise.all(jobs);
  await wait(dud ? 0 : quick(320, 120));   // the landed watches sit a moment before the wins (a5: was 0.12 s)
  say('');
}

// Time's Up bonus: after the wins of a free spin every watch's timer drops by one. A watch that was on its last spin (left 1) has
// its time's up moment (timesUp below; it pays nothing on the way out), every other one loses a lit segment. A watch that has just
// come down to its last spin turns red: its spins digit pulses and it ticks softly as the next spin starts (the warning).
async function tickDown(spin) {
  const live = (spin.baskets || []).filter(b => b.left != null); if (!live.length) return;
  const going = [], dropping = [];
  for (const sb of live) { const b = Board.baskets.get(Board.key(sb.reel, sb.row)); if (!b) { trace('tickMiss', sb); continue; } (sb.left <= 1 ? going : dropping).push([b, sb.left - 1]); }
  trace('tick', { vanish: going.length, left: dropping.map(([, l]) => l) });
  if (dropping.length) Sfx.tick();
  for (const [b, l] of dropping) { Board.setLeft(b, l); b.el.classList.remove('ticked'); void b.el.offsetWidth; b.el.classList.add('ticked'); }
  { const reds = dropping.filter(([, l]) => l === 1).length;   // v19: two or more on their last spin together get their own sting (lastTickMany)
    if (reds) { if (reds >= 2) Sfx.lastTickMany(reds); else Sfx.lastTick(); trace('lastTick', reds); } }   // the dial and the digit turn red now
  if (going.length) await timesUp(going.map(([b]) => b));
  await wait(going.length ? quick(120, 80) : dropping.length ? quick(280, 160) : 0);   // v17: after a bust, straight on   // a5: the dropped timers are held a moment longer at normal speed
}

// Art pass 2: the time's up moment. The game holds before the next spin while each expiring watch's hands sweep to 12, it shakes, a
// drawn TIME'S UP stamp lands on its face with a thud, and it breaks (watchVanish). The Rabbit flinches once the moment has begun.
// One watch (Turbo, EXPIRY_FAST): about 0.72 s written (0.8 s measured; a5 normal speed, EXPIRY_CALM: about 1.06 s) from the timers dropping to the next spin's wait; two: 0.08 s more; three or
// four: every beat shortened by a fifth and the watches spread over 0.15 s; five or more: beats at 60% over 0.1 s, so a big
// board stays near 0.9 s. It only runs on a spin where a watch runs out; it is read off the book's spin.baskets (left 1 before
// the drop), so replay and a resumed round play it the same way.
// a5 (Oz 2026-11-27: a calmer bonus, longer holds on expiries): normal speed sweeps, stamps and holds longer; Turbo keeps EXPIRY_FAST
// v17 (Oz 2026-12-02: "clocks need to bust faster when its their last spin"): about half the old beat, near 0.5 s at normal speed
const EXPIRY_FAST = { sweep: 120, stamp: 90, hold: 60, settle: 70, gap: 50, gapAll: 100 };
const EXPIRY_CALM = { sweep: 160, stamp: 110, hold: 100, settle: 100, gap: 60, gapAll: 120 };
// a9: the bonus's normal speed runs it at 0.65 (sweep 0.2 s, stamp and hold 0.3 s): the stamp still reads, the beat is shorter
const EXPIRY_A9 = 1;   // v17: was 1.08   // a12: x1.3 with the rest of the bonus; a13: x1.28 again (bonus .585 -> .75)
// round 4 (streamer: "the x50 expired with the same small stamp as an x2"): x10 and up gets a bigger stamp, a screen shake, a heavier
// thud and 0.15 s more hold; x50 and up a bigger stamp still, a harder shake and 0.28 s more
const EXPIRY_BIG = [{ min: 50, scale: 1.45, shake: 16, hold: 140 }, { min: 10, scale: 1.22, shake: 9, hold: 70 }];   // v17: holds halved
const expiryBig = v => EXPIRY_BIG.find(x => +v >= x.min) || null;
async function timesUp(list) {
  const EXPIRY = calm(EXPIRY_CALM, EXPIRY_FAST), n = list.length, k = n >= 5 ? .6 : n >= 3 ? .78 : 1, gap = n < 2 ? 0 : n === 2 ? EXPIRY.gap : EXPIRY.gapAll * (n >= 5 ? .7 : 1) / (n - 1);
  const a9 = Time.turbo ? 1 : EXPIRY_A9, sweep = EXPIRY.sweep * k * a9, stampMs = EXPIRY.stamp * k * a9, hold = EXPIRY.hold * k * a9;
  trace('timesUp', { n, cells: list.map(b => b.r + ':' + b.h), values: list.map(b => b.value) });
  if (!Time.slam && !Time.hold) Hank.play('flinch', { rate: 1.5 });   // the event has started: now he may react
  Sfx.sweep();
  let broke = false;
  await Promise.all(list.map(async (b, i) => {
    await wait(i * gap * a9);
    timesUpSweep(b, sweep);
    await wait(sweep);
    const big = expiryBig(b.value);
    timesUpStamp(b, stampMs, (i % 2 ? 1 : -1) * (9 + (b.r * 3 + b.h * 5) % 7), big ? big.scale : 1);   // tilt from the cell, so a replay looks the same
    Strip.out([b]);
    if (i < 3) wait(stampMs * .7).then(() => { Sfx.stamp(); if (big) { Sfx.reelStop(true); FX.shake(big.shake); trace('timesUpBig', { v: b.value, scale: big.scale }); } });   // the thud lands with the stamp; more than three at once is one noise
    await wait(stampMs + hold + (big ? big.hold * a9 : 0));
    if (i === 0) Sfx.vanish();
    Board.vanish(b, { race: 40, onBreak: () => { if (!broke) { broke = true; trace('timesUpBreak', n); } } });
    await wait(40);
  }));
  await wait(EXPIRY.settle * k * a9);
}
async function rerollBaskets(spin) {
  if (!spin.rerolled || !spin.rerolled.length) return;
  trace('reroll', { n: spin.rerolled.length });
  Sfx.sizzle();
  const flipping = [];
  for (const rb of spin.rerolled) { const b = Board.baskets.get(Board.key(rb.reel, rb.row)); if (!b) { trace('rerollMiss', rb); continue; }
    b.el.classList.remove('reroll', 'reveal'); void b.el.offsetWidth; b.el.classList.add('reroll'); flipping.push([b, rb]); }
  await wait(quick(160, 160));   // the new value appears at the halfway turn of the coin
  for (const [b, rb] of flipping) { Board.setToken(b, rb.value); trace('rerollSet', { r: rb.reel, h: rb.row, v: rb.value }); }
  await wait(quick(170, 170));
}

function lineSymbolName(w) { if (SYMBOL_NAME[w.symbol]) return SYMBOL_NAME[w.symbol]; const s = GAME.symbols.find(x => x.id === w.symbol); return s ? s.name : 'Symbol'; }
const paysHtml = x => ` pays <em>${dollars(x)}</em>`;
function lineLabelHtml(w, hidePay) { return `<b>Line ${(+w.line) + 1}:</b> ${+w.count} ${esc(lineSymbolName(w))}${hidePay || !showsCents(w.pay) ? '' : paysHtml(w.pay)}`; }
function linesLabelHtml(spin, hidePay) { return `<b>${spin.lines.length} lines</b>${hidePay || !showsCents(spin.pay) ? '' : paysHtml(spin.pay)}`; }
// one line's symbols pop out a little while their clip plays; the clip canvas (over the board, not in the cell) pops with them
function popCells(w, k = .2) {
  const dur = quick(560, 560) / Math.max(rate(), .5), kf = [{ transform: 'scale(1)' }, { transform: `scale(${1 + k})`, offset: .3 }, { transform: `scale(${1 + k / 2})`, offset: .7 }, { transform: 'scale(1)' }];
  for (const [r, h] of w.cells) {
    const b = Board.baskets.get(Board.key(r, h)), host = b ? b.el : Board.cell(r, h), cv = b ? b.cv : host._cv;
    host.style.zIndex = 4;
    const a = host.animate(kf, { duration: dur, easing: 'ease-out', composite: 'add' });
    a.finished.then(() => { host.style.zIndex = ''; }, () => { host.style.zIndex = ''; });
    if (cv && cv.parentNode === $('clipLayer')) cv.animate(kf, { duration: dur, easing: 'ease-out', composite: 'add' });
    if (!b) { const img = Board.reels[r].img(h); img.classList.remove('s-pop'); void img.offsetWidth; img.classList.add('s-pop'); }
  }
}
// Round 4 (Oz: "win count ups remove the line that shows the lines, then make the money pop up like fries but let it sit longer").
// No line strokes. Each winning line's money pops up over its own winning symbols the FRIES way (pops in big, settles, rises a
// little) and then sits there for about 2 s before it fades; the lines go one after another, biggest first, a quarter of a second
// apart, and the line whose money just popped gives its symbols a small bounce. A pop never lands on another: it takes the cell of
// its line whose spot is clear, and if every spot of its line is taken the oldest pop in its way bows out first. Gold Time's Up
// numerals with an ink outline, at the currency's decimals. They live on #pops in the board (under the watches' timer badges) and
// are cleared the moment the next spin starts (Board.resetFx), so they never hold up play.
// a5 (Oz 2026-11-27: "slow down ... the money that pops up"): at normal speed a pop sits 3.4 s and the lines pop 0.38 s apart; Turbo keeps 2.4 s and 0.26 s
const POP = { life: 2400, calmLife: 3400, gap: 260, calmGap: 380, gapMany: 170, calmGapMany: 240, max: 8, wait: 110 };   // wait: a pop holds back that long (invisible) so one it replaces has gone first
const LinePops = {
  live: [], tok: 0,
  layer() { let L = $('pops'); if (!L) { L = el('div', ''); L.id = 'pops'; L.setAttribute('aria-hidden', 'true'); $('board').appendChild(L); } WinPaths.layer(); return L; },
  clear() { this.tok++; for (const p of this.live) { p.a && p.a.cancel(); p.n.remove(); } this.live = []; const L = $('pops'); if (L) L.innerHTML = ''; WinPaths.clear(); },
  async show(order, hidePay) {
    const tok = ++this.tok; if (hidePay) return;
    const list = order.filter(w => showsCents(w.pay)).slice(0, POP.max); trace('pops', { n: list.length });
    for (let i = 0; i < list.length; i++) {
      if (tok !== this.tok) return;
      this.one(list[i], list.length);
      if (i < list.length - 1) await wait(list.length > 6 ? quick(POP.calmGapMany, POP.gapMany) : quick(POP.calmGap, POP.gap));
    }
  },
  _retire(p) { const i = this.live.indexOf(p); if (i < 0) return; this.live.splice(i, 1); p.n.dataset.retired = '1'; p.a && p.a.pause(); p.n.animate([{ opacity: getComputedStyle(p.n).opacity }, { opacity: 0 }], { duration: 90, fill: 'forwards' }).finished.then(() => p.n.remove(), () => p.n.remove()); },
  // A8-WINS: what a money plate must keep off, in board pixels: every live spins-left badge and every multiplier plaque on show
  _guards(bd, W) {
    const B = bd.getBoundingClientRect(), sx = B.width / W || 1, box = e => { const r = e.getBoundingClientRect(); return { l: (r.left - B.left) / sx - 3, t: (r.top - B.top) / sx - 3, r: (r.right - B.left) / sx + 3, b: (r.bottom - B.top) / sx + 3 }; };
    const shown = e => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && e.getBoundingClientRect().width > 0; };
    return [...document.querySelectorAll('#leftsLayer .lcell.timed:not(.vanish):not(.expiring) .lefts')].filter(e => e.textContent && shown(e))
      .concat([...document.querySelectorAll('#baskets .bk:not(.vanish) .token')].filter(e => !e.classList.contains('blank') && shown(e))).map(box);
  },
  // A8-WINS (mock reviews r1 r2 r3: "you cannot read a win", "tiny grey $0.16 on a phone", "the amount covers the symbol", "$3.00
  // reads 3.00 under the badge"): the money sits on a small ink plate with a gold rim at the end of its line, on the seams between
  // tiles, never on a spins-left badge, a multiplier plaque or another plate, and as little as it can on a face (a winning face
  // counts double). At least 15 px on a phone. It stamps on and holds still (the old rise drifted it onto the faces).
  one(w, many) {
    const L = this.layer(), bd = $('board'), W = bd.clientWidth, Ht = bd.clientHeight; if (!W || !Ht) return;
    const cw = W / R, ch = Ht / H, k = Math.max(0, Math.min(5, Math.log10(Math.max(0.1, w.pay)) + 1));   // 0.1x .. 10,000x+
    const size = Math.max(15, Math.min(cw, ch) * (0.19 + 0.035 * k) * (many > 4 ? .88 : 1)), tier = w.pay >= 100 ? 'huge' : w.pay >= 20 ? 'big' : w.pay >= 2 ? 'mid' : 'small';
    const n = el('div', 'lpay lplate lpay-' + tier); n.textContent = dollars(w.pay); n.style.fontSize = size + 'px'; n.style.visibility = 'hidden'; L.appendChild(n);
    if (typeof Numerals !== 'undefined') Numerals.paint(n);
    const bw = n.offsetWidth, bh = n.offsetHeight;
    const cells = w.cells.slice().sort((a, b) => a[0] - b[0]), guards = this._guards(bd, W), win = new Set(w.cells.map(c => c[0] + ':' + c[1]));
    const over = (q, o) => Math.max(0, Math.min(q.r, o.r) - Math.max(q.l, o.l)) * Math.max(0, Math.min(q.b, o.b) - Math.max(q.t, o.t));
    const rectAt = (x, y) => { x = Math.max(bw / 2 + 2, Math.min(W - bw / 2 - 2, x)); y = Math.max(bh / 2 + 2, Math.min(Ht - bh / 2 - 2, y)); return { x, y, l: x - bw / 2, t: y - bh / 2, r: x + bw / 2, b: y + bh / 2 }; };
    // the spots: the seams and corners round the line's last tile first (the end of the line), then round the others, right to left
    const spots = []; for (let i = cells.length - 1; i >= 0; i--) { const [r, h] = cells[i];
      for (const [dx, dy] of [[1, .5], [1, 1], [1, 0], [.5, 1], [.5, 0], [0, 1], [0, 0], [0, .5]]) spots.push({ x: (r + dx) * cw, y: (h + dy) * ch, from: cells[i] }); }
    const faces = []; for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) faces.push({ l: (r + .2) * cw, t: (h + .2) * ch, r: (r + .8) * cw, b: (h + .8) * ch, k: win.has(r + ':' + h) ? 2 : 1 });
    let best = null;
    spots.forEach((s, i) => { const q = rectAt(s.x, s.y); let c = i * cw * ch * .004;
      for (const g of guards) c += over(q, g) * 40;
      for (const p of this.live) c += over(q, p.q) * 400;
      for (const f of faces) c += over(q, f) * f.k;
      if (!best || c < best.c) best = { q, c, from: s.from }; });
    for (const p of this.live.slice()) if (over(best.q, p.q) > 0) this._retire(p);   // never two amounts on top of each other
    n.style.left = best.q.x + 'px'; n.style.top = best.q.y + 'px'; n.style.visibility = '';
    WinPaths.draw(cells, best.from, best.q, cw, ch, W, Ht, many);
    const L0 = calm(POP.calmLife, POP.life), life = L0 / Math.max(rate(), .5), pin = { n, q: best.q }, w0 = POP.wait / L0;
    pin.a = n.animate([
      { transform: 'translate(-50%,-50%) scale(.4)', opacity: 0 },
      { transform: 'translate(-50%,-50%) scale(.4)', opacity: 0, offset: w0 },
      { transform: 'translate(-50%,-50%) scale(1.16)', opacity: 1, offset: w0 + .05 },
      { transform: 'translate(-50%,-50%) scale(.96)', opacity: 1, offset: w0 + .09 },
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: w0 + .13 },
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .9 },
      { transform: 'translate(-50%,-50%) scale(.96)', opacity: 0 }], { duration: life, easing: 'ease-out', fill: 'forwards' });
    this.live.push(pin);
    pin.a.finished.then(() => { const i = this.live.indexOf(pin); if (i >= 0) this.live.splice(i, 1); n.remove(); }, () => {});
    if (many > 1 && !RM && many <= 5) popCells(w, .08);   // a big board of lines pops its money without the bounce (frame budget at CPU 4x)
    if (!RM && (tier === 'big' || tier === 'huge')) { const r = bd.getBoundingClientRect(), sx = r.width / W || 1; FX.burst(r.left + best.q.x * sx, r.top + best.q.y * sx, 'spark', tier === 'huge' ? 14 : 9); }
    trace('pop', { line: w.line, text: n.textContent, at: [Math.round(best.q.x), Math.round(best.q.y)], cost: Math.round(best.c) });
  },
};
// A8-WINS (mock reviews: "no line is drawn, you cannot tell which symbols made which win"): the paying line is drawn on the board,
// one line at a time, as an ink-outlined gold stroke through the centres of its winning tiles (from the left edge of its first
// tile), with a short leader to its money plate and a gold rivet on each winning tile. It draws on in about a quarter of a second
// (0.15 s in Turbo) while its plate stamps on, inside the gap the lines already had, so the pacing does not change; when the next
// line takes its turn the last path fades. One SVG over the win frames and under the plates (#winPaths in #board), pathLength=1
// dash draw-on in CSS (tu-skin.css A8-WINS), no per-frame JS. Cleared with the pops when the next spin starts.
// Oz 2026-11-28: "No lines, rest only" (round 4 took the line strokes out and that stands): the paths stay in the code, off.
const WIN_PATHS_ON = false;
const WinPaths = {
  layer() { let L = $('winPaths'); if (!L) { L = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); L.id = 'winPaths'; L.setAttribute('aria-hidden', 'true'); const bd = $('board'), p = $('pops'); bd.insertBefore(L, p && p.parentNode === bd ? p : null); } return L; },
  clear() { const L = $('winPaths'); if (L) L.innerHTML = ''; },
  draw(cells, from, q, cw, ch, W, Ht, many) {
    if (!WIN_PATHS_ON) return;
    const L = this.layer(); L.setAttribute('viewBox', `0 0 ${W} ${Ht}`);
    for (const g of L.querySelectorAll('.wp:not(.out)')) { g.classList.add('out'); setTimeout(() => g.remove(), 220); }
    const c = ([r, h]) => [(r + .5) * cw, (h + .5) * ch], pts = cells.map(c);
    pts.unshift([cells[0][0] * cw + cw * .06, pts[0][1]]);
    const f = c(from); if (Math.hypot(q.x - f[0], q.y - f[1]) > 2) { const i = cells.indexOf(from); pts.splice(i + 2, 0, ...(i === cells.length - 1 ? [[q.x, q.y]] : [[q.x, q.y], f])); }   // the leader: out to the plate and back onto the line
    const d = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
    const s = Math.max(3.5, Math.min(cw, ch) * .07), ms = Math.round(calm(260, 150) / Math.max(rate(), .5));
    const dots = cells.map(cc => { const [x, y] = c(cc); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(s * .7).toFixed(1)}"/>`; }).join('');
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'wp'); g.style.setProperty('--wpd', ms + 'ms'); g.style.setProperty('--wps', s.toFixed(1) + 'px');
    g.innerHTML = `<path class="wp-ink" d="${d}" pathLength="1"/><path class="wp-gold" d="${d}" pathLength="1"/><path class="wp-shine" d="${d}" pathLength="1"/><g class="wp-dots">${dots}</g>`;
    L.appendChild(g);
    trace('winPath', { cells: cells.map(x => x.join(':')), ms });
  },
};

// A6-WIN (Oz 2026-11-27: the soft pulsing ring "looks too ai gen'd, make it better and match the art style"): each winning tile
// gets a drawn gold frame in ink (tools/win-frame-svg.js) that stamps on once, kicks two twinkles and a little ink dust off its
// corners, then one moonlight glint crosses the tile and it holds still. The frames sit on their own layer over the win clips and
// under the money pops; the tiles themselves never move. All CSS animation (tu-skin.css A6-WIN), built once per win, no per-frame JS.
const WinFrames = {
  layer() { let L = $('hitFrames'); if (!L) { L = el('div', ''); L.id = 'hitFrames'; L.setAttribute('aria-hidden', 'true'); const f = $('boardFrame'), lab = $('lineLabel'); f.insertBefore(L, lab && lab.parentNode === f ? lab : null); } return L; },
  show(cells) {
    const L = this.layer(); let html = '';
    for (const [r, h] of cells) { const t = Board.baskets.get(Board.key(r, h)) ? 'w' : (Board.cell(r, h).dataset.t || 'prem');
      html += `<div class="hf t-${t}${(r + h) % 2 ? ' p1' : ''}" style="left:${r * 20}%;top:${h * 25}%;--hd:${r * 55 + h * 15}ms"><div class="hf-g"><i></i></div><i class="hf-f"></i><i class="hf-k k1"></i><i class="hf-k k2"></i><i class="hf-d"></i></div>`; }
    L.classList.toggle('many', cells.length > 10); L.innerHTML = html;
  },
  clear() { const L = $('hitFrames'); if (L) L.innerHTML = ''; },
};

async function showWins(spin, isFree) {
  if (!spin.lines.length) return;
  trace('lines', { n: spin.lines.length, pay: spin.pay, total: spin.total });
  const hitCells = new Set();
  for (const w of spin.lines) for (const [r, h] of w.cells) hitCells.add(Board.key(r, h));
  for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) { const im = Board.reels[r].img(h), lose = !hitCells.has(Board.key(r, h));
    // a losing symbol stops its idle sway here: it eases back to rest from wherever the sway had it, it does not snap
    const tf = lose && !RM && im.animate ? getComputedStyle(im).transform : '';
    im.classList.toggle('s-shade', lose);
    if (tf && tf !== 'none' && tf !== 'matrix(1, 0, 0, 1, 0, 0)') im.animate([{ transform: tf }, { transform: 'none' }], { duration: 180, easing: 'ease-out' }); }   // dim the losing symbols only: shading whole cells left each winner on a brighter square (Oz)
  Board.baskets.forEach(b => b.el.classList.toggle('dimmed', !hitCells.has(Board.key(b.r, b.h))));
  for (const key of hitCells) { const [r, h] = key.split(':').map(Number), b = Board.baskets.get(key); Board.cell(r, h).classList.add('hit'); if (b) b.el.classList.add('winning'); }
  WinFrames.show([...hitCells].map(k => k.split(':').map(Number)));
  // Gate 5 pacing: every winning line shows at once (one highlight over all of them), the watches on a line add up into one
  // multiplier, then the money counts. Was one line at a time, about 0.5 s each.
  const order = spin.lines.slice().sort((x, y) => y.pay - x.pay || y.base - x.base || x.line - y.line);
  const hidePay = spoils(spin, isFree), base = spin.total - spin.pay;
  const big = spin.pay >= 2;
  if (spin.pay < 1) Sfx.winTiny(); else Sfx.winSmall();
  if (spin.pay >= 5 && !Show.tier) Hank.play(Hank.winClip(spin.pay));   // the win is known: he cheers anything worth 5x the bet or more, 10x or more with the jump for joy or the big win in turn (a tier win gets its own moment)
  const clips = [], groups = new Map(), add = (k, t) => { if (!groups.has(k)) groups.set(k, []); groups.get(k).push(t); }, cells = [];
  for (const key of hitCells) { const [r, h] = key.split(':').map(Number), c = Board.cell(r, h), b = Board.baskets.get(key); cells.push([r, h]);
    if (b) add('watch', { host: b.el, canvas: b.cv, hide: b.img });
    else { Board.reels[r].img(h).classList.add('s-hit'); add(SYM[spin.grid[r][h]], { host: c, canvas: c._cv, hide: Board.reels[r].img(h) }); } }
  const held0 = holdsFinal(spin, isFree), snap = !held0 && !(isFree && spin.pay >= peakX() && !Time.hold) && !(!isFree && Show.tier);   // v17: no card, no banner = a quick hit
  trace('snapWin', snap);
  groups.forEach((targets, k) => clips.push(Clips.play(k, targets, (snap && !Time.turbo ? SNAP.clip : 1.5) / Math.max(.6, brisk()), true)));   // a9: the hit clips run quicker at normal speed (bonus 2.5x, base 2x), never frantic; Turbo as before
  popCells({ cells });
  for (const w of order) { trace('line', { line: w.line, pay: w.pay, mult: w.mult });
    const vs = w.cells.map(([r, h]) => Board.baskets.get(Board.key(r, h))).filter(Boolean).map(b => +b.value), sum = vs.reduce((a, v) => a + v, 0);
    if (vs.length && sum !== +w.mult) trace('multMismatch', { line: w.line, mult: w.mult, shown: vs }); }   // round 4 streamer: the card's Best multi must be a multiplier the board showed
  lineLabel(order.length > 1 ? linesLabelHtml(spin, true) : lineLabelHtml(order[0], true));
  await wait(snap ? quick(SNAP.pre, 140) : quick(300, 300));
  await comboMulti(spin);
  const held = holdsFinal(spin, isFree);   // a8: the total this spin reaches belongs to the tier card that follows
  const peak = isFree && spin.pay >= peakX() && !Time.hold && !held;   // v19: the bar scales with the bonus (peakX, 74-moments.js)   // a8: no peak banner on the spin that reaches the final total (the tier card follows, and a peak above the card's opening tier read backwards)
  Sfx.line(); if (!peak) LinePops.show(order, hidePay);   // each line's money pops up over its own symbols and sits about 2 s (no pops under the peak banner)
  lineLabel(order.length > 1 ? linesLabelHtml(spin, hidePay) : lineLabelHtml(order[0], hidePay));
  if (peak) await Promise.all([peakBanner(spin), Meter.to(base + spin.pay, quick(1600, 900), true)]);
  else if (!held) await Meter.to(base + spin.pay, snap ? snapMs(spin.pay) : meterMs(spin.pay), isFree);   // a5: the count's length follows the win's size
  else await wait(meterMs(spin.pay));   // a8: the same beat, with no number moving
  trace('winCounted', { total: spin.total, text: Meter.text });
  if (isFree) { await wait(snap ? quick(SNAP.postFree, 300) : quick(950, 500)); return; }   // the timers tick about 0.95 s after the win has landed (a5: was 0.5 s, Gate 5 had cut it from 3 s)
  if (!big) { await wait(snap ? quick(SNAP.post, 120) : quick(450, 200)); return; }   // pocket change in the base game: the last clips finish under the next press
  await Promise.race([Promise.all(clips), wait(snap ? quick(SNAP.postBig, 300) : quick(1400, 400))]);   // a5: a base win of 2x or more holds up to 1.4 s (was 0.9 s)
}

// Several watches on one winning line add up to one multiplier (the math adds them: x2 + x25 pays x27). Their numbers fly together
// over the line and land as one big plaque before the money counts (Gate 5: the x27 moment was never shown).
async function comboMulti(spin) {
  const combos = [];
  for (const w of spin.lines.slice().sort((a, b) => b.mult - a.mult || b.pay - a.pay)) {
    const ws = w.cells.map(([r, h]) => Board.baskets.get(Board.key(r, h))).filter(Boolean);
    if (ws.length < 2 || !(w.mult > 1)) continue;
    if (combos.some(c => c.ws.length === ws.length && c.ws.every(b => ws.includes(b)))) continue;   // the same watches on another line
    const ps = ws.map(b => Board.cellCenter(b.r, b.h)), at = { x: ps.reduce((s, p) => s + p.x, 0) / ps.length, y: ps.reduce((s, p) => s + p.y, 0) / ps.length, w: ps[0].w, h: ps[0].h };
    if (combos.some(c => Math.abs(c.at.x - at.x) < at.w * 1.6 && Math.abs(c.at.y - at.y) < at.h * 1.3)) continue;   // one plaque per spot
    combos.push({ w, ws, at });
    if (combos.length >= 3) break;
  }
  if (!combos.length) return;
  const fly = $('fly'), d = quick(420, 420) / Math.max(rate(), .5), made = [], lent = [];
  for (const { w, ws, at } of combos) {
    trace('combo', { line: w.line, mult: w.mult, parts: ws.map(b => b.value) });
    for (const b of ws) {
      const r = b.token.getBoundingClientRect(), from = r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : Board.cellCenter(b.r, b.h);
      if (lent.includes(b) || !tokenText(b.value)) continue;   // a watch on two combos sends its number to one only; a plain watch has no number to send (A8-WINS)
      b.token.classList.add('lent'); lent.push(b);   // its plaque leaves with its chip: one number per watch at any moment (round 3: "x1 x15")
      const c = el('div', 'combo-chip'); c.dataset.from = b.r + ':' + b.h; c.textContent = 'x' + b.value; c.style.fontSize = at.h * .26 + 'px'; c.style.left = from.x + 'px'; c.style.top = from.y + 'px'; fly.appendChild(c); made.push(c);
      c.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${at.x - from.x}px),calc(-50% + ${at.y - from.y}px)) scale(1.25)`, opacity: 1, offset: .85 }, { transform: `translate(calc(-50% + ${at.x - from.x}px),calc(-50% + ${at.y - from.y}px)) scale(.6)`, opacity: 0 }], { duration: d, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' });
    }
  }
  await wait(quick(360, 360));
  for (const { w, ws, at } of combos) {
    const k = Math.max(0, Math.min(3, Math.log10(w.mult)));
    const p = el('div', 'combo', `<b>x${w.mult}</b>`);   // Oz 2026-11-29: "get rid of the multi math line but keep the total amount of multi"
    p.style.fontSize = at.h * (.4 + .12 * k) + 'px'; p.style.left = at.x + 'px'; p.style.top = at.y + 'px'; fly.appendChild(p); made.push(p); Numerals.paint(p.querySelector('b'));
    p.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.18)', opacity: 1, offset: .55 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }], { duration: quick(300, 300) / Math.max(rate(), .5), easing: 'ease-out', fill: 'forwards' });
    FX.burst(at.x, at.y, 'spark', 14);
  }
  Sfx.ping(Math.max(...combos.map(c => c.w.mult)));   // no board shake here: it would carry the fixed bonus bar with it
  await wait(Time.turbo ? 760 : Math.max(480, quick(760, 760)));   // a9: the combined plaque reads at least 0.48 s at normal speed (was 0.76 s)
  // the chips have already faded out on landing: they go now (fading them "from 1" flashed every number back up for a frame, a
  // second copy of each watch's multiplier), the big plaque fades, and the watches' own plaques come back once it has gone
  const fades = [];
  for (const p of made) if (p.isConnected) { if (p.classList.contains('combo-chip')) { p.remove(); continue; }
    fades.push(p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: quick(260, 260) / Math.max(rate(), .5), fill: 'forwards' }).finished.then(() => p.remove(), () => p.remove())); }
  Promise.all(fades).then(() => lent.forEach(b => b.token.classList.remove('lent')));
}

async function bagCelebration(spin) {
  const cells = []; for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) if (spin.grid[r][h] === 8) cells.push({ r, h });
  trace('bags', { n: cells.length, tier: spin.tier });
  say(`${holesWord(cells.length)}!`);
  Hank.play(Hank.vids.joy ? 'joy' : 'bigwin');   // the bonus is won: he jumps for joy (the big win while that clip is still loading)
  const targets = cells.map(c => ({ host: Board.cell(c.r, c.h), canvas: Board.cell(c.r, c.h)._cv, hide: Board.reels[c.r].img(c.h) }));
  Sfx.bagTrigger(cells.length); FX.shake(8);
  cells.forEach(c => { const p = Board.cellCenter(c.r, c.h); FX.burst(p.x, p.y, 'spark', 18); });
  await Clips.play('hole', targets, 1.5);
  say('');
}

// A Rush never starts by itself (Oz 2026-11-20: "hard stop every time"): the card waits for a fresh tap, a press of Spin or Space,
// autoplay and a held Spin included. Automated test browsers keep a timed start so their runs do not stall (?taps=1 makes them wait too).
function holdForStart(ms) {
  if (TEST_SPEED !== 1 || (navigator.webdriver && !Q.has('taps'))) return holdOrTap(ms);
  trace('waitStart'); const armed = performance.now() + 450;   // the tap that slammed the reels, or a key still held down, must not start it
  return new Promise(r => { tapResolve = () => { if (performance.now() >= armed) r(); }; }).then(() => { tapResolve = null; });
}
async function rushIntro(rush) {
  trace('rushIntro', { tier: rush.tier, name: rush.name, spins: rush.spins });
  Auto.stop(); if (typeof Hold !== 'undefined') Hold.end();
  UI.setRushing(true);
  // the Rush's backdrop must be a ready picture before it rolls in: a skipped trigger spin can get here before it has decoded
  // (on a cold first load the picture may still be downloading: it is near the front of the queue, give it a moment)
  { const bgName = BG_OF_TIER[rush.tier]; for (let i = 0; i < 25 && !Assets.bg(bgName); i++) await sleep(100);
    const u = Assets.bg(bgName); if (u) { if (typeof applyArt === 'function') applyArt(); const im = new Image(); im.src = u; animateRound.keep = im; await Promise.race([im.decode().catch(() => {}), sleep(700)]); } else trace('rushBgMissing', bgName); }
  await Hank.ready(['joy']);   // the intro card's Rabbit clip is in before the card comes up (Oz 2026-11-26: the card showed his plain rest pose)
  // a clock hand sweeps the screen; under it the base game is cleared away and the bonus's forest comes in
  await Stampede.run(rush.tier, () => {
    // Hank goes to rest here, under the copy of the old screen, not before it: the copy is a picture of him as he was, and on Engine
    // a clip that has just been rewound has no frame to photograph for a moment (he was missing from the outgoing screen, v45)
    Hank.idle(true);   // whatever he was doing in the spin that got here stops now: a skipped spin left him finishing old moves into the bonus (Oz 2026-11-23)
    Board.resetFx(); Board.clearBaskets();
    setStage(rush.tier);
    const art = titleArt(rush.tier);   // the Rush's drawn title (three-star review: "the LUNCH RUSH thing looks rather low quality"); typed name if it is missing
    const name = bonusName(rush), holes = (BONUS[rush.tier] || {}).holes || '';
    overlay('intro tier-' + rush.tier, `${cardRabbit('intro')}<div class="ov-kick">${Letters.line(holes, 'Rabbit Holes')}</div>${art ? `<div class="ov-plate"><img class="ov-title" src="${art}" alt=""><span class="ov-plate-name">${Letters.html(name)}</span></div>` : `<div class="ov-big ov-standin">${Letters.html(name)}</div>`}<div class="ov-num">${Letters.line(+rush.spins, 'Free Spins')}</div><div class="ov-sub">Every watch keeps its multiplier and counts down. When its time is up, it vanishes. <b class="ov-maxwin">Win up to ${fmtPlain(GAME.maxWin || 33333)}x</b></div><span class="ov-tap">Tap to start</span>`);
    Letters.paintLines($('moment'));   // b1: the drawn numerals on the holes and free spins lines
  });
  // the bonus has started: he jumps for joy (Oz 2026-11-26), and keeps at it while the card waits for the tap: one pass and then the
  // rest pose left the card on his plain frightened pose
  let introDone; const introClosed = new Promise(r => { introDone = r; });
  Sfx.rush(rush.tier); Hank.playUntil('joy', introClosed);
  await holdForStart(1900);
  introDone(); overlayOff();
}

async function freeSpin(spin, rush, runningX) {
  // the bar's Total is the WIN box's own figure (Meter paints both), so the two never disagree
  rushbar(`<span class="rbL"><span class="rn">${esc(bonusName(rush))}</span></span><i class="rbG"></i><span class="rbR"><span class="rs">Spin <b>${+spin.spin}</b> of ${+spin.of}</span></span>`);   // a14 (reviewer): no Total here, the WIN plate between the two already shows the bonus total   // a7 (Oz): no watch strip, the bar keeps the bonus name, spin count and total
  trace('free', { spin: spin.spin, of: spin.of, tier: spin.tier, carried: (spin.carried || []).length });
  if (spin.carried) Board.reconcile(spin.carried);   // the watches still ticking from the last spin (already ticked down on screen)
  Strip.newSpin(); Strip.draw();
  // the last-spin warning: a watch on its last spin ticks softly as this spin starts (its digit already pulses red). The Rabbit
  // keeps still: he reacts when its time is up, not before (art pass 2)
  if ([...Board.baskets.values()].some(b => b.left === 1)) Sfx.softTick();
  await playReels(spin, true);
  await rerollBaskets(spin);
  await runToss(spin);
  Board.reconcile(spin.baskets);
  { let sum = 0; Board.baskets.forEach(b => { sum += +b.value || 0; }); Sfx.musicHeat(Math.min(1, Math.log10(1 + sum) / Math.log10(251))); trace('musicHeat', sum); }   // v19: the bonus music builds with the multipliers on the board
  await showWins(spin, true);
  if (!holdsFinal(spin, true)) await Meter.to(spin.total, quick(320, 320), true);
  await tickDown(spin);
  if (spin.lines.length) Board.resetFx();
  await wait(spin.lines.length ? quick(380, 80) : quick(440, 230));   // a5: a calmer beat between free spins (was 0.08 or 0.23 s)
}

// Hank starts winding up here and keeps throwing until runToss releases him on the last basket
async function bigOrderTakeover() {
  trace('bigOrder');
  let release; const lastThrow = new Promise(r => { release = r; });
  const t0 = performance.now();
  Hank.playUntil('bigorder', lastThrow);
  overlay('takeover', `<div class="ov-big">${Letters.html("Time's Up!")}</div><div class="ov-sub">Every watch he owns, all at once</div>`);
  Sfx.bigOrder(); FX.shake(16);
  await wait(1400);
  overlayOff();
  return { t0, release };
}

async function paidSpin(spin) {
  const takeover = await playReels(spin, false);
  if (spin.kind === 'bait') trace('bait');
  if (spin.kind === 'order') { say('Running Late!'); await wait(350); }
  try { await runToss(spin, takeover, !takeover && spin.i !== -1 && isDudThrow(spin)); } finally { if (takeover) takeover.release(); }
  Board.reconcile(spin.baskets);
  await showWins(spin, false);
  if (spin.kind === 'bait') await baitMiss(spin);
  if (spin.kind === 'trigger') await bagCelebration(spin);
  if (!spin.lines.length && spin.kind !== 'trigger' && spin.kind !== 'bait') await wait(180);
}

async function baitMiss(spin) {
  for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) if (spin.grid[r][h] === 8) { Board.reels[r].img(h).classList.remove('s-pop'); Board.reels[r].img(h).classList.add('s-dead'); }
  // A miss gets NO reaction (Oz 2026-11-20, after player feedback: "there shouldn't be any disappointing moments in the game, sad trombones
  // will only make the player rage"): no losing sound, no slumping Hank, no card. The Bags grey out and the game moves on.
  await holdOrTap(LottoMode ? 160 : 450);
}

async function lotteryIntro(mode) {
  const label = GAME.modes.find(m => m.name === mode).label;
  trace('lottery', mode);
  Board.resetFx(); Board.clearBaskets();
  say('Now or never.');
  overlay('lotto', `<img class="ov-bag" src="${Assets.sym(8)}" alt=""><div class="ov-big">${Letters.html(label)}</div><div class="ov-sub">Five Rabbit Holes, or nothing</div>`);
  Sfx.tease();
  await holdOrTap(1200);
  overlayOff(); say('');
}

// Lunch and Dinner buys come with no trigger spin from the server (the Rush is the whole round), so the game shows one:
// k Bags on k different reels and a board with no line win on it. It pays nothing and changes nothing; the Rush that follows is the server's.
const BUY_BAGS = { LUNCH: 3, DINNER: 4 };
function buyTriggerSpin(k) {
  const lines = GAME.lines || [];
  for (let t = 0; ; t++) {
    const grid = [...Array(R)].map(() => [...Array(H)].map(() => (Math.random() * 8) | 0));
    const reels = [0, 1, 2, 3, 4].sort(() => Math.random() - .5).slice(0, k);
    for (const r of reels) grid[r][(Math.random() * H) | 0] = 8;
    const pays = lines.some(L => { const s = grid[0][L[0]]; if (s === 8) return false; let n = 1; while (n < R && grid[n][L[n]] === s) n++; return n >= 3; });
    if (!pays || t > 500) return { kind: 'trigger', i: -1, grid, bags: k, tier: k - 2, lines: [], baskets: [], toss: null, pay: 0, total: 0, rawPay: 0 };
  }
}

async function animateRound(round) {
  const st = round.state, modeDef = GAME.modes.find(m => m.name === round.mode);
  trace('round', { betID: round.betID, mode: round.mode, branch: st.branch, spins: st.spins.length, total: st.total, capped: st.capped, active: round.active });
  Show = { bet: round.amount, finalX: st.total, tier: round.payout > 0 ? tierOf(st.total, st.capped) : null, paidX: modeDef && modeDef.cost >= 100 ? modeDef.cost : 0, rushTier: st.rush ? +st.rush.tier || 0 : 0 };   // a bought Rush shows its ticket next to the running total (Degen Dave: 62% of bought Late Nights pay back less than the ticket)
  { const lv = Show.tier ? Show.tier.lv : -1; if (st.rush) { Scenes.load('intro-' + st.rush.tier, undefined, true); Scenes.load('end', undefined, true); } for (let i = 0; i <= lv; i++) Scenes.load(SCENE_LV[i], undefined, true); }   // this round's card scenes jump the queue
  if (st.rush) { const u = Assets.bg(BG_OF_TIER[st.rush.tier]); if (u) { const im = new Image(); im.src = u; (animateRound.keep = im).decode().catch(() => {}); } }   // the Rush backdrop decodes while the trigger spin plays, not on the frame it fades in (Olly fix 7)
  // sprites: a rare Hank clip this round will play is decoded now, before anything moves; decoded mid-takeover it froze the screen for 267 ms (Olly fix 4)
  if (SPRITES) { const need = []; if (st.spins.some(isBigOrder)) need.push('bigorder'); if (st.capped) need.push('max');
    const vs = need.map(n => Hank.vids[n]).filter(Boolean); vs.forEach(v => { v.used = performance.now(); });   // marked as just used, or the budget trim releases one while the other decodes
    if (vs.length) await Promise.race([Promise.all(vs.map(v => v.load())), sleep(600)]); }
  for (const [c, need] of [['joy', !!Show.tier || !!st.rush || st.total >= 10], ['bigwin', !!Show.tier || !!st.rush || st.total >= 5], ['max', !!st.capped], ['flinch', !!st.rush], ['bait', st.spins.some(s => s.bags >= 2)]]) if (need) Hank.lazy(c);
  // a7 bait, iPhone (sprite sheets): the bait sheet was decoded only when the near trigger played it, so Petrik's nervous look came in
  // 0.1 to 0.2 s after the second Rabbit Hole (one more frame of rest pose on a slow phone). It decodes now, while the reels run; not
  // awaited, so the spin never waits for it
  if (SPRITES && st.spins.some(s => s.bags >= 2) && Hank.vids.bait) { const v = Hank.vids.bait; v.used = performance.now(); v.load(); }
  setStage(0); rushbar(null); overlayOff(); Meter.reset();
  LottoMode = LOTTERY.has(round.mode) ? round.mode : null;
  // the "What's in the bag?" card comes up when the mode is first played and again after a Rush, not on every spin of a run
  // (Oz 2026-11-20: "that shows every bag or nothing spin, kinda annoying")
  if (!LottoMode) lottoIntroFor = null;
  // Bag Or Nothing has no card at all (Oz 2026-11-21: "we dont need it at all"); Mystery Bag keeps its one card per run
  else if (round.mode !== 'BON' && lottoIntroFor !== round.mode) { lottoIntroFor = round.mode; await lotteryIntro(round.mode); }
  if (st.rush) lottoIntroFor = null;
  // a bought Rush still lands its Bags first, like one won in play. Math v9: a Lunch or Order Up buy can be the max win instead
  // (state.branch 'max', one 'max' spin, no Rush); it skips the Bags and plays Hank's Big Order takeover like Bag Or Nothing's max
  if (BUY_BAGS[round.mode] && st.branch !== 'max') await paidSpin(buyTriggerSpin(BUY_BAGS[round.mode]));
  let needIntro = !!st.rush, runningX = 0;
  for (const spin of st.spins) {
    if (spin.kind === 'free') { if (needIntro) { needIntro = false; await rushIntro(st.rush); } await freeSpin(spin, st.rush, runningX); }
    else await paidSpin(spin);
    runningX = spin.total;
  }
  if (st.rush && !needIntro) {
    // the bonus is over: every watch still ticking is out of time, and goes in one puff before the total
    const left = [...Board.baskets.values()];
    if (left.length && !st.capped) { await wait(200); Sfx.vanish(); left.forEach(b => Board.vanish(b)); trace('bonusEndVanish', left.length); await wait(560); }
    Sfx.rushEnd();
  }
  return modeDef;
}

function tierOf(x, capped) { if (capped || x >= GAME.maxWin) return { lv: 4, name: MAX_TIER_NAME }; let t = null; WIN_TIERS.forEach(([min, name], i) => { if (x >= min) t = { lv: i, name }; }); return t; }

// Big win count-up: it starts at the first tier and climbs, upgrading the title each time the count passes the next tier (Oz 2026-11-13).
// Each tier gets its own stretch of counting, so a Family Meal takes longer to land than a Nice Bag. A tap or a slam jumps to the end.
// a5 (Oz 2026-11-27: "the win screen count-up needs to be much slower, and it has to go through every single version of art and make
// sure it changes correctly with the words and everything"): at normal speed every leg counts longer (TIER_SEG), the count holds on
// each threshold (TIER_HOLD) while the new tier lands, and the last leg runs 70% of a leg plus the share of its tier the win covers
// (a win just over a threshold does not crawl a whole leg for a few cents). At each threshold one call (tierStep) switches everything together: the card
// class, the painted frame, the painted scene, the drawn tier word, the tier's own fanfare and count bell, the shake, and at Time's
// Up the Rabbit's faint (he jumps for joy on every tier below it). Turbo keeps the old legs and almost no hold.
const TIER_SEG = { calm: [2400, 2800, 3200, 3600, 4200], fast: [1300, 1500, 1900, 2300, 3000] };   // counting time inside each tier
const TIER_HOLD = { calm: [650, 700, 750, 800, 1000], fast: [120, 120, 120, 120, 160] };          // the count waits on a threshold
const tierPose = lv => (lv === 4 ? 'max' : 'joy');
// a8 (mock reviews r1, r2): a bonus's tier card no longer recounts the whole bonus from $0 (11.5 s on a 310x Tea Party). It opens on
// the figure the bar's Total was showing, at that figure's own tier (an 89x total opened on "Curious" right after a 52x spin's
// "Curiouser" banner), and counts the rest in about 2 to 3.6 s, still stepping through every tier it crosses. A base-game tier card
// still counts from zero (nothing showed its figure first). Turbo keeps it short.
const CHAIN_MS = { calm: [2000, 3600, 700], fast: [900, 1500, 300] };   // [shortest, longest, added per tier crossed]
const CHAIN_HOLD = { calm: 380, fast: 100 };
async function showTier(round, tier, chain) {   // chain: a bonus end card follows, so this card hands over without its own tap (one tap for the whole ending)
  trace('tier', { name: tier.name, total: round.state.total, payout: round.payout });
  const total = round.state.total, lv = tier.lv;
  const start = chain ? Math.max(0, Math.min(total, Meter.shown || 0)) : 0;   // x-bet the card opens on: what the bar was showing
  let steps = WIN_TIERS.map(([min, name], i) => ({ lv: i, name, min })).filter(t => t.min <= total && t.lv <= lv);
  if (lv === 4) steps.push({ lv: 4, name: tier.name, min: Math.min(total, GAME.maxWin) });
  if (!steps.length) steps.push({ lv, name: tier.name, min: 0 });
  { let i0 = 0; steps.forEach((t, i) => { if (t.min <= start && (t.lv < 4 || start >= total)) i0 = i; }); steps = steps.slice(i0); }   // tiers the opening figure has already passed are not replayed
  const segMs = calm(TIER_SEG.calm, TIER_SEG.fast), holdMs = calm(TIER_HOLD.calm, TIER_HOLD.fast);
  // the card's Rabbit clips and every frame picture this climb will show are in before it comes up, so a switch never waits on a download
  const frames = [...new Set(steps.map(t => tierArt(t.lv)).filter(Boolean))].map(u => { const im = new Image(); im.src = u; return im.decode ? im.decode().catch(() => {}) : null; });
  await Promise.all([Hank.ready(lv === 4 ? ['joy', 'max'] : ['joy']), Promise.race([Promise.all(frames), sleep(900)])]);
  overlay('tierwin lv' + steps[0].lv, `${cardRabbit(lv === 4 ? 'max' : 'std')}<div class="ov-tierart" id="tierArt">${tierArt(steps[0].lv) ? `<img id="tierFrame" src="${tierArt(steps[0].lv)}" alt="">` : ''}<div class="ov-big" id="tierName">${Letters.html(steps[0].name)}</div></div><div class="ov-num" id="tierNum">$0.00</div><div class="ov-sub" id="tierSub"></div>`);
  Sfx.fanfare(steps[0].lv); FX.shake(6 + steps[0].lv * 3);
  const stopBed = () => {};   // Time's Up: the big win sting carries the moment, no bed under it
  let closed; const whenClosed = new Promise(r => { closed = r; });
  // a clip starts only once its event has happened: on a max win he cheers while the count climbs and faints only when it reaches Time's Up
  let fainted = false; const faint = () => { if (fainted) return; fainted = true; Hank.playUntil('max', whenClosed, { tail: 2 }); };
  Hank.playUntil('joy', whenClosed);   // he jumps for joy while the count climbs (Oz 2026-11-26)
  const num = $('tierNum'), ov = momentEl();
  trace('tierStep', { i: 0, lv: steps[0].lv, name: steps[0].name, scene: SCENE_LV[steps[0].lv], frame: tierArt(steps[0].lv).split('?')[0], pose: tierPose(steps[0].lv), sound: 'fanfare' + steps[0].lv, why: 'open' });
  // the count runs in x-bet: from the opening figure to the next tier, then tier to tier, then to the round total
  const marks = steps.map(t => Math.max(t.min, start)).concat([total]).filter((x, i, a) => i === 0 || x > a[i - 1]);
  const legs = []; let from = start;
  marks.forEach((to, i) => {
    if (to > from) {
      const tl = i === 0 ? 0 : Math.min(4, steps[Math.min(i, steps.length) - 1].lv); let ms = segMs[tl];   // leg i counts inside the tier reached at its start
      if (i === marks.length - 1 && i > 0 && tl < 4) {   // the last leg: 70% of a leg, up to a whole one as the win nears the next tier
        const ceil = tl < 3 ? WIN_TIERS[tl + 1][0] : GAME.maxWin, share = Math.max(0, Math.min(1, (to - from) / Math.max(1e-9, ceil - from)));
        ms = Math.round(ms * (0.7 + 0.3 * share));
      }
      legs.push({ from, to, ms, hold: i > 0 && i < marks.length - 1 });   // a leg that ends on the next tier's threshold holds there
    }
    from = to;
  });
  let chainHold = null;
  if (chain && legs.length) {   // a8: the bonus card shares one short budget across its legs, by how far each one counts
    const [lo, hi, per] = calm(CHAIN_MS.calm, CHAIN_MS.fast), nh = legs.filter(L => L.hold).length; chainHold = calm(CHAIN_HOLD.calm, CHAIN_HOLD.fast);
    const budget = Math.max(lo * .6, Math.min(hi, lo + per * nh) - nh * chainHold), span = legs.reduce((a, L) => a + (L.to - L.from), 0) || 1;
    legs.forEach(L => { L.ms = Math.max(calm(380, 160), Math.round(budget * (.35 / legs.length + .65 * (L.to - L.from) / span))); });
  }
  // a8: each leg's speed is continuous: a leg after a hold starts from rest, a leg into a hold (and the last one) slows into it, so
  // the figure never leaps on the first frame after a tier switch
  legs.forEach((L, i) => { L.ease = [i > 0, L.hold || i === legs.length - 1]; L.ms = slowCount(L.ms); });
  const ease = k => k * k;   // a13 (Oz: "the count up starts slow and speeds up as it goes along"): every leg accelerates, then lands
  let shown = 0, jumped = false;
  // one switch for everything that belongs to a tier: class, frame, scene, word, sound, shake and pose, all in the same frame
  const tierStep = (i, why) => {
    const t = steps[i]; shown = i; ov.className = 'on tierwin lv' + t.lv;
    const f = $('tierFrame'), u = tierArt(t.lv); if (f && u && f.getAttribute('src') !== u) f.src = u;
    Scenes.show(SCENE_LV[t.lv]); const n = $('tierName'); Letters.set(n, t.name); n.classList.remove('up'); void n.offsetWidth; n.classList.add('up');
    // a7 (Oz: "the trumpet fanfare on a big win is whats overlapping"): every tier shares one 9.7 s fanfare recording, so the
    // card plays it once when it opens (above) and lets it run; a step up no longer restarts it over its own tail.
    Sfx.countHit(t.lv); FX.shake(6 + t.lv * 3); if (t.lv === 4) faint();
    trace('tierUp', { name: t.name });
    trace('tierStep', { i, lv: t.lv, name: t.name, scene: SCENE_LV[t.lv], frame: (u || '').split('?')[0], pose: tierPose(t.lv), sound: 'once', money: num.textContent, why });
  };
  const tap = new Promise(r => { tapResolve = () => { jumped = true; r(); }; });
  const countTo = x => { num.textContent = fmtMoney(Math.round(round.payout * Math.min(1, x / total))); Numerals.paint(num); while (shown + 1 < steps.length && x >= steps[shown + 1].min) tierStep(shown + 1, 'count'); };
  if (start > 0) countTo(start);   // a8: the card opens on the figure the bar was showing
  await Promise.race([tap, (async () => {
    if (!legs.length) await wait(calm(700, 250));   // nothing left to count: the card still reads for a beat before it lands
    for (const L of legs) {
      if (jumped || !num.isConnected) return;
      // progress follows the clock times rate() frame by frame, so a Spin press mid-count (x6) speeds the rest of it up
      await new Promise(res => {
        let k = 0, last = performance.now(), nextTick = last;
        const step = () => {
          if (jumped || !num.isConnected) return res();
          const now = performance.now(); k = Math.min(1, k + countDt(now, last) * rate() / L.ms); last = now;
          countTo(L.from + (L.to - L.from) * ease(k, L.ease));
          if (now >= nextTick && k < 1) { nextTick = now + 80; Sfx.tick(); }
          if (k < 1) requestAnimationFrame(step); else res();
        };
        step();
      });
      if (L.hold && !jumped && num.isConnected) { trace('tierHold', { lv: steps[shown].lv, ms: chainHold != null ? chainHold : holdMs[steps[shown].lv] }); await wait(chainHold != null ? chainHold : (holdMs[steps[shown].lv] || 0)); }   // the new word, scene and sound land; the number waits on them
    }
  })()]);
  tapResolve = null;
  const last = steps[steps.length - 1];
  if (shown < steps.length - 1) tierStep(steps.length - 1, 'skip');   // a tap past one or more tiers: straight to the last one, with its own sound once
  else { ov.className = 'on tierwin lv' + last.lv; Letters.set($('tierName'), last.name); Scenes.show(SCENE_LV[last.lv]); const f = $('tierFrame'), u = tierArt(last.lv); if (f && u && f.getAttribute('src') !== u) f.src = u; }
  num.textContent = fmtMoney(round.payout); Numerals.paint(num); $('tierSub').innerHTML = `${fmtX(total)} your bet${round.state.capped ? ' &middot; Max win reached' : ''}`;
  trace('tierLanded', { text: num.textContent, name: last.name, jumped });
  Sfx.countHit(last.lv); FX.shake(8 + last.lv * 3); if (last.lv === 4) faint();
  if (chain) await holdOrTap(jumped ? 300 : calm(1300, 900));
  else { $('tierSub').insertAdjacentHTML('beforeend', '<span class="ov-tap">Tap to continue</span>'); await holdForTap(jumped ? 1200 : 1600 + last.lv * 500); }
  stopBed(); overlayOff(); closed(); Hank.idle();
}

// The bonus end card (Gate 5, in place of the FRIES receipt): full screen over the bonus's own backdrop, the bonus title plaque,
// a big count-up of the total, spins played, the best multiplier and the whole Rabbit. No round number, no ticket price.
// count: no tier card came first. a8 (r2: "the count-up replays it"): the count starts from the figure the bar's Total was already
// showing (all of it, in practice), so the total lands at once instead of counting from $0 again; after a tier card it lands at once too.
// The first tap lands the number, the next one closes the card.
async function showReceipt(round, modeDef, ms, count) {
  const st = round.state, free = st.spins.filter(s => s.kind === 'free'), tier = st.rush ? st.rush.tier : 0;
  trace('receipt', { betID: round.betID, payout: round.payout, total: st.total, spins: st.spins.length });
  const thrown = free.reduce((n, s) => n + (s.toss ? s.toss.steps.filter(x => !x.bounce).length : 0), 0);
  // the best multiplier a win was paid at (watches on a line add up); a bonus with no multiplied win shows its best watch
  let best = 0; for (const s of free) for (const w of s.lines || []) best = Math.max(best, +w.mult || 0);
  if (best <= 1) for (const s of free) for (const b of s.baskets || []) best = Math.max(best, +b.value || 0);
  const art = titleArt(tier), name = st.rush ? bonusName(st.rush) : modeDef.label, bg = Assets.bg(BG_OF_TIER[tier] || 'base');
  const cheer = round.payout >= round.amount * modeDef.cost;
  const rcFrom = count && st.total > 0 ? Math.max(0, Math.min(1, (Meter.shown || 0) / st.total)) : 1;   // a8: the share of the total already on screen
  if (cheer) await Hank.ready(['joy']);   // the end card's cheer is in before the card comes up
  const o = overlay('endcard tier-' + tier, `${cardRabbit('std')}<div class="ec-body">
    <div class="ec-head">${Letters.html("Time's Up!")}</div>
    ${art ? `<div class="ov-plate"><img class="ov-title" src="${art}" alt=""><span class="ov-plate-name">${Letters.html(name)}</span></div>` : `<div class="ov-big ov-standin">${Letters.html(name)}</div>`}
    <div class="ec-lbl">Total win</div>
    <div class="ec-num" id="rcpWin">${fmtMoney(Math.round(round.payout * rcFrom))}</div>
    ${st.capped ? '<div class="ec-max">Max win reached</div>' : ''}
    <div class="ec-stats"><div><b>${free.length || st.spins.length}</b><span>Spins played</span></div><div><b>${best > 0 ? 'x' + fmtPlain(best) : '-'}</b><span>Best multi</span></div><div><b>${thrown}</b><span>Watches thrown</span></div></div>
    <span class="ov-tap">Tap to continue</span></div>`);
  if (bg) o.style.setProperty('--ecbg', `url("${bg}")`);
  // the total is in: he cheers for as long as the card is up (one cheer and then the rest pose read as a still Rabbit on the card,
  // Oz 2026-11-26); a total under the ticket gets his rest pose
  let rcDone; const rcClosed = new Promise(r => { rcDone = r; });
  if (cheer) Hank.playUntil('joy', rcClosed); else Hank.idle(true);
  const num = $('rcpWin'); Numerals.paint(num); let jumped = false;
  if (round.payout > 0 && count && rcFrom < .999) {
    const tap = new Promise(r => { tapResolve = () => { jumped = true; r(); }; });
    await Promise.race([tap, new Promise(res => { let last = performance.now(), k = 0; const d = slowCount(calm(Math.min(3000, Math.round(1400 + 1600 * (1 - rcFrom))), 900)); let nextTick = last;   /* a8: only the part not yet shown counts, 1.4 to 3 s */
      const step = () => { if (jumped || !num.isConnected) return res(); const now = performance.now(); k = Math.min(1, k + countDt(now, last) * rate() / d); last = now;
        num.textContent = fmtMoney(Math.round(round.payout * (rcFrom + (1 - rcFrom) * k * k))); Numerals.paint(num);
        if (now >= nextTick && k < 1) { nextTick = now + 80; Sfx.tick(); }
        if (k < 1) requestAnimationFrame(step); else res(); }; step(); })]);
    tapResolve = null;
  }
  if (num.isConnected) { num.textContent = fmtMoney(round.payout); Numerals.paint(num); num.classList.add('landed'); if (round.payout > 0) { Sfx.countHit(0); FX.shake(6); } }
  trace('receiptCounted', { text: fmtMoney(round.payout), jumped });
  await holdForTap(ms);
  rcDone(); overlayOff();
}

// Round end: settle first, then celebrate, so a reload after this point has nothing left to replay.
// What the server just said stays off the screen until the reveal is over.
async function settleRound(round, modeDef) {
  let settled = null;
  if (round.active) { settled = await endRoundSafely(); trace('endRound', { betID: round.betID }); }
  const st = round.state, tier = Show.tier, isBuy = modeDef.cost >= 100, sawRush = !!st.rush;
  if (!round.preview) UI.noteRound(modeDef, round);
  rushbar(null);
  try { if (tier) await showTier(round, tier, sawRush); }
  finally {
    Meter.set(round.payout > 0 ? fmtMoney(round.payout) : '$0.00');
    if (settled) UI.setBalance(settled.balance);
  }
  const dead = !tier && isBuy && st.branch !== 'bait' && st.total < modeDef.cost * 0.25;
  if (dead) trace('deadBuy', { total: st.total });   // a buy that paid next to nothing: nothing is said or played about it (Oz 2026-11-20)
  if (sawRush) await showReceipt(round, modeDef, tier ? 1500 : 3400, !tier);
  if (!(dead && !sawRush)) {   // an Order Up dud keeps its line instead of being replaced at once
    const paid = round.payout > 0 && !tier && fmtMoney(round.payout) !== '$0.00', under = paid && round.payout < round.amount * modeDef.cost;
    say(paid ? (under ? `Back ${fmtMoney(round.payout)}` : `Paid ${fmtMoney(round.payout)}`) : '');   // less than the stake is not sold as a win
  }
  if (sawRush && tier) await Stampede.out(tier, () => setStage(0)); else setStage(0);   // a14: the way back to base gets its own cover
}

// ---- 72-stampede.js
// The way into a bonus (Time's Up, replaces the FRIES stampede): a clock wipe. A gold clock hand sweeps once round the whole
// screen and night follows it in; with the screen covered, the base game is swapped for the bonus forest; then the hand goes round
// again and the night follows it out. Drawn on one canvas, so there is no seam between the two scenes to see (polish bar s7 line 12):
// only the night and the hand cross the screen. Ticks follow the hand. Name kept (Stampede) so the director's calls stay.
// a14 (Oz 2026-11-29: new bonus places and transitions): a bonus may register its own full-screen cover. COVERS[tier](tier, swap) runs
// the way in (swap() changes the stage while the screen is covered); COVERS.out(tier, swap) the way back to the base forest after the
// total-win card. A tier with no cover keeps the clock wipe / hole fall below; no COVERS.out keeps the plain cut.
const COVERS = {};
const Stampede = {
  busy: false,
  async out(tier, swap) {
    if (RM || this.busy || !COVERS.out) { swap(); return; }
    this.busy = true; trace('stampede', { tier, kind: 'out' });
    try { await COVERS.out(tier, swap); } finally { this.busy = false; }
  },
  ready() { return true; },
  async run(tier, swap) {
    tier = Math.max(1, Math.min(3, tier | 0));
    if (RM || this.busy) { trace('wipeSkipped', { rm: RM }); swap(); return; }
    if (COVERS[tier]) { this.busy = true; trace('stampede', { tier, kind: 'cover' + tier }); try { await COVERS[tier](tier, swap); } finally { this.busy = false; } return; }
    const hole = Letters.holeImg();   // the painted rabbit hole is in (letters art): fall down it instead of the clock wipe
    if (hole) { this.busy = true; trace('stampede', { tier, kind: 'holeWipe' }); try { await holeWipe(tier, swap, hole); } finally { this.busy = false; } return; }
    this.busy = true; trace('stampede', { tier, kind: 'clockWipe' });
    const k = Time.sup ? 2 : Time.turbo ? 1.5 : 1, D = (1500 + tier * 150) / k / TEST_SPEED;   // turbo is 1.5 times as fast and Super Turbo twice
    const host = el('div', 'lv' + tier); host.id = 'stampede'; const cv = el('canvas', 'stm-wipe'); host.appendChild(cv); document.body.appendChild(host);
    const W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr;
    const x = cv.getContext('2d'); x.scale(dpr, dpr);
    const cx = W / 2, cy = H / 2, R = Math.hypot(W, H) * .6, T0 = -Math.PI / 2;
    const ease = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    let swapped = false, ticks = 0;
    await new Promise(done => {
      const t0 = performance.now();
      const frame = now => {
        const q = Math.min(1, (now - t0) / D);
        // 0 to .46: the night sweeps in behind the hand; .46 to .54: covered (the swap happens here); .54 to 1: the hand sweeps it out
        const inP = ease(Math.min(1, q / .46)), outP = q < .54 ? 0 : ease(Math.min(1, (q - .54) / .46));
        const a0 = T0 + outP * Math.PI * 2, a1 = T0 + inP * Math.PI * 2, hand = q < .5 ? a1 : a0;
        x.clearRect(0, 0, W, H);
        if (a1 > a0 + .0005) { x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, R, a0, a1); x.closePath();
          const g = x.createRadialGradient(cx, cy, 0, cx, cy, R); g.addColorStop(0, '#1E2A33'); g.addColorStop(.55, '#121B24'); g.addColorStop(1, '#0D1218'); x.fillStyle = g; x.fill();
          // a faint ring of 12 marks on the dial (no numbers: the art carries none), only where the night is
          x.save(); x.clip(); x.strokeStyle = 'rgba(111,135,148,.35)'; x.lineWidth = Math.max(2, Math.min(W, H) * .006);
          const rr = Math.min(W, H) * .36; for (let i = 0; i < 12; i++) { const a = T0 + i / 12 * Math.PI * 2; x.beginPath(); x.moveTo(cx + Math.cos(a) * rr * .9, cy + Math.sin(a) * rr * .9); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); x.stroke(); }
          x.restore(); }
        if (q < .46 || q > .54) {   // the gold hand, with a soft glow
          const hx = cx + Math.cos(hand) * R, hy = cy + Math.sin(hand) * R, w = Math.max(4, Math.min(W, H) * .012);
          x.save(); x.lineCap = 'round'; x.shadowColor = '#F0B429'; x.shadowBlur = w * 3; x.strokeStyle = '#0D1218'; x.lineWidth = w * 1.9; x.beginPath(); x.moveTo(cx, cy); x.lineTo(hx, hy); x.stroke();
          x.shadowBlur = 0; x.strokeStyle = '#F0B429'; x.lineWidth = w; x.beginPath(); x.moveTo(cx, cy); x.lineTo(hx, hy); x.stroke();
          x.fillStyle = '#B8841A'; x.beginPath(); x.arc(cx, cy, w * 2.2, 0, Math.PI * 2); x.fill(); x.fillStyle = '#F0B429'; x.beginPath(); x.arc(cx, cy, w * 1.3, 0, Math.PI * 2); x.fill(); x.restore(); }
        const tickN = Math.floor((q < .5 ? inP : 1 + outP) * 8); if (tickN > ticks) { ticks = tickN; Sfx.tick(); }
        if (!swapped && q >= .46) { swapped = true; try { swap(); } catch (e) { trace('stampedeSwapError', String(e)); } }
        if (q < 1) requestAnimationFrame(frame); else done();
      };
      requestAnimationFrame(frame);
    });
    host.remove(); this.busy = false;
  },
};

// ---- 73-cover-a.js
// a14 cover A (Oz 2026-11-29: new bonus places and transitions). Two full-screen covers that plug into the COVERS hook in 72-stampede.js:
//   COVERS[1]  "Down The Rabbit Hole": the screen tips over the painted hole, which opens until it covers everything (the swap happens
//              there, in the dark), then we fall through the tunnel with watches and teacups tumbling past, and drop out of the bottom
//              of it into the bonus forest (the dark lifts off the top of the screen).
//   COVERS.out the way back to the base forest after any bonus: a pocket-watch lid swings down over the screen and snaps shut (the swap
//              happens under it), then swings open on the forest.
// Both draw on one canvas over the whole screen (#stampede), so Petrik and the board never move. Every image is decoded at load and
// cut into small ready canvases; a missing piece just leaves it out. Turbo 1.5x and Super Turbo 2x faster, like the clock wipe.
const CoverA = {
  im: {}, watch: null, cup: null, lids: new Map(),
  init() {
    for (const p of ['assets/sym/watch.webp', 'assets/symidle/hat-cup.webp']) {
      const e = MANIFEST.find(x => x.p === p); if (!e) continue;
      const im = new Image(); im.src = Assets.urls[p] || `${p}?v=${e.v}`; this.im[p] = im;
      (im.decode ? im.decode() : Promise.resolve()).then(() => this.cut(p, im)).catch(() => {});
    }
  },
  // the watch tile without its slab: a round cut of the case; the teacup: its box in the hat's idle art
  cut(p, im) {
    if (!im.naturalWidth) return;
    const c = document.createElement('canvas'), x = c.getContext('2d');
    if (p.endsWith('watch.webp')) {
      const s = im.naturalWidth / 360, r = 100 * s; c.width = c.height = Math.ceil(r * 2);
      x.beginPath(); x.arc(r, r, r, 0, Math.PI * 2); x.clip(); x.drawImage(im, 183 * s - r, 190 * s - r, r * 2, r * 2, 0, 0, r * 2, r * 2);
      this.watch = c;
    } else {
      const k = im.naturalWidth / 321, bx = 116 * k, by = 3 * k, bw = 146 * k, bh = 102 * k;   // the cup's box in hat-cup (321 x 340)
      c.width = Math.ceil(bw); c.height = Math.ceil(bh); x.drawImage(im, bx, by, bw, bh, 0, 0, bw, bh);
      this.cup = c;
    }
  },
  // the pocket-watch lid, drawn once per screen size at 0.6 scale (it is soft engraving, upscaling does not show)
  lid(R) {
    const key = Math.round(R), hit = this.lids.get(key); if (hit) return hit;   // kept per size (the warm-up draws a small one too)
    const s = .6, r = R * s, c = document.createElement('canvas'); c.width = c.height = Math.ceil(r * 2);
    const x = c.getContext('2d'), o = r;
    let g = x.createRadialGradient(o * .82, o * .7, 0, o, o, r);
    g.addColorStop(0, '#3A4E5C'); g.addColorStop(.45, '#22313C'); g.addColorStop(.85, '#121B24'); g.addColorStop(1, '#0D1218');
    x.fillStyle = g; x.beginPath(); x.arc(o, o, r, 0, Math.PI * 2); x.fill();
    // a soft sheen across the steel, upper left
    g = x.createRadialGradient(o * .7, o * .55, 0, o * .7, o * .55, r * .9); g.addColorStop(0, 'rgba(160,190,205,.16)'); g.addColorStop(1, 'rgba(160,190,205,0)');
    x.fillStyle = g; x.beginPath(); x.arc(o, o, r, 0, Math.PI * 2); x.fill();
    const ring = (rr, w, c0, c1) => { const gg = x.createLinearGradient(o - rr, o - rr, o + rr, o + rr); gg.addColorStop(0, c0); gg.addColorStop(.5, c1); gg.addColorStop(1, c0); x.strokeStyle = gg; x.lineWidth = w; x.beginPath(); x.arc(o, o, rr, 0, Math.PI * 2); x.stroke(); };
    // the outer case and its bezel, then a few turned lines (the screen shows the middle half of the lid, so the engraving sits there)
    ring(r * .975, r * .05, '#B8841A', '#F0B429'); ring(r * .93, r * .012, '#B8841A', '#F0B429');
    x.strokeStyle = 'rgba(240,180,41,.12)'; x.lineWidth = Math.max(1, r * .003); for (const k of [.5, .62, .76]) { x.beginPath(); x.arc(o, o, r * k, 0, Math.PI * 2); x.stroke(); }
    // engraved dial: a scalloped gold ring, twelve marks, two hands closing on twelve (time's up)
    const D0 = r * .36; x.strokeStyle = 'rgba(240,180,41,.5)'; x.lineWidth = Math.max(1, r * .006);
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; x.beginPath(); x.arc(o + Math.cos(a) * D0 * 1.12, o + Math.sin(a) * D0 * 1.12, D0 * .13, a + Math.PI * .55, a + Math.PI * 1.45, true); x.stroke(); }
    ring(D0, r * .016, '#B8841A', '#F0B429'); ring(D0 * .82, r * .005, '#B8841A', '#F0B429');
    x.fillStyle = 'rgba(240,180,41,.8)';
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, L = i % 3 ? .07 : .13; x.save(); x.translate(o + Math.cos(a) * D0 * (.9 - L / 2), o + Math.sin(a) * D0 * (.9 - L / 2)); x.rotate(a); x.fillRect(-D0 * L / 2, -r * .005, D0 * L, r * .01); x.restore(); }
    x.lineCap = 'round'; x.strokeStyle = '#F0B429';
    for (const [a, L, w] of [[-Math.PI / 2 - .09, .5, .016], [-Math.PI / 2 + .02, .72, .01]]) { x.lineWidth = r * w; x.beginPath(); x.moveTo(o, o); x.lineTo(o + Math.cos(a) * D0 * L, o + Math.sin(a) * D0 * L); x.stroke(); }
    g = x.createRadialGradient(o, o, 0, o, o, r * .045); g.addColorStop(0, '#F0B429'); g.addColorStop(1, '#B8841A'); x.fillStyle = g; x.beginPath(); x.arc(o, o, r * .035, 0, Math.PI * 2); x.fill();
    if (this.lids.size > 3) this.lids.clear(); this.lids.set(key, c); return c;
  },
};
setTimeout(() => CoverA.init(), 0);
// warm both covers once the page is idle, so the first bonus does not pay for it: the lid is drawn for this screen, and the painted hole
// and the tumblers are drawn once into a small canvas (the first draw of a large picture uploads it, about 50 to 100 ms)
setTimeout(function warm(n) {
  const hole = Letters.holeImg(); n = n || 0;
  if ((!hole || !CoverA.watch || !CoverA.cup) && n < 30) { setTimeout(warm, 1000, n + 1); return; }
  const go = () => { try {
    CoverA.lid(Math.hypot(innerWidth, innerHeight) / 2 * 1.04);
    // both covers drawn unseen at a few moments on a 480 x 270 canvas (Chrome keeps canvases under 256 px on the CPU, which would not
    // warm the GPU): the picture uploads and the drawing programs get built now instead of on the first bonus's first frames
    const c = document.createElement('canvas'); c.width = 480; c.height = 270; const x = c.getContext('2d');
    const a = holeFall(true), b = lidShut(true);
    for (const q of [.1, .3, .5, .6, .75, .9]) { x.clearRect(0, 0, 480, 270); a(x, q, 480, 270); }
    for (const q of [.2, .4, .45, .7]) { x.clearRect(0, 0, 480, 270); b(x, q, 480, 270); }
    x.getImageData(0, 0, 1, 1);   // makes the draws happen now
    trace('coverWarm', { hole: !!hole });
  } catch (e) { /* drawn on first use instead */ } };
  if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 3000 }); else go();
}, 1500);

// one canvas over the whole screen and a frame loop that always ends and always swaps once: a tab sent to the background (no frames)
// still finishes on a timer, and a drawing error swaps and ends instead of leaving the cover up
function coverRun(tier, D, swapAt, swap, draw, kind) {
  const host = el('div', 'lv' + tier + ' cover-a ' + kind); host.id = 'stampede'; const cv = el('canvas', 'stm-wipe'); host.appendChild(cv); document.body.appendChild(host);
  const W = innerWidth, H = innerHeight, dpr = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const x = cv.getContext('2d'); x.scale(dpr, dpr);
  let swapped = false, over = false;
  const doSwap = () => {
    if (swapped) return; swapped = true;
    let cover;   // local test pages with ?coverprobe=1: how solid the cover is at the swap (lowest alpha over a 24 x 14 grid)
    if (LOCAL_PAGE && Q.has('coverprobe')) { const d = x.getImageData(0, 0, cv.width, cv.height).data; cover = 255;
      for (let j = 0; j < 14; j++) for (let i = 0; i < 24; i++) { const px = Math.min(cv.width - 1, Math.round((i + .5) / 24 * cv.width)), py = Math.min(cv.height - 1, Math.round((j + .5) / 14 * cv.height)); cover = Math.min(cover, d[(py * cv.width + px) * 4 + 3]); }
      for (const [px, py] of [[0, 0], [cv.width - 1, 0], [0, cv.height - 1], [cv.width - 1, cv.height - 1]]) cover = Math.min(cover, d[(py * cv.width + px) * 4 + 3]); }
    trace('stampede', { tier, kind, swap: true, cover }); try { swap(); } catch (e) { trace('stampedeSwapError', String(e)); }
  };
  return new Promise(done => {
    const finish = () => { if (over) return; over = true; doSwap(); host.remove(); trace('stampede', { tier, kind, end: true }); done(); };
    const t0 = performance.now(), guard = setTimeout(finish, D + 2500);
    const frame = now => {
      if (over) return;
      const q = Math.min(1, (now - t0) / D);
      try { x.clearRect(0, 0, W, H); draw(x, q, W, H); } catch (e) { trace('stampedeDrawError', String(e)); clearTimeout(guard); finish(); return; }
      if (q >= swapAt) doSwap();
      if (q < 1) requestAnimationFrame(frame); else { clearTimeout(guard); finish(); }
    };
    requestAnimationFrame(frame);
  });
}
const coverK = () => (Time.sup ? 2 : Time.turbo ? 1.5 : 1) * TEST_SPEED;
const cIO = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
const cOut = u => 1 - Math.pow(1 - u, 3);

// ---- COVERS[1]: Down The Rabbit Hole (about 1.6 s). 0 to .42 the hole opens (tipped: it starts low and squashed, as if seen from the
// side, and rounds out as we tip over it); .42 to .7 fully dark, falling (swap at .44); .7 to 1 the dark lifts off the top as we drop
// out of the bottom of the tunnel into the bonus forest.
// holeFall(quiet) and lidShut(quiet) return the frame drawers, so the warm-up can draw them unseen (quiet: no sounds)
function holeFall(quiet) {
  const img = Letters.holeImg(), A = .42, B = .7;
  // the tumblers: watches and teacups that fly out of the middle of the tunnel past the camera. Fixed angles so it reads the same every
  // time; each lives a third of the cover, the last ones leave with the dark
  const T = [];
  const pics = [CoverA.watch, CoverA.cup].filter(Boolean);
  if (pics.length) for (let i = 0; i < 7; i++) T.push({ pic: pics[i % pics.length], a: -2.2 + i * 2.39, t0: .4 + i * .055, life: .28, spin: (i % 2 ? 1 : -1) * (2.4 + i * .3), r0: i * .9, size: i % pics.length ? .19 : .24 });
  let ticks = 0; if (!quiet) Sfx.whoosh();
  return (x, q, W, H) => {
    const cx = W / 2, cy = H / 2, diag = Math.hypot(W, H), m = Math.min(W, H);
    const tunnel = (ang, side, alpha) => {   // the painted tunnel, turning; black under it so the cover is solid even without the art
      x.fillStyle = '#05080B'; x.fillRect(-W, -H, W * 3, H * 3);
      if (!img) return; x.save(); x.globalAlpha = alpha; x.translate(cx, cy); x.rotate(ang); x.drawImage(img, -side / 2, -side / 2, side, side); x.restore();
    };
    const tumblers = () => {
      for (const t of T) {
        const p = (q - t.t0) / t.life; if (p <= 0 || p >= 1) continue;
        const z = p * p, d = diag * (.03 + .62 * z), s = m * t.size * (.15 + 1.5 * z);
        x.save(); x.globalAlpha = Math.min(1, p * 5) * (p > .85 ? (1 - p) / .15 : 1);
        x.translate(cx + Math.cos(t.a) * d, cy + Math.sin(t.a) * d * .8); x.rotate(t.r0 + t.spin * p);
        const w = s, h = s * t.pic.height / t.pic.width; x.drawImage(t.pic, -w / 2, -h / 2, w, h); x.restore();
      }
    };
    if (q < A) {
      const u = q / A, e = cIO(u), rx = Math.max(2, diag * .58 * e), sq = .45 + .55 * e, oy = cy + H * .2 * (1 - e);
      // the game tips away: the edges darken as the hole comes up
      const v = x.createRadialGradient(cx, oy, rx * .8, cx, oy, diag * .75); v.addColorStop(0, 'rgba(5,8,11,0)'); v.addColorStop(1, `rgba(5,8,11,${(.6 * e).toFixed(3)})`);
      x.fillStyle = v; x.fillRect(0, 0, W, H);
      x.save(); x.translate(cx, oy); x.scale(1, sq); x.beginPath(); x.arc(0, 0, rx, 0, Math.PI * 2); x.restore();
      x.save(); x.clip();
      x.translate(0, oy - cy); x.translate(cx, cy); x.scale(1, sq); x.translate(-cx, -cy);   // the tunnel squashed with the opening
      tunnel(u * Math.PI * .9, Math.max(rx * 2.3, diag * .25), 1);
      x.restore();
      if (e < .97) {   // the earthy lip of the hole
        x.save(); x.translate(cx, oy); x.scale(1, sq); x.beginPath(); x.arc(0, 0, rx, 0, Math.PI * 2); x.restore();
        x.strokeStyle = '#1A140E'; x.lineWidth = Math.max(5, m * .018); x.stroke();
        x.strokeStyle = 'rgba(240,180,41,.35)'; x.lineWidth = Math.max(1.5, m * .004); x.stroke();
      }
    } else if (q < B) {
      const u = (q - A) / (B - A);
      tunnel(Math.PI * .9 + u * Math.PI * .8, diag * (1.33 + 2.2 * u * u), 1 - .3 * u);
      tumblers();
    } else {
      // dropping out of the bottom: the whole dark rises off the top of the screen, a ragged earth edge at its foot
      const u = (q - B) / (1 - B), lift = H * 1.25 * cIO(u), foot = H - lift;
      x.save(); x.translate(0, -lift);
      x.beginPath(); x.moveTo(-10, -H * 2); x.lineTo(W + 10, -H * 2); x.lineTo(W + 10, H);
      const n = 9; for (let i = n; i >= 0; i--) x.lineTo(W * i / n, H + (i % 2 ? m * .035 : m * .012) + Math.sin(i * 1.7) * m * .012);
      x.closePath(); x.save(); x.clip();
      tunnel(Math.PI * 1.7 + u * Math.PI * .5, diag * (3.53 + 1.5 * u), .7 * (1 - u));
      tumblers();
      x.restore();
      x.strokeStyle = '#2A2016'; x.lineWidth = Math.max(4, m * .012); x.stroke();
      x.restore();
      if (foot > -40) {   // a soft shadow under the rising edge on the new scene
        const g = x.createLinearGradient(0, foot, 0, foot + m * .08); g.addColorStop(0, 'rgba(5,8,11,.45)'); g.addColorStop(1, 'rgba(5,8,11,0)');
        x.fillStyle = g; x.fillRect(0, Math.max(0, foot), W, m * .08);
      }
    }
    const tn = Math.floor(Math.min(q, A) / A * 5); if (tn > ticks) { ticks = tn; if (!quiet) Sfx.tick(); }
  };
}
COVERS[1] = (tier, swap) => coverRun(tier, 1600 / coverK(), .44, swap, holeFall(false), 'cover1');

// ---- COVERS.out: the way home (about 1.2 s, plays after every bonus, so it is short and quiet). A pocket-watch lid hinged above the
// screen swings down and snaps shut (.38), holds a beat (swap at .42), and swings back up off the base forest.
function lidShut(quiet) {
  const SHUT = .38, OPEN = .52;
  let snapped = false;
  return (x, q, W, H) => {
    const cx = W / 2, cy = H / 2, R = Math.hypot(W, H) / 2 * 1.04, lid = CoverA.lid(R);
    const s0 = Math.max(0, (R - H / 2) / (2 * R) - .02);   // the part of the swing that is still above the screen is skipped
    let s;
    if (q < SHUT) { const u = q / SHUT; s = s0 + (1 - s0) * u * u * u; }   // falls shut, faster and faster
    else if (q < OPEN) { const u = (q - SHUT) / (OPEN - SHUT); s = 1 - .025 * Math.sin(u * Math.PI) * (1 - u); }   // a small rebound at the snap
    else { const u = (q - OPEN) / (1 - OPEN); s = 1 - (1 - s0) * cIO(u); }
    if (!snapped && q >= SHUT) { snapped = true; if (!quiet) Sfx.tick(); }
    s = Math.max(0, Math.min(1, s));
    const top = cy - R, bottom = top + 2 * R * s;
    if (q >= SHUT && q < OPEN) { x.fillStyle = '#0D1218'; x.fillRect(0, 0, W, H); }   // a solid floor under the shut lid (the corners)
    // the lid's shadow on the screen just below its edge
    const sh = Math.min(W, H) * .1, g = x.createLinearGradient(0, bottom - sh * .2, 0, bottom + sh); g.addColorStop(0, `rgba(5,8,11,${(.5 * s).toFixed(3)})`); g.addColorStop(1, 'rgba(5,8,11,0)');
    x.fillStyle = g; x.fillRect(0, Math.max(0, bottom - sh * .2), W, sh * 1.2);
    x.save(); x.translate(cx, top); x.scale(1, s); x.drawImage(lid, -R, 0, R * 2, R * 2);
    const dim = (1 - s) * .55; if (dim > .01) { x.fillStyle = `rgba(5,8,11,${dim.toFixed(3)})`; x.beginPath(); x.arc(0, R, R, 0, Math.PI * 2); x.fill(); }   // edge-on is darker
    x.restore();
    if (q >= SHUT && q < OPEN + .08) {   // a gold glint runs round the rim at the snap
      const u = (q - SHUT) / (OPEN + .08 - SHUT), a = -Math.PI / 2 + u * Math.PI * 1.4;
      x.save(); x.strokeStyle = `rgba(255,230,160,${(.7 * Math.sin(u * Math.PI)).toFixed(3)})`; x.lineWidth = Math.max(3, Math.min(W, H) * .012); x.lineCap = 'round';
      x.beginPath(); x.arc(cx, cy, Math.min(W, H) * .44, a, a + .6); x.stroke(); x.restore();
    }
  };
}
COVERS.out = (tier, swap) => coverRun(tier, 1200 / coverK(), .42, swap, lidShut(false), 'coverOut');

// local test pages only: run either cover by hand (the way out is otherwise reached only at the end of a bonus)
if (LOCAL_PAGE) window.__coverA = {
  into: t => Stampede.run(t || 1, () => setStage(t || 1)),
  out: t => { setStage(t || 1); return Stampede.out(t || 1, () => setStage(0)); },
  get art() { return { watch: !!CoverA.watch, cup: !!CoverA.cup, hole: !!Letters.holeImg() }; },
};

// ---- 73-cover-b.js
// a14 covers b (Oz 2026-11-29: new bonus places and transitions): the ways into the tier 2 and tier 3 bonuses, on the COVERS hook in
// 72-stampede.js. Both draw on one full-screen canvas (#stampede, over everything, so Petrik is never moved), call swap() once while
// the screen is fully covered, and keep 60 fps by drawing the cloth and every card once into offscreen canvases before the first frame.
//   COVERS[2] Mad Tea Party: a long bone-white tablecloth whips in from the left with the game's teacups riding on saucers; covered,
//             the stage swaps; then it is yanked back out to the left, the tablecloth trick: the cups stay put, wobble and fade.
//   COVERS[3] Off With Their Heads: the guard cards shuffle in, row by row from alternate sides, until nothing shows through; a red
//             flourish is drawn across them; covered, the stage swaps; then they fan and fly off from the middle out.
// Art: assets/symidle/hat-cup.webp (the cup), assets/symidle/<suit>-letter.webp and <suit>-char.webp (the guards). Loaded and decoded
// at start; anything not in yet falls back to drawn shapes, so a cover never waits.
const CoverB = {
  img: {}, box: {}, started: false,
  INK: '#15191E', BONE: '#F2E9D8', RED: '#B8202F',
  SUITS: [['hearts', '#C8283A', 'A'], ['spades', '#6B4FA8', 'K'], ['clubs', '#3F8F3A', 'Q'], ['diamonds', '#D98A1C', 'J']],
  files() { return ['symidle/hat-cup', ...this.SUITS.flatMap(([s]) => [`symidle/${s}-letter`, `symidle/${s}-char`])]; },
  prep() {
    if (this.started || typeof MANIFEST === 'undefined') return; this.started = true;
    for (const f of this.files()) {
      const p = `assets/${f}.webp`, e = MANIFEST.find(x => x.p === p); if (!e) continue;
      const im = new Image(); im.decoding = 'async'; im.src = Assets.urls[p] || `${p}?v=${e.v}`; this.img[f] = im;
      const fit = () => { this.box[f] = this.bbox(im); };
      (im.decode ? im.decode() : new Promise((ok, no) => { im.onload = ok; im.onerror = no; })).then(fit).catch(() => {});
    }
  },
  ok(f) { const im = this.img[f]; return im && im.complete && im.naturalWidth && this.box[f] ? im : null; },
  // the painted part of a cut-out (the art sits on a transparent square): measured once on a small copy
  bbox(im) {
    const n = 96, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); x.drawImage(im, 0, 0, n, n);
    const d = x.getImageData(0, 0, n, n).data; let x0 = n, y0 = n, x1 = -1, y1 = -1;
    for (let y = 0; y < n; y++) for (let i = 0; i < n; i++) if (d[(y * n + i) * 4 + 3] > 24) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return null; const sx = im.naturalWidth / n, sy = im.naturalHeight / n;
    return { x: x0 * sx, y: y0 * sy, w: (x1 - x0 + 1) * sx, h: (y1 - y0 + 1) * sy };
  },
  // a canvas host like the clock wipe's; the cover owns it until done
  host(tier, cls) {
    const host = el('div', 'lv' + tier + ' ' + cls); host.id = 'stampede'; const cv = el('canvas', 'stm-wipe'); host.appendChild(cv); document.body.appendChild(host);
    const W = innerWidth, H = innerHeight, dpr = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%';
    const x = cv.getContext('2d'); x.scale(dpr, dpr); return { host, x, W, H, dpr };
  },
  offscreen(w, h, dpr) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * dpr)); c.height = Math.max(1, Math.round(h * dpr)); const x = c.getContext('2d'); x.scale(dpr, dpr); return { c, x }; },
  speed() { return (Time.sup ? 2 : Time.turbo ? 1.5 : 1) * TEST_SPEED; },
  loop(D, frame) {
    return new Promise(done => { const t0 = performance.now(); const f = now => { const q = Math.min(1, (now - t0) / D); frame(q, now); if (q < 1) requestAnimationFrame(f); else done(); }; requestAnimationFrame(f); });
  },
  rnd(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; },
  rr(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); },
};
setTimeout(() => CoverB.prep(), 0);

const eOut3 = u => 1 - Math.pow(1 - u, 3), eIn3 = u => u * u * u, eOutBack = u => { const c = 1.5; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
const clamp01 = u => u < 0 ? 0 : u > 1 ? 1 : u;

// ---- Mad Tea Party: the tablecloth trick
COVERS[2] = async function teaCover(tier, swap) {
  CoverB.prep();
  const C = CoverB, D = 1600 / C.speed(), { host, x, W, H, dpr } = C.host(tier, 'tea'), R = C.rnd(2911);
  // the cloth, drawn once: bone ground, long horizontal folds (light over shadow) with ink creases, wider than the screen
  const TW = W * 1.5, cl = C.offscreen(TW, H, dpr), t = cl.x;
  t.fillStyle = C.BONE; t.fillRect(0, 0, TW, H);
  const folds = Math.max(5, Math.round(H / 120));
  for (let i = 0; i < folds; i++) {
    const y = (i + .5 + (R() - .5) * .6) * H / folds, h = H / folds * (.5 + R() * .4);
    const g = t.createLinearGradient(0, y - h / 2, 0, y + h / 2);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.35, 'rgba(255,253,246,.55)'); g.addColorStop(.62, 'rgba(120,102,80,.22)'); g.addColorStop(1, 'rgba(120,102,80,0)');
    t.fillStyle = g; t.fillRect(0, y - h / 2, TW, h);
    // the crease: a tapering ink line, darker in the middle of its run
    const x0 = R() * TW * .3, x1 = TW * (.55 + R() * .45), wob = h * .08, lw = Math.max(1.5, Math.min(W, H) * .0035);
    for (let k = 0; k < 2; k++) {
      t.beginPath(); for (let s = 0; s <= 24; s++) { const u = s / 24, X = x0 + (x1 - x0) * u, Y = y + h * .1 + Math.sin(u * 7 + i) * wob; s ? t.lineTo(X, Y) : t.moveTo(X, Y); }
      t.strokeStyle = k ? 'rgba(21,25,30,.55)' : 'rgba(21,25,30,.18)'; t.lineWidth = k ? lw : lw * 3; t.lineCap = 'round'; t.stroke();
    }
  }
  // a faint weave so the cloth reads as cloth at full screen
  t.fillStyle = 'rgba(150,130,100,.05)'; const step = Math.max(6, Math.round(Math.min(W, H) / 90)); for (let y = 0; y < H; y += step) t.fillRect(0, y, TW, 1);

  // cups on saucers, at their places on the cloth (screen x once the cloth has stopped)
  const S = Math.max(64, Math.min(180, Math.min(W, H) * .19)), cups = [];
  const cols = Math.max(2, Math.round(W / (S * 2.3))), rows = Math.max(2, Math.round(H / (S * 2.2)));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (R() < .25) continue;
    cups.push({ fx: (c + .5 + (r % 2 ? .25 : -.25) + (R() - .5) * .3) * W / cols, fy: (r + .62 + (R() - .5) * .25) * H / rows, ph: R() * 6.28, sz: S * (.85 + R() * .3), dir: R() < .5 ? -1 : 1 });
  }
  const cup = C.ok('symidle/hat-cup'), cb = cup && C.box['symidle/hat-cup'];
  const drawCup = (cx, cy, s, ang, a) => {
    x.save(); x.globalAlpha = a; x.translate(cx, cy); x.rotate(ang);
    // the saucer: a bone ellipse with an ink rim and a red band (drawn, the art has no saucer)
    const sw = s * .62, sh = s * .16, lw = Math.max(2, s * .028);
    x.fillStyle = 'rgba(15,18,22,.22)'; x.beginPath(); x.ellipse(s * .04, sh * .55, sw, sh, 0, 0, 6.283); x.fill();
    x.fillStyle = '#F7F1E4'; x.strokeStyle = C.INK; x.lineWidth = lw; x.beginPath(); x.ellipse(0, 0, sw, sh, 0, 0, 6.283); x.fill(); x.stroke();
    x.strokeStyle = C.RED; x.lineWidth = lw * .9; x.beginPath(); x.ellipse(0, 0, sw * .78, sh * .7, 0, 0, 6.283); x.stroke();
    if (cup && cb) { const h = s * .72, w = h * cb.w / cb.h; x.drawImage(cup, cb.x, cb.y, cb.w, cb.h, -w * .45, -h * .93, w, h); }
    else { x.fillStyle = '#F7F1E4'; x.strokeStyle = C.INK; x.lineWidth = lw; x.beginPath(); x.moveTo(-s * .3, -s * .5); x.lineTo(s * .3, -s * .5); x.quadraticCurveTo(s * .28, -s * .02, 0, -s * .02); x.quadraticCurveTo(-s * .28, -s * .02, -s * .3, -s * .5); x.fill(); x.stroke(); }
    x.restore();
  };

  // the leading edge: the cloth's left part is always off screen, its right edge ripples as it whips
  const L_IN0 = -W * .25, L_HOLD = W * 1.12, L_OUT = -W * .3, IN_END = .40, OUT0 = .52, OUT_END = .76, SWAP = .45;
  const lead = q => q < IN_END ? L_IN0 + (L_HOLD - L_IN0) * eOut3(q / IN_END) : q < OUT0 ? L_HOLD : L_OUT + (L_HOLD - L_OUT) * (1 - eIn3(clamp01((q - OUT0) / (OUT_END - OUT0))));
  const amp = q => W * (q < IN_END ? .02 + .05 * (1 - q / IN_END) : q < OUT0 ? .018 : .02 + .05 * clamp01((q - OUT0) / (OUT_END - OUT0)));   // max .07 W, so the held cloth (1.12 W) always clears the right side
  const edge = (y, L, A, ph) => L + A * (.6 * Math.sin(y / H * 6.9 + ph) + .4 * Math.sin(y / H * 16 - ph * 1.7));
  const N = 28, xs = new Float32Array(N + 1);
  const outline = (dx, dy) => { x.beginPath(); x.moveTo(-50 + dx, -20 + dy); for (let i = 0; i <= N; i++) x.lineTo(xs[i] + dx, -20 + (H + 40) * i / N + dy); x.lineTo(-50 + dx, H + 20 + dy); x.closePath(); };
  let swapped = false, yanked = false; Sfx.whoosh();
  await C.loop(D, q => {
    x.clearRect(0, 0, W, H);
    const L = lead(q), A = amp(q), ph = q * 14;
    if (L > -W * .2) {
      for (let i = 0; i <= N; i++) xs[i] = edge(-20 + (H + 40) * i / N, L, A, ph);
      x.fillStyle = 'rgba(10,12,16,.28)'; outline(W * .012, H * .01); x.fill();   // its shadow on the screen
      x.save(); outline(0, 0); x.clip();
      x.drawImage(cl.c, L - TW, 0, TW, H);   // the folds travel with the cloth
      // the hem: a red border band just inside the leading edge, between two ink lines
      const hem = Math.max(10, Math.min(W, H) * .03), lw = Math.max(2, Math.min(W, H) * .004);
      x.lineJoin = 'round';
      for (const [off, col, w] of [[hem * 1.6, C.INK, lw], [hem * 1.6 + lw * 1.5, C.RED, hem * .55], [hem * 2.4, C.INK, lw]]) {
        x.beginPath(); for (let i = 0; i <= N; i++) { const X = xs[i] - off, Y = -20 + (H + 40) * i / N; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.strokeStyle = col; x.lineWidth = w; x.stroke();
      }
      // the curl at the edge: shadow just inside it
      x.beginPath(); for (let i = 0; i <= N; i++) { const X = xs[i] - hem * .5, Y = -20 + (H + 40) * i / N; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.strokeStyle = 'rgba(90,72,52,.22)'; x.lineWidth = hem; x.stroke();
      x.restore();
      outline(0, 0); x.strokeStyle = C.INK; x.lineWidth = Math.max(3, Math.min(W, H) * .006); x.lineJoin = 'round'; x.stroke();
    }
    // the cups: riding in on the cloth, tipping as it stops; when it is yanked they stay put, jolt, settle and fade
    const tIn = Math.max(0, q - IN_END) * D / 1000, tOut = Math.max(0, q - OUT0) * D / 1000, fade = 1 - clamp01((q - .84) / .16);
    for (const c of cups) {
      let cx = c.fx + (L - L_HOLD), ang, hop = 0;
      if (q < OUT0) {
        if (cx > edge(c.fy, L, A, ph) - c.sz * .55) continue;   // not on the cloth yet
        // riding in they lean back; as the cloth stops they tip forward and rock
        ang = q < IN_END ? -.22 * (1 - q / IN_END) + .5 * Math.pow(q / IN_END, 6) : .3 * Math.cos(tIn * 22) * Math.exp(-tIn * 7) + .04 * Math.sin(c.ph);
      } else {
        cx = c.fx; ang = .34 * c.dir * Math.sin(tOut * 26 + c.ph) * Math.exp(-tOut * 6); hop = -c.sz * .1 * Math.max(0, Math.sin(Math.min(Math.PI, tOut * 16)));
      }
      drawCup(cx, c.fy + hop, c.sz, ang, fade);
    }
    if (!swapped && q >= SWAP) { swapped = true; try { swap(); } catch (e) { trace('stampedeSwapError', String(e)); } }
    if (!yanked && q >= OUT0) { yanked = true; Sfx.whoosh(); }
  });
  if (!swapped) { try { swap(); } catch (e) { trace('stampedeSwapError', String(e)); } }
  host.remove();
};

// ---- Off With Their Heads: a wall of guard cards, a red flourish, then they fan and fly
COVERS[3] = async function cardCover(tier, swap) {
  CoverB.prep();
  const C = CoverB, D = 1700 / C.speed(), { host, x, W, H, dpr } = C.host(tier, 'cards'), R = C.rnd(4173);
  const cw = Math.max(70, Math.min(H * .34 * .7, W * .36)), ch = cw / .7, rad = cw * .08;
  // the five faces, drawn once: four guards (bone card, ink outline, a suit-coloured inner border, the letter in two corners,
  // the guard in the middle) and a red back with a bone lattice
  const pad = cw * .06, face = C.SUITS.map(([s, col, letter]) => {
    const o = C.offscreen(cw + pad * 2, ch + pad * 2, dpr), g = o.x; g.translate(pad, pad);
    C.rr(g, 0, 0, cw, ch, rad); g.fillStyle = C.BONE; g.fill(); g.lineWidth = Math.max(2, cw * .03); g.strokeStyle = C.INK; g.stroke();
    C.rr(g, cw * .07, cw * .07, cw * .86, ch - cw * .14, rad * .6); g.lineWidth = Math.max(1.5, cw * .016); g.strokeStyle = col; g.stroke();
    const guard = C.ok(`symidle/${s}-char`), gb = guard && C.box[`symidle/${s}-char`];
    if (guard) { const h = ch * .62, w = Math.min(cw * .8, h * gb.w / gb.h), hh = w * gb.h / gb.w; g.drawImage(guard, gb.x, gb.y, gb.w, gb.h, (cw - w) / 2 + cw * .04, ch * .9 - hh, w, hh); }
    const let_ = C.ok(`symidle/${s}-letter`), lb = let_ && C.box[`symidle/${s}-letter`];
    const corner = () => { if (let_) { const h = ch * .26, w = h * lb.w / lb.h; g.drawImage(let_, lb.x, lb.y, lb.w, lb.h, cw * .09, cw * .09, w, h); }
      else { g.fillStyle = col; g.font = `900 ${Math.round(ch * .16)}px TimesUp, Georgia, serif`; g.textBaseline = 'top'; g.fillText(letter, cw * .12, cw * .1); } };
    corner(); g.save(); g.translate(cw, ch); g.rotate(Math.PI); g.globalAlpha = .9; corner(); g.restore();
    return o.c;
  });
  const back = (() => {
    const o = C.offscreen(cw + pad * 2, ch + pad * 2, dpr), g = o.x; g.translate(pad, pad);
    C.rr(g, 0, 0, cw, ch, rad); g.fillStyle = '#8E1D2A'; g.fill();
    g.save(); g.clip(); g.strokeStyle = 'rgba(242,233,216,.35)'; g.lineWidth = Math.max(1, cw * .012); const st = cw * .14;
    for (let k = -ch; k < cw + ch; k += st) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k - ch, ch); g.stroke(); g.beginPath(); g.moveTo(k - ch, 0); g.lineTo(k, ch); g.stroke(); }
    g.restore();
    C.rr(g, cw * .08, cw * .08, cw * .84, ch - cw * .16, rad * .6); g.lineWidth = Math.max(2, cw * .025); g.strokeStyle = C.BONE; g.stroke();
    g.fillStyle = C.BONE; g.strokeStyle = C.INK; g.lineWidth = Math.max(1.5, cw * .015); g.beginPath(); g.ellipse(cw / 2, ch / 2, cw * .2, ch * .16, 0, 0, 6.283); g.fill(); g.stroke();
    g.fillStyle = C.RED; g.beginPath(); g.ellipse(cw / 2, ch / 2, cw * .1, ch * .08, 0, 0, 6.283); g.fill();
    C.rr(g, 0, 0, cw, ch, rad); g.lineWidth = Math.max(2, cw * .03); g.strokeStyle = C.INK; g.stroke();
    return o.c;
  })();
  // the wall: rows overlapping by about 40 percent, cards by about 34 percent, each turned a few degrees
  const dx = cw * .66, dy = ch * .6, rows = Math.ceil((H + ch * .3) / dy) + 1, cols = Math.ceil((W + cw * .6) / dx) + 1;
  const cards = [], cx0 = W / 2, cy0 = H / 2, diag = Math.hypot(W, H);
  for (let r = 0; r < rows; r++) {
    const fromLeft = r % 2 === 0;
    for (let c = 0; c < cols; c++) {
      const tx = -cw * .3 + c * dx + (r % 2 ? dx * .5 : 0), ty = -ch * .35 + r * dy, mx = tx + cw / 2, my = ty + ch / 2;
      const order = fromLeft ? cols - 1 - c : c;   // the far card leads in, so the near ones land on top of it last
      const d = Math.hypot(mx - cx0, my - cy0) / (diag / 2), ang = Math.atan2(my - cy0, mx - cx0) + (R() - .5) * .6;
      cards.push({ r, tx, ty, rot: (R() - .5) * .17, spr: R() < .2 ? back : face[(r * 3 + c) % 4],
        tin: r / rows * .14 + order * (.075 / cols), sx: fromLeft ? -cw * 1.6 - order * cw * .1 : W + cw * .6 + order * cw * .1, lift: (R() - .5) * ch * .3,
        tout: .54 + Math.min(1, d) * .15 + R() * .02, vx: Math.cos(ang), vy: Math.sin(ang), spin: (R() - .5) * 5, fan: (R() < .5 ? -1 : 1) * (.25 + R() * .25) });
    }
  }
  cards.sort((a, b) => a.r - b.r || a.tin - b.tin);   // lower rows over upper ones: each card's letter corner shows
  const TRAVEL = .2, OUT_DUR = .29, SWAP = .47;
  // the red flourish: two loops drawn across the middle of the wall, ink under red, ending on a heart pip
  const FP = 120, fx = new Float32Array(FP + 1), fy = new Float32Array(FP + 1), FR = Math.min(W, H) * .15;
  for (let i = 0; i <= FP; i++) { const s = i / FP, b = Math.pow(Math.sin(Math.PI * s), 2); fx[i] = W * (.08 + .84 * s) + FR * Math.sin(4 * Math.PI * s) * b; fy[i] = H * .5 - FR * .9 * (1 - Math.cos(4 * Math.PI * s)) * b + H * .05 * Math.sin(2 * Math.PI * s); }
  const flourish = (upto, a) => {
    const n = Math.max(1, Math.round(upto * FP)), lw = Math.max(6, Math.min(W, H) * .022);
    x.save(); x.globalAlpha = a; x.lineCap = 'round'; x.lineJoin = 'round';
    for (const [col, w] of [[C.INK, lw * 1.9], [C.RED, lw]]) { x.beginPath(); x.moveTo(fx[0], fy[0]); for (let i = 1; i <= n; i++) x.lineTo(fx[i], fy[i]); x.strokeStyle = col; x.lineWidth = w; x.stroke(); }
    if (upto >= 1) {   // the pip at the end: a heart, drawn
      const hx = fx[FP] + lw * 2.2, hy = fy[FP], s = lw * 2.6;
      x.beginPath(); x.moveTo(hx, hy + s * .9); x.bezierCurveTo(hx - s * 1.3, hy, hx - s * .7, hy - s * .9, hx, hy - s * .35); x.bezierCurveTo(hx + s * .7, hy - s * .9, hx + s * 1.3, hy, hx, hy + s * .9); x.closePath();
      x.fillStyle = C.RED; x.fill(); x.strokeStyle = C.INK; x.lineWidth = lw * .45; x.stroke();
    }
    x.restore();
  };
  const sw = cw + pad * 2, sh = ch + pad * 2;
  // one card, by a straight transform (no save/restore); landed cards are baked into the wall layer in draw order, so the held wall is
  // one blit a frame instead of a hundred cards
  const put = (g, k, px, py, rot, s) => { const c = Math.cos(rot) * s * dpr, n = Math.sin(rot) * s * dpr; g.setTransform(c, n, -n, c, (px + cw / 2) * dpr, (py + ch * .9) * dpr); g.drawImage(k.spr, -sw / 2, -ch * .9 - pad, sw, sh); };
  const wall = C.offscreen(W, H, dpr); let baked = 0;
  let swapped = false, rowSnd = -1, flew = false; Sfx.whoosh();
  await C.loop(D, q => {
    x.clearRect(0, 0, W, H);
    // a dark red felt fills in behind each row once all of it has landed (the cards already cover it; this only makes sure)
    let full = 0; for (let r = 0; r < rows; r++) { const last = r / rows * .14 + .075 + TRAVEL; if (q >= last && q < .54) full = r + 1; else break; }
    if (full) { x.fillStyle = '#3A0F16'; x.fillRect(0, 0, W, Math.min(H, -ch * .35 + full * dy + ch * .5)); }
    if (q < .54) { while (baked < cards.length && q >= cards[baked].tin + TRAVEL) { const k = cards[baked++]; put(wall.x, k, k.tx, k.ty, k.rot, 1); } if (baked) x.drawImage(wall.c, 0, 0, W, H); }
    for (let i = q < .54 ? baked : 0; i < cards.length; i++) {
      const k = cards[i]; let px, py, rot, sx = 1;
      if (q < k.tin) continue;
      if (q < k.tout) {
        const u = clamp01((q - k.tin) / TRAVEL), e = eOutBack(u);
        px = k.sx + (k.tx - k.sx) * e; py = k.ty + k.lift * (1 - eOut3(u)) - Math.sin(Math.PI * u) * ch * .12; rot = k.rot + (1 - eOut3(u)) * .45 * (k.sx < 0 ? -1 : 1);
      } else {
        const u = (q - k.tout) / OUT_DUR; if (u >= 1) continue;
        const fan = eOut3(clamp01(u / .35)), fly = eIn3(clamp01((u - .15) / .85)) * diag * 1.15;
        px = k.tx + k.vx * fly + k.fan * cw * .25 * fan; py = k.ty + k.vy * fly - ch * .06 * fan; rot = k.rot + k.fan * fan + k.spin * fly / diag; sx = 1 + .12 * fan;
      }
      put(x, k, px, py, rot, sx);
    }
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const rIn = Math.floor(q / .14 * rows); if (q < .16 && rIn > rowSnd && rIn % 2 === 0) { rowSnd = rIn; Sfx.softTick(); }
    if (q >= .36 && q < .7) flourish(eOut3(clamp01((q - .36) / .12)), 1 - clamp01((q - .56) / .12));
    if (!swapped && q >= SWAP) { swapped = true; Sfx.sweep(); try { swap(); } catch (e) { trace('stampedeSwapError', String(e)); } }
    if (!flew && q >= .55) { flew = true; Sfx.whoosh(); }
  });
  if (!swapped) { try { swap(); } catch (e) { trace('stampedeSwapError', String(e)); } }
  host.remove();
};

// ---- 74-moments.js
// Art pass, code moments: drawn lettering and numerals when the art is in, the Rabbit's real clip on every card, the clockwork
// behind the cards, the bonus peak banner and the rabbit-hole wipe.

// ---- Lettering hooks (contract for the letters art):
//   assets/letters/<slug>.webp         one image per word; slug = lowercase, apostrophes and ! dropped, every other run of
//                                      non-letters a hyphen: drink-me, running-late, down-the-rabbit-hole, mad-tea-party,
//                                      now-or-never, off-with-their-heads, times-up, curious, curiouser, mad-as-a-hatter, off-the-clock
//   assets/letters/digits.webp         the numeral sheet
//   assets/letters/digits.json         {"height": <cell height px>, "glyphs": {"0": [x, y, w, h], ..., "9", ".", ",", "$", "x", "+"}}
//                                      optional "tracking": px added after each glyph (negative pulls them together)
//   assets/letters/hole-wipe.webp      a square painted spiral looking down the hole, edges fading to black (the bonus wipe)
// Any word or glyph without art falls back to the TimesUp font; the text always stays in the element (tests, screen readers).
const Letters = {
  imgs: {}, hole: null,
  slug: t => String(t).toLowerCase().replace(/['’!]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''),
  src(file) { const p = `assets/letters/${file}`, e = MANIFEST.find(x => x.p === p); return e ? (Assets.urls[p] || `${p}?v=${e.v}`) : ''; },
  word(text) { const s = this.slug(text); return s ? this.src(s + '.webp') : ''; },
  html(text) { const u = this.word(text); return u ? `<img class="lw" src="${u}" alt="" draggable="false"><span class="lw-t">${esc(text)}</span>` : esc(text); },
  set(e, text) { if (!e) return; const u = this.word(text); e.classList.toggle('has-lw', !!u); if (u) e.innerHTML = this.html(text); else e.textContent = text; },
  // a card line as drawn lettering (b1, polish bar line 10): the number from the numeral sheet, the words from their own drawn plate.
  // Either part missing: that part stays in the font. Numerals are painted by paintLines once the line is on the page.
  line(n, words) { const u = this.word(words); return `<span class="b1l${u ? ' has-lw' : ''}"><span class="b1n">${esc(String(n))}</span>${u ? `<span class="b1w">${this.html(words)}</span>` : ' ' + esc(words)}</span>`; },
  paintLines(root) { if (typeof Numerals === 'undefined') return; (root || document).querySelectorAll('.b1l .b1n').forEach(e => Numerals.paint(e)); },
  init() {
    for (const e of MANIFEST) if (/^assets\/letters\/[\w-]+\.webp$/.test(e.p) && e.p !== 'assets/letters/digits.webp') {
      const im = new Image(); im.src = `${e.p}?v=${e.v}`; this.imgs[e.p] = im; if (im.decode) im.decode().catch(() => {});
    }
    this.hole = this.imgs['assets/letters/hole-wipe.webp'] || null;
    Numerals.init();
  },
  holeImg() { const h = this.hole; return h && h.complete && h.naturalWidth ? h : null; },
};

// Big win numbers from the numeral sheet: each character becomes a span showing its glyph as a background, with the character
// itself kept inside (transparent), so textContent still reads "$1,234.56". Missing sheet or glyph: the font stays.
const Numerals = {
  ok: false, g: null, h: 0,
  async init() {
    const j = this._addr('digits.json'), s = this._addr('digits.webp'); if (!j || !s) return;
    try {
      const meta = await (await fetch(j)).json(), im = new Image(); im.src = s; await im.decode();
      if (!meta || !(meta.height > 0) || !meta.glyphs) return;
      this.g = meta.glyphs; this.h = +meta.height;
      const r = document.documentElement.style; r.setProperty('--nimg', `url("${s}")`); r.setProperty('--nsz', `${(im.naturalWidth / this.h).toFixed(4)}em ${(im.naturalHeight / this.h).toFixed(4)}em`); r.setProperty('--ntrack', `${((+meta.tracking || 0) / this.h).toFixed(4)}em`);
      this.ok = true; trace('numerals', { glyphs: Object.keys(this.g).length });
    } catch (e) { trace('numeralsMissing', String(e && e.message)); }
  },
  _addr(f) { const p = `assets/letters/${f}`, e = MANIFEST.find(x => x.p === p); return e ? `${p}?v=${e.v}` : ''; },
  paint(e) {
    if (!e) return; const s = e.textContent;
    if (!this.ok || !s) { e.classList.remove('nums'); return; }
    let out = '';
    for (const ch of s) { const b = this.g[ch]; if (!b) { e.classList.remove('nums'); return; }
      const [x, y, w] = b, h = this.h;
      out += `<i style="width:${(w / h).toFixed(4)}em;background-position:${(-x / h).toFixed(4)}em ${(-y / h).toFixed(4)}em">${esc(ch)}</i>`; }
    e.innerHTML = out; e.classList.add('nums');
  },
  set(e, text) { if (!e) return; e.textContent = text; this.paint(e); },
};
setTimeout(() => Letters.init(), 0);

// ---- The Rabbit on a card: his real clip for the event the card is about (the board Rabbit is hidden while a card is up). It
// follows the board Rabbit's own calls (Hank.play / Hank.idle), so a clip still starts only once its event has happened.
// Chrome and other VP9-alpha browsers: the card plays the clip in its own <video>, cropped by CSS, so the compositor shows it and the
// page does no per-frame drawing. iPhone and Safari (WebP sprites) and the packed test path: the board Rabbit's small canvas is copied.
// Each card has a fixed box in the 1168 x 960 clip frame, the union of what its clips cover, so he never jumps or leaves the screen.
// box: what the layout fits on screen; draw: what the sprite canvas covers (the intro's swing goes past his body, over the card).
const CARD_FIG = {
  intro: { box: [251, 30, 916, 840], still: 'joy' },   // art pass 3: the jump for joy on every card (its frames reach x 251 to 916, y 35)
  std: { box: [251, 30, 916, 840], still: 'joy' },
  max: { box: [13, 30, 976, 944], still: 'max' },   // he jumps for joy while the count climbs, faints (max) once it reaches the max win: both fit
};
const pct = (a, w) => (a / w * 100).toFixed(3) + '%';
function cardRabbit(kind) {
  const f = CARD_FIG[kind] || CARD_FIG.std;
  if (STILLS) return rabbitFig(f.still);
  const [x0, y0, x1, y1] = f.box, w = x1 - x0, h = y1 - y0, [d0, e0, d1, e1] = SPRITES || PACKED ? f.draw || f.box : [0, 0, 1168, 960];
  // --fx/--fy: his soles at rest (x 490, y 831 of the clip frame) inside the box: the ground shadow sits there (art pass 3)
  return `<div class="ov-rabbit cr fig-${kind}" style="aspect-ratio:${w}/${h};--fx:${pct(490 - x0, w)};--fy:${pct(831 - y0, h)}"><div class="cr-stage" data-kind="${kind}" style="left:${pct(d0 - x0, w)};top:${pct(e0 - y0, h)};width:${pct(d1 - d0, w)};height:${pct(e1 - e0, h)}"></div></div>`;
}
const CardRabbit = {
  stage: null, vs: {}, cur: null, z: 0, ft: 0, cv: null, x: null, raf: 0, key: '', stills: {},
  mount(o) {
    this.stop();
    // art pass 3: his figure stands at the bottom left of the screen, so it is taken out of the card (which is centred and animates in)
    const fig = o.querySelector('.ov-rabbit'); if (fig && fig.parentNode !== o) o.appendChild(fig);
    const st = o.querySelector('.cr-stage'); if (!st) return;
    this.fig = fig; this._lift();
    const f = CARD_FIG[st.dataset.kind] || CARD_FIG.std; this.stage = st; this.d = f.draw || f.box;
    trace('cardRabbit', { kind: st.dataset.kind, path: SPRITES ? 'sprites' : PACKED ? 'packed' : 'video' });
    if (SPRITES || PACKED) {
      const cv = this.cv = el('canvas', 'cr-cv on'); st.appendChild(cv); this.x = cv.getContext('2d'); this.key = ''; this._size();
      const tick = () => { this.raf = requestAnimationFrame(tick); this._paint(); }; tick(); return;
    }
    this.follow(Hank.name || 'idle');
  },
  // video path: the board Rabbit has started a clip (or gone to rest); the card plays the same one from its first frame
  follow(name) {
    const st = this.stage; if (!st || SPRITES || PACKED) return; if (!st.isConnected) { this.stop(); return; }
    const url = Assets.hank(name), now = this.cur, ft = ++this.ft;   // ft: only the newest follow may take the card
    if (!url) { this._show(this._img(name)); return; }   // not loaded yet: its still stands in (E9)
    if (name === 'idle' && now && now.tagName === 'VIDEO' && now.dataset.clip === 'idle' && !now.paused) return;
    let v = this.vs[name];
    if (!v) {
      v = this.vs[name] = document.createElement('video'); Object.assign(v, { muted: true, playsInline: true, preload: 'auto', loop: name === 'idle', disablePictureInPicture: true });
      v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.className = 'cr-v'; v.dataset.clip = name; v.src = url; st.appendChild(v);
      v.addEventListener('ended', () => {
        if (this.cur !== v) return; const hv = Hank.vids[name];
        if (hv && hv._loop && Hank.name === name) { try { v.currentTime = hv._loop.tail ? Math.max(0, v.duration - hv._loop.tail) : (LOOP_WIN[name] || [0])[0]; } catch (e) { /* not ready */ } const p = v.play(); if (p) p.catch(() => {}); }
        else if (name !== 'idle') this.follow('idle');   // played once: back to rest, as the board Rabbit does
      });
      loopWin(v, name, () => { const hv = Hank.vids[name]; return !!(hv && hv._loop) && Hank.name === name && this.cur === v; });   // loops only the part where he moves, as the board does
    }
    try { if (v.currentTime > 0) v.currentTime = 0; } catch (e) { /* not ready yet */ }
    v.playbackRate = CLIP_RATE[name] || 1;   // the same pace as the board Rabbit's clip (the resting loop runs slower)
    const p = v.play(); if (p) p.catch(() => {});
    // an older clip whose first frame came in late must not take the card back: on the end card the board's last clip (flinch) drew
    // after the cheer, went on top and paused it; the cheer then came back frozen on its first frame, the rest pose (Oz 2026-11-26)
    const go = () => { if (this.stage !== st || this.cur === v || ft !== this.ft) return; this._show(v); if (v.paused && !v.ended) { const q = v.play(); if (q) q.catch(() => {}); } };
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(go); else v.addEventListener('playing', go, { once: true });
    setTimeout(go, 400);   // never wait for ever: a clip that will not draw still takes over
  },
  // the new picture goes on top first; the old one leaves a frame later, so the card is never empty
  _show(e) {
    if (!e || !this.stage) return; const old = this.cur; this.cur = e;
    if (!e.isConnected) this.stage.appendChild(e);
    e.classList.add('on'); e.style.zIndex = ++this.z;
    if (old && old !== e) requestAnimationFrame(() => { if (this.cur === old) return; old.classList.remove('on'); if (old.tagName === 'VIDEO') old.pause(); });
  },
  _img(name) { const u = Assets.pose(name) || Assets.pose('idle'); if (!u) return null; const im = el('img', 'cr-im'); im.alt = ''; im.src = u; im.dataset.clip = name; return im; },
  _size() {
    const cv = this.cv, r = cv.getBoundingClientRect(), d = this.d, k = Math.min(1.5, devicePixelRatio || 1);
    const w = Math.max(2, Math.min(d[2] - d[0], Math.round(r.width * k))), h = Math.max(2, Math.round(w * (d[3] - d[1]) / (d[2] - d[0])));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; this.key = ''; }
  },
  // the ground shadow follows his feet: --lift is how far the clip on the card has him off the ground (CLIP_LIFT), 0 to 1
  _lift() {
    cancelAnimationFrame(this.lraf); let last = -1;
    const tick = () => { if (!this.fig || !this.fig.isConnected) return; this.lraf = requestAnimationFrame(tick);
      const v = SPRITES || PACKED ? Hank.cur : this.cur, name = v && v.dataset ? v.dataset.clip : '', L = CLIP_LIFT[name];
      const x = L && v.currentTime >= 0 ? L[Math.min(L.length - 1, Math.round(v.currentTime * 12))] / 100 : 0;
      if (x !== last) { last = x; this.fig.style.setProperty('--lift', x); } };
    tick();
  },
  stop() {
    cancelAnimationFrame(this.raf); this.raf = 0; cancelAnimationFrame(this.lraf); this.fig = null; this.cv = null; this.x = null; this.stage = null; this.cur = null;
    for (const v of Object.values(this.vs)) { v.pause(); v.removeAttribute('src'); try { v.load(); } catch (e) { /* gone */ } v.remove(); }
    this.vs = {};
  },
  _still(name) { const u = Assets.pose(name); if (!u) return null; let im = this.stills[name]; if (!im) { im = this.stills[name] = new Image(); im.src = u; } return im.complete && im.naturalWidth ? im : null; },
  // sprites and packed: what is on the board Rabbit's canvas right now, and a key that changes when its picture does
  _source() {
    if ($('hank').classList.contains('pose-show')) { const im = this._still(Hank.name); if (im) return { img: im, W: 1168, H: 960, key: 'still:' + Hank.name }; }
    const c = Hank.cv; return c && Hank.live ? { img: c, W: c.width, H: c.height, key: 'p' + (Hank.paints || 0) } : null;
  },
  _paint() {
    if (!this.cv || !this.cv.isConnected) { this.stop(); return; }
    const s = this._source(); if (!s || s.key === this.key) return; this.key = s.key;
    const d = this.d, fx = s.W / 1168, fy = s.H / 960, cv = this.cv;
    this.x.clearRect(0, 0, cv.width, cv.height);
    this.x.drawImage(s.img, d[0] * fx, d[1] * fy, (d[2] - d[0]) * fx, (d[3] - d[1]) * fy, 0, 0, cv.width, cv.height);
  },
};
addEventListener('resize', () => { if (CardRabbit.cv) CardRabbit._size(); });

// ---- Behind the cards: a painted scene (art pass 2, review round 3: "one template for every event screen", the code gears and the
// board showing through). Each full-screen card stands in its own painted Moonlit Storybook scene that covers the whole screen and hides
// the board: the bonus intro (one per bonus), a scene per win tier that climbs with the count (calm clearing, strange clearing, the tea
// party, the tea party blowing apart), the max win (the giant cracked watch) and the bonus total. No text in the art; the middle band is
// left calm for the title and the number.
//   assets/scenes/<name>.webp     1920 x 1080, landscape screens
//   assets/scenes/<name>-p.webp   a portrait cut of the same painting at full resolution, for screens taller than wide
// Not part of the first load, and never fetched by the late loader either: after the late assets the scenes for this screen shape come in
// one at a time, and a card that needs one first asks for it straight away. A scene that is not in yet: the card shows over the dimmed
// board as before and the scene fades in when it arrives.
// Motion: a slow drift (scale and pan) per scene, a light sweep, a few gold sparks rising, the board's own fairy motes above it; scenes
// cross-fade into each other (tier climbs, tier card to end card) and out to the board.
const SCENE_LV = ['curious', 'curiouser', 'hatter', 'offclock', 'max'];
const SCENE_ORDER = ['curious', 'curiouser', 'end', 'intro-1', 'intro-2', 'intro-3', 'hatter', 'offclock', 'max'];   // most likely first
const Scenes = {
  ready: {}, wait: {}, host: null, name: null,
  portrait: () => innerWidth < innerHeight * .9,
  addr(n, por = this.portrait()) { const f = `assets/scenes/${n}${por ? '-p' : ''}.webp`, e = MANIFEST.find(x => x.p === f); return e ? `${f}?v=${e.v}` : ''; },
  // urgent: this round's own cards (round 4, Oz: an end card came up before its scene was in): fetched at high priority
  load(n, por, urgent) {
    const u = this.addr(n, por); if (!u) return Promise.resolve(null); if (this.wait[u]) return this.wait[u];
    const im = new Image(); im.decoding = 'async'; if (urgent) { im.fetchPriority = 'high'; trace('sceneUrgent', n); }
    // loaded is what counts; decode() is only a head start (Chrome can reject it on a busy page for a picture that loaded fine)
    const p = new Promise((ok, no) => { im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(ok); im.onerror = no; });
    im.src = u;
    return (this.wait[u] = p.then(() => { this.ready[u] = im; return im; }).catch(() => { delete this.wait[u]; trace('sceneMissing', n); return null; }));
  },
  async prefetch() { for (const n of SCENE_ORDER) await this.load(n); trace('scenes', { portrait: this.portrait() }); },
  html() { return '<div class="mo-scene" aria-hidden="true"><b class="sc-gold"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></b></div>'; },
  // fb: a picture that is already loaded (the bonus or base background) shown darkened behind the card while its scene is still on
  // its way, so a card never stands over the board or a bare backdrop (round 4); the scene fades in over it when it lands
  mount(o, n, fb) {
    const host = this.host = o.querySelector('.mo-scene'); this.name = null;
    const u = n && this.addr(n);
    if (host && u && !this.ready[u] && fb) { const i = el('i', 'sc sc-fb on'); i.style.backgroundImage = `url("${fb}")`; host.insertBefore(i, host.querySelector('.sc-gold')); document.documentElement.classList.add('scened'); trace('sceneFallback', { n }); }
    this.show(n);
  },
  // the scene for this card (or the tier it has climbed to); the new one fades in over the old one
  show(n) {
    const host = this.host; if (!host || !n || n === this.name) return; this.name = n;
    const u = this.addr(n); if (!u) return;
    const put = () => {
      if (this.host !== host || this.name !== n || !host.isConnected) return;
      const i = el('i', 'sc sc-' + n); i.style.backgroundImage = `url("${u}")`; host.insertBefore(i, host.querySelector('.sc-gold'));
      if ($('stampede') && !host.querySelector('.sc-fb')) { i.style.transition = 'none'; i.classList.add('on'); }   // under the hole wipe: up at once, the wipe crossfades into it
      else requestAnimationFrame(() => requestAnimationFrame(() => i.classList.add('on')));
      Promise.resolve(this.wait[u]).then(() => setTimeout(() => { if (!i.isConnected) return; for (const o of host.querySelectorAll('.sc')) { if (o === i) break; o.remove(); } }, 900));   // the older ones under it go once it has painted (never a newer one: a fast climb stacks them)
      document.documentElement.classList.add('scened'); trace('scene', { n });
    };
    // the first scene on a card waits until it is in (until then the card shows over the dimmed board); a climb to the next tier's
    // scene goes up at once, so the scene never trails the title: the old one stays under it until the new picture paints
    if (this.ready[u] || host.querySelector('.sc:not(.sc-fb)')) { this.load(n, undefined, true); put(); } else this.load(n, undefined, true).then(im => { if (im) put(); });   // over the stand-in it waits for its picture, then fades in
  },
  // the card is closing: its scene is lifted out and fades away over whatever comes next (the board, or the next card's scene)
  off() {
    const h = this.host; this.host = null; this.name = null;
    const on = document.documentElement.classList.contains('scened'); document.documentElement.classList.remove('scened');
    if (!h || !on || !h.querySelector('.sc')) return;
    const out = el('div', 'sc-out'); out.setAttribute('aria-hidden', 'true'); out.appendChild(h); document.body.appendChild(out);
    const a = out.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420 / Math.max(rate(), .5), easing: 'ease-in', fill: 'forwards' });
    a.finished.catch(() => {}).then(() => out.remove()); setTimeout(() => out.remove(), 1500);
  },
};

// ---- The bonus peak: one free spin that pays 20x the bet or more gets a short tier banner over the board (about 1.5 s, a tap
// skips it; a5: about 2.7 s at normal speed, Turbo keeps 1.5 s), not the full card. Round 4 (mock Engine review: "the bigger moment gets the cheaper look"): the banner is the tier
// card scaled down over the board, the painted vine and watch frame of that tier with the tier's painted scene inside it, the drawn
// tier lettering and the drawn numerals. Same timing as before. Without the frame art it falls back to the dark plaque.
const PEAK_X = 20;
// v19 (Engine mock R3: peak banners on 10 of 14 Off With Their Heads spins, 7.6 s a spin): the bar scales with the bonus, so each one
// gets one or two real peaks (measured per bonus: Rabbit Hole 1.1 at 20x, Tea Party 1.2 at 50x, Off With Their Heads 1.4 at 500x).
// Undo: return PEAK_X for every tier.
const PEAK_BY_TIER = [PEAK_X, PEAK_X, 50, 500];
const peakX = () => PEAK_BY_TIER[(Show && Show.rushTier) || 0] || PEAK_X;
async function peakBanner(spin) {
  // a8: the same tier rule as the tier card (tierOf), so a spin and a total of the same size always get the same word
  const tt = tierOf(spin.pay, false) || { lv: 0, name: WIN_TIERS[0][1] }, lv = Math.min(3, tt.lv), name = WIN_TIERS[lv][1], to = Math.round(spin.pay * Show.bet), money = fmtMoney(to);
  trace('peak', { pay: spin.pay, name });
  const fr = $('boardFrame').getBoundingClientRect(), art = typeof tierArt === 'function' ? tierArt(lv) : '', scene = Scenes.addr(SCENE_LV[lv], false);
  const b = el('div', 'peak lv' + lv + (art ? ' painted' : ''), art
    ? `<div class="pk-gear"></div><div class="pk-scene"></div><img class="pk-frame" src="${art}" alt="" draggable="false"><div class="pk-in"><div class="pk-word">${Letters.html(name)}</div><div class="pk-num"></div></div>`
    : `<div class="pk-gear"></div><div class="pk-word">${Letters.html(name)}</div><div class="pk-num"></div>`);
  b.style.left = fr.left + fr.width / 2 + 'px'; b.style.top = fr.top + fr.height / 2 + 'px';
  // a8 (r1: gold win frames and cat tiles showed through the gaps in the painted frame): a dark cover over the reel well, inside the
  // banner's own layer, so every board layer under the card is hidden while it is up
  if (art) { const cv = el('div', 'pk-cover'); cv.style.width = fr.width * .875 + 'px'; cv.style.height = fr.height * .88 + 'px';
    cv.style.marginLeft = (fr.width * (.0775 + .853 / 2 - .5)) + 'px'; cv.style.marginTop = (fr.height * (.08125 + .856 / 2 - .5)) + 'px';   /* centred on the reel well (#hitFrames box), a little larger than it */ b.prepend(cv); }
  if (art) { const w = Math.min(fr.width * .9, fr.height * .94 * 1400 / 940, innerWidth - 8); b.style.width = w + 'px'; b.style.fontSize = w * .085 + 'px';
    if (scene) { const sc = b.querySelector('.pk-scene'); sc.style.backgroundImage = `url("${scene}")`; Scenes.load(SCENE_LV[lv], false); } }
  else b.style.fontSize = Math.min(fr.width * .11, fr.height * .16) + 'px';
  document.body.appendChild(b);
  const num = b.querySelector('.pk-num'); Numerals.set(num, fmtMoney(0));
  let skip = false, done; const skipped = new Promise(r => { done = r; });
  const prev = tapResolve; tapResolve = () => { skip = true; done(); }; b.addEventListener('click', () => { skip = true; done(); });
  b.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.12)', opacity: 1, offset: .6 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }], { duration: 260 / Math.max(rate(), .5), easing: 'ease-out', fill: 'forwards' });
  Hank.play(Hank.winClip(spin.pay)); Sfx.fanfare(Math.min(lv, 1));
  FX.burst(fr.left + fr.width / 2, fr.top + fr.height / 2, 'spark', 22);
  const D = slowCount(quick(1600, 900)) / rate();   // a5: the banner counts 1.6 s at normal speed, Turbo 0.9 s; a9: about 0.7 s in a bonus at normal speed
  await Promise.race([skipped, new Promise(res => { const t0 = performance.now(); let nt = t0;
    const step = () => { if (skip || !num.isConnected) return res(); const now = performance.now(), k = Math.min(1, (now - t0) / D);
      Numerals.set(num, k < 1 ? (typeof stakeMoney === 'function' ? stakeMoney(Math.round(to * k * k), true) : fmtMoney(Math.round(to * k * k)))   /* the Stake format is exact; its rounded form while counting, as the other count-ups */ : money);
      if (now >= nt && k < 1) { nt = now + 80; Sfx.tick(); }
      if (k < 1) requestAnimationFrame(step); else res(); }; step(); })]);
  Numerals.set(num, money); b.classList.add('landed'); Sfx.countHit(lv);
  trace('peakLanded', { text: num.textContent, skipped: skip });
  if (!skip) await Promise.race([skipped, wait(quick(800, 380))]);   // a5: the landed figure sits 0.8 s (was 0.38 s)
  tapResolve = prev;
  await b.animate([{ opacity: 1, transform: 'translate(-50%,-50%) scale(1)' }, { opacity: 0, transform: 'translate(-50%,-50%) scale(.85)' }], { duration: 180 / Math.max(rate(), .5), fill: 'forwards' }).finished.catch(() => {});
  b.remove();
}

// ---- Base dud throw: every watch thrown this spin lands off every winning line, so the throw pays nothing. It plays fast.
function isDudThrow(spin) {
  const t = spin.toss; if (!t || !t.steps.length || t.steps.some(s => s.bounce)) return false;
  const hit = new Set(); for (const w of spin.lines || []) for (const [r, h] of w.cells) hit.add(r + ':' + h);
  return t.steps.every(s => !hit.has(s.reel + ':' + s.row));
}

// ---- The way into a bonus when the painted hole is in: zoom and turn down the rabbit hole (about 0.9 s), the scene swaps in the
// dark at the bottom, then the forest opens out from the middle. Without the art, the clock wipe in 72-stampede.js runs.
async function holeWipe(tier, swap, img) {
  const k = Time.sup ? 2 : Time.turbo ? 1.5 : 1, D = 950 / k / TEST_SPEED;
  const host = el('div', 'lv' + tier + ' hole'); host.id = 'stampede'; const cv = el('canvas', 'stm-wipe'); host.appendChild(cv); document.body.appendChild(host);
  const W = innerWidth, H = innerHeight, dpr = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const x = cv.getContext('2d'); x.scale(dpr, dpr);
  const cx = W / 2, cy = H / 2, diag = Math.hypot(W, H);
  const io = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, ein = u => u * u * u;
  let swapped = false, ticks = 0; Sfx.whoosh();
  await new Promise(done => {
    const t0 = performance.now();
    const frame = now => {
      const q = Math.min(1, (now - t0) / D);
      x.clearRect(0, 0, W, H);
      if (q < .55) {
        const u = q / .55, rIris = diag * .55 * io(Math.min(1, u / .7)), side = diag * (1.1 + 5 * ein(u)), ang = u * Math.PI * 1.6;
        x.save(); x.beginPath(); x.arc(cx, cy, Math.max(1, rIris), 0, Math.PI * 2); x.clip();
        x.fillStyle = '#05080B'; x.fillRect(0, 0, W, H);
        x.translate(cx, cy); x.rotate(ang); x.drawImage(img, -side / 2, -side / 2, side, side); x.restore();
        if (rIris < diag * .5) { x.strokeStyle = '#0D1218'; x.lineWidth = Math.max(6, diag * .012); x.beginPath(); x.arc(cx, cy, rIris, 0, Math.PI * 2); x.stroke(); }
        const dark = Math.max(0, (u - .7) / .3) * .35; if (dark > 0) { x.fillStyle = `rgba(5,8,11,${dark.toFixed(3)})`; x.fillRect(0, 0, W, H); }
      } else {
        // round 4 (art director: a 0.16 s fully black frame between the tunnel and the intro card): no black hold. The tunnel keeps
        // turning and zooming and crossfades straight out over the bonus intro, which is already up under it (its scene, or the
        // bonus forest darkened until the scene lands)
        const u = (q - .55) / .45, side = diag * (6.1 + 3 * u), ang = Math.PI * 1.6 + u * Math.PI * .6;
        x.save(); x.globalAlpha = Math.max(0, 1 - io(u)); x.fillStyle = 'rgba(5,8,11,.35)'; x.fillRect(0, 0, W, H);
        x.translate(cx, cy); x.rotate(ang); x.drawImage(img, -side / 2, -side / 2, side, side); x.restore();
      }
      const tn = Math.floor(q * 6); if (tn > ticks) { ticks = tn; Sfx.tick(); }
      if (!swapped && q >= .55) { swapped = true; try { swap(); } catch (e) { trace('stampedeSwapError', String(e)); } }
      if (q < 1) requestAnimationFrame(frame); else done();
    };
    requestAnimationFrame(frame);
  });
  host.remove();
}

// ---- 76-ambient.js
// Living backdrops (Engine review: "Lack of background animations"). Each of the four painted scenes, the base forest and the three
// bonus backdrops, gets 3 to 5 slow ambient layers that sit inside #bgfx: over the painted art, under the board, HUD and Petrik, and
// never taking a pointer event.
//   base forest: two hanging vines sway, the glowing toadstools breathe, soft moonbeams drift, a few leaves fall
//   Rabbit Hole burrow: both lamps swing on their hooks and their flames flicker, cool light breathes at the top of the shaft and warm
//     light below, now and then a teacup, book, jar or pocket watch tumbles down the shaft
//   Mad Tea Party: every paper lantern swings on its string and its light flickers, stars twinkle
//   Queen's rose garden: the pennants on the poles and the castle wave, candle light flickers in the castle windows, rose petals drift
// The swaying parts are cut from the backdrop itself by tools/ambient/make-ambient.py: the part (its own pixels) over a clean plate
// (the backdrop with the part painted out, only where the part sweeps), so no doubled outline shows when it moves. A scene's plates
// and parts go in together only after all their pictures have decoded, so the art never blinks.
// Cost: CSS transform and opacity animations only (the compositor runs them), no canvas, no filter, no per-frame script. Only the
// scene on show runs; everything pauses while the tab is hidden or a painted card scene covers the backdrop; pieces outside the window
// are not drawn at all; phones get fewer falling pieces. Reduced motion: the parts stay at rest and nothing falls.
/*AMB-DATA*/
const AMB_DATA = {"base":{"parts":[{"id":"vine2","k":"hang","a":3.2,"b":[17.985,11.654,3.004,12.565],"o":[40.86,3.63],"p":[17.656,11.263,3.553,13.346]},{"id":"vine3","k":"hang","a":3.4,"b":[91.062,22.135,1.429,5.273],"o":[65.38,8.64],"p":[90.696,21.745,2.161,6.055]}],"props":[]},"hole":{"parts":[{"id":"lampL","k":"swing","a":2.2,"b":[18.292,32.444,3.833,14.815],"o":[79.35,-18.0],"p":[17.708,31.926,4.958,15.852]},{"id":"lampR","k":"swing","a":2.2,"b":[77.833,27.926,5.208,19.63],"o":[46.4,6.42],"p":[77.292,27.407,6.292,20.667]}],"props":[{"id":"cup","w":4.292,"h":6.593},{"id":"book","w":6.625,"h":8.741},{"id":"jar","w":3.833,"h":9.037},{"id":"watch","w":12.125,"h":21.037}]},"tea":{"parts":[{"id":"lan1","k":"swing","a":3.0,"b":[2.917,20.593,2.875,7.111],"o":[44.93,-47.92],"p":[2.417,20.074,3.917,8.148]},{"id":"lan2","k":"swing","a":2.6,"b":[10.042,16.519,5.833,10.593],"o":[49.29,-23.08],"p":[9.542,15.926,6.833,11.704]},{"id":"lan3","k":"swing","a":2.6,"b":[23.042,12.074,5.833,10.593],"o":[39.29,-20.28],"p":[22.542,11.481,6.833,11.63]},{"id":"lan4","k":"swing","a":3.0,"b":[39.458,7.037,4.833,9.185],"o":[59.48,-20.16],"p":[38.958,6.444,5.833,10.37]},{"id":"lan5","k":"swing","a":3.0,"b":[56.792,6.815,4.667,8.963],"o":[36.61,-18.18],"p":[56.292,6.296,5.667,10.074]},{"id":"lan6","k":"swing","a":2.6,"b":[69.792,9.407,5.667,10.963],"o":[53.68,-23.65],"p":[69.25,8.889,6.708,12.0]},{"id":"lan7","k":"swing","a":2.6,"b":[85.375,15.63,5.667,10.667],"o":[46.32,-20.14],"p":[84.875,15.037,6.667,11.778]},{"id":"lan8","k":"swing","a":3.0,"b":[93.5,19.778,3.333,7.185],"o":[60.0,-44.33],"p":[93.0,19.259,4.375,8.222]}],"props":[]},"heads":{"parts":[{"id":"flag1","k":"wave","a":3.0,"b":[13.208,7.926,9.833,8.889],"o":[7.2,24.17],"p":[12.958,7.333,10.333,10.741]},{"id":"flag3","k":"wave","a":3.6,"b":[36.5,5.259,4.708,4.222],"o":[8.85,22.81],"p":[36.25,4.815,5.208,5.333]},{"id":"flag4","k":"wave","a":3.6,"b":[73.417,9.111,4.208,4.444],"o":[13.86,28.33],"p":[73.167,8.667,4.708,5.333]},{"id":"flag6","k":"wave","a":3.0,"b":[86.292,6.444,9.208,7.259],"o":[7.69,25.51],"p":[86.042,5.333,9.708,9.111]}],"props":[]}};
/*END-AMB-DATA*/

const Ambient = (() => {
  const NAMES = ['base', 'hole', 'tea', 'heads'];
  let root = null, built = {}, shown = '', lite = false;
  const url = p => (typeof Assets !== 'undefined' && Assets.urls[p]) || (() => { const e = typeof MANIFEST !== 'undefined' && MANIFEST.find(x => x.p === p); return e ? `${p}?v=${e.v}` : ''; })();
  const svg = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  // hand-drawn bits in the house style: ink #0D1218 outline, flat fill, one highlight stroke
  const LEAF = [svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 24"><path d="M2 12C10 1 28 1 38 12 28 23 10 23 2 12Z" fill="#35524A" stroke="#0D1218" stroke-width="2.2"/><path d="M5 12H33" stroke="#0D1218" stroke-width="1.4"/><path d="M9 8.5C15 4.5 24 4.5 30 8" stroke="#5E7F66" stroke-width="1.6" fill="none"/></svg>'),
    svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 24"><path d="M2 12C10 1 28 1 38 12 28 23 10 23 2 12Z" fill="#4A5A3A" stroke="#0D1218" stroke-width="2.2"/><path d="M5 12H33" stroke="#0D1218" stroke-width="1.4"/><path d="M9 8.5C15 4.5 24 4.5 30 8" stroke="#7A8A58" stroke-width="1.6" fill="none"/></svg>')];
  const PETAL = svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 28"><path d="M12 2C21 6 23 18 12 26 1 18 3 6 12 2Z" fill="#C8333A" stroke="#0D1218" stroke-width="1.8"/><path d="M9 8C11 6 14 6 15 8" stroke="#E8676B" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>');
  const STAR = svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M10 0C11 7 13 9 20 10 13 11 11 13 10 20 9 13 7 11 0 10 7 9 9 7 10 0Z" fill="#F2EDE4"/></svg>');
  const AR = 16 / 9;   // every backdrop is 16:9, so a square piece is w% wide and w * AR % tall
  // a piece placed in backdrop percent: x, y, w, h
  function piece(host, cls, x, y, w, h, css) { const e = el('i', cls); e.style.cssText = `left:${+x.toFixed(3)}%;top:${+y.toFixed(3)}%;width:${+w.toFixed(3)}%;height:${+h.toFixed(3)}%;${css || ''}`; host.appendChild(e); return e; }
  const R = (a, b) => a + Math.random() * (b - a);
  const T = (d0, d1) => { const d = R(d0, d1); return `--d:${d.toFixed(2)}s;--dl:${(-R(0, d)).toFixed(2)}s`; };
  // the swaying parts cut from the art: the plate under, the part over (data from make-ambient.py)
  function parts(host, scene) {
    const D = AMB_DATA[scene] || { parts: [] }, pics = [];
    for (const q of D.parts) {
      const pu = url(`assets/amb/${scene}-${q.id}-p.webp`), cu = url(`assets/amb/${scene}-${q.id}.webp`); if (!pu || !cu) continue;
      pics.push(pu, cu);
      piece(host, 'amb-plate', q.p[0], q.p[1], q.p[2], q.p[3], `background-image:url("${pu}")`);
      const per = { swing: [3.8, 5.6], hang: [5, 7.5], wave: [1.7, 2.5] }[q.k] || [4, 6];
      piece(host, 'amb-part amb-' + q.k, q.b[0], q.b[1], q.b[2], q.b[3], `background-image:url("${cu}");--ox:${q.o[0]}%;--oy:${q.o[1]}%;--a:${q.a};${T(per[0], per[1])}`);
    }
    return pics;
  }
  // a soft light: centre x, y and radius r in backdrop width percent
  function glow(host, x, y, r, col, kind, t) { return piece(host, 'amb-glow amb-' + (kind || 'flicker'), x - r, y - r * AR, r * 2, r * 2 * AR, `--c:${col};${t || T(2.4, 3.6)}`); }
  // something falling: the outer piece travels (fall = [dx, dy] in parts of the backdrop's width and height), the inner one sways and turns
  function faller(host, kind, x, y, w, art, fall, o) {
    const e = piece(host, 'amb-fall', x, y, w, w * AR * (o.ar || .6), `--dx:calc(var(--aw) * ${fall[0].toFixed(3)});--dy:calc(var(--ah) * ${fall[1].toFixed(3)});${T(o.d0, o.d1)}`);
    const f = el('i', 'amb-' + kind); f.style.cssText = `background-image:${art};--sw:calc(var(--aw) * ${R(.006, .014).toFixed(4)});${T(2.2, 3.6)}`; e.appendChild(f);
    if (o.lite) e.classList.add('amb-lite-off'); return e;
  }
  const BUILD = {
    base(h) {
      const pics = parts(h, 'base');
      // the glowing toadstool clumps breathe (positions in backdrop percent)
      for (const [x, y, r] of [[4.8, 70.3, 3.6], [17.6, 56.6, 2.4], [76.6, 63.8, 3.2], [87.9, 79.1, 3.4], [96.9, 72.6, 3.0], [97.4, 61.2, 1.8], [38.8, 51.6, 1.6]])
        glow(h, x, y, r, 'rgba(108,200,215,.42)', 'pulse', T(3.6, 6.2));
      for (const [x, w, r] of [[24, 7, 14], [47, 9, -6], [71, 7, -16]]) piece(h, 'amb-beam', x, -4, w, 78, `--r:${r}deg;${T(11, 17)}`);
      [3, 12, 40, 58, 84, 93].forEach((x, i) => faller(h, 'leaf', x + R(-2, 2), R(-6, -2), 1.6, LEAF[i % 2], [R(-.06, .06), R(.8, 1.05)], { d0: 15, d1: 24, lite: i % 2 === 1 }));
      return pics;
    },
    hole(h) {
      const pics = parts(h, 'hole');
      // each lamp: its flame flickers, and the warm wash it throws on the burrow wall flickers with it
      glow(h, 20.1, 40.0, 3.4, 'rgba(255,196,96,.5)'); glow(h, 80.4, 38.5, 3.8, 'rgba(255,196,96,.5)');
      glow(h, 18.5, 42.0, 10, 'rgba(255,178,80,.17)'); glow(h, 82.5, 40.0, 11, 'rgba(255,178,80,.17)');
      piece(h, 'amb-glow amb-pulse', 30, -14, 40, 40, `--c:rgba(150,200,225,.22);${T(6, 9)}`);
      piece(h, 'amb-glow amb-pulse', 28, 80, 44, 44, `--c:rgba(255,170,70,.30);${T(5, 8)}`);
      (AMB_DATA.hole || { props: [] }).props.forEach((q, i) => {
        const u = url(`assets/amb/hole-${q.id}.webp`); if (!u) return; pics.push(u);
        const w = q.w * .62, x = R(43, 55) - w / 2, cyc = [23, 29, 37, 31][i % 4];
        const e = piece(h, 'amb-drop', x, -q.h * .62 - 3, w, q.h * .62, `background-image:url("${u}");--dx:calc(var(--aw) * ${R(-.05, .05).toFixed(3)});--dy:calc(var(--ah) * 1.22);--rot:${(R(160, 300) * (i % 2 ? -1 : 1)).toFixed(0)}deg;--d:${cyc}s;--dl:${-(i * 7.3 + 2).toFixed(1)}s`);
        if (i >= 2) e.classList.add('amb-lite-off'); });
      return pics;
    },
    tea(h) {
      const pics = parts(h, 'tea');
      for (const q of (AMB_DATA.tea || { parts: [] }).parts) glow(h, q.b[0] + q.b[2] / 2, q.b[1] + q.b[3] * .58, q.b[2] * .95, 'rgba(255,214,140,.40)');
      for (const [x, y, s] of [[4.0, 14.2, .7], [12.3, 5.0, .6], [34.9, 17.8, .9], [66.4, 24.7, 1], [86.9, 5.2, .7], [90.8, 14.8, .8], [46.5, 9.6, .6], [53.5, 12.4, .7], [58.0, 6.2, .5]])
        piece(h, 'amb-star', x - s / 2, y - s * AR / 2, s, s * AR, `background-image:${STAR};${T(2.6, 4.4)}`);
      return pics;
    },
    heads(h) {
      const pics = parts(h, 'heads');
      // candle light in the castle windows (backdrop pixels / 24 and / 13.5 = percent)
      for (const [x, y] of [[866, 228], [1012, 205], [1043, 205], [1075, 205], [1307, 205], [1338, 205], [1370, 205], [1455, 160], [1482, 160], [1765, 310], [1120, 370], [1286, 370]])
        glow(h, x / 24, y / 13.5, .55, 'rgba(240,180,41,.75)', 'flicker', T(2.2, 3.4));
      [5, 15, 26, 45, 74, 90].forEach((x, i) => faller(h, 'petal', x + R(-2, 2), R(-6, -2), 1.2, PETAL, [R(.02, .09), R(.75, 1)], { ar: 1.17, d0: 13, d1: 20, lite: i % 2 === 1 }));
      return pics;
    },
  };
  // a scene's pieces are made the first time it shows, and go in only once every picture in it has decoded
  function build(name) {
    if (built[name]) return; built[name] = 'loading';
    const host = root.querySelector(`.amb-s[data-s="${name}"]`), box = el('div', 'amb-in'), pics = BUILD[name](box);
    Promise.all(pics.map(u => { const im = new Image(); im.src = u; return im.decode().catch(() => {}); }))
      .then(() => { host.appendChild(box); built[name] = 'ready'; cull(); trace('ambient', { scene: name, pieces: box.querySelectorAll('i').length }); });
  }
  // which scene shows: the backdrop that is on, once its painting is in (a stand-in colour gets no ambient)
  function sync() {
    if (!root) return;
    const on = document.querySelector('#bgs > .bg.on'), name = on && !on.classList.contains('standin') && /url\(/.test(on.style.backgroundImage) ? on.dataset.bg : '';
    if (name && BUILD[name]) build(name);
    if (name === shown) return; shown = name;
    for (const s of root.children) s.classList.toggle('on', s.dataset.s === name);
  }
  // window size: the backdrop's px size for the falling paths, the lighter set on small screens, and nothing drawn outside the window
  function size() {
    if (!root) return; const r = root.getBoundingClientRect();
    root.style.setProperty('--aw', r.width.toFixed(1) + 'px'); root.style.setProperty('--ah', r.height.toFixed(1) + 'px');
    lite = Math.min(innerWidth, innerHeight) < 500 || innerWidth < 520; root.classList.toggle('amb-lite', lite); cull();
  }
  function cull() {
    if (!root) return; const W = innerWidth, H = innerHeight, pad = 24;
    for (const e of root.querySelectorAll('.amb-in > i:not(.amb-fall):not(.amb-drop)')) {
      const r = e.getBoundingClientRect();
      e.classList.toggle('amb-off', !!r.width && (r.right < -pad || r.left > W + pad || r.bottom < -pad || r.top > H + pad)); }
  }
  function pause() { if (root) root.classList.toggle('amb-paused', !!document.hidden); }
  return {
    start() {
      if (root) return; const fx = $('bgfx'); if (!fx) return;
      root = el('div', ''); root.id = 'amb'; root.setAttribute('aria-hidden', 'true');
      for (const n of NAMES) { const s = el('div', 'amb-s'); s.dataset.s = n; root.appendChild(s); }
      fx.insertBefore(root, fx.firstChild);   // under the fog and the hole-light motes
      const mo = new MutationObserver(sync);
      document.querySelectorAll('#bgs > .bg').forEach(b => mo.observe(b, { attributes: true, attributeFilter: ['class', 'style'] }));
      new MutationObserver(size).observe(fx, { attributes: true, attributeFilter: ['style'] });   // Layout moves #bgfx with the backdrop
      addEventListener('resize', size); document.addEventListener('visibilitychange', pause);
      size(); pause(); sync();
    },
    get scene() { return shown; },
    get lite() { return lite; },
  };
})();
(function ambientBoot() { if ($('bgfx')) Ambient.start(); else setTimeout(ambientBoot, 200); })();

// ---- 80-ui.js
// Menus, bet control, rules page, the control bar's panels.
// Autoplay: counts the spins still to run. startRound asks it for the next one when a round ends.
const Auto = {
  left: 0,
  start(n) { this.left = n - 1; UI.setBusy(busy); startRound(); },
  stop() { if (!this.left) return; this.left = 0; UI.setBusy(busy); },
  next() {
    setTimeout(() => {
      if (!this.left || busy) return;
      if (UI.stakeOf(UI.armed || 'BASE') > UI.balance) { this.stop(); return; }
      this.left--; startRound();
    }, Time.turbo ? 150 : 350);
  },
};
const UI = {
  balance: 0, config: null, betI: 0, armed: null, rushing: false,
  setBalance(b) { this.balance = b.amount; const e = $('balance'); fitText(e, fmtMoney(b.amount), 9); e.dataset.amount = b.amount; this.refresh(); hudFit(); },
  bet() { return this.config.betLevels[this.betI]; },
  costOf(mode) { return GAME.modes.find(m => m.name === mode).cost; },
  stakeOf(mode) { return this.bet() * this.costOf(mode); },
  setRushing(on) { this.rushing = on; document.body.classList.toggle('in-bonus', !!on); if (on) ['betDown', 'betUp', 'btnBuy'].forEach(id => { const e = $(id); if (e) e.disabled = true; }); this.refresh(); },   // round 4: dimmed and off for the whole bonus
  setBusy(b) { if (!b) { this.rushing = false; document.body.classList.remove('in-bonus'); } const lock = b || Auto.left > 0; document.body.classList.toggle('busy', lock); if (typeof Board !== 'undefined' && Board.reels.length) Board.idleFx(!lock); ['betDown', 'betUp', 'btnBuy', 'btnAdd'].forEach(id => { $(id).disabled = lock; }); $('spin').classList.toggle('active', b); this.refresh(); },
  refresh() {
    if (!this.config || !GAME) return;
    const mode = this.armed || 'BASE', def = GAME.modes.find(m => m.name === mode);
    // a stay-on buy: the BET label becomes the mode's name and the number its price per spin, all the time it is on (Void-style HUD 2026-11-26)
    const bb = $('bet').closest('.betbox'); bb.dataset.mode = this.armed || ''; bb.querySelector('.lbl').textContent = this.armed ? def.label : 'BET';
    $('bet').textContent = fmtMoney(this.armed ? this.stakeOf(mode) : this.bet());
    const running = Auto.left > 0, word = this.rushing ? 'Skip' : running ? 'Stop' : 'Spin';   // always Spin, a stay-on buy shows its name on the Drive-Thru sign and its price under Spin (Oz 2026-11-18)
    $('spinT').textContent = word;
    $('spinS').textContent = this.rushing ? '' : running ? String(Auto.left) : fmtMoney(this.stakeOf(mode));
    $('spin').classList.toggle('plain', word === 'Spin');
    $('spin').setAttribute('aria-label', this.rushing ? 'Skip this spin' : running ? 'Stop autoplay' : 'Spin');
    const ab = $('btnAuto'); ab.classList.toggle('on', running); ab.classList.toggle('count', running); ab.setAttribute('aria-pressed', running); $('autoN').textContent = running ? Auto.left : ''; ab.disabled = busy && !running;
    // the bonus slab carries only its icon; while a stay-on mode is on it is the DEACTIVATE slab (the mode's name is on the bet label)
    const bt = $('btnBuy'); bt.classList.toggle('armed', !!this.armed);
    bt.querySelector('span').textContent = this.armed ? 'Deactivate' : '';
    bt.setAttribute('aria-label', this.armed ? 'Deactivate ' + def.label : 'Features');
    $('btnTurbo').classList.toggle('on', Time._turbo); $('btnTurbo').classList.toggle('sup', Time._sup); $('btnTurbo').setAttribute('aria-pressed', Time._turbo); $('btnTurbo').setAttribute('aria-label', Time.sup ? 'Super Turbo' : 'Turbo');
    if ($('modalBuy').classList.contains('on')) this.renderCards();
    hudFit();
  },
  stepBet(d) { const n = this.betI + d; if (n < 0 || n >= this.config.betLevels.length) return; this.betI = n; store.set(BET_KEY, this.bet()); this.refresh(); },   // silent: a bet change needs no sound (Oz 2026-11-18)
  open(id) { $(id).classList.add('on'); },
  // the info panel (the i stone): Rules, Settings and Menu as three tabs of one panel; each tab is one of the old panels, opened in place
  openInfo(id) {
    const tabs = ['modalRules', 'modalSet', 'modalMenu'], was = tabs.some(m => $(m).classList.contains('on'));
    tabs.forEach(m => { $(m).classList.remove('on'); $(m).classList.toggle('swap', was); });   // a tab change swaps the page in place (no pop-in)
    if (id === 'modalSet') { this.syncSettings(); this.open('modalSet'); }
    else if (id === 'modalMenu') this.openMenu();
    else { this.renderRules(); this.open('modalRules'); }
  },
  closeAll() { document.querySelectorAll('.modal').forEach(m => m.classList.remove('on')); $('confirm').innerHTML = ''; },

  // a mode's title plaque: the bonus it leads to (Drink Me holes and Down The Rabbit Hole on the hole plaque, Running Late and Mad Tea Party
  // on the tea party one, Now Or Never on Off With Their Heads), the name printed on its slate centre. Until the art is in, a CSS stone plaque.
  plaque(mode, label, cls = '') {
    const n = { SALT: 1, ORDER: 2, LUNCH: 1, DINNER: 2, BON: 3 }[mode] || 1, src = Assets.art('title-' + n);
    return `<span class="cplq pl${n}${src ? '' : ' standin'}">${src ? `<img src="${src}" alt="">` : ''}<span class="ct${cls}">${Letters.html(label)}</span></span>`;
  },
  renderCards() {
    const art = { SALT: 'hole', ORDER: 'watch', LUNCH: 'hole', DINNER: 'hat', BON: 'watch-red' };
    const r1 = GAME.rush[0], r2 = GAME.rush[1];
    // the odds below are measured from the Time's Up v1 lookup tables (math/stake/out-v1, report.json)
    const copy = {
      SALT: 'Stays on until you switch it off. Rabbit Holes land more often: a bonus about 1 in 35 spins (Spin: 1 in 166).',
      ORDER: 'Stays on until you switch it off. Every spin the Rabbit throws 7 to 9 watches. They can still miss the lines.',
      LUNCH: `Straight into ${+r1.spins} free spins of ${BONUS[1].name}. It opens with one watch on the board.`,
      DINNER: `Straight into ${+r2.spins} free spins of ${BONUS[2].name}. It opens with two watches, one of them on a long timer.`,
      BON: `Stays on until you switch it off. Every spin: 86% two Rabbit Holes and nothing, 13% (about 1 in 7.5) five Rabbit Holes and ${BONUS[3].name}, which always pays 2,000x or more, and 0.5% (1 in 200) a straight max win spin. One real spin decides.`,
    };
    this._copy = copy; this._art = art;
    // the bet can be changed right here on the menu board (Oz 2026-11-23), not only inside a mode's confirm: every price follows
    if (!$('dtBet')) { $('buyNote').innerHTML = '<span>Prices at your</span><span class="betrow dtbet"><button class="rnd" id="dtDown" aria-label="Lower bet">-</button><b id="dtBet"></b><button class="rnd" id="dtUp" aria-label="Raise bet">+</button></span><span>bet</span>';
      $('dtDown').onclick = () => { this.stepBet(-1); this.renderCards(); }; $('dtUp').onclick = () => { this.stepBet(1); this.renderCards(); }; }
    $('dtBet').textContent = fmtMoney(this.bet()); $('dtDown').disabled = this.betI <= 0; $('dtUp').disabled = this.betI >= this.config.betLevels.length - 1;
    // the drive-thru menu board (Oz 2026-11-13): three sections like a real fast-food sign, one row per buy with its picture, a one-line pitch and a big price.
    // Sides and the Secret Menu stay on spin after spin (a switch); Combos go straight into a Rush and sit last (Oz 2026-11-18). The full copy shows in the confirm popup and on hover.
    const pitch = { SALT: 'More Rabbit Holes. A bonus about 1 in 35', ORDER: '7 to 9 watches every spin', LUNCH: `${+r1.spins} free spins, opens with 1 watch`, DINNER: `${+r2.spins} free spins, opens with 2 watches`,
      BON: '86% nothing, 13% Off With Their Heads (pays 2,000x+), max win 1 in 200' };   // the max-win odds on the card too (Engine WARN, Gate 5). v6 math (Oz 2026-12-01 'hard set 1 in 200'): out-v6 BON table, max books exactly 1 in 200, bonus 1 in 7.53
    // Void-style buy menu (2026-11-26): one row of themed cards, cheapest first. Each card is the bonus's title plaque on its bonus
    // backdrop (Stage 5 art), five volatility dots, one line of text, the price big in gold and one button. Stay-on modes say Switch On.
    const ORDER_BY_PRICE = ['SALT', 'LUNCH', 'ORDER', 'DINNER', 'BON'];
    const VOL = { SALT: 3, ORDER: 2, LUNCH: 3, DINNER: 4, BON: 5 };   // how swingy each buy plays (a design read of the modes, not a measured figure)
    // A5-UI (Oz 2026-11-27: "everything looks the same, give it some life"): each card has its own accent (CSS, .vc-<mode>), a small
    // charm of its own in the face corner with its own idle (a glowing hole, a swinging watch, a tumble of watches, a bobbing hat, a
    // ticking red watch), a light sweep on its own beat, a tag (stays on / free spins) and a quiet note under the price
    const CHARM = { SALT: [[8]], LUNCH: [[9]], ORDER: [[9], [9], [9]], DINNER: [[0]], BON: [[9]] };
    const charm = m => `<span class="ccharm" aria-hidden="true">${(CHARM[m] || []).map(([id], i) => `<i style="--j:${i}"><img src="${Assets.sym(id)}" alt="" draggable="false"></i>`).join('')}</span>`;
    const card = (m, k) => { const def = GAME.modes.find(x => x.name === m); if (!def) return ''; const stake = this.stakeOf(m), broke = stake > this.balance, on = this.armed === m;
      const act = on ? 'Switch Off' : ARMABLE.has(m) ? 'Switch On' : 'Buy', n = { SALT: 1, ORDER: 2, LUNCH: 1, DINNER: 2, BON: 3 }[m], face = Assets.art('bg-' + n);
      return `<button class="card vc vc-${m.toLowerCase()}${on ? ' armed' : ''}${m === 'BON' ? ' hot' : ''}" data-mode="${m}"${broke && !on ? ' data-broke="1"' : ''} title="${esc(copy[m])}" style="--k:${k}">
        <span class="cface"${face ? ` style="background-image:url('${face}')"` : ''}>${this.plaque(m, def.label)}${charm(m)}<i class="cshine" aria-hidden="true"></i><span class="ctag">${ARMABLE.has(m) ? 'Stays on' : 'Free spins'}</span></span>
        <span class="vdots" role="img" aria-label="Volatility ${VOL[m]} of 5">${[1, 2, 3, 4, 5].map(i => `<i${i <= VOL[m] ? ' class="on"' : ''}></i>`).join('')}</span>
        <span class="cm"><span class="cd">${esc(pitch[m])}</span>${on ? '<span class="cf">On every spin</span>' : broke ? '<span class="cf broke">Not enough balance</span>' : ''}</span>
        <span class="cp"><span class="cs">${fmtMoney(stake)}</span><span class="cper">${ARMABLE.has(m) ? 'each spin' : 'one bonus'}</span></span>
        <span class="cbuy${on ? ' on' : ''}" aria-hidden="true">${act}</span>
      </button>`; };
    // a6 (Oz: "make the bonus buy screen a little bigger, split it into spins and buys"): the stay-on spins in one group, the bonus buys in the other
    const all = ORDER_BY_PRICE.filter(m => BUY_ORDER.includes(m)), spins = all.filter(m => ARMABLE.has(m)), buys = all.filter(m => !ARMABLE.has(m)); let k = 0;
    const grp = (cls, title, note, ms) => ms.length ? `<section class="cgrp ${cls}" aria-label="${title}"><h4 class="cg-h"><b>${title}</b><span>${note}</span></h4><div class="crow">${ms.map(m => card(m, k++)).join('')}</div></section>` : '';
    $('cards').innerHTML = grp('cg-spins', 'Spins', 'stay on, priced each spin', spins) + grp('cg-buys', 'Buys', 'one bonus, straight in', buys);
    drawnNums('#cards .cp .cs');   // A8-UI: the prices in the drawn numerals (the font stays for any sign the sheet lacks)
    document.querySelectorAll('.card').forEach(c => { c.onclick = () => this.pickCard(c.dataset.mode, c.dataset.broke); });
  },
  pickCard(mode, broke) {
    if (broke) { Sfx.broke(); this.closeAll(); this.showDeposit(); return; }
    // Salt and Crispy switch on with one tap; Order Up, Mystery Bag and Bag Or Nothing confirm first, then stay on too. Tapping an armed card switches it off.
    if (ARMABLE.has(mode) && (!ARM_CONFIRM.has(mode) || this.armed === mode)) { this.armed = this.armed === mode ? null : mode; this.streak = 0; if (this.armed) Sfx.buyConfirm(); else Sfx.buyCancel(); this.closeAll(); this.refresh(); return; }
    Sfx.click();
    document.querySelectorAll('.card').forEach(x => x.classList.toggle('picked', x.dataset.mode === mode));   // the card the confirm popup is about
    // a popup over the menu, like Mango Surf's: the buy, what it does, a bet changer and the price, one big button
    const def = GAME.modes.find(x => x.name === mode), c = $('confirm');
    c.innerHTML = `<div class="cfwin cf-${mode.toLowerCase()}" role="dialog" aria-modal="true" aria-label="Confirm ${esc(def.label)}">
      ${this.plaque(mode, def.label, ' cft')}<div class="cfd">${esc(this._copy[mode])}</div>
      <div class="cfrow"><span class="k">Bet</span><span class="betrow"><button class="rnd" id="cfDown" aria-label="Lower bet">-</button><b id="cfBet"></b><button class="rnd" id="cfUp" aria-label="Raise bet">+</button></span></div>
      <div class="cfrow"><span class="k">Price</span><b class="cfp" id="cfPrice"></b></div>
      <button class="chunk go" id="confYes">Buy</button><button class="chunk" id="confNo">Never Mind</button></div>`;
    const paint = () => { const stake = this.stakeOf(mode), broke = stake > this.balance; $('cfBet').textContent = fmtMoney(this.bet()); $('cfPrice').textContent = fmtMoney(stake);
      $('cfDown').disabled = this.betI <= 0; $('cfUp').disabled = this.betI >= this.config.betLevels.length - 1; $('confYes').disabled = broke; $('confYes').textContent = broke ? 'Not enough balance' : ARMABLE.has(mode) ? 'Switch On' : 'Buy'; };
    paint();
    $('cfDown').onclick = () => { this.stepBet(-1); this.renderCards(); paint(); };
    $('cfUp').onclick = () => { this.stepBet(1); this.renderCards(); paint(); };
    const close = () => { Sfx.buyCancel(); c.innerHTML = ''; document.querySelectorAll('.card.picked').forEach(x => x.classList.remove('picked')); };
    $('confNo').onclick = close; c.onclick = e => { if (e.target === c) close(); };
    // a stay-on buy only switches on here: nothing is charged and nothing spins until the player presses Spin (Oz 2026-11-18)
    $('confYes').onclick = () => { if (this.stakeOf(mode) > this.balance) return; Sfx.buyConfirm(); if (ARMABLE.has(mode)) { this.armed = mode; this.streak = 0; this.closeAll(); this.refresh(); trace('armed', { mode }); return; } this.closeAll(); this.refresh(); startRound(mode); };
  },
  showDeposit() {
    const suggest = this.balance <= 0 ? 1000 * API : null;   // an empty wallet gets a pointer to the amount that plays best
    $('deposits').innerHTML = this.config.deposits.map(a => `<button class="chunk go dep${+a === suggest ? ' sug' : ''}" data-a="${+a}">${fmtMoney(+a)}${+a === suggest ? '<small>Suggested</small>' : ''}</button>`).join('');
    this.bindDeposits('#deposits .dep');
    this.showAddBalance();
    this.open('modalAdd');
  },
  showAddBalance() { $('addBal').textContent = 'Balance: ' + fmtMoney(this.balance); },
  bindDeposits(sel) {
    // Every tap is taken at once (a press flash, never a locked button) and queued; the queue sends one deposit at a time across
    // both panels, so a late reply can never put an old balance on screen. Oz: a slow reply used to freeze the box for seconds.
    document.querySelectorAll(sel).forEach(b => { b.onclick = () => {
      Sfx.click(); b.classList.remove('tapped'); void b.offsetWidth; b.classList.add('tapped');
      (this.depQ = this.depQ || []).push(+b.dataset.a);
      if (!this.depBusy) this.drainDeposits();
    }; });
  },
  async drainDeposits() {
    this.depBusy = true;
    while (this.depQ && this.depQ.length) {
      const a = this.depQ.shift();
      try { const r = await Server.deposit(a); this.setBalance(r.balance); Sfx.deposit(); this.showAddBalance(); trace('deposit', a); document.querySelectorAll('#deposits .dep.sug').forEach(x => { x.classList.remove('sug'); const s = x.querySelector('small'); if (s) s.remove(); }); }   // the panel stays open so money can be added again and again
      catch (e) { Sfx.broke(); toast(errText(e)); this.depQ.length = 0; }   // a refusal (limit reached, network) drops the taps still waiting
    }
    this.depBusy = false;
  },
  noteRound(modeDef, round) { this.last = `${modeDef.label}: ${fmtMoney(round.amount * modeDef.cost)} in, ${fmtMoney(round.payout)} back.`; },
  openMenu() {
    if (this.config) {
      const locked = document.body.classList.contains('busy');
      $('menuDeps').innerHTML = this.config.deposits.map(a => `<button class="chunk mdep" data-a="${+a}"${locked ? ' disabled' : ''}>+${fmtMoney(+a)}</button>`).join('');
      this.bindDeposits('#menuDeps .mdep');
    }
    $('menuSid').textContent = 'Session ' + Server.sid;
    $('menuLast').textContent = this.last || 'Pick a bet and spin.';
    this.open('modalMenu');
  },
  syncSettings() {
    if (!$('setAll')) {   // the Sound switch on top: off silences effects and music together
      const row = el('div', 'st-row st-all', '<span class="st-l ic-sfx">Sound</span><button id="setAll" class="st-tog" aria-label="Sound" aria-pressed="false"><span id="setAllW">OFF</span></button>');
      $('setSfx').closest('.st-row').before(row);
      $('setAll').onclick = () => { Sfx.init(); Sfx.setSound(!Sfx.soundOn); UI.syncSettings(); Sfx.click(); };
    }
    const all = Sfx.soundOn, at = $('setAll'); at.classList.toggle('on', all); at.setAttribute('aria-pressed', all); $('setAllW').textContent = all ? 'ON' : 'OFF';
    $('modalSet').classList.toggle('sound-off', !all);
    const on = !Sfx.muted, t = $('setSfx');
    t.classList.toggle('on', on); t.setAttribute('aria-pressed', on); $('setSfxW').textContent = on ? 'ON' : 'OFF';
    $('setVol').value = Math.round(Sfx.vol * 100);
    if (!$('setMus')) {   // the Music switch sits right under Sound effects; made here so the page markup stays as it is
      const row = el('div', 'st-row st-mus', '<span class="st-l ic-music">Music</span><button id="setMus" class="st-tog" aria-label="Music" aria-pressed="false"><span id="setMusW">OFF</span></button><input id="setMusVol" class="st-vol" type="range" min="0" max="100" aria-label="Music volume">');
      $('setSfx').closest('.st-row').after(row);
      $('setMus').onclick = () => { Sfx.init(); Sfx.setMusic(!Sfx.musicOn); UI.syncSettings(); Sfx.click(); };
      $('setMusVol').oninput = e => { Sfx.init(); Sfx.setMusicVolume(+e.target.value); volFill(e.target); };
    }
    const mu = Sfx.musicOn, mt = $('setMus'); $('setMusVol').value = Math.round(Sfx.musicVol * 100);
    volFill($('setVol')); volFill($('setMusVol'));   // A8-UI: the drawn track fills to the thumb
    mt.classList.toggle('on', mu); mt.setAttribute('aria-pressed', mu); $('setMusW').textContent = mu ? 'ON' : 'OFF';
    document.querySelectorAll('.st-seg button').forEach(b => b.classList.toggle('on', +b.dataset.turbo === speedLevel()));
    if (typeof SoundPop !== 'undefined') SoundPop.sync();   // A5-INFO: the sound panel and the horn follow every switch
  },
  async openHistory() {
    const box = $('hist'); box.innerHTML = '<p>Loading...</p>'; this.closeAll(); this.open('modalHist');
    let d; try { d = await Server.history(); } catch (e) { box.innerHTML = `<p>${esc(errText(e))}</p>`; return; }
    const t = d.totals || {}, rows = d.history || [], usd = v => { const n = +v || 0; return (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    const rtp = t.wagered ? (t.won / t.wagered * 100).toFixed(2) + '%' : '-', count = v => (+v || 0).toLocaleString('en-US');
    const label = r => { if (r.type === 'deposit') return 'Loaded money'; const m = GAME.modes.find(x => x.name === r.mode); return esc(m ? m.label : r.mode); };
    const when = v => { const x = new Date(typeof v === 'number' && v < 1e11 ? v * 1000 : v); return isNaN(x) ? '' : x.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); };
    const kv = [['Loaded', usd(t.deposited)], ['Wagered', usd(t.wagered)], ['Won', usd(t.won)], ['Net', usd(t.net)], ['Your RTP', rtp], ['Rounds', count(t.rounds)], ['Best win', count(t.best) + 'x']];
    box.innerHTML = `<p>Every round is decided on the game server and logged under this browser's session. Your own RTP swings a lot over a few hundred spins.</p>
      <table><tbody>${kv.map(([k, v]) => `<tr><td>${k}</td><td></td><td>${v}</td></tr>`).join('')}</tbody></table>
      <h3>Latest ${rows.length}</h3>
      ${rows.length ? `<div class="tw"><table><thead><tr><th>When</th><th>What</th><th>Price</th><th>Win</th><th>x bet</th><th>Balance</th></tr></thead><tbody>${rows.map(r => { const dep = r.type === 'deposit'; return `<tr><td>${esc(when(r.t))}</td><td>${label(r)}</td><td>${dep ? '+' + usd(r.amount) : usd(r.cost)}</td><td>${dep ? '' : usd(r.win)}</td><td>${dep ? '' : count(r.mult) + 'x'}</td><td>${usd(r.bal)}</td></tr>`; }).join('')}</tbody></table></div>` : '<p>No rounds yet.</p>'}`;
  },

  renderRules() {
    // A5-INFO (2026-11-27): the rules as animated slides (RulesDeck below). Every fact the Engine audit and run-qa read stays word for
    // word and in the same order inside #rules: the tables keep their headers (Symbol,3,4,5 and Mode,Price,RTP,Max win), only their look changed.
    const G = GAME, cal = TU_RULES;
    const sym = (id, n) => `<img class="${id < PREMIUM ? 'pt-prem' : id < 8 ? 'pt-low' : 'pt-spec'}" src="${n}" alt="" loading="lazy">`;   // the paytable wears the board's low / premium look (A4)
    const head = '<thead><tr><th>Symbol</th><th>3</th><th>4</th><th>5</th></tr></thead>';
    const payRow = i => { const p = G.pays[i]; return `<tr class="${i < PREMIUM ? 'prem' : 'low'}"><td class="s">${sym(i, Assets.sym(i))}<span>${esc(SYMBOL_NAME[i] || G.symbols[i].name)}</span></td><td>${fmtPlain(p[0])}x</td><td>${fmtPlain(p[1])}x</td><td>${fmtPlain(p[2])}x</td></tr>`; };
    const ids = G.pays.map((_, i) => i), prem = ids.filter(i => i < PREMIUM), low = ids.filter(i => i >= PREMIUM);
    const tierWord = { S: 'Small', M: 'Medium', L: 'Large' };
    const tierRows = Object.entries(cal.values).map(([t, vals]) => `<tr class="tier t${esc(t)}"><td class="s"><span>${tierWord[t]}</span></td><td class="vals">${vals.map(v => `<i class="mt t${esc(t)}">${+v === 1 ? 'Plain' : 'x' + (+v)}</i>`).join('')}</td></tr>`).join('');
    const timerRows = [1, 2, 3].map(k => { const T = cal.timers[k], r = G.rush[k - 1]; return `<tr><td class="s"><span>${esc(BONUS[k].name)}</span></td><td>${BONUS[k].holes}</td><td>${+r.spins}</td><td>${T.S}</td><td>${T.M}</td><td>${T.L}</td><td>${esc(cal.openers[k])}</td></tr>`; }).join('');
    const modeRows = G.modes.map(m => `<tr><td class="s"><span>${esc(m.label)}</span></td><td>${fmtPrice(m.cost)}</td><td>${m.rtp == null ? 'not listed' : (m.rtp * 100).toFixed(2) + '%'}</td><td>${fmtPlain(m.maxWin)}x</td></tr>`).join('');
    const lineMaps = G.lines.map((l, i) => `<div class="lm"><b>${i + 1}</b><div class="lg">${Array.from({ length: G.reels * G.rows }, (_, n) => { const r = n % G.reels, h = (n / G.reels) | 0; return `<u${l[r] === h ? ' class="x"' : ''}></u>`; }).join('')}</div></div>`).join('');
    const rtps = [...new Set(G.modes.filter(m => m.rtp != null).map(m => (m.rtp * 100).toFixed(2) + '%'))];
    const wImg = Assets.sym(9), wRed = Assets.urls['assets/sym/watch-red.webp'] || wImg;
    // the stopwatch with its spins-left rim: three lit segments that go out one per spin, red on the last, then it vanishes
    const watchDemo = (n = 3) => `<div class="rs-watch" aria-hidden="true"><svg viewBox="0 0 100 100">${Array.from({ length: n }, (_, k) => { const a0 = -90 + k * 360 / n + 8, a1 = a0 + 360 / n - 16, R = 46, p = a => [50 + R * Math.cos(a * Math.PI / 180), 50 + R * Math.sin(a * Math.PI / 180)].map(x => x.toFixed(2)).join(' ');
      return `<path class="seg s${k + 1}" d="M ${p(a0)} A ${R} ${R} 0 0 1 ${p(a1)}"/>`; }).join('')}</svg><img class="w0" src="${wImg}" alt=""><img class="w1" src="${wRed}" alt=""><span class="wx">x10</span></div>`;
    const bonusSlide = k => { const r = G.rush[k - 1], T = cal.timers[k], buy = { 1: 'LUNCH', 2: 'DINNER' }[k], bm = buy && G.modes.find(m => m.name === buy), bg = Assets.art('bg-' + k);
      return `<section class="rs-slide rs-bonus rs-b${k}"${bg ? ` style="--bg:url('${bg}')"` : ''}><div class="rs-in">
        <p class="rs-kick">Bonus ${k} of 3</p><h3 class="rs-sr">${esc(BONUS[k].name)}</h3>
        <div class="rs-plaque">${this.plaque(buy || 'BON', BONUS[k].name)}</div>
        <div class="rs-stats"><div class="st"><b>${BONUS[k].holes}</b><span>Rabbit Holes start it</span></div><div class="st"><b>${+r.spins}</b><span>free spins, never more</span></div>
          <div class="st tm"><b><i class="mt tS">${T.S}</i><i class="mt tM">${T.M}</i><i class="mt tL">${T.L}</i></b><span>spins a Small, Medium and Large watch lasts</span></div></div>
        <p class="rs-open"><b>Opens with</b> ${esc(cal.openers[k])}.</p>
        ${bm ? `<p class="rs-note">Or straight in from the Features menu: ${esc(bm.label)}, ${fmtPrice(bm.cost)} the bet.</p>` : `<p class="rs-note">Or from Now Or Never: 13% (about 1 in 7.5) of its spins land five Rabbit Holes and ${esc(BONUS[3].name)}.</p>`}
      </div></section>`; };
    const buyArt = { SALT: 1, LUNCH: 1, ORDER: 2, DINNER: 2, BON: 3 };
    const buyLine = { SALT: 'Rabbit Holes land more often: a bonus about 1 in 35 spins.', ORDER: 'Every spin the Rabbit throws 7 to 9 watches.', LUNCH: `Straight into ${+G.rush[0].spins} free spins of ${BONUS[1].name}.`, DINNER: `Straight into ${+G.rush[1].spins} free spins of ${BONUS[2].name}.`, BON: `One real spin decides: ${BONUS[3].name} or nothing.` };
    const buyCards = ['SALT', 'LUNCH', 'ORDER', 'DINNER', 'BON'].map(n => G.modes.find(m => m.name === n)).filter(Boolean).sort((a, b) => a.cost - b.cost).map(m => { const bg = Assets.art('bg-' + buyArt[m.name]);
      return `<div class="rs-buy"><div class="rs-bface"${bg ? ` style="background-image:url('${bg}')"` : ''}>${this.plaque(m.name, m.label)}</div><div class="rs-bt"><b class="pr">${fmtPrice(m.cost)}</b><span>${esc(buyLine[m.name] || '')}</span>${ARMABLE.has(m.name) ? '<em>Stays on</em>' : '<em>One bonus</em>'}</div></div>`; }).join('');
    $('rules').innerHTML = `<div class="rs-track">
      <section class="rs-slide rs-hero"><div class="rs-in">
        ${Assets.art('logo') ? `<img class="rs-logo" src="${Assets.art('logo')}" alt="">` : ''}
        <h3>The short version</h3>
        <p>Line up 3 or more of the same symbol from the left reel on any of the ${G.lines.length} lines. All wins below are multiples of your bet. Biggest possible win: <b>${fmtPlain(G.maxWin)}x</b>, and the round stops the moment it hits.</p>
        <div class="rs-stats"><div class="st"><b>${G.lines.length}</b><span>lines</span></div><div class="st"><b>${fmtPlain(G.maxWin)}x</b><span>max win</span></div><div class="st"><b>${rtps.join(' ')}</b><span>RTP, every mode</span></div></div>
        <p class="rs-note">Swipe, scroll or use the arrows to flip through the rules.</p>
      </div></section>
      <section class="rs-slide rs-pay"><div class="rs-in">
        <h3>Pay table</h3>
        <p class="rs-lead">Wins for 3, 4 or 5 in a row, times your bet. The four Wonderland characters pay the most.</p>
        <p class="rs-grp">Premiums</p>
        <div class="tw"><table class="rs-pt">${head}<tbody>${prem.map(payRow).join('')}</tbody></table></div>
        <p class="rs-grp">Card guards</p>
        <div class="tw"><table class="rs-pt">${head}<tbody>${low.map(payRow).join('')}</tbody></table></div>
      </div></section>
      <section class="rs-slide rs-wild"><div class="rs-in">
        <h3>The Rabbit's Stopwatches</h3>
        <div class="rs-split"><div class="rs-fig"><img class="rs-bigw" src="${wImg}" alt=""></div><div>
        <p>The White Rabbit throws watches at the board on about 1 spin in 3, one or two at a time. A Stopwatch is wild: it stands in for any symbol except the Rabbit Hole. Each watch shows its multiplier when it lands; a plain watch has none and counts as 1. A line win is multiplied by the <b>sum of the watches inside that win</b>: the cells from the left reel up to the last one that matches. A watch after the line has stopped matching does not count, and a win with no watch is multiplied by 1. In the base game a watch pays on the spin it lands and is then gone.</p>
        <p>Watches at the start of a line count as the symbol they lead into. 3 or 4 watches that start a line and run into a Rabbit Hole count as Hatter's Hats, and 5 watches give the 5 Stopwatches win. A Rabbit Hole ends a line. Each line gives one win, and the wins of all lines add up.</p>
        </div></div>
        <div class="tw"><table class="rs-pt rs-five">${head}<tbody><tr class="wild"><td class="s"><img src="${wImg}" alt=""><span>5 Stopwatches on a line</span></td><td></td><td></td><td>${fmtPlain(G.wild5)}x</td></tr></tbody></table></div>
      </div></section>
      <section class="rs-slide rs-mult"><div class="rs-in">
        <h3>Watch multipliers</h3>
        <p class="rs-lead">Every watch is Small, Medium or Large. This is what each one can show.</p>
        <div class="tw"><table class="rs-tiers"><thead><tr><th>Watch</th><th>What it can show</th></tr></thead><tbody>${tierRows}</tbody></table></div>
        <p><b>Watch Split:</b> if a watch lands on a cell that already holds a watch, it splits in two and both land again, until every watch has its own cell.</p>
      </div></section>
      <section class="rs-slide rs-holes"><div class="rs-in">
        <h3>Rabbit Holes and the bonuses</h3>
        <div class="rs-holerow" aria-hidden="true">${[0, 1, 2].map(i => `<img src="${Assets.sym(8)}" alt="" style="--d:${i * 0.12}s">`).join('')}</div>
        <p>Land 3, 4 or 5 Rabbit Holes in one spin, at most one per reel, and the free spins start. No Rabbit Holes land during the free spins, so a bonus is never retriggered: its number of spins is fixed when it starts.</p>
      </div></section>
      <section class="rs-slide rs-time"><div class="rs-in">
        <h3>Every watch keeps time</h3>
        <div class="rs-split"><div class="rs-fig">${watchDemo(3)}<div class="rs-cap" aria-hidden="true"><span class="c1">3 spins left</span><span class="c2">2 spins left</span><span class="c3">Last spin</span><span class="c4">Time's up</span></div></div><div>
        <p><b>Every watch keeps time.</b> In a bonus each watch keeps <b>one multiplier for its whole life</b> (it never changes) and a <b>timer</b>: the lit segments round its rim are the spins it still pays, counting this one. Each free spin new watches may land, then every line pays with every watch on the board, then every timer drops by one. A watch on its last spin glows red, and when its time is up it vanishes. It pays nothing on the way out.</p>
        </div></div>
        <div class="tw"><table class="rs-timers"><thead><tr><th>Bonus</th><th>Rabbit Holes</th><th>Free spins</th><th>Timer Small</th><th>Timer Medium</th><th>Timer Large</th><th>Opens with</th></tr></thead><tbody>${timerRows}</tbody></table></div>
      </div></section>
      ${bonusSlide(1)}${bonusSlide(2)}${bonusSlide(3)}
      <section class="rs-slide rs-tu"><div class="rs-in">
        <h3>Time's Up</h3>
        <div class="rs-tuword">${Letters.html("Time's Up")}</div>
        <p>Very rarely, on a Spin or Drink Me spin (about 1 in 7,900,000), the whole board turns to Hatter's Hats, the Rabbit throws every Large watch he has and the round is the max win. Now Or Never's max win spin is this same moment.</p>
      </div></section>
      <section class="rs-slide rs-buys"><div class="rs-in">
        <h3>Features</h3>
        <p class="rs-lead">Prices are multiples of your bet. Cheapest first.</p>
        <div class="rs-buygrid">${buyCards}</div>
      </div></section>
      <section class="rs-slide rs-rtp"><div class="rs-in">
        <h3>Bet modes</h3>
        <p>Prices are multiples of your bet. Drink Me, Running Late and Now Or Never stay on, and charge their price on every spin, until you switch them off. Every Now Or Never spin is one real spin: its Rabbit Holes land in order from reel 1, and a spin without the bonus stops at 2 Rabbit Holes, on reels 1 and 2, and pays nothing.</p>
        <div class="tw"><table class="rs-modes"><thead><tr><th>Mode</th><th>Price</th><th>RTP</th><th>Max win</th></tr></thead><tbody>${modeRows}</tbody></table></div>
        <p class="small">RTP is the long-run share of bets the game returns, as stated by the server. Any single session can be far above or below it.</p>
      </div></section>
      <section class="rs-slide rs-names"><div class="rs-in">
        <h3>Win names</h3>
        <div class="tw"><table class="rs-wn"><tbody>${WIN_TIERS.map(([m, n]) => `<tr><td class="s"><span class="wn">${Letters.html(n)}</span></td><td>${fmtPlain(m)}x or more</td></tr>`).join('')}<tr class="max"><td class="s"><span class="wn">${Letters.html(MAX_TIER_NAME)}</span></td><td>${fmtPlain(G.maxWin)}x, the max win</td></tr></tbody></table></div>
      </div></section>
      <section class="rs-slide rs-lines"><div class="rs-in">
        <h3>The ${G.lines.length} lines</h3>
        <div class="lines">${lineMaps}</div>
      </div></section>
      <section class="rs-slide rs-legal"><div class="rs-in">
      <h3>Good to know</h3>
      <p>Press Spin while a round is playing to speed it up. If you reload in the middle of a round, it picks up where it left off. Every result comes from the game server: this page only shows it.</p>
      <div class="credits"><div>A Hooligans Studios game.<br>Math version ${esc(G.mathVersion)}. Display type is TimesUp Display, drawn for this game by Hooligans Studios, and text type is Montserrat, both under the SIL Open Font License (see assets/fonts).</div></div>
      </div></section></div>`;
    drawnNums('#rules .rs-stats .st b');   // A8-UI: the page 1 stat chips in the drawn numerals (96.01% keeps the font: no % glyph)
    RulesDeck.build();
  },
};
// ==== A8-UI (polish bar lines 10 and 17) ====
// a range input's drawn track fills up to its value (the CSS reads --v, like the sound panel's sliders)
function volFill(e) { if (e) e.style.setProperty('--v', (+e.value || 0) + '%'); }
// numbers from the drawn numeral sheet (74-moments Numerals) where every character has a glyph; else the TimesUp font stays
function drawnNums(sel) { if (typeof Numerals === 'undefined') return; document.querySelectorAll(sel).forEach(e => { Numerals.paint(e); e.classList.toggle('a8n', e.classList.contains('nums')); }); }
// panel titles in the display face at the logo's finish (gold bevel, ink edge): the word goes in its own span so the plate keeps its look
// b1 (polish bar line 10): a panel title with its own drawn word plate (Features, How It Works, Settings) shows the drawn lettering on
// a small carved plaque; the others keep the A8 gold-bevel font title
document.querySelectorAll('.sheethd h2').forEach(h => { const t = h.textContent.trim(); if (h.querySelector('.a8t, img.lw')) return;
  if (typeof Letters !== 'undefined' && Letters.word(t)) { h.innerHTML = Letters.html(t); h.classList.add('b1t'); }
  else h.innerHTML = `<span class="a8t" data-t="${esc(t)}">${esc(t)}</span>`; });

$('betDown').onclick = () => UI.stepBet(-1);
$('betUp').onclick = () => UI.stepBet(1);
// the bonus slab: the buy menu; while a stay-on mode is on it is DEACTIVATE and switches the mode off at once (nothing is charged)
$('btnBuy').onclick = () => { if (document.body.classList.contains('busy')) return;
  if (UI.armed) { const mode = UI.armed; UI.armed = null; UI.streak = 0; Sfx.buyCancel(); UI.refresh(); trace('disarmed', { mode }); return; }
  Sfx.click(); UI.renderCards(); UI.open('modalBuy');
  const mb = $('modalBuy'); mb.classList.add('a5in'); clearTimeout(mb._a5); mb._a5 = setTimeout(() => mb.classList.remove('a5in'), 900); };   // A5-UI: the cards deal in once per open
// the sound stone on the bar: every sound on or off (the same switch as Sound in the settings)
// A5-INFO: it opens the sound panel (SoundPop, end of file): the same all-sound switch on top, then a slider each for sound effects and music
$('btnSound').onclick = () => { Sfx.init(); Sfx.click(); SoundPop.toggle(); };
$('btnAutoSet').onclick = () => { UI.closeAll(); $('btnAuto').onclick(); };
$('btnAdd').onclick = () => { Sfx.click(); UI.showDeposit(); };
$('btnRules').onclick = () => { Sfx.init(); Sfx.click(); UI.openInfo('modalRules'); };
// the info panel's tabs (Rules, Settings, Menu: #btnSettings and #btnMenu are the tabs on the Rules page)
document.querySelectorAll('.itabs button').forEach(b => { b.onclick = () => { Sfx.init(); Sfx.click(); UI.openInfo(b.dataset.go); }; });
// spin speed: 0 normal, 1 turbo (reels stop one by one, quicker), 2 super turbo (all reels land at once). The bolt button steps through them.
const speedLevel = () => (Time._sup ? 2 : Time._turbo ? 1 : 0);   // the player's own setting, not the temporary speed of a held Spin
function setSpeed(n) { Time.turbo = n > 0; Time.sup = n === 2; store.set(TURBO_KEY, String(n)); }
$('btnTurbo').onclick = () => { Sfx.click(); setSpeed((speedLevel() + 1) % 3); UI.syncSettings(); UI.refresh(); };
$('btnHistory').onclick = () => { Sfx.click(); UI.openHistory(); };
$('setSfx').onclick = () => { Sfx.init(); Sfx.setMuted(!Sfx.muted); UI.syncSettings(); Sfx.click(); };
$('setVol').oninput = e => { Sfx.init(); Sfx.setVolume(+e.target.value); volFill(e.target); };
$('setVol').onchange = () => Sfx.click();
document.querySelectorAll('.st-seg button').forEach(b => { b.onclick = () => { Sfx.click(); setSpeed(+b.dataset.turbo); UI.syncSettings(); UI.refresh(); }; });
$('btnAuto').onclick = () => {
  Sfx.init(); Sfx.click();
  if (Auto.left > 0) { Auto.stop(); return; }
  if (!UI.config || busy) return;
  $('autoCost').textContent = fmtMoney(UI.stakeOf(UI.armed || 'BASE')); UI.open('modalAuto');
};
document.querySelectorAll('#autoPick button').forEach(b => { b.onclick = () => { Sfx.buyConfirm(); UI.closeAll(); Auto.start(+b.dataset.n); }; });
document.querySelectorAll('[data-close]').forEach(b => { b.onclick = () => { Sfx.click(); UI.closeAll(); }; });
document.querySelectorAll('.modal').forEach(m => { m.addEventListener('click', e => { if (e.target === m) UI.closeAll(); }); });
$('boardOverlay').addEventListener('click', tapped);

// ---- Void-style HUD (2026-11-26) ----
// The bare numbers shrink to the room Layout gave their block (a long CA$ balance on a 320 px phone), measured, never by guess.
function hudFit() {
  for (const id of ['balance', 'bet', 'win']) {
    const e = $(id); if (!e || !e.parentElement) continue;
    e.style.setProperty('--fk', '1'); const pc = getComputedStyle(e.parentElement), room = e.parentElement.clientWidth - (parseFloat(pc.paddingLeft) || 0) - (parseFloat(pc.paddingRight) || 0), need = e.scrollWidth;   // A9-HUD: plates have padding
    if (room > 0 && need > room) e.style.setProperty('--fk', (room / need * 0.97).toFixed(3));
  }
}
// WIN shows only when there is a win: hidden at zero, it pops up the moment the figure leaves zero (the director only paints the text)
{ const w = $('win'), root = document.documentElement; let had = false;
  const look = () => { const has = /[1-9]/.test(w.textContent); if (has === had) { if (has) hudFit(); return; } had = has; root.classList.toggle('haswin', has);
    if (has) { const t = $('winTicket'); t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); hudFit(); } };
  new MutationObserver(look).observe(w, { childList: true, characterData: true, subtree: true }); look(); }
// ==== A5-INFO (2026-11-27): the rules as slides, and the sound panel ====
// RulesDeck: every slide is laid out side by side in one track (all of them stay rendered, so #rules innerText still holds every fact).
// Arrows, dots, swipe, the mouse wheel and the keyboard move it; a slide taller than the panel scrolls first, then the wheel turns the page.
const RulesDeck = {
  i: 0, n: 0, slides: [], lock: 0, acc: 0, accT: 0,
  build() {
    const root = $('rules'), track = root.querySelector('.rs-track'); if (!track) return;
    // the Stake build adds its own sections inside the last slide (each an h3 and a list: Bet modes, Buttons): each becomes a slide of its own
    const legal = track.querySelector('.rs-legal');
    if (legal) [...legal.querySelectorAll('.rs-in > h3')].forEach(h => { const nx = h.nextElementSibling; if (!nx || !nx.matches('ul')) return;
      const s = el('section', 'rs-slide rs-extra'), d = el('div', 'rs-in'); s.append(d); d.append(h, nx); legal.before(s); });
    this.slides = [...track.children]; this.n = this.slides.length;
    this.slides.forEach((s, k) => { s.setAttribute('role', 'group'); s.setAttribute('aria-roledescription', 'slide'); s.setAttribute('aria-label', `${k + 1} of ${this.n}`); });
    let nav = $('rsNav');
    if (!nav) {
      nav = el('div', 'rs-nav', '<button class="rs-arr rs-prev" id="rsPrev" aria-label="Previous page"></button><div class="rs-mid"><div class="rs-dots" id="rsDots"></div><span class="rs-count" id="rsCount"></span></div><button class="rs-arr rs-next" id="rsNext" aria-label="Next page"></button>');
      nav.id = 'rsNav'; root.after(nav);
      $('rsPrev').onclick = () => this.go(this.i - 1, { sound: 1 }); $('rsNext').onclick = () => this.go(this.i + 1, { sound: 1 });
      this.bind(root);
    }
    $('rsDots').innerHTML = this.slides.map((s, k) => { const h = s.querySelector('h3'); return `<button data-k="${k}" aria-label="${esc(h ? h.textContent : 'Page ' + (k + 1))}"></button>`; }).join('');
    $('rsDots').querySelectorAll('button').forEach(b => { b.onclick = () => this.go(+b.dataset.k, { sound: 1 }); });
    this.go(0, { instant: 1 });
  },
  go(k, o = {}) {
    if (!this.n) return; k = Math.max(0, Math.min(this.n - 1, k)); const moved = k !== this.i; this.i = k;
    const track = $('rules').querySelector('.rs-track'); track.classList.toggle('instant', !!o.instant); track.style.transform = `translate3d(${-k * 100}%,0,0)`;
    if (o.instant) { void track.offsetWidth; track.classList.remove('instant'); }
    this.slides.forEach((s, j) => { const on = j === k; s.classList.toggle('on', on); if (on) s.removeAttribute('inert'); else s.setAttribute('inert', ''); });
    const s = this.slides[k]; if (moved || o.instant) s.scrollTop = o.end ? s.scrollHeight : 0;
    $('rsDots').querySelectorAll('button').forEach((b, j) => { b.classList.toggle('on', j === k); b.setAttribute('aria-current', j === k ? 'step' : 'false'); });
    $('rsCount').textContent = `${k + 1} / ${this.n}`;
    $('rsPrev').disabled = k === 0; $('rsNext').disabled = k === this.n - 1;
    if (moved && o.sound) Sfx.click();
  },
  open() { return $('modalRules').classList.contains('on'); },
  bind(root) {
    // swipe (touch and pen; a mouse selects text): the track follows the finger, a short flick or a third of the width turns the page
    let st = null;
    root.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || !this.n) return; st = { x: e.clientX, y: e.clientY, t: performance.now(), drag: false, id: e.pointerId }; });
    root.addEventListener('pointermove', e => { if (!st || e.pointerId !== st.id) return; const dx = e.clientX - st.x, dy = e.clientY - st.y;
      if (!st.drag) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { st = null; return; } if (Math.abs(dx) < 10) return; st.drag = true; try { root.setPointerCapture(e.pointerId); } catch (_) { /* fine */ } }
      const edge = (this.i === 0 && dx > 0) || (this.i === this.n - 1 && dx < 0), w = root.clientWidth || 1;
      const track = root.querySelector('.rs-track'); track.classList.add('instant'); track.style.transform = `translate3d(calc(${-this.i * 100}% + ${(edge ? dx / 3 : dx).toFixed(1)}px),0,0)`; st.w = w; st.dx = dx; });
    const end = e => { if (!st || (e && e.pointerId !== st.id)) return; const s = st; st = null; if (!s.drag) return;
      root.querySelector('.rs-track').classList.remove('instant'); const v = s.dx / Math.max(1, performance.now() - s.t);
      if (s.dx < -s.w * 0.22 || v < -0.5) this.go(this.i + 1, { sound: 1 }); else if (s.dx > s.w * 0.22 || v > 0.5) this.go(this.i - 1, { sound: 1 }); else this.go(this.i);
      this.dragEnd = performance.now(); };
    root.addEventListener('click', ev => { if (performance.now() - (this.dragEnd || 0) < 350) { ev.stopPropagation(); ev.preventDefault(); } }, true);   // the tap that ends a swipe presses nothing
    root.addEventListener('pointerup', end); root.addEventListener('pointercancel', () => { if (st && st.drag) { st = null; this.go(this.i); } else st = null; });
    // the wheel: a slide that can still scroll that way scrolls; at its end the wheel turns the page (one page per gesture)
    root.addEventListener('wheel', e => {
      if (!this.n) return; const s = this.slides[this.i], now = performance.now();
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY), d = horiz ? e.deltaX : e.deltaY; if (!d) return;
      if (!horiz) { const room = d > 0 ? s.scrollHeight - s.clientHeight - s.scrollTop > 1 : s.scrollTop > 0; if (room) { this.acc = 0; return; } }
      e.preventDefault();
      if (now < this.lock) { this.lock = now + 260; return; }   // trackpad momentum after a page turn is swallowed
      if (now - this.accT > 220) this.acc = 0; this.accT = now; this.acc += e.deltaMode === 1 ? d * 30 : d;
      if (Math.abs(this.acc) < 50) return;
      const k = this.i + (this.acc > 0 ? 1 : -1); this.acc = 0; this.lock = now + 520;
      if (k >= 0 && k < this.n) this.go(k, { sound: 1, end: k < this.i && !horiz });
    }, { passive: false });
    // keys while the rules are open: left/right and Page Up/Down turn pages, Home/End jump, Escape closes
    document.addEventListener('keydown', e => {
      if (!this.open() || e.ctrlKey || e.metaKey || e.altKey) return; const a = document.activeElement; if (a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) return;
      const k = { ArrowRight: this.i + 1, ArrowLeft: this.i - 1, PageDown: this.i + 1, PageUp: this.i - 1, Home: 0, End: this.n - 1 }[e.key];
      if (e.key === 'Escape') { e.preventDefault(); UI.closeAll(); return; }
      if (k === undefined) return; e.preventDefault(); this.go(k, { sound: 1 });
    });
  },
};

// SoundPop: the horn's panel. On top the all-sound switch (the same one as Sound in Settings, Engine guideline 107); under it Sound
// effects and Music, each with its own on/off stone and its own slider. Every level is kept per player (store: localStorage in try/catch).
const SoundPop = {
  el: null,
  make() {
    if (this.el) return;
    const p = this.el = el('div', 'sndpop', `<div class="sp-hd"><span class="sp-t">Sound</span><button id="spAll" class="sp-tog" aria-label="All sound" aria-pressed="false"><span id="spAllW">ON</span></button></div>
      <div class="sp-row" data-ch="sfx"><button id="spSfx" class="sp-ic ic-sfx" aria-label="Sound effects on or off" aria-pressed="true"></button><div class="sp-c"><div class="sp-l"><label for="spSfxV">Sound effects</label><output id="spSfxN"></output></div><input id="spSfxV" class="sp-r" type="range" min="0" max="100" step="1" aria-label="Sound effects volume"></div></div>
      <div class="sp-row" data-ch="mus"><button id="spMus" class="sp-ic ic-music" aria-label="Music on or off" aria-pressed="true"></button><div class="sp-c"><div class="sp-l"><label for="spMusV">Music</label><output id="spMusN"></output></div><input id="spMusV" class="sp-r" type="range" min="0" max="100" step="1" aria-label="Music volume"></div></div>`);
    p.id = 'sndPop'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Sound'); p.hidden = true; document.body.append(p);
    const on = () => { if (!Sfx.soundOn) Sfx.setSound(true); };
    $('spAll').onclick = () => { Sfx.init(); Sfx.setSound(!Sfx.soundOn); UI.syncSettings(); Sfx.click(); };
    $('spSfx').onclick = () => { Sfx.init(); if (Sfx.muted) { Sfx.setMuted(false); on(); } else Sfx.setMuted(true); UI.syncSettings(); Sfx.click(); };
    $('spMus').onclick = () => { Sfx.init(); if (Sfx.musicOn && Sfx.soundOn) Sfx.setMusic(false); else { Sfx.setMusic(true); on(); } UI.syncSettings(); };
    // moving a slider up switches its sound (and all sound) back on: a player reaching for the slider wants to hear it
    $('spSfxV').oninput = e => { Sfx.init(); const v = +e.target.value; if (v > 0) { if (Sfx.muted) Sfx.setMuted(false); on(); } Sfx.setVolume(v); this.sync(); };
    $('spSfxV').onchange = () => { Sfx.click(); UI.syncSettings(); };
    $('spMusV').oninput = e => { Sfx.init(); const v = +e.target.value; if (v > 0) { if (!Sfx.musicOn) Sfx.setMusic(true); on(); } Sfx.setMusicVolume(v); this.sync(); };
    $('spMusV').onchange = () => UI.syncSettings();
    document.addEventListener('pointerdown', e => { if (this.isOpen() && !p.contains(e.target) && !$('btnSound').contains(e.target)) this.close(); }, true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && this.isOpen()) { e.preventDefault(); this.close(); $('btnSound').focus(); } });
    addEventListener('resize', () => { if (this.isOpen()) this.place(); });
  },
  isOpen() { return !!this.el && !this.el.hidden; },
  toggle() { if (this.isOpen()) this.close(); else this.openPop(); },
  openPop() { this.make(); this.sync(); const p = this.el; p.hidden = false; this.place(); p.classList.remove('in'); void p.offsetWidth; p.classList.add('in'); $('btnSound').classList.add('open'); $('btnSound').setAttribute('aria-expanded', 'true'); },
  close() { if (!this.el) return; this.el.hidden = true; this.el.classList.remove('in'); $('btnSound').classList.remove('open'); $('btnSound').setAttribute('aria-expanded', 'false'); },
  // beside the horn when there is room (it sits on the left column), otherwise above or below it; never off the screen
  place() {
    const p = this.el, r = $('btnSound').getBoundingClientRect(), w = p.offsetWidth, h = p.offsetHeight, M = 8, W = innerWidth, H = innerHeight;
    let x, y, side;
    if (r.right + 10 + w <= W - M) { x = r.right + 10; y = r.top + r.height / 2 - h / 2; side = 'r'; }
    else if (r.top - 10 - h >= M) { x = r.left + r.width / 2 - w / 2; y = r.top - 10 - h; side = 't'; }
    else { x = r.left + r.width / 2 - w / 2; y = r.bottom + 10; side = 'b'; }
    x = Math.max(M, Math.min(W - w - M, x)); y = Math.max(M, Math.min(H - h - M, y));
    p.style.left = x.toFixed(0) + 'px'; p.style.top = y.toFixed(0) + 'px'; p.dataset.side = side;
    p.style.setProperty('--ax', (side === 'r' ? 0 : r.left + r.width / 2 - x).toFixed(0) + 'px'); p.style.setProperty('--ay', (side === 'r' ? r.top + r.height / 2 - y : 0).toFixed(0) + 'px');
  },
  sync() {
    const b = $('btnSound'); if (b) { b.classList.toggle('off', !Sfx.soundOn); b.setAttribute('aria-pressed', String(!Sfx.soundOn)); }
    if (!this.el) return;
    const all = Sfx.soundOn, sfx = all && !Sfx.muted, mus = all && Sfx.musicOn, sv = Math.round(Sfx.vol * 100), mv = Math.round(Sfx.musicVol * 100);
    this.el.classList.toggle('all-off', !all);
    const t = $('spAll'); t.classList.toggle('on', all); t.setAttribute('aria-pressed', String(all)); $('spAllW').textContent = all ? 'ON' : 'OFF';
    [['spSfx', 'spSfxV', 'spSfxN', sfx, sv], ['spMus', 'spMusV', 'spMusN', mus, mv]].forEach(([ic, r, n, on, v]) => {
      const i = $(ic); i.classList.toggle('on', on); i.setAttribute('aria-pressed', String(on));
      const rr = $(r); if (+rr.value !== v) rr.value = v; rr.style.setProperty('--v', v + '%'); rr.closest('.sp-row').classList.toggle('mute', !on);
      $(n).textContent = on ? v + '%' : 'Off'; });
  },
};
SoundPop.sync();

// ---- 85-preview.js
// A real Bag Or Nothing max-win round, drawn by the game engine and stored here. Playing it asks the server for nothing and moves no money.
const PREVIEW_MAX = {"betID":"PREVIEW","mode":"BON","active":false,"preview":true,"state":{"game":"fries5","mode":"BON","branch":"max","rush":null,"event":null,"total":33333,"capped":true,"spins":[{"kind":"max","grid":[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],"bags":0,"toss":{"thrown":10,"steps":[{"reel":2,"row":1,"tier":"L","value":50},{"reel":1,"row":1,"tier":"L","value":100},{"reel":3,"row":2,"tier":"L","value":50},{"reel":1,"row":2,"tier":"L","value":75},{"reel":1,"row":2,"bounce":true},{"reel":2,"row":2,"tier":"L","value":75},{"reel":3,"row":1,"tier":"L","value":100},{"reel":4,"row":1,"tier":"L","value":25},{"reel":0,"row":2,"tier":"L","value":75},{"reel":1,"row":3,"tier":"L","value":25},{"reel":3,"row":2,"bounce":true},{"reel":2,"row":3,"tier":"L","value":75}]},"baskets":[{"reel":0,"row":2,"tier":"L","value":75},{"reel":1,"row":1,"tier":"L","value":100},{"reel":1,"row":2,"tier":"L","value":75},{"reel":1,"row":3,"tier":"L","value":25},{"reel":2,"row":1,"tier":"L","value":50},{"reel":2,"row":2,"tier":"L","value":75},{"reel":2,"row":3,"tier":"L","value":75},{"reel":3,"row":1,"tier":"L","value":100},{"reel":3,"row":2,"tier":"L","value":50},{"reel":4,"row":1,"tier":"L","value":25}],"lines":[{"line":0,"symbol":0,"count":5,"pay":1925,"base":7,"mult":275,"cells":[[0,1],[1,1],[2,1],[3,1],[4,1]]},{"line":1,"symbol":0,"count":5,"pay":1925,"base":7,"mult":275,"cells":[[0,2],[1,2],[2,2],[3,2],[4,2]]},{"line":2,"symbol":0,"count":5,"pay":7,"base":7,"mult":1,"cells":[[0,0],[1,0],[2,0],[3,0],[4,0]]},{"line":3,"symbol":0,"count":5,"pay":700,"base":7,"mult":100,"cells":[[0,3],[1,3],[2,3],[3,3],[4,3]]},{"line":4,"symbol":0,"count":5,"pay":1925,"base":7,"mult":275,"cells":[[0,0],[1,1],[2,2],[3,1],[4,0]]},{"line":5,"symbol":0,"count":5,"pay":1225,"base":7,"mult":175,"cells":[[0,3],[1,2],[2,1],[3,2],[4,3]]},{"line":6,"symbol":0,"count":5,"pay":175,"base":7,"mult":25,"cells":[[0,1],[1,0],[2,0],[3,0],[4,1]]},{"line":7,"symbol":0,"count":5,"pay":1225,"base":7,"mult":175,"cells":[[0,2],[1,3],[2,3],[3,3],[4,2]]},{"line":8,"symbol":0,"count":5,"pay":1575,"base":7,"mult":225,"cells":[[0,1],[1,2],[2,3],[3,2],[4,1]]},{"line":9,"symbol":0,"count":5,"pay":1925,"base":7,"mult":275,"cells":[[0,2],[1,1],[2,0],[3,1],[4,2]]},{"line":10,"symbol":0,"count":5,"pay":1750,"base":7,"mult":250,"cells":[[0,0],[1,1],[2,1],[3,1],[4,0]]},{"line":11,"symbol":0,"count":5,"pay":1400,"base":7,"mult":200,"cells":[[0,3],[1,2],[2,2],[3,2],[4,3]]},{"line":12,"symbol":0,"count":5,"pay":1575,"base":7,"mult":225,"cells":[[0,1],[1,1],[2,0],[3,1],[4,1]]},{"line":13,"symbol":0,"count":5,"pay":1925,"base":7,"mult":275,"cells":[[0,2],[1,2],[2,3],[3,2],[4,2]]},{"line":14,"symbol":0,"count":5,"pay":350,"base":7,"mult":50,"cells":[[0,0],[1,0],[2,1],[3,0],[4,0]]},{"line":15,"symbol":0,"count":5,"pay":700,"base":7,"mult":100,"cells":[[0,3],[1,3],[2,2],[3,3],[4,3]]},{"line":16,"symbol":0,"count":5,"pay":2100,"base":7,"mult":300,"cells":[[0,1],[1,1],[2,2],[3,1],[4,1]]},{"line":17,"symbol":0,"count":5,"pay":1750,"base":7,"mult":250,"cells":[[0,2],[1,2],[2,1],[3,2],[4,2]]},{"line":18,"symbol":0,"count":5,"pay":1400,"base":7,"mult":200,"cells":[[0,0],[1,1],[2,0],[3,1],[4,0]]},{"line":19,"symbol":0,"count":5,"pay":1400,"base":7,"mult":200,"cells":[[0,3],[1,2],[2,3],[3,2],[4,3]]},{"line":20,"symbol":0,"count":5,"pay":525,"base":7,"mult":75,"cells":[[0,1],[1,0],[2,1],[3,0],[4,1]]},{"line":21,"symbol":0,"count":5,"pay":1225,"base":7,"mult":175,"cells":[[0,2],[1,3],[2,2],[3,3],[4,2]]},{"line":22,"symbol":0,"count":5,"pay":1400,"base":7,"mult":200,"cells":[[0,1],[1,2],[2,1],[3,2],[4,1]]},{"line":23,"symbol":0,"count":5,"pay":2450,"base":7,"mult":350,"cells":[[0,2],[1,1],[2,2],[3,1],[4,2]]},{"line":24,"symbol":0,"count":5,"pay":1575,"base":7,"mult":225,"cells":[[0,1],[1,2],[2,2],[3,2],[4,1]]}],"rawPay":34132,"pay":33333,"total":33333,"i":0}]}};

// ---- 86-diag.js
// ?diag=1 prints what this device is actually doing, so a phone problem can be read off a screenshot. Reads only; shows no session or wallet data.
if (Q.has('diag')) window.addEventListener('load', () => {
  const box = document.createElement('pre');
  box.style.cssText = 'position:fixed;left:0;top:0;right:0;max-height:52vh;overflow:hidden;margin:0;padding:6px;z-index:99999;background:#000c;color:#7f7;font:10px/1.25 monospace;white-space:pre-wrap;pointer-events:none';
  document.body.appendChild(box);
  const W = ['noPacked', 'noAlpha', 'packDirect', 'unpackError', 'stills', 'lateClipFailed'];
  const vid = (n, v) => `${n}: rs${v.readyState} ${v.paused ? 'paused' : 'playing'} t${(+v.currentTime).toFixed(1)}${v.error ? ' ERR' + v.error.code : ''}${v._primed ? ' primed' : ''}${v._direct ? ' direct' : ''}`;
  let lastP = 0, lastT = performance.now(), fps = 0;
  const draw = () => {
    const nowT = performance.now(), p = Hank.paints || 0; if (nowT - lastT >= 1000) { fps = Math.round((p - lastP) * 1000 / (nowT - lastT)); lastP = p; lastT = nowT; }
    const urls = Object.keys(Assets.urls), packs = urls.filter(p => p.endsWith('.pack.mp4')).length, webms = urls.filter(p => p.endsWith('.webm')).length;
    box.textContent = [
      `reduceMotion ${RM}  apple ${APPLE_MOBILE}  safari ${SAFARI}`,
      `sprites ${SPRITES} (${Math.round(Sprites.bytes / 1048576)} MB decoded)  packed ${PACKED}  stills ${STILLS}  hankLive ${Hank.live}  webgl ${Unpack.gl ? 'ok' : Unpack.dead ? 'DEAD' : 'none'}`,
      `hank frames/sec ${fps}  loaded packs ${packs} webms ${webms}  hank now ${Hank.name}  animations ${document.getAnimations ? document.getAnimations().length : '?'}`,
      `reel: ${Board.reels.slice(0, 2).map(r => r.anim ? r.anim.playState : 'none').join(' ')}`,
      'warnings: ' + (TRACE.filter(e => W.includes(e.ev)).slice(-5).map(e => e.ev + ' ' + JSON.stringify(e.data || '')).join(' | ') || 'none'),
      'HANK ' + Object.entries(Hank.vids).map(([k, v]) => vid(k, v)).join('\n     '),
      'WIN  ' + Object.entries(Clips.vids).slice(0, 3).map(([k, v]) => vid(k.slice(0, 8), v)).join('\n     '),
      UA.slice(0, 110),
    ].join('\n');
  };
  setInterval(draw, 400); draw();
});

// ---- 88-intro.js
// After the loading screen (the Hooligans Studios ident in index.html, TuLoader), the feature splash. Since the splash pass
// (2026-11-27, Oz: "make it transparent so u can see the game behind it also less words"): the live board shows through a dark,
// blurred scrim; the logo, three Carved Slab stone panels (the game's own art, a two to four word title each, at most one short line)
// and the max win in the drawn numerals settle in, and a stone Click To Play slab waits. The splash is drawn once the assets and the
// server are both ready, under the loading screen, and plays in as that fades; the tap that leaves it is the one that unlocks audio.
const INTRO_KEY = 'timesup.nointro';
const Intro = {
  shown: false,
  skipped: () => store.get(INTRO_KEY) === '1',
  // the watches in the picture show two real values from the math (v18: the range, smallest and biggest), so the art never promises a number the game cannot pay
  tokens() {
    const vals = [].concat(...Object.values((GAME && GAME.tiers) || {})).map(Number).filter(v => v > 1).sort((a, b) => a - b);
    const u = [...new Set(vals)];
    return u.length >= 2 ? [u[0], u[u.length - 1]] : [2, 3];   // v18 (polish bar line 21, volatility you can see): the smallest and the biggest watch, not the two smallest
  },
  label: () => (matchMedia('(hover:none) and (pointer:coarse)').matches ? 'Tap' : 'Click') + ' To Play',
  render() {
    const G = GAME || {}, lines = (G.lines && G.lines.length) || 25;
    const img = (src, cls) => src ? `<img class="${cls || ''}" src="${src}" alt="" draggable="false">` : '';
    const n = t => `<span class="nn">${esc(String(t))}</span>`;   // drawn numerals (Numerals.paint), the font until the sheet is in
    const bagsMin = Math.min(...[1, 2, 3].map(k => +BONUS[k].holes));
    const [a, b] = this.tokens(), hat = Assets.sym(0), hole = Assets.sym(8), watch = Assets.sym(9);
    const trio = (src, cls) => `<div class="ia ${cls}"><span class="ip">${img(src)}</span><span class="ip">${img(src)}</span><span class="ip">${img(src)}</span></div>`;
    const panels = [
      { art: trio(hat, 'ia-trio'), h: `Line up ${n(bagsMin + '+')}`, s: `${lines} lines, from the left` },
      { art: `<div class="ia ia-pk"><span class="pk">${img(Assets.pose('idle'))}</span><span class="iw iw1">${img(watch)}<b>${n('x' + a)}</b></span><span class="iw iw2">${img(watch)}<b>${n('x' + b)}</b></span></div>`,
        h: 'Watches multiply', s: 'Petrik throws them in' },
      { art: trio(hole, 'ia-trio ia-holes'), h: `${n(bagsMin + '+')} Holes = Bonus`, s: 'Watches stick and tick down' },
    ];
    $('introRules').innerHTML = panels.map((p, i) => `<div class="ir" style="--i:${i}"><div class="iw-in">${p.art}<div class="it"><b>${p.h}</b><span>${esc(p.s)}</span></div></div></div>`).join('');
    $('introMax').textContent = fmtPlain(G.maxWin || 33333) + 'x';
    this.paint();
  },
  // the drawn numerals: the sheet loads on its own (Numerals.init); until it is in, the TimesUp font stands in
  paint() {
    const all = () => [$('introMax'), ...document.querySelectorAll('#introRules .nn')];
    const go = () => all().forEach(e => Numerals.paint(e));
    if (Numerals.ok) return go();
    let k = 0; const t = setInterval(() => { if (Numerals.ok || ++k > 50) { clearInterval(t); go(); } }, 100);
  },
  // ready: open the splash under the loading screen (its pop-ins wait for the fade), or, if the player turned it off, hand the
  // button to the loading screen, where it waits under the bar
  async open(go) {
    go.textContent = this.label();
    if (this.skipped()) return this.hold(go);
    try { this.render(); } catch (e) { trace('introError', String(e && e.message)); return this.hold(go); }
    $('introGoSlot').appendChild(go); go.hidden = false;
    const box = $('introSkipBox'); box.checked = false;
    box.onchange = () => { store.set(INTRO_KEY, box.checked ? '1' : '0'); Sfx.init(); Sfx.click(); };
    const ld = $('loader'), LD = window.TuLoader;
    if (LD && LD.up()) { ld.classList.add('wait'); addEventListener('tu:shown', () => ld.classList.remove('wait'), { once: true }); }
    $('intro').hidden = false; ld.classList.add('intro'); this.shown = true;
    if (LD) LD.done();
    trace('intro');
  },
  // a button the player has to press before the game opens (Click To Play, Try Again), with an optional line above it
  hold(go, text) {
    go.hidden = false;
    const LD = window.TuLoader;
    if (LD && LD.up()) { LD.hold(go, text); return; }
    const ld = $('loader'); if (ld) ld.appendChild(go);   // the loading screen has already gone: the button stands on its own
  },
};
// any key, click or tap anywhere on the splash continues, like the button (Oz 2026-11-18); Tab, Escape and the modifier keys are
// left alone, and the checkbox keeps its own Space and its own taps
const goUp = () => { const go = $('loaderGo'), ld = $('loader'); return ld && go && !go.hidden && !go.disabled && !ld.classList.contains('gone') ? go : null; };
document.addEventListener('click', e => {
  const go = goUp(); if (!go || e.target === go || go.contains(e.target) || (e.target.closest && e.target.closest('#introSkip, a, button, input'))) return;
  go.click();
});
document.addEventListener('keydown', e => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /^(Tab|Escape|Shift|Control|Alt|Meta|CapsLock|F\d+)$/.test(e.key)) return;
  const go = goUp(); if (!go) return;
  const a = document.activeElement; if (a === go || (a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))) return;
  e.preventDefault(); go.click();
});

// ---- 90-main.js
// Game loop: authenticate, play, animate, settle. The balance on screen only ever comes from a server response.
let busy = false;

// Returns the settled { balance } for the caller to show when it is ready, or null if the server had nothing to give.
async function endRoundSafely() {
  for (let i = 0; ; i++) {
    try { const r = await Server.endRound(); if (i) toast('Back online. Your win is in.'); else toastClear(); return r; }
    catch (e) {
      if (e.code === 'ERR_VAL' || e.code === 'ERR_IS') {   // already settled, from another tab or an earlier try
        trace('endRoundGone', e.code); let b = null; try { b = await Server.balance(); } catch (e2) { /* the next call will say */ } toastClear(); return b;
      }
      trace('endRoundRetry', { code: e.code, i });
      toast('Lost the server for a moment. Your win is safe. Retrying...', 0, true);
      await sleep(Math.min(5000, 600 + i * 800));
    }
  }
}

async function runRound(round) {
  const modeDef = await animateRound(round);
  await settleRound(round, modeDef);
}

async function resumeFromServer(reason) {
  const a = await Server.auth();
  UI.setBalance(a.balance);
  if (a.round && a.round.active && a.round.state) { trace('resume', { reason, betID: a.round.betID }); toast('Picking up your open round...'); await runRound(a.round); return true; }
  return false;
}

async function startRound(mode) {
  if (busy) return;
  const m = mode || UI.armed || 'BASE', amount = UI.bet();
  if (UI.stakeOf(m) > UI.balance) { Auto.stop(); Sfx.init(); Sfx.broke(); toast(ERR_TEXT.ERR_IPB); UI.showDeposit(); return; }
  Meter.reset();   // a8 (r2: the first bonus frame showed the last spin's "WIN $0.15"): the old win goes on the press, not after the server answers
  busy = true; Time.slam = false; UI.setBusy(true); Sfx.init(); say(''); Hank.woke();
  try {
    const res = await Server.play(m, amount, UI.costOf(m));
    UI.setBalance(res.balance);
    if (UI.armed && UI.armed === m) { UI.streak = (UI.streak || 0) + UI.stakeOf(m); UI.refresh(); }   // what the stay-on buy has cost since it was switched on
    trace('play', { mode: m, amount, balance: res.balance.amount });
    await runRound(res.round);
  } catch (e) {
    trace('playError', { code: e.code, msg: String(e.message) });
    Auto.stop(); Hold.end();
    if (!(e instanceof ApiError)) { console.warn('round view error', e); toast('Something went wrong drawing that round. Your balance is safe.'); await refreshAfterFault(); }
    else if (e.code === 'ERR_IPB') { Sfx.broke(); toast(errText(e)); UI.showDeposit(); }
    else if (e.code === 'ERR_STALE') {   // the admin changed the math after this page loaded: nothing was debited
      try { GAME = await Server.game(); toast(errText(e)); } catch (e2) { toast(errText(e2)); }
    }
    else if (e.code === 'ERR_VAL' || e.code === 'ERR_NET' || e.code === 'ERR_HTTP' || e.code === 'ERR_IS') {
      // the server may be holding a round we never saw: ask it, and replay if so
      toast(errText(e));
      try { const had = await resumeFromServer(e.code); if (!had && e.code === 'ERR_VAL') toast('That spin was refused. Check your bet.'); }
      catch (e2) { toast(errText(e2)); }
    } else toast(errText(e));
  } finally {
    Sfx.stopBeds(); busy = false; Time.slam = false; UI.setBusy(false);
    trace('roundDone', { balance: UI.balance });
    if (Auto.left > 0) Auto.next();
    else if (Hold.on && !document.querySelector('.modal.on')) setTimeout(() => { if (Hold.on && !busy) { trace('holdSpin'); startRound(); } }, 0);   // Spin or Space is still held down: the next round starts by itself
  }
}
async function refreshAfterFault() {
  try { const a = await Server.auth(); UI.setBalance(a.balance); if (a.round && a.round.active) { const r = await endRoundSafely(); if (r) UI.setBalance(r.balance); } } catch (e) { toast(errText(e)); }
  Board.resetFx(); overlayOff(); setStage(0); rushbar(null);
}

async function previewMaxWin() {
  if (busy || Auto.left > 0 || !UI.config) return;
  const amount = UI.bet();
  busy = true; Time.slam = false; UI.setBusy(true); UI.closeAll(); Sfx.init(); say('');
  toast('Preview only. Nothing is taken and nothing is won.', 3000);
  try { await runRound(Object.assign({}, PREVIEW_MAX, { amount, payout: amount * PREVIEW_MAX.state.total })); }
  catch (e) { console.warn('preview error', e); }
  finally { Sfx.stopBeds(); busy = false; Time.slam = false; UI.setBusy(false); Meter.set('$0.00'); say(''); setStage(0); toast('That was a preview. Your balance did not change.', 2600); }
}
$('btnPreview').onclick = () => { Sfx.click(); previewMaxWin(); };

function pressSpin() {
  if (!UI.config || $('loader')) return;
  Sfx.init();
  if (document.querySelector('.modal.on')) return;
  if (Auto.left > 0) { Auto.stop(); trace('autoStop'); return; }
  if (busy) { Time.slam = true; Board.slam(); Hank.resync(); Sfx.slam(); tapped(); trace('slam'); return; }
  startRound();
}
// Hold to spin (Oz 2026-11-19): keep Spin or Space held down and the rounds follow one another until it is let go.
// A short tap works as before. A hold never skips the round that is playing, and it stops for anything that needs the player:
// an open panel, an error, not enough balance.
const HOLD_MS = 400;
const Hold = {
  on: false, timer: 0, skipClick: false,
  begin(pointer) { clearTimeout(this.timer); this.timer = setTimeout(() => {
    if (!UI.config || $('loader') || document.querySelector('.modal.on') || Auto.left > 0) return;
    this.on = true; Time.hold = true; Hank.resync(); this.skipClick = !!pointer; $('spin').classList.add('held'); trace('holdOn');
    if (!busy) { Sfx.init(); startRound(); }
  }, HOLD_MS); },
  end() { clearTimeout(this.timer); if (this.on) trace('holdOff'); this.on = false; Time.hold = false; $('spin').classList.remove('held'); },
};
{ const sp = $('spin');
  sp.addEventListener('pointerdown', e => { if (e.button) return; Hold.skipClick = false; Hold.begin(true); });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) sp.addEventListener(ev, () => Hold.end());
  sp.addEventListener('contextmenu', e => e.preventDefault());   // a long press on a phone must not open the browser's menu
  sp.onclick = () => { if (Hold.skipClick) { Hold.skipClick = false; return; } pressSpin(); };   // letting go after a hold is not another press
  addEventListener('blur', () => Hold.end()); document.addEventListener('visibilitychange', () => { if (document.hidden) Hold.end(); });
  document.addEventListener('keyup', e => { if (e.code === 'Space') Hold.end(); }); }
// Space is Spin, always (Oz 2026-11-21: "it just hits whatever you selected last, space needs to be directly spin"). A button that
// was clicked keeps the keyboard focus, and the browser would press it again on Space; so Space is taken before the button sees
// it, on the way down and on the way up. Only a text field, an open panel and the loader keep their own Space.
let spaceHeld = false;
document.addEventListener('keydown', e => {
  if (e.code !== 'Space') return;
  if (typeof STAKE !== 'undefined' && STAKE.flags && STAKE.flags.disabledSpacebar) return;   // the Engine build can be told to leave the space bar alone
  const a = document.activeElement;
  if ((a && (/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) || a.isContentEditable)) || document.querySelector('.modal.on') || $('loader')) return;
  e.preventDefault(); e.stopPropagation(); spaceHeld = true;
  if (a && a.tagName === 'BUTTON') a.blur();
  if (!e.repeat) { pressSpin(); Hold.begin(); }
}, true);
document.addEventListener('keyup', e => { if (e.code === 'Space' && spaceHeld) { spaceHeld = false; e.preventDefault(); } }, true);
document.addEventListener('pointerdown', () => Sfx.init(), { once: true });
document.addEventListener('pointerdown', () => { if (PACKED) Unpack.primeAll(); }, true);   // Low Power Mode: a clip that arrived late still needs a tap to start decoding
document.addEventListener('visibilitychange', () => { if (document.hidden) { Sfx.suspend(); return; } if (Sfx.ctx) Sfx.init(); const c = Hank.cur; if (c && c.paused && !STILLS && !Hank.resting) c.play().catch(() => {}); });

// Time's Up: every piece is placed by Layout (63-layout.js, the approved one-screen layout). The art is put in once it is in memory.
function groundBg() { Layout.apply(); }
function placeLogo() {}
if (window.ResizeObserver) { const ro = new ResizeObserver(() => requestAnimationFrame(() => Layout.apply())); ro.observe(document.documentElement); }
function applyArt() {
  const bgOf = { base: 'base', hole: 'hole', tea: 'tea', heads: 'heads' };
  // a bonus backdrop that is not made yet (Stage 5 art) stands in as the base forest, darker, in that bonus's own tint (.bg.standin)
  document.querySelectorAll('.bg').forEach(b => { const n = bgOf[b.dataset.bg], u = Assets.bg(n) || Assets.bg('base'); if (u) b.style.backgroundImage = `url("${u}")`; b.classList.toggle('standin', n !== 'base' && !Assets.bg(n)); });
  if (!$('frameImg').getAttribute('src') && Assets.ui('frame')) $('frameImg').src = Assets.ui('frame');
  const root = document.documentElement.style;
  for (const n of ['btn-menu', 'btn-sound', 'btn-info', 'btn-settings', 'btn-turbo', 'btn-turbo-off', 'btn-turbo-2', 'btn-minus', 'btn-plus', 'btn-spin', 'plate-1', 'plate-2', 'plate-3', 'slab', 'slab-face', 'btn-auto', 'btn-bonus', 'tier-rim', 'tier-well']) { const u = Assets.ui(n); if (u) root.setProperty('--' + n, `url("${u}")`); }
  $('buyArt').src = Assets.sym(8);
  { const lg = Assets.art('logo'), sl = $('sideLogo'); if (lg && sl && !sl.getAttribute('src')) { sl.onload = () => Layout.apply(); sl.src = lg; } }
  Layout.apply();
}

async function boot() {
  { const lv = +store.get(TURBO_KEY) || 0; Time.turbo = lv > 0; Time.sup = lv === 2; }
  // the game's logo (Oz 2026-11-23 picked logo A, after the three-star review: "add a real game logo instead of just FRIES"): on the
  // loading screen in place of the old plate, and in the top bar. The typed FRIES stays underneath until the picture has loaded.
  // the game logo is Stage 5 art (assets/stage5/logo.webp); until it is in, the name stands in on slate (#title .standin)
  const logoEntry = MANIFEST.find(e => e.p === 'assets/stage5/logo.webp');
  if (logoEntry) { const li = $('logoImg'), url = `${logoEntry.p}?v=${logoEntry.v}`; li.onload = () => { li.hidden = false; $('title').classList.add('logo'); placeLogo(); }; li.src = url; }
  else trace('standin', 'logo');
  const plateEntry = logoEntry;
  if (plateEntry) {   // the title sits on the plate's ribbon, so it waits for the plate
    const lp = $('loaderPlate'), url = `${plateEntry.p}?v=${plateEntry.v}`, im = new Image();
    lp.style.backgroundImage = `url("${url}")`; lp.classList.add('plated'); if (plateEntry === logoEntry) lp.classList.add('logo');
    im.onload = () => lp.classList.add('ready'); im.onerror = () => lp.classList.remove('plated'); im.src = url;
  }
  const LD = window.TuLoader;   // the loading screen (index.html): its paint bar follows the kit below
  // the server calls run beside the art, not after it
  const connect = () => { Server.sid = loadSid(); const p = Promise.all([Server.game(), Server.auth()]); p.catch(() => {}); return p; };
  let connecting = connect();
  // the kit counts in the loading screen's bar (TuLoader.track): its bytes, then Hank (the last 10 percent)
  let tries = 0;
  const fail = (text, retry) => { const b = $('loaderGo'); b.textContent = 'Try Again'; b.onclick = () => { b.hidden = true; if (LD) LD.release(); retry(); }; Intro.hold(b, text); };

  const stepAssets = async () => {
    let bar = () => {}, fin = () => {};
    const kit = new Promise(r => { fin = r; });
    if (LD) LD.track('kit' + tries++, 1, set => { bar = set; return kit; });
    try { await loadAssets(p => bar(p * .9)); }
    catch (e) { fin(false); return fail('Could not load the game. Check your connection.', stepAssets); }
    applyArt(); Board.init(); Layout.apply(); Motes.start(); await Hank.init(); fin(true); stepServer();
  };
  const stepServer = async () => {
    try {
      const [game, a] = await connecting;
      GAME = game;
      UI.config = a.config;
      const saved = +store.get(BET_KEY), levels = a.config.betLevels;
      UI.betI = Math.max(0, levels.indexOf(levels.includes(saved) ? saved : a.config.defaultBetLevel));
      UI.setBalance(a.balance);
      trace('ready', { stills: STILLS, packed: PACKED, sprites: SPRITES, sid: Server.sid });
      const go = $('loaderGo');
      go.onclick = () => { if ($('loader').classList.contains('gone')) return; Sfx.init(); Sfx.click(); if (LD) LD.hide(); $('loader').classList.add('gone'); setTimeout(() => $('loader').remove(), 400); begin(a); };
      loadLateAssets().catch(e => trace('lateClipsError', String(e)));
      await Intro.open(go);   // the splash, drawn under the loading screen (or, if turned off, the button under its bar)
      window.__fries.ready = true;
    } catch (e) { fail(errText(e), () => { connecting = connect(); stepServer(); }); }
  };
  stepAssets();
}

async function begin(a) {
  setTimeout(() => { if (!document.body.classList.contains('busy')) Board.idleFx(true); }, 600);   // premiums get their idle extras as soon as the board is in view
  if (a.round && a.round.active && a.round.state) {   // a reload mid-round: the server kept it
    busy = true; UI.setBusy(true); toast('Picking up your open round...'); trace('resume', { reason: 'reload', betID: a.round.betID });
    if (a.round.amount && UI.config.betLevels.includes(a.round.amount)) UI.betI = UI.config.betLevels.indexOf(a.round.amount);
    try { await runRound(a.round); } catch (e) { console.warn(e); toast(errText(e)); }
    Sfx.stopBeds(); busy = false; UI.setBusy(false);
  } else if (a.balance.amount <= 0) UI.showDeposit();
}

// local pages only: put one of each symbol on the top rows and play its win clip, so a clip can be looked at in a real browser
const demoWins = () => { if (!LOCAL_PAGE) return; for (let r = 0; r < R; r++) for (let h = 0; h < 2; h++) { const sy = r + h * 5; if (sy > 7) continue; Board.reels[r].set(h, sy); const c = Board.cell(r, h); Clips.play(SYM[sy], [{ host: c, canvas: c._cv, hide: Board.reels[r].img(h) }], 1.5, true); } };
// local pages only: keys 1, 2 and 3 play the stampede for that Rush size, so the transition can be judged without winning a bonus
if (LOCAL_PAGE) addEventListener('keydown', e => { if ('123'.includes(e.key) && e.key && !busy && !Stampede.busy && !document.querySelector('.modal.on')) window.__fries.demoStampede(+e.key); });
// local pages only: the whole way into a Rush (stampede, the card, the wait for a tap) without a server round, for previews
const demoRush = async t => { if (!LOCAL_PAGE || busy) return; t = Math.max(1, Math.min(3, t | 0)); busy = true;
  try { await rushIntro({ tier: t, name: BONUS[t].name, spins: [10, 12, 14][t - 1] }); await sleep(900); } finally { UI.setRushing(false); setStage(0); rushbar(null); Sfx.rushEnd(); Hank.idle(); busy = false; } };
// local pages only: play a made-up round (no server, no money), so a board such as a near trigger can be shown on demand
const demoRound = async round => { if (!LOCAL_PAGE || busy) return; busy = true; UI.setBusy(true);
  try { await runRound(round); } finally { Sfx.stopBeds(); busy = false; Time.slam = false; UI.setBusy(false); say(''); setStage(0); } };
window.__fries = { demoRush, demoRound, demoStampede: t => LOCAL_PAGE && Stampede.run(t, () => setStage(t)).then(() => setStage(0)), demoWins, demoStop: () => { if (LOCAL_PAGE) Board.resetFx(); }, showReceipt,   /* for tests/receipt-count.js */ trace: TRACE, get balance() { return UI.balance; }, get busy() { return busy; }, get stills() { return STILLS; }, get packed() { return PACKED; }, get sprites() { return SPRITES; }, get hankPaints() { return Hank.paints || 0; }, get hankResting() { return Hank.resting; }, get spriteMB() { return Math.round(Sprites.bytes / 1048576); }, get hankLive() { return Hank.live; }, get sid() { return Server.sid; }, get armed() { return UI.armed; }, get hank() { return Hank.name; }, get _hank() { return LOCAL_PAGE ? Hank : null; }, get _time() { return LOCAL_PAGE ? Time : null; }, get _t() { return LOCAL_PAGE ? { Board, Clips, SYM, SymIdle, IDLE_ART } : null; }, get motes() { return { cost: Motes.cost, count: Motes.count }; }, get baskets() { return Array.from(Board.baskets.values()).map(b => ({ r: b.r, h: b.h, tier: b.tier, value: b.value })); } };
boot();


})();
