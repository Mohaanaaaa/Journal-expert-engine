import sqlite3
import os
import json
from datetime import datetime

DATABASE_NAME = 'omr_data.db'

class DatabaseManager:
    def __init__(self):
        self.conn = sqlite3.connect(DATABASE_NAME)
        self.cursor = self.conn.cursor()
        self._create_tables()
        self._auto_upgrade_db()

    def _create_tables(self):
        # Table 1: Tests
        self.cursor.execute('''
            CREATE TABLE IF NOT EXISTS tests (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                template_file TEXT,
                output_folder TEXT 
            )
        ''')
        # Table 2: Sessions
        self.cursor.execute('''
            CREATE TABLE IF NOT EXISTS sessions (
                id TEXT PRIMARY KEY,
                test_id TEXT,
                location TEXT,
                output_location TEXT,
                date_processed TEXT,
                status TEXT,
                FOREIGN KEY (test_id) REFERENCES tests (id)
            )
        ''')
        # Table 3: Sheets
        self.cursor.execute('''
            CREATE TABLE IF NOT EXISTS sheets (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                session_id TEXT,
                file_name TEXT,
                barcode_id TEXT,
                score TEXT,
                status TEXT,
                extracted_data TEXT,
                absolute_path TEXT,
                bubble_states TEXT,
                FOREIGN KEY (session_id) REFERENCES sessions (id)
            )
        ''')
        self.conn.commit()
        self._populate_initial_data()

    def _auto_upgrade_db(self):
        """Adds bubble_states column if it doesn't exist."""
        try:
            self.cursor.execute("SELECT bubble_states FROM sheets LIMIT 1")
        except sqlite3.OperationalError:
            self.cursor.execute("ALTER TABLE sheets ADD COLUMN bubble_states TEXT")
            self.conn.commit()

    # --- TEST METHODS ---
    def get_all_tests(self):
        self.cursor.execute('SELECT id, name, template_file, output_folder FROM tests')
        return [{"id": r[0], "name": r[1], "template": r[2], "output_folder": r[3]} for r in self.cursor.fetchall()]

    def get_test_by_id(self, test_id):
        self.cursor.execute('SELECT id, name, template_file, output_folder FROM tests WHERE id = ?', (test_id,))
        r = self.cursor.fetchone()
        return {"id": r[0], "name": r[1], "template": r[2], "output_folder": r[3]} if r else None

    # --- SESSION METHODS (Fixed the missing attribute error here) ---
    def get_sessions_by_test_id(self, test_id):
        self.cursor.execute('''
            SELECT id, test_id, location, output_location, date_processed, status 
            FROM sessions WHERE test_id = ?
        ''', (test_id,))
        rows = self.cursor.fetchall()
        return [{"id": r[0], "test_id": r[1], "location": r[2], "output_location": r[3], "date": r[4], "status": r[5]} for r in rows]

    def save_new_session(self, session_data):
        self.cursor.execute('''
            INSERT INTO sessions (id, test_id, location, output_location, date_processed, status)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (session_data['id'], session_data['test_id'], session_data['location'], 
              session_data['output_location'], session_data['date'], session_data['status']))
        self.conn.commit()

    # --- SHEET METHODS ---
    def get_sheet_results(self, session_id):
        self.cursor.execute('''
            SELECT file_name, barcode_id, score, status, extracted_data, absolute_path, bubble_states
            FROM sheets WHERE session_id = ?
        ''', (session_id,))
        rows = self.cursor.fetchall()
        results = []
        for r in rows:
            results.append({
                "file_name": r[0],
                "barcode_id": r[1],
                "score": r[2],
                "status": r[3],
                "extracted_data": r[4],
                "absolute_path": r[5] if r[5] else "",
                "bubble_states": json.loads(r[6]) if r[6] else []
            })
        return results

    def save_sheet_results(self, session_id, results):
        for r in results:
            self.cursor.execute('''
                INSERT INTO sheets (session_id, file_name, barcode_id, score, status, extracted_data, absolute_path, bubble_states)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ''', (session_id, r.get('file_name', ''), r.get('barcode_id', 'N/A'), 
                  r.get('score', '0/5'), r.get('status', 'FAILED'), 
                  r.get('extracted_data', 'N/A'), r.get('absolute_path', ''), None))
        self.conn.commit()

    def update_bubble_states(self, session_id, file_name, bubble_states):
        json_data = json.dumps(bubble_states)
        self.cursor.execute('''
            UPDATE sheets SET bubble_states = ? 
            WHERE session_id = ? AND file_name = ?
        ''', (json_data, session_id, file_name))
        self.conn.commit()

    def delete_sheet_by_name(self, session_id, file_name):
        try:
            self.cursor.execute('DELETE FROM sheets WHERE session_id = ? AND file_name = ?', (session_id, file_name))
            self.conn.commit()
            return True
        except Exception as e:
            print(f"Error: {e}")
            return False

    def _populate_initial_data(self):
        root_dir = os.path.join(os.getcwd(), "Output")
        os.makedirs(root_dir, exist_ok=True)
        if self.cursor.execute('SELECT COUNT(*) FROM tests').fetchone()[0] == 0:
            initial_tests = [
                {"id": "test10010", "name": "Physics Mid-Term", "template": "P1-T1.json", "output": os.path.join(root_dir, "test10010")},
                {"id": "test10011", "name": "HR Survey Batch 2", "template": "HR-2.json", "output": os.path.join(root_dir, "test10011")},
            ]
            for t in initial_tests:
                self.cursor.execute('INSERT INTO tests VALUES (?, ?, ?, ?)', (t['id'], t['name'], t['template'], t['output']))
                os.makedirs(t['output'], exist_ok=True)
        self.conn.commit()

    def close(self):
        self.conn.close()