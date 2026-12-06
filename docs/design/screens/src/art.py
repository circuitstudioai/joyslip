INK="#2A2420";PAPER="#F6EFE2";KILN="#A8432D";PINE="#2E5E4E";MAR="#E9B44C";SAGE="#BFD3B6";BLUSH="#F2C9B8";SAND="#E4D8C3";CLAY="#C8553D"
def sh(path_or_shape,dx=5,dy=5):
    return f'<g transform="translate({dx} {dy})" fill="{INK}" stroke="{INK}" stroke-width="3" stroke-linejoin="round">{path_or_shape}</g>'
def o(shape,fill):
    return f'<g fill="{fill}" stroke="{INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">{shape}</g>'
def obj(shape,fill): return sh(shape)+o(shape,fill)
def wrap(bg,inner): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img"><rect width="320" height="180" fill="{bg}"/>{inner}</svg>'
def art(fam):
    if fam=="make":
        nb='<rect x="70" y="40" width="130" height="110" rx="12"/>'
        sp='<path d="M100 95c10-25 40-25 40 0s-30 30-30 5 25-18 28-6" fill="none"/>'
        pen='<path d="M170 140l70-80 14 12-70 80-22 8z"/>'
        return wrap(MAR,obj(nb,PAPER)+f'<g stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round">{sp}</g>'+obj(pen,PINE)+o('<path d="M164 152l8-20 14 12z"/>',BLUSH))
    if fam=="move":
        return wrap(SAGE,obj('<circle cx="240" cy="55" r="26"/>',MAR)+obj('<path d="M60 150V80c0-50 200-50 200 0v70" fill="none"/>',"none")+obj('<rect x="48" y="130" width="26" height="36" rx="8"/>',KILN)+obj('<rect x="246" y="130" width="26" height="36" rx="8"/>',KILN))
    if fam=="outdoors":
        return wrap(MAR,obj('<circle cx="250" cy="52" r="28"/>',PAPER)+obj('<path d="M0 140Q60 80 130 120T250 110T320 100V180H0Z"/>',PINE)+obj('<path d="M50 90l30-48 30 48z"/>',KILN)+f'<path d="M120 178c10-25 50-18 60-40s30-20 50-24" fill="none" stroke="{PAPER}" stroke-width="7" stroke-linecap="round"/>')
    if fam=="music":
        return wrap(BLUSH,obj('<ellipse cx="120" cy="115" rx="52" ry="42"/>',KILN)+obj('<rect x="150" y="30" width="130" height="18" rx="6" transform="rotate(24 150 40)"/>',PINE)+obj('<circle cx="120" cy="115" r="14"/>',INK)+obj('<ellipse cx="260" cy="130" rx="14" ry="10"/>',MAR)+f'<path d="M272 128V70" stroke="{INK}" stroke-width="4"/>')
    if fam=="brain":
        pz='<path d="M90 50h50a14 14 0 1 1 28 0h30v40a14 14 0 1 1 0 28v40H90v-40a14 14 0 1 0 0-28z"/>'
        return wrap(SAND,obj(pz,SAGE)+obj('<circle cx="240" cy="140" r="20"/>',MAR))
    if fam=="calm":
        cup='<path d="M90 80h110v40a55 55 0 0 1-110 0z"/>'
        return wrap(SAGE,obj(cup,PAPER)+obj('<path d="M200 90h26a22 22 0 0 1 0 44h-30" fill="none"/>',"none")+f'<path d="M120 70c-14-18 14-24 0-42M155 70c-14-18 14-24 0-42" fill="none" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>'+obj('<path d="M250 140c30-10 36-48 6-62-6 30-30 38-6 62z"/>',PINE))
    if fam=="social":
        return wrap(BLUSH,obj('<path d="M50 40h130a16 16 0 0 1 16 16v50a16 16 0 0 1-16 16h-70l-30 26v-26H50a16 16 0 0 1-16-16V56a16 16 0 0 1 16-16z"/>',PAPER)+obj('<path d="M140 90h130a16 16 0 0 1 16 16v40a16 16 0 0 1-16 16h-14v24l-30-24h-86a16 16 0 0 1-16-16v-40a16 16 0 0 1 16-16z"/>',MAR))
    if fam=="play":
        return wrap(MAR,obj('<rect x="80" y="50" width="90" height="90" rx="16"/>',PAPER)+obj('<rect x="170" y="80" width="80" height="80" rx="16" transform="rotate(14 210 120)"/>',KILN)+''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="{INK}"/>' for x,y in [(105,75),(145,115),(125,95),(105,115),(145,75)]))
FAMS=["make","move","outdoors","music","brain","calm","social","play"]
if __name__=="__main__":
    from pathlib import Path
    out = Path(__file__).resolve().parent.parent.parent / "assets" / "family-art"
    out.mkdir(parents=True, exist_ok=True)
    for f in FAMS:
        (out / f"{f}.svg").write_text(art(f))
    print("ok")
