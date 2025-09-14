import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ArticleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Sample article data - in a real app this would come from an API
  const articles = {
    '1': {
      id: 1,
      title: 'Judul Berita',
      content: `
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla et arcu vestibulum, finibus erat blandit, vestibulum lorem. Aliquam ut sem orci. Donec sodales justo molestie justo aliquet faucibus. Nam non orci et ante viverra egestas ac non elit. Aenean elementum sapien ac elementum feugiat. Curabitur bibendum augue vel quam suscipit, a rhoncus arcu malesuada. Morbi sit amet sapien eleifend, hendrerit augue sit amet, vulputate sapien. Morbi in lacus eget massa aliquam faucibus. Phasellus sed pellentesque tellus, nec iaculis elit. Donec quis sodales felis. Nullam eu cursus augue, a feugiat tortor. Nullam cursus felis nec nisl molestie, et sollicitudin tellus maximus. Nullam ultrices maximus suscipit. Pellentesque vitae ligula nec tellus malesuada molestie. Nulla malesuada varius lectus, non eleifend tortor pulvinar eu.</p>
        
        <p>Vestibulum ultricies ornare lectus quis efficitur. Ut accumsan convallis libero, et placerat risus pellentesque semper. Nunc eget diam mollis, congue leo at, auctor sapien. In id suscipit magna, faucibus condimentum elit. In ornare quam vitae pharetra egestas. Aenean at est ut nulla hendrerit sodales eu ut ligula. Donec metus arcu, suscipit a tincidunt ac, lacinia sit amet diam. Suspendisse mauris tortor, ultrices ut luctus suscipit, ultrices eget ante. Ut rutrum dictum tellus a molestie. Nulla nec tincidunt lacus. Vivamus consectetur cursus aliquet. Suspendisse ut felis dolor. Maecenas blandit tincidunt purus, ac posuere magna tincidunt vitae. Integer eget leo non enim fermentum sodales vitae eu lectus.</p>
        
        <p>"Ut vehicula vel ligula sit amet lobortis. Quisque ullamcorper sapien vel ullamcorper ultricies. Phasellus hendrerit turpis facilisis ligula lacinia maximus. Vivamus mi lorem, volutpat a auctor quis, feugiat vel ligula. Pellentesque tristique faucibus orci, nec finibus eros volutpat non. Aliquam viverra sem nec erat eleifend, sed tempor turpis pellentesque. Ut finibus sem ac ornare facilisis. Aliquam suscipit felis arcu, sit amet ultricies orci interdum vel.</p>
        
        <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nulla at felis eros. Donec aliquam eros in ante dictum facilisis. Vivamus a augue dolor. Mauris posuere vel ex a accumsan. Aliquam blandit vulputate erat nec laoreet. Nullam tincidunt, urna sed convallis rutrum, enim ligula euismod diam, vel porttitor eros sapien in sapien. Proin in mattis tortor. Etiam augue est, elementum at luctus nec, tincidunt non eros. Mauris lobortis lobortis est, vel efficitur massa laoreet vel. Fusce nec arcu non nulla elementum ornare et rhoncus arcu. Curabitur id suscipit dui, at pellentesque nunc. Phasellus dignissim odio at tortor tempus porta. Phasellus mauris nibh, maximus eget sem sed, iaculis venenatis purus. Nam tincidunt mi a ipsum lacinia ornare. Maecenas aliquam nibh in maximus maximus.</p>
      `,
      category: 'Prestasi',
      date: '2024-03-15',
      author: 'Admin',
      image: '🏆'
    },
    '2': {
      id: 2,
      title: 'Judul Berita',
      content: `
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla et arcu vestibulum, finibus erat blandit, vestibulum lorem. Aliquam ut sem orci. Donec sodales justo molestie justo aliquet faucibus. Nam non orci et ante viverra egestas ac non elit. Aenean elementum sapien ac elementum feugiat. Curabitur bibendum augue vel quam suscipit, a rhoncus arcu malesuada. Morbi sit amet sapien eleifend, hendrerit augue sit amet, vulputate sapien. Morbi in lacus eget massa aliquam faucibus. Phasellus sed pellentesque tellus, nec iaculis elit. Donec quis sodales felis. Nullam eu cursus augue, a feugiat tortor. Nullam cursus felis nec nisl molestie, et sollicitudin tellus maximus. Nullam ultrices maximus suscipit. Pellentesque vitae ligula nec tellus malesuada molestie. Nulla malesuada varius lectus, non eleifend tortor pulvinar eu.</p>
        
        <p>Vestibulum ultricies ornare lectus quis efficitur. Ut accumsan convallis libero, et placerat risus pellentesque semper. Nunc eget diam mollis, congue leo at, auctor sapien. In id suscipit magna, faucibus condimentum elit. In ornare quam vitae pharetra egestas. Aenean at est ut nulla hendrerit sodales eu ut ligula. Donec metus arcu, suscipit a tincidunt ac, lacinia sit amet diam. Suspendisse mauris tortor, ultrices ut luctus suscipit, ultrices eget ante. Ut rutrum dictum tellus a molestie. Nulla nec tincidunt lacus. Vivamus consectetur cursus aliquet. Suspendisse ut felis dolor. Maecenas blandit tincidunt purus, ac posuere magna tincidunt vitae. Integer eget leo non enim fermentum sodales vitae eu lectus.</p>
        
        <p>"Ut vehicula vel ligula sit amet lobortis. Quisque ullamcorper sapien vel ullamcorper ultricies. Phasellus hendrerit turpis facilisis ligula lacinia maximus. Vivamus mi lorem, volutpat a auctor quis, feugiat vel ligula. Pellentesque tristique faucibus orci, nec finibus eros volutpat non. Aliquam viverra sem nec erat eleifend, sed tempor turpis pellentesque. Ut finibus sem ac ornare facilisis. Aliquam suscipit felis arcu, sit amet ultricies orci interdum vel.</p>
        
        <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nulla at felis eros. Donec aliquam eros in ante dictum facilisis. Vivamus a augue dolor. Mauris posuere vel ex a accumsan. Aliquam blandit vulputate erat nec laoreet. Nullam tincidunt, urna sed convallis rutrum, enim ligula euismod diam, vel porttitor eros sapien in sapien. Proin in mattis tortor. Etiam augue est, elementum at luctus nec, tincidunt non eros. Mauris lobortis lobortis est, vel efficitur massa laoreet vel. Fusce nec arcu non nulla elementum ornare et rhoncus arcu. Curabitur id suscipit dui, at pellentesque nunc. Phasellus dignissim odio at tortor tempus porta. Phasellus mauris nibh, maximus eget sem sed, iaculis venenatis purus. Nam tincidunt mi a ipsum lacinia ornare. Maecenas aliquam nibh in maximus maximus.</p>
      `,
      category: 'Fasilitas',
      date: '2024-03-10',
      author: 'Admin',
      image: '🔬'
    },
    '3': {
      id: 3,
      title: 'Judul Berita',
      content: `
         <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla et arcu vestibulum, finibus erat blandit, vestibulum lorem. Aliquam ut sem orci. Donec sodales justo molestie justo aliquet faucibus. Nam non orci et ante viverra egestas ac non elit. Aenean elementum sapien ac elementum feugiat. Curabitur bibendum augue vel quam suscipit, a rhoncus arcu malesuada. Morbi sit amet sapien eleifend, hendrerit augue sit amet, vulputate sapien. Morbi in lacus eget massa aliquam faucibus. Phasellus sed pellentesque tellus, nec iaculis elit. Donec quis sodales felis. Nullam eu cursus augue, a feugiat tortor. Nullam cursus felis nec nisl molestie, et sollicitudin tellus maximus. Nullam ultrices maximus suscipit. Pellentesque vitae ligula nec tellus malesuada molestie. Nulla malesuada varius lectus, non eleifend tortor pulvinar eu.</p>
        
        <p>Vestibulum ultricies ornare lectus quis efficitur. Ut accumsan convallis libero, et placerat risus pellentesque semper. Nunc eget diam mollis, congue leo at, auctor sapien. In id suscipit magna, faucibus condimentum elit. In ornare quam vitae pharetra egestas. Aenean at est ut nulla hendrerit sodales eu ut ligula. Donec metus arcu, suscipit a tincidunt ac, lacinia sit amet diam. Suspendisse mauris tortor, ultrices ut luctus suscipit, ultrices eget ante. Ut rutrum dictum tellus a molestie. Nulla nec tincidunt lacus. Vivamus consectetur cursus aliquet. Suspendisse ut felis dolor. Maecenas blandit tincidunt purus, ac posuere magna tincidunt vitae. Integer eget leo non enim fermentum sodales vitae eu lectus.</p>
        
        <p>"Ut vehicula vel ligula sit amet lobortis. Quisque ullamcorper sapien vel ullamcorper ultricies. Phasellus hendrerit turpis facilisis ligula lacinia maximus. Vivamus mi lorem, volutpat a auctor quis, feugiat vel ligula. Pellentesque tristique faucibus orci, nec finibus eros volutpat non. Aliquam viverra sem nec erat eleifend, sed tempor turpis pellentesque. Ut finibus sem ac ornare facilisis. Aliquam suscipit felis arcu, sit amet ultricies orci interdum vel.</p>
        
        <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nulla at felis eros. Donec aliquam eros in ante dictum facilisis. Vivamus a augue dolor. Mauris posuere vel ex a accumsan. Aliquam blandit vulputate erat nec laoreet. Nullam tincidunt, urna sed convallis rutrum, enim ligula euismod diam, vel porttitor eros sapien in sapien. Proin in mattis tortor. Etiam augue est, elementum at luctus nec, tincidunt non eros. Mauris lobortis lobortis est, vel efficitur massa laoreet vel. Fusce nec arcu non nulla elementum ornare et rhoncus arcu. Curabitur id suscipit dui, at pellentesque nunc. Phasellus dignissim odio at tortor tempus porta. Phasellus mauris nibh, maximus eget sem sed, iaculis venenatis purus. Nam tincidunt mi a ipsum lacinia ornare. Maecenas aliquam nibh in maximus maximus.</p>
      `,
      category: 'Akademik',
      date: '2024-03-08',
      author: 'Admin',
      image: '🎓'
    },
    '4': {
      id: 4,
      title: 'Judul Berita',
      content: `
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla et arcu vestibulum, finibus erat blandit, vestibulum lorem. Aliquam ut sem orci. Donec sodales justo molestie justo aliquet faucibus. Nam non orci et ante viverra egestas ac non elit. Aenean elementum sapien ac elementum feugiat. Curabitur bibendum augue vel quam suscipit, a rhoncus arcu malesuada. Morbi sit amet sapien eleifend, hendrerit augue sit amet, vulputate sapien. Morbi in lacus eget massa aliquam faucibus. Phasellus sed pellentesque tellus, nec iaculis elit. Donec quis sodales felis. Nullam eu cursus augue, a feugiat tortor. Nullam cursus felis nec nisl molestie, et sollicitudin tellus maximus. Nullam ultrices maximus suscipit. Pellentesque vitae ligula nec tellus malesuada molestie. Nulla malesuada varius lectus, non eleifend tortor pulvinar eu.</p>
        
        <p>Vestibulum ultricies ornare lectus quis efficitur. Ut accumsan convallis libero, et placerat risus pellentesque semper. Nunc eget diam mollis, congue leo at, auctor sapien. In id suscipit magna, faucibus condimentum elit. In ornare quam vitae pharetra egestas. Aenean at est ut nulla hendrerit sodales eu ut ligula. Donec metus arcu, suscipit a tincidunt ac, lacinia sit amet diam. Suspendisse mauris tortor, ultrices ut luctus suscipit, ultrices eget ante. Ut rutrum dictum tellus a molestie. Nulla nec tincidunt lacus. Vivamus consectetur cursus aliquet. Suspendisse ut felis dolor. Maecenas blandit tincidunt purus, ac posuere magna tincidunt vitae. Integer eget leo non enim fermentum sodales vitae eu lectus.</p>
        
        <p>"Ut vehicula vel ligula sit amet lobortis. Quisque ullamcorper sapien vel ullamcorper ultricies. Phasellus hendrerit turpis facilisis ligula lacinia maximus. Vivamus mi lorem, volutpat a auctor quis, feugiat vel ligula. Pellentesque tristique faucibus orci, nec finibus eros volutpat non. Aliquam viverra sem nec erat eleifend, sed tempor turpis pellentesque. Ut finibus sem ac ornare facilisis. Aliquam suscipit felis arcu, sit amet ultricies orci interdum vel.</p>
        
        <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nulla at felis eros. Donec aliquam eros in ante dictum facilisis. Vivamus a augue dolor. Mauris posuere vel ex a accumsan. Aliquam blandit vulputate erat nec laoreet. Nullam tincidunt, urna sed convallis rutrum, enim ligula euismod diam, vel porttitor eros sapien in sapien. Proin in mattis tortor. Etiam augue est, elementum at luctus nec, tincidunt non eros. Mauris lobortis lobortis est, vel efficitur massa laoreet vel. Fusce nec arcu non nulla elementum ornare et rhoncus arcu. Curabitur id suscipit dui, at pellentesque nunc. Phasellus dignissim odio at tortor tempus porta. Phasellus mauris nibh, maximus eget sem sed, iaculis venenatis purus. Nam tincidunt mi a ipsum lacinia ornare. Maecenas aliquam nibh in maximus maximus.</p>
      `,
      category: 'Kegiatan',
      date: '2024-03-05',
      author: 'Admin',
      image: '🎨'
    },
    '5': {
      id: 5,
      title: 'Judul Berita',
      content: `
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla et arcu vestibulum, finibus erat blandit, vestibulum lorem. Aliquam ut sem orci. Donec sodales justo molestie justo aliquet faucibus. Nam non orci et ante viverra egestas ac non elit. Aenean elementum sapien ac elementum feugiat. Curabitur bibendum augue vel quam suscipit, a rhoncus arcu malesuada. Morbi sit amet sapien eleifend, hendrerit augue sit amet, vulputate sapien. Morbi in lacus eget massa aliquam faucibus. Phasellus sed pellentesque tellus, nec iaculis elit. Donec quis sodales felis. Nullam eu cursus augue, a feugiat tortor. Nullam cursus felis nec nisl molestie, et sollicitudin tellus maximus. Nullam ultrices maximus suscipit. Pellentesque vitae ligula nec tellus malesuada molestie. Nulla malesuada varius lectus, non eleifend tortor pulvinar eu.</p>
        
        <p>Vestibulum ultricies ornare lectus quis efficitur. Ut accumsan convallis libero, et placerat risus pellentesque semper. Nunc eget diam mollis, congue leo at, auctor sapien. In id suscipit magna, faucibus condimentum elit. In ornare quam vitae pharetra egestas. Aenean at est ut nulla hendrerit sodales eu ut ligula. Donec metus arcu, suscipit a tincidunt ac, lacinia sit amet diam. Suspendisse mauris tortor, ultrices ut luctus suscipit, ultrices eget ante. Ut rutrum dictum tellus a molestie. Nulla nec tincidunt lacus. Vivamus consectetur cursus aliquet. Suspendisse ut felis dolor. Maecenas blandit tincidunt purus, ac posuere magna tincidunt vitae. Integer eget leo non enim fermentum sodales vitae eu lectus.</p>
        
        <p>"Ut vehicula vel ligula sit amet lobortis. Quisque ullamcorper sapien vel ullamcorper ultricies. Phasellus hendrerit turpis facilisis ligula lacinia maximus. Vivamus mi lorem, volutpat a auctor quis, feugiat vel ligula. Pellentesque tristique faucibus orci, nec finibus eros volutpat non. Aliquam viverra sem nec erat eleifend, sed tempor turpis pellentesque. Ut finibus sem ac ornare facilisis. Aliquam suscipit felis arcu, sit amet ultricies orci interdum vel.</p>
        
        <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nulla at felis eros. Donec aliquam eros in ante dictum facilisis. Vivamus a augue dolor. Mauris posuere vel ex a accumsan. Aliquam blandit vulputate erat nec laoreet. Nullam tincidunt, urna sed convallis rutrum, enim ligula euismod diam, vel porttitor eros sapien in sapien. Proin in mattis tortor. Etiam augue est, elementum at luctus nec, tincidunt non eros. Mauris lobortis lobortis est, vel efficitur massa laoreet vel. Fusce nec arcu non nulla elementum ornare et rhoncus arcu. Curabitur id suscipit dui, at pellentesque nunc. Phasellus dignissim odio at tortor tempus porta. Phasellus mauris nibh, maximus eget sem sed, iaculis venenatis purus. Nam tincidunt mi a ipsum lacinia ornare. Maecenas aliquam nibh in maximus maximus.</p>
      `,
      category: 'Prestasi',
      date: '2024-03-01',
      author: 'Admin',
      image: '🤖'
    },
    '6': {
      id: 6,
      title: 'Judul Berita',
      content: `
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla et arcu vestibulum, finibus erat blandit, vestibulum lorem. Aliquam ut sem orci. Donec sodales justo molestie justo aliquet faucibus. Nam non orci et ante viverra egestas ac non elit. Aenean elementum sapien ac elementum feugiat. Curabitur bibendum augue vel quam suscipit, a rhoncus arcu malesuada. Morbi sit amet sapien eleifend, hendrerit augue sit amet, vulputate sapien. Morbi in lacus eget massa aliquam faucibus. Phasellus sed pellentesque tellus, nec iaculis elit. Donec quis sodales felis. Nullam eu cursus augue, a feugiat tortor. Nullam cursus felis nec nisl molestie, et sollicitudin tellus maximus. Nullam ultrices maximus suscipit. Pellentesque vitae ligula nec tellus malesuada molestie. Nulla malesuada varius lectus, non eleifend tortor pulvinar eu.</p>
        
        <p>Vestibulum ultricies ornare lectus quis efficitur. Ut accumsan convallis libero, et placerat risus pellentesque semper. Nunc eget diam mollis, congue leo at, auctor sapien. In id suscipit magna, faucibus condimentum elit. In ornare quam vitae pharetra egestas. Aenean at est ut nulla hendrerit sodales eu ut ligula. Donec metus arcu, suscipit a tincidunt ac, lacinia sit amet diam. Suspendisse mauris tortor, ultrices ut luctus suscipit, ultrices eget ante. Ut rutrum dictum tellus a molestie. Nulla nec tincidunt lacus. Vivamus consectetur cursus aliquet. Suspendisse ut felis dolor. Maecenas blandit tincidunt purus, ac posuere magna tincidunt vitae. Integer eget leo non enim fermentum sodales vitae eu lectus.</p>
        
        <p>"Ut vehicula vel ligula sit amet lobortis. Quisque ullamcorper sapien vel ullamcorper ultricies. Phasellus hendrerit turpis facilisis ligula lacinia maximus. Vivamus mi lorem, volutpat a auctor quis, feugiat vel ligula. Pellentesque tristique faucibus orci, nec finibus eros volutpat non. Aliquam viverra sem nec erat eleifend, sed tempor turpis pellentesque. Ut finibus sem ac ornare facilisis. Aliquam suscipit felis arcu, sit amet ultricies orci interdum vel.</p>
        
        <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nulla at felis eros. Donec aliquam eros in ante dictum facilisis. Vivamus a augue dolor. Mauris posuere vel ex a accumsan. Aliquam blandit vulputate erat nec laoreet. Nullam tincidunt, urna sed convallis rutrum, enim ligula euismod diam, vel porttitor eros sapien in sapien. Proin in mattis tortor. Etiam augue est, elementum at luctus nec, tincidunt non eros. Mauris lobortis lobortis est, vel efficitur massa laoreet vel. Fusce nec arcu non nulla elementum ornare et rhoncus arcu. Curabitur id suscipit dui, at pellentesque nunc. Phasellus dignissim odio at tortor tempus porta. Phasellus mauris nibh, maximus eget sem sed, iaculis venenatis purus. Nam tincidunt mi a ipsum lacinia ornare. Maecenas aliquam nibh in maximus maximus.</p>
      `,
      category: 'Beasiswa',
      date: '2024-02-28',
      author: 'Admin',
      image: '💰'
    }
  };

  const article = articles[id as keyof typeof articles];

  if (!article) {
    return (
      <div className="min-h-screen py-8 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <h1 className="text-2xl font-bold text-primary mb-4">Artikel Tidak Ditemukan</h1>
            <p className="text-muted-foreground mb-6">Artikel yang Anda cari tidak dapat ditemukan.</p>
            <Button onClick={() => navigate('/berita')}>
              <ArrowLeft size={16} className="mr-2" />
              Kembali ke Berita
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleShare = async () => {
    const url = window.location.href;
    const title = article?.title || 'Artikel Nama Sekolah';
    const text = article?.title || 'Baca artikel menarik dari Nama Sekolah';

    // Check if Web Share API is supported
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: text,
          url: url,
        });
        toast({
          title: "Berhasil dibagikan!",
          description: "Artikel telah dibagikan.",
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          // Fallback to clipboard if sharing fails
          handleCopyToClipboard(url, title);
        }
      }
    } else {
      // Fallback to clipboard for browsers that don't support Web Share API
      handleCopyToClipboard(url, title);
    }
  };

  const handleCopyToClipboard = async (url: string, title: string) => {
    try {
      await navigator.clipboard.writeText(`${title}\n${url}`);
      toast({
        title: "Link disalin!",
        description: "Link artikel telah disalin ke clipboard.",
      });
    } catch (error) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = `${title}\n${url}`;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      toast({
        title: "Link disalin!",
        description: "Link artikel telah disalin ke clipboard.",
      });
    }
  };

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

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/berita')}
          className="mb-6"
        >
          <ArrowLeft size={16} className="mr-2" />
          Kembali ke Berita
        </Button>

        {/* Article */}
        <Card className="card-elevated border-0">
          <CardContent className="p-8">
            {/* Article Header */}
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <Badge className={getCategoryColor(article.category)}>
                  {article.category}
                </Badge>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar size={14} className="mr-1" />
                  {new Date(article.date).toLocaleDateString('id-ID')}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <User size={14} className="mr-1" />
                  {article.author}
                </div>
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-primary mb-6">
                {article.title}
              </h1>

              {/* Share Button */}
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share2 size={16} className="mr-2" />
                Bagikan
              </Button>
            </div>

            {/* Featured Image */}
            <div className="bg-gradient-primary rounded-lg p-8 text-center text-6xl mb-8">
              {article.image}
            </div>

            {/* Article Content */}
            <div 
              className="prose prose-lg max-w-none text-foreground"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </CardContent>
        </Card>

        {/* Related Articles */}
        <Card className="mt-8 card-elevated border-0">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-primary mb-4">Artikel Terkait</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.values(articles)
                .filter(relatedArticle => 
                  relatedArticle.id !== article.id && 
                  (relatedArticle.category === article.category || Math.random() > 0.5)
                )
                .slice(0, 4)
                .map((relatedArticle) => (
                  <div 
                    key={relatedArticle.id}
                    className="border rounded-lg p-4 hover:bg-secondary/50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/artikel/${relatedArticle.id}`)}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={getCategoryColor(relatedArticle.category)} variant="secondary">
                        {relatedArticle.category}
                      </Badge>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar size={12} className="mr-1" />
                        {new Date(relatedArticle.date).toLocaleDateString('id-ID')}
                      </div>
                    </div>
                    <h4 className="font-semibold text-sm text-primary line-clamp-2 mb-2">
                      {relatedArticle.title}
                    </h4>
                    <div className="text-2xl mb-2">{relatedArticle.image}</div>
                  </div>
                ))}
            </div>
            {Object.values(articles).filter(relatedArticle => relatedArticle.id !== article.id).length === 0 && (
              <p className="text-muted-foreground text-center py-8">
                Tidak ada artikel terkait lainnya saat ini.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ArticleDetail;