import { Category, Post, Resource, Event, Author } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    name: "Công nghệ",
    slug: "technology",
    description: "Tin tức và xu hướng công nghệ mới nhất",
    color: "#3b82f6",
  },
  {
    id: "2",
    name: "Kinh doanh",
    slug: "business",
    description: "Khởi nghiệp, quản lý và phát triển doanh nghiệp",
    color: "#10b981",
  },
  {
    id: "3",
    name: "Thiết kế",
    slug: "design",
    description: "UI/UX, đồ họa và xu hướng thiết kế",
    color: "#f59e0b",
  },
  {
    id: "4",
    name: "Marketing",
    slug: "marketing",
    description: "Digital marketing, content và growth",
    color: "#ef4444",
  },
  {
    id: "5",
    name: "Phát triển bản thân",
    slug: "personal-development",
    description: "Kỹ năng mềm, học tập và năng suất",
    color: "#8b5cf6",
  },
  {
    id: "6",
    name: "Sức khỏe",
    slug: "health",
    description: "Sức khỏe thể chất và tinh thần",
    color: "#ec4899",
  },
];

export const authors: Author[] = [
  {
    id: "1",
    name: "Nguyễn Văn An",
    avatar: "https://i.pravatar.cc/150?u=1",
    role: "Tech Editor",
  },
  {
    id: "2",
    name: "Trần Thị Bình",
    avatar: "https://i.pravatar.cc/150?u=2",
    role: "Business Analyst",
  },
  {
    id: "3",
    name: "Lê Hoàng Cường",
    avatar: "https://i.pravatar.cc/150?u=3",
    role: "UX Designer",
  },
  {
    id: "4",
    name: "Phạm Thị Dung",
    avatar: "https://i.pravatar.cc/150?u=4",
    role: "Content Strategist",
  },
  {
    id: "5",
    name: "Hoàng Văn Em",
    avatar: "https://i.pravatar.cc/150?u=5",
    role: "Product Manager",
  },
  {
    id: "6",
    name: "Vũ Thị Hương",
    avatar: "https://i.pravatar.cc/150?u=6",
    role: "Health Coach",
  },
];

const generateContent = (title: string) => `
## Giới thiệu

${title} là một chủ đề đang được rất nhiều ngườI quan tâm trong thờI gian gần đây. Trong bài viết này, chúng ta sẽ cùng tìm hiểu sâu về vấn đề này và những ảnh hưởng của nó đến cuộc sống và công việc.

## Bối cảnh hiện tại

Thế giớI đang thay đổi với tốc độ chóng mặt. Những công nghệ mới, phương pháp làm việc mới và xu hướng mới liên tục xuất hiện. Để không bị tụt lại phía sau, việc cập nhật kiến thức và kỹ năng là điều vô cùng cần thiết.

> "Thay đổI là điều duy nhất không bao giờ thay đổI" - Đây là câu nói mà chúng ta luôn cần ghi nhớ.

## Các điểm chính cần lưu ý

### 1. Hiểu rõ bản chất vấn đề

Trước khi đưa ra bất kỳ quyết định nào, điều quan trọng là phảI hiểu rõ bản chất của vấn đề. Đừng vội vàng kết luận dựa trên những thông tin nông cạn.

### 2. Tìm kiếm giải pháp sáng tạo

Trong thờI đạI số, tư duy sáng tạo là một trong những kỹ năng quan trọng nhất. Hãy luôn tìm kiếm những cách làm mới, hiệu quả hơn.

### 3. Học hỏi từ thực tiễn

Lý thuyết là quan trọng, nhưng thực tiễn mới là thước đo cuối cùng. Hãy áp dụng những gì đã học vào công việc thực tế và rút ra bài học.

## Những thách thức thường gặp

- **Thiếu kiên nhẫn**: Nhiều ngườI muốn thấy kết quả ngay lập tức
- **Sợ thất bạI**: Đây là rào cản tâm lý lớn nhất
- **Thiếu nguồn lực**: ThờI gian, tiền bạc và con ngườI
- **Cạnh tranh khốc liệt**: Thị trường ngày càng chật chội

## Giải pháp đề xuất

Dựa trên những phân tích trên, dưới đây là một số giải pháp có thể áp dụng:

1. **Xây dựng chiến lược dài hạn**: Đừng chỉ tập trung vào những lợI ích ngắn hạn
2. **Đầu tư vào con ngườI**: Đội ngũ là tài sản quan trọng nhất
3. **Tận dụng công nghệ**: Tự động hóa và tối ưu hóa quy trình
4. **Xây dựng mốI quan hệ**: Networking là chìa khóa thành công

## Kết luận

${title} không chỉ là một xu hướng nhất thờI mà còn là hướng đi chiến lược cho tương lai. Việc nắm bắt và áp dụng đúng đắn sẽ mang lạI lợI thế cạnh tranh đáng kể.

Hãy bắt đầu ngay hôm nay, dù chỉ với những bước nhỏ. Thành công là tổng hòa của những nỗ lực không ngừng nghỉ.

---

*Bài viết được cập nhật lần cuốI vào ${new Date().toLocaleDateString("vi-VN")}*
`;

