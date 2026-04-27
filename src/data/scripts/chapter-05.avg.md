---
title: 第五章 - 真相
---

@scene ch5_village_controlled

@bg village_entrance.svg fade=0.8
@bgm bgm_village_day

: 次日清晨。韩锋的人控制了村庄的所有出入口。
: 四个便装男人把守着古道和山坡小路。

: 韩锋本人坐在村委会的旧办公室里，面前摊着一张地图。
: 他不急。他有的是时间。

@scene han_confrontation

@bg village_center.svg fade=0.8

: 林晚走到广场上，韩锋正在等她。

@show han_feng pose=calm pos=right fade=0.3

@han_feng calm: 林女士，我们聊聊吧。

: 他坐在井栏上，姿态放松，像是在公园里闲聊。

@han_feng: 你知道真相又怎样？

: 他的语气平静得像在陈述天气。

@han_feng: 247个被转移的人，已经在精神病院生活了二十年。有的已经去世。有的永远无法恢复。你现在公开真相——他们怎么办？他们的家属怎么办？

@lin_wan serious: 他们被剥夺了选择的权利。

@han_feng: 选择？你问过他们想不想被"拯救"吗？一个在病院里待了二十年的人，你把他拖到镜头前，告诉他"你的人生是假的"——你觉得他会感谢你？

: 韩锋的声音没有任何波动。

@han_feng calm: 沉默不是暴力。有时候，沉默是保护。

@unlock_cg cg_han_confrontation

@scene fang_yuan_appears

: 一个戴金丝眼镜的中年人从村庄入口走来。
: 他的腿在抖，但他一步一步走了进来。

@show fang_yuan pose=nervous pos=left fade=0.3

@fang_yuan nervous: 韩锋。

: 韩锋的脸色终于变了。

@han_feng: 方远？你怎么——

@fang_yuan resolute: 匿名信是我寄的。

: 寂静。

@han_feng: 你疯了。

@fang_yuan: 也许吧。但我寄那封信是因为——我欠她的。我欠她们。

: 方远转向林晚。

@fang_yuan: 林晚……你是林素的女儿。对吗？

@lin_wan: 你认识我母亲？

@fang_yuan ashamed: 认识。我是当年压下陈默报告的决策者之一。你母亲的证词——她说井下有人活着——也是被我否决的。

: 方远的声音在发抖，但每一个字都很清楚。

@fang_yuan resolute: 我愿意作证。所有的事。法庭也行，媒体也行。

@han_feng cold: 方远，你以为你寄一封信就能洗清自己的罪？

@fang_yuan ashamed: 不能。但至少——能让真相出来。

: 韩锋站起来，逼近方远。

@han_feng: 你作证，你自己也是罪犯。你懂吗？

@fang_yuan: 我懂。我不求原谅。

@set fang_yuan_testified = true
@set memory_shards_total += 1

@scene zhou_mu_data

@show zhou_mu pose=grim pos=center fade=0.5

: 周暮走上广场。
: 他手里抱着一摞厚厚的笔记本——二十年的守井记录。

: 他把笔记本放在地上，翻开其中一本，递给林晚。

: 里面是密密麻麻的手写数据——
: 磷化气体浓度。每日监测。从1999年到2019年。
: 温度、压力、风向、扩散范围。

: 周暮在一张纸上写道：
: **"我不是在守鬼。我在守毒。"**

: **"井下的磷化气体如果泄漏到地面，整个山谷都会变成疯人村。浓度再高一点，十公里外的柳坪镇都会受影响。"**

: **"二十年来，我在监测、在封堵、在确保那些气体不会出来。"**

: **"你们听到的声音——井里的低语、幻觉中的死者、时间错乱——全部是磷化气体慢性中毒的症状。"**

: **"没有鬼。从来没有鬼。只有毒。和人。"**

@set zhou_mu_data = true
@set memory_shards_total += 1

: 林晚读完了所有数据。
: 她理解了——

