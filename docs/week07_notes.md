## Nhat ky Buoi 7 - CourseHub

### Contract da dat

- Them `available_only` va `course_code` vao `GET /sections`.
- Giữ ten truong va thu tu danh sach.
- Ket qua khong co ma hoc phan la `[]` voi HTTP 200.
- Checkbox React gui query parameter va nhan ket qua tu Backend.

### Ma thay doi

- `backend/app/section_filters.py`: helper Python thuần, khong mo ket noi database.
- `backend/app/main.py`: goi helper sau truy van va giu nguyen cac route dang ky/huy.
- `backend/tests/test_section_filters.py`: sau 6 unit test voi du lieu gia lap.
- `backend/tests/test_sections_route.py`: kiem tra route va khong xu ly filter trong SQL.
- `frontend/src/App.jsx`: tao `/sections?available_only=true` va bo client-side loc remaining.
- `scripts/smoke_release.py`: kiem tra request read-only qua Nginx/Compose.

### Lenh kiem chung

```powershell
python -m pytest backend/tests -q
python -m pytest backend/tests/test_section_filters.py -q
cd frontend
npm test
npm run build
cd ..
docker compose up --build
python scripts/smoke_release.py
```

### Chung minh va han che

- Unit test chung minh duoc logic filter va tinh bat bien du lieu.
- Test route chung minh endpoint ket noi helper va giu truy van khong doi.
- Smoke test chung minh API qua Nginx tra du lieu dung va khong ghi du lieu.
- Frontend build chung minh checkbox da can ma va bundle hop le.
- Chua chung minh duoc toan bo production security, load/performance va edge case du lieu lon.

### Review bai 4-5

- Khong sua schema, seed, enrollment events, POST/DELETE hoac row lock.
- Khong luu token/password vao bien `VITE_*`.
- Khong cong/tru remaining o Frontend.
- Neu public demo, chi dung du lieu gia va can auth/authorization va chan ghi API.