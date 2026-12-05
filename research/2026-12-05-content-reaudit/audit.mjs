// Run after a strict production build. This inventories HTML; it does not verify external game facts.
import fs from 'node:fs/promises';
import {load} from 'cheerio';
import YAML from 'yaml';
const directory='research/2026-12-05-content-reaudit';
const topics={
 'banner-rules':'90/80、24票/30次、50/250/450分开；中日概率不混用。',
 'cloud-gaming':'国服600/15/600和移动云端条件独立，不推广至日服。',
 combat:'修正No.42/86位置范围；地区套装110/7%与120/8%分列。',
 download:'国服商店1.0.2/3.9GB、日服历史包体、11月27日公告归因已修。',
 'getting-started':'修正12月3日活动未来式；保留当前目标与领取状态核对。',
 'global-release':'共享日本发行摘要更新，SEA与未来英文版分开；新地区来源仍为旧核对日期。',
 home:'派工三类与照料三用途分开，不采用无条件日均、倍率或工具坐标。',
 'kibo-guide':'No.196名称、地图、录像和卡片文本分别限定；概率、完整图标与连续录像仍缺。',
 launch:'原始开服与实时维护分开；共享日本发行摘要已同步。',
 platforms:'国服商店入口改正式下载；地区与跨端、渠道边界保留。',
 'recharge-return':'分段返还算术与两个365日未混用；不当现金退款。',
 'redeem-codes':'AZPR1126原公告期限为2027年；时区/奖励未另列且未实测。',
 requirements:'120/55与韩国160/85分列；国服新版与日服旧快照日期已修。',
 reroll:'同一主角不能重复占队位，原账号绑定与自选节点说明保留。',
 resources:'活动12/3–17改公告日程；周期商店与周本、礼包与免费礼分开。',
 support:'11月27日优化明确历史归因；客服按地区、重启按对象，未承诺恢复或回复时限。',
};
const guides=[];
for(const l of ['zh-hans','ja','en'])for(const f of await fs.readdir('src/content/guides/'+l)){
 const file='src/content/guides/'+l+'/'+f;const raw=await fs.readFile(file,'utf8'),data=YAML.parse(raw.split('---')[1]);guides.push({file,data});
}
const files=(await fs.readdir('dist',{recursive:true})).filter(f=>f.endsWith('.html')).sort();
const records=[];const checks=[];const check=(route,name,pass)=>checks.push({route,name,passed:!!pass});
for(const file of files){
 const route='/'+file.replace(/index\.html$/,'');const $=load(await fs.readFile('dist/'+file,'utf8'));
 const article=$('article[data-content-id]');const noindex=$('meta[name=robots]').attr('content')?.includes('noindex')??false;
 const guide=guides.find(g=>g.data.locale===route.split('/')[1]&&g.data.contentId===article.attr('data-content-id'));
 const kind=guide?'攻略':/\/(characters|kibo)\/[^/]+\//.test(route)?'实用详情':/\/(characters|kibo)\/$/.test(route)?'资料目录':/about|privacy|editorial-policy|contact/.test(route)?'信任／联系':'导航／其他';
 const title=$('title').text();const h1=$('h1').text();
 const ids=$('[id]').map((_,el)=>$(el).attr('id')).get();
 check(route,'one descriptive H1',$('h1').length===1&&h1.trim().length>0);
 check(route,'document title present',title.trim().length>0);
 check(route,'unique anchors',new Set(ids).size===ids.length);
 check(route,'ads disabled',$('body').attr('data-ads-enabled')==='false'&&$('ins.adsbygoogle,script[src*="googlesyndication"]').length===0);
 check(route,'no placeholder text in main',!/(?:TODO|TBD|Lorem ipsum|待填写)/i.test($('main').text()));
 const paragraphs=guide?article.find('.prose').text():$('main').text();
 records.push({route,kind,title,h1,indexable:!noindex,bodyCharacters:paragraphs.replace(/\s+/g,' ').trim().length,headings:$('main h2,main h3').map((_,el)=>$(el).text()).get(),externalUrls:[...new Set($('main a[href^="https://"]').map((_,el)=>$(el).attr('href')).get())],reviewScope:guide?'全量结构检查；主题正文与三语关键数字／边界复核，非三语逐字母语审校':kind==='实用详情'?'全量结构检查；已有中日实用详情范围、前置与名称边界复核':'全量结构与页面用途复核；不按攻略字数要求填充',finding:guide?topics[guide.data.contentId]:kind==='实用详情'?'取得与用途证据分层；不声称完整培养表或官方英文客户端名。':kind==='资料目录'?'官网展示标记为日期快照，资料卡与实用详情范围区分。':kind==='信任／联系'?'非官方、编辑／隐私与反馈用途明确；未新增资历或自动提交。':'按导航／搜索／错误页用途判断；搜索和404保留noindex。'});
}
for(const l of ['zh-hans','ja','en']){
 const resources=load(await fs.readFile(`dist/${l}/guides/resources/index.html`,'utf8'));
 const resourceId=({'zh-hans':'日服预告12月3日キボ偵察隊',ja:'日本予告12月3日開始のキボ偵察隊',en:'japan-preview-kibo-scout-event-on-december-3'})[l];
 check(`/${l}/guides/resources/`,'old event anchor retained',resources(`[id="${resourceId}"]`).length===1);
 for(const topic of ['download','support']){
  const $=load(await fs.readFile(`dist/${l}/guides/${topic}/index.html`,'utf8'));
  const id=({'zh-hans':'国服首次下载专项优化仍在进行',ja:'中国本土の初回dl最適化は進行中',en:'china-download-optimization-is-still-in-progress'})[l];
  check(`/${l}/guides/${topic}/`,'old optimization anchor retained',$(`[id="${id}"]`).length===1);
 }
 const req=load(await fs.readFile(`dist/${l}/guides/requirements/index.html`,'utf8'));
 check(`/${l}/guides/requirements/`,'new China version visible',req('main').text().includes('1.0.2'));
 check(`/${l}/guides/requirements/`,'dated Japan metadata visible',/11月24日|November 24/.test(req('main').text()));
 const combat=load(await fs.readFile(`dist/${l}/systems/combat/index.html`,'utf8'));
 check(`/${l}/systems/combat/`,'route reference synchronized',combat(`.prose a[href="/${l}/systems/kibo/#wind-kibo-locations"]`).length>0);
}
const sources=JSON.parse(await fs.readFile('src/data/sources.json','utf8'));const claims=JSON.parse(await fs.readFile('src/data/claims.json','utf8'));
const report={date:'2026-12-05',scope:'strict-production-build, structure and documented content review, not full external-source revalidation',counts:{html:records.length,indexable:records.filter(x=>x.indexable).length,guides:guides.length,sources:sources.length,claims:claims.length},passed:checks.every(c=>c.passed),checks,records};
await fs.writeFile(directory+'/page-audit.json',JSON.stringify(report,null,2)+'\n');
await fs.writeFile(directory+'/PAGES.md','# 逐页复审矩阵\n\n由audit.mjs记录严格正式产物；每页检查结构与用途，重点正文按主题复核。不表示每页外部原文全部重核。字符数仅描述规模，不作为薄内容硬门槛。\n\n| 路径 | 类型 | 可索引 | 内容检查与结论 |\n| --- | --- | --- | --- |\n'+records.map(p=>`| ${p.route} | ${p.kind} | ${p.indexable?'是':'否'} | ${p.finding} |`).join('\n')+'\n');
console.log(JSON.stringify({counts:report.counts,passed:report.passed,checks:checks.length,failed:checks.filter(c=>!c.passed)},null,2));if(!report.passed)process.exitCode=1;
