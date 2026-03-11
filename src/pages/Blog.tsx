import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getApiUrl, getImageUrl } from "@/lib/api-client";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Image as ImageIcon, MapPin, Calendar } from "lucide-react";

// Import banner images
import aboutHiking from "@/assets/about-hiking.jpg";
import aboutGroup from "@/assets/about-group.jpg";
import aboutSafari from "@/assets/about-safari.jpg";
import aboutTeam from "@/assets/about-team.jpg";

interface BlogPost {
  _id: string;
  title: string;
  text: string;
  media: string[];
  location?: string;
  createdAt: string;
}

const fetchBlogs = async (): Promise<BlogPost[]> => {
  const response = await fetch(getApiUrl("/blogs"));
  if (!response.ok) throw new Error("Failed to fetch blogs");
  return response.json();
};

const isVideo = (filename: string) => {
  const videoExtensions = [".mp4", ".webm", ".mov", ".avi", ".mkv"];
  return videoExtensions.some((ext) => filename.toLowerCase().endsWith(ext));
};

const bannerImages = [aboutHiking, aboutGroup, aboutSafari, aboutTeam];

const Blog = () => {
  const [filter, setFilter] = useState<"all" | "photos" | "videos">("all");

  const { data: blogs, isLoading, error } = useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
  });

  const filteredBlogs = blogs?.filter((blog) => {
    if (filter === "all") return true;
    if (filter === "photos") return blog.media.some((m) => !isVideo(m));
    if (filter === "videos") return blog.media.some((m) => isVideo(m));
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Fixed Banner with Images */}
        <section className="relative h-[400px] md:h-[500px] overflow-hidden">
          {/* Image Grid */}
          <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4">
            {bannerImages.map((img, index) => (
              <div key={index} className="relative overflow-hidden">
                <img
                  src={img}
                  alt={`Safari adventure ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
              </div>
            ))}
          </div>
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-transparent to-background" />
          
          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-4 animate-fade-in">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-lg">
                Our <span className="text-accent">Blog</span>
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md">
                Explore our adventures, travel stories, and stunning moments captured from around the world.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="py-6 border-b border-border">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-center gap-4">
              {[
                { key: "all", label: "All", icon: null },
                { key: "photos", label: "Photos", icon: ImageIcon },
                { key: "videos", label: "Videos", icon: Play },
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key as typeof filter)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                    filter === key
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="aspect-video rounded-xl" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-20">
                <p className="text-destructive text-lg">
                  Failed to load blog posts. Make sure your backend is running.
                </p>
              </div>
            ) : filteredBlogs && filteredBlogs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredBlogs.map((blog) => (
                  <BlogCard key={blog._id} blog={blog} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">
                  No blog posts found. Check back later!
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

const BlogCard = ({ blog }: { blog: BlogPost }) => {
  const [activeMedia, setActiveMedia] = useState(0);
  const currentMedia = blog.media[activeMedia];
  const isCurrentVideo = currentMedia && isVideo(currentMedia);

  return (
    <article className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-border">
      {/* Media Container */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        {currentMedia ? (
          isCurrentVideo ? (
            <video
              src={getImageUrl(`blogs/${currentMedia}`)}
              controls
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={getImageUrl(`blogs/${currentMedia}`)}
              alt={blog.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          )
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ImageIcon className="w-12 h-12 text-muted-foreground" />
          </div>
        )}

        {/* Media Type Badge */}
        {currentMedia && (
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-background/80 backdrop-blur-sm text-xs font-medium text-foreground flex items-center gap-1">
            {isCurrentVideo ? <Play className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}
            {isCurrentVideo ? "Video" : "Photo"}
          </div>
        )}

        {/* Media Navigation */}
        {blog.media.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {blog.media.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveMedia(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === activeMedia
                    ? "bg-primary w-6"
                    : "bg-background/60 hover:bg-background/80"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {blog.title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
          {blog.text}
        </p>

        {/* Meta Info */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {blog.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {blog.location}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {new Date(blog.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </article>
  );
};

export default Blog;
