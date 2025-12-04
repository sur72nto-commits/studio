import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const allCourses = [
  // Kelas Dasar
  {
    id: "1",
    title: "Iqra' & Dasar Mengaji",
    description: "Mulai dari nol hingga bisa membaca Al-Qur'an dengan lancar menggunakan metode Iqra'.",
    image: PlaceHolderImages.find((img) => img.id === "course-1"),
    category: "Kelas Dasar",
    duration: "3 Bulan",
    slug: "iqro-dasar-mengaji",
    materials: [
        "Mengenal huruf hijaiyah",
        "Bentuk huruf di awal, tengah, akhir",
        "Cara menyambung huruf",
        "Harakat dasar (fathah, kasrah, dhammah)",
        "Tanwin",
        "Bacaan panjang pendek dasar",
    ]
  },
  {
    id: "2",
    title: "Tahsin Dasar",
    description: "Fokus pada perbaikan dasar makhraj dan sifat huruf untuk pemula.",
    image: PlaceHolderImages.find((img) => img.id === "course-2"),
    category: "Kelas Dasar",
    duration: "2 Bulan",
    slug: "tahsin-dasar",
    materials: [
        "Pengenalan Makharijul Huruf (Tempat Keluar Huruf)",
        "Pengenalan Sifatul Huruf (Sifat-sifat Huruf)",
        "Latihan pelafalan huruf tunggal",
        "Praktek pada surat-surat pendek",
    ]
  },
  {
    id: "3",
    title: "Belajar Huruf Hijaiyah Anak",
    description: "Metode belajar interaktif dan menyenangkan untuk mengenalkan huruf hijaiyah kepada anak-anak.",
    image: PlaceHolderImages.find((img) => img.id === "course-6"),
    category: "Kelas Dasar",
    duration: "Fleksibel",
    slug: "hijaiyah-anak",
    materials: [
        "Lagu dan permainan huruf hijaiyah",
        "Mewarnai dan menulis huruf",
        "Kisah-kisah islami singkat",
        "Pengenalan harakat dasar",
    ]
  },
  // Kelas Menengah
  {
    id: "4",
    title: "Tajwid Teori",
    description: "Mendalami teori dan hukum-hukum bacaan Al-Qur'an secara sistematis.",
    image: PlaceHolderImages.find((img) => img.id === "course-4"),
    category: "Kelas Menengah",
    duration: "4 Bulan",
    slug: "tajwid-teori",
     materials: [
      "Hukum Nun Mati dan Tanwin (Idzhar, Idgham, Iqlab, Ikhfa)",
      "Hukum Mim Mati",
      "Hukum Mad (Asli dan Far'i)",
      "Waqaf dan Ibtida' (Berhenti dan Memulai Bacaan)",
      "Gharib (Bacaan-bacaan khusus)",
    ]
  },
  {
    id: "5",
    title: "Tahsin Lanjutan",
    description: "Menyempurnakan bacaan dengan penerapan makhraj, sifat, dan hukum tajwid yang lebih kompleks.",
    image: PlaceHolderImages.find((img) => img.id === "course-2"),
    category: "Kelas Menengah",
    duration: "4 Bulan",
    slug: "tahsin-lanjutan",
     materials: [
        "Detail Makhraj & Sifat Huruf",
        "Qalqalah, Ikhfa, Idzhar, Idgham",
        "Tingkatan Mad (Panjang Pendek)",
        "Latihan perbaikan bacaan per ayat",
    ]
  },
  {
    id: "6",
    title: "Membaca Al-Qur'an Tartil",
    description: "Belajar membaca Al-Qur'an dengan irama yang pelan, jelas, dan sesuai kaidah tajwid.",
    image: PlaceHolderImages.find((img) => img.id === "course-5"),
    category: "Kelas Menengah",
    duration: "5 Bulan",
    slug: "membaca-tartil",
     materials: [
        "Memperbaiki makhraj huruf",
        "Belajar ketukan & ritme murattal",
        "Latihan membaca juz 1–30 secara bertahap",
    ]
  },
  // Kelas Lanjutan
  {
    id: "7",
    title: "Tahfidz (Menghafal Al-Qur'an)",
    description: "Program intensif untuk menghafal Al-Qur'an dengan bimbingan dan metode yang efektif.",
    image: PlaceHolderImages.find((img) => img.id === "course-3"),
    category: "Kelas Lanjutan",
    duration: "Sesuai Target",
    slug: "tahfidz-quran",
    materials: [
        "Teknik murojaah (mengulang hafalan)",
        "Teknik menghafal efektif",
        "Target hafalan (Juz Amma, 5 Juz, 30 Juz)",
        "Manajemen hafalan harian",
    ]
  },
  {
    id: "8",
    title: "Tafsir Al-Qur'an",
    description: "Memahami makna, konteks, dan hikmah yang terkandung di dalam ayat-ayat Al-Qur'an.",
    image: PlaceHolderImages.find((img) => img.id === "course-5"),
    category: "Kelas Lanjutan",
    duration: "6 Bulan",
    slug: "tafsir-quran",
    materials: [
        "Tafsir ayat-ayat pilihan",
        "Tafsir Juz Amma",
        "Asbabun Nuzul (Sebab Turunnya Ayat)",
        "Tafsir tematik (aqidah, ibadah, akhlak)",
    ]
  },
  {
    id: "9",
    title: "Fiqih Ibadah",
    description: "Panduan praktis ibadah sehari-hari berdasarkan Al-Qur'an dan Sunnah.",
    image: PlaceHolderImages.find((img) => img.id === "course-4"),
    category: "Kelas Lanjutan",
    duration: "3 Bulan",
    slug: "fiqih-ibadah",
    materials: [
        "Thaharah (wudhu, mandi, tayammum)",
        "Shalat (wajib dan sunnah)",
        "Puasa, Zakat, Haji dan Umrah",
        "Fiqih wanita dan muamalah dasar",
    ]
  },
  {
    id: "10",
    title: "Akhlak & Etika Islami",
    description: "Mempelajari dan meneladani adab serta etika seorang muslim dalam kehidupan.",
    image: PlaceHolderImages.find((img) => img.id === "teacher-1"),
    category: "Kelas Lanjutan",
    duration: "2 Bulan",
    slug: "akhlak-islami",
     materials: [
        "Adab kepada guru, orang tua, dan sesama",
        "Akhlak sehari-hari",
        "Menjaga lisan",
        "Etika menuntut ilmu dan adab membaca Al-Qur’an",
    ]
  },
  {
    id: "11",
    title: "Sirah Nabawiyah",
    description: "Mengkaji perjalanan hidup dan dakwah Rasulullah SAW untuk diambil hikmahnya.",
    image: PlaceHolderImages.find((img) => img.id === "hero-1"),
    category: "Kelas Lanjutan",
    duration: "4 Bulan",
    slug: "sirah-nabawiyah",
     materials: [
        "Kisah hidup Rasulullah SAW dari lahir hingga wafat",
        "Perjalanan dakwah di Mekkah dan Madinah",
        "Perang-perang besar dalam Islam",
        "Hikmah dan pelajaran dari Sirah",
    ]
  },
];


