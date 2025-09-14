import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Users, 
  Award, 
  BookOpen,
  Target,
  Heart,
  Lightbulb,
  Building
} from 'lucide-react';
import schoolBuilding from '@/assets/school-building.jpg';

const Profile = () => {
  const history = [
    { year: '2003', event: 'Didirikan sebagai SMA Bina Prestasi dengan 3 kelas dan 90 siswa' },
    { year: '2008', event: 'Meraih akreditasi A dari Badan Akreditasi Nasional Sekolah' },
    { year: '2012', event: 'Pembangunan gedung baru dan fasilitas laboratorium modern' },
    { year: '2015', event: 'Menjadi sekolah rujukan nasional untuk program STEM' },
    { year: '2018', event: 'Meraih ISO 9001:2015 untuk sistem manajemen mutu' },
    { year: '2020', event: 'Implementasi pembelajaran digital dan hybrid learning' },
    { year: '2023', event: 'Meraih 50+ prestasi tingkat nasional dan internasional' }
  ];

  const organizationStructure = [
    { position: 'Kepala Sekolah', name: 'Dr. Siti Nurhaliza, M.Pd', department: 'Kepemimpinan' },
    { position: 'Wakil Kepala Kurikulum', name: 'Ahmad Suryadi, S.Pd, M.Ed', department: 'Kurikulum' },
    { position: 'Wakil Kepala Kesiswaan', name: 'Maria Dewi, S.Pd, M.Pd', department: 'Kesiswaan' },
    { position: 'Wakil Kepala Sarana', name: 'Budi Santoso, S.T, M.T', department: 'Sarana & Prasarana' },
    { position: 'Kepala TU', name: 'Rina Kartika, S.E', department: 'Tata Usaha' },
    { position: 'Koordinator BP/BK', name: 'Psikolog Lisa Amelia, M.Psi', department: 'Bimbingan Konseling' }
  ];

  const achievements = [
    'Sekolah Rujukan Nasional Program STEM',
    'ISO 9001:2015 Sistem Manajemen Mutu',
    'Akreditasi A dari BAN-S/M',
    'Sekolah Adiwiyata Tingkat Nasional',
    'Digital School Award 2023',
    'Best Innovation in Education 2022'
  ];

  return (
    <div className="min-h-screen py-8">
      {/* Header */}
      <section className="bg-gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Profil Sekolah</h1>
            <p className="text-xl text-primary-foreground/90">
              Mengenal lebih dekat SMA Bina Prestasi
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        {/* Overview Card */}
        <Card className="mb-12 card-elevated border-0">
          <CardContent className="p-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-primary mb-6">SMA Bina Prestasi</h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  SMA Bina Prestasi adalah institusi pendidikan menengah atas yang berdedikasi 
                  untuk menghasilkan lulusan berkualitas dengan karakter kuat, prestasi akademik 
                  tinggi, dan kesiapan menghadapi tantangan global.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="text-primary" size={20} />
                    <span className="text-muted-foreground">Didirikan: 2003</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="text-primary" size={20} />
                    <span className="text-muted-foreground">1,200+ Siswa</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Award className="text-primary" size={20} />
                    <span className="text-muted-foreground">Akreditasi A</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <BookOpen className="text-primary" size={20} />
                    <span className="text-muted-foreground">25+ Program</span>
                  </div>
                </div>
              </div>
              <div>
                <img 
                  src={schoolBuilding} 
                  alt="Gedung SMA Bina Prestasi" 
                  className="rounded-lg shadow-lg w-full h-auto"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vision, Mission & Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="card-elevated border-0">
            <CardHeader className="text-center pb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
                <Target size={32} className="text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl text-primary">Visi</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground leading-relaxed">
                Menjadi sekolah unggulan yang menghasilkan lulusan berkarakter, berprestasi, 
                dan siap menghadapi tantangan global dengan landasan nilai-nilai Pancasila.
              </p>
            </CardContent>
          </Card>

          <Card className="card-elevated border-0">
            <CardHeader className="text-center pb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
                <Heart size={32} className="text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl text-primary">Misi</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-muted-foreground space-y-2 text-sm">
                <li>• Menyelenggarakan pendidikan berkualitas dan berkarakter</li>
                <li>• Mengembangkan potensi akademik dan non-akademik siswa</li>
                <li>• Membangun budaya inovasi dan kreativitas</li>
                <li>• Menyiapkan lulusan yang kompetitif global</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="card-elevated border-0">
            <CardHeader className="text-center pb-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-4">
                <Lightbulb size={32} className="text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl text-primary">Nilai</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Badge variant="secondary" className="w-full justify-center py-2">Integritas</Badge>
                <Badge variant="secondary" className="w-full justify-center py-2">Inovasi</Badge>
                <Badge variant="secondary" className="w-full justify-center py-2">Inklusif</Badge>
                <Badge variant="secondary" className="w-full justify-center py-2">Inspiratif</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* History */}
        <Card className="mb-12 card-elevated border-0">
          <CardHeader>
            <CardTitle className="text-3xl text-primary flex items-center">
              <Calendar className="mr-3" size={32} />
              Sejarah Sekolah
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {history.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground font-bold text-sm">{item.year.slice(-2)}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-lg font-semibold text-primary mb-1">{item.year}</div>
                    <p className="text-muted-foreground">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Organization Structure */}
        <Card className="mb-12 card-elevated border-0">
          <CardHeader>
            <CardTitle className="text-3xl text-primary flex items-center">
              <Building className="mr-3" size={32} />
              Struktur Organisasi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {organizationStructure.map((person, index) => (
                <Card key={index} className="border border-border">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Users size={24} className="text-primary-foreground" />
                    </div>
                    <h3 className="font-semibold text-primary mb-2">{person.position}</h3>
                    <p className="text-muted-foreground mb-2">{person.name}</p>
                    <Badge variant="outline">{person.department}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="mb-12 card-elevated border-0">
          <CardHeader>
            <CardTitle className="text-3xl text-primary flex items-center">
              <Award className="mr-3" size={32} />
              Prestasi & Penghargaan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-secondary rounded-lg">
                  <Award className="text-accent flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">{achievement}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;