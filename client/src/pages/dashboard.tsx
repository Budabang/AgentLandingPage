import { useState, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertLandingPageSchema, type LandingPage, type InsertLandingPage } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { Trash2, Edit, Plus, ExternalLink } from 'lucide-react';

export default function Dashboard() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isCreating, setIsCreating] = useState(false);
  const [editingPage, setEditingPage] = useState<LandingPage | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: landingPages, isLoading } = useQuery<LandingPage[]>({
    queryKey: ['/api/landing-pages'],
  });

  const form = useForm<InsertLandingPage>({
    resolver: zodResolver(insertLandingPageSchema),
    defaultValues: {
      slug: '',
      companyName: '',
      companyWebsite: '',
      thumbnailUrl: '',
      videoUrl: '',
      embedCode: '',
      meetingLink: '',
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertLandingPage) => {
      return await apiRequest('POST', '/api/landing-pages', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/landing-pages'] });
      toast({
        title: "Erfolg",
        description: "Landing Page wurde erfolgreich erstellt!",
      });
      setIsCreating(false);
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Fehler",
        description: error.message || "Fehler beim Erstellen der Landing Page",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: InsertLandingPage }) => {
      return await apiRequest('PUT', `/api/landing-pages/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/landing-pages'] });
      toast({
        title: "Erfolg",
        description: "Landing Page wurde erfolgreich aktualisiert!",
      });
      setEditingPage(null);
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Fehler",
        description: error.message || "Fehler beim Aktualisieren der Landing Page",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest('DELETE', `/api/landing-pages/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/landing-pages'] });
      toast({
        title: "Erfolg",
        description: "Landing Page wurde gelöscht!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Fehler",
        description: error.message || "Fehler beim Löschen der Landing Page",
        variant: "destructive",
      });
    },
  });

  const uploadLogo = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('logo', file);
    
    const response = await fetch('/api/upload-logo', {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Logo upload failed');
    }
    
    const result = await response.json();
    return result.logoUrl;
  };

  const onSubmit = async (data: InsertLandingPage) => {
    try {
      // Check if a file is selected
      const file = fileInputRef.current?.files?.[0];
      
      // Build dataToSubmit object carefully to avoid empty string issues
      const dataToSubmit: Partial<InsertLandingPage> = {
        slug: data.slug,
        companyName: data.companyName,
        companyWebsite: data.companyWebsite,
        thumbnailUrl: data.thumbnailUrl,
        videoUrl: data.videoUrl,
        embedCode: data.embedCode,
        meetingLink: data.meetingLink,
      };
      
      if (file) {
        // Upload the logo first
        const logoUrl = await uploadLogo(file);
        dataToSubmit.logoUrl = logoUrl;
      } else if (editingPage) {
        // When editing without new file, preserve existing logo
        dataToSubmit.logoUrl = editingPage.logoUrl;
      }
      
      if (editingPage) {
        updateMutation.mutate({ id: editingPage.id, data: dataToSubmit as InsertLandingPage });
      } else {
        // For new landing pages, require a logo
        if (!file) {
          toast({
            title: "Fehler",
            description: "Bitte laden Sie ein Logo hoch",
            variant: "destructive",
          });
          return;
        }
        createMutation.mutate(dataToSubmit as InsertLandingPage);
      }
    } catch (error) {
      toast({
        title: "Fehler",
        description: "Logo-Upload fehlgeschlagen",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (page: LandingPage) => {
    setEditingPage(page);
    setIsCreating(true);
    form.reset({
      slug: page.slug,
      companyName: page.companyName,
      companyWebsite: page.companyWebsite || '',
      thumbnailUrl: page.thumbnailUrl || '',
      videoUrl: page.videoUrl || '',
      embedCode: page.embedCode,
      meetingLink: page.meetingLink || '',
    });
  };

  const handleCancelEdit = () => {
    setEditingPage(null);
    setIsCreating(false);
    form.reset();
  };

  const handleDelete = (id: number) => {
    if (confirm('Sind Sie sicher, dass Sie diese Landing Page löschen möchten?')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(60,4.8%,96%)] py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold gradient-text">Landing Page Builder</h1>
            <p className="text-gray-600 mt-2">Erstellen und verwalten Sie dynamische Landing Pages mit D-ID Agenten</p>
          </div>
          <Button 
            onClick={() => setIsCreating(true)}
            className="bg-[hsl(15,100%,60%)] hover:bg-[hsl(15,100%,55%)]"
          >
            <Plus className="w-4 h-4 mr-2" />
            Neue Landing Page
          </Button>
        </div>

        {/* Create/Edit Form */}
        {isCreating && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>
                {editingPage ? 'Landing Page bearbeiten' : 'Neue Landing Page erstellen'}
              </CardTitle>
              <CardDescription>
                {editingPage 
                  ? 'Bearbeiten Sie die Felder, um die Landing Page zu aktualisieren.'
                  : 'Füllen Sie alle Felder aus, um eine neue Landing Page für Ihren Kunden zu erstellen.'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="slug">URL-Slug *</Label>
                    <Input
                      id="slug"
                      placeholder="z.B. mein-unternehmen"
                      {...form.register('slug')}
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Wird verwendet für: /page/ihr-slug
                    </p>
                  </div>
                  
                  <div>
                    <Label htmlFor="companyName">Firmenname *</Label>
                    <Input
                      id="companyName"
                      placeholder="z.B. Mein Unternehmen GmbH"
                      {...form.register('companyName')}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="companyWebsite">Firmen-Website</Label>
                    <Input
                      id="companyWebsite"
                      placeholder="https://www.firma.de oder firma.de"
                      {...form.register('companyWebsite')}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="logoFile">Firmen-Logo Upload *</Label>
                    <Input
                      id="logoFile"
                      type="file"
                      accept="image/*"
                      ref={fileInputRef}
                      className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Laden Sie Ihr Firmen-Logo hoch (PNG, JPG, SVG empfohlen)
                    </p>
                  </div>
                  
                  <div>
                    <Label htmlFor="thumbnailUrl">Video-Thumbnail URL</Label>
                    <Input
                      id="thumbnailUrl"
                      placeholder="https://example.com/thumbnail.jpg"
                      {...form.register('thumbnailUrl')}
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Vorschaubild für das Video
                    </p>
                  </div>
                  
                  <div>
                    <Label htmlFor="videoUrl">D-ID Video URL</Label>
                    <Input
                      id="videoUrl"
                      placeholder="https://d-id-clips-prod.s3.us-west-2.amazonaws.com/..."
                      {...form.register('videoUrl')}
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Video wird beim Klick auf Thumbnail abgespielt
                    </p>
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label htmlFor="embedCode">D-ID Embed Code *</Label>
                    <Textarea
                      id="embedCode"
                      placeholder='<script type="module" src="https://agent.d-id.com/v2/index.js" data-mode="fabio" data-client-key="..." data-agent-id="..." data-name="did-agent" data-monitor="true" data-orientation="horizontal" data-position="right"></script>'
                      className="font-mono text-sm min-h-[100px]"
                      {...form.register('embedCode')}
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Kopieren Sie den kompletten Embed Code direkt von D-ID
                    </p>
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label htmlFor="meetingLink">Meeting Link *</Label>
                    <Input
                      id="meetingLink"
                      placeholder="https://meetings.salesloft.com/..."
                      {...form.register('meetingLink')}
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button 
                    type="submit" 
                    disabled={createMutation.isPending || updateMutation.isPending}
                    className="bg-[hsl(15,100%,60%)] hover:bg-[hsl(15,100%,55%)]"
                  >
                    {editingPage ? (
                      updateMutation.isPending ? 'Aktualisiere...' : 'Landing Page aktualisieren'
                    ) : (
                      createMutation.isPending ? 'Erstelle...' : 'Landing Page erstellen'
                    )}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={handleCancelEdit}
                  >
                    Abbrechen
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Landing Pages List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <Card className="p-8 text-center">
              <p>Lade Landing Pages...</p>
            </Card>
          ) : landingPages?.length === 0 ? (
            <Card className="p-8 text-center md:col-span-2 lg:col-span-3">
              <p className="text-gray-600">Noch keine Landing Pages erstellt.</p>
              <p className="text-sm text-gray-500 mt-2">Klicken Sie auf "Neue Landing Page" um zu beginnen.</p>
            </Card>
          ) : (
            landingPages?.map((page) => (
              <Card key={page.id} className="card-hover">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{page.companyName}</CardTitle>
                      <CardDescription>/{page.slug}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                      >
                        <a href={`/page/${page.slug}`} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEdit(page)}
                        disabled={updateMutation.isPending}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(page.id)}
                        disabled={deleteMutation.isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium">Embed Code:</span>
                      <p className="text-gray-600 font-mono text-xs truncate">{page.embedCode.substring(0, 50)}...</p>
                    </div>
                    <div>
                      <span className="font-medium">Meeting:</span>
                      <p className="text-gray-600 text-xs truncate">{page.meetingLink}</p>
                    </div>
                    <div>
                      <span className="font-medium">Erstellt:</span>
                      <p className="text-gray-600 text-xs">
                        {new Date(page.createdAt!).toLocaleDateString('de-DE')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}