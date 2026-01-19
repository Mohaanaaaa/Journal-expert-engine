import sys
import os
import cv2
import numpy as np
from PyQt6.QtWidgets import (
    QApplication, QDialog, QWidget, QVBoxLayout, QHBoxLayout,
    QTableWidget, QPushButton, QLabel, QHeaderView, QTableWidgetItem, 
    QScrollArea, QGroupBox, QRadioButton, QFileDialog, QLineEdit,
    QMessageBox, QSplitter
)
from PyQt6.QtGui import QPixmap, QImage, QColor, QMouseEvent
from PyQt6.QtCore import Qt, pyqtSignal
from db_manager import DatabaseManager 
from omr_detector_poc import process_single_sheet 

class ClickableImageLabel(QLabel):
    """Maps mouse clicks precisely to original image coordinates."""
    clicked_pos = pyqtSignal(int, int)
    
    def mousePressEvent(self, event: QMouseEvent):
        if self.pixmap() and not self.pixmap().isNull():
            label_pos = event.position()
            pw, ph = self.pixmap().width(), self.pixmap().height()
            offset_x = (self.width() - pw) / 2
            offset_y = (self.height() - ph) / 2
            pix_x = label_pos.x() - offset_x
            pix_y = label_pos.y() - offset_y
            if 0 <= pix_x <= pw and 0 <= pix_y <= ph:
                self.clicked_pos.emit(int(pix_x), int(pix_y))