const initialPosts: Post[] = [
  {
    id: "1",
    title: "Next.js 14: Những tính năng mới đáng chú ý",
    slug: "nextjs-14-tinh-nang-moi",
    excerpt: "Khám phá App Router, Server Components và những cải tiến hiệu suất trong Next.js 14.",
    content: generateContent("Next.js 14"),
    category: categories[0],
    author: authors[0],
    publishedAt: "2024-01-15",
    readingTime: 8,
    imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
    tags: ["Next.js", "React", "Frontend"],
    views: 15420,
    likes: 342,
  },
  {
    id: "2",
    title: "Chiến lược khởi nghiệp với vốn 0 đồng",
    slug: "khoi-nghiep-von-0-dong",
    excerpt: "Làm thế nào để xây dựng doanh nghiệp thành công mà không cần vốn ban đầu.",
    content: generateContent("Khởi nghiệp 0 đồng"),
    category: categories[1],
    author: authors[1],
    publishedAt: "2024-01-14",
    readingTime: 12,
    imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=400&fit=crop",
    tags: ["Startup", "Khởi nghiệp", "Business"],
    views: 23100,
    likes: 567,
  },
  {
    id: "3",
    title: "UI Trends 2024: Thiết kế cho tương lai",
    slug: "ui-trends-2024",
    excerpt: "Những xu hướng thiết kế giao diện ngườI dùng sẽ thống trị năm 2024.",
    content: generateContent("UI Trends 2024"),
    category: categories[2],
    author: authors[2],
    publishedAt: "2024-01-13",
    readingTime: 6,
    imageUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop",
    tags: ["UI Design", "Trends", "UX"],
    views: 18900,
    likes: 423,
  },
  {
    id: "4",
    title: "Content Marketing: Bí quyết thu hút khách hàng",
    slug: "content-marketing-bi-quyet",
    excerpt: "Cách xây dựng chiến lược content marketing hiệu quả trong thờI đạI số.",
    content: generateContent("Content Marketing"),
    category: categories[3],
    author: authors[3],
    publishedAt: "2024-01-12",
    readingTime: 10,
    imageUrl: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=400&fit=crop",
    tags: ["Marketing", "Content", "SEO"],
    views: 12500,
    likes: 289,
  },
  {
    id: "5",
    title: "7 thói quen của ngườI thành đạt",
    slug: "7-thoi-quen-thanh-dat",
    excerpt: "Học hỏi từ những ngườI thành công nhất thế giớI về thói quen hàng ngày.",
    content: generateContent("Thói quen thành đạt"),
    category: categories[4],
    author: authors[4],
    publishedAt: "2024-01-11",
    readingTime: 15,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop",
    tags: ["Productivity", "Habits", "Success"],
    views: 45600,
    likes: 1234,
  },
  {
    id: "6",
    title: "Yoga cho ngườI làm việc văn phòng",
    slug: "yoga-van-phong",
    excerpt: "Bài tập yoga đơn giản giúp giảm căng thẳng và đau mỏI cho dân văn phòng.",
    content: generateContent("Yoga văn phòng"),
    category: categories[5],
    author: authors[5],
    publishedAt: "2024-01-10",
    readingTime: 5,
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=400&fit=crop",
    tags: ["Yoga", "Health", "Wellness"],
    views: 9800,
    likes: 445,
  },
  {
    id: "7",
    title: "TypeScript 5.0: Những cải tiến vượt bậc",
    slug: "typescript-5-cai-tien",
    excerpt: "Tìm hiểu decorators, const type parameters và các tính năng mới trong TS 5.0.",
    content: generateContent("TypeScript 5.0"),
    category: categories[0],
    author: authors[0],
    publishedAt: "2024-01-09",
    readingTime: 7,
    imageUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop",
    tags: ["TypeScript", "JavaScript", "Programming"],
    views: 11200,
    likes: 378,
  },
  {
    id: "8",
    title: "Quản lý tài chính cá nhân thông minh",
    slug: "quan-ly-tai-chinh-ca-nhan",
    excerpt: "Cách lập ngân sách, tiết kiệm và đầu tư hiệu quả cho ngườI trẻ.",
    content: generateContent("Quản lý tài chính"),
    category: categories[1],
    author: authors[1],
    publishedAt: "2024-01-08",
    readingTime: 11,
    imageUrl: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=400&fit=crop",
    tags: ["Finance", "Money", "Investment"],
    views: 28700,
    likes: 892,
  },
  {
    id: "9",
    title: "Figma Auto Layout: Hướng dẫn từ A-Z",
    slug: "figma-auto-layout",
    excerpt: "Master Auto Layout trong Figma để thiết kế nhanh và linh hoạt hơn.",
    content: generateContent("Figma Auto Layout"),
    category: categories[2],
    author: authors[2],
    publishedAt: "2024-01-07",
    readingTime: 9,
    imageUrl: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&h=400&fit=crop",
    tags: ["Figma", "Design", "Tutorial"],
    views: 15600,
    likes: 523,
  },
  {
    id: "10",
    title: "SEO 2024: Chiến lược tối ưu hóa mới",
    slug: "seo-2024-chien-luoc",
    excerpt: "Cập nhật thuật toán Google và cách thích ứng để tăng thứ hạng tìm kiếm.",
    content: generateContent("SEO 2024"),
    category: categories[3],
    author: authors[3],
    publishedAt: "2024-01-06",
    readingTime: 13,
    imageUrl: "https://images.unsplash.com/photo-1572177812156-58036aae439c?w=800&h=400&fit=crop",
    tags: ["SEO", "Google", "Search"],
    views: 32100,
    likes: 756,
  },
];

