from playwright.sync_api import sync_playwright
JS=open('/home/claude/pets/brand.js').read()
REPOS=['tisztabb-app','dohany','alkohol']
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    pg.set_content("<html><body><script>"+JS+"</script></body></html>")
    def svg(expr): return pg.evaluate(expr).replace('rx="116"','rx="0"')
    def shot(path,w,html,transparent=False):
        q=b.new_page(viewport={'width':w,'height':w});q.set_content(f"<html><body style='margin:0;background:transparent'>{html}</body></html>");q.screenshot(path=path,omit_background=transparent);q.close()
    for i,r in enumerate(REPOS):
        a=pg.evaluate(f"APPS[{i}]");A=f'/home/claude/{r}/assets/'
        full=svg(f"icon(APPS[{i}],1024)");fg=svg(f"icon(APPS[{i}],718)")
        bg=f"linear-gradient(180deg,{a['top']} 0,{a['sky']} 49%,{a['land']} 51%,{a['land']} 68%,{a['land2']} 70%)"
        shot(A+'icon-only.png',1024,f"<div style='width:1024px;height:1024px'>{full}</div>")
        shot(A+'icon-foreground.png',1024,f"<div style='width:1024px;height:1024px;display:grid;place-items:center;background:{bg}'>{fg}</div>")
        shot(A+'icon-background.png',1024,f"<div style='width:1024px;height:1024px;background:{bg}'></div>")
        rounded=pg.evaluate(f"icon(APPS[{i}],860)")
        for n in ['splash.png','splash-dark.png']:
            shot(A+n,2732,f"<div style='width:2732px;height:2732px;display:grid;place-items:center;background:{a['land2']}'>{rounded}</div>")
        print(r,'ok')
    W='/home/claude/clearer-days/img/'
    for i,nm in enumerate(['weed','smoke','alcohol']):
        shot(W+nm+'.png',256,pg.evaluate(f"icon(APPS[{i}],256)"),True)
    shot(W+'logo.png',512,pg.evaluate("logo(512)"),True)
    shot(W+'favicon.png',64,pg.evaluate("logo(64)"),True)
    shot('/tmp/fgcheck.png',1024,f"<div style='width:1024px;height:1024px;position:relative'><img src='file:///home/claude/dohany/assets/icon-foreground.png'><div style='position:absolute;inset:171px;border:4px solid red;border-radius:50%'></div></div>")
