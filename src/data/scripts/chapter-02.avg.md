---
title: 第二章 - 回声
---

@scene ch2_morning

@bg village_street_day.svg fade=0.8
@bgm bgm_village_day

: 林晚循着炊烟，走到广场东侧的一间屋子前。
: 门口站着一个女人。

@show su_hong pose=warm pos=center fade=0.5

: 她大约三十岁出头，长发编成辫子，穿着碎花棉袄。
: 手上有隐约的烫伤疤痕。
: 她看到林晚，露出了温和的微笑。

@su_hong warm: 早上好。你也是来看这村子的？外面来的吧？

@lin_wan serious: ……你是谁？你住在这里？

@su_hong: 我叫苏红。我……偶尔来。来看看老地方。

: 她从屋里端出一碗热粥。

@su_hong warm: 吃点东西吧。山里凉，空着肚子可走不动路。

@choice
- 接过粥，谢谢她 -> accept_food
- 婉拒，保持警惕 -> refuse_food

@scene accept_food
@set accepted_su_hong_food = true

: 林晚接过碗，粥是小米粥，还冒着热气。
: 味道意外地好，像是用井水熬的——带着一种说不出的甘甜。

@su_hong: 好喝吗？这井水熬粥，是老法子了。

@lin_wan: 苏红……你多大？

@su_hong confused: 什么？

@lin_wan serious: 你看起来很年轻。但如果你是这个村的人，1999年的时候你应该——

: 苏红的笑容僵了一瞬。随即恢复如常。

@su_hong sad: 时间在这里……不太一样。你别想太多。

: 她转身回了屋。桌上留下一张纸条：
: **"村后的山坡，有另一个入口。小心。"**

@set memory_shards_total += 1
-> ch2_well_morning

@scene refuse_food
@set accepted_su_hong_food = false

@lin_wan: 谢谢，我自己带了干粮。

: 苏红的眼神闪过一丝受伤，但她很快掩饰过去了。

@su_hong: 也是。陌生人的东西，不该随便吃。

: 她把粥放在门口的石阶上，转身回了屋。
: 林晚注意到她手腕上的烫伤疤痕，像是抓过滚烫的东西。

: 半晌，苏红又出来了，手里攥着一张纸条递给林晚：
: **"村后的山坡，有另一个入口。小心。"**

@set memory_shards_total += 1
-> ch2_well_morning

@scene ch2_well_morning

@bg village_center.svg fade=0.8
@bgm bgm_well

: 林晚再次来到井边。
: 白天的井，看起来没那么可怕了。但低语声仍在——只是更轻了，像是很多人在屏息等待。

: 她掏出录音笔，按下录音键，靠近井口。

@se well_echo

: 录音笔里传来的声音——
: 和她耳边的完全不同。
: 录音里只有风声和水滴声，没有人声。

@lin_wan shocked: ……

?lin_wan: （为什么？为什么录音笔录不到？）

: 一阵脚步声从身后传来。

@show chen_mo pose=stern pos=right fade=0.3

: 一个高大的男人出现在广场边缘。
: 寸头，左腿微跛，穿着迷彩工装。
: 他看到林晚，脸上没有惊讶，只有警惕。

@chen_mo stern: 你是谁？怎么进来的？

@lin_wan serious: 我应该问你同样的问题。这里封锁了二十年。

: 男人沉默了几秒。

@chen_mo: 陈默。省地质调查局，退休了。我……二十年前来过这里。

@set met_chen_mo = true

@lin_wan serious: 二十年前——就是1999年？

@chen_mo guilty: 对。我来评估矿区安全。然后——

: 他的声音顿住了。

@chen_mo stern: 然后发生了很多事。你不需要知道。

@lin_wan: 我需要知道。我来这里就是为了知道。

: 陈默看了她很久，像是在做什么决定。

@chen_mo: ……你最好别靠近那口井。跟我来，我带你看另一样东西。

@scene ch2_trust_choice

?lin_wan: （这个人知道些什么。但他的态度……是在保护，还是在掩盖？）

@choice
- 跟他走，先看看他要说什� -> trust_chen
- 拒绝，我要自己继续调查 -> distrust_chen

@scene trust_chen
@set trust_chen_mo = true

@lin_wan: 好。带路。

: 陈默点了点头，带着林晚绕过村庄，向村后的山坡走去。

@chen_mo: 你刚才在井边录音？

@lin_wan: 嗯。我听到了声音——很多人的声音。但录音笔录不到。

@chen_mo: ……我知道。我当年也录过。录不到。

: 他在坡上停下来，指着远处：

@chen_mo: 看到了吗？那个裂口。

