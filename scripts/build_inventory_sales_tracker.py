from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

wb = Workbook()

ROSE = 'B86E60'
HEADER_FILL = PatternFill('solid', start_color=ROSE)
HEADER_FONT = Font(bold=True, color='FFFFFF', name='Arial')
TITLE_FONT = Font(bold=True, size=14, color='1A0D0A', name='Arial')
SUB_FONT = Font(italic=True, size=10, color='555555', name='Arial')
BODY_FONT = Font(name='Arial')
INPUT_FONT = Font(name='Arial', color='0000FF')
FORMULA_FONT = Font(name='Arial', color='000000')
FLAG_FILL = PatternFill('solid', start_color='FFF2CC')
GIFT_FILL = PatternFill('solid', start_color='F2E6EE')
thin = Side(style='thin', color='CCCCCC')
BORDER = Border(left=thin, right=thin, top=thin, bottom=thin)

def style_header(ws, row, col_count):
    for c in range(1, col_count + 1):
        cell = ws.cell(row=row, column=c)
        cell.fill = HEADER_FILL
        cell.font = HEADER_FONT
        cell.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)
        cell.border = BORDER

def autosize(ws, widths):
    for i, w in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(i)].width = w

# =========================================================
# SHEET 1: INVENTORY & COST TRACKING
# =========================================================
ws1 = wb.active
ws1.title = "Inventory & Cost Tracking"

ws1['A1'] = "LAVATERA — INVENTORY & COST TRACKING"
ws1['A1'].font = TITLE_FONT
ws1['A2'] = "Packaging switched to poly mailers. Option A = bare 40% margin floor. Option B = 44% target, buffered to protect the 40% floor after keychain/candle gift cost is absorbed."
ws1['A2'].font = SUB_FONT

# Packaging cost reference block
ws1['A4'] = "PACKAGING COST REFERENCE (per unit, includes mailer + card + sticker)"
ws1['A4'].font = Font(bold=True, name='Arial', size=11)
ref_headers = ["Tier", "Mailer Cost", "Card Cost", "Sticker Cost", "Total Packaging Cost"]
for i, h in enumerate(ref_headers, start=1):
    ws1.cell(row=5, column=i, value=h)
style_header(ws1, 5, 5)
ref_rows = [
    ("Pouch (small mailer, single item)", 209, 70, 68),
    ("Medium (grouped small items)", 251, 70, 68),
    ("Bag (large mailer, replaces drawstring bag)", 311, 70, 68),
]
r = 6
for name, mailer, card, sticker in ref_rows:
    ws1.cell(row=r, column=1, value=name).font = BODY_FONT
    ws1.cell(row=r, column=2, value=mailer).font = INPUT_FONT
    ws1.cell(row=r, column=3, value=card).font = INPUT_FONT
    ws1.cell(row=r, column=4, value=sticker).font = INPUT_FONT
    ws1.cell(row=r, column=5, value=f"=B{r}+C{r}+D{r}").font = FORMULA_FONT
    for c in range(1, 6):
        ws1.cell(row=r, column=c).border = BORDER
    r += 1

# Gift cost reference block
ws1['A10'] = "GIFT COST REFERENCE (order-level, not baked into unit price)"
ws1['A10'].font = Font(bold=True, name='Arial', size=11)
ws1['A11'] = "Sticker: every order, ~68 NGN (already included in packaging cost above)"
ws1['A11'].font = SUB_FONT
ws1['A12'] = "Keychain: orders NGN 7,000–19,999, cost 175 NGN"
ws1['A12'].font = SUB_FONT
ws1['A13'] = "Candle: orders NGN 20,000+, cost 737 NGN, replaces keychain"
ws1['A13'].font = SUB_FONT

# Main inventory table
start_row = 16
ws1.cell(row=start_row - 1, column=1, value="ITEM-LEVEL COST AND PRICING").font = Font(bold=True, name='Arial', size=11)

headers = ["Item", "Packaging Tier", "Qty", "Item Cost Total (NGN)", "Shipping Cost Total (NGN)",
           "Cost + Shipping Total (NGN)", "Landed Cost per Unit (NGN)", "Packaging Cost per Unit (NGN)",
           "Total Cost per Unit (NGN)", "Retail Price — Option A, 40% (NGN)", "Retail Price — Option B, 44% buffered (NGN)",
           "Margin % at Option A", "Margin % at Option B", "Notes"]
