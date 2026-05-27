import openpyxl as xl

# Load the Excel file
wb = xl.load_workbook('Banda_WTP_Design (14) - Copy.xlsm')
ws = wb.active

print('Excel Sheets:', wb.sheetnames)
print('\nAll data:')
for i, row in enumerate(ws.iter_rows(min_row=1, max_row=100, values_only=True), 1):
    if any(cell is not None for cell in row):
        print(f'Row {i}: {row}')
