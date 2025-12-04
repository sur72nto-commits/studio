import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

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
  },
  {
    id: "2",
    title: "Tahsin Dasar",
    description: "Fokus pada perbaikan dasar makhraj dan sifat huruf untuk pemula.",
    image: PlaceHolderImages.find((img) => img.id === "course-2"),
    category: "Kelas Dasar",
    duration: "2 Bulan",
    slug: "tahsin-dasar",
  },
  {
    id: "3",
    title: "Belajar Huruf Hijaiyah Anak",
    description: "Metode belajar interaktif dan menyenangkan untuk mengenalkan huruf hijaiyah kepada anak-anak.",
    image: PlaceHolderImages.find((img) => img.id === "course-6"),
    category: "Kelas Dasar",
    duration: "Fleksibel",
    slug: "hijaiyah-anak",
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
  },
  {
    id: "5",
    title: "Tahsin Lanjutan",
    description: "Menyempurnakan bacaan dengan penerapan makhraj, sifat, dan hukum tajwid yang lebih kompleks.",
    image: PlaceHolderImages.find((img) => img.id === "course-2"),
    category: "Kelas Menengah",
    duration: "4 Bulan",
    slug: "tahsin-lanjutan",
  },
  {
    id: "6",
    title: "Membaca Al-Qur'an Tartil",
    description: "Belajar membaca Al-Qur'an dengan irama yang pelan, jelas, dan sesuai kaidah tajwid.",
    image: PlaceHolderImages.find((img) => img.id === "course-5"),
    category: "Kelas Menengah",
    duration: "5 Bulan",
    slug: "membaca-tartil",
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
  },
  {
    id: "8",
    title: "Tafsir Al-Qur'an",
    description: "Memahami makna, konteks, dan hikmah yang terkandung di dalam ayat-ayat Al-Qur'an.",
    image: PlaceHolderImages.find((img) => img.id === "course-5"),
    category: "Kelas Lanjutan",
    duration: "6 Bulan",
    slug: "tafsir-quran",
  },
  {
    id: "9",
    title: "Fiqih Ibadah",
    description: "Panduan praktis ibadah sehari-hari berdasarkan Al-Qur'an dan Sunnah.",
    image: PlaceHolderImages.find((img) => img.id === "course-4"),
    category: "Kelas Lanjutan",
    duration: "3 Bulan",
    slug: "fiqih-ibadah",
  },
  {
    id: "10",
    title: "Akhlak & Etika Islami",
    description: "Mempelajari dan meneladani adab serta etika seorang muslim dalam kehidupan.",
    image: PlaceHolderImages.find((img) => img.id === "teacher-1"),
    category: "Kelas Lanjutan",
    duration: "2 Bulan",
    slug: "akhlak-islami",
  },
  {
    id: "11",
    title: "Sirah Nabawiyah",
    description: "Mengkaji perjalanan hidup dan dakwah Rasulullah SAW untuk diambil hikmahnya.",
    image: PlaceHolderImages.find((img) => img.id === "hero-1"),
    category: "Kelas Lanjutan",
    duration: "4 Bulan",
    slug: "sirah-nabawiyah",
  },
];

export default function CoursesPage() {
  return (
    <div className="bg-primary/5">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl">
            Program Belajar Mengaji
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Temukan program yang paling cocok untuk perjalanan spiritual Anda.
          </p>
        </div>

        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative w-full md:w-1/2 lg:w-1/3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Cari program..." className="pl-10" />
            </div>
            <Select>
              <SelectTrigger className="w-full md:w-auto">
                <SelectValue placeholder="Kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                <SelectItem value="dasar">Kelas Dasar</SelectItem>
                <SelectItem value="menengah">Kelas Menengah</SelectItem>
                <SelectItem value="lanjutan">Kelas Lanjutan</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full md:w-auto">
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Terpopuler</SelectItem>
                <SelectItem value="newest">Terbaru</SelectItem>
                <SelectItem value="az">A-Z</SelectItem>
              </SelectContent>
            </Select>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {allCourses.map((course) => (
            <Card key={course.id} className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
              <CardHeader className="p-0 relative">
                {course.image && (
                  <Image
                    src={course.image.imageUrl}
                    alt={course.image.description}
                    data-ai-hint={course.image.imageHint}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                  />
                )}
                <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">{course.category}</Badge>
              </CardHeader>
              <CardContent className="flex-grow p-6">
                <CardTitle className="font-headline text-xl font-bold">{course.title}</CardTitle>
                <CardDescription className="mt-2">{course.description}</CardDescription>
                 <p className="text-sm text-muted-foreground mt-4">Durasi: {course.duration}</p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={`/courses/${course.slug}`}>Lihat Detail</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
