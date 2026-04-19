# Roomora
**Smart Room Booking for Teams**

Roomora adalah website reservasi ruangan online untuk kantor dan coworking space.  
Project ini menggunakan **Firebase Authentication**, **Firebase Realtime Database**, dan siap untuk **deploy ke Firebase Hosting**.

---

## Instruksi untuk Agent / Antigravity
**README.md ini adalah source of truth utama proyek.**  
Baca file ini sampai selesai sebelum melakukan perubahan apa pun.

Setelah membaca README ini:
1. pahami tujuan proyek,
2. pahami struktur halaman,
3. pahami requirement Firebase,
4. pahami 12 CRUD yang wajib,
5. eksekusi implementasi secara bertahap sesuai urutan fase,
6. buat perubahan yang rapi, modular, dan mudah dikembangkan.

### Aturan kerja
- prioritaskan fitur inti lebih dulu,
- gunakan komponen reusable,
- pertahankan struktur project tetap bersih,
- tulis kode yang mudah dibaca,
- jangan membuat fitur di luar scope inti sebelum fitur wajib selesai,
- jangan menghapus asset template lama kecuali benar-benar tidak dipakai,
- fokus pada hasil yang bisa dijalankan,
- jika Firebase config belum tersedia, tetap siapkan struktur integrasi, service, placeholder, dan instruksi setup yang jelas.

### Setelah menyelesaikan setiap fase
- ringkas perubahan,
- sebutkan file yang dibuat/diubah,
- jelaskan hasil yang sudah jadi,
- jelaskan langkah berikutnya.

---

## 1. Project Overview

Roomora adalah website reservasi ruangan online untuk:
- kantor,
- coworking space,
- startup,
- organisasi kecil.

### Tujuan utama
- user dapat register dan login,
- user menerima email verifikasi setelah register,
- user dapat melihat daftar ruangan,
- user dapat melihat detail ruangan,
- user dapat melakukan booking ruangan,
- user dapat melihat booking miliknya,
- admin dapat mengelola ruangan,
- admin dapat mengelola booking,
- admin dapat mengelola user,
- seluruh CRUD terkoneksi ke Firebase Realtime Database,
- authentication menggunakan Firebase Authentication,
- project siap untuk deploy ke Firebase Hosting,
- semua source code siap diupload ke GitHub.

---

## 2. Main Roles

### User
Hak akses user:
- register,
- login,
- logout,
- verifikasi email,
- lihat daftar ruangan,
- lihat detail ruangan,
- buat booking,
- lihat booking milik sendiri,
- lihat detail booking milik sendiri,
- ubah profil sendiri,
- batalkan booking sesuai aturan.

### Admin
Hak akses admin:
- semua hak user,
- tambah ruangan,
- edit ruangan,
- hapus ruangan,
- lihat semua booking,
- approve booking,
- reject booking,
- complete booking,
- cancel booking,
- lihat semua user,
- edit role user,
- edit status user,
- kelola data ruangan, booking, dan user.

---

## 3. Core Entities

Entitas utama proyek:
- `users`
- `rooms`
- `bookings`

---

## 4. Final 12 CRUD

### Create
1. Create User  
2. Create Room  
3. Create Booking  

### Read
4. Read Users  
5. Read Rooms  
6. Read Bookings  

### Update
7. Update User  
8. Update Room  
9. Update Booking  

### Delete
10. Delete User  
11. Delete Room  
12. Delete Booking  

---

## 5. Page List

### Public Pages
- `index.html` → landing page
- `login.html` atau `signin.html`
- `register.html` atau `signup.html`
- `verify-email.html`
- `forgot-password.html`
- `rooms.html`
- `room-detail.html`

### User Pages
- `dashboard.html`
- `create-booking.html`
- `my-bookings.html`
- `booking-detail.html`
- `profile.html`

### Admin Pages
- `admin-dashboard.html`
- `admin-rooms.html`
- `admin-room-form.html`
- `admin-bookings.html`
- `admin-booking-detail.html`
- `admin-users.html`
- `admin-user-detail.html`

---

## 6. UI Direction

Gunakan tampilan:
- modern,
- clean,
- profesional,
- ringan,
- responsif.

### Arah desain
- public pages: clean booking website
- user dashboard: simple app dashboard
- admin dashboard: data-driven admin panel

### Komponen utama
- navbar
- sidebar
- cards
- forms
- tables
- badges status
- modal konfirmasi
- alert / toast
- loading state
- empty state

### Status badge booking
- `pending`
- `approved`
- `rejected`
- `completed`
- `cancelled`

