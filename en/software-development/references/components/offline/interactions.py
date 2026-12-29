"""Run after build.ps1. Chrome headless with isolated local fixtures, no account or real upload."""
from pathlib import Path
import json,sys,traceback
from playwright.sync_api import sync_playwright, expect
lab=Path(__file__).resolve().parent
expect.set_options(timeout=2600)
checks=[]
def run(width,mobile):
    context=browser.new_context(viewport={'width':width,'height':800},is_mobile=mobile,has_touch=mobile,
                      reduced_motion='reduce' if mobile else 'no-preference',locale='en-US')
    page=context.new_page()
    errors=[]
    page.set_default_timeout(3000)
    page.on('pageerror',lambda e:errors.append(str(e)[:220]))
    page.on('console',lambda m:errors.append(m.text[:240]) if m.type=='error' else None)
    def route(r):
        if r.request.url.startswith('http://localhost/') and r.request.url.split('/')[-1] in ('index.html','bundle.js','bundle.css'):
            r.fulfill(path=lab/r.request.url.split('/')[-1])
        else: r.abort()
    page.route('**/*',route)
    page.goto('http://localhost/index.html')
    def button(n):return page.get_by_role('button',name=n,exact=True)
    def activate(l):
        if mobile:l.tap()
        else:l.press('Enter')
    def check(k): checks.append([width,k]);print(width,k,flush=True)
    def fits():
        assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'overflow'
    try:
        expect(button('Search actions')).to_be_visible()
        fits()
        page.screenshot(path=lab/f'view-{width}.png',full_page=True)
        if mobile: activate(button('Search actions'))
        else: page.keyboard.press('Control+k')
        search=page.get_by_placeholder('Type an action')
        expect(search).to_be_focused()
        search.fill('Unmatched query')
        expect(page.get_by_text('No matches')).to_be_visible()
        search.fill('daily report')
        page.keyboard.press('Enter')
        expect(page.locator('#res')).to_have_text('Download daily report')
        button('Search actions').focus()
        page.keyboard.press('Meta+k')
        expect(search).to_be_focused()
        page.keyboard.press('Escape')
        expect(button('Search actions')).to_be_focused()
        check('cmdk')
        activate(button('Save'))
        expect(button('Save')).to_be_disabled()
        expect(page.get_by_text('Saved',exact=True)).to_be_visible()
        activate(button('Simulate failure'));activate(button('Save'))
        expect(page.get_by_text('Save failed',exact=True)).to_be_visible()
        expect(button('Save')).to_be_enabled()
        check('sonner')
        activate(button('About this metric'))
        pop=page.get_by_role('dialog',name='Reporting period')
        expect(pop).to_be_visible()
        expect(button('Got it')).to_be_focused()
        box=pop.bounding_box()
        assert box['x']>=0 and box['x']+box['width']<=width
        page.keyboard.press('Escape')
        expect(pop).not_to_be_visible();expect(button('About this metric')).to_be_focused()
        check('floating')
        activate(button('Increase'))
        expect(page.locator('#metric')).to_match_aria_snapshot(r'''
          - text: /1\s*2\s*,\s*3\s*4\s*5\s*events/
          - button "Increase"
          - button "Clear"
        ''')
        activate(button('Clear'))
        expect(page.get_by_text('No data')).to_be_visible()
        check('number-flow')
        expect(button('Previous')).to_be_disabled()
        activate(button('Next'));expect(page.get_by_text('2 / 3')).to_be_visible()
        activate(button('Next'));expect(button('Next')).to_be_disabled()
        activate(button('Previous'));expect(page.get_by_text('2 / 3')).to_be_visible()
        if mobile:
            viewport=page.get_by_role('region',name='Gallery').locator('div').first
            viewport.scroll_into_view_if_needed()
            rect=viewport.bounding_box()
            cdp=context.new_cdp_session(page)
            def finger(action,portion):
                cdp.send('Input.dispatchTouchEvent',dict(type=action,touchPoints=[] if portion is None else
                    [dict(x=rect['x']+portion*rect['width'],y=rect['y']+rect['height']/2)]))
            finger('touchStart',.82)
            for x in (.78,.68,.53,.41,.30,.16):
                finger('touchMove',x)
                page.wait_for_timeout(20)
            finger('touchEnd',None)
            expect(page.get_by_text('3 / 3')).to_be_visible()
            cdp.detach()
        check('embla')
        table=page.get_by_role('table',name='Station volume')
        head=table.locator('th button')
        activate(head)
        expect(table.locator('tbody td')).to_have_text(['8','32','127'])
        activate(head)
        expect(table.locator('tbody td')).to_have_text(['127','32','8'])
        check('table')
        def date(n):return page.locator('[data-day="2026-01-'+n+'"] button')
        expect(date('02')).to_be_disabled()
        activate(date('03'));expect(button('Apply range')).to_be_disabled()
        if mobile: activate(date('04'))
        else:
            page.keyboard.press('ArrowRight');expect(date('04')).to_be_focused()
            page.keyboard.press('Enter')
        expect(button('Apply range')).to_be_enabled()
        activate(button('Clear dates'));expect(button('Apply range')).to_be_disabled()
        check('daypicker')
        first=page.locator('ol[aria-label="Task order"] li button:first-child').first
        expect(first).to_have_text('Metering')
        if not mobile:
            handle=button('Drag Metering')
            def drag(end):
                handle.focus();page.keyboard.press('Space');page.wait_for_timeout(180)
                page.keyboard.press('ArrowDown');page.wait_for_timeout(350)
                page.keyboard.press(end);page.wait_for_timeout(400)
            drag('Escape');expect(first).to_have_text('Metering')
            drag('Space')
        else:
            handle=button('Drag Metering')
            handle.evaluate("el => el.scrollIntoView({block:'center'})")
            start=handle.bounding_box()
            target=button('Drag Review').bounding_box()
            cdp=context.new_cdp_session(page)
            def drag_touch(action,progress=None):
                cdp.send('Input.dispatchTouchEvent',dict(type=action,touchPoints=[] if progress is None else
                    [dict(x=start['x']+start['width']/2,y=start['y']+start['height']/2+progress*(target['y']-start['y']))]))
            drag_touch('touchStart',0)
            page.wait_for_timeout(350)
            for pos in (.13,.26,.50,.75,.90,1.0):
                drag_touch('touchMove',pos)
                page.wait_for_timeout(50)
            drag_touch('touchEnd')
            cdp.detach()
            expect(first).to_have_text('Review')
            activate(button('Move up Metering'))
            expect(first).to_have_text('Metering')
            activate(button('Move down Metering'))
        expect(first).to_have_text('Review')
        activate(button('Move up Metering'));expect(first).to_have_text('Metering')
        check('dnd')
        chooser=button('Choose PNG files')
        with page.expect_file_chooser() as fc:activate(chooser)
        fc.value.set_files([{'name':'sample.png','mimeType':'image/png','buffer':b'x'}, {'name':'sample.txt','mimeType':'text/plain','buffer':b'y'}])
        expect(page.get_by_text('Selected: 1',exact=False)).to_be_visible()
        expect(page.get_by_text('sample.txt rejected',exact=False)).to_be_visible()
        page.locator('input[type=file]').set_input_files({'name':'big.png','mimeType':'image/png','buffer':b'a'*(2*1024**2+1)})
        expect(page.get_by_text('file-too-large',exact=False)).to_be_visible()
        check('dropzone')
        otp=page.get_by_label('Six-digit code')
        otp.focus()
        otp.press('Control+k')
        expect(search).not_to_be_visible()
        otp.press_sequentially('a')
        expect(otp).to_have_value('')
        otp.evaluate("""el=>{const clip=new DataTransfer();clip.setData('text/plain','012-345');el.dispatchEvent(new ClipboardEvent('paste',{clipboardData:clip,bubbles:true,cancelable:true}))}""")
        expect(otp).to_have_value('012345')
        otp.press('Backspace');expect(button('Verify')).to_be_disabled()
        otp.press_sequentially('6')
        activate(button('Verify'));expect(page.locator('#res')).to_have_text('Submitted')
        check('otp')
        fits()
        assert not errors,errors
    except Exception:
        print('browser errors',errors[:3])
        page.screenshot(path=lab/f'failure-{width}.png',full_page=True)
        raise
    finally:context.close()
with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome',headless=True)
    print('Chrome',browser.version)
    for width,mobile in [(1280,False),(360,True)]:run(width,mobile)
    browser.close()
(lab/'results.json').write_text(json.dumps(checks,indent=2))
print('PASS',len(checks))
