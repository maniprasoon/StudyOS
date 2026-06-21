import sqlite3

DB_PATH = 'backend/studyos.db'

def column_exists(cursor, table_name, column_name):
    cursor.execute(f"PRAGMA table_info({table_name})")
    return any(row[1] == column_name for row in cursor.fetchall())

with sqlite3.connect(DB_PATH) as conn:
    cursor = conn.cursor()

    if not column_exists(cursor, 'library_items', 'bookmark_page'):
        cursor.execute('ALTER TABLE library_items ADD COLUMN bookmark_page VARCHAR')
        print('Added bookmark_page column')
    else:
        print('bookmark_page column already exists')

    if not column_exists(cursor, 'library_items', 'last_opened'):
        cursor.execute('ALTER TABLE library_items ADD COLUMN last_opened DATETIME')
        print('Added last_opened column')
    else:
        print('last_opened column already exists')

    if not column_exists(cursor, 'users', 'whatsapp_number'):
        cursor.execute('ALTER TABLE users ADD COLUMN whatsapp_number VARCHAR')
        print('Added whatsapp_number column to users table')
    else:
        print('whatsapp_number column already exists')
