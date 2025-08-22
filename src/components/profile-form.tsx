"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';

import type { UserProfile } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { filterAboutAction } from '@/app/actions';
import { Loader2, Wand2 } from 'lucide-react';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  about: z.string().min(20, 'Tell us a bit more! At least 20 characters, please.').max(500, 'About section is too long (max 500 characters).'),
  genderPreference: z.enum(['Men', 'Women', 'Everyone'], {
    required_error: 'Please select your preference.',
  }),
});

interface ProfileFormProps {
  user: UserProfile;
  onProfileUpdate: (profile: UserProfile) => void;
}

export function ProfileForm({ user, onProfileUpdate }: ProfileFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name || '',
      about: user.about || '',
      genderPreference: user.genderPreference || 'Everyone',
    },
  });

  async function onSubmit(values: z.infer<typeof profileSchema>) {
    setIsSubmitting(true);
    
    const filterResult = await filterAboutAction(values.about);
    
    if (!filterResult.success) {
      toast({ title: 'Error', description: filterResult.error, variant: 'destructive' });
      setIsSubmitting(false);
      return;
    }
    
    if (filterResult.data.isVulgar) {
        toast({ title: 'Content Moderated', description: 'Your "About" section was updated to remove inappropriate content.' });
    }

    const updatedProfile: UserProfile = {
      ...user,
      name: values.name,
      about: filterResult.data.filteredAbout,
      genderPreference: values.genderPreference,
    };
    
    onProfileUpdate(updatedProfile);
    toast({ title: 'Profile Saved!', description: 'Great! Now you\'re ready for MatchMaker Monday.' });
    
    setIsSubmitting(false);
  }

  return (
    <Card className="w-full max-w-2xl animate-bounce-in border-2">
        <CardHeader>
            <CardTitle className="font-headline text-3xl font-black">Create Your Profile</CardTitle>
            <CardDescription>
                Welcome, <span className="font-bold text-primary-foreground">{user.pseudoname}</span>!
                This helps our AI find you the best match.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Your Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="What should we call you?" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="about"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>About You</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder="Tell us about your hobbies, passions, and what makes you unique..."
                                        className="resize-none"
                                        rows={5}
                                        {...field}
                                    />
                                </FormControl>
                                <FormDescription>This is what your potential matches will see!</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="genderPreference"
                        render={({ field }) => (
                            <FormItem className="space-y-3">
                                <FormLabel>I'm interested in...</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                        className="flex flex-col sm:flex-row gap-2 sm:gap-4"
                                    >
                                        <FormItem className="flex items-center space-x-3 space-y-0 p-2 rounded-md hover:bg-secondary">
                                            <FormControl><RadioGroupItem value="Men" /></FormControl>
                                            <FormLabel className="font-normal cursor-pointer">Men</FormLabel>
                                        </FormItem>
                                        <FormItem className="flex items-center space-x-3 space-y-0 p-2 rounded-md hover:bg-secondary">
                                            <FormControl><RadioGroupItem value="Women" /></FormControl>
                                            <FormLabel className="font-normal cursor-pointer">Women</FormLabel>
                                        </FormItem>
                                        <FormItem className="flex items-center space-x-3 space-y-0 p-2 rounded-md hover:bg-secondary">
                                            <FormControl><RadioGroupItem value="Everyone" /></FormControl>
                                            <FormLabel className="font-normal cursor-pointer">Everyone</FormLabel>
                                        </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold h-12" disabled={isSubmitting}>
                        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                        Save Profile & Find Love
                    </Button>
                </form>
            </Form>
        </CardContent>
    </Card>
  );
}
