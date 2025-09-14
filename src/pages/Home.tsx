import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Users, 
  Trophy, 
  BookOpen, 
  ArrowRight,
  Target,
  Heart,
  Lightbulb
} from 'lucide-react';
import heroStudents from '@/assets/hero-students.jpg';
import schoolBuilding from '@/assets/school-building.jpg';

const Home = () => {
  const stats = [
    { icon: GraduationCap, number: '1,200+', label: 'Siswa Aktif' },
    { icon: Users, number: '80+', label: 'Tenaga Pendidik' },
    { icon: Trophy, number: '150+', label: 'Prestasi Diraih' },
    { icon: BookOpen, number: '25+', label: 'Program Unggulan' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Visi',
      description: 'Menjadi sekolah unggulan yang menghasilkan lulusan berkarakter, berprestasi, dan siap menghadapi tantangan global.'
    },
    {
      icon: Heart,
      title: 'Misi',
      description: 'Menyelenggarakan pendidikan berkualitas dengan pendekatan holistik untuk mengembangkan potensi akademik dan non-akademik siswa.'
    },
    {
      icon: Lightbulb,
      title: 'Nilai',
      description: 'Integritas, Inovasi, Inklusif, dan Inspiratif dalam setiap aspek pendidikan dan pembelajaran.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-primary-foreground">
        <div className="absolute inset-0">
          <img 
            src={heroStudents} 
            alt="Siswa SMA Bina Prestasi" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-hero opacity-80"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Selamat Datang di
              <span className="block text-accent-light">Nama Sekolah Anda</span>
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-primary-foreground/90 max-w-3xl mx-auto">
              Membangun generasi unggul dengan pendidikan berkualitas, karakter kuat, 
              dan inovasi berkelanjutan untuk masa depan yang gemilang.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white hover:text-primary transition-all">
                <Link to="/ppdb">
                  Daftar Sekarang
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white hover:text-primary transition-all">
                <Link to="/profil">Pelajari Lebih Lanjut</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center scale-in">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
                    <Icon size={32} className="text-primary-foreground" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="slide-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
                Tentang Nama Sekolah
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla et arcu vestibulum, 
                finibus erat blandit, vestibulum lorem. Aliquam ut sem orci. Donec sodales justo molestie 
                justo aliquet faucibus. Nam non orci et ante viverra egestas ac non elit. Aenean elementum 
                sapien ac elementum feugiat. Curabitur bibendum augue vel quam suscipit, a rhoncus arcu malesuada. 
                Morbi sit amet sapien eleifend, hendrerit augue sit amet, vulputate sapien. Morbi in lacus eget massa 
                aliquam faucibus.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Phasellus sed pellentesque tellus, nec iaculis elit. Donec quis sodales felis. Nullam eu cursus augue, 
                a feugiat tortor. Nullam cursus felis nec nisl molestie, et sollicitudin tellus maximus. Nullam ultrices 
                maximus suscipit. Pellentesque vitae ligula nec tellus malesuada molestie. Nulla malesuada varius lectus, 
                non eleifend tortor pulvinar eu.
              </p>
              <Button asChild className="bg-gradient-primary">
                <Link to="/profil">
                  Selengkapnya
                  <ArrowRight className="ml-2" size={16} />
                </Link>
              </Button>
            </div>
            <div className="slide-up">
              <img 
                src={schoolBuilding} 
                alt="Gedung SMA Bina Prestasi" 
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
              Visi, Misi & Nilai
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Fondasi kuat yang mengarahkan setiap langkah kami dalam memberikan pendidikan terbaik
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="card-elevated border-0 bg-card">
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-6">
                      <Icon size={32} className="text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-4">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Bergabunglah dengan Keluarga Besar Nama Sekolah Anda
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90">
            Wujudkan impian masa depan cemerlang bersama kami. Daftar sekarang dan rasakan 
            pengalaman pendidikan yang transformatif.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white hover:text-primary transition-all">
              <Link to="/ppdb">Daftar PPDB 2024</Link>
            </Button>
            <Button asChild size="lg" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white hover:text-primary transition-all">
              <Link to="/kontak">Hubungi Kami</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;