class SheetProcessingWindow(QDialog):
    def __init__(self, session_id, session_name, initial_results=None, scan_location="", output_location=""):
        super().__init__()
        self.setWindowFlags(
            Qt.WindowType.Window | 
            Qt.WindowType.WindowMinimizeButtonHint | 
            Qt.WindowType.WindowMaximizeButtonHint | 
            Qt.WindowType.WindowCloseButtonHint
        )
        
        self.session_id, self.session_name = session_id, session_name
        self.scan_location, self.output_location = scan_location, output_location
        self.db_manager = DatabaseManager()
        self.initial_results = initial_results if initial_results is not None else []
        self.current_sheet_index = -1
        self.scale_factor = 1.0 

        self.setWindowTitle(f"OMR Processor: {self.session_name}")
        self.resize(1400, 850)
        self.init_ui()
        self.populate_results_table(self.initial_results)

    def init_ui(self):
        # Top-level layout
        outer_layout = QVBoxLayout(self)
        
        # Using a Splitter for a truly flexible, resizable layout
        self.splitter = QSplitter(Qt.Orientation.Horizontal)
        
        # --- 1. LEFT PANEL (Tools) ---
        left_panel = QGroupBox("Tools")
        left_panel.setFixedWidth(190)
        left_v = QVBoxLayout(left_panel)
        self.radio_default = QRadioButton("Default View")
        self.radio_no_tick = QRadioButton("Mask Bubble")
        self.radio_no_display = QRadioButton("Hide Boxes")
        self.radio_default.setChecked(True)
        left_v.addWidget(self.radio_default)
        left_v.addWidget(self.radio_no_tick)
        left_v.addWidget(self.radio_no_display)
        left_v.addStretch()
        
        # --- 2. CENTER PANEL (Viewer) ---
        viewer_widget = QWidget()
        viewer_v = QVBoxLayout(viewer_widget)
        
        btn_h = QHBoxLayout()
        self.btn_add = QPushButton("Add Sheets")
        self.btn_add.setMinimumHeight(35)
        self.btn_add.clicked.connect(self.add_sheets_to_session)
        
        self.btn_delete = QPushButton("Delete Selected")
        self.btn_delete.setMinimumHeight(35)
        self.btn_delete.setStyleSheet("background-color: #d32f2f; color: white; font-weight: bold;")
        self.btn_delete.clicked.connect(self.delete_sheet_from_test)
        
        btn_h.addWidget(self.btn_add)
        btn_h.addWidget(self.btn_delete) 
        btn_h.addStretch()
        viewer_v.addLayout(btn_h)

        self.image_label = ClickableImageLabel("Select a row to view detected fields")
        self.image_label.setAlignment(Qt.AlignmentFlag.AlignCenter)
        self.image_label.setStyleSheet("background-color: #2e2e2e; border: 1px solid #555;")
        self.image_label.clicked_pos.connect(self.handle_image_click)
        
        scroll = QScrollArea()
        scroll.setWidgetResizable(True)
        scroll.setWidget(self.image_label)
        viewer_v.addWidget(scroll)

        # --- 3. RIGHT PANEL (Excel Style Table) ---
        table_widget = QWidget()
        table_v = QVBoxLayout(table_widget)
        table_v.addWidget(QLabel("<b>Sheet Data (Excel Format)</b>"))
        
        self.details_table = QTableWidget()
        # FIX: Increased column count to 7 to match populate_results_table logic
        self.details_table.setColumnCount(7)
        self.details_table.setHorizontalHeaderLabels([
            "S.No", "File Name", "Candidate Name", "Ticket No", "Centre", "Serial", "Status"
        ])
        
        # EXCEL STYLING
        self.details_table.setShowGrid(True)
        self.details_table.setAlternatingRowColors(True)
        self.details_table.setSelectionBehavior(QTableWidget.SelectionBehavior.SelectRows)
        self.details_table.setStyleSheet("""
            QTableWidget {
                gridline-color: #d1d1d1;
                background-color: white;
                alternate-background-color: #f3f3f3;
            }
            QHeaderView::section {
                background-color: #e6e6e6;
                padding: 4px;
                border: 1px solid #d1d1d1;
                font-weight: bold;
            }
        """)
        self.details_table.horizontalHeader().setSectionResizeMode(QHeaderView.ResizeMode.Interactive)
        self.details_table.cellClicked.connect(self._handle_table_click)
        table_v.addWidget(self.details_table)

        # Add panels to splitter
        self.splitter.addWidget(left_panel)
        self.splitter.addWidget(viewer_widget)
        self.splitter.addWidget(table_widget)
        
        self.splitter.setStretchFactor(0, 0)
        self.splitter.setStretchFactor(1, 3)
        self.splitter.setStretchFactor(2, 4) # Give more space to the wide table
        
        outer_layout.addWidget(self.splitter)

    def delete_sheet_from_test(self):
        row = self.details_table.currentRow()
        if row == -1:
            QMessageBox.warning(self, "Selection Required", "Please select a row in the table to delete.")
            return
            
        sheet_data = self.initial_results[row]
        file_name = sheet_data["file_name"]
        
        reply = QMessageBox.question(self, 'Confirm Delete', 
                                     f"Are you sure you want to delete {file_name}?",
                                     QMessageBox.StandardButton.Yes | QMessageBox.StandardButton.No)

        if reply == QMessageBox.StandardButton.Yes:
            if self.db_manager.delete_sheet_by_name(self.session_id, file_name):
                self.initial_results.pop(row)
                self.populate_results_table(self.initial_results)
                self.image_label.clear()
                self.image_label.setText("Deleted. Select another row.")
                self.current_sheet_index = -1
            else:
                QMessageBox.critical(self, "Error", "Failed to delete sheet from database.")

    def display_sheet_image_with_marks(self, path, bubbles):
        cv_img = cv2.imread(path)
        if cv_img is None: return
        for b in bubbles:
            x, y, w, h = b['rect']
            cv2.rectangle(cv_img, (x, y), (x + w, y + h), (0, 0, 255), 1)
            cv2.putText(cv_img, b.get('label', ''), (x, y - 5), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (0, 0, 255), 1)

        rgb = cv2.cvtColor(cv_img, cv2.COLOR_BGR2RGB)
        h, w, ch = rgb.shape
        qt_img = QImage(rgb.data, w, h, ch*w, QImage.Format.Format_RGB888)
        pix = QPixmap.fromImage(qt_img).scaled(self.image_label.size(), Qt.AspectRatioMode.KeepAspectRatio, Qt.TransformationMode.SmoothTransformation)
        self.scale_factor = pix.width() / w
        self.image_label.setPixmap(pix)
        
    def populate_results_table(self, results):
        self.details_table.setRowCount(len(results))
        for i, data in enumerate(results):
            info = data.get("captured_info", {})
            self.details_table.setItem(i, 0, QTableWidgetItem(str(i + 1)))
            self.details_table.setItem(i, 1, QTableWidgetItem(data.get("file_name", "")))
            self.details_table.setItem(i, 2, QTableWidgetItem(info.get("name", "N/A")))
            self.details_table.setItem(i, 3, QTableWidgetItem(info.get("ticket", "N/A")))
            self.details_table.setItem(i, 4, QTableWidgetItem(info.get("centre", "N/A")))
            self.details_table.setItem(i, 5, QTableWidgetItem(info.get("serial", "N/A")))
            self.details_table.setItem(i, 6, QTableWidgetItem(data.get("status", "")))

    def add_sheets_to_session(self):
        files, _ = QFileDialog.getOpenFileNames(self, "Select OMR Images", "", "Images (*.png *.jpg)")
        if not files: return
        new_batch = []
        for p in files:
            res = process_single_sheet(p, f"ID_{os.path.basename(p)}")
            res.update({'absolute_path': p})
            new_batch.append(res); self.initial_results.append(res)
        self.db_manager.save_sheet_results(self.session_id, new_batch)
        self.populate_results_table(self.initial_results)

    def handle_image_click(self, pix_x, pix_y):
        if self.current_sheet_index == -1: return
        sheet_data = self.initial_results[self.current_sheet_index]
        bubbles = sheet_data.get("bubble_states", [])
        orig_x, orig_y = int(pix_x / self.scale_factor), int(pix_y / self.scale_factor)
        for b in bubbles:
            x, y, w, h = b['rect']
            if x <= orig_x <= x + w and y <= orig_y <= y + h:
                b['is_visible'] = not b.get('is_visible', True)
                self.db_manager.update_bubble_states(self.session_id, sheet_data["file_name"], bubbles)
                self.redraw_current_view()
                break

    def _handle_table_click(self, row, col):
        self.current_sheet_index = row
        data = self.initial_results[row]
        self.display_sheet_image_with_marks(data['absolute_path'], data.get('bubble_states', []))

    def redraw_current_view(self):
        if self.current_sheet_index == -1: return
        data = self.initial_results[self.current_sheet_index]
        self.display_sheet_image_with_marks(data['absolute_path'], data.get('bubble_states', []))