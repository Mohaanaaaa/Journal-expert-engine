import os
import cv2

def process_single_sheet(image_path, sheet_id):
    """
    Defines and 'captures' specific OMR regions for the Excel table.
    """
    # Coordinates for your DUMMY OMR sections [x, y, w, h]
    capture_zones = [
        {'rect': [40, 40, 550, 60], 'label': 'CANDIDATE NAME', 'key': 'name'},
        {'rect': [40, 140, 180, 250], 'label': 'ADMISSION TICKET', 'key': 'ticket'},
        {'rect': [240, 140, 80, 100], 'label': 'CENTRE CODE', 'key': 'centre'},
        {'rect': [340, 140, 220, 80], 'label': 'BOOKLET SERIAL', 'key': 'serial'},
    ]
    
    # Simulated data found in those regions
    captured_data = {
        "name": "SHIVARAJ",
        "ticket": "A5199",
        "centre": "A5",
        "serial": "102743"
    }

    bubble_states = []
    for zone in capture_zones:
        bubble_states.append({
            'rect': zone['rect'],
            'label': zone['label'],
            'is_visible': True
        })

    return {
        "file_name": os.path.basename(image_path),
        "barcode_id": sheet_id,
        "status": "SUCCESS",
        "bubble_states": bubble_states,
        "captured_info": captured_data 
    }

def process_session_batch(session_data):
    """Processes folder for the main dashboard."""
    results = []
    loc = session_data.get('location', '')
    if os.path.exists(loc):
        imgs = [f for f in os.listdir(loc) if f.lower().endswith(('.png', '.jpg'))]
        for img in imgs:
            results.append(process_single_sheet(os.path.join(loc, img), f"ID_{img}"))
    return results