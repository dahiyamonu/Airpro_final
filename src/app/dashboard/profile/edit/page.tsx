'use client';
import  ProfileEditForm from "@/features/profile/profile-edit-form";

export default function Page() {
  return (
    <ProfileEditForm
      initialData={{
        firstname: "",
        lastname: "",
        email: "",
        contactno: 0,
        country: "",
        city: "",
        jobs: [
          {
            jobcountry: "",
            jobcity: "",
            jobtitle: "",
            employer: "",
            startdate: "",
            enddate: "",
          },
        ],
      }}
    />
  );
}
