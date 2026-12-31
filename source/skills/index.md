---
title: 测试技能库
date: 2026-12-31 08:00:00
description: JunAn 自己整理和在用的测试 Skills 应用，按套装收录：测试全流程提效 Skills 等，点开文件夹查看每个 Skill，GitHub 和 Gitee 双仓开源。
---

我自己整理和在用的测试 Skills 应用，按套装收录。每套点开看介绍、安装方法和每个 Skill。

<style>
.skill-card{border:1px solid rgba(128,128,128,.35);border-radius:12px;padding:16px 18px;margin:18px 0}
.skill-card h3{margin:0 0 6px}
.skill-card .meta{opacity:.65;font-size:.9em}
.skill-tree{border:1px solid rgba(128,128,128,.35);border-radius:10px;overflow:hidden;margin:14px 0}
.skill-tree details{border-top:1px solid rgba(128,128,128,.25)}
.skill-tree details:first-child{border-top:none}
.skill-tree summary{cursor:pointer;padding:10px 14px;background:rgba(128,128,128,.08);font-weight:600;list-style:none}
.skill-tree summary::-webkit-details-marker{display:none}
.skill-tree .sub{padding:8px 14px 4px 30px;font-weight:600;opacity:.85}
.skill-tree .item{padding:7px 14px 7px 46px;border-top:1px solid rgba(128,128,128,.15);font-size:.95em}
.skill-tree .desc{opacity:.7;font-size:.9em;margin-top:2px}
.skill-tree .cnt{opacity:.6;font-weight:400;font-size:.85em}
.skill-tree .loading{padding:14px;opacity:.7}
</style>

<div class="skill-card">

### 测试全流程提效 Skills

<span class="meta"><span id="tfs-count">…</span> 个 Skill · MIT · GitHub / Gitee 双仓</span>

覆盖需求、用例、接口、接口自动化、UI 自动化、性能、执行与缺陷、知识库。每个 Skill 写清什么时候用、给什么输入、出什么结果，智能体读描述自己匹配，也可以点名让它用哪个。随便用、随便改、商用也行，保留版权声明就行。装之前先看目录挑用得上的，别一股脑全装，装得越多智能体越容易匹配错。

```bash
git clone https://github.com/junan-testing/test-flow-skills.git
cd test-flow-skills
python3 tools/install.py --list
```

- GitHub：[junan-testing/test-flow-skills](https://github.com/junan-testing/test-flow-skills)
- Gitee 镜像：[junan-testing/test-flow-skills](https://gitee.com/junan-testing/test-flow-skills)

点文件夹展开，点 Skill 名字查看它的 `SKILL.md` 全文。目录实时从仓库拉取，仓库更新这里自动跟着变。

<div class="skill-tree" id="tfs-tree"><div class="loading">正在从仓库拉取最新目录…</div></div>

</div>

<script>
(function(){
  var tree=document.getElementById('tfs-tree');
  if(!tree||tree.dataset.done)return; tree.dataset.done='1';
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  fetch('https://raw.githubusercontent.com/junan-testing/test-flow-skills/main/CATALOG.md')
  .then(function(r){if(!r.ok)throw new Error(r.status);return r.text();})
  .then(function(md){
    var cats=[],cur=null,sub=null,total=0;
    md.split('\n').forEach(function(l){
      if(l.indexOf('## ')===0){cur={name:l.slice(3).trim(),subs:[]};cats.push(cur);sub=null;}
      else if(l.indexOf('### ')===0&&cur){sub={name:l.slice(4).trim(),items:[]};cur.subs.push(sub);}
      else if(l.indexOf('| [')===0&&sub){
        var m=l.match(/^\| \[([^\]]+)\]\(([^)]+)\) \| ([^|]+) \|/);
        if(m){sub.items.push([m[1],m[2],m[3].trim()]);total++;}
      }
    });
    if(!total)throw new Error('empty');
    var html='';
    cats.forEach(function(c){
      var n=0;c.subs.forEach(function(s){n+=s.items.length;});
      var folder=c.name.split('·').pop().trim();
      html+='<details><summary>📁 '+esc(folder)+' <span class="cnt">'+n+' 个</span></summary>';
      c.subs.forEach(function(s){
        html+='<div class="sub">📁 '+esc(s.name)+'</div>';
        s.items.forEach(function(it){
          var url='https://github.com/junan-testing/test-flow-skills/blob/main/'+it[1].split('/').map(encodeURIComponent).join('/');
          html+='<div class="item">📄 <a href="'+url+'" target="_blank" rel="noopener">'+esc(it[0])+'</a><div class="desc">'+esc(it[2])+'</div></div>';
        });
      });
      html+='</details>';
    });
    tree.innerHTML=html;
    var c=document.getElementById('tfs-count'); if(c)c.textContent=total;
  })
  .catch(function(){
    tree.innerHTML='<div class="loading">目录拉取失败，可能是网络连不上 GitHub。直接去仓库看：<a href="https://github.com/junan-testing/test-flow-skills/blob/main/CATALOG.md" target="_blank" rel="noopener">CATALOG 目录</a>（Gitee 镜像也有）。</div>';
    var c=document.getElementById('tfs-count'); if(c)c.textContent='79';
  });
})();
</script>
