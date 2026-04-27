---
title: 第三章 - 裂痕
---

@scene ch3_morning

@bg village_street_day.svg fade=0.8
@bgm bgm_village_day

: 第三天清晨。
: 林晚被一个发现搅得一夜未眠——井底有孩子活着的声音。

: 她决定先弄清楚苏红到底是谁。

@scene su_hong_investigation

@bg su_hong_house.svg fade=0.8

: 苏红的"家"——一间贴满照片的屋子。
: 墙上全是孩子的照片，从婴儿到少年，每一张都被人仔细地用胶带贴好。

@lin_wan serious: 这些……是苏红的孩子？

: 其中一张照片引起了林晚的注意。
: 照片上的男孩大约十岁，穿着校服，手里抱着一本《十万个为什么》。
: 他和周暮有着相似的眼睛——那种看穿一切的眼睛。

?lin_wan: （这个孩子……和周暮有关系？）

: 林晚在照片后面发现了字：
: "遥儿，1999年秋摄于渊井小学。妈妈等你回来。"

@set memory_shards_total += 1

@scene zhou_mu_warning

@show zhou_mu pose=grim pos=left fade=0.3

: 周暮不知何时出现在门口。
: 他递过来一张纸条：

: **"她不是苏红。或者说，她不全是苏红。"**

@lin_wan shocked: 什么意思？

: 周暮又写：
: **"真正的苏红45岁了。你看到的她才30。你觉得她为什么没变？"**

@lin_wan serious: 因为她不是真的？

: 周暮摇头。写下：
: **"她是真的。但她在井的边缘待了太久。时间在那里不一样。"**

: 他顿了顿，又加了一句：
: **"如果你想了解苏红——告诉她你是谁。"**

@hide zhou_mu

@scene confront_su_hong

@bg su_hong_house.svg

: 林晚回到苏红的屋子。苏红正在整理那些照片。

@choice
- 告诉苏红自己的身份 -> reveal_identity
- 不说，继续观察 -> hide_identity

@scene reveal_identity
@set revealed_identity = true

@show su_hong pose=warm pos=center fade=0.3

@lin_wan: 苏红，我有件事要告诉你。我叫林晚——林素的女儿。

: 苏红的手停住了。照片从她指间滑落。

@su_hong shocked: 你说什么？

@lin_wan: 林素。1985年嫁出去的。我母亲。

: 苏红的眼睛突然亮了，又暗了，又亮了——
: 像是某种久违的情感在她体内醒来。

@su_hong sad: 素姐……素姐的孩子……

: 她颤抖着走过来，握住林晚的手。

@su_hong: 她还好吗？她——

: 林晚沉默了一会儿。

@lin_wan sad: 她去世了。十六年前。

: 苏红的眼泪无声地流下来。

@su_hong sad: 我知道……我感觉到了。但我一直不敢想……

: 她从枕头下面摸出一个布包，层层打开——
: 里面是一封信。信封已经发黄，上面写着"素姐"。

@su_hong: 这是她走之前留给我的。她说——"如果你以后见到我的孩子，把这个给她。如果见不到，就烧了。"

: 林晚接过信。信封没有封口。

@set got_mother_letter = true
@set memory_shards_total += 1
@unlock_achievement mother_letter

: 她没有立刻打开。有些话，需要准备好了才能读。

-> su_hong_story

@scene hide_identity
@set revealed_identity = false

@show su_hong pose=warm pos=center fade=0.3

: 林晚没有说话。她帮苏红整理照片，安静地听着。

@su_hong sad: 这些都是我孩子的。他叫周遥。1999年他才15岁……

: 苏红的声音开始飘忽。

@su_hong confused: 那天晚上他说去矿上找爸爸……然后就没回来。我一直在等他。

: 她摸着手上的烫伤。

@su_hong: 这伤——是我去矿洞口找他时烫的。铁门被落下来的热水管烫得发红，我抓住了门想把门拉开……

: 她的声音越来越轻。

@su_hong confused: 是昨天的事。还是——二十年前的事？

: 林晚没有追问。但她在苏红收拾的杂物中发现了一封信——
: 写着"素姐"的信封，被苏红压在一摞照片下面。

: 苏红没有注意到。

: 林晚记住了这个线索。稍后她会回来找这封信。

-> su_hong_story

@scene su_hong_story

@su_hong sad: 周遥……我的孩子……他走的那天背着书包，里面装着半本《十万个为什么》。

: 苏红的声音突然变得异常清晰。

@su_hong: 他说，"妈，我长大以后要去外面看看。书上说外面有海，海是蓝色的。"

: 她笑了，笑着笑着又哭了。

@su_hong sad: 这里的水都是井水，从来不是蓝色的。他从来没见过蓝色的水。

@set memory_shards_total += 1

@scene dormitory_explore

