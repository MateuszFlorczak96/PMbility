import type { Metadata } from "next";
import { BlogPage, blogCopy } from "../../../components/BlogPage";

export const metadata: Metadata = {
  title: blogCopy.pl.metaTitle,
  description: blogCopy.pl.metaDescription,
  alternates: {
    canonical: "/pl/blog",
    languages: {
      pl: "/pl/blog",
      en: "/en/blog"
    }
  }
};

export default function PolishBlogPage() {
  return <BlogPage locale="pl" />;
}
