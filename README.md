# FitTrack
React Native / Expo Router, Firebase Authentication, Cloud Firestore, GPS, sensörler, yerel bildirimler ve SVG grafikler.

## Kurulum
Blank Expo projesi oluşturun, bu dosyaları proje köküne kopyalayın. package.json main alanını expo-router/entry yapın. Föydeki paketleri npx expo install ile yükleyin. Firebase Web yapılandırmasını config/firebase.js içine ekleyin, Email/Password sağlayıcısını açın, Firestore oluşturun ve firestore.rules içeriğini Rules bölümünde yayınlayın. npx expo start --clear ile fiziksel cihazda test edin.

## Ek özellikler
Aktivite paylaşımı (GPS koordinatları paylaşılmaz) ve mevcut ay için seçilebilir aktivite takvimi.

## Test
Kayıt, giriş, şifre sıfırlama, GPS, manuel kayıt, geçmiş CRUD, grafikler, sensörler, rozetler, profil, yerel bildirim, paylaşım ve takvim gerçek cihazda doğrulanmalıdır.
