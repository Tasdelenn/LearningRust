

### update_readme.py (GitHub Actions tarafından çalıştırılacak)

```python
#!/usr/bin/env python3
import json
from pathlib import Path

root = Path('.')
progress_file = root / 'progress.json'
readme_file = root / 'README.md'

with progress_file.open() as f:
    data = json.load(f)

levels = data.get('levels', [])
# Basit: git durumundan değil, progress.json'a göre çıktı üretiyoruz
content = [
    '# Rust Öğrenme Yolculuğu',
    '',
    'Bu repo adım adım Rust öğrenme içerikleri içerir. Aşağıda seviyeler listelenmiştir:',
    ''
]
for lvl in levels:
    content.append(f"- {lvl['id']}: {lvl['title']}")

readme_file.write_text('
'.join(content) + '
')
print('README updated')