### Status room
- `available`
- `maintenance`
- `inactive`

### Status user
- `active`
- `inactive`
- `suspended`

---

## 7. Functional Requirements

### Authentication
- register dengan nama, email, password,
- login dengan email dan password,
- logout,
- forgot password,
- email verification setelah register,
- user yang belum verifikasi email tidak boleh membuat booking.

### Rooms
- tampilkan daftar ruangan,
- tampilkan detail ruangan,
- filter room,
- search room,
- room memiliki kapasitas, fasilitas, lokasi, deskripsi, gambar, dan status.

### Bookings
- user dapat memilih ruangan,
- user dapat memilih tanggal,
- user dapat memilih jam mulai dan jam selesai,
- sistem memvalidasi bentrok jadwal,
- booking baru berstatus `pending`,
- admin dapat `approve`, `reject`, `complete`, atau `cancel`,
- user dapat melihat booking miliknya,
- user dapat membatalkan booking sesuai aturan.

### Users
- simpan profile user di database,
- admin dapat melihat semua user,
- admin dapat mengubah role user,
- admin dapat mengubah status user,
- user dapat mengubah profil sendiri.

---

## 8. Firebase Requirements

### Firebase Authentication
Gunakan fitur:
- register email/password
- login email/password
- logout
- send email verification
- forgot password

### Firebase Realtime Database
Gunakan node utama:
- `users`
- `rooms`
- `bookings`

### Firebase Hosting
Project harus siap deploy ke Firebase Hosting.

---

## 9. Firebase Realtime Database Structure

```json
{
  "users": {
    "uid_001": {
      "fullName": "Budi Santoso",
      "email": "budi@mail.com",
      "phone": "08123456789",
      "company": "Cowork XYZ",
      "role": "user",
      "status": "active",
      "isEmailVerified": true,
      "createdAt": 1770000000000,
      "updatedAt": 1770000000000
    }
  },
  "rooms": {
    "room_001": {
      "name": "Meeting Room A",
      "code": "MR-A",
      "location": "Floor 2",
      "capacity": 10,
      "facilities": {
        "projector": true,
        "whiteboard": true,
        "wifi": true,
        "ac": true
      },
      "description": "Small meeting room for team discussion",
      "imageUrl": "https://example.com/room-a.jpg",
      "status": "available",
      "createdBy": "uid_admin_001",
      "createdAt": 1770000000000,
      "updatedAt": 1770000000000
    }
  },
  "bookings": {
    "booking_001": {
      "roomId": "room_001",
      "roomName": "Meeting Room A",
      "userId": "uid_001",
      "userName": "Budi Santoso",
      "bookingDate": "2026-04-25",
      "startTime": "09:00",
      "endTime": "11:00",
      "purpose": "Client Meeting",
      "participantCount": 8,
      "status": "pending",
      "adminNote": "",
      "approvedBy": "",
      "approvedAt": null,
      "createdAt": 1770000000000,
      "updatedAt": 1770000000000
    }
  }
}
```

---

## 10. Business Rules

- hanya user dengan email terverifikasi yang boleh booking,
- ruangan hanya bisa dibooking jika status `available`,
- tidak boleh ada bentrok booking pada ruangan dan jam yang sama,
- `participantCount` tidak boleh melebihi `capacity` room,
- tanggal booking tidak boleh di masa lalu,
- jam selesai harus lebih besar dari jam mulai,
- user biasa hanya boleh melihat booking miliknya sendiri,
- admin boleh melihat semua booking,
- hanya admin yang boleh create/update/delete room,
- hanya admin yang boleh update role/status user,
- room tidak boleh dihapus jika masih memiliki booking aktif,
- booking yang sudah `completed` sebaiknya tetap disimpan sebagai histori.

---

## 11. Suggested File Structure

Gunakan struktur yang rapi dan mudah dikembangkan.

### Struktur target minimum

```
index.html
login.html
register.html
verify-email.html
forgot-password.html
rooms.html
room-detail.html
dashboard.html
create-booking.html
my-bookings.html
booking-detail.html
profile.html
admin-dashboard.html
admin-rooms.html
admin-room-form.html
admin-bookings.html
admin-booking-detail.html
admin-users.html
admin-user-detail.html
```

### Catatan

Jika project saat ini masih memakai `signin.html` dan `signup.html`, maka boleh:

- rename menjadi `login.html` dan `register.html`, atau
- tetap gunakan nama lama, tetapi pastikan konsisten di seluruh project.