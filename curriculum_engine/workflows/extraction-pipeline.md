# Extraction pipeline
1. Validate file type/size and malware scan.
2. Store original and calculate SHA-256.
3. Extract PDF/DOCX/HTML text, tables, headings, and page/section references.
4. OCR scanned files when required.
5. Normalize into candidate standards/requirements.
6. Flag low-confidence OCR, missing pages, ambiguous tables, and extraction errors.
7. Human corrects and validates candidate records.
8. Import approved standards.
Suggested tools: Python, pypdf, python-docx, openpyxl, BeautifulSoup, OCRmyPDF, Tesseract, Pydantic/JSON Schema. Use n8n for notifications and routing, not as the source of truth.
