import openpyxl as xl

wb = xl.load_workbook('Banda_WTP_Design (14) - Copy.xlsm', data_only=False)
ws = wb.active

print("===== Excel Formulas & Values (showing raw formulas) =====\n")

# Focus on key calculation rows to extract formulas
for i, row in enumerate(ws.iter_rows(min_row=1, max_row=70, values_only=False), 1):
    if row[2] and row[4]:  # Column C has formula, Column E has value
        cell_c = row[2]
        cell_e = row[4]
        desc = row[1]
        
        if hasattr(cell_c, 'value'):
            formula = cell_c.value
            if formula and isinstance(formula, str) and '=' in str(formula):
                print(f"Row {i}: {desc}")
                print(f"  Formula: {formula}")
                if hasattr(cell_e, 'value'):
                    print(f"  Result: {cell_e.value}")
                print()
