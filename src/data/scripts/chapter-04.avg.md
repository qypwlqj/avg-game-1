---
title: 第四章 - 深渊
---

@scene ch4_morning

@bg village_street_day.svg fade=0.8
@bgm bgm_village_day

: 林晚决定了。她要再次进入回廊。
: 这一次，她不会只在门口看一眼就走。

: 她要找到周遥。

@if know_second_layer -> ch4_prepare_second_layer
-> ch4_prepare_normal

@scene ch4_prepare_second_layer

: 林晚翻出陈默留下的矿洞笔记，研究第二层的入口。
: 笔记中标注了一个从第一层矿道尽头向下的竖井——标记为"通风竖井B"。

?lin_wan: （第二层的入口在通风竖井B。陈默说那里"一切都不一样"。）
-> ch4_enter_cave

@scene ch4_prepare_normal

: 林晚整理好装备。这次她多带了两块电池和一条绳索。
: 她不知道会在下面待多久——或者说，不知道下面的一小时等于地面的多久。

-> ch4_enter_cave

@scene ch4_enter_cave

@bg cave_entrance.svg fade=0.8
@bgm bgm_village_night

: 再次走进矿洞。
: 熟悉的金属味，熟悉的铁轨，熟悉的手表停走。

: 但这一次，林晚没有犹豫。
: 她直接找到岩壁上的裂缝，走进回廊。

@bg corridor_first.svg fade=0.5
@bgm bgm_corridor

: 走廊还是那条走廊。暗红灯光，两侧木门，无限延伸。
: 但这次，走廊显得更长。
: 两侧的门更多了。有些门是开着的，有些门上有裂纹。

: 林晚开始逐一打开门。

@scene door_1

@bg mine_1999_discovery.svg fade=0.3

: **第一扇门**——

: 1999年的矿洞内部。矿工们正在作业。
: 一个工头指着岩壁，兴奋地对旁边的人说：
: "你看这个！磷矿石！纯度极高！这矿值钱！"

: 林晚看到了那些发光的石头——嵌在岩层中，散发着淡绿色的荧光。

: 矿工们欢呼。但他们不知道自己挖开的是什么。

@set door_count = 1
@set memory_shards_total += 1

@scene door_2

@bg mine_1999_expansion.svg fade=0.3

: **第二扇门**——

: 村长和一个穿西装的男人站在矿洞口。
: 穿西装的人说："扩大开采规模。安全措施可以后面再补。"
: 村长犹豫："但矿工们说深层岩体不稳定……"
: 穿西装的人拍了拍他的肩："王县长说了，这个矿是县里的摇钱树。谁都不能停。"

@set door_count = 2
@set memory_shards_total += 1

@scene door_3

@bg mine_1999_collapse.svg fade=0.3

: **第三扇门**——

: 1999年10月15日。夜晚。
: 矿洞深处传来轰隆的巨响。
: 塌方。大规模塌方。

: 尖叫声。哭喊声。石块坠落的闷响。

: 矿工们拼命往外跑，但通道被截断了。
: 有人在喊："里面还有人！至少还有十几个！"
: 有人说："去找救援！"
: 有人说："来不及了……"

@se rock_fall

: 林晚不得不闭上眼睛。
: 当她再睁开，门已经关上了。

@set door_count = 3
@set memory_shards_total += 1
@unlock_cg cg_1999_collapse

@scene door_4

@bg village_1999_evacuation.svg fade=0.3

: **第四扇门**——

: 矿难后的第三天。凌晨。
: 军用卡车停满村口。穿制服的人在指挥。

: "所有人上车！这是紧急疏散！"
: "我们去哪里？"
: "别问那么多！快上车！"

: 一个女人抱着孩子不肯走："我丈夫还在矿里！我要等他！"
: 两个穿制服的人架起她，硬塞进卡车。

: 苏红。那是年轻的苏红。
: 她的手抓着矿洞的铁门，铁门是热的——烫得她的手嘶嘶冒烟。
: 但她不肯松手。

: "遥儿！遥儿还在里面！"

: 他们拖走了她。

@set door_count = 4
@set saw_full_1999 = true
@set memory_shards_total += 1

@scene door_5

@bg hospital_corridor.svg fade=0.3

: **第五扇门**——

: 一个白色的走廊。精神病房。
: 很多渊井村的村民穿着病号服，坐在走廊里发呆。
: 他们的眼神空洞，嘴里反复念叨着同样的话。

: "井……井在叫我……"
: "我的孩子……还在下面……"
: "什么时候放我们回去……"

