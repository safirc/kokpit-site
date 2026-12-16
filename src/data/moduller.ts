// Module catalogue: the single source for the home page grid and the modules page.
// Status must match what the product really ships: 'Hazır' | 'Yakında' | 'Planlanıyor'.

export type Durum = 'Hazır' | 'Yakında' | 'Planlanıyor';

export interface Modul {
  slug: string;
  name: string;
  short: string;
  line: string;
  status: Durum;
  question: string;
  desc: string;
  parts: string[];
  who: string;
  value: string;
}

export const durumSinif: Record<Durum, string> = {
  'Hazır': 'chip--ready',
  'Yakında': 'chip--soon',
  'Planlanıyor': 'chip--plan',
};

export const moduller: Modul[] = [
  {
    slug: 'finans', name: 'Finans ve Kârlılık', short: 'Satıştan ne kalıyor?', status: 'Hazır',
    line: 'EBITDA, gelir tablosu, vade takvimi, POS mutabakatı.',
    question: 'Satıştan ne kalıyor, hangi gider nerede büyüyor?',
    desc: 'Gelir tablosu, EBITDA ve marj grup ve şube şube; önceki ay ve geçen yılla karşılaştırmalı. Kârı oynatan her kalem EBITDA köprüsünde satır satır görünür.',
    parts: ['Mali görünüm', 'Gelir tablosu', 'EBITDA köprüsü', 'Şirket ve şubeler', 'Vade takvimi', 'POS tahsilat mutabakatı', 'Bütçe', 'Gider sınıfları', 'Aylık yönetim raporu'],
    who: 'Ortaklar, genel müdür, finans ekibi',
    value: 'Ay kapanmadan kârlılığı görmek ve gideri büyüdüğü yerde yakalamak.',
  },
  {
    slug: 'satis', name: 'Satış ve Hedef', short: 'Bugün nasıl gidiyor?', status: 'Hazır',
    line: 'Günlük satış, hedef, çek, sepet, kanal ve saat.',
    question: 'Bugün ve ay nasıl gidiyor, hangi şube geride?',
    desc: 'Günlük satış, hedef, gerçekleşme ve ay sonu gidişatı. Çek sayısı, sepet, ürün/çek, kanal ve saat kırılımları; geçen hafta, ay ve yılla.',
    parts: ['Satış özeti', 'Hedef · ACH · GAP', 'Şube karşılaştırması', 'Çek ve sepet', 'Kanal ve zaman', 'Şube hedefi simülasyonu', 'Kanal kârlılığı'],
    who: 'Satış ve operasyon yöneticileri, şube müdürleri',
    value: 'Ay içinde müdahale edecek kadar erken uyarı.',
  },
  {
    slug: 'urun', name: 'Ürün ve Fiyat', short: 'Neyi satmaya değer?', status: 'Hazır',
    line: 'Ürün kârlılığı, fiyat ve maliyet endeksleri.',
    question: 'Hangi ürün kazandırıyor, fiyatlarımız enflasyonun gerisinde mi?',
    desc: 'Ürün ürün ciro, adet ve katkı; artan, azalan, yeni ve biten ürünler. Menü fiyat ve reçete maliyet endeksleri, TÜİK verisinin yanında.',
    parts: ['Ürün kârlılığı', 'Ürün kartı', 'Ürün ve kategori', 'Fiyat endeksleri', 'Pareto ve yıldız ürünler', 'Kategori grupları'],
    who: 'Ürün, menü ve satın alma sorumluları',
    value: 'Fiyat ve menü kararlarını kanıtla vermek.',
  },
  {
    slug: 'zayi', name: 'Zayi ve Stok', short: 'Ürünü nerede kaybediyoruz?', status: 'Hazır',
    line: 'Zayi, transfer, stok sayımı ve reçete kontrolü.',
    question: 'Nerede ve neden zayi veriyoruz, sayım reçeteyle tutuyor mu?',
    desc: 'Zayi satış değeri ve maliyetiyle, operasyon standardı ve barajına karşı. Şubeler arası transfer rotaları ve sayımdan çıkan gerçek tüketimin reçeteyle karşılaştırması.',
    parts: ['Zayi performansı', 'Ürün bazlı zayi', 'Fire ve zayi nedenleri', 'Transferler', 'Stok sayımı', 'Operasyon kontrolü'],
    who: 'Operasyon ve merkez üretim ekipleri',
    value: 'Kaybı görünür kılıp en çok kaçan ürün ve şubeye odaklanmak.',
  },
  {
    slug: 'prim', name: 'Prim ve Performans', short: 'Kim ne kadar katkı veriyor?', status: 'Hazır',
    line: 'Şube şube prim kartları ve puanlar.',
    question: 'Her şube prim sisteminde kaç puan alıyor?',
    desc: 'Şube şube prim kartları: ciro katkısı, zayi ve ikram katkısı ve durum. Ayın KPI hedefleri ve değişiklik geçmişi.',
    parts: ['Prim kartları', 'KPI hedefleri', 'Şube karneleri', 'Hedef değişiklik geçmişi'],
    who: 'Yönetim ve şube müdürleri',
    value: 'Ekibi doğru şeye, kârlı satışa yöneltmek.',
  },
  {
    slug: 'musteri', name: 'Müşteri Deneyimi', short: 'Misafir ne diyor?', status: 'Hazır',
    line: 'Google yorumları, puan ve cevap süresi.',
    question: 'Google yorumları ne diyor, zamanında cevap veriyor muyuz?',
    desc: 'Şube şube puan, düşük puan payı, 48 saat içinde cevap payı ve cevapsız yorumlar tek listede.',
    parts: ['Puan ve dağılım', 'Düşük puan payı', '48 saatte cevap', 'Cevapsız yorumlar'],
    who: 'Operasyon, pazarlama, şube müdürleri',
    value: 'Misafir şikâyetini büyümeden yakalamak.',
  },
  {
    slug: 'isler', name: 'İşler', short: 'Kim neyi ne zaman yapacak?', status: 'Hazır',
    line: 'Sahibi ve takibi olan görev ve projeler.',
    question: 'Kim neyi ne zaman yapacak, nerede kaldı?',
    desc: 'Ekipler arası görev ve proje takibi: sahibi, tarihi ve durumu belli işler. Rakamdan çıkan aksiyon aynı platformda takip edilir.',
    parts: ['Görevler', 'Projeler', 'Sahip ve tarih', 'Takip ve hatırlatma'],
    who: 'Herkes',
    value: 'Kararın aksiyona, aksiyonun sonuca dönmesi.',
  },
  {
    slug: 'asistan', name: 'Yapay zekâ asistanı', short: 'Türkçe sorun, cevap alın', status: 'Hazır',
    line: 'Rakamlarınıza Türkçe soru sorun.',
    question: 'Geçen ay hangi şubede zayi neden arttı?',
    desc: 'Ekranlardaki aynı veriyi okuyan bir asistan. Türkçe sorarsınız, kaynağı ve tanımıyla cevap verir.',
    parts: ['Doğal dilde soru', 'Kaynaklı cevap', 'Tanım ve güven bilgisi', 'Rolünüzün izin verdiği veri'],
    who: 'Ekranlarda gezinmek yerine sormayı seven herkes',
    value: 'Bir sorunun cevabına ekran ekran aramadan ulaşmak.',
  },
  {
    slug: 'guven', name: 'Veri ve Güven', short: 'Rakamlara güvenebilir miyiz?', status: 'Hazır',
    line: 'Kontroller, kaynak tazeliği, tanım sözlüğü.',
    question: 'Bu rakam nereden geldi, ne kadar taze, ne kadar kesin?',
    desc: 'Platformun temeli: her yüklemede çalışan kontroller, kaynak tazeliği, tanım sözlüğü ve cevap bekleyen varsayımlar.',
    parts: ['Veri güvencesi', 'Kaynak tazeliği', 'Tanım sözlüğü', 'Kesinleştirilecekler', 'Açık sorular', 'Uygulama haritası'],
    who: 'Herkes, özellikle finans',
    value: 'Toplantıda rakamı değil, kararı tartışmak.',
  },
  {
    slug: 'ik', name: 'İnsan Kaynakları', short: 'Ekip nasıl?', status: 'Yakında',
    line: 'Uçtan uca personel süreçleri.',
    question: 'Ekibimiz nasıl, kimi nerede kaybediyoruz?',
    desc: 'Uçtan uca İK süreçleri. Bugün çalışan memnuniyeti anketleri konu ve grup bazında, son iki anketin değişimiyle birlikte hazır.',
    parts: ['Çalışan memnuniyeti', 'Personel kayıtları', 'Hedef ve takip', 'Şube kadroları'],
    who: 'İK ve yönetim',
    value: 'Ekip sorunlarını ciroya yansımadan görmek.',
  },
  {
    slug: 'satin-alma', name: 'Satın Alma', short: 'Neyi kaça alıyoruz?', status: 'Planlanıyor',
    line: 'Tedarikçi, sipariş ve fiyat takibi.',
    question: 'Neyi kimden, kaça alıyoruz ve fiyat nasıl değişiyor?',
    desc: 'Tedarikçi, sipariş ve alış fiyatı takibi; reçete maliyetiyle aynı veride.',
    parts: ['Tedarikçiler', 'Siparişler', 'Alış fiyatı seyri'],
    who: 'Satın alma ve finans',
    value: 'Maliyet artışını kaynağında yakalamak.',
  },
  {
    slug: 'uretim', name: 'Üretim Planlama', short: 'Ne kadar üretmeli?', status: 'Planlanıyor',
    line: 'Merkez mutfak için talebe göre üretim.',
    question: 'Merkez mutfak yarın ne kadar üretmeli?',
    desc: 'Şube satış ve zayi verisinden merkez üretim için talep tahmini.',
    parts: ['Talep tahmini', 'Üretim listesi', 'Şube sevkiyatı'],
    who: 'Merkez üretim',
    value: 'Az üretip satış kaçırmamak, çok üretip zayi vermemek.',
  },
];
