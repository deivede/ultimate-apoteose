import re
import sqlite3

with open('estandarte.txt', 'r', encoding='utf-8') as f:
    text = f.read()

sections = re.split(r'==\s*(\d{4})\s*==', text)

sambas_list = []

for i in range(1, len(sections), 2):
    ano = int(sections[i])
    content = sections[i+1]
    if 1988 <= ano <= 2016:
        lines = content.split('\n')
        for idx, line in enumerate(lines):
            if re.match(r'^\|\s*Samba-[Ee]nredo\s*$', line.strip()):
                vencedor_line = lines[idx+2]
                m = re.search(r'["“](.*?)["”]', vencedor_line)
                if m:
                    nome_samba = m.group(1)
                else:
                    nome_samba = vencedor_line.replace('|', '').strip()
                
                nome_samba = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]+)\]\]', r'\1', nome_samba)
                nome_samba = nome_samba.strip(' "\'')
                sambas_list.append((ano, nome_samba))
                break

print(f"Total sambas encontrados: {len(sambas_list)}")
for ano, nome in sambas_list:
    print(f"{ano}: {nome}")

# Criar tabela CartaSamba no SQLite
conn = sqlite3.connect('backend/app.db')
cursor = conn.cursor()

cursor.execute('DROP TABLE IF EXISTS CartaSamba;')
cursor.execute('''
CREATE TABLE CartaSamba (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL
);
''')

for ano, nome in sambas_list:
    cursor.execute('INSERT INTO CartaSamba (nome) VALUES (?);', (nome,))

conn.commit()

print("\n=== ESTRUTURA CartaSamba ===")
cursor.execute('PRAGMA table_info(CartaSamba);')
for col in cursor.fetchall():
    print(col)

print("\n=== DADOS INSERIDOS NA TABELA CartaSamba ===")
cursor.execute('SELECT id, nome FROM CartaSamba ORDER BY id ASC;')
for row in cursor.fetchall():
    ano = 1987 + row[0]
    print(f"{row[0]} ({ano}) | {row[1]}")

conn.close()
