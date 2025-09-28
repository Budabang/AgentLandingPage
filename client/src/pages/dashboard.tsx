import { useState } from 'react';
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

// Helper function to get readable field labels
const getFieldLabel = (fieldName: string): string => {
  const labels: Record<string, string> = {
    slug: 'URL-Slug',
    companyName: 'Firmenname',
    kamName: 'Ihr Name',
    kamPosition: 'Position',
    logoUrl: 'Logo URL',
    embedCode: 'Embed Code',
    meetingLink: 'Meeting Link',
    linkedinUrl: 'LinkedIn URL',
    templateType: 'Template-Typ'
  };
  return labels[fieldName] || fieldName;
};

export default function Dashboard() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isCreating, setIsCreating] = useState(false);
  const [editingPage, setEditingPage] = useState<LandingPage | null>(null);

  const { data: landingPages, isLoading } = useQuery<LandingPage[]>({
    queryKey: ['/api/landing-pages'],
  });

  const form = useForm<InsertLandingPage>({
    resolver: zodResolver(insertLandingPageSchema),
    defaultValues: {
      slug: '',
      templateType: 'customer',
      companyName: '',
      companyWebsite: '',
      logoUrl: '',
      thumbnailUrl: '',
      videoUrl: '',
      embedCode: '',
      meetingLink: '',
      kamName: '',
      kamPosition: '',
      kamDescription: '',
      linkedinUrl: '',
      salesPersonImageUrl: '',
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
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertLandingPage> }) => {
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


  const onSubmit = async (data: InsertLandingPage) => {
    // Debug logging
    console.log('Form data being submitted:', data);
    console.log('Form errors:', form.formState.errors);
    
    if (editingPage) {
      // For updates, only send fields that have values to preserve existing data
      const updateData: Partial<InsertLandingPage> = {
        ...data,
      };
      
      // Remove empty optional fields to preserve existing values
      if (!data.logoUrl || data.logoUrl.trim() === '') {
        delete updateData.logoUrl;
      }
      if (!data.companyWebsite || data.companyWebsite.trim() === '') {
        delete updateData.companyWebsite;
      }
      if (!data.thumbnailUrl || data.thumbnailUrl.trim() === '') {
        delete updateData.thumbnailUrl;
      }
      if (!data.videoUrl || data.videoUrl.trim() === '') {
        delete updateData.videoUrl;
      }
      if (!data.salesPersonImageUrl || data.salesPersonImageUrl.trim() === '') {
        delete updateData.salesPersonImageUrl;
      }
      
      updateMutation.mutate({ id: editingPage.id, data: updateData });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (page: LandingPage) => {
    setEditingPage(page);
    setIsCreating(true);
    form.reset({
      slug: page.slug,
      templateType: (page.templateType as 'customer' | 'kam') || 'customer',
      companyName: page.companyName,
      companyWebsite: page.companyWebsite || '',
      logoUrl: page.logoUrl || '',
      thumbnailUrl: page.thumbnailUrl || '',
      videoUrl: page.videoUrl || '',
      embedCode: page.embedCode,
      meetingLink: page.meetingLink || '',
      kamName: page.kamName || '',
      kamPosition: page.kamPosition || '',
      kamDescription: page.kamDescription || '',
      linkedinUrl: page.linkedinUrl || '',
      salesPersonImageUrl: page.salesPersonImageUrl || '',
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
    <div className="min-h-screen bg-did-black py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-bold text-white">Landing Page <span className="text-did-orange">Builder</span></h1>
            <p className="text-gray-300 mt-2 text-lg">Erstellen und verwalten Sie dynamische Landing Pages mit D-ID Agenten</p>
          </div>
          <Button 
            onClick={() => setIsCreating(true)}
            className="bg-did-orange hover:bg-orange-600 text-white font-semibold px-6 py-3"
          >
            <Plus className="w-4 h-4 mr-2" />
            Neue Landing Page
          </Button>
        </div>

        {/* Create/Edit Form */}
        {isCreating && (
          <Card className="mb-8 bg-did-dark border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-2xl">
                {editingPage ? 'Landing Page bearbeiten' : 'Neue Landing Page erstellen'}
              </CardTitle>
              <CardDescription className="text-gray-300 text-lg">
                {editingPage 
                  ? 'Bearbeiten Sie die Felder, um die Landing Page zu aktualisieren.'
                  : 'Füllen Sie alle Felder aus, um eine neue Landing Page für Ihren Kunden zu erstellen.'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Template Selection */}
                <div className="mb-6 p-6 bg-black rounded-lg border border-gray-700">
                  <Label htmlFor="templateType" className="text-xl font-semibold text-white">Template-Typ auswählen *</Label>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div 
                      className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
                        form.watch('templateType') === 'customer' 
                          ? 'border-did-orange bg-did-orange bg-opacity-10' 
                          : 'border-gray-600 hover:border-gray-500 bg-did-dark'
                      }`}
                      onClick={() => form.setValue('templateType', 'customer')}
                    >
                      <input
                        type="radio"
                        value="customer"
                        {...form.register('templateType')}
                        className="sr-only"
                      />
                      <h3 className="font-semibold text-white">Kunden Landing Page</h3>
                      <p className="text-sm text-gray-300 mt-2">
                        Für Ihre Kunden mit deren Branding und Informationen
                      </p>
                    </div>
                    <div 
                      className={`p-6 border-2 rounded-lg cursor-pointer transition-all ${
                        form.watch('templateType') === 'kam' 
                          ? 'border-did-orange bg-did-orange bg-opacity-10' 
                          : 'border-gray-600 hover:border-gray-500 bg-did-dark'
                      }`}
                      onClick={() => form.setValue('templateType', 'kam')}
                    >
                      <input
                        type="radio"
                        value="kam"
                        {...form.register('templateType')}
                        className="sr-only"
                      />
                      <h3 className="font-semibold text-white">KAM Landing Page</h3>
                      <p className="text-sm text-gray-300 mt-2">
                        Für D-ID Key Account Manager - persönliche Vorstellung
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="slug" className="text-white font-semibold">URL-Slug *</Label>
                    <Input
                      id="slug"
                      placeholder={form.watch('templateType') === 'kam' ? 'z.B. john-doe-kam' : 'z.B. mein-unternehmen'}
                      {...form.register('slug')}
                      className="bg-black border-gray-600 text-white"
                    />
                    <p className="text-sm text-gray-400 mt-1">
                      Wird verwendet für: /page/ihr-slug
                    </p>
                  </div>
                  
                  {/* Conditional fields based on template type */}
                  {form.watch('templateType') === 'customer' ? (
                    <>
                      <div>
                        <Label htmlFor="companyName" className="text-white font-semibold">Firmenname *</Label>
                        <Input
                          id="companyName"
                          placeholder="z.B. Mein Unternehmen GmbH"
                          {...form.register('companyName')}
                          className="bg-black border-gray-600 text-white"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="companyWebsite" className="text-white font-semibold">Firmen-Website</Label>
                        <Input
                          id="companyWebsite"
                          placeholder="https://www.firma.de oder firma.de"
                          {...form.register('companyWebsite')}
                          className="bg-black border-gray-600 text-white"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="logoUrl" className="text-white font-semibold">Firmen-Logo URL *</Label>
                        <Input
                          id="logoUrl"
                          placeholder="https://example.com/logo.png"
                          {...form.register('logoUrl')}
                          className="bg-black border-gray-600 text-white"
                        />
                        <p className="text-sm text-gray-400 mt-1">
                          URL zum Firmen-Logo (PNG, JPG, SVG empfohlen)
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <Label htmlFor="kamName" className="text-white font-semibold">Ihr Name *</Label>
                        <Input
                          id="kamName"
                          placeholder="z.B. John Doe"
                          {...form.register('kamName')}
                          className="bg-black border-gray-600 text-white"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="kamPosition" className="text-white font-semibold">Position *</Label>
                        <Input
                          id="kamPosition"
                          placeholder="z.B. Senior Key Account Manager"
                          {...form.register('kamPosition')}
                          className="bg-black border-gray-600 text-white"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="logoUrl" className="text-white font-semibold">D-ID Logo URL *</Label>
                        <Input
                          id="logoUrl"
                          placeholder="https://d-id.com/logo.png"
                          {...form.register('logoUrl')}
                          className="bg-black border-gray-600 text-white"
                        />
                        <p className="text-sm text-gray-400 mt-1">
                          URL zum D-ID Logo (PNG, JPG, SVG empfohlen)
                        </p>
                      </div>
                      
                      <div>
                        <Label htmlFor="linkedinUrl" className="text-white font-semibold">LinkedIn Profil</Label>
                        <Input
                          id="linkedinUrl"
                          placeholder="https://linkedin.com/in/ihr-profil"
                          {...form.register('linkedinUrl')}
                          className="bg-black border-gray-600 text-white"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="salesPersonImageUrl" className="text-white font-semibold">Ihr Profilbild</Label>
                        <Input
                          id="salesPersonImageUrl"
                          placeholder="https://example.com/ihr-foto.jpg"
                          {...form.register('salesPersonImageUrl')}
                          className="bg-black border-gray-600 text-white"
                        />
                        <p className="text-sm text-gray-400 mt-1">
                          Optional: URL zu Ihrem individuellen Profilbild
                        </p>
                      </div>
                      
                      <div className="md:col-span-2">
                        <Label htmlFor="kamDescription" className="text-white font-semibold">Kurze Beschreibung</Label>
                        <Textarea
                          id="kamDescription"
                          placeholder="Erzählen Sie kurz über sich und Ihre Expertise..."
                          className="min-h-[80px] bg-black border-gray-600 text-white"
                          {...form.register('kamDescription')}
                        />
                        <p className="text-sm text-gray-400 mt-1">
                          Optional: Persönliche Beschreibung für Ihre KAM Landing Page
                        </p>
                      </div>
                    </>
                  )}
                  
                  <div>
                    <Label htmlFor="thumbnailUrl" className="text-white font-semibold">Video-Thumbnail URL</Label>
                    <Input
                      id="thumbnailUrl"
                      placeholder="https://example.com/thumbnail.jpg"
                      {...form.register('thumbnailUrl')}
                      className="bg-black border-gray-600 text-white"
                    />
                    <p className="text-sm text-gray-400 mt-1">
                      Vorschaubild für das Video
                    </p>
                  </div>
                  
                  <div>
                    <Label htmlFor="videoUrl" className="text-white font-semibold">D-ID Video URL</Label>
                    <Input
                      id="videoUrl"
                      placeholder="https://d-id-clips-prod.s3.us-west-2.amazonaws.com/..."
                      {...form.register('videoUrl')}
                      className="bg-black border-gray-600 text-white"
                    />
                    <p className="text-sm text-gray-400 mt-1">
                      Video wird beim Klick auf Thumbnail abgespielt
                    </p>
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label htmlFor="embedCode" className="text-white font-semibold">D-ID Embed Code *</Label>
                    <Textarea
                      id="embedCode"
                      placeholder='<script type="module" src="https://agent.d-id.com/v2/index.js" data-mode="fabio" data-client-key="..." data-agent-id="..." data-name="did-agent" data-monitor="true" data-orientation="horizontal" data-position="right"></script>'
                      className="font-mono text-sm min-h-[100px] bg-black border-gray-600 text-white"
                      {...form.register('embedCode')}
                    />
                    <p className="text-sm text-gray-400 mt-1">
                      Kopieren Sie den kompletten Embed Code direkt von D-ID
                    </p>
                  </div>
                  
                  <div className="md:col-span-2">
                    <Label htmlFor="meetingLink" className="text-white font-semibold">Meeting Link *</Label>
                    <Input
                      id="meetingLink"
                      placeholder="https://meetings.salesloft.com/..."
                      {...form.register('meetingLink')}
                      className="bg-black border-gray-600 text-white"
                    />
                  </div>
                </div>

                {/* Display form errors */}
                {Object.keys(form.formState.errors).length > 0 && (
                  <div className="bg-red-900 bg-opacity-20 border border-red-600 rounded-lg p-4">
                    <h4 className="text-red-300 font-semibold mb-2">Bitte korrigieren Sie folgende Fehler:</h4>
                    <ul className="text-red-200 text-sm space-y-1">
                      {Object.entries(form.formState.errors).map(([field, error]) => (
                        <li key={field}>
                          <strong>{getFieldLabel(field)}:</strong> {error?.message}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex gap-4">
                  <Button 
                    type="submit" 
                    disabled={createMutation.isPending || updateMutation.isPending}
                    className="bg-did-orange hover:bg-orange-600 text-white font-semibold px-8 py-3"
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
                    className="border-gray-600 text-white hover:bg-gray-800"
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
            <Card className="p-8 text-center bg-did-dark border-gray-700">
              <p className="text-white">Lade Landing Pages...</p>
            </Card>
          ) : landingPages?.length === 0 ? (
            <Card className="p-8 text-center md:col-span-2 lg:col-span-3 bg-did-dark border-gray-700">
              <p className="text-gray-300">Noch keine Landing Pages erstellt.</p>
              <p className="text-sm text-gray-400 mt-2">Klicken Sie auf "Neue Landing Page" um zu beginnen.</p>
            </Card>
          ) : (
            landingPages?.map((page) => (
              <Card key={page.id} className="card-hover bg-did-dark border-gray-700">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg text-white">
                        {page.templateType === 'kam' ? `${page.kamName || page.companyName}` : page.companyName}
                      </CardTitle>
                      <CardDescription className="text-gray-400">
                        /{page.slug}
                        <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                          page.templateType === 'kam' 
                            ? 'bg-did-orange bg-opacity-20 text-did-orange border border-did-orange' 
                            : 'bg-green-900 bg-opacity-30 text-green-400 border border-green-600'
                        }`}>
                          {page.templateType === 'kam' ? 'KAM' : 'Kunde'}
                        </span>
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                        className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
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
                        className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(page.id)}
                        disabled={deleteMutation.isPending}
                        className="border-red-600 text-red-400 hover:bg-red-900 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium text-white">Embed Code:</span>
                      <p className="text-gray-400 font-mono text-xs truncate">{page.embedCode.substring(0, 50)}...</p>
                    </div>
                    <div>
                      <span className="font-medium text-white">Meeting:</span>
                      <p className="text-gray-400 text-xs truncate">{page.meetingLink}</p>
                    </div>
                    <div>
                      <span className="font-medium text-white">Erstellt:</span>
                      <p className="text-gray-400 text-xs">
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