// Additional 30 posts data
const additionalTitles = [
  { title: "React Server Components giảI thích đơn giản", category: 0, tags: ["React", "RSC", "Performance"] },
  { title: "Từ lập trình viên đến Tech Lead", category: 0, tags: ["Career", "Leadership", "Tech"] },
  { title: "Docker cho ngườI mớI bắt đầu", category: 0, tags: ["Docker", "DevOps", "Tutorial"] },
  { title: "AI và tương lai của lập trình", category: 0, tags: ["AI", "Machine Learning", "Future"] },
  { title: "Tailwind CSS: Best Practices", category: 0, tags: ["CSS", "Tailwind", "Frontend"] },
  { title: "GraphQL vs REST: Nên chọn cái nào?", category: 0, tags: ["GraphQL", "REST", "API"] },
  { title: "Git workflow cho team hiệu quả", category: 0, tags: ["Git", "Teamwork", "DevOps"] },
  { title: "Testing React với Vitest", category: 0, tags: ["Testing", "React", "Vitest"] },
  { title: "CI/CD Pipeline với GitHub Actions", category: 0, tags: ["CI/CD", "GitHub", "Automation"] },
  { title: "Microservices: Ưu và nhược điểm", category: 0, tags: ["Microservices", "Architecture", "Backend"] },
  { title: "Lean Startup: Xây dựng sản phẩm tốI thiểu", category: 1, tags: ["Lean", "MVP", "Product"] },
  { title: "Kỹ năng đàm phán lương cho developer", category: 1, tags: ["Salary", "Negotiation", "Career"] },
  { title: "Freelance vs Full-time: Lựa chọn nào?", category: 1, tags: ["Freelance", "Career", "Work"] },
  { title: "Xây dựng personal brand cho dev", category: 1, tags: ["Branding", "Career", "Marketing"] },
  { title: "Remote work: Cách làm việc hiệu quả", category: 1, tags: ["Remote", "Productivity", "Work"] },
  { title: "Design System cho doanh nghiệp", category: 2, tags: ["Design System", "UI", "Scale"] },
  { title: "Accessibility trong web design", category: 2, tags: ["A11y", "Accessibility", "Inclusive"] },
  { title: "Typography: Nghệ thuật chọn font", category: 2, tags: ["Typography", "Design", "Fonts"] },
  { title: "Color theory cho UI designers", category: 2, tags: ["Color", "Design", "Theory"] },
  { title: "Micro-interactions trong UX", category: 2, tags: ["Animation", "UX", "Interactions"] },
  { title: "Email marketing với automation", category: 3, tags: ["Email", "Marketing", "Automation"] },
  { title: "Social media strategy 2024", category: 3, tags: ["Social Media", "Strategy", "Growth"] },
  { title: "Conversion Rate Optimization", category: 3, tags: ["CRO", "Conversion", "Analytics"] },
  { title: "Influencer marketing hiệu quả", category: 3, tags: ["Influencer", "Marketing", "Social"] },
  { title: "Video marketing cho doanh nghiệp", category: 3, tags: ["Video", "Content", "Marketing"] },
  { title: "Deep work: Làm việc sâu hiệu quả", category: 4, tags: ["Deep Work", "Focus", "Productivity"] },
  { title: "Time blocking cho ngườI bận", category: 4, tags: ["Time Management", "Productivity", "Planning"] },
  { title: "Học ngoại ngữ cho developer", category: 4, tags: ["Language", "Learning", "Skills"] },
  { title: "Public speaking cho introvert", category: 4, tags: ["Speaking", "Communication", "Confidence"] },
  { title: "Meditation cho ngườI bắt đầu", category: 5, tags: ["Meditation", "Mindfulness", "Mental Health"] },
];

