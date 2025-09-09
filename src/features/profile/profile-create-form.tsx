'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Heading } from '@/components/ui/heading';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { profileSchema, type ProfileFormValues } from './utils/form-schema';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { IconAlertTriangle, IconTrash } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { SubmitHandler, useFieldArray, useForm } from 'react-hook-form';

interface ProfileFormType {
  initialData: any | null;
}

const ProfileCreateForm: React.FC<ProfileFormType> = ({ initialData }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({});

  const title = initialData ? 'Edit Profile' : 'Create Your Profile';
  const description = initialData
    ? 'Edit your profile information.'
    : 'To create your profile, please fill in the details below.';

  const defaultValues: ProfileFormValues = {
    firstname: '',
    lastname: '',
    email: '',
    contactno: 0,
    country: '',
    city: '',
    jobs: [
      {
        jobtitle: '',
        employer: '',
        startdate: '',
        enddate: '',
        jobcountry: '',
        jobcity: ''
      }
    ]
  };

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
    mode: 'onChange'
  });

  const {
    control,
    formState: { errors }
  } = form;

  const { append, remove, fields } = useFieldArray({
    control,
    name: 'jobs'
  });

  const processForm: SubmitHandler<ProfileFormValues> = (formData) => {
    setData(formData);
    // TODO: API call to save the profile data
  };

  return (
    <>
      <div className='flex items-center justify-between'>
        <Heading title={title} description={description} />
      </div>
      <Separator />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(processForm)} className='w-full space-y-8'>
          <div className='gap-8 md:grid md:grid-cols-3'>
            <FormField control={form.control} name='firstname' render={({ field }) => (
              <FormItem>
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input disabled={loading} placeholder='John' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name='lastname' render={({ field }) => (
              <FormItem>
                <FormLabel>Last Name</FormLabel>
                <FormControl>
                  <Input disabled={loading} placeholder='Doe' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name='email' render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input disabled={loading} placeholder='johndoe@gmail.com' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name='contactno' render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Number</FormLabel>
                <FormControl>
                  <Input type='tel' placeholder='Enter your contact number' disabled={loading} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name='country' render={({ field }) => (
              <FormItem>
                <FormLabel>Country</FormLabel>
                <Select disabled={loading} onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder='Select a country' />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {/* Add country options here */}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name='city' render={({ field }) => (
              <FormItem>
                <FormLabel>City</FormLabel>
                <Select disabled={loading} onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder='Select a city' />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {/* Add city options here */}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
          </div>

          {fields.map((field, index) => (
            <Accordion key={field.id}>
              <AccordionItem value={`job-${index}`}>
                <AccordionTrigger>
                  {`Work Experience ${index + 1}`}
                  <Button type='button' variant='outline' onClick={() => remove(index)}>
                    <IconTrash className='h-4 w-4' />
                  </Button>
                </AccordionTrigger>
                <AccordionContent>
                  <div className='grid grid-cols-1 gap-4'>
                    <FormField control={form.control} name={`jobs.${index}.jobtitle`} render={({ field }) => (
                      <FormItem>
                        <FormLabel>Job Title</FormLabel>
                        <FormControl>
                          <Input disabled={loading} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name={`jobs.${index}.employer`} render={({ field }) => (
                      <FormItem>
                        <FormLabel>Employer</FormLabel>
                        <FormControl>
                          <Input disabled={loading} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name={`jobs.${index}.startdate`} render={({ field }) => (
                      <FormItem>
                        <FormLabel>Start Date</FormLabel>
                        <FormControl>
                          <Input type='date' disabled={loading} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name={`jobs.${index}.enddate`} render={({ field }) => (
                      <FormItem>
                        <FormLabel>End Date</FormLabel>
                        <FormControl>
                          <Input type='date' disabled={loading} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name={`jobs.${index}.jobcountry`} render={({ field }) => (
                      <FormItem>
                        <FormLabel>Job Country</FormLabel>
                        <Select disabled={loading} onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder='Select job country' />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {/* Add job country options here */}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name={`jobs.${index}.jobcity`} render={({ field }) => (
                      <FormItem>
                        <FormLabel>Job City</FormLabel>
                        <Select disabled={loading} onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder='Select job city' />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {/* Add job city options here */}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}

          <Button type='button' onClick={() => append({ jobtitle: '', employer: '', startdate: '', enddate: '', jobcountry: '', jobcity: '' })}>
            Add More Experience
          </Button>

          <Button type='submit' disabled={loading}>
            {initialData ? 'Update Profile' : 'Create Profile'}
          </Button>
        </form>
      </Form>
    </>
  );
};

export default ProfileCreateForm;