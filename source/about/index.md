---
title: 关于
date: 2026-12-26 00:00:00
type: about
description: 软件测试工程师 JunAn：四年 Web、App、小程序测试经验，做接口自动化、UI 自动化和测试工具开发。
---

<style>
#article-container .about-page { color: var(--theme-color, #1f2937); }
#article-container .about-page h2 { font-size: 1.22rem; margin: 2.2rem 0 0.9rem; padding: 0; border: 0; }
#article-container .about-hero { display: flex; gap: 24px; align-items: center; padding: 26px 28px; margin: 8px 0; border-radius: 18px; background: linear-gradient(135deg, var(--theme-bg2-color, #f4f5f7), var(--theme-bg-color, #fff)); border: 1px solid var(--body-color-5, rgba(0,0,0,.06)); }
#article-container .about-avatar { width: 88px; height: 88px; flex: 0 0 88px; border-radius: 50%; object-fit: cover; border: 3px solid var(--theme-bg-color, #fff); box-shadow: 0 4px 14px rgba(15, 23, 42, .1); }
#article-container .about-eyebrow { margin: 0 0 6px; padding: 0; font-size: 13px; letter-spacing: .08em; color: var(--primary, #2563eb); font-weight: 600; }
#article-container .about-page .about-name { margin: 0 0 8px; padding: 0; border: 0; font-size: 1.55rem; }
#article-container .about-lead { margin: 0 0 14px; font-size: 15px; line-height: 1.85; color: var(--body-color, #4b5563); }
#article-container .about-links { display: flex; flex-wrap: wrap; gap: 8px; }
#article-container .about-links a { display: inline-flex; align-items: center; padding: 4px 12px; border-radius: 999px; background: var(--theme-bg2-color, #f4f5f7); border: 1px solid var(--body-color-5, rgba(0,0,0,.06)); font-size: 13px; color: var(--theme-color, #1f2937); text-decoration: none; transition: border-color .2s, color .2s; }
#article-container .about-links a:hover { color: var(--primary, #2563eb); border-color: var(--primary, #2563eb); text-decoration: none; }
#article-container .about-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px; }
#article-container .about-card { display: flex; flex-direction: column; padding: 18px 20px; border-radius: 14px; background: var(--theme-bg2-color, #f4f5f7); border: 1px solid var(--body-color-5, rgba(0,0,0,.06)); }
#article-container .about-card h3 { margin: 0 0 8px; font-size: 1.02rem; color: var(--theme-color, #1f2937); }
#article-container .about-card p { margin: 0 0 12px; font-size: 14px; line-height: 1.8; color: var(--body-color, #4b5563); }
#article-container .about-card-link { margin-top: auto; font-size: 13px; color: var(--primary, #2563eb); text-decoration: none; word-break: break-all; }
#article-container .about-skills { border-top: 1px solid var(--body-color-5, rgba(0,0,0,.06)); }
#article-container .about-skill { display: grid; grid-template-columns: 110px 1fr; gap: 14px; padding: 10px 2px; border-bottom: 1px solid var(--body-color-5, rgba(0,0,0,.06)); font-size: 14px; line-height: 1.7; }
#article-container .about-skill-label { font-weight: 600; color: var(--theme-color, #1f2937); }
#article-container .about-skill-value { color: var(--body-color, #4b5563); }
#article-container .about-repos { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; }
#article-container .about-repo { display: block; padding: 14px 16px; border-radius: 12px; border: 1px solid var(--body-color-5, rgba(0,0,0,.06)); text-decoration: none; transition: border-color .2s, transform .2s; }
#article-container .about-repo:hover { border-color: var(--primary, #2563eb); transform: translateY(-1px); text-decoration: none; }
#article-container .about-repo strong { display: block; margin-bottom: 4px; font-size: 14px; color: var(--theme-color, #1f2937); }
#article-container .about-repo span { display: block; font-size: 13px; line-height: 1.7; color: var(--body-color, #4b5563); }
#article-container .about-page .about-note { margin: 0 0 1em; font-size: 14.5px; line-height: 1.9; color: var(--body-color, #4b5563); }
@media (max-width: 640px) {
  #article-container .about-hero { flex-direction: column; align-items: flex-start; padding: 20px; }
  #article-container .about-avatar { width: 72px; height: 72px; flex-basis: 72px; }
  #article-container .about-page .about-name { font-size: 1.35rem; }
  #article-container .about-skill { grid-template-columns: 1fr; gap: 2px; }
}
</style>

<div class="about-page">
<section class="about-hero">
<img class="about-avatar" src="/images/avatar.png" alt="JunAn">
<div>
<p class="about-eyebrow">软件测试工程师 · 4 年经验</p>
<h2 class="about-name">你好，我是 JunAn</h2>
<p class="about-lead">做过 Web、App 和小程序，从功能测试、接口联调做到接口自动化、UI 自动化和测试工具开发。平时最愿意花时间做的，是把每周都要手动做一遍的操作做成工具。</p>
<div class="about-links">
<a href="https://github.com/junan-testing" target="_blank" rel="noopener">GitHub</a>
<a href="https://gitee.com/lyh53" target="_blank" rel="noopener">Gitee</a>
<a href="mailto:liuyuhao_test@163.com">邮箱</a>
</div>
</div>
</section>

