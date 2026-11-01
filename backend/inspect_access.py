import pyodbc

conn_str = r'DRIVER={Microsoft Access Driver (*.mdb, *.accdb)};DBQ=C:\Users\Micro\ESMbeta\ESMdb.accdb;'
conn = pyodbc.connect(conn_str)
cursor = conn.cursor()

for table_info in cursor.tables(tableType='TABLE'):
    table_name = table_info.table_name
    print(f"Table: {table_name}")
    for row in cursor.columns(table=table_name):
        print(f"  {row.column_name}: {row.type_name} ({row.column_size})")

conn.close()