: 一个护士对另一个说："这批病人真奇怪，查不出什么器质性问题，但就是——"
: "就是疯了。"
: "嗯。可能是那个矿区的什么气体。反正安置到这儿就行了。上面说了，不用治。关着就行。"

: 门关上了。

@set door_count = 5
@set memory_shards_total += 1

@scene meet_zhou_yao

@bg corridor_deep.svg fade=0.8

: 五扇门之后，走廊变窄了。
: 暗红的灯光越来越弱，空气越来越稀薄。

: 然后，林晚看到了一个人影。

: 不是大人。是一个孩子。
: 他坐在走廊的角落，抱着一个书包，靠着墙打盹。

@show zhou_yao pose=tired pos=center fade=0.5

: 林晚走近，蹲下来。
: 男孩睁开眼睛。那双眼睛在暗红灯光下显得格外大、格外亮。

@zhou_yao curious: 姐姐？你是新来的吗？

@lin_wan: ……我叫林晚。你叫什么名字？

@zhou_yao hopeful: 我叫周遥！你是来救我的吗？

: 林晚的心猛地揪紧。

@lin_wan sad: 周遥……你在这里待了多久？

@zhou_yao confused: 嗯……我不确定。我每天看书，有时候去井口看看。但爸爸说让我在下面等着，他会来救我。

: 他低下头，翻着书包。

@zhou_yao: 书我已经看了好多遍了。但我还是最喜欢《十万个为什么》。

: 他抬头看着林晚，笑容天真。

@zhou_yao hopeful: 姐姐，外面的天是什么颜色的？还是灰的吗？

: 林晚的眼泪突然流了下来。
: 她不知道怎么回答一个被困在地下二十年的人，告诉他外面的天是蓝色的。

@set memory_shards_total += 1
@unlock_cg cg_zhou_yao_room

@scene zhou_yao_place

@bg zhou_yao_corner.svg fade=0.8

: 周遥带林晚穿过回廊，来到他住的地方。
: 矿洞深处的一个凹室，被收拾得出奇整洁。

: 墙上贴满了从课本上撕下来的插图——海洋、城市、飞机。
: 角落里整整齐齐地摆着空罐头盒和矿泉水瓶。
: 一把手电筒用布包着，显然被精心节省使用。

@zhou_yao: 这是我的家。我把它收拾得很好的，对吧？

@lin_wan: ……对。很好。

: 林晚看着这个十五岁的男孩——或者说，这个被困在十五岁躯体里三十八岁的男人。
: 他说"等爸爸来救我"时的语气，像是在说一件确定会发生的事。

: 林晚咬紧了嘴唇。

@choice
- 带周遥一起回地面 -> bring_yao_up
- 让周遥暂时留下，承诺会回来 -> leave_yao_below

@scene bring_yao_up
@set brought_zhou_yao_up = true
@set zhou_yao_danger = true

@lin_wan determined: 周遥，跟我走。我带你上去。

@zhou_yao scared: 上去？可是……爸爸说我要等在这里……

@lin_wan: 周遥，你爸爸——他知道你在这里。他一直在守着井口，等你出来。

: 周遥的眼睛亮了，又暗了。

@zhou_yao: 爸爸……还在吗？

@lin_wan: 在。他在等你。

: 男孩站起来，抱紧书包。他跟着林晚，穿过回廊，走向矿洞出口。

: 但当他们走到矿洞第一层时，周遥突然剧烈地咳嗽起来。
: 他跪在地上，脸色变得惨白。

@zhou_yao scared: 姐姐……我头好晕……好难受……

: 他的身体在发抖，像是戒断反应。
: 二十年的地下生活，他的身体已经适应了这里的环境。

: 林晚扶着他，一步一步向外走。
: 周遥的呼吸越来越急促。

@lin_wan fear: 坚持住……马上就到了……

: 他们终于走出了矿洞。阳光照在周遥脸上——
: 他尖叫着用手捂住眼睛，缩成一团。

: 光太强了。空气太干净了。温度太高了。
: 二十年的地下生活，让他的身体无法适应地面。

: 林晚把他扶到树荫下，让他慢慢适应。
: 周遥蜷缩在阴影里，颤抖着，但嘴角却弯了起来。

@zhou_yao tired: 姐姐……这是风吗？外面的风……好舒服……

-> ch4_surface_han

@scene leave_yao_below
@set brought_zhou_yao_up = false
@set zhou_yao_danger = false

@lin_wan: 周遥，我现在还不能带你上去。但我发誓——我会回来接你。

@zhou_yao sad: ……你也会像爸爸一样，很久很久才来吗？

@lin_wan determined: 不会。我很快就会来。