for i, h in enumerate(headers, start=1):
    ws1.cell(row=start_row, column=i, value=h)
style_header(ws1, start_row, len(headers))

# data rows: item, tier, qty, item_cost_total, shipping_total, packaging_tier_ref_row, retail_A, retail_B, note
# tier_ref_row: 6=pouch,7=medium,8=bag ; None for gift/pending/informal items
data = [
 ("Blue and pink stickers (gift supply, batch 1)", None, 52, 1336, 2095, None, None, "GIFT SUPPLY — not a retail SKU. Landed 66/unit."),
 ("Vintage claw clip (generic)", 6, 10, 14700, 748, 3200, 3400, "Priced above named clip designs in same pouch tier, see flag."),
 ("Butterfly keychain (gift supply)", None, 100, 9017, 8392, None, None, "GIFT SUPPLY — used on orders NGN 7,000-19,999. Landed 175/unit."),
 ("Pink sticker (gift supply, batch 2)", None, 50, 1350, 2095, None, None, "GIFT SUPPLY — not a retail SKU. Landed 69/unit."),
 ("Pink bottle", 8, 2, 2508, 5049, 7000, 7600, ""),
 ("Pink cup", 8, 2, 3696, 5049, 8000, 8600, ""),
 ("Smaller vintage scarf", 8, 20, 18034, 21932, 4100, 4400, ""),
 ("Larger vintage scarf", 8, 8, 9040, 10911, 4900, 5300, ""),
 ("Phone suction cup", 6, 24, 2868, 3669, 1100, 1200, "21 of 24 arrived."),
 ("Sunset lamp", None, 3, 6323, 8370, None, None, "INFORMAL / IN-PERSON SALE ONLY — not a Shopify SKU. No standard packaging tier."),
 ("Wave dots red claw clip", 6, 5, 1752, 2071, 1900, 2000, ""),
 ("Ankola Red Bow claw clip", 6, 5, 1021, 2071, 1600, 1700, ""),
 ("Small scissors berry claw clip", 6, 5, 1648, 2071, 1800, 1900, ""),
 ("Bow gold label pink claw clip", 6, 5, 2275, 2071, 2000, 2200, ""),
 ("Glossy wavy cherry red claw clip", 6, 5, 1596, 2071, 1800, 1900, ""),
 ("Glossy wavy leopard print claw clip", 6, 5, 1596, 2071, 1800, 1900, ""),
 ("Blue flower phone charm", 6, 2, 1993, 1347, 3400, 3600, ""),
 ("Pink phone charm", 6, 2, 985, 1347, 2500, 2700, ""),
 ("Red phone charm", 6, 2, 895, 1347, 2400, 2600, ""),
 ("White butterfly phone charm", 6, 2, 1095, 1347, 2600, 2800, ""),
 ("White flower phone charm", 6, "PENDING", 1025, "PENDING", None, None, "Stock never arrived. Still being chased with Skyjet. Excluded from pricing."),
 ("Lilac Candy phone charm", 6, 2, 1256, 4542, 5400, 5800, "Priced like a mid-scarf while sitting in a small pouch, see flag."),
 ("Hello Kitty phone charm", 6, 2, 1480, 4542, 5600, 6000, "Priced like a mid-scarf while sitting in a small pouch, see flag."),
 ("Cute phone charm", 6, "PENDING", 1480, "PENDING", None, None, "Stock never arrived. Still being chased with Skyjet. Excluded from pricing."),
 ("Scented tea candle (peach blossom)", 6, 30, 10032, 12053, 1800, 1900, "Dual purpose: sellable SKU and Tier candle gift, shared stock."),
]