: 所谓"回声效应"。所谓"时间循环"。所谓"井中的亡灵"。
: 全部。全部是化学反应。

: 磷化气体损害神经系统。长期低剂量暴露导致暗示感受性增强、记忆错乱、时间感知失真。
: 村民喝了二十年井水——井水被矿洞渗出的磷化物污染。
: 他们不是疯了。他们是中毒了。

: 而"回廊"——那条有门的走廊——很可能是矿洞塌陷后形成的地下空腔网络。
: 含磷气体的致幻作用让进入者看到了"走廊"和"门"——
: 大脑在混沌中试图建立秩序，于是把随机的记忆碎片排列成了"门后的场景"。

: 但周遥——周遥是真的。
: 他是真实被困在地下的人。

: 如果幻觉中的一切都是化学作用——
: 那这个孩子，是唯一真实的。

@scene ch5_core_choice

: 韩锋站在广场中央，环顾四周。
: 周暮的笔记本。方远的证词。陈默的沉默。林晚的录音。

@han_feng calm: 好。真相在这里了。你们想怎样？

: 他看着林晚。

@han_feng: 你来决定。公开？还是沉默？

@choice
- 公开真相 -> reveal_truth
- 沉默离开 -> stay_silent

@scene reveal_truth
@set reveal_truth = true
@set route = 'A'

: 林晚深吸一口气。

@lin_wan determined: 公开。

: 她拿出手机——韩锋的人没有搜走它。
: 也许是因为韩锋太自信了。也许是因为他以为信号为零的地方发不出任何消息。

: 但陈默在山坡上放了一个信号放大器。一直都在。

@chen_mo: 我一直有信号。只是没告诉你们。

: 林晚拨通了老吴的电话。

@lin_wan: 吴编辑。我有一篇稿子。关于渊井村。关于1999年。关于247个被关了二十年的人。

: 她的声音平静、清晰、不容置疑。

@if zhou_yao_danger -> truth_rescue_yao
-> truth_no_rescue_yao

@scene truth_rescue_yao

@lin_wan: 还有——有一个孩子被困在井底。二十年。他还活着。他需要救援。

: 韩锋的脸色终于——终于——变了。

@han_feng cold: 你不知道你在做什么。

@lin_wan: 我知道。我在做一个二十年前就该有人做的事。

-> ch5_end_reveal

@scene truth_no_rescue_yao

@lin_wan: 关于这一切——矿难、封锁、转移、沉默。我要让所有人知道。

@han_feng: 你会毁掉很多人的人生。

@lin_wan: 不。是你们毁掉的。我只是在照亮它。

-> ch5_end_reveal

@scene stay_silent
@set reveal_truth = false
@set route = 'B'

: 林晚看着韩锋。看着方远。看着周暮。
: 看着井。

: 她张了张嘴，最终说出了另一句话。

@lin_wan sad: ……我走。

: 韩锋的微笑回来了。

@han_feng calm: 聪明的选择。

: 方远的脸上写满了失望。但他没有说话。
: 周暮低下了头。陈默转过身去。

: 林晚转身，走向村口。
: 每走一步，她都觉得自己在背叛什么。
: 但韩锋说的也不是全错——真相公开之后，那些在病院里的人怎么办？

: 也许沉默才是最不坏的选择。
: 也许。

-> ch5_end_silent

@scene ch5_end_reveal

: 林晚挂了电话。
: 韩锋的人没有阻拦她。也许是韩锋示意他们不要——
: 因为他知道，事情已经不在他的控制之内了。

: 周暮站在井口。他递给林晚最后一张纸条：
: **"你做了你母亲做不到的事。"**

: 林晚看着那张纸条，眼泪终于流了下来。

@checkpoint
@end -> chapter-06a

@scene ch5_end_silent

: 林晚走出村口，踏上古道。
: 回头看最后一眼——雾气中的渊井村，和那口看不见的井。

: 她什么都没说。
: 但她什么都听到了。

@checkpoint
@end -> chapter-06b
