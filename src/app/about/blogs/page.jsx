import Link from "next/link";

const BlogsPage = () => {
    const blogs = [
  {
    id: 1,
    title: "Mastering React Hooks: A Complete Guide",
    slug: "mastering-react-hooks",
    author: {
      name: "Sarah Chen",
      avatar: "https://i.pravatar.cc/150?img=47",
      role: "Senior Frontend Engineer"
    },
    category: "React",
    tags: ["react", "hooks", "javascript", "frontend"],
    excerpt: "Dive deep into React Hooks — from useState and useEffect to custom hooks — and learn how to write cleaner, more reusable components.",
    coverImage: "https://picsum.photos/seed/react/800/450",
    publishedAt: "2025-11-14T09:00:00Z",
    readTime: 8,
    likes: 342,
    comments: 27,
    featured: true
  },
  {
    id: 2,
    title: "Tailwind CSS: Utility-First Design at Scale",
    slug: "tailwind-css-utility-first-design",
    author: {
      name: "Marcus Webb",
      avatar: "https://i.pravatar.cc/150?img=12",
      role: "UI/UX Developer"
    },
    category: "CSS",
    tags: ["tailwind", "css", "design", "styling"],
    excerpt: "Learn how Tailwind CSS changes the way you think about styling — and how to keep your codebase clean even as your project grows.",
    coverImage: "https://picsum.photos/seed/tailwind/800/450",
    publishedAt: "2025-12-01T10:30:00Z",
    readTime: 6,
    likes: 218,
    comments: 14,
    featured: false
  },
  {
    id: 3,
    title: "Building a REST API with Node.js and Express",
    slug: "rest-api-nodejs-express",
    author: {
      name: "Aisha Patel",
      avatar: "https://i.pravatar.cc/150?img=32",
      role: "Full Stack Developer"
    },
    category: "Backend",
    tags: ["nodejs", "express", "api", "backend"],
    excerpt: "A step-by-step walkthrough of building a scalable REST API using Node.js, Express, and best practices for authentication and error handling.",
    coverImage: "https://picsum.photos/seed/nodejs/800/450",
    publishedAt: "2026-01-20T08:00:00Z",
    readTime: 12,
    likes: 504,
    comments: 43,
    featured: true
  },
  {
    id: 4,
    title: "Understanding JavaScript's Event Loop",
    slug: "javascript-event-loop-explained",
    author: {
      name: "Daniel Osei",
      avatar: "https://i.pravatar.cc/150?img=68",
      role: "JavaScript Educator"
    },
    category: "JavaScript",
    tags: ["javascript", "async", "performance", "fundamentals"],
    excerpt: "The event loop is at the heart of JavaScript's non-blocking nature. This guide breaks it down with clear visuals and real-world examples.",
    coverImage: "https://picsum.photos/seed/jsloop/800/450",
    publishedAt: "2026-03-05T11:00:00Z",
    readTime: 10,
    likes: 389,
    comments: 31,
    featured: false
  }
];

    return (
        <div>
            <h2 className="text-3xl font-bold mb-4">Blogs</h2>
            {
                blogs.map(blog => (
                    <div key={blog.id} className="mb-4">
                        <h3 className="text-xl font-semibold">{blog.title}</h3>
                        <p className="text-gray-600">{blog.excerpt}</p>
                        <Link href={`/about/blogs/${blog.id}`}>Show Details</Link>
                    </div>
                ))
            }
        </div>
    );
};

export default BlogsPage;