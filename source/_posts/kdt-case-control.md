---
title: 用例跳不跳、要不要重试，都放在 Excel 里
date: 2026-01-25 23:05:00
cover: /img/covers/kdt-case-control.jpg
categories:
  - 接口测试
tags:
  - pytest
  - kdt-excel-pytest
  - 用例控制
---

[kdt-excel-pytest](https://gitee.com/lyh53/kdt-excel-pytest) 的表格里有 `is_true` 和 `reruns` 两列，一条用例要不要跑、失败重试几次，写用例的人自己填。执行时不是读表阶段过滤，而是在 pytest 的收集钩子里处理：

```python
for item in items:
    case = item.callspec.params.get("case", {})
    if not case.get("is_true"):
        item.add_marker(pytest.mark.skip(reason="标记为跳过的测试用例"))
    if case.get("reruns") > 0:
        item.add_marker(pytest.mark.flaky(reruns=case.get("reruns")))
```

`is_true` 为假就加 skip，`reruns` 大于 0 就加 `flaky`，重试靠的是 `pytest-rerunfailures`。之所以不在 `read_excel` 里把不执行的用例过滤掉，是因为过滤后就看不到这些用例了，报告里的跳过数和失败数也对不上。读表时全读，留给钩子标记。

## 顺序和分组

`story` 和 `order` 是之前就有的字段。1 月 23 日把分组排序写成了装饰器：

```python
def group_sort_decorator(func):
    def wrapper():
        data = func()
        grouped_data = defaultdict(list)
        for story in data:
            grouped_data[story["story"]].append(story)
        sorted_grouped_data = {
            story: sorted(item, key=itemgetter("order"))
            for story, item in grouped_data.items()
        }
        res_data = []
        for value in sorted_grouped_data.values():
            res_data.extend(value)
        return res_data
    return wrapper
```

先按 `story` 分进字典，每个组里按 `order` 排，最后按组的顺序铺平。这样同一场景的用例连在一起，依赖的数据提取（全局 `all` 里存的 token、id）不会因为中间插了别的场景被覆盖。

现在 `read_excel` 上面的 `@group_sort_decorator` 是注释掉的，排序还没启用，读出来就是表里的原顺序。要用的时候再打开，或者把分组做到别的层。这个装饰器先放着，代码不长，先把思路记下来。

## 为什么不直接用 pytest 的筛选

pytest 命令行能按 marker 筛，但表格里这两列是给写用例的人用的，很多不熟悉 pytest 的人只会填表。钩子读参数、加 marker，对写用例的人是透明的。代价是 `conftest.py` 要知道 `case` 这个参数存在，用例入口一旦换了参数名，这段就得跟着改。
