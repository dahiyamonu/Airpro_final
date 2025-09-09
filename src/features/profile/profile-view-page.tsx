'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

const fetchProfile = async (profileId: string | undefined) => {
  // Replace with your actual API call
  if (!profileId) return null;
  // Example: const res = await fetch(`/api/profile/${profileId}`);
  // return res.ok ? await res.json() : null;
  return null; // No profile by default
};

const ProfileViewPage: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const profileId = params?.profileId as string | undefined;

  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      const data = await fetchProfile(profileId);
      if (!data) {
        router.replace('/dashboard/profile/create');
      } else {
        setProfileData(data);
      }
      setLoading(false);
    };
    loadProfile();
  }, [profileId, router]);

  if (loading || !profileData) return null;

  return (
    <div className="p-4">
      <Heading
        title={`${profileData.firstname} ${profileData.lastname}`}
        description="Profile Details"
      />
      <Separator />
      <div className="mt-4">
        <h2 className="text-lg font-semibold">Contact Information</h2>
        <p>Email: {profileData.email}</p>
        <p>Contact Number: {profileData.contactno}</p>
        <p>Country: {profileData.country}</p>
        <p>City: {profileData.city}</p>
      </div>
      <Separator />
      <div className="mt-4">
        <h2 className="text-lg font-semibold">Work Experience</h2>
        {profileData.jobs?.map((job: any, index: number) => (
          <div key={index} className="mb-4">
            <h3 className="font-medium">
              {job.jobtitle} at {job.employer}
            </h3>
            <p>
              {job.startdate} - {job.enddate}
            </p>
            <p>
              {job.jobcity}, {job.jobcountry}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <Button onClick={() => router.push('/dashboard/profile/edit')}>
          Edit Profile
        </Button>
      </div>
    </div>
  );
};

export default ProfileViewPage;