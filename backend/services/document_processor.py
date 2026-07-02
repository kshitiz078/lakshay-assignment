import fitz  # PyMuPDF
import pandas as pd
from typing import List, Tuple
import os

def extract_text_with_lines(file_path: str, file_type: str) -> List[Tuple[int, str]]:
    """
    Extracts text from a file and returns a list of tuples (line_number, text).
    """
    lines = []
    
    if file_type == 'pdf':
        try:
            doc = fitz.open(file_path)
            line_no = 1
            for page in doc:
                text = page.get_text("text")
                for line in text.split('\n'):
                    if line.strip():
                        lines.append((line_no, line.strip()))
                    line_no += 1
        except Exception as e:
            print(f"Error reading PDF: {e}")
            
    elif file_type == 'csv':
        try:
            df = pd.read_csv(file_path)
            line_no = 1
            # Add header as first line
            header = ", ".join(df.columns)
            lines.append((line_no, header))
            line_no += 1
            for index, row in df.iterrows():
                row_text = ", ".join([str(val) for val in row.values])
                lines.append((line_no, row_text))
                line_no += 1
        except Exception as e:
            print(f"Error reading CSV: {e}")
            
    elif file_type == 'txt':
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                for line_no, line in enumerate(f, 1):
                    if line.strip():
                        lines.append((line_no, line.strip()))
        except Exception as e:
            print(f"Error reading TXT: {e}")
            
    return lines
