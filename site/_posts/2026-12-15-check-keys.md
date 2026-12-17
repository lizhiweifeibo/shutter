---
layout: post
title: "两张表都是 4 行，为什么还要双向核对？"
topic: "SAS · 数据核对"
summary: "用两张模拟表区分三种差异，找出各自独有的记录，以及同一个键下不同的值。"
---

开发和独立复核各交了一张表。两边都有四条记录，按编号和访视排好，放在一起看。

| 编号 | 访视 | 开发值 | 复核值 |
| --- | --- | ---: | ---: |
| 01 | 1 | 50 | 50 |
| 01 | 2 | 56 | 55 |
| 02 | 1 | 60 | 无记录 |
| 02 | 2 | 无记录 | 60 |
| 03 | 1 | 72 | 72 |

两边的编号集合也一致。但编号 02 的值出现在不同访视，而编号 01 的第二次访视存在数值差异。

## 先问每条记录能否一一对应

假设本例的记录键是 `id + visit`。先在两张表里分别检查这两个字段是否有缺失、组合是否唯一。如果同一个键有两条记录，直接连接就可能把结果放大。

```sql
proc sql;
  select id, visit, count(*) as n
  from work.demo_dev
  group by id, visit
  having count(*) > 1;
quit;
```

## 两个方向都查一次

下面查出仅存在于开发表的记录。交换两张表，再运行一次，就能查出仅存在于复核表的记录。

```sql
proc sql;
  create table work.only_dev as
  select a.* from work.demo_dev as a
  where not exists
    (select 1 from work.demo_qc as b
     where a.id=b.id and a.visit=b.visit);
quit;
```

最后再对两边共有的键核对数值。完整示例会生成三张差异表。

| 输出表 | 本例预期结果 |
| --- | --- |
| `only_dev` | 编号 02，访视 1 |
| `only_qc` | 编号 02，访视 2 |
| `value_diff` | 编号 01，访视 2，56 对 55 |

[获取含模拟数据的完整 SAS 程序]({{ '/assets/check-keys.sas' | relative_url }})

示例用整数直接比较。实际核对浮点数时，需要先约定精度、容差和缺失值规则。重复键也应先单独处理。
