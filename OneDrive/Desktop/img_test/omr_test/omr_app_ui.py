import sys
import os
from PyQt6.QtWidgets import (
    QApplication, QMainWindow, QWidget, QVBoxLayout, QHBoxLayout,
    QTableWidget, QPushButton, QLabel, QHeaderView, 
    QTableWidgetItem, QMessageBox, QFileDialog, QGroupBox, QLineEdit,
    QSplitter 
)
from PyQt6.QtCore import Qt
from datetime import datetime

# Local imports
from sheet_processing_ui import SheetProcessingWindow
from omr_detector_poc import process_session_batch
from db_manager import DatabaseManager 

class OMRAppMainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("OMR Sheet Processor - Dashboard")
        self.resize(1200, 750)
        
        self.db_manager = DatabaseManager()
        self.all_test_data = self.db_manager.get_all_tests() 
        self.all_session_data = [] 
        self.current_test_id = None
        
        central_widget = QWidget()
        self.setCentralWidget(central_widget)
        main_layout = QVBoxLayout(central_widget)
        
        # --- Top Header ---
        header_layout = QHBoxLayout()
        header_layout.addWidget(QLabel("<b>FILE SESSION OUTPUTFOLDER</b>"), 1)
        header_layout.addWidget(QLabel("<b>test tools will be here</b>"), 2)
        main_layout.addLayout(header_layout)
        
        # --- Resizeable Splitter (Main Body) ---
        body_splitter = QSplitter(Qt.Orientation.Horizontal)
        
        # 1. Left Panel (Test List)
        left_widget = QWidget()
        left_v = QVBoxLayout(left_widget)
        left_v.addWidget(QLabel("<b>List of test's</b>"))
        self.tests_table = self._create_table_widget(["s.no", "test id", "test name", "Description"], "Test List")
        self.tests_table.clicked.connect(self.filter_sessions_by_test) 
        left_v.addWidget(self.tests_table, 1)
        body_splitter.addWidget(left_widget)

        # 2. Right Panel (Details & Sessions)
        right_widget = QWidget()
        right_v = QVBoxLayout(right_widget)

        # Test Details Group (Editable)
        test_details_group = QGroupBox("Test Details")
        details_layout = QVBoxLayout(test_details_group)
        self.lbl_test_id = QLabel("<b>Test ID:</b> N/A")
        details_layout.addWidget(self.lbl_test_id)
        
        self.edit_test_name = QLineEdit("N/A")
        self.edit_test_name.setReadOnly(True)
        self.edit_description = QLineEdit("N/A")
        self.edit_description.setReadOnly(True)
        
        details_layout.addWidget(QLabel("Test Name:"))
        details_layout.addWidget(self.edit_test_name)
        details_layout.addWidget(QLabel("Description:"))
        details_layout.addWidget(self.edit_description)
        
        # --- BUTTONS (Fixed Chaining Error) ---
        action_h = QHBoxLayout()
        
        self.btn_add_session = QPushButton("add session")
        self.btn_add_session.clicked.connect(self.start_new_session_processing)
        
        self.btn_edit_session = QPushButton("edit session")
        self.btn_edit_session.clicked.connect(self.toggle_test_details_edit)
        
        self.btn_copy_session = QPushButton("copy session")
        self.btn_delete_session = QPushButton("delete session")
        
        action_h.addWidget(self.btn_add_session)
        action_h.addWidget(self.btn_edit_session)
        action_h.addWidget(self.btn_copy_session)
        action_h.addWidget(self.btn_delete_session)
        
        details_layout.addLayout(action_h)
        right_v.addWidget(test_details_group)

        # Sub Session Group (Small & Resizable)
        session_group = QGroupBox("Test Sessions")
        session_v = QVBoxLayout(session_group)
        self.sessions_table = self._create_table_widget(["s.no", "sub session name", "location", "status"], "Session List")
        self.sessions_table.cellDoubleClicked.connect(self.open_processing_window)
        self.sessions_table.setMinimumHeight(150)
        session_v.addWidget(self.sessions_table, 1)
        right_v.addWidget(session_group, 1)
        
        right_v.addStretch(1) # Pushes everything up
        body_splitter.addWidget(right_widget)
        
        # Initial proportions
        body_splitter.setSizes([400, 800])
        main_layout.addWidget(body_splitter, 1)
        
        self._populate_tests_table()

    def _create_table_widget(self, headers, name):
        table = QTableWidget()
        table.setColumnCount(len(headers))
        table.setHorizontalHeaderLabels(headers)
        table.horizontalHeader().setSectionResizeMode(QHeaderView.ResizeMode.Stretch)
        table.horizontalHeader().setSectionResizeMode(0, QHeaderView.ResizeMode.ResizeToContents)
        table.setEditTriggers(QTableWidget.EditTrigger.NoEditTriggers)
        return table

    def _populate_tests_table(self):
        self.tests_table.setRowCount(len(self.all_test_data))
        for row, data in enumerate(self.all_test_data):
            self.tests_table.setItem(row, 0, QTableWidgetItem(str(row + 1)))
            self.tests_table.setItem(row, 1, QTableWidgetItem(data["id"]))
            self.tests_table.setItem(row, 2, QTableWidgetItem(data["name"]))
            self.tests_table.setItem(row, 3, QTableWidgetItem(data["output_folder"]))

    def toggle_test_details_edit(self):
        if not self.current_test_id:
            QMessageBox.warning(self, "Selection", "Please select a test first.")
            return
            
        is_read_only = self.edit_test_name.isReadOnly()
        if is_read_only:
            self.edit_test_name.setReadOnly(False)
            self.edit_description.setReadOnly(False)
            self.btn_edit_session.setText("SAVE CHANGES")
        else:
            # Update Memory
            test_data = next((t for t in self.all_test_data if t['id'] == self.current_test_id), None)
            if test_data:
                test_data['name'] = self.edit_test_name.text()
                test_data['output_folder'] = self.edit_description.text()
                self._populate_tests_table()
            
            self.edit_test_name.setReadOnly(True)
            self.edit_description.setReadOnly(True)
            self.btn_edit_session.setText("edit session")

    def filter_sessions_by_test(self):
        selected_row = self.tests_table.currentRow()
        if selected_row < 0: return
        
        self.current_test_id = self.tests_table.item(selected_row, 1).text()
        test_data = next((t for t in self.all_test_data if t['id'] == self.current_test_id), None)
        
        if test_data:
            self.lbl_test_id.setText(f"<b>Test ID:</b> {test_data['id']}")
            self.edit_test_name.setText(test_data['name'])
            self.edit_description.setText(test_data['output_folder'])

        # Filter Sessions
        self.all_session_data = self.db_manager.get_sessions_by_test_id(self.current_test_id)
        self.sessions_table.setRowCount(len(self.all_session_data))
        for row, data in enumerate(self.all_session_data):
            self.sessions_table.setItem(row, 0, QTableWidgetItem(str(row + 1)))
            self.sessions_table.setItem(row, 1, QTableWidgetItem(data["id"]))
            self.sessions_table.setItem(row, 2, QTableWidgetItem(data["location"]))
            
            status_text = "BUSY" if data["status"] == "Completed" else "OPEN"
            status_item = QTableWidgetItem(status_text)
            status_item.setForeground(Qt.GlobalColor.red if status_text == "BUSY" else Qt.GlobalColor.darkGreen)
            self.sessions_table.setItem(row, 3, status_item)

    def open_processing_window(self, row, col):
        session_id = self.sessions_table.item(row, 1).text()
        session_data = next((s for s in self.all_session_data if s["id"] == session_id), None)
        test_name = self.edit_test_name.text()
        
        proc_win = SheetProcessingWindow(
            session_id, 
            f"{test_name} - {session_id}", 
            self.db_manager.get_sheet_results(session_id),
            session_data["location"], 
            session_data["output_location"]
        )
        proc_win.exec()

    def start_new_session_processing(self):
        # Your session processing logic goes here
        pass

if __name__ == '__main__':
    app = QApplication(sys.argv)
    window = OMRAppMainWindow()
    window.show()
    sys.exit(app.exec())