tier_names = {6: "Pouch", 7: "Medium", 8: "Bag"}
r = start_row + 1
for item, tier_ref, qty, item_cost, ship_cost, retail_a, retail_b, note in data:
    ws1.cell(row=r, column=1, value=item).font = BODY_FONT
    tier_label = tier_names.get(tier_ref, "N/A — gift supply / informal / pending")
    ws1.cell(row=r, column=2, value=tier_label).font = BODY_FONT
    ws1.cell(row=r, column=3, value=qty).font = INPUT_FONT

    if isinstance(item_cost, (int, float)):
        ws1.cell(row=r, column=4, value=item_cost).font = INPUT_FONT
    else:
        ws1.cell(row=r, column=4, value=item_cost).font = BODY_FONT

    if isinstance(ship_cost, (int, float)):
        ws1.cell(row=r, column=5, value=ship_cost).font = INPUT_FONT
    else:
        ws1.cell(row=r, column=5, value=ship_cost).font = BODY_FONT

    if isinstance(item_cost, (int, float)) and isinstance(ship_cost, (int, float)):
        ws1.cell(row=r, column=6, value=f"=D{r}+E{r}").font = FORMULA_FONT
        if isinstance(qty, (int, float)) and qty > 0:
            ws1.cell(row=r, column=7, value=f"=F{r}/C{r}").font = FORMULA_FONT
            ws1.cell(row=r, column=7).number_format = '#,##0'
        else:
            ws1.cell(row=r, column=7, value="")
    else:
        ws1.cell(row=r, column=6, value="")
        ws1.cell(row=r, column=7, value="")

    landed_known = isinstance(item_cost, (int, float)) and isinstance(ship_cost, (int, float)) and isinstance(qty, (int, float)) and qty > 0
    if tier_ref and landed_known:
        ws1.cell(row=r, column=8, value=f"=E{tier_ref}").font = FORMULA_FONT
        ws1.cell(row=r, column=9, value=f"=G{r}+H{r}").font = FORMULA_FONT
    elif tier_ref and not landed_known:
        ws1.cell(row=r, column=8, value=f"=E{tier_ref}").font = FORMULA_FONT
        ws1.cell(row=r, column=9, value="PENDING")
    else:
        ws1.cell(row=r, column=8, value="")
        ws1.cell(row=r, column=9, value="")

    if retail_a is not None:
        ws1.cell(row=r, column=10, value=retail_a).font = INPUT_FONT
        ws1.cell(row=r, column=11, value=retail_b).font = INPUT_FONT
        ws1.cell(row=r, column=12, value=f"=(J{r}-I{r})/J{r}").font = FORMULA_FONT
        ws1.cell(row=r, column=12).number_format = '0.0%'
        ws1.cell(row=r, column=13, value=f"=(K{r}-I{r})/K{r}").font = FORMULA_FONT
        ws1.cell(row=r, column=13).number_format = '0.0%'
    else:
        ws1.cell(row=r, column=10, value="N/A")
        ws1.cell(row=r, column=11, value="N/A")
        ws1.cell(row=r, column=12, value="")
        ws1.cell(row=r, column=13, value="")

    ws1.cell(row=r, column=14, value=note).font = SUB_FONT

    is_flag = "flag" in note.lower() or "PENDING" in str(item_cost) or "PENDING" in str(ship_cost) or "INFORMAL" in note or "GIFT SUPPLY" in note
    for c in range(1, 15):
        cell = ws1.cell(row=r, column=c)
        cell.border = BORDER
        if "GIFT SUPPLY" in note:
            cell.fill = GIFT_FILL
        elif is_flag:
            cell.fill = FLAG_FILL
    r += 1

autosize(ws1, [34, 10, 8, 15, 15, 16, 15, 15, 14, 16, 18, 12, 12, 42])
ws1.freeze_panes = f"A{start_row+1}"

# =========================================================
# SHEET 2: SALES TRACKER
# =========================================================
ws2 = wb.create_sheet("Sales Tracker")
ws2['A1'] = "LAVATERA — SALES TRACKER"
ws2['A1'].font = TITLE_FONT
ws2['A2'] = "Log one row per order. Gift eligibility and cost calculate automatically from the order subtotal. Enter COGS per order manually based on the items sold (pull unit cost from the Inventory sheet)."
ws2['A2'].font = SUB_FONT

ws2['A4'] = "GIFT RULE ASSUMPTIONS"
ws2['A4'].font = Font(bold=True, name='Arial', size=11)
assum_headers = ["Rule", "Value"]
for i, h in enumerate(assum_headers, start=1):
    ws2.cell(row=5, column=i, value=h)
