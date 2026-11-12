import re
import sqlite3

with open('estandarte.txt', 'r', encoding='utf-8') as f:
    text = f.read()

sections = re.split(r'==\s*(\d{4})\s*==', text)

enredo_list = []

for i in range(1, len(sections), 2):
    ano = int(sections[i])
    content = sections[i+1]
    if 1988 <= ano <= 2016:
        lines = content.split('\n')
        for idx, line in enumerate(lines):
            if re.match(r'^\|\s*Enredo\s*$', line.strip()):
                vencedor_line = lines[idx+2]
                m = re.search(r'["“](.*?)["”]', vencedor_line)
                if m:
                    nome_enredo = m.group(1)
                else:
                    nome_enredo = vencedor_line.replace('|', '').strip()
                
                nome_enredo = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]+)\]\]', r'\1', nome_enredo)
                nome_enredo = nome_enredo.strip(' "\'')
                enredo_list.append((ano, nome_enredo))
                break

print(f"Total enredos encontrados: {len(enredo_list)}")
for ano, nome in enredo_list:
    print(f"{ano}: {nome}")

# Criar tabela CartaEnredo no SQLite
conn = sqlite3.connect('backend/app.db')
cursor = conn.cursor()

cursor.execute('DROP TABLE IF EXISTS CartaEnredo;')
cursor.execute('''
CREATE TABLE CartaEnredo (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL
);
''')

for ano, nome in enredo_list:
    cursor.execute('INSERT INTO CartaEnredo (nome) VALUES (?);', (nome,))

conn.commit()

print("\n=== ESTRUTURA CartaEnredo ===")
cursor.execute('PRAGMA table_info(CartaEnredo);')
for col in cursor.fetchall():
    print(col)

print("\n=== DADOS INSERIDOS NA TABELA CartaEnredo ===")
cursor.execute('SELECT id, nome FROM CartaEnredo;')
for row in cursor.fetchall():
    print(f"{row[0]} | {row[1]}")

conn.close()
