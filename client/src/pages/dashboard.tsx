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
                {/* Template Selection */}
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <Label htmlFor="templateType" className="text-lg font-semibold">Template-Typ auswählen *</Label>
                  <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div 
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        form.watch('templateType') === 'customer' 
                          ? 'border-orange-500 bg-orange-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => form.setValue('templateType', 'customer')}
                    >
                      <input
                        type="radio"
                        value="customer"
                        {...form.register('templateType')}
                        className="sr-only"
                      />
                      <h3 className="font-semibold text-gray-900">Kunden Landing Page</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Für Ihre Kunden mit deren Branding und Informationen
                      </p>
                    </div>
                    <div 
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        form.watch('templateType') === 'kam' 
                          ? 'border-orange-500 bg-orange-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => form.setValue('templateType', 'kam')}
                    >
                      <input
                        type="radio"
                        value="kam"
                        {...form.register('templateType')}
                        className="sr-only"
                      />
                      <h3 className="font-semibold text-gray-900">KAM Landing Page</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Für D-ID Key Account Manager - persönliche Vorstellung
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="slug">URL-Slug *</Label>
                    <Input
                      id="slug"
                      placeholder={form.watch('templateType') === 'kam' ? 'z.B. john-doe-kam' : 'z.B. mein-unternehmen'}
                      {...form.register('slug')}
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Wird verwendet für: /page/ihr-slug
                    </p>
                  </div>
                  
                  {/* Conditional fields based on template type */}
                  {form.watch('templateType') === 'customer' ? (
                    <>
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
                        <Label htmlFor="logoUrl">Firmen-Logo URL *</Label>
                        <Input
                          id="logoUrl"
                          placeholder="https://example.com/logo.png"
                          {...form.register('logoUrl')}
                        />
                        <p className="text-sm text-gray-500 mt-1">
                          URL zum Firmen-Logo (PNG, JPG, SVG empfohlen)
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <Label htmlFor="kamName">Ihr Name *</Label>
                        <Input
                          id="kamName"
                          placeholder="z.B. John Doe"
                          {...form.register('kamName')}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="kamPosition">Position *</Label>
                        <Input
                          id="kamPosition"
                          placeholder="z.B. Senior Key Account Manager"
                          {...form.register('kamPosition')}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="logoUrl">D-ID Logo URL *</Label>
                        <Input
                          id="logoUrl"
                          placeholder="https://d-id.com/logo.png"
                          {...form.register('logoUrl')}
                        />
                        <p className="text-sm text-gray-500 mt-1">
                          URL zum D-ID Logo (PNG, JPG, SVG empfohlen)
                        </p>
                      </div>
                      
                      <div>
                        <Label htmlFor="linkedinUrl">LinkedIn Profil</Label>
                        <Input
                          id="linkedinUrl"
                          placeholder="https://linkedin.com/in/ihr-profil"
                          {...form.register('linkedinUrl')}
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <Label htmlFor="kamDescription">Kurze Beschreibung</Label>
                        <Textarea
                          id="kamDescription"
                          placeholder="Erzählen Sie kurz über sich und Ihre Expertise..."
                          className="min-h-[80px]"
                          {...form.register('kamDescription')}
                        />
                        <p className="text-sm text-gray-500 mt-1">
                          Optional: Persönliche Beschreibung für Ihre KAM Landing Page
                        </p>
                      </div>
                    </>
                  )}
                  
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

                {/* Display form errors */}
                {Object.keys(form.formState.errors).length > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="text-red-800 font-semibold mb-2">Bitte korrigieren Sie folgende Fehler:</h4>
                    <ul className="text-red-700 text-sm space-y-1">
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
                      <CardTitle className="text-lg">
                        {page.templateType === 'kam' ? `${page.kamName || page.companyName}` : page.companyName}
                      </CardTitle>
                      <CardDescription>
                        /{page.slug}
                        <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                          page.templateType === 'kam' 
                            ? 'bg-blue-100 text-blue-800' 
                            : 'bg-green-100 text-green-800'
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