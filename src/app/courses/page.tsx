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
  {
    id: "1",
    title: "Iqro' & Dasar Mengaji",
    description: "Mulai dari nol hingga bisa membaca Al-Qur'an dengan lancar.",
    image: PlaceHolderImages.find((img) => img.id === "course-1"),
    category: "Pemula",
    duration: "3 Bulan",
    slug: "iqro-dasar-mengaji"
  },
  {
    id: "2",
    title: "Tahsin & Tajwid",
    description: "Perbaiki dan sempurnakan bacaan Al-Qur'an Anda.",
    image: PlaceHolderImages.find((img) => img.id === "course-2"),
    category: "Menengah",
    duration: "4 Bulan",
    slug: "tahsin-tajwid"
  },
  {
    id: "3",
    title: "Hafalan Juz 'Amma",
    description: "Panduan menghafal surat-surat pendek dengan mudah.",
    image: PlaceHolderImages.find((img) => img.id === "course-3"),
    category: "Lanjutan",
    duration: "6 Bulan",
    slug: "hafalan-juz-amma"
  },
  {
    id: "4",
    title: "Fiqih Ibadah",
    description: "Pahami dasar-dasar ibadah sehari-hari sesuai sunnah.",
    image: PlaceHolderImages.find((img) => img.id === "course-4"),
    category: "Umum",
    duration: "2 Bulan",
    slug: "fiqih-ibadah"
  },
    {
    id: "5",
    title: "Tadabbur Al-Qur'an",
    description: "Selami makna dan hikmah di balik ayat-ayat suci.",
    image: PlaceHolderImages.find((img) => img.id === "course-5"),
    category: "Lanjutan",
    duration: "5 Bulan",
    slug: "tadabbur-quran"
  },
  {
    id: "6",
    title: "Kelas Mengaji Anak",
    description: "Metode belajar yang menyenangkan untuk anak-anak.",
    image: PlaceHolderImages.find((img) => img.id === "course-6"),
    category: "Anak-anak",
    duration: "Fleksibel",
    slug: "mengaji-anak"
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
                <SelectItem value="pemula">Pemula</SelectItem>
                <SelectItem value="menengah">Menengah</SelectItem>
                <SelectItem value="lanjutan">Lanjutan</SelectItem>
                <SelectItem value="anak-anak">Anak-anak</SelectItem>
                <SelectItem value="umum">Umum</SelectItem>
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
