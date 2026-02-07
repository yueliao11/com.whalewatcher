from PIL import Image, ImageDraw, ImageFont
import os

# Configuration
OUTPUT_DIR = "submission_assets"
if not os.path.exists(OUTPUT_DIR):
    os.makedirs(OUTPUT_DIR)

# Colors
BG = (10, 14, 26)        # #0a0e1a
PRIMARY = (0, 242, 255)   # #00f2ff
SECONDARY = (30, 41, 59)  # #1e293b
CARD = (17, 24, 39)       # #111827
TEXT = (240, 242, 245)    # #f0f2f5
MUTED = (148, 163, 184)   # #94a3b8

FONT_PATH = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"

def get_font(size):
    try:
        return ImageFont.truetype(FONT_PATH, size)
    except:
        return ImageFont.load_default()

def draw_status_bar(draw, width):
    font = get_font(30)
    draw.text((60, 30), "9:41", font=font, fill=TEXT)
    # Simple icons placeholders
    draw.rectangle([width - 150, 35, width - 110, 60], outline=TEXT, width=2) # Battery
    draw.line([width - 200, 60, width - 180, 40], fill=TEXT, width=3) # Wifi
    draw.line([width - 190, 60, width - 170, 45], fill=TEXT, width=3)

def generate_splash():
    img = Image.new("RGB", (1080, 1920), color=BG)
    draw = ImageDraw.Draw(img)
    
    # Logo
    font_logo = get_font(120)
    w, h = 1080, 1920
    draw.text((w/2, h/2 - 100), "WHALE", font=font_logo, fill=PRIMARY, anchor="mm")
    
    font_sub = get_font(40)
    draw.text((w/2, h/2 + 20), "HUNT THE ALPHA", font=font_sub, fill=MUTED, anchor="mm")
    
    # Radar circle
    draw.ellipse([w/2 - 300, h/2 - 400, w/2 + 300, h/2 + 200], outline=(0, 242, 255, 50), width=2)
    
    img.save(os.path.join(OUTPUT_DIR, "1_splash.png"))

def generate_discovery():
    img = Image.new("RGB", (1080, 1920), color=BG)
    draw = ImageDraw.Draw(img)
    draw_status_bar(draw, 1080)
    
    # Header
    draw.text((60, 150), "WHALE", font=get_font(80), fill=TEXT)
    draw.text((60, 240), "RADAR ACTIVE", font=get_font(30), fill=PRIMARY)
    
    # Stats Widget
    draw.rounded_rectangle([60, 320, 1020, 500], radius=40, fill=SECONDARY)
    draw.text((100, 360), "SOLANA TVL", font=get_font(25), fill=MUTED)
    draw.text((100, 400), "$4.28B", font=get_font(50), fill=TEXT)
    
    draw.text((750, 360), "24H FLOW", font=get_font(25), fill=MUTED)
    draw.text((750, 400), "+12.4%", font=get_font(50), fill=(16, 185, 129)) # Emerald
    
    # Tabs
    tabs = ["ALPHA", "RANKING", "WINNERS", "SOCIAL"]
    for i, tab in enumerate(tabs):
        x = 60 + i * 250
        if i == 0:
            draw.rounded_rectangle([x, 550, x + 230, 630], radius=20, fill=(0, 242, 255, 40))
            draw.text((x + 115, 590), tab, font=get_font(30), fill=PRIMARY, anchor="mm")
        else:
            draw.text((x + 115, 590), tab, font=get_font(30), fill=MUTED, anchor="mm")
            
    # List Cards
    tokens = [
        {"name": "BONK", "price": "$0.000024", "change": "+15.2%", "risk": "LOW"},
        {"name": "WIF", "price": "$2.45", "change": "+8.7%", "risk": "MEDIUM"},
        {"name": "POPCAT", "price": "$1.12", "change": "+32.1%", "risk": "HIGH"}
    ]
    
    for i, token in enumerate(tokens):
        y = 700 + i * 280
        draw.rounded_rectangle([60, y, 1020, y + 250], radius=30, fill=CARD, outline=SECONDARY, width=2)
        draw.text((100, y + 40), token["name"], font=get_font(50), fill=TEXT)
        draw.text((100, y + 110), token["price"], font=get_font(30), fill=MUTED)
        
        draw.text((980, y + 40), token["change"], font=get_font(40), fill=PRIMARY, anchor="rm")
        
        # Risk Badge
        risk_color = (16, 185, 129) if token["risk"] == "LOW" else (245, 158, 11) if token["risk"] == "MEDIUM" else (239, 68, 68)
        draw.rounded_rectangle([100, y + 170, 300, y + 220], radius=10, fill=risk_color)
        draw.text((200, y + 195), f"RISK: {token['risk']}", font=get_font(20), fill=(255,255,255), anchor="mm")

    img.save(os.path.join(OUTPUT_DIR, "2_discovery.png"))

def generate_settings():
    img = Image.new("RGB", (1080, 1920), color=BG)
    draw = ImageDraw.Draw(img)
    draw_status_bar(draw, 1080)
    w = 1080
    
    draw.text((w/2, 150), "CONTROL CENTER", font=get_font(60), fill=TEXT, anchor="mt")
    
    # Sections
    sections = ["INTELLIGENCE ENGINE", "MOMENTUM LOGIC", "EXTERNAL UPLINKS"]
    for i, sec in enumerate(sections):
        y = 250 + i * 500
        draw.text((80, y), sec, font=get_font(35), fill=PRIMARY)
        draw.rounded_rectangle([60, y + 60, 1020, y + 400], radius=40, fill=CARD, outline=SECONDARY, width=2)
        
        # Input placeholders
        draw.text((100, y + 100), "PROVIDER: DEEPSEEK", font=get_font(30), fill=TEXT)
        draw.rectangle([100, y + 150, 980, y + 152], fill=SECONDARY)
        
        draw.text((100, y + 220), "MODEL: DEEPSEEK-CHAT", font=get_font(30), fill=TEXT)
        draw.rectangle([100, y + 270, 980, y + 272], fill=SECONDARY)
        
    # Button
    draw.rounded_rectangle([100, 1750, 980, 1880], radius=40, fill=PRIMARY)
    draw.text((540, 1815), "DEPLOY CHANGES", font=get_font(45), fill=BG, anchor="mm")

    img.save(os.path.join(OUTPUT_DIR, "3_settings.png"))

def generate_feature():
    img = Image.new("RGB", (1024, 500), color=BG)
    draw = ImageDraw.Draw(img)
    
    # Abstract background
    for i in range(10):
        draw.line([0, i*50, 1024, i*60], fill=(0, 242, 255, 20), width=1)
        draw.line([i*100, 0, i*120, 500], fill=(0, 242, 255, 20), width=1)
    
    font_logo = get_font(100)
    draw.text((512, 200), "WHALE WATCHER", font=font_logo, fill=PRIMARY, anchor="mm")
    
    font_tag = get_font(40)
    draw.text((512, 300), "Real-time Whale Tracker", font=font_tag, fill=TEXT, anchor="mm")
    
    draw.rounded_rectangle([412, 380, 612, 440], radius=20, outline=PRIMARY, width=3)
    draw.text((512, 410), "dApp Store", font=get_font(25), fill=PRIMARY, anchor="mm")

    img.save(os.path.join(OUTPUT_DIR, "feature_graphic.png"))

if __name__ == "__main__":
    generate_splash()
    generate_discovery()
    generate_settings()
    generate_feature()
    print("All assets generated in submission_assets/")
