import pyodbc
import sqlite3
import os

access_db_path = r'C:\Users\Micro\ESMbeta\ESMdb.accdb'
sqlite_db_path = 'esm.db'

# Conectar ao Access
conn_str = f'DRIVER={{Microsoft Access Driver (*.mdb, *.accdb)}};DBQ={access_db_path};'
conn_access = pyodbc.connect(conn_str)
cursor_access = conn_access.cursor()

# Conectar ao SQLite
if os.path.exists(sqlite_db_path):
    os.remove(sqlite_db_path)
conn_sqlite = sqlite3.connect(sqlite_db_path)
cursor_sqlite = conn_sqlite.cursor()

def copy_table(table_name, columns_def, select_query):
    print(f"Migrando {table_name}...")
    cursor_sqlite.execute(f"CREATE TABLE {table_name} ({columns_def})")
    
    try:
        cursor_access.execute(select_query)
        rows = cursor_access.fetchall()
        
        if rows:
            # We assume the first column is ID AUTOINCREMENT if rows don't have it
            # To handle this generically without knowing columns, we can just insert with null for the first column if lengths mismatch
            # But the simplest is to just check the count of columns vs values
            # Let's get the column count from the table PRAGMA or just prepend None
            # We'll just prepend None to clean_row if its length is 1 less than the table columns
            cursor_sqlite.execute(f"PRAGMA table_info({table_name})")
            col_count = len(cursor_sqlite.fetchall())
            
            placeholders = ', '.join(['?'] * col_count)
            insert_query = f"INSERT INTO {table_name} VALUES ({placeholders})"
            
            import decimal
            for row in rows:
                clean_row = [
                    float(x) if isinstance(x, decimal.Decimal) else (
                        x if x is not None else (0 if isinstance(x, (int, float)) else '')
                    )
                    for x in row
                ]
                if len(clean_row) < col_count:
                    clean_row.insert(0, None)
                cursor_sqlite.execute(insert_query, clean_row)
        conn_sqlite.commit()
    except Exception as e:
        print(f"Erro ao migrar {table_name}: {e}")

# Migrar as tabelas
copy_table('Carnavalesco', 'codigo INTEGER PRIMARY KEY, geral REAL', 'SELECT Código, Geral FROM Carnavalesco')
copy_table('Mestre', 'codigo INTEGER PRIMARY KEY, geral REAL', 'SELECT Código, Geral FROM Mestre')
copy_table('Coreografo', 'codigo INTEGER PRIMARY KEY, geral REAL', 'SELECT Código, Geral FROM Coreógrafo')
copy_table('Casal', 'codigo INTEGER PRIMARY KEY, geral REAL', 'SELECT Código, Geral FROM Casal')
copy_table('Diretor', 'codigo INTEGER PRIMARY KEY, geral REAL', 'SELECT Código, Geral FROM Diretor')
copy_table('Interpretes', 'codigo INTEGER PRIMARY KEY, geral REAL', 'SELECT Código, Geral FROM Intérpretes')
copy_table('Enredos', 'codigo INTEGER PRIMARY KEY, argumento REAL', 'SELECT Código, Argumento FROM Enredos')

escolas_cols = '''
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    comunidade REAL,
    orcamento REAL,
    carnavalesco_id INTEGER,
    mestre_id INTEGER,
    coreografo_id INTEGER,
    diretor_id INTEGER,
    interprete_id INTEGER,
    enredo_id INTEGER,
    casal_id INTEGER
'''
copy_table('Escolas', escolas_cols, '''
    SELECT 
        nome, Comunidade, Orçamento, 
        Carnavalesco, Mestre, Coreógrafo, Diretor, Intérprete, Enredo, Casal
    FROM Escolas
''')

apuracao_cols = '''
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    escola TEXT,
    alegoria_t REAL, alegoria_1 REAL, alegoria_2 REAL, alegoria_3 REAL, alegoria_4 REAL,
    fantasia_t REAL, fantasia_1 REAL, fantasia_2 REAL, fantasia_3 REAL, fantasia_4 REAL,
    bateria_t REAL, bateria_1 REAL, bateria_2 REAL, bateria_3 REAL, bateria_4 REAL,
    comissao_t REAL, comissao_1 REAL, comissao_2 REAL, comissao_3 REAL, comissao_4 REAL,
    casal_t REAL, casal_1 REAL, casal_2 REAL, casal_3 REAL, casal_4 REAL,
    evolucao_t REAL, evolucao_1 REAL, evolucao_2 REAL, evolucao_3 REAL, evolucao_4 REAL,
    harmonia_t REAL, harmonia_1 REAL, harmonia_2 REAL, harmonia_3 REAL, harmonia_4 REAL,
    enredo_t REAL, enredo_1 REAL, enredo_2 REAL, enredo_3 REAL, enredo_4 REAL,
    samba_t REAL, samba_1 REAL, samba_2 REAL, samba_3 REAL, samba_4 REAL
'''
copy_table('Apuracao', apuracao_cols, '''
    SELECT 
        Escola, 
        AlegoriaT, Alegoria1, Alegoria2, Alegoria3, Alegoria4,
        FantasiaT, Fantasia1, Fantasia2, Fantasia3, Fantasia4,
        BateriaT, Bateria1, Bateria2, Bateria3, Bateria4,
        ComissaoT, Comissao1, Comissao2, Comissao3, Comissao4,
        CasalT, Casal1, Casal2, Casal3, Casal4,
        EvoluçaoT, Evoluçao1, Evoluçao2, Evoluçao3, Evoluçao4,
        HarmoniaT, Harmonia1, Harmonia2, Harmonia3, Harmonia4,
        EnredoT, Enredo1, Enredo2, Enredo3, Enredo4,
        SambaT, Samba1, Samba2, Samba3, Samba4
    FROM Apuraçao
''')

print("Migração concluída.")
conn_access.close()
conn_sqlite.close()
