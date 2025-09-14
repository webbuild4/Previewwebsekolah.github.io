import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BookOpen, 
  Microscope, 
  Calculator, 
  Globe, 
  Palette, 
  Music, 
  Trophy,
  Clock,
  Calendar,
  Users
} from 'lucide-react';

const Academic = () => {
  const curriculum = [
    {
      category: 'Mata Pelajaran Wajib',
      subjects: [
        'Pendidikan Agama dan Budi Pekerti',
        'Pendidikan Pancasila dan Kewarganegaraan',
        'Bahasa Indonesia',
        'Matematika',
        'Sejarah Indonesia',
        'Bahasa Inggris'
      ]
    },
    {
      category: 'Kelompok Peminatan IPA',
      subjects: [
        'Matematika Peminatan',
        'Biologi',
        'Fisika',
        'Kimia'
      ]
    },
    {
      category: 'Kelompok Peminatan IPS',
      subjects: [
        'Geografi',
        'Sejarah',
        'Sosiologi',
        'Ekonomi'
      ]
    },
    {
      category: 'Kelompok Peminatan Bahasa',
      subjects: [
        'Bahasa dan Sastra Indonesia',
        'Bahasa dan Sastra Inggris',
        'Bahasa Arab/Mandarin',
        'Antropologi'
      ]
    }
  ];

  const programs = [
    {
      icon: Microscope,
      title: 'Program STEM',
      description: 'Pembelajaran Science, Technology, Engineering, dan Mathematics terintegrasi dengan praktik laboratorium modern.',
      features: ['Lab Fisika Modern', 'Lab Kimia Digital', 'Lab Biologi Molekuler', 'Robotika & AI']
    },
    {
      icon: Globe,
      title: 'Program Bahasa Internasional',
      description: 'Pengembangan kemampuan bahasa asing dengan sertifikasi internasional.',
      features: ['TOEFL Preparation', 'IELTS Training', 'Bahasa Mandarin HSK', 'Native Speaker']
    },
    {
      icon: Palette,
      title: 'Program Seni & Kreativitas',
      description: 'Mengembangkan bakat seni dan kreativitas siswa melalui berbagai media.',
      features: ['Seni Rupa', 'Musik & Band', 'Teater & Drama', 'Digital Art']
    },
    {
      icon: Trophy,
      title: 'Program Olimpiade',
      description: 'Pembinaan siswa berbakat untuk kompetisi akademik tingkat nasional dan internasional.',
      features: ['OSN Preparation', 'International Olympiad', 'Research Project', 'Academic Coaching']
    }
  ];

  const schedule = [
    { time: '07:00 - 07:15', activity: 'Literasi & Doa Pagi', type: 'daily' },
    { time: '07:15 - 08:00', activity: 'Mata Pelajaran 1', type: 'lesson' },
    { time: '08:00 - 08:45', activity: 'Mata Pelajaran 2', type: 'lesson' },
    { time: '08:45 - 09:30', activity: 'Mata Pelajaran 3', type: 'lesson' },
    { time: '09:30 - 09:45', activity: 'Istirahat', type: 'break' },
    { time: '09:45 - 10:30', activity: 'Mata Pelajaran 4', type: 'lesson' },
    { time: '10:30 - 11:15', activity: 'Mata Pelajaran 5', type: 'lesson' },
    { time: '11:15 - 12:00', activity: 'Mata Pelajaran 6', type: 'lesson' },
    { time: '12:00 - 12:30', activity: 'Istirahat & Sholat', type: 'break' },
    { time: '12:30 - 13:15', activity: 'Mata Pelajaran 7', type: 'lesson' },
    { time: '13:15 - 14:00', activity: 'Mata Pelajaran 8', type: 'lesson' },
    { time: '14:00 - 15:30', activity: 'Ekstrakurikuler', type: 'extra' }
  ];

  const events = [
    { date: '15 Oktober 2024', event: 'Ujian Tengah Semester Ganjil', type: 'exam' },
    { date: '20-22 Nov 2024', event: 'Study Tour & Field Trip', type: 'activity' },
    { date: '1-15 Des 2024', event: 'Ujian Akhir Semester Ganjil', type: 'exam' },
    { date: '18 Des 2024', event: 'Pembagian Rapor Semester Ganjil', type: 'report' },
    { date: '8 Jan 2025', event: 'Awal Semester Genap', type: 'academic' },
    { date: '15 Feb 2025', event: 'Pekan Kreativitas & Seni', type: 'activity' }
  ];

  return (
    <div className="min-h-screen py-8">
      {/* Header */}
      <section className="bg-gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Program Akademik</h1>
            <p className="text-xl text-primary-foreground/90">
              Kurikulum terdepan untuk masa depan gemilang
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        {/* Curriculum Overview */}
        <Card className="mb-12 card-elevated border-0">
          <CardHeader>
            <CardTitle className="text-3xl text-primary flex items-center">
              <BookOpen className="mr-3" size={32} />
              Kurikulum Merdeka
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              Kurikulum yang memberikan keleluasaan bagi siswa untuk mengembangkan potensi dan 
              minat sesuai dengan karakteristik dan kebutuhan masing-masing.
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {curriculum.map((group, index) => (
                <Card key={index} className="border border-border">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-primary">{group.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {group.subjects.map((subject, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start">
                          <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {subject}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Featured Programs */}
        <Card className="mb-12 card-elevated border-0">
          <CardHeader>
            <CardTitle className="text-3xl text-primary">Program Unggulan</CardTitle>
            <p className="text-muted-foreground">
              Program khusus yang dirancang untuk mengembangkan keunggulan kompetitif siswa
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              {programs.map((program, index) => {
                const Icon = program.icon;
                return (
                  <Card key={index} className="border border-border hover:shadow-lg transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                            <Icon size={24} className="text-primary-foreground" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-primary mb-2">{program.title}</h3>
                          <p className="text-muted-foreground mb-4">{program.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {program.features.map((feature, idx) => (
                              <Badge key={idx} variant="secondary">{feature}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Schedule & Events */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="card-elevated border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-primary flex items-center">
                <Clock className="mr-3" size={24} />
                Jadwal Harian
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {schedule.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        item.type === 'lesson' ? 'bg-primary' :
                        item.type === 'break' ? 'bg-accent' :
                        item.type === 'extra' ? 'bg-purple-500' : 'bg-green-500'
                      }`}></div>
                      <span className="font-medium text-primary">{item.time}</span>
                    </div>
                    <span className="text-muted-foreground text-sm">{item.activity}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="card-elevated border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-primary flex items-center">
                <Calendar className="mr-3" size={24} />
                Kalender Akademik
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {events.map((event, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-lg border border-border">
                    <div className="flex-shrink-0">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold ${
                        event.type === 'exam' ? 'bg-red-100 text-red-700' :
                        event.type === 'activity' ? 'bg-blue-100 text-blue-700' :
                        event.type === 'report' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'
                      }`}>
                        {event.date.split(' ')[0]}
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-primary">{event.event}</p>
                      <p className="text-sm text-muted-foreground">{event.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-hero text-primary-foreground border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Tertarik dengan Program Kami?</h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Bergabunglah dengan SMA Bina Prestasi dan rasakan pengalaman pembelajaran 
              yang inovatif dan inspiratif.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent-light text-accent-foreground">
                Daftar Sekarang
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Download Brosur
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Academic;