const additionalPosts: Post[] = additionalTitles.map((item, index) => ({
  id: String(index + 11),
  title: item.title,
  slug: item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  excerpt: `Tìm hiểu sâu về ${item.title.toLowerCase()} và cách áp dụng vào thực tế để đạt được kết quả tốt nhất.`,
  content: generateContent(item.title),
  category: categories[item.category],
  author: authors[index % authors.length],
  publishedAt: new Date(Date.now() - (index + 10) * 86400000).toISOString().split("T")[0],
  readingTime: Math.floor(Math.random() * 15) + 5,
  imageUrl: `https://picsum.photos/seed/${index + 11}/800/400`,
  tags: item.tags,
  views: Math.floor(Math.random() * 50000) + 5000,
  likes: Math.floor(Math.random() * 2000) + 100,
}));

// Combine all posts (40 total)
export const posts: Post[] = [...initialPosts, ...additionalPosts];

export const resources: Resource[] = [
  {
    id: "1",
    title: "React Patterns Ebook",
    description: "Tổng hợp 50+ design patterns trong React development",
    type: "ebook",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop",
    author: "React Team",
    date: "2024-01-01",
    downloads: 15420,
  },
  {
    id: "2",
    title: "UI Kit cho Figma",
    description: "500+ components thiết kế sẵn cho dự án của bạn",
    type: "tool",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    author: "DesignPro",
    date: "2023-12-15",
    downloads: 8930,
  },
  {
    id: "3",
    title: "Khóa học TypeScript miễn phí",
    description: "Từ cơ bản đến nâng cao với 100+ bài tập thực hành",
    type: "video",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=300&fit=crop",
    author: "CodeMaster",
    date: "2023-11-20",
    downloads: 0,
  },
  {
    id: "4",
    title: "Marketing Plan Template",
    description: "Template kế hoạch marketing chi tiết cho startup",
    type: "template",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=300&fit=crop",
    author: "GrowthLab",
    date: "2023-10-05",
    downloads: 5620,
  },
  {
    id: "5",
    title: "DevOps Handbook",
    description: "Hướng dẫn toàn diện về DevOps practices",
    type: "article",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=300&fit=crop",
    author: "DevOps Pro",
    date: "2023-09-12",
    downloads: 12100,
  },
  {
    id: "6",
    title: "Resume Template cho Developer",
    description: "5 mẫu CV chuyên nghiệp được ATS-friendly",
    type: "template",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=300&fit=crop",
    author: "CareerHub",
    date: "2023-08-28",
    downloads: 28900,
  },
  {
    id: "7",
    title: "VS Code Extensions Pack",
    description: "Bộ extension tốt nhất cho web development",
    type: "tool",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=400&h=300&fit=crop",
    author: "DevTools",
    date: "2023-07-15",
    downloads: 45600,
  },
  {
    id: "8",
    title: "UX Research Methods Guide",
    description: "Tổng hợp các phương pháp nghiên cứu UX",
    type: "ebook",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&h=300&fit=crop",
    author: "UX Collective",
    date: "2023-06-20",
    downloads: 7800,
  },
  {
    id: "9",
    title: "CSS Grid & Flexbox Cheat Sheet",
    description: "Tài liệu tham khảo nhanh cho CSS layout",
    type: "article",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=400&h=300&fit=crop",
    author: "CSS Tricks",
    date: "2023-05-10",
    downloads: 34500,
  },
  {
    id: "10",
    title: "Startup Financial Model",
    description: "Mô hình tài chính cho startup giai đoạn đầu",
    type: "template",
    url: "#",
    thumbnail: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop",
    author: "Finance101",
    date: "2023-04-01",
    downloads: 9200,
  },
];

