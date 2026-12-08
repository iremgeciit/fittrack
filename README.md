
<h1 align="center">🏃‍♀️ FitTrack</h1>

<p align="center">
  <b>Mobil Aktivite ve Egzersiz Takip Uygulaması</b>
</p>

<p align="center">
  React Native • Expo • Firebase • Cloud Firestore
</p>

---

## 📌 Proje Hakkında

FitTrack, kullanıcıların günlük fiziksel aktivitelerini kaydedebildiği, aktivite geçmişlerini inceleyebildiği ve gelişimlerini takip edebildiği bir mobil uygulamadır.

Mobil Programlama dersi 12. hafta kapsamında React Native ve Expo kullanılarak geliştirilmiştir. Kullanıcı kimlik doğrulama ve veri saklama işlemlerinde Firebase teknolojilerinden yararlanılmıştır.

## ✨ Uygulama Özellikleri

| Özellik | Açıklama |
|---|---|
| 🔐 Kullanıcı Girişi | Firebase Authentication ile kimlik doğrulama |
| 📊 Dashboard | Günlük aktivite özeti |
| 📅 Aktivite Takvimi | Seçilen güne ait aktivitelerin görüntülenmesi |
| 🏃 Aktivite Takibi | Aktivite türü seçme ve kayıt oluşturma |
| 📍 GPS | Konum ve rota takibi |
| 📈 İstatistikler | Aktivite verilerinin grafiklerle gösterilmesi |
| 📱 Sensörler | Mobil cihaz sensörlerinin kullanılması |
| 📋 Aktivite Geçmişi | Geçmiş aktivitelerin görüntülenmesi ve yönetilmesi |
| 🏆 Rozetler | Başarı ve motivasyon sistemi |
| 🔔 Bildirimler | Yerel bildirim ve hatırlatma sistemi |
| 📤 Paylaşım | Aktivite özetlerinin paylaşılması |
| 👤 Profil | Kullanıcı bilgilerinin ve ayarlarının yönetilmesi |

## 🛠️ Kullanılan Teknolojiler

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

- React Native
- Expo ve Expo Router
- JavaScript
- Firebase Authentication
- Cloud Firestore
- AsyncStorage
- GPS ve mobil cihaz sensörleri
- SVG grafikler

## 📸 Mobil Uygulama Ekran Görüntüleri

Uygulamanın giriş, ana sayfa, aktivite takvimi, aktivite oluşturma, geçmiş, rozetler ve profil ekranları aşağıda gösterilmektedir.

<img width="2320" height="3977" alt="FitTrack_Mobil_Ekranlar" src="https://github.com/user-attachments/assets/dd1331c7-190a-4fa3-971b-f496d34d1910" />



## 🔥 Firebase Entegrasyonu

Uygulamada kullanıcı kimlik doğrulama işlemleri Firebase Authentication, veri saklama işlemleri ise Cloud Firestore üzerinden gerçekleştirilmektedir.

Firestore üzerinde kullanıcı bilgileri, aktivite kayıtları ve başarı bilgileri yönetilmektedir.

Güvenlik kuralları sayesinde kullanıcıların yalnızca kendilerine ait verilere erişebilmesi amaçlanmıştır.

<img width="1690" height="2017" alt="FitTrack_Firestore_Data" src="https://github.com/user-attachments/assets/f204cf38-fa9e-42a1-99e8-b0ea8acedade" />



## 🌟 Ek Özellikler

### Aktivite Takvimi

Kullanıcılar takvim üzerinden bir tarih seçerek ilgili güne ait aktivite kayıtlarını görüntüleyebilir.

### Aktivite Paylaşımı

Kullanıcılar aktivite özetlerini paylaşabilir. Paylaşım sırasında GPS koordinatları paylaşılmaz.

## 📂 Proje Klasör Yapısı

    fittrack/
    ├── app/
    ├── assets/
    ├── components/
    ├── config/
    │   └── firebase.js
    ├── constants/
    ├── context/
    ├── hooks/
    ├── services/
    ├── utils/
    ├── firestore.rules
    ├── app.json
    ├── package.json
    └── README.md

## 🚀 Kurulum ve Çalıştırma

Projeyi bilgisayarınıza indirin:

    git clone https://github.com/iremgeciit/fittrack.git

Proje klasörüne girin:

    cd fittrack

Gerekli paketleri yükleyin:

    npm install

Uygulamayı başlatın:

    npx expo start --clear

Expo Go uygulaması ile QR kodu okutarak mobil cihazınızda çalıştırabilirsiniz.

Kendi Firebase projenizi kullanmak için config/firebase.js dosyasındaki yapılandırmayı güncellemeniz, Email/Password sağlayıcısını etkinleştirmeniz ve Firestore güvenlik kurallarını yayınlamanız gerekmektedir.

## 🧪 Uygulama Testleri

- Kullanıcı girişi
- Ana sayfanın görüntülenmesi
- Firestore veri kayıtlarının kontrolü
- Aktivite takviminin görüntülenmesi
- Aktivite geçmişinin görüntülenmesi
- Rozet ve profil ekranlarının görüntülenmesi

---

<p align="center">
  <b>FitTrack | Mobil Programlama – Hafta 12</b>
</p>

<p align="center">
  Karabük Üniversitesi | Yazılım Mühendisliği
</p>