@bg dormitory_ruins.svg fade=0.8

: 林晚离开苏红的家，来到村北的矿工宿舍遗址。
: 二十年的风化让大部分建筑变成了瓦砾，但一楼的一间屋子还保留着大致形状。

: 屋里有铁架床的残骸，床下散落着文件。

: 林晚蹲下来翻看——

: 大部分已经无法辨认，但她找到了一份安全报告草稿。
: 纸上的字迹已经模糊，但签名清晰可读：

: **"评估人：陈默。1999年9月20日。"**

: 报告的标题依稀可辨："渊井村磷矿安全评估——高危预警。"

@set memory_shards_total += 1

@lin_wan serious: 陈默当年确实发现了问题……

@scene chen_mo_confrontation

@bg village_center.svg fade=0.8

: 林晚在村中心找到了陈默。他坐在井栏边上，盯着井口出神。

@choice
- 追问他当年的报告 -> confront_chen
- 先不提，等他自己说 -> wait_chen

@scene confront_chen
@set confronted_chen_mo = true
@set know_second_layer = true

@show chen_mo pose=stern pos=right

@lin_wan serious: 我在矿工宿舍找到了你的报告。"高危预警"，1999年9月。矿难是10月。

: 陈默的身体僵了一瞬。

@chen_mo guilty: ……你找到了。

@lin_wan: 你提前一个月就发现了隐患。你上报了吗？

: 长久的沉默。

@chen_mo guilty: 上报了。逐级上报。到了县里，被压下来了。

@chen_mo: 他们说"影响地方经济"。那个矿，养着半个县的人。

: 陈默的声音很平，像是在叙述别人的故事。

@chen_mo stern: 矿难发生后，我又来了。这次是被叫来评估灾后处理。我建议全力救援——

@chen_mo guilty: 但他们决定封锁。因为公开矿难会牵连太多人。从矿主到县长到……

: 他没有说下去。

@chen_mo: 矿洞有两层。第一层是主矿道，已经塌了大半。第二层——更深处，是我们从未完全勘测的区域。

@lin_wan serious: 走廊在第二层？

@chen_mo: 我不知道走廊算不算第二层。但走廊的存在——说明地下空间比我们知道的更大。

: 他看着林晚。

@chen_mo stern: 如果你还要下去，至少知道有第二层。那里面，一切都不一样。

-> ch3_night_well

@scene wait_chen
@set confronted_chen_mo = false

@show chen_mo pose=stern pos=right

: 林晚没有提报告的事。她坐在陈默旁边，也看着井。

: 沉默了很久。

@chen_mo: ……你在洞里看到的。1999年。

@lin_wan: 嗯。

@chen_mo guilty: 我也看到过。那扇门——我打开过。

: 他停了很长时间。

@chen_mo: 门里有人。不是死人。是被困住的人。

@chen_mo stern: 矿洞有两层。你进的是第一层。更下面还有第二层——我们从未完全勘测过。

@set know_second_layer = true

: 林晚没有追问。但"第二层"这个词，她已经记住了。

-> ch3_night_well

@scene ch3_night_well

@bg well_moonlight.svg fade=1.0
@bgm bgm_well

: 入夜。林晚独自来到井边。
: 月光把井口照得像一只眼睛。

: 低语声在井中回荡。
: 但今晚，低语声中夹杂着另一个声音——

: 一个孩子的声音。

@se child_call

: **"姐姐……你能帮我把书包拿上来吗？我在下面等了好久……"**

: 那声音清晰、天真、不带任何恐惧。
: 像是一个在等妈妈来接放学的孩子。

: 林晚不由自主地向井口走近了一步。
: 铁栅栏的缺口就在手边。
: 她的手伸了出去——

@show zhou_mu pose=warning pos=left fade=0.2

: 一只手抓住了她的手腕。

: 周暮。他的脸上写满了焦急和恐惧。
: 他用力把林晚拽离井口，拖到几米开外。

: 他在纸上飞速写下：
: **"它在叫你。你听到了。但你不能下去。"**

@lin_wan: 那不是"它"！那是孩子！有孩子被困在下面！

: 周暮的手停了。他写下：
: **"我知道。"**

: 又写：
: **"那是我的孙子。周遥。他已经在下面二十年了。"**

@lin_wan shocked: ……什么？

: 周暮的眼眶湿润了。但他很快擦掉了眼泪，恢复了一贯的平静。
: 最后一张纸条：

: **"还不到时候。再等等。"**

: 他松开林晚的手，转身走进了夜色中。

@set heard_child_voice = true
@set memory_shards_total += 1

: 林晚站在月光下，看着井口。
: 井中的孩子——不，二十年的少年——周遥的声音渐渐消散。

: 但她知道，他还在那里。

: 他在等。

@checkpoint
@end -> chapter-04
