import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { BookOpen, Star } from "lucide-react";

// Mock data, to be replaced by actual data fetching
const featuredCourses = [
  {
    id: "1",
    title: "Iqra' & Dasar Mengaji",
    description: "Mulai dari nol hingga bisa membaca Al-Qur'an dengan lancar menggunakan metode Iqra'.",
    image: PlaceHolderImages.find((img) => img.id === "course-1"),
    category: "Kelas Dasar",
    slug: "iqro-dasar-mengaji"
  },
  {
    id: "5",
    title: "Tahsin Lanjutan",
    description: "Menyempurnakan bacaan dengan penerapan makhraj, sifat, dan hukum tajwid yang lebih kompleks.",
    image: PlaceHolderImages.find((img) => img.id === "course-2"),
    category: "Kelas Menengah",
    slug: "tahsin-lanjutan"
  },
  {
    id: "7",
    title: "Tahfidz (Menghafal Al-Qur'an)",
    description: "Program intensif untuk menghafal Al-Qur'an dengan bimbingan dan metode yang efektif.",
    image: PlaceHolderImages.find((img) => img.id === "course-3"),
    category: "Kelas Lanjutan",
    slug: "tahfidz-quran"
  },
];

const featuredTeachers = [
  {
    id: "1",
    name: "Ustadz H. Abdullah",
    specialty: "Tahsin & Qira'at",
    avatar: PlaceHolderImages.find((img) => img.id === "teacher-1"),
  },
  {
    id: "2",
    name: "Ustadzah Fatimah",
    specialty: "Iqro' & Fiqih Wanita",
    avatar: PlaceHolderImages.find((img) => img.id === "teacher-2"),
  },
  {
    id: "3",
    name: "Ustadz Ridwan",
    specialty: "Tafsir & Tadabbur",
    avatar: PlaceHolderImages.find((img) => img.id === "teacher-3"),
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-1');
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-primary/10 py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl lg:text-7xl">
            Belajar Mengaji, Kapan Saja, Di Mana Saja
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
            Temukan guru mengaji terbaik dan pilih program yang sesuai dengan
            kebutuhan Anda bersama Jilen.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/courses">Lihat Pilihan Kelas</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/register">Daftar Sekarang</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold text-center text-primary-foreground md:text-4xl">
            Program Pilihan
          </h2>
          <p className="mt-4 text-center max-w-2xl mx-auto text-muted-foreground">
            Pilih dari berbagai program kami yang dirancang untuk setiap tingkatan.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <Card key={course.id} className="flex flex-col overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
                <CardHeader className="p-0">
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
                </CardHeader>
                <CardContent className="flex-grow p-6">
                  <Badge variant="secondary" className="mb-2 bg-accent/20 text-accent-foreground/80">{course.category}</Badge>
                  <CardTitle className="font-headline text-xl font-bold">{course.title}</CardTitle>
                  <CardDescription className="mt-2">{course.description}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full bg-primary text-primary-foreground">
                    <Link href={`/courses/${course.slug}`}>Pilih Kelas</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="link" className="text-lg text-primary hover:text-primary/80">
                <Link href="/courses">Lihat Semua Program →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Teachers Section */}
      <section className="py-16 sm:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold text-center text-primary-foreground md:text-4xl">
            Guru Profesional Kami
          </h2>
           <p className="mt-4 text-center max-w-2xl mx-auto text-muted-foreground">
            Belajar dari para ahli yang berdedikasi dan berpengalaman.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTeachers.map((teacher) => (
              <Card key={teacher.id} className="text-center shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <CardContent className="p-6">
                  <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary/20">
                    {teacher.avatar && (
                        <AvatarImage src={teacher.avatar.imageUrl} alt={teacher.name} data-ai-hint={teacher.avatar.imageHint} />
                    )}
                    <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-headline text-xl font-bold text-primary-foreground">{teacher.name}</h3>
                  <p className="text-primary">{teacher.specialty}</p>
                   <div className="flex justify-center mt-2 gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 fill-current"/>
                   </div>
                </CardContent>
                <CardFooter>
                    <Button asChild variant="outline" className="w-full">
                        <Link href={`/teachers/${teacher.id}`}>Lihat Profil</Link>
                    </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild variant="link" className="text-lg text-primary hover:text-primary/80">
                <Link href="/teachers">Lihat Semua Guru →</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