<section>
<h2>在做什么</h2>
<div class="about-grid">
<div class="about-card">
<h3>UI探针 UiProbe</h3>
<p>跑在 Android 手机本地的 UI 自动化辅助工具。一开始只是想看控件方便些，后来录制、回放、流程编排、定时执行、变量管理和导出 Python 代码都做了进去。功能写得快，费时间的是稳定性：滚动合并、重复点击去重、系统窗口过滤、旧流程的定位降级。这些处理掉，导出的脚本才有人愿意用。</p>
<a class="about-card-link" href="https://github.com/junan-testing/uiprobe" target="_blank" rel="noopener">github.com/junan-testing/uiprobe →</a>
</div>
<div class="about-card">
<h3>自动化框架</h3>
<p>把 Appium 的 Page Object 框架重写了一遍：定位器做成多候选加兜底，失败时留下截图和页面结构，录屏改成失败才转 GIF。平台上维护着几百个接口自动化脚本，核心流程接进 Jenkins 之后，回归从三天缩到半小时左右。压测时看 Grafana 和数据库指标，参与处理过连接池和慢 SQL 的问题。</p>
<a class="about-card-link" href="https://github.com/junan-testing/appium-po-framework" target="_blank" rel="noopener">github.com/junan-testing/appium-po-framework →</a>
</div>
<div class="about-card">
<h3>AI 和测试</h3>
<p>接下来想认真试的方向：用 AI 生成和维护测试用例、分析失败日志、辅助定位元素、把需求文档转成检查清单。能不能落地还说不好，过程会记在博客里。</p>
</div>
</div>
</section>

<section>
<h2>技术栈</h2>
<div class="about-skills">
<div class="about-skill"><span class="about-skill-label">语言</span><span class="about-skill-value">Python 为主，Java、Kotlin 用来写 Android 工具</span></div>
<div class="about-skill"><span class="about-skill-label">接口自动化</span><span class="about-skill-value">requests、pytest、Allure、Jenkins、Docker</span></div>
<div class="about-skill"><span class="about-skill-label">UI 自动化</span><span class="about-skill-value">Appium、Selenium、Android 无障碍服务</span></div>
<div class="about-skill"><span class="about-skill-label">性能与排查</span><span class="about-skill-value">JMeter、Grafana、慢 SQL、连接池</span></div>
<div class="about-skill"><span class="about-skill-label">正在探索</span><span class="about-skill-value">大模型在用例生成、日志分析、元素定位上的用法</span></div>
</div>
</section>

<section>
<h2>开源项目</h2>
<div class="about-repos">
<a class="about-repo" href="https://github.com/junan-testing/uiprobe" target="_blank" rel="noopener"><strong>UI探针 UiProbe</strong><span>Android 本地 UI 自动化辅助工具：控件探查、录制回放、编排、定时任务、变量管理，录制默认 resource-id 优先。</span></a>
<a class="about-repo" href="https://github.com/junan-testing/appium-po-framework" target="_blank" rel="noopener"><strong>Appium PO Framework</strong><span>pytest + Appium 的 Page Object 移动端 UI 自动化框架。</span></a>
<a class="about-repo" href="https://github.com/junan-testing/kdt-excel-pytest" target="_blank" rel="noopener"><strong>kdt-excel-pytest</strong><span>Excel 关键字驱动的接口自动化框架：requests + pytest + Allure + Jenkins + Docker。</span></a>
<a class="about-repo" href="https://github.com/junan-testing/kdt-ui-auto-framework" target="_blank" rel="noopener"><strong>kdt-ui-auto-framework</strong><span>关键字驱动的 Web UI 自动化框架。</span></a>
<a class="about-repo" href="https://github.com/junan-testing/ihrm-api-test-framework" target="_blank" rel="noopener"><strong>ihrm-api-test-framework</strong><span>接口自动化练习：Python + unittest + requests。</span></a>
<a class="about-repo" href="https://github.com/junan-testing/dubbo-api-test" target="_blank" rel="noopener"><strong>dubbo-api-test</strong><span>Dubbo 接口测试练习：DubboClient 调用与服务封装。</span></a>
</div>
</section>

<section>
<h2>这个博客写什么</h2>
<p class="about-note">问题解决完很快就忘，过几个月再遇到又得重新查。所以把过程记下来：当时怎么想、试了什么、最后为什么这样定。少写「是什么、有什么用」的入门内容，多写做法背后的取舍，以及后来又哪里出了问题。现在写得比较多的是接口测试、UI 自动化、测试工具开发和工程化实践。</p>
</section>

<section>
<h2>联系</h2>
<div class="about-links">
<a href="mailto:liuyuhao_test@163.com">liuyuhao_test@163.com</a>
<a href="https://github.com/junan-testing" target="_blank" rel="noopener">GitHub</a>
<a href="https://github.com/junan-testing/junan-testing.github.io" target="_blank" rel="noopener">博客仓库</a>
</div>
<p class="about-note" style="margin-top:12px">文章有问题或建议，欢迎提 Issue。</p>
</section>
</div>
