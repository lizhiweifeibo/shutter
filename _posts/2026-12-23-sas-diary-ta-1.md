---
layout: post
title: "SAS日记：关于试验设计域 (Trial Design Domain)"
topic: "SAS · SDTM"
summary: "SDTM 的 TE 域在临床试验和统计编程中的作用。"
---
## 前言
临床试验是前瞻性研究的一种，这意味着预先设计是至关重要的原则和特征。试验设计域，作为描述整个临床试验方案设计的一组数据集，  
应当作为整个试验的起点和基石，尽管目前CDE似乎对这个并不过分强调，但对于我们理解和完成其他数据集编程是非常关键的。

我们最近在做的一个非肿项目，涉及到了延长治疗期，在主要终点评估完成之后，原来接受安慰剂治疗的参与者将会接受试验药治疗，而原来  
接受试验药的参与者还会继续接受原来的试验药治疗。因为团队成员既往参加相关项目经验不算多，且域常规的“筛选期-治疗期-随访期”设计  
略有不同，同时在弱化试验设计域的背景下，我们对于SE (Subject Elements, SE)和Arm以及治疗分期的划分意见并不一致，这也是我写这个  
文章的初衷。

## 

- Trial Elements (TE)
- Trial Arm (TA)
- Trial Visits (TV)
- Trial Inclusion/Exclusion Criteria (TI)
- Trial Summary (TS)
- Trial Disease Assessments (TD)
- Trial Disease Milestones (TM)

