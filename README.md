Freddy Tanusina
20/456841/TK/50665

# PC Components Inventory API

## 1. Deskripsi Proyek

PC Components Inventory API merupakan aplikasi REST API sederhana untuk mengelola inventaris sederhana untuk komponen pc, seperti nama produk, code sku, stok yang tersedia, dan harga jual.

Proyek ini dibuat untuk tugas akhir mata kuliah Komputasi Awan dengan memilih Track B (Docker + Amazon ECR).

## 2. Teknologi yang Digunakan

 Node.js & Express.js | 
 MySQL | 
 Docker | 
 Amazon EC2 |
 Amazon ECR | 
 Amazon RDS | 
| GitHub  

## 3. Arsitektur Sistem

![Diagram Arsitektur Sistem](architecture.png)

## 4. API Endpoints

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/health` | Mengecek koneksi aplikasi dan database |
| GET | `/products` | Menampilkan semua produk |
| GET | `/products/:id` | Menampilkan produk berdasarkan ID |
| POST | `/products` | Menambahkan produk baru |
| PUT | `/products/:id` | Mengubah data produk |
| DELETE | `/products/:id` | Menghapus produk |

Contoh data produk yang digunakan:

```json
{
  "sku": "INTEL001",
  "name": "Intel Core i5-14400F",
  "stock": 10,
  "price": 3799000
}
```

## 5. Deployment

Deployment aplikasi dilakukan melalui beberapa tahapan berikut:

1. Menyiapkan aplikasi Node.js dan database MySQL pada Amazon RDS.
2. Membuat Docker image menggunakan Dockerfile.
3. Melakukan push Docker image ke repository Amazon ECR.
4. Melakukan pull Docker image dari ECR pada EC2.
5. Menjalankan aplikasi menggunakan Docker container dengan port `8080:8080`.
6. Menguji API untuk memastikan aplikasi dapat berjalan dan terhubung dengan database.

Hasil deployment menunjukkan bahwa aplikasi berhasil dijalankan pada Amazon EC2 menggunakan Docker image dari ECR. Healtch Check juga telah dilakukan dengan membuat endpoint `/health` yang memberikan respons `HTTP/1.1 200 OK`. Pengujian aplikasi juga telah dilakukan dengan memberi query POST, PUT, GET, DELETE.  

## 6. Cleanup

Untuk mengurangi penggunaan kredit AWS Academy, instance EC2 dan database RDS dapat dihentikan sementara ketika tidak digunakan.

Setelah proyek selesai, resource AWS yang sudah tidak diperlukan dapat dihapus melalui AWS Console.
