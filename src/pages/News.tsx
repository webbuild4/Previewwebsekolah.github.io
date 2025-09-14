import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Calendar, 
  User, 
  Search, 
  Trophy, 
  BookOpen, 
  Users, 
  Megaphone,
  Image as ImageIcon,
  Play,
  ArrowRight
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const News = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const newsArticles = [
    {
      id: 1,
      title: 'SMA Bina Prestasi Raih Juara 1 Olimpiade Sains Nasional 2024',
      excerpt: 'Tim Olimpiade Fisika SMA Bina Prestasi berhasil meraih medali emas dalam kompetisi OSN tingkat nasional yang diselenggarakan di Surabaya.',
      category: 'Prestasi',
      date: '2024-03-15',
      author: 'Admin',
      image: '🏆',
      featured: true
    },
    {
      id: 2,
      title: 'Peluncuran Program STEM Center Terbaru',
      excerpt: 'SMA Bina Prestasi meresmikan fasilitas STEM Center dengan peralatan laboratorium tercanggih untuk mendukung pembelajaran abad 21.',
      category: 'Fasilitas',
      date: '2024-03-10',
      author: 'Admin',
      image: '🔬',
      featured: true
    },
    {
      id: 3,
      title: 'Kerjasama dengan Universitas Ternama untuk Program Dual Enrollment',
      excerpt: 'Program kerjasama memungkinkan siswa kelas 12 mengambil mata kuliah sambil menyelesaikan pendidikan SMA.',
      category: 'Akademik',
      date: '2024-03-08',
      author: 'Admin',
      image: '🎓',
      featured: false
    },
    {
      id: 4,
      title: 'Festival Seni dan Budaya 2024 Sukses Digelar',
      excerpt: 'Acara tahunan yang menampilkan kreativitas siswa dalam berbagai bidang seni dan pelestarian budaya nusantara.',
      category: 'Kegiatan',
      date: '2024-03-05',
      author: 'Admin',
      image: '🎨',
      featured: false
    },
    {
      id: 5,
      title: 'Tim Robotika Wakili Indonesia di Kompetisi Internasional',
      excerpt: 'Prestasi membanggakan dari tim robotika SMA Bina Prestasi yang akan bertanding di World Robot Olympiad.',
      category: 'Prestasi',
      date: '2024-03-01',
      author: 'Admin',
      image: '🤖',
      featured: false
    },
    {
      id: 6,
      title: 'Program Beasiswa Penuh untuk Siswa Berprestasi',
      excerpt: 'Pembukaan pendaftaran beasiswa akademik dan non-akademik untuk siswa yang memenuhi kriteria.',
      category: 'Beasiswa',
      date: '2024-02-28',
      author: 'Admin',
      image: '💰',
      featured: false
    }
  ];

  const announcements = [
    {
      id: 1,
      title: 'Libur Nasional dan Hari Besar Keagamaan',
      date: '2024-03-20',
      type: 'info',
      urgent: false
    },
    {
      id: 2,
      title: 'Ujian Tengah Semester Genap 2024',
      date: '2024-04-15',
      type: 'exam',
      urgent: true
    },
    {
      id: 3,
      title: 'Pendaftaran Ekstrakurikuler Semester Genap',
      date: '2024-03-25',
      type: 'activity',
      urgent: false
    },
    {
      id: 4,
      title: 'Workshop Digital Literacy untuk Orang Tua',
      date: '2024-04-05',
      type: 'workshop',
      urgent: false
    }
  ];

  const gallery = [
    { type: 'image', title: 'Kegiatan Laboratorium Kimia', thumbnail: '🧪' },
    { type: 'image', title: 'Upacara Hari Pendidikan Nasional', thumbnail: '🇮🇩' },
    { type: 'video', title: 'Profile Sekolah 2024', thumbnail: '📹' },
    { type: 'image', title: 'Lomba Cerdas Cermat', thumbnail: '🧠' },
    { type: 'image', title: 'Kegiatan Pramuka', thumbnail: '⚜️' },
    { type: 'video', title: 'Virtual Tour Fasilitas', thumbnail: '🏫' }
  ];

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'prestasi': return 'bg-yellow-100 text-yellow-800';
      case 'akademik': return 'bg-blue-100 text-blue-800';
      case 'kegiatan': return 'bg-green-100 text-green-800';
      case 'fasilitas': return 'bg-purple-100 text-purple-800';
      case 'beasiswa': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAnnouncementColor = (type: string) => {
    switch (type) {
      case 'exam': return 'bg-red-100 text-red-800 border-red-200';
      case 'activity': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'workshop': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen py-8">
      {/* Header */}
      <section className="bg-gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Berita & Pengumuman</h1>
            <p className="text-xl text-primary-foreground/90">
              Informasi terkini seputar kegiatan dan prestasi sekolah
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        {/* Search Bar */}
        <Card className="mb-8 card-elevated border-0">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
                <Input 
                  placeholder="Cari berita atau pengumuman..." 
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button 
                className="bg-gradient-primary"
                onClick={() => {
                  console.log('Searching for:', searchQuery);
                  // Implement search functionality here
                }}
              >
                <Search size={16} className="mr-2" />
                Cari
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Featured News */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">Berita Utama</h2>
              <div className="space-y-6">
                {newsArticles.filter(article => article.featured).map((article) => (
                  <Card key={article.id} className="card-elevated border-0 overflow-hidden">
                    <CardContent className="p-0">
                      <div className="grid md:grid-cols-3 gap-0">
                        <div className="bg-gradient-primary flex items-center justify-center text-4xl">
                          {article.image}
                        </div>
                        <div className="md:col-span-2 p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <Badge className={getCategoryColor(article.category)}>
                              {article.category}
                            </Badge>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Calendar size={14} className="mr-1" />
                              {new Date(article.date).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                          <h3 className="text-xl font-bold text-primary mb-3">{article.title}</h3>
                          <p className="text-muted-foreground mb-4">{article.excerpt}</p>
                          <Button 
                            variant="outline" 
                            size="sm"
                            asChild
                          >
                            <Link to={`/artikel/${article.id}`}>
                              Baca Selengkapnya
                              <ArrowRight size={14} className="ml-2" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Regular News */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">Berita Lainnya</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {newsArticles.filter(article => !article.featured).map((article) => (
                  <Card key={article.id} className="card-elevated border-0">
                    <CardContent className="p-6">
                      <div className="text-4xl text-center mb-4 bg-secondary rounded-lg py-4">
                        {article.image}
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className={getCategoryColor(article.category)} variant="secondary">
                          {article.category}
                        </Badge>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar size={14} className="mr-1" />
                          {new Date(article.date).toLocaleDateString('id-ID')}
                        </div>
                      </div>
                      <h3 className="font-bold text-primary mb-3 line-clamp-2">{article.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="p-0 h-auto text-accent hover:text-accent-light"
                        asChild
                      >
                        <Link to={`/artikel/${article.id}`}>
                          Baca Selengkapnya
                          <ArrowRight size={14} className="ml-1" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Important Announcements */}
            <Card className="card-elevated border-0">
              <CardHeader>
                <CardTitle className="text-xl text-primary flex items-center">
                  <Megaphone className="mr-2" size={20} />
                  Pengumuman Penting
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {announcements.map((announcement) => (
                    <div 
                      key={announcement.id} 
                      className={`p-4 rounded-lg border ${getAnnouncementColor(announcement.type)} ${
                        announcement.urgent ? 'ring-2 ring-red-300' : ''
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-sm">{announcement.title}</h4>
                        {announcement.urgent && (
                          <Badge variant="destructive" className="text-xs">URGENT</Badge>
                        )}
                      </div>
                      <div className="flex items-center text-xs opacity-75">
                        <Calendar size={12} className="mr-1" />
                        {new Date(announcement.date).toLocaleDateString('id-ID')}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Photo & Video Gallery */}
            <Card className="card-elevated border-0">
              <CardHeader>
                <CardTitle className="text-xl text-primary flex items-center">
                  <ImageIcon className="mr-2" size={20} />
                  Galeri Foto & Video
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {gallery.map((item, index) => (
                    <div 
                      key={index} 
                      className="relative group cursor-pointer"
                      onClick={() => {
                        console.log('Opening gallery item:', item.title);
                        // Open gallery item
                      }}
                    >
                      <div className="aspect-square bg-secondary rounded-lg flex items-center justify-center text-2xl hover:bg-secondary/80 transition-colors">
                        {item.type === 'video' && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Play className="text-primary" size={24} />
                          </div>
                        )}
                        {item.thumbnail}
                      </div>
                      <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{item.title}</p>
                    </div>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  className="w-full mt-4"
                  onClick={() => {
                    console.log('Opening full gallery');
                    // Navigate to full gallery
                  }}
                >
                  Lihat Semua Galeri
                </Button>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="card-elevated border-0">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Tautan Cepat</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start" 
                    size="sm"
                    asChild
                  >
                    <Link to="/profil">
                      <Trophy className="mr-2" size={16} />
                      Prestasi Siswa
                    </Link>
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start" 
                    size="sm"
                    asChild
                  >
                    <Link to="/akademik">
                      <BookOpen className="mr-2" size={16} />
                      Program Akademik
                    </Link>
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start" 
                    size="sm"
                    onClick={() => {
                      console.log('Opening extracurricular activities');
                      // Navigate to extracurricular page
                    }}
                  >
                    <Users className="mr-2" size={16} />
                    Kegiatan Ekstrakurikuler
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start" 
                    size="sm"
                    onClick={() => {
                      console.log('Opening academic calendar');
                      // Navigate to academic calendar
                    }}
                  >
                    <Calendar className="mr-2" size={16} />
                    Kalender Akademik
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <Card className="mt-12 bg-gradient-hero text-primary-foreground border-0">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Berlangganan Newsletter</h2>
            <p className="text-primary-foreground/90 mb-6">
              Dapatkan update terbaru tentang kegiatan dan prestasi sekolah langsung di email Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                placeholder="Masukkan email Anda" 
                className="bg-primary-foreground text-primary"
              />
              <Button 
                className="bg-accent hover:bg-accent-light text-accent-foreground"
                onClick={() => {
                  console.log('Newsletter subscription clicked');
                  // Handle newsletter subscription
                }}
              >
                Berlangganan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default News;