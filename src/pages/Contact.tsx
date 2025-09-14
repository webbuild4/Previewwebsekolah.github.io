import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle,
  Send,
  Facebook,
  Instagram,
  Youtube,
  Twitter
} from 'lucide-react';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    noTelepon: '',
    subjek: '',
    kategori: '',
    pesan: ''
  });

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Alamat Sekolah',
      details: ['Jl. Pendidikan Raya No. 123', 'Kelurahan Bina Prestasi', 'Jakarta Selatan 12345'],
      action: 'Lihat di Maps'
    },
    {
      icon: Phone,
      title: 'Telepon & Fax',
      details: ['Telepon: (021) 123-4567', 'Fax: (021) 123-4568', 'WhatsApp: 0812-3456-7890'],
      action: 'Hubungi Sekarang'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@smabp.sch.id', 'humas@smabp.sch.id', 'ppdb@smabp.sch.id'],
      action: 'Kirim Email'
    },
    {
      icon: Clock,
      title: 'Jam Operasional',
      details: ['Senin - Jumat: 07:00 - 16:00', 'Sabtu: 07:00 - 12:00', 'Minggu: Tutup'],
      action: null
    }
  ];

  const socialMedia = [
    { icon: Facebook, name: 'Facebook', handle: '@smabinaberprestasi', color: 'text-blue-600' },
    { icon: Instagram, name: 'Instagram', handle: '@smabp_official', color: 'text-pink-600' },
    { icon: Youtube, name: 'YouTube', handle: 'SMA Bina Prestasi', color: 'text-red-600' },
    { icon: Twitter, name: 'Twitter', handle: '@smabp_edu', color: 'text-blue-400' }
  ];

  const departments = [
    { value: 'umum', label: 'Informasi Umum' },
    { value: 'ppdb', label: 'PPDB (Penerimaan Siswa Baru)' },
    { value: 'akademik', label: 'Program Akademik' },
    { value: 'kesiswaan', label: 'Kesiswaan & Ekstrakurikuler' },
    { value: 'keuangan', label: 'Administrasi & Keuangan' },
    { value: 'humas', label: 'Hubungan Masyarakat' }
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
    const requiredFields = ['nama', 'email', 'subjek', 'pesan'];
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
      title: "Pesan Terkirim!",
      description: "Terima kasih atas pesan Anda. Tim kami akan segera merespons dalam 1x24 jam.",
    });

    // Reset form
    setFormData({
      nama: '',
      email: '',
      noTelepon: '',
      subjek: '',
      kategori: '',
      pesan: ''
    });
  };

  return (
    <div className="min-h-screen py-8">
      {/* Header */}
      <section className="bg-gradient-hero text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Hubungi Kami</h1>
            <p className="text-xl text-primary-foreground/90">
              Kami siap membantu dan menjawab pertanyaan Anda
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        {/* Contact Information */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <Card key={index} className="card-elevated border-0 text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={32} className="text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-3">{info.title}</h3>
                  <div className="space-y-1 mb-4">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-muted-foreground text-sm">{detail}</p>
                    ))}
                  </div>
                  {info.action && (
                    <Button variant="outline" size="sm" className="w-full">
                      {info.action}
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Contact Form */}
          <Card className="card-elevated border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-primary flex items-center">
                <MessageCircle className="mr-3" size={24} />
                Formulir Kontak
              </CardTitle>
              <p className="text-muted-foreground">
                Kirimkan pesan Anda dan kami akan merespons secepatnya
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nama">Nama Lengkap *</Label>
                    <Input
                      id="nama"
                      value={formData.nama}
                      onChange={(e) => handleInputChange('nama', e.target.value)}
                      placeholder="Masukkan nama lengkap"
                      required
                    />
                  </div>
                  <div>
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

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="noTelepon">No. Telepon</Label>
                    <Input
                      id="noTelepon"
                      value={formData.noTelepon}
                      onChange={(e) => handleInputChange('noTelepon', e.target.value)}
                      placeholder="08123456789"
                    />
                  </div>
                  <div>
                    <Label htmlFor="kategori">Kategori Pertanyaan</Label>
                    <Select value={formData.kategori} onValueChange={(value) => handleInputChange('kategori', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept.value} value={dept.value}>
                            {dept.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="subjek">Subjek *</Label>
                  <Input
                    id="subjek"
                    value={formData.subjek}
                    onChange={(e) => handleInputChange('subjek', e.target.value)}
                    placeholder="Masukkan subjek pesan"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="pesan">Pesan *</Label>
                  <Textarea
                    id="pesan"
                    value={formData.pesan}
                    onChange={(e) => handleInputChange('pesan', e.target.value)}
                    placeholder="Tuliskan pesan Anda di sini..."
                    rows={5}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-gradient-primary">
                  <Send className="mr-2" size={16} />
                  Kirim Pesan
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Map and Additional Info */}
          <div className="space-y-8">
            {/* Google Maps Embed */}
            <Card className="card-elevated border-0">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Lokasi Kami</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="mx-auto mb-2 text-primary" size={48} />
                    <p className="text-muted-foreground">Google Maps</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Jl. Pendidikan Raya No. 123<br />
                      Jakarta Selatan 12345
                    </p>
                  </div>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  Buka di Google Maps
                </Button>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="card-elevated border-0">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Media Sosial</CardTitle>
                <p className="text-muted-foreground">
                  Ikuti akun media sosial kami untuk update terbaru
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {socialMedia.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <Icon className={`${social.color}`} size={24} />
                          <div>
                            <p className="font-medium text-primary">{social.name}</p>
                            <p className="text-sm text-muted-foreground">{social.handle}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          Ikuti
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Quick Contact */}
            <Card className="bg-gradient-hero text-primary-foreground border-0">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold mb-4">Butuh Bantuan Segera?</h3>
                <p className="text-primary-foreground/90 mb-6">
                  Hubungi hotline kami untuk bantuan langsung
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="flex-1 bg-accent hover:bg-accent-light text-accent-foreground">
                    <Phone className="mr-2" size={16} />
                    (021) 123-4567
                  </Button>
                  <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                    <MessageCircle className="mr-2" size={16} />
                    WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Department Contacts */}
        <Card className="card-elevated border-0">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Kontak Per Departemen</CardTitle>
            <p className="text-muted-foreground">
              Hubungi langsung departemen yang sesuai dengan kebutuhan Anda
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {departments.map((dept, index) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <h4 className="font-semibold text-primary mb-2">{dept.label}</h4>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>📞 (021) 123-456{index + 1}</p>
                    <p>📧 {dept.value}@smabp.sch.id</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Contact;