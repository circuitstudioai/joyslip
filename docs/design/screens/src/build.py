import art, json
A="../../assets/"
def svg(f): return art.art(f)
TABICON={
 'week':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="4" y="3" width="13" height="18" rx="2.5"/><path d="M7 8h7M7 12h5"/><path d="M19 7l2 1-3 12-2-.5"/></svg>',
 'shelf':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="7.5" cy="10" r="3.2"/><circle cx="16.5" cy="10" r="3.2"/><path d="M3 18h18M5 21h14"/></svg>',
 'you':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/></svg>'}
def tab(on):
    return '<div class="tab">'+''.join(f'<div class="{"on" if k==on else ""}">{TABICON[k]}<span>{n}</span></div>' for k,n in [('week','This week'),('shelf','Shelf'),('you','You')])+'</div>'
def sb(): return '<div class="sb"><span>9:41</span><span>●●● ▮</span></div>'
def frame(id,cap,inner,extra="",cls=""):
    return f'<div class="cellw" id="{id}"><div class="phone {cls}"><div class="scr">{sb()}{inner}</div>{extra}</div><div class="caption">{id.upper().replace("-"," · ",1)} — {cap}</div></div>'
def dots(i,n=3): return '<div class="dots">'+''.join(f'<i class="{"on" if k==i else ""}"></i>' for k in range(n))+'</div>'
def tile(label,fam,bg,sel=False,fg="var(--ink)"):
    return f'<div class="tile {"sel" if sel else ""}" style="background:{bg};color:{fg}">{svg(fam).replace("<svg ","<svg style=&quot;opacity:0&quot; ") if False else ""}<span>{label}</span></div>'
def tile2(label,bg,sel=False,fg="var(--ink)"): return f'<div class="tile {"sel" if sel else ""}" style="background:{bg};color:{fg}"><span>{label}</span></div>'

F=[]
# ---- Flow 1 onboarding
F.append(frame('s01','Landing (hosted web, no account)',f'''<div class="body"><div class="note" style="margin-top:6px">hi, you're welcome here.</div>
<h1 style="font-size:34px;margin:6px 0 8px">One small, joyful thing to try this week.</h1>
<p class="muted" style="margin-bottom:14px">One small hobby try a week, fitted to your time. Skip any week. Nothing to make up.</p>
<img class="img" src="{A}hero-sunday-card-table.png" style="aspect-ratio:3/2;object-fit:cover;object-position:right center;box-shadow:var(--shadow-card)"></div>
<div class="foot stack"><div class="btn p">Find my first try</div><p class="muted" style="text-align:center;font-size:13.5px">Free and open source. No account to start.</p></div>'''))
F.append(frame('s02','Q1 · Hobby tiles',f'''<div class="body">{dots(0)}<div class="note">3 steps, then your card.</div>
<h1 style="margin:4px 0 8px">What sounds even a little fun?</h1><p class="muted" style="margin-bottom:14px">Tap a few. I'll deal you one small card a week. Change your mind anytime.</p>
<div class="grid2">{tile2("Sketching","var(--marigold)",True)}{tile2("Bread &amp; baking","var(--kiln)",False,"var(--card)")}{tile2("Trail walks","var(--pine)",True,"var(--card)")}{tile2("Ukulele","var(--sand)")}{tile2("Pottery","var(--blush)")}{tile2("Birding","var(--sage)",True)}{tile2("Board games","var(--sand)")}{tile2("Surprise me","var(--marigold)")}</div>
<div class="note" style="margin-top:12px">3 picked. that's plenty.</div></div>
<div class="foot stack"><div class="btn p">Next</div><div class="btn g sm">Skip for now</div></div>'''))
F.append(frame('s03','Q2 · Breather and minutes (onboarding illustration 1)',f'''<div class="body">{dots(1)}
<img class="img" src="{A}onboarding-1-breather.png" style="aspect-ratio:4/3;height:150px;object-fit:cover;margin-bottom:10px">
<h1 style="font-size:28px;margin-bottom:10px">When do you usually get a breather?</h1>
<div><span class="chip">Early mornings</span><span class="chip">Nap time</span><span class="chip on">After bedtime</span><span class="chip">Weekends</span><span class="chip">It changes</span></div>
<h3 style="margin:8px 0 8px">How long, roughly?</h3><div class="seg"><div>20 min</div><div class="on">45 min</div><div>90 min</div></div>
<p class="muted" style="margin-top:10px;font-size:14px">Rough is fine. I'll fit the card to it.</p></div>
<div class="foot stack"><div class="row"><div class="btn sm" style="flex:.6">Back</div><div class="btn p" style="flex:1.4">Next</div></div><div class="btn g sm">Skip for now</div></div>'''))
F.append(frame('s04','Q3 · Who is around and budget (onboarding illustration 2)',f'''<div class="body">{dots(2)}
<img class="img" src="{A}onboarding-2-who-and-budget.png" style="height:130px;object-fit:cover;margin-bottom:10px">
<h1 style="font-size:27px;margin-bottom:10px">Who's around, and what's the budget?</h1>
<div class="seg" style="margin-bottom:10px"><div>Just me</div><div class="on">Me and the kids</div></div>
<p class="muted" style="font-size:14px;margin-bottom:6px">Kids' ages (age bands only, never names or photos)</p>
<div><span class="chip">0–1</span><span class="chip on">2–3</span><span class="chip">4–5</span><span class="chip">6–8</span></div>
<h3 style="margin:2px 0 8px">Budget</h3><div class="seg"><div>$0</div><div class="on">A little</div><div>Flexible</div></div></div>
<div class="foot stack"><div class="row"><div class="btn sm" style="flex:.6">Back</div><div class="btn p" style="flex:1.4">Deal me a card</div></div><div class="btn g sm">Skip for now</div></div>'''))
# ---- Flow 2 card
def cardblock(extra_note=True, season=False):
    return f'''<div class="card"><div style="height:112px;border-bottom:2px solid var(--ink);overflow:hidden">{svg("make").replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" width="100%" height="112" ')}</div>
<div style="padding:12px 16px 14px"><div><span class="chip s">45 min</span><span class="chip s">$0</span><span class="chip s">Kids welcome</span>{'<span class="chip s">Season · week 2</span>' if season else ''}</div>
<h2 style="margin:8px 0 4px">A pocket-sized sketch walk</h2>
<p style="font-size:14.5px;color:#4a3f37">You said sketching sounds fun, and this takes about 20 minutes.</p>
<p style="font-size:13.5px;margin-top:8px;font-weight:700;color:var(--pine)">Suggested: Sun 2:00 pm · <u>change</u></p>
<p style="font-size:13.5px;margin-top:6px;font-weight:700"><u>How to start</u> ›</p></div></div>'''
F.append(frame('s05','Sunday Card (hosted web home). Three equal actions',f'''<div class="body" style="padding-top:2px"><div style="display:flex;justify-content:space-between;align-items:baseline"><h3 class="muted" style="font-size:15px">Week of Dec 7</h3><span class="note" style="font-size:22px">your turn ↓</span></div>
<div style="margin-top:6px">{cardblock()}</div>
<div class="stack" style="margin-top:14px;gap:10px"><div class="btn p">I'm in</div><div class="btn">Swap it</div><div class="btn">Not this week</div></div>
<div class="note" style="text-align:center;margin-top:8px;font-size:22px">small is plenty. rest is welcome too.</div></div>{tab("week")}'''))
F.append(frame('s06','Card details sheet ("How to start")',f'''<div class="body" style="padding-top:2px"><h3 class="muted" style="font-size:15px">Week of Dec 7</h3><div style="margin-top:6px;opacity:.9">{cardblock()}</div></div>{tab("week")}''',extra=f'''<div class="scrim"></div><div class="sheet" style="top:150px;display:flex;flex-direction:column"><div class="grab"></div>
<h2 style="margin-bottom:10px">How to start</h2><h3 style="font-size:16px;margin-bottom:4px">You'll need</h3><p>• One pen or pencil<br>• Any small notebook<br>• Comfortable shoes</p>
<h3 style="font-size:16px;margin:12px 0 4px">First session</h3><p>Walk 10 minutes. Stop three times. Draw one thing each time. Wobbly is the goal.</p>
<h3 style="font-size:16px;margin:12px 0 4px">Just 10 minutes</h3><p>Sit by a window. Draw the first three things you see.</p>
<div style="margin-top:auto"><div class="btn p">Got it</div></div></div>'''))
F.append(frame('s07',"I'm in → slot and reminder sheet",f'''<div class="body" style="padding-top:2px"><h3 class="muted" style="font-size:15px">Week of Dec 7</h3><div style="margin-top:6px;opacity:.9">{cardblock()}</div></div>{tab("week")}''',extra=f'''<div class="scrim"></div><div class="sheet" style="top:230px"><div class="grab"></div>
<div class="note">nice. one small thing.</div><h2 style="margin:4px 0 12px">Booked: Sun 2:00 pm</h2>
<div style="margin-bottom:6px"><span class="chip">Sat 10:00 am</span><span class="chip on">Sun 2:00 pm</span><span class="chip">Sun 7:30 pm</span></div>
<div class="li"><span>Remind me 30 minutes before<small>One reminder, then quiet.</small></span><div class="toggle on"></div></div>
<div class="stack" style="margin-top:14px"><div class="btn p">Done</div><div class="btn">Add to calendar (.ics)</div></div></div>'''))
F.append(frame('s08','Swap limit reached (after 3 swaps)',f'''<div class="body" style="padding-top:2px"><h3 class="muted" style="font-size:15px">Week of Dec 7</h3><div style="margin-top:6px">{cardblock()}</div>
<div class="pillnote" style="margin-top:14px"><div class="note">that was the last swap for this card.</div><p style="margin-top:4px">Want to keep this one, or rest this week? Either is a fine answer.</p></div>
<div class="row" style="margin-top:12px"><div class="btn p">Keep this card</div><div class="btn">Not this week</div></div></div>{tab("week")}'''))
F.append(frame('s09','Q4 · Nudges (after first card). Onboarding illustration 3',f'''<div class="body"><div class="note" style="margin-top:4px">last bit, and it's optional.</div>
<img class="img" src="{A}onboarding-3-nudges.png" style="height:150px;object-fit:cover;margin:6px 0 10px">
<h1 style="font-size:27px;margin-bottom:6px">Want a nudge?</h1><p class="muted" style="margin-bottom:10px">A card on Sunday, a reminder before your slot, a check-in after. Then quiet.</p>
<div class="seg" style="margin-bottom:8px"><div class="on">Telegram</div><div>Just this app</div></div>
<div class="li"><span>Card day and time<small>Sunday · 6:00 pm</small></span><span class="chev">›</span></div>
<div class="li" style="border:0"><span>Quiet hours<small>9:00 pm – 8:00 am</small></span><span class="chev">›</span></div>
<p class="muted" style="font-size:13px">I only message after you say yes. You can stop any time.</p></div>
<div class="foot stack"><div class="btn p">Yes, send me a weekly card</div><div class="btn g sm">Not now</div></div>'''))
F.append(frame('s10','Connect Telegram (one-time code)',f'''<div class="body"><div class="note" style="margin-top:6px">almost there.</div><h1 style="margin:4px 0 8px">Connect Telegram</h1>
<p class="muted">Send this code to the bot in the next 15 minutes. It works once.</p>
<div class="card" style="margin:18px 0;padding:22px;text-align:center;box-shadow:var(--shadow-card)"><div class="serif" style="font-size:40px;letter-spacing:.08em">K7M4·Q2XP</div><p class="muted" style="font-size:13.5px;margin-top:6px">8 characters · valid 15 minutes</p></div>
<div class="stack"><div class="btn p">Open Telegram</div><div class="btn">Copy code</div></div>
<p class="muted" style="margin-top:14px;font-size:13.5px">Tapping Open Telegram records your yes to messages. Say /stop in the chat to end them any time.</p></div>
<div class="foot"><div class="btn g sm">Back</div></div>'''))
# ---- Flow 3 check-in
def ci_buttons(): return '<div class="stack" style="gap:10px"><div class="btn">Loved it</div><div class="btn">It was fine</div><div class="btn">Didn\'t happen</div></div>'
F.append(frame('s11','Check-in question (2 hours after the slot)',f'''<div class="body" style="padding-top:8px"><div class="note">a quick one.</div>
<h1 style="margin:6px 0 16px">How did the sketch walk go?</h1>{ci_buttons()}
<p class="muted" style="margin-top:14px;font-size:13.5px">Any answer is a good answer. You can skip this too.</p></div>{tab("week")}'''))
F.append(frame('s12','Reply · Loved it',f'''<div class="body" style="padding-top:8px"><div class="note">yay.</div><h1 style="font-size:27px;margin:4px 0 12px">Want more of this, or something different next week?</h1>
<div class="stack" style="gap:10px"><div class="btn p">More of this</div><div class="btn">Something new</div></div>
<div class="panel" style="margin-top:16px;background:var(--note-bg)"><p style="font-size:14px;font-weight:700">I'll remember: sketching outdoors worked well.</p><div class="row" style="margin-top:8px"><div class="btn sm" style="box-shadow:none">Undo</div><div class="btn sm g">Edit</div></div></div></div>{tab("week")}'''))
F.append(frame('s13','Reply · It was fine',f'''<div class="body" style="padding-top:8px"><div class="note">fine is fine.</div><h1 style="font-size:27px;margin:4px 0 12px">Keep it on the list?</h1>
<div class="stack" style="gap:10px"><div class="btn p">Keep it</div><div class="btn">Something new</div></div></div>{tab("week")}'''))
F.append(frame('s14','Reply · Didn\'t happen (rest week)',f'''<div class="body" style="padding-top:8px"><div class="note">totally fine. weeks are weeks.</div>
<h1 style="font-size:26px;margin:6px 0 8px">Nothing to make up.</h1><p style="margin-bottom:14px">I'll mark this one as a rest week. Same card next week, or a fresh one?</p>
<div class="stack" style="gap:10px"><div class="btn p">Same card</div><div class="btn">Fresh card</div><div class="btn">Pause</div></div></div>{tab("week")}'''))
# ---- Flow 4 shelf
def st(txt,bg,fg="var(--ink)"): return f'<div class="stamp" style="background:{bg};color:{fg}">{txt}</div>'
RST='<div class="stamp rest">rest</div>'
F.append(frame('s15','Shelf (no totals, no counts of rest)',f'''<div class="body"><h1 style="margin:8px 0 2px">Your shelf</h1><p class="muted" style="margin-bottom:16px">Small tries, and rests in between.</p>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">{st("sketch<br>walk","var(--marigold)")}{st("bird<br>count","var(--sage)")}{RST}{st("first<br>loaf","var(--blush)")}{st("trail<br>loop","var(--marigold)")}{RST}{st("night<br>sketch","var(--pine)","var(--card)")}{st("bird<br>count","var(--sage)")}{RST}{st("2nd<br>loaf","var(--kiln)","var(--card)")}<div class="stamp now">this<br>week</div></div>
<div class="pillnote" style="margin-top:22px"><div class="note">rest is part of it.</div><p style="margin-top:4px;font-size:14.5px">A rest week gets a stamp too. Nothing here to catch up on.</p></div></div>{tab("shelf")}'''))
F.append(frame('s16','Shelf · empty state (empty-state illustration 1)',f'''<div class="body" style="align-items:center;text-align:center;padding-top:30px"><img class="img" src="{A}empty-1-shelf.png" style="height:230px;object-fit:cover;margin-bottom:16px">
<h1 style="margin-bottom:8px">Your shelf is waiting.</h1><p class="muted">Your first stamp lands after your first try. Rest weeks get a stamp too.</p>
<div style="margin-top:20px;width:100%"><div class="btn p">See this week's card</div></div></div>{tab("shelf")}'''))
# ---- Flow 5 settings
F.append(frame('s17','You (settings home)',f'''<div class="body"><h1 style="margin:8px 0 6px">You</h1>
<div class="li"><span>Nickname<small>Optional. Stays on this device's profile.</small></span><span class="chev">Add ›</span></div>
<div class="li"><span>Nudges and reminders<small>Sunday 6:00 pm · Telegram</small></span><span class="chev">›</span></div>
<div class="li"><span>What I remember<small>3 notes</small></span><span class="chev">›</span></div>
<div class="li"><span>Pause<small>1, 2 or 4 weeks. No cards or reminders until you resume.</small></span><span class="chev">›</span></div>
<div class="li"><span>Export my data<small>A JSON file with everything stored.</small></span><span class="chev">›</span></div>
<div class="li" style="border:0"><span>Delete everything</span><span class="chev">›</span></div>
<p class="muted" style="font-size:12.5px;margin-top:auto;padding-bottom:12px">Joyslip gives no medical, therapy or developmental advice. Open source · your data stays yours.</p></div>{tab("you")}'''))
F.append(frame('s18','Nudges and reminders',f'''<div class="body"><div class="muted" style="font-weight:700;font-size:14px;margin-top:6px">‹ You</div><h1 style="font-size:27px;margin:4px 0 10px">Nudges and reminders</h1>
<h3 style="font-size:16px;margin-bottom:6px">Card day</h3><div class="row" style="gap:6px;margin-bottom:10px">{"".join(f'<div class="chip{" on" if d=="S" and i==6 else ""}" style="margin:0;justify-content:center;padding:0;min-width:0;min-height:44px">{d}</div>' for i,d in enumerate("MTWTFSS"))}</div>
<div class="li"><span>Card time<small>When the weekly card arrives</small></span><b>6:00 pm</b></div>
<div class="li"><span>Remind me 30 minutes before<small>Only if you booked a slot</small></span><div class="toggle on"></div></div>
<div class="li"><span>Check-in<small>2 hours after your slot, or Thursday 7:00 pm</small></span><b class="muted">Always one</b></div>
<div class="li"><span>Quiet hours<small>Messages wait until the morning</small></span><b>9 pm – 8 am</b></div>
<div class="li" style="border:0"><span>Channel<small>Telegram connected</small></span><span class="chev">›</span></div>
<p class="muted" style="font-size:13.5px;margin-top:6px">One card a week, one reminder, one check-in, at most one follow-up. Then quiet.</p></div>{tab("you")}'''))
F.append(frame('s19','What I remember (memory)',f'''<div class="body"><div class="muted" style="font-weight:700;font-size:14px;margin-top:6px">‹ You</div><h1 style="font-size:27px;margin:4px 0 4px">What I remember</h1><p class="muted" style="font-size:14px;margin-bottom:10px">Short notes in a plain file you can read, edit and delete.</p>
<div class="banner" style="margin-bottom:10px">Demo: please do not enter personal details.</div>
<div class="mem"><span style="flex:1">Sunday afternoons work best.</span><div class="x">×</div></div>
<div class="mem"><span style="flex:1">Prefers free or low-cost things.</span><div class="x">×</div></div>
<div class="mem"><span style="flex:1">Sketching outdoors worked well.</span><div class="x">×</div></div>
<div class="panel" style="padding:10px 14px;margin-top:4px"><span class="muted" style="font-size:15px">Add a note…</span><div class="muted" style="text-align:right;font-size:12px;font-weight:700">0 / 280</div></div></div>
<div class="toast"><span>Saved: “Sketching outdoors worked well.”</span><b>Undo</b></div>{tab("you")}'''))
F.append(frame('s20','Delete everything (confirm sheet)',f'''<div class="body"><h1 style="margin:8px 0 6px">You</h1><div class="li"><span>Nudges and reminders</span></div><div class="li"><span>What I remember</span></div></div>{tab("you")}''',extra=f'''<div class="scrim"></div><div class="sheet" style="top:320px"><div class="grab"></div>
<h2 style="margin-bottom:6px">Delete everything?</h2><p style="margin-bottom:14px">This removes your profile, cards, shelf and notes from this app. It can't be undone. Export first if you'd like a copy.</p>
<div class="stack" style="gap:10px"><div class="btn">Export first</div><div class="btn d">Delete everything</div><div class="btn g sm">Cancel</div></div></div>'''))
# ---- Empty / edge
F.append(frame('s21','Paused (empty-state illustration 2)',f'''<div class="body" style="align-items:center;text-align:center;padding-top:34px"><img class="img" src="{A}empty-2-paused.png" style="height:230px;object-fit:cover;margin-bottom:16px">
<h1 style="margin-bottom:8px">Paused. I'll be here.</h1><p class="muted">No cards, no reminders. Come back whenever you like.</p>
<div class="stack" style="margin-top:20px;width:100%"><div class="btn p">Resume</div><div class="btn">Export my data</div></div></div>{tab("week")}'''))
F.append(frame('s22','Between cards (empty-state illustration 3)',f'''<div class="body" style="align-items:center;text-align:center;padding-top:34px"><img class="img" src="{A}empty-3-between-cards.png" style="height:230px;object-fit:cover;margin-bottom:16px">
<h1 style="margin-bottom:8px">Nothing due right now.</h1><p class="muted">Your next card arrives Sunday at 6:00 pm.</p>
<div class="stack" style="margin-top:20px;width:100%"><div class="btn">See my shelf</div></div></div>{tab("week")}'''))
F.append(frame('s23','Offline page',f'''<div class="body" style="align-items:center;text-align:center;padding-top:60px"><div style="width:230px;margin-bottom:18px;border:2px solid var(--ink);border-radius:18px;overflow:hidden;box-shadow:var(--shadow-card)">{svg("calm")}</div>
<h1 style="margin-bottom:8px">You're offline.</h1><p class="muted">Your shelf is saved on this phone. Reconnect for a new card.</p>
<div style="margin-top:20px;width:100%"><div class="btn p">Try again</div></div></div>'''))
# ---- Channels
def chat_head(t='Joyslip'): return f'<div style="background:#fff;padding:8px 18px 10px;border-bottom:1px solid #c8d2da;font:700 16px Figtree;flex:none">{t} <span style="font-weight:500;color:#789;font-size:12px">bot · illustrative chat UI</span></div>'
def cardmsg(): return f'''<div class="bub" style="padding:0;overflow:hidden;max-width:310px"><div style="height:104px;overflow:hidden">{svg("make").replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" width="100%" height="104" ')}</div><div style="padding:10px 13px"><b>A pocket-sized sketch walk</b><br>45 min · $0 · Kids welcome<br>You said sketching sounds fun, and this takes about 20 minutes.<br><span style="color:var(--pine);font-weight:700">Suggested: Sun 2:00 pm</span></div></div>'''
F.append(frame('c01','Telegram · consent and first questions',f'''{chat_head()}<div class="body chat" style="gap:8px;padding:14px">
<div class="bub">I send one card a week, a reminder before your slot, and a check-in after. /stop ends it any time.</div><div class="kb"><div>Sounds good</div></div>
<div class="bub me" style="margin-top:6px">Sounds good</div>
<div class="bub">What sounds even a little fun? Tap a few.</div><div class="kb"><div>Sketching ✓</div><div>Baking</div><div>Walks ✓</div></div><div class="kb"><div>Ukulele</div><div>Birding</div><div>Surprise me</div></div><div class="kb"><div>Done</div><div>Skip</div></div></div>''',cls="chat"))
F.append(frame('c02','Telegram · Sunday Card (3 buttons ≤ 20 chars)',f'''{chat_head()}<div class="body chat" style="gap:8px;padding:14px">{cardmsg()}<div class="kb"><div>I'm in</div><div>Swap it</div><div>Not this week</div></div>
<div class="bub me" style="margin-top:6px">I'm in</div><div class="bub">Booked: Sun 2:00 pm. I'll remind you once at 1:30, then leave you alone.</div><div class="kb"><div>Add to calendar</div><div>Change slot</div></div></div>''',cls="chat"))
F.append(frame('c03','Telegram · check-in and rest-week reply',f'''{chat_head()}<div class="body chat" style="gap:8px;padding:14px"><div class="bub">How did the sketch walk go?</div><div class="kb"><div>Loved it</div><div>It was fine</div><div>Didn't happen</div></div>
<div class="bub me" style="margin-top:6px">Didn't happen</div><div class="bub">Totally fine. Weeks are weeks. Nothing to make up. I'll mark this one as a rest week. Same card next week, or a fresh one?</div><div class="kb"><div>Same card</div><div>Fresh card</div><div>Pause</div></div></div>''',cls="chat"))
SMS1="Joyslip · Sunday card\nA pocket-sized sketch walk\n45 min · $0 · kids welcome\nYou said sketching sounds fun, and this takes about 20 minutes.\nKit: a pen, any small notebook, comfy shoes.\nSuggested: Sun 2:00 pm.\nReply 1 for I'm in, 2 for Swap it, 3 for Not this week"
SMS2="How did the sketch walk go?\nReply 1 for Loved it, 2 for It was fine, 3 for Didn't happen"
SMS3="Totally fine. Weeks are weeks. Nothing to make up. I'll mark this one as a rest week. Same card next week, or a fresh one?\nReply 1 for Same card, 2 for Fresh card, 3 for Pause"
F.append(frame('c04','Plain text / SMS-style (no buttons, numbered replies)',f'''<div style="background:#fff;padding:8px 18px 10px;border-bottom:1px solid #ddd;font:700 16px Figtree;text-align:center;flex:none">Joyslip <span style="font-weight:500;color:#789;font-size:12px">plain text</span></div><div class="body sms" style="gap:8px;padding:12px 14px"><div class="bub" style="max-width:330px">{SMS1}</div><div class="bub me">1</div><div class="bub" style="max-width:330px">Booked: Sun 2:00 pm. I'll remind you once at 1:30, then leave you alone.</div><div class="bub" style="max-width:330px">{SMS2}</div><div class="bub me">3</div><div class="bub" style="max-width:330px">{SMS3}</div></div>''',cls="sms"))
open('/tmp/sms.json','w').write(json.dumps({"card":SMS1,"checkin":SMS2,"rest":SMS3}))
html='<html><head><meta charset="utf-8"><link rel="stylesheet" href="yt.css"></head><body>'+''.join(F)+'</body></html>'
open('screens.html','w').write(html)
print(len(F),'frames')
