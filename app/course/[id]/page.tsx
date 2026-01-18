"use client";

import { useParams } from "next/navigation";
import CourseDetailsPage from "../../components/Course/CourseDetailsPage";

const Page = () => {
  const params = useParams(); // Fetch route params in client components

  return (
    <div>
      <CourseDetailsPage id={params?.id} />
    </div>
  );
};

export default Page;