: 周遥看了她很久。然后他从书包里拿出一张纸——是他自己画的地图，画着回廊和他住的地方的路线。

@zhou_yao: 给你。这样你就不会迷路了。

: 林晚把地图收好，摸了摸周遥的头。

@lin_wan: 等我。

: 她转身离开，沿着回廊原路返回。
: 走到走廊尽头时，她回头看了一眼——
: 周遥还站在原处，抱着书包，目送她。

: 然后他的身影被暗红的光吞没。

@set memory_shards_total += 1
-> ch4_surface_han

@scene ch4_surface_han

@bg village_entrance.svg fade=0.8
@bgm stop 1

: 回到地面。
: 太阳已经偏西——或者不是。林晚已经无法判断自己在地下待了多久。

: 然后，她听到了引擎声。

@se typewriter

: 越野车。两辆。从古道方向驶来。
: 车身没有牌照，窗户贴了深色膜。

: 车停了。几个人跳下来，穿着深色便装。

@show han_feng pose=calm pos=right fade=0.3

: 最后下车的是一个微胖的中年人。白发梳得一丝不苟，行政夹克拉到最上面一颗扣子。

@han_feng calm: 林晚女士。我是韩锋，县应急管理局。

: 他的微笑标准、得体、滴水不漏。

@han_feng: 你在这里待了三天了。我很担心你的安全。

@lin_wan serious: 你怎么知道我在这里？

@han_feng: 你给《南方纪实》的编辑发了消息。吴编辑很负责，他联系了当地警方。

: 韩锋的笑容更深了。

@han_feng: 我来接你出去。这里不安全。

@set spotted_by_han = true

@if trust_chen_mo -> ch4_chen_mo_warning
-> ch4_alone_warning

@scene ch4_chen_mo_warning

: 陈默从巷子里走出来，站在林晚身后。

@chen_mo stern: 韩局长。好久不见。

: 韩锋的笑容纹丝不动。

@han_feng: 陈默。二十年没见，你怎么还是这副德行。

@chen_mo: 我来弥补当年没做成的事。

@han_feng calm: 弥补？当年该做的已经做了。现在你只需要——离开。

: 他转向林晚。

@han_feng: 林女士，我给你两个选择。一是自愿跟我走，我们当什么都没发生。二是——

: 他的语气没有任何变化。

@han_feng: 二是我们帮你走。但那样的话，你在下面看到的任何东西，都不会有人相信。

: 陈默在林晚身后低声说：

@chen_mo stern: 他们来了。如果被发现，真相永远出不去。

-> ch4_choice

@scene ch4_alone_warning

: 林晚面对韩锋，一个人。

@han_feng: 林女士，我知道你在下面看到了什么。我甚至知道你录了音。

: 他从口袋里掏出一支录音笔——林晚的录音笔。
: 不知什么时候被他们拿走的。

@han_feng: 这里面什么都没有。只有风声和水声。你拿什么证明你听到了什么？

: 他把录音笔丢在地上，踩碎了。

@han_feng: 我给你两个选择。自愿离开，或者——被送走。

: 他的语气始终温和、平静。越平静，越恐怖。

-> ch4_choice

@scene ch4_choice

@choice
- 先跟他走，再想办法 -> leave_with_han
- 拒绝，绝不离开 -> refuse_han

@scene leave_with_han

: 林晚咬着牙，跟着韩锋的人走出了村庄。
: 但她在心里记下了所有——矿洞的位置、回廊的入口、周遥的角落。

: 她会回来的。

-> ch5_leave_with_han

@scene refuse_han

@lin_wan determined: 我不走。

: 韩锋的笑容终于消失了。

@han_feng cold: 林女士，我劝你想清楚。

@lin_wan: 我很清楚。我比任何人都清楚。

: 对峙。空气像凝固了。

: 最终，韩锋的人没有动手。不是因为不想——
: 而是因为他们看到了井边的周暮。

@show zhou_mu pose=grim pos=left

: 周暮站在井口，手里举着一个油灯。
: 他什么都没做。只是站在那里。
: 但韩锋看到他，脸色变了。

@han_feng: ……周暮。你还活着。

: 周暮递过来一张纸。韩锋看完，脸色更难看了。

: 他转身离开。

@han_feng cold: 我明天再来。林女士，我劝你不要做傻事。

: 引擎声远去。

: 林晚看向周暮。周暮把纸条收回来，上面写着：
: **"井里的东西，不是他能封住的。"**

-> chapter-05

@scene ch5_leave_with_han

@checkpoint
@end -> chapter-05

@scene chapter_05_marker
@end -> chapter-05
