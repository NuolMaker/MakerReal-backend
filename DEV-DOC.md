# ເອກະສານນັກພັດທະນາ (Developer Documentation) - MakerChat

ເອກະສານສະບັບນີ້ອະທິບາຍເຖິງໂຄງສ້າງລະບົບ (Architecture), ມາດຕະຖານການຂຽນໂຄ້ດ (Coding Standards) ແລະ ຂັ້ນຕອນການເພີ່ມຟີເຈີໃໝ່ໃນໂປຣເຈັກ MakerChat.

## 1. ໂຄງສ້າງລະບົບ (Architecture)

ໂປຣເຈັກນີ້ໃຊ້ຮູບແບບ **Modular Monolithic Architecture** ເພື່ອໃຫ້ງ່າຍຕໍ່ການຈັດການ ແລະ ສາມາດແຍກ Logic ຕາມ Modules ແຕ່ຍັງເຮັດວຽກຢູ່ພາຍໃຕ້ Service ດຽວກັນ.

### ໂຄງສ້າງ Folder:
- `src/config/`: ເກັບຄ່າ Configuration ຕ່າງໆ (Environment Variables).
- `src/infrastructure/`: ເກັບສ່ວນເຊື່ອມຕໍ່ເຕັກນິກພື້ນຖານ ເຊັ່ນ Database Pool.
- `src/modules/`: ເກັບ Business Logic ແຍກຕາມ Module (ເຊັ່ນ auth, user).
  - ແຕ່ລະ Module ຈະມີໂຄງສ້າງພາຍໃນດັ່ງນີ້:
    - `router.js`: ກໍານົດ HTTP Endpoints.
    - `controller.js`: ຮັບ Request ແລະ ສົ່ງ Response.
    - `service.js`: ປະມວນຜົນ Business Logic.
    - `repository.js`: ເຊື່ອມຕໍ່ ແລະ Query ຂໍ້ມູນຈາກ Database.
- `src/shared/`: ເກັບ Middleware ແລະ Utilities ທີ່ໃຊ້ຮ່ວມກັນທົ່ວທັງລະບົບ.
- `migrations/`: ເກັບ SQL Scripts ສຳລັບການປ່ຽນແປງ Schema ຂອງ Database (ມີທັງ `.up.sql` ແລະ `.down.sql`).

## 2. ມາດຕະຖານການພັດທະນາ (Standard Rules)

### ການຈັດການ Error:
- ຫ້າມໃຊ້ `res.status().json()` ໃນ Service.
- ໃຫ້ໃຊ້ `AppError` ທີ່ຢູ່ໃນ `src/shared/errorResponse.js`.
- ໃນ Controller ຕ້ອງໃຊ້ `try-catch` ແລະສົ່ງ Error ໄປຫາ `next(error)`.

**ຕົວຢ່າງ:**
```javascript
if (!user) {
  return next(new AppError('ບໍ່ພົບຜູ້ໃຊ້', 404));
}
```

### ການກວດສອບສິດ (Authentication):
- ໃຊ້ `protect` middleware ຈາກ `src/shared/middleware/authMiddleware.js` ສໍາລັບ Route ທີ່ຕ້ອງການໃຫ້ Login ກ່ອນ.

## 3. ຂັ້ນຕອນການ Implement Module ໃໝ່ (How to Implement)

ເມື່ອຕ້ອງການເພີ່ມ Module ໃໝ່ (ຕົວຢ່າງ: `chat`), ໃຫ້ປະຕິບັດຕາມຂັ້ນຕອນດັ່ງນີ້:

1.  **Database Migration**: ສ້າງໄຟລ໌ `.up.sql` ແລະ `.down.sql` ໃນ Folder `migrations/` ເພື່ອສ້າງ Table ທີ່ຈຳເປັນ.
2.  **Create Module Folder**: ສ້າງ Folder ໃໝ່ໃນ `src/modules/chat/`.
3.  **Implement Layers**:
    - ສ້າງ `repository.js` ເພື່ອຂຽນ SQL Query.
    - ສ້າງ `service.js` ເພື່ອຈັດການ Logic.
    - ສ້າງ `controller.js` ເພື່ອຮັບ HTTP Request.
    - ສ້າງ `router.js` ເພື່ອກໍານົດ Routes.
4.  **Register Module**: ນຳເອົາ Router ໃໝ່ໄປ Register ໃນ `src/app.js`.

---
*ໝາຍເຫດ: ກະລຸນາຮັກສາມາດຕະຖານການຂຽນໂຄ້ດໃຫ້ເປັນໄປຕາມຮູບແບບດຽວກັນທັງໂປຣເຈັກ.*
