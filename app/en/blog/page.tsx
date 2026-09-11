import type { Metadata } from "next";
import { BlogPage, blogCopy } from "../../../components/BlogPage";

export const metadata: Metadata = {
  title: blogCopy.en.metaTitle,
  description: blogCopy.en.metaDescription,
  alternates: {
    canonical: "/en/blog",
    languages: {
      pl: "/pl/blog",
      en: "/en/blog"
    }
  }
};

export default function EnglishBlogPage() {
  return <BlogPage locale="en" />;
}