@bg hillside_entrance.svg fade=0.8

: 山坡的碎石之间，有一个不自然的裂口。
: 不是矿洞的正门——是矿难坍塌后露出的侧面入口。

@chen_mo: 正门在村东，被巨石封死了。但这里——二十年前的塌方撕开了一个口子。

: 陈默从背包里掏出两把手电筒，递给林晚一把。

@chen_mo stern: 跟紧我。不要碰任何东西。不要离开手电光。

-> ch2_enter_cave

@scene distrust_chen
@set trust_chen_mo = false

@lin_wan: 不用。我自己能查。

@chen_mo: ……姑娘，你不知道你在面对什么。

@lin_wan serious: 你也不用知道我在查什么。

: 陈默的表情变了，像是在忍耐什么。

@chen_mo guilty: 你说得对。我确实没资格拦你。

: 他从口袋里掏出一个本子，扔给林晚。

@chen_mo: 这是二十年前我写的矿洞结构笔记。第三个入口在村后山坡。如果你一定要去——带上这个。

: 他转身走了。走出几步又停下来。

@chen_mo stern: 井边的声音……不是鬼。别被它骗了。

: 林晚看着他的背影消失在雾中。
: 然后她打开本子——手绘的矿洞结构图，标着三个入口，其中第三个画着红圈。
: 旁边写着："此入口结构不稳定，慎入。"

@bg hillside_entrance.svg fade=0.8

: 林晚独自找到了山坡上的裂口入口。
: 比陈默描述的更窄。侧身才能勉强挤进去。

-> ch2_enter_cave

@scene ch2_enter_cave

@bg cave_entrance.svg fade=0.8
@bgm bgm_village_night

: 矿洞内部比想象中宽敞。
: 铁轨在脚下延伸，两壁是粗糙的岩层。
: 空气中有一种奇怪的味道——像金属，又像腐烂的花。

@se footstep_cave

: 林晚打开手电筒，光柱照亮了前方的黑暗。
: 洞壁上偶尔能看到矿工留下的标记——用红漆画的箭头和数字。

@lin_wan serious: 这些标记……像是在标记路线。

: 越往深处走，空气越沉闷。
: 林晚注意到一件怪事——

@lin_wan shocked: 我的手表……停了？

: 她的手表指针定格在9:17。而她进洞时明明是上午10点。

: 她晃了晃手电筒——
: 刚才还是满格的电量，现在显示不足一半。

?lin_wan: （在这里，时间的流动是不正常的。）

@if trust_chen_mo -> ch2_with_chen_cave
-> ch2_alone_cave

@scene ch2_with_chen_cave

@chen_mo stern: 手表停了？

@lin_wan: 嗯。还有手电筒——电量在掉。

@chen_mo: ……和当年一样。我第一次来的时候，罗盘也失灵了。

: 陈默停下脚步，手电照向左侧。

@chen_mo: 你看这里。

: 岩壁上有一道裂缝，裂缝后面——
: 是一段延伸向深处的走廊。

: 走廊的两侧，有门。

@bg corridor_first.svg fade=0.5
@bgm bgm_corridor

: 木门。一扇接一扇，排列在走廊两侧。
: 走廊向远处延伸，看不到尽头。

: 暗红色的灯光从走廊深处渗出来，像是有光源，但找不到出处。

@lin_wan shocked: 这是什么地方……

@chen_mo: ……我不知道。我当年只走到这里，就被同事拖回去了。

: 陈默的声音压得很低。

@chen_mo stern: 我们应该回头。

@set corridor_depth = 1

@choice
- 听陈默的，先退出 -> retreat_from_corridor
- 我要打开一扇门看看 -> open_first_door

@scene retreat_from_corridor

@lin_wan serious: ……好。先退出去。

: 陈默松了口气。他迅速拉着林晚退出裂缝，回到矿洞主道。

@chen_mo: 那里——不是我该碰的。也不是你该碰的。

@lin_wan: 陈默，那走廊到底是什么？

@chen_mo guilty: 我不知道。但我知道——二十年前，有人走进去就没再出来过。

: 他们沿着原路返回地面。
: 林晚回头看了一眼矿洞入口，黑暗像一只张开的嘴。

-> ch2_surface

@scene open_first_door

@set corridor_depth = 2

: 林晚走向最近的一扇门。
: 陈默在身后压低声音：

@chen_mo: 等等——！

: 她的手已经推开了门。

: 门后是一间矿洞，但不是眼前的矿洞——
: 是二十年前的矿洞。

@bg mine_1999.svg fade=0.3

: 光线变成了暖黄色，空气中有炸药和煤灰的味道。
: 远处传来轰隆的机械声和人的喊声。