export default function CourseDetailPage({ params }: { params: { id: string } }) {
    const course = allCourses.find(c => c.slug === params.id);

    if (!course) {
        return <div className="container mx-auto px-4 py-16 text-center">Program tidak ditemukan.</div>
    }

  return (
    <div className="bg-primary/5 py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
                <Badge className="bg-accent text-accent-foreground mb-4">{course.category}</Badge>
                <h1 className="font-headline text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl mb-4">{course.title}</h1>
                <p className="text-lg text-muted-foreground mb-8">{course.description}</p>
                
                {course.image && (
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8 shadow-lg">
                        <Image
                        src={course.image.imageUrl}
                        alt={course.image.description}
                        data-ai-hint={course.image.imageHint}
                        fill
                        className="object-cover"
                        />
                    </div>
                )}

                <h2 className="font-headline text-2xl font-bold text-primary-foreground mb-6">Materi yang Akan Dipelajari</h2>
                
                {course.materials ? (
                    <ul className="space-y-4">
                    {course.materials.map((material, index) => (
                        <li key={index} className="flex items-start">
                        <div className="flex-shrink-0">
                            <CheckCircle2 className="w-5 h-5 text-accent mt-1 mr-3" />
                        </div>
                        <span className="text-muted-foreground">{material}</span>
                        </li>
                    ))}
                    </ul>
                ) : (
                    <p className="text-muted-foreground">Detail materi untuk program ini akan segera tersedia.</p>
                )}
            </div>

            <div className="lg:col-span-1">
                <Card className="sticky top-24 shadow-2xl">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Detail Program</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between">
                            <span className="font-semibold text-muted-foreground">Kategori</span>
                            <Badge variant="secondary">{course.category}</Badge>
                        </div>
                         <div className="flex justify-between">
                            <span className="font-semibold text-muted-foreground">Durasi</span>
                            <span className="font-bold">{course.duration}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="font-semibold text-muted-foreground">Tingkat</span>
                            <span className="font-bold">{course.category}</span>
                        </div>
                        <p className="text-3xl font-bold text-center pt-4 text-primary">GRATIS</p>
                        <Button className="w-full" size="lg">Daftar Sekarang</Button>
                        <Button variant="outline" className="w-full">Tanya via WhatsApp</Button>
                    </CardContent>
                </Card>
            </div>

        </div>

      </div>
    </div>
  );
}
