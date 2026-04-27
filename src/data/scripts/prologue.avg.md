---
title: 序章 - 匿名信
---

@scene apartment_night

@bg apartment_night.svg fade=1.2
@bgm bgm_title

: 深夜，雨打在窗上。
: 林晚坐在书桌前，面前是一叠写了一半的稿子。
: 桌角的那杯咖啡早已凉透。

@lin_wan serious: 又是毫无进展的一天。

: 她揉了揉酸涩的眼睛，正准备关灯——

@se typewriter

: 门缝里滑进来一个牛皮纸信封。
: 没有邮戳，没有署名。
: 只有用红绳捆着的一张照片。

?lin_wan: （这又是谁……？）

: 林晚拆开信封，照片上是她从未去过的地方——
: 一座被群山环抱的村落，雾气中隐约可见石板路和破旧的瓦房。
: 照片背面，用潦草的字迹写着：

: **"你母亲没有说谎。"**

@lin_wan shocked: ……

: 她的手开始颤抖。
: 二十四年来，母亲临终前反复念叨的那句话，没有人相信的那句话——
: "他们在井里叫我回去。"

?lin_wan: （妈……你到底知道什么？）

@scene apartment_memory

@bg apartment_night.svg

: 林晚拉开抽屉最深处，取出一个铁盒子。
: 里面是母亲林素留下的遗物——
: 一条褪色的白手帕。一枚银戒指。一张泛黄的照片。

: 照片上是年轻的母亲，站在一口井边，身后是翠绿的山。
: 照片背面，母亲的笔迹：
: **"别开门。"**

?lin_wan: （别开门……什么门？）

@choice
- 带上母亲的照片 -> bring_photo
- 只记在心里就好 -> leave_photo

@scene bring_photo
@set brought_photo = true

: 林晚将照片小心折好，放进口袋。
: 那张照片像是一道微弱的信号，来自她再也听不到的声音。

?lin_wan: （妈，不管你在害怕什么，我会替你找到答案。）
-> decide_notify

@scene leave_photo
@set brought_photo = false

: 林晚盯着照片看了很久，最终将它放回铁盒。
: 有些东西需要亲眼去看，而不是靠一张旧照片来指引。

?lin_wan: （答案不在照片里。答案在那里。）
-> decide_notify

@scene decide_notify

@bg apartment_night.svg

: 天快亮了。
: 林晚站在窗前，雨已经停了，远山在晨光中露出轮廓。

?lin_wan: （如果我去那里，应该让谁知道吗……？）

@choice
- 给前同事发条消息 -> tell_colleague
- 不告诉任何人 -> go_alone

@scene tell_colleague
@set told_colleague = true

: 林晚拿起手机，给《南方纪实》的老编辑老吴发了一条消息：
: "我去一趟川滇交界的渊井村。如果我三天没回来，帮我报警。"

: 老吴秒回："渊井村？那地方被封了二十年，你去那干什么？"

: 林晚没有回复。她关掉了手机。

-> prepare_departure

@scene go_alone
@set told_colleague = false

: 林晚盯着手机通讯录，最终将手机扣在桌上。
: 这件事，她只能一个人去。
: 母亲的秘密，不需要第三方的评判。

-> prepare_departure

@scene prepare_departure

@bg apartment_morning.svg fade=0.8

: 清晨六点，林晚背着背包走出公寓。
: 她带了录音笔、手电筒、急救包、三天的干粮。
: 还有那封匿名信。

: 去渊井村没有公共交通。最近的镇子叫柳坪，需要先坐火车再转长途车。

@scene liuping_town

@bg town_street.svg fade=0.8
@bgm bgm_road

: 柳坪镇。一个被山包围的小镇。
: 林晚在镇上唯一的旅馆落脚，向老板打听渊井村。

: 旅馆老板是个五十多岁的女人，听到"渊井村"三个字，脸色变了。

@show innkeeper pose=default pos=center fade=0.5

: "你问那个村？姑娘，那地方封了二十年了，没人去过。"

@lin_wan serious: 我知道被封了。但我需要去一趟。

: "去那干啥？那地方邪性得很……九九年全村人一夜之间都没了，政府说是地质灾害，可——"

: 老板压低声音。

: "可我婆婆说，出事前一天晚上，她在山那边听到井里有人在唱歌。"

@lin_wan shocked: 井里……唱歌？

: "是呢。好多人听到了。从那以后，再没人敢靠近那道山梁。"

: 林晚握紧了口袋里的匿名信。

@hide innkeeper

@scene road_to_village

@bg mountain_path.svg fade=0.8
@se wind_mountain

: 进山的路比想象中难走得多。
: 所谓"古道"，不过是两脚宽的石板路，被枯叶和青苔覆盖。
: 两边的山像墙壁一样夹着这条路，越往里走，天光越暗。

: 两个小时后，林晚看到了路边废弃的矿轨。
: 铁锈红色的铁轨从灌木丛中伸出来，延伸向山的更深处。

?lin_wan: （这里曾经有过矿区？地图上没标过……）

@set memory_shards_total = 0
@unlock_achievement first_step

: 又走了半小时，雾气越来越浓。
: 然后——

@scene village_gate

@bg village_entrance.svg fade=1.5

: 一块歪斜的木牌出现在雾中。
: 上面用褪色的红漆写着两个字：

: **渊井村**

: 村口空无一人。石板路上铺满了二十年的落叶。
: 风吹过空荡荡的巷道，发出呜咽般的声响。

@bgm stop 2

: 寂静。
: 不是安静——是那种让人耳朵发胀的、有重量的寂静。

?lin_wan: （……我到了。）

@checkpoint
-> chapter-01

@scene chapter_01_marker
@end -> chapter-01
