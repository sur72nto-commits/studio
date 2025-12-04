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
  {
    id: "1",
    title: "Iqro' & Dasar Mengaji",
    description: "Mulai dari nol hingga bisa membaca Al-Qur'an dengan lancar.",
    image: PlaceHolderImages.find((img) => img.id === "course-1"),
    category: "Pemula",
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