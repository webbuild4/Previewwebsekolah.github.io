import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  FileText, 
  Download, 
  CheckCircle, 
  Calendar, 
  DollarSign,
  Users,
  BookOpen,
  GraduationCap,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';

const PPDB = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    namaLengkap: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: '',
    agama: '',
    alamat: '',
    noTelepon: '',
    email: '',
    asalSekolah: '',
    nilaiRataRata: '',
    jurusan: '',
    namaOrangTua: '',
    pekerjaanOrangTua: '',
    noTeleponOrangTua: '',
    motivasi: ''
  });

  const requirements = [
    'Fotokopi Ijazah SMP/sederajat yang telah dilegalisir',
    'Fotokopi SKHUN (Surat Keterangan Hasil Ujian Nasional)',
    'Fotokopi Akta Kelahiran',
    'Fotokopi Kartu Keluarga (KK)',
    'Fotokopi KTP orang tua/wali',
    'Pas foto terbaru ukuran 3x4 sebanyak 6 lembar',
    'Surat keterangan sehat dari dokter',
    'Surat keterangan berkelakuan baik dari sekolah asal'
  ];

  const timeline = [
    { phase: 'Pendaftaran Online', date: '1 - 31 Januari 2024', status: 'active' },
    { phase: 'Verifikasi Berkas', date: '1 - 5 Februari 2024', status: 'upcoming' },
    { phase: 'Tes Seleksi', date: '10 - 12 Februari 2024', status: 'upcoming' },
    { phase: 'Pengumuman Hasil', date: '20 Februari 2024', status: 'upcoming' },
    { phase: 'Daftar Ulang', date: '25 - 28 Februari 2024', status: 'upcoming' }
  ];

  const tuitionFees = [
    { item: 'Uang Pangkal', amount: 'Rp 15.000.000', note: 'Dibayar sekali saat masuk' },
    { item: 'SPP Bulanan', amount: 'Rp 750.000', note: 'Dibayar setiap bulan' },
    { item: 'Uang Kegiatan', amount: 'Rp 2.500.000', note: 'Dibayar per semester' },
    { item: 'Uang Seragam', amount: 'Rp 1.200.000', note: 'Paket lengkap seragam' }
  ];

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    const requiredFields = ['namaLengkap', 'tempatLahir', 'tanggalLahir', 'jenisKelamin', 'email', 'noTelepon'];
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);
    
    if (missingFields.length > 0) {
      toast({
        title: "Data Tidak Lengkap",
        description: "Mohon lengkapi semua data yang wajib diisi.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Pendaftaran Berhasil!",
      description: "Data pendaftaran Anda telah diterima. Tim kami akan menghubungi Anda dalam 1x24 jam.",
    });

    // Reset form
    setFormData({
      namaLengkap: '',
      tempatLahir: '',
      tanggalLahir: '',
      jenisKelamin: '',
      agama: '',
      alamat: '',
      noTelepon: '',
      email: '',
      asalSekolah: '',
      nilaiRataRata: '',
      jurusan: '',
      namaOrangTua: '',
      pekerjaanOrangTua: '',
      noTeleponOrangTua: '',
      motivasi: ''
    });
  };

  return (
    <div className="min-h-screen py-8">
      {/* Header */}
      <section className="bg-gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">PPDB 2024/2025</h1>
            <p className="text-xl text-primary-foreground/90">
              Penerimaan Peserta Didik Baru SMA Bina Prestasi
            </p>
            <Badge className="mt-4 bg-accent text-accent-foreground text-lg px-6 py-2">
              Pendaftaran Dibuka!
            </Badge>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        {/* Timeline */}
        <Card className="mb-12 card-elevated border-0">
          <CardHeader>
            <CardTitle className="text-3xl text-primary flex items-center">
              <Calendar className="mr-3" size={32} />
              Jadwal Pendaftaran
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-5 gap-4">
              {timeline.map((phase, index) => (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3 ${
                    phase.status === 'active' ? 'bg-gradient-primary text-primary-foreground' :
                    phase.status === 'completed' ? 'bg-green-500 text-white' :
                    'bg-secondary text-muted-foreground'
                  }`}>
                    {phase.status === 'completed' ? <CheckCircle size={24} /> : index + 1}
                  </div>
                  <h3 className="font-semibold text-primary mb-2">{phase.phase}</h3>
                  <p className="text-sm text-muted-foreground">{phase.date}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Requirements */}
          <Card className="card-elevated border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-primary flex items-center">
                <FileText className="mr-3" size={24} />
                Persyaratan Pendaftaran
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {requirements.map((req, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-accent mt-0.5 flex-shrink-0" size={16} />
                    <span className="text-muted-foreground">{req}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full mt-6 bg-gradient-primary" size="lg">
                <Download className="mr-2" size={16} />
                Download Checklist Berkas
              </Button>
            </CardContent>
          </Card>

          {/* Tuition Fees */}
          <Card className="card-elevated border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-primary flex items-center">
                <DollarSign className="mr-3" size={24} />
                Biaya Pendidikan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tuitionFees.map((fee, index) => (
                  <div key={index} className="flex justify-between items-start p-4 bg-secondary rounded-lg">
                    <div>
                      <h4 className="font-semibold text-primary">{fee.item}</h4>
                      <p className="text-sm text-muted-foreground">{fee.note}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-primary">{fee.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
                <p className="text-sm text-muted-foreground">
                  <strong>Catatan:</strong> Tersedia program beasiswa prestasi dan bantuan biaya 
                  pendidikan bagi siswa berprestasi dan kurang mampu.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Registration Form */}
        <Card className="mb-12 card-elevated border-0">
          <CardHeader>
            <CardTitle className="text-3xl text-primary flex items-center">
              <Users className="mr-3" size={32} />
              Formulir Pendaftaran Online
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              Lengkapi formulir di bawah ini untuk mendaftar sebagai calon siswa SMA Bina Prestasi
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-xl font-semibold text-primary mb-4">Data Pribadi</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="namaLengkap">Nama Lengkap *</Label>
                    <Input
                      id="namaLengkap"
                      value={formData.namaLengkap}
                      onChange={(e) => handleInputChange('namaLengkap', e.target.value)}
                      placeholder="Masukkan nama lengkap"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="tempatLahir">Tempat Lahir *</Label>
                    <Input
                      id="tempatLahir"
                      value={formData.tempatLahir}
                      onChange={(e) => handleInputChange('tempatLahir', e.target.value)}
                      placeholder="Masukkan tempat lahir"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="tanggalLahir">Tanggal Lahir *</Label>
                    <Input
                      id="tanggalLahir"
                      type="date"
                      value={formData.tanggalLahir}
                      onChange={(e) => handleInputChange('tanggalLahir', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="jenisKelamin">Jenis Kelamin *</Label>
                    <Select value={formData.jenisKelamin} onValueChange={(value) => handleInputChange('jenisKelamin', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih jenis kelamin" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="laki-laki">Laki-laki</SelectItem>
                        <SelectItem value="perempuan">Perempuan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="agama">Agama</Label>
                    <Select value={formData.agama} onValueChange={(value) => handleInputChange('agama', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih agama" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="islam">Islam</SelectItem>
                        <SelectItem value="kristen">Kristen</SelectItem>
                        <SelectItem value="katolik">Katolik</SelectItem>
                        <SelectItem value="hindu">Hindu</SelectItem>
                        <SelectItem value="buddha">Buddha</SelectItem>
                        <SelectItem value="konghucu">Konghucu</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="noTelepon">No. Telepon *</Label>
                    <Input
                      id="noTelepon"
                      value={formData.noTelepon}
                      onChange={(e) => handleInputChange('noTelepon', e.target.value)}
                      placeholder="08123456789"
                      required
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <Label htmlFor="alamat">Alamat Lengkap</Label>
                  <Textarea
                    id="alamat"
                    value={formData.alamat}
                    onChange={(e) => handleInputChange('alamat', e.target.value)}
                    placeholder="Masukkan alamat lengkap"
                    rows={3}
                  />
                </div>
                <div className="mt-4">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="email@example.com"
                    required
                  />
                </div>
              </div>

              {/* Academic Information */}
              <div>
                <h3 className="text-xl font-semibold text-primary mb-4">Data Akademik</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="asalSekolah">Asal Sekolah</Label>
                    <Input
                      id="asalSekolah"
                      value={formData.asalSekolah}
                      onChange={(e) => handleInputChange('asalSekolah', e.target.value)}
                      placeholder="Nama SMP/MTs asal"
                    />
                  </div>
                  <div>
                    <Label htmlFor="nilaiRataRata">Nilai Rata-rata Rapor</Label>
                    <Input
                      id="nilaiRataRata"
                      value={formData.nilaiRataRata}
                      onChange={(e) => handleInputChange('nilaiRataRata', e.target.value)}
                      placeholder="85.5"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="jurusan">Pilihan Jurusan</Label>
                    <Select value={formData.jurusan} onValueChange={(value) => handleInputChange('jurusan', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih jurusan yang diminati" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ipa">IPA (Ilmu Pengetahuan Alam)</SelectItem>
                        <SelectItem value="ips">IPS (Ilmu Pengetahuan Sosial)</SelectItem>
                        <SelectItem value="bahasa">Bahasa dan Budaya</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Parent Information */}
              <div>
                <h3 className="text-xl font-semibold text-primary mb-4">Data Orang Tua/Wali</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="namaOrangTua">Nama Orang Tua/Wali</Label>
                    <Input
                      id="namaOrangTua"
                      value={formData.namaOrangTua}
                      onChange={(e) => handleInputChange('namaOrangTua', e.target.value)}
                      placeholder="Nama lengkap orang tua/wali"
                    />
                  </div>
                  <div>
                    <Label htmlFor="pekerjaanOrangTua">Pekerjaan</Label>
                    <Input
                      id="pekerjaanOrangTua"
                      value={formData.pekerjaanOrangTua}
                      onChange={(e) => handleInputChange('pekerjaanOrangTua', e.target.value)}
                      placeholder="Pekerjaan orang tua/wali"
                    />
                  </div>
                  <div>
                    <Label htmlFor="noTeleponOrangTua">No. Telepon Orang Tua</Label>
                    <Input
                      id="noTeleponOrangTua"
                      value={formData.noTeleponOrangTua}
                      onChange={(e) => handleInputChange('noTeleponOrangTua', e.target.value)}
                      placeholder="08123456789"
                    />
                  </div>
                </div>
              </div>

              {/* Motivation */}
              <div>
                <h3 className="text-xl font-semibold text-primary mb-4">Motivasi</h3>
                <div>
                  <Label htmlFor="motivasi">Mengapa ingin bersekolah di SMA Bina Prestasi?</Label>
                  <Textarea
                    id="motivasi"
                    value={formData.motivasi}
                    onChange={(e) => handleInputChange('motivasi', e.target.value)}
                    placeholder="Tuliskan motivasi dan alasan Anda..."
                    rows={4}
                  />
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full bg-gradient-primary">
                <GraduationCap className="mr-2" size={20} />
                Daftar Sekarang
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="bg-gradient-hero text-primary-foreground border-0">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-center">Butuh Bantuan?</h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-3">
                  <Phone size={24} className="text-accent-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Telepon</h3>
                <p className="text-primary-foreground/90">(021) 123-4567</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-3">
                  <Mail size={24} className="text-accent-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-primary-foreground/90">ppdb@smabp.sch.id</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-3">
                  <MapPin size={24} className="text-accent-foreground" />
                </div>
                <h3 className="font-semibold mb-2">Alamat</h3>
                <p className="text-primary-foreground/90">Jl. Pendidikan No. 123, Jakarta</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PPDB;