style_header(ws2, 5, 2)
assum_rows = [
    ("Keychain threshold (NGN)", 7000),
    ("Candle threshold (NGN)", 20000),
    ("Keychain cost (NGN)", 175),
    ("Candle cost (NGN)", 737),
]
r = 6
for name, val in assum_rows:
    ws2.cell(row=r, column=1, value=name).font = BODY_FONT
    ws2.cell(row=r, column=2, value=val).font = INPUT_FONT
    for c in range(1, 3):
        ws2.cell(row=r, column=c).border = BORDER
    r += 1
# store cell refs for formulas
KEYCHAIN_THRESH = "$B$6"
CANDLE_THRESH = "$B$7"
KEYCHAIN_COST = "$B$8"
CANDLE_COST = "$B$9"

table_start = 12
ws2.cell(row=table_start - 1, column=1, value="ORDER LOG").font = Font(bold=True, name='Arial', size=11)
headers2 = ["Date", "Order ID", "Items Purchased", "Order Subtotal (NGN)", "COGS — Item + Packaging (NGN)",
            "Gift Triggered", "Gift Cost (NGN)", "Shipping Charged to Customer (NGN)",
            "Total Revenue (NGN)", "Total Cost (NGN)", "Net Profit (NGN)", "Net Margin %"]
for i, h in enumerate(headers2, start=1):
    ws2.cell(row=table_start, column=i, value=h)
style_header(ws2, table_start, len(headers2))

# a handful of blank input rows with live formulas ready to go
n_blank_rows = 30
for i in range(n_blank_rows):
    r = table_start + 1 + i
    ws2.cell(row=r, column=1, value="").font = INPUT_FONT
    ws2.cell(row=r, column=2, value="").font = INPUT_FONT
    ws2.cell(row=r, column=3, value="").font = INPUT_FONT
    ws2.cell(row=r, column=4, value="").font = INPUT_FONT
    ws2.cell(row=r, column=5, value="").font = INPUT_FONT
    ws2.cell(row=r, column=6, value=(
        f'=IF(D{r}="","",IF(D{r}>={CANDLE_THRESH},"Candle",IF(D{r}>={KEYCHAIN_THRESH},"Keychain","None")))'
    )).font = FORMULA_FONT
    ws2.cell(row=r, column=7, value=(
        f'=IF(D{r}="","",IF(D{r}>={CANDLE_THRESH},{CANDLE_COST},IF(D{r}>={KEYCHAIN_THRESH},{KEYCHAIN_COST},0)))'
    )).font = FORMULA_FONT
    ws2.cell(row=r, column=8, value="").font = INPUT_FONT
    ws2.cell(row=r, column=9, value=f'=IF(D{r}="","",D{r}+H{r})').font = FORMULA_FONT
    ws2.cell(row=r, column=10, value=f'=IF(D{r}="","",E{r}+G{r})').font = FORMULA_FONT
    ws2.cell(row=r, column=11, value=f'=IF(D{r}="","",I{r}-J{r})').font = FORMULA_FONT
    ws2.cell(row=r, column=11).number_format = '#,##0'
    ws2.cell(row=r, column=12, value=f'=IF(D{r}="","",IF(I{r}=0,"",K{r}/I{r}))').font = FORMULA_FONT
    ws2.cell(row=r, column=12).number_format = '0.0%'
    for c in range(1, 13):
        ws2.cell(row=r, column=c).border = BORDER

