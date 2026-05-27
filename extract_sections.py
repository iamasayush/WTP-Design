import openpyxl as xl

wb = xl.load_workbook('Banda_WTP_Design (14) - Copy.xlsm')
ws = wb.active

print("===== Excel Sections Structure =====\n")
sections = {}
for i, row in enumerate(ws.iter_rows(min_row=1, max_row=400, values_only=True), 1):
    if row[0] is not None:
        val = row[0]
        if isinstance(val, (int, float)):
            try:
                # Check if it looks like a section number
                if val >= 1:
                    name = row[1] if row[1] else f"Unnamed {val}"
                    # Skip if it's too large or seems wrong
                    if val < 50:
                        sections[val] = (i, name)
                        print(f"Row {i}: Section {val} = {name}")
            except:
                pass

print("\n===== Summary =====")
print(f"Total sections found: {len(sections)}")
for num in sorted(sections.keys()):
    row_num, name = sections[num]
    print(f"  {num}: {name}")