export const events: Event[] = [
  {
    id: "1",
    title: "Frontend Vietnam Summit 2024",
    description: "Sự kiện lớn nhất về frontend development tại Việt Nam với sự tham gia của 50+ speakers.",
    date: "2024-03-15",
    time: "08:00 - 18:00",
    location: "Hà Nội",
    type: "hybrid",
    thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    attendees: 1200,
    maxAttendees: 1500,
    speakers: [
      { id: "1", name: "Nguyễn Văn A", role: "Senior Frontend Engineer @ Google", avatar: "https://i.pravatar.cc/150?u=10" },
      { id: "2", name: "Trần Thị B", role: "Tech Lead @ Shopee", avatar: "https://i.pravatar.cc/150?u=11" },
    ],
  },
  {
    id: "2",
    title: "UX/UI Design Workshop",
    description: "Workshop thực hành về thiết kế trảI nghiệm ngườI dùng với Figma.",
    date: "2024-02-20",
    time: "14:00 - 17:00",
    location: "Online",
    type: "online",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    attendees: 500,
    maxAttendees: 1000,
    speakers: [
      { id: "3", name: "Lê Hoàng C", role: "Product Designer @ Figma", avatar: "https://i.pravatar.cc/150?u=12" },
    ],
  },
  {
    id: "3",
    title: "Tech Startup Networking Night",
    description: "Đêm giao lưu kết nốI founders, investors và tech talents.",
    date: "2024-02-28",
    time: "18:00 - 22:00",
    location: "TP. Hồ Chí Minh",
    type: "offline",
    thumbnail: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&h=400&fit=crop",
    attendees: 200,
    maxAttendees: 300,
    speakers: [
      { id: "4", name: "Phạm Văn D", role: "Founder @ TechStartup", avatar: "https://i.pravatar.cc/150?u=13" },
      { id: "5", name: "Vũ Thị E", role: "Venture Capitalist", avatar: "https://i.pravatar.cc/150?u=14" },
    ],
  },
  {
    id: "4",
    title: "AI & Machine Learning Conference",
    description: "Hội nghị chuyên sâu về ứng dụng AI trong sản phẩm.",
    date: "2024-04-10",
    time: "09:00 - 17:00",
    location: "Đà Nẵng",
    type: "hybrid",
    thumbnail: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?w=600&h=400&fit=crop",
    attendees: 800,
    maxAttendees: 1000,
    speakers: [
      { id: "6", name: "Đỗ Minh F", role: "AI Researcher", avatar: "https://i.pravatar.cc/150?u=15" },
      { id: "7", name: "Bùi Thị G", role: "ML Engineer @ Microsoft", avatar: "https://i.pravatar.cc/150?u=16" },
    ],
  },
  {
    id: "5",
    title: "Product Management 101",
    description: "Khóa học miễn phí về quản lý sản phẩm cho ngườI mớI bắt đầu.",
    date: "2024-02-15",
    time: "19:00 - 21:00",
    location: "Online",
    type: "online",
    thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&h=400&fit=crop",
    attendees: 1500,
    speakers: [
      { id: "8", name: "Hoàng Văn H", role: "CPO @ StartupVN", avatar: "https://i.pravatar.cc/150?u=17" },
    ],
  },
  {
    id: "6",
    title: "DevOps Vietnam Meetup",
    description: "Gặp gỡ cộng đồng DevOps Việt Nam để chia sẻ kinh nghiệm.",
    date: "2024-03-05",
    time: "18:30 - 21:00",
    location: "TP. Hồ Chí Minh",
    type: "offline",
    thumbnail: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=600&h=400&fit=crop",
    attendees: 150,
    maxAttendees: 200,
    speakers: [
      { id: "9", name: "Ngô Thị I", role: "DevOps Engineer @ AWS", avatar: "https://i.pravatar.cc/150?u=18" },
    ],
  },
];
