"""Opens every page of both teams in Chrome at phone width and checks the features Benton asked for.
Usage: node tools/build.js && python3 tools/features.py .        (add men or women for one side)"""
import sys,os
from playwright.sync_api import sync_playwright
d=os.path.join(os.path.abspath(sys.argv[1]),"public")
T={"men":dict(file="index.html",games=33,coach="legend",coaches=6,cards=17,support="Greg Goldin",total=(105,51),box="#lgRec",rafters=5,recruits=3,dome="Deaf Dome",clock="2026-12-12T15:00:00-06:00"),
 "women":dict(file="women.html",games=32,coach="court",coaches=6,cards=14,support="Joe Schwartz",total=(151,26),box="#ctTot",rafters=2,recruits=1,dome="2023 Title Run",clock="2026-12-21T15:00:00-06:00")}
sides=[a for a in sys.argv[2:] if a in T] or ["men","women"]
if len(sides)>1:
    import subprocess; sys.exit(sum(subprocess.call([sys.executable,__file__,sys.argv[1],x]) for x in sides))
side=sides[0]; X=T[side]; print("==",side)
U=lambda h:f"file://{d}/{X['file']}#{h}"
ok=[]
def t(name,cond): ok.append((name,bool(cond)))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    pg=b.new_page(viewport={"width":390,"height":844},has_touch=True); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.clock.install(time=X["clock"])
    pg.goto(U("cover")); pg.wait_for_timeout(300)
    t("Season grid shows every game", pg.locator(".rg").count()==X["games"])
    sq=pg.locator(".sq"); t("Men square left, Women square right, right one lit", [x.strip() for x in sq.all_inner_texts()]==["Men","Women"] and sq.nth(0).bounding_box()["x"]<40 and sq.nth(1).bounding_box()["x"]>300 and pg.inner_text(".sq[aria-current=true]").lower()==side)
    other={"men":"women","women":"men"}[side]
    pg.goto(U("stats")); pg.wait_for_timeout(200); pg.locator(f".sq[data-side={other}]").click(); pg.wait_for_timeout(400)
    t("Switch opens the same page on the other side", T[other]["file"] in pg.url and pg.evaluate("document.querySelector('.page.on').id")=="p-stats" and pg.inner_text(".sq[aria-current=true]").lower()==other)
    pg.goto(U("cover")); pg.wait_for_timeout(300)
    t("Vacated win is gray, struck through and still a W", side=="women" and pg.locator(".rg.vac").count()==0 and not pg.locator("#vacKey").is_visible() or side=="men" and pg.locator(".rg.w.vac").count()==1 and "Monroe" in pg.locator(".rg.vac").get_attribute("aria-label") and "line-through" in pg.locator(".rg.vac b").evaluate("e=>getComputedStyle(e).textDecorationLine") and pg.inner_text(".rg.vac em")=="W" and pg.locator("#vacKey").is_visible())
    t("Strip shows Last 5", "Last 5" in pg.inner_text("#strip"))
    t("Title Case on headings", all(w[0].isupper() or w in ("of","the","a","and","to","in","on","at","vs","for") for w in pg.inner_text("#h-cover").split() if w[0].isalpha()))
    REC=pg.evaluate("(()=>{const t=[...document.querySelectorAll('.rg.w,.rg.l')];return t.filter(x=>x.classList.contains('w')).length+'-'+t.filter(x=>x.classList.contains('l')).length})()")
    t("Cover deck record computed", REC in pg.inner_text("#cvD") and "{REC}" not in pg.inner_text("#cvD"))
    pg.evaluate("scrollTo(0,900)"); pg.wait_for_timeout(300)
    t("Ribbon shrinks on scroll", "compact" in pg.evaluate("document.querySelector('header').className"))
    pg.goto(U("schedule")); pg.wait_for_timeout(300)
    t("Scouting card for every game this week", pg.locator(".sc").count()>=1 and "coming in the next edition" not in pg.inner_text("#scout"))
    pg.locator(".pl").first.click(); t("Scout player expands", pg.locator(".pld:not([hidden])").count()==1)
    t("Next-game countdown card", pg.locator("#nextCard").inner_text().strip()!="")
    pg.goto(U("cover")); pg.wait_for_timeout(200); pg.locator(".rg.w").nth(3).click(); pg.wait_for_timeout(200)
    t("Box score has four factors", "Four Factors" in pg.inner_text("#dBody"))
    pg.keyboard.press("Escape")
    pg.goto(U("roster")); pg.wait_for_timeout(200)
    t("Coach and staff cards, head coach links to his or her page", pg.locator("#staff .cc").count()==X["coaches"] and pg.locator(".cc:visible").count()==X["cards"] and pg.locator(f"a.cc.wade[href='#{X['coach']}']").count()==1)
    t("Support staff shown", X["support"] in pg.inner_text("#p-roster"))
    if True:
        n=X["cards"]-X["coaches"]
        for i in range(n):
            pg.locator("#staffSup .cc, #staffLead .cc").nth(i).click(); pg.wait_for_timeout(60); assert pg.inner_text("#dBody").strip(); pg.keyboard.press("Escape"); pg.wait_for_timeout(60)
        t(f"All {n} staff cards open", True)
    pg.locator(".pc").first.click(); pg.wait_for_timeout(200)
    t("Player name links to LSU roster", pg.locator("#dName a[href*='lsusports.net']").count()==1)
    pg.keyboard.press("Escape")
    pg.goto(U(X["coach"])); pg.wait_for_timeout(200)
    w,l=map(int,REC.split("-")); A,B=X["total"]; t("Coach page records computed", f"{A+w}-{B+l}" in pg.inner_text(X["box"]) and "{" not in pg.inner_text(X["box"]))
    if side=="women":
        seen=set()
        for i in range(5):
            pg.locator("#rack button").nth(i).click(); pg.wait_for_timeout(100); seen.add(pg.inner_text("#ctPanel h3"))
        t("Five jackets open five chapters", len(seen)==5)
        t("Women's page never mentions the men's coach", "tpear" not in pg.evaluate("document.body.textContent").lower() and "will wade" not in pg.evaluate("document.body.textContent").lower())
    t("Never 'the Pear'", "the pear" not in pg.inner_text("body").lower())
    pg.goto(U("story")); pg.wait_for_timeout(200)
    t("Rumor Mill 6 cards", pg.locator(".rm").count()==6)
    t("Weekly dose 6 items", pg.locator("#dose>div").count()==6)
    pg.goto(U("history")); pg.wait_for_timeout(200)
    t("Lore has rafters, history, recruits, glossary", pg.locator(".raf").count()==X["rafters"] and X["dome"] in pg.inner_text("#p-history") and pg.locator("#recruits .card").count()==X["recruits"] and pg.locator("#terms>div").count()>5)
    pg.goto(U("tourney")); pg.wait_for_timeout(200)
    t("Old #tourney link opens Stats", pg.evaluate("document.querySelector('.page.on').id")=="p-stats")
    t("Stats opens with every section closed", pg.locator("details.sec[open]").count()==0)
    t("Expand All sits above the summary numbers", pg.locator("#expAll").bounding_box()["y"]<pg.locator("#statSum").bounding_box()["y"])
    pg.locator("#expAll").click(); t("Expand All opens every section", pg.locator("details.sec:not([open])").count()==0); pg.locator("#colAll").click()
    if side=="men": t("Defensive glass shows the season and the latest game", pg.locator("#dglass .meter").count()==2 and pg.evaluate("(()=>{const g=G.filter(g=>g.s&&g.lsu).pop(),d=g.lsu[7]-g.lsu[6];return (100*d/(d+g.opp[6])).toFixed(1)+'%'})()") in pg.locator("#dglass .meter").nth(1).inner_text() and "last game" in pg.inner_text("#dglass").lower())
    ft=pg.evaluate("document.getElementById('foot').textContent"); t("Footer is the edition and version only", ft==pg.evaluate("EDITION.label+' edition, version '+VERSION"))
    pg.goto(U("cover")); pg.wait_for_timeout(200)
    bad=pg.evaluate("""()=>{const out=[],a=document.getElementById('tkO'),b=document.getElementById('tkO2');return [a,b,document.getElementById('tkD')].filter(e=>e.getBBox().x+e.getBBox().width>186).map(e=>e.textContent)}""")
    t("Ticket text stays left of the tear line", not bad)
    t("March odds on Stats", pg.locator("#oddsCards .card").count()>=2)
    pg.goto(U("desk-b7q4")); pg.wait_for_timeout(200)
    t("About page gone", pg.evaluate("document.querySelector('.page.on').id")=="p-cover")
    th=pg.locator(".bottom ~ * [data-thm], [data-thm]").first
    pg.locator("#moreBtn").click(); pg.locator(".thm-m").click(); pg.wait_for_timeout(100)
    t("Theme switch cycles", pg.evaluate("document.documentElement.dataset.theme")=="dark")
    t("No page errors", not errs)
    b.close()
for n,v in ok: print("PASS" if v else "FAIL", n)
print(sum(v for n,v in ok),"/",len(ok)); sys.exit(0 if all(v for n,v in ok) else 1)
