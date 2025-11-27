import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { Search, Star, MapPin } from "lucide-react";

const allTeachers = [
  {
    id: "1",
    name: "Ustadz H. Abdullah",
    specialty: "Tahsin & Qira'at",
    avatar: PlaceHolderImages.find((img) => img.id === "teacher-1"),
    location: "Jakarta",
    rating: 5,
  },
  {
    id: "2",
    name: "Ustadzah Fatimah",
    specialty: "Iqro' & Fiqih Wanita",
    avatar: PlaceHolderImages.find((img) => img.id === "teacher-2"),
    location: "Bandung",
    rating: 5,
  },
  {
    id: "3",
    name: "Ustadz Ridwan",
    specialty: "Tafsir & Tadabbur",
    avatar: PlaceHolderImages.find((img) => img.id === "teacher-3"),
    location: "Surabaya",
    rating: 4,
  },
  {
    id: "4",
    name: "Ustadz Yusuf Ali",
    specialty: "Bahasa Arab & Nahwu",
    avatar: PlaceHolderImages.find((img) => img.id === "teacher-4"),
    location: "Yogyakarta",
    rating: 5,
  },
  {
    id: "5",
    name: "Ustadzah Aisyah",
    specialty: "Kelas Mengaji Anak",
    avatar: PlaceHolderImages.find((img) => img.id === "teacher-5"),
    location: "Medan",
    rating: 4,
  },
  {
    id: "6",
    name: "Ustadz Ibrahim",
    specialty: "Hifdzul Qur'an",
    avatar: PlaceHolderImages.find((img) => img.id === "teacher-6"),
    location: "Jakarta",
    rating: 5,
  },
];

export default function TeachersPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl">
            Temukan Guru Mengaji Anda
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Pilih dari guru-guru terbaik kami yang siap membimbing Anda.
          </p>
        </div>

        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative w-full md:w-1/2 lg:w-1/3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Cari nama guru..." className="pl-10" />
            </div>
            <Select>
              <SelectTrigger className="w-full md:w-auto">
                <SelectValue placeholder="Spesialisasi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Spesialisasi</SelectItem>
                <SelectItem value="tahsin">Tahsin & Qira'at</SelectItem>
                <SelectItem value="iqro">Iqro'</SelectItem>
                <SelectItem value="tafsir">Tafsir</SelectItem>
                <SelectItem value="fiqih">Fiqih</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full md:w-auto">
                <SelectValue placeholder="Lokasi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Lokasi</SelectItem>
                <SelectItem value="jakarta">Jakarta</SelectItem>
                <SelectItem value="bandung">Bandung</SelectItem>
                <SelectItem value="surabaya">Surabaya</SelectItem>
              </SelectContent>
            </Select>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {allTeachers.map((teacher) => (
            <Card key={teacher.id} className="text-center overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <CardContent className="p-6">
                <Avatar className="w-28 h-28 mx-auto mb-4 border-4 border-primary/20">
                  {teacher.avatar && (
                      <AvatarImage src={teacher.avatar.imageUrl} alt={teacher.name} data-ai-hint={teacher.avatar.imageHint} />
                  )}
                  <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h3 className="font-headline text-xl font-bold text-primary-foreground">{teacher.name}</h3>
                <p className="text-primary">{teacher.specialty}</p>
                <div className="flex justify-center items-center gap-2 mt-2 text-muted-foreground text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>{teacher.location}</span>
                </div>
                 <div className="flex justify-center mt-2 gap-1 text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < teacher.rating ? 'fill-current' : 'text-gray-300'}`}/>
                    ))}
                 </div>
              </CardContent>
              <CardFooter className="bg-primary/5 p-4">
                  <Button asChild variant="outline" className="w-full">
                      <Link href={`/teachers/${teacher.id}`}>Lihat Profil</Link>
                  </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