# summary block below
sum_row = table_start + n_blank_rows + 3
ws2.cell(row=sum_row, column=1, value="SUMMARY").font = Font(bold=True, name='Arial', size=11)
first_data = table_start + 1
last_data = table_start + n_blank_rows
ws2.cell(row=sum_row+1, column=1, value="Total Orders Logged").font = BODY_FONT
ws2.cell(row=sum_row+1, column=2, value=f'=COUNT(D{first_data}:D{last_data})').font = FORMULA_FONT
ws2.cell(row=sum_row+2, column=1, value="Total Revenue (NGN)").font = BODY_FONT
ws2.cell(row=sum_row+2, column=2, value=f'=SUM(I{first_data}:I{last_data})').font = FORMULA_FONT
ws2.cell(row=sum_row+2, column=2).number_format = '#,##0'
ws2.cell(row=sum_row+3, column=1, value="Total Net Profit (NGN)").font = BODY_FONT
ws2.cell(row=sum_row+3, column=2, value=f'=SUM(K{first_data}:K{last_data})').font = FORMULA_FONT
ws2.cell(row=sum_row+3, column=2).number_format = '#,##0'
ws2.cell(row=sum_row+4, column=1, value="Blended Net Margin %").font = BODY_FONT
ws2.cell(row=sum_row+4, column=2, value=f'=IF(B{sum_row+2}=0,"",B{sum_row+3}/B{sum_row+2})').font = FORMULA_FONT
ws2.cell(row=sum_row+4, column=2).number_format = '0.0%'
ws2.cell(row=sum_row+5, column=1, value="Orders That Triggered a Keychain").font = BODY_FONT
ws2.cell(row=sum_row+5, column=2, value=f'=COUNTIF(F{first_data}:F{last_data},"Keychain")').font = FORMULA_FONT
ws2.cell(row=sum_row+6, column=1, value="Orders That Triggered a Candle").font = BODY_FONT
ws2.cell(row=sum_row+6, column=2, value=f'=COUNTIF(F{first_data}:F{last_data},"Candle")').font = FORMULA_FONT

autosize(ws2, [13, 12, 34, 18, 22, 14, 12, 20, 16, 14, 14, 12])
ws2.freeze_panes = f"A{table_start+1}"

# =========================================================
# SHEET 3: OPEN FLAGS (carried over, updated)
# =========================================================
ws3 = wb.create_sheet("Open Flags")
ws3['A1'] = "OPEN ITEMS — NOT YET RESOLVED"
ws3['A1'].font = TITLE_FONT
notes = [
 "1. Vintage claw clip (generic, N1,545 landed) prices at N3,200-3,400 in the same pouch tier as named clips priced N1,600-2,200. Still a merchandising inconsistency, not fixed by the packaging switch.",
 "2. Lilac Candy (N5,400-5,800) and Hello Kitty (N5,600-6,000) phone charms still price like scarves while sitting in a small poly mailer next to charms priced N2,400-3,600.",
 "3. White flower charm and Cute phone charm: stock never arrived. Still being chased with Skyjet. Excluded from pricing until resolved.",
 "4. Sunset lamp: confirmed informal, in-person sale only, plain nylon bag. Not a Shopify SKU, no standard packaging tier cost applies. In-person sell price still not set, only landed cost (N4,898) is known.",
 "5. Option A (bare 40% floor) nets below 40% on any order that triggers a keychain or candle. Option B (44% target) is buffered specifically to protect the 40% floor after gift cost. Confirm which option is now live in Shopify before publishing prices.",
 "6. Medium poly mailer (landed cost 251+70+68=389) is reserved for grouped small-item orders (e.g. 3 clips together). No per-order rule yet defines when an order actually gets bumped to medium instead of two small mailers.",
 "7. Branding cost on the poly mailer order (16,000 for 150 units) was split evenly across all three sizes for this sheet. Confirm with the printer whether branding cost actually scales with mailer size — if it does, small mailer packaging cost is currently overstated and large is understated.",
 "8. Thank you card reintroduced at N70/unit (3,500 for 50). This reverses an earlier decision to cut thank-you notes and tags for cost/waste reasons. Intentional, not a data error — noted for continuity.",
 "9. Gold ear cuff appears as a styling prop in photography but is not a confirmed sellable SKU. Decide whether it's sold on request, or sourced properly as real inventory, before a customer asks.",
]
r = 3
for n in notes:
    ws3.cell(row=r, column=1, value=n).font = BODY_FONT
    ws3.cell(row=r, column=1).alignment = Alignment(wrap_text=True, vertical='top')
    ws3.row_dimensions[r].height = 40
    r += 1
ws3.column_dimensions['A'].width = 135

wb.save('/home/claude/lavatera/Lavatera_Inventory_Sales_Tracker.xlsx')
print("saved")