: 她看到了——

: 1999年10月15日。矿难发生的那个夜晚。
: 只是片段——只有几秒钟的画面。

: 一个矿工从她身边跑过，满脸是血，嘴里喊着："塌了！里面塌了！"

: 然后画面碎裂，像打碎的镜子。

: 林晚被陈默一把拽出门外。

@chen_mo stern: 我说了不要碰！

: 他的手在发抖。

@chen_mo guilty: 我……我看到了。我看到了那一晚。

: 沉默了很久。

@chen_mo: 走吧。我们得出去。

: 他们退出走廊，退出矿洞，回到地面。
: 没有人说话。

-> ch2_surface

@scene ch2_alone_cave

@bg cave_entrance.svg

: 林晚独自走进矿洞深处。
: 她看到了岩壁上的裂缝——和笔记中标的一模一样。

: 裂缝后面，是一条走廊。走廊两侧有门。

@bg corridor_first.svg fade=0.5
@bgm bgm_corridor

: 暗红色的光，无限延伸的走廊。
: 一扇接一扇的木门。

: 林晚推开最近的一扇门——

@bg mine_1999.svg fade=0.3

: 1999年。矿难。
: 只有几秒的片段——矿工跑过，满脸是血。

: 然后画面碎裂。

@set corridor_depth = 2

: 林晚退回走廊。
: 她的手在抖，但她没有停下——她走向第二扇门。

: 手推开——

: 另一个片段。这一次，她看到的是地面上的画面。
: 村口停着几辆军用卡车。有人在大声说话，指挥着什么。
: "快！把人带上车！一个都不许留！"

: 门关上了。

: 林晚后退几步。她需要离开这里。
: 时间感知的异常越来越严重——她感觉自己在洞里只待了十分钟，但手电已经没电了。

: 她凭着记忆和矿洞标记，跌跌撞撞地找到了出口。

-> ch2_surface

@scene ch2_surface

@bg village_street_day.svg fade=0.8
@bgm bgm_village_day

: 回到地面的那一刻，林晚大口呼吸着新鲜空气。
: 阳光刺得她眯起眼睛。

: 然后她注意到——村庄不对。

: 她离开前，村口那碗干涸的汤是灰色的。
: 现在，桌上换了一碗——热气腾腾的。

: 窗户里有人影闪过。

@lin_wan shocked: 有人？

: 她快步走向村中心。
: 苏红站在自己的屋前，好像一直在等她。

@show su_hong pose=warm pos=center fade=0.3

@su_hong warm: 回来了？进洞了吧？我说过让你小心的。

: 苏红端着一碗热粥。

@if accepted_su_hong_food -> su_hong_food_again
-> su_hong_no_food

@scene su_hong_food_again

@su_hong: 你上次喝了我的粥，这次也喝点吧？

: 林晚接过碗。粥还是那么好喝，带着井水的甘甜。

@su_hong sad: 你看到了，对吧？在下面。

@lin_wan serious: 你知道那走廊？

@su_hong confused: 我……我知道那里有些东西。但我没去过。我不能去。

: 苏红低头看着自己手上的烫伤。

@su_hong sad: 1999年……那天晚上……

: 她的声音突然变得非常遥远。

@su_hong confused: 昨天——不，是那天晚上。我的孩子——

: 她摇了摇头，像是时间线在脑子里打了个结。

@set memory_shards_total += 1
-> ch2_end

@scene su_hong_no_food

@su_hong warm: 喝点粥吧，你看起来需要。

: 林晚犹豫了一下，接过来。

@su_hong: 你看到了，对吧？在下面。

@lin_wan serious: 你知道那个走廊？

@su_hong confused: 我知道那里有东西。但我没去过。不能去。

: 苏红的目光飘向远方。

@su_hong sad: 那天晚上……我的孩子……

: 她突然像是触电一样收回目光，转身回屋，关上了门。

@set memory_shards_total += 1
-> ch2_end

@scene ch2_end

@bg village_center.svg fade=0.8

: 夜幕再次降临。
: 林晚回到过夜的屋子，整理今天的发现：

?lin_wan: （矿洞里有一条走廊，走廊两侧有门。打开门能看到1999年的片段。录音笔录不到井里的声音。苏红的时间感知有错乱。陈默二十年前就来过这里……）

: 井里的低语声又响起来了。
: 今晚，那声音似乎更急切了。

: 在半梦半醒之间，林晚听到了一个孩子的声音——
: 清晰的，不是低语，是呼喊：

: **"有人吗？外面有人吗？"**

@se child_call

: 那个声音，是从井底传来的。

@checkpoint
@end -> chapter-03
