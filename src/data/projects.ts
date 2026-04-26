export type ProjectDefinition = {
  repoName: string;
  displayTitle: string;
  heroImage: string;
  tags: string[];
  customDescription?: string;
};

export const projects: ProjectDefinition[] = [
  {
    repoName: "Raqiib-Smart-App",
    displayTitle: "Raqiib Smart App",
    heroImage: "https://i.ibb.co/p6D14q3n/Gemini-Generated-Image-n6798cn6798cn679.png",
    tags: ["Flutter", "REST API", "POS System", "Offline Support"],
  },
  {
    repoName: "Islamic-App",
    displayTitle: "Islamic App (Islami)",
    heroImage: "https://i.ibb.co/TDT7MggY/Gemini-Generated-Image-fg4tt3fg4tt3fg4t.png",
    tags: ["Flutter", "Clean Architecture", "APIs"],
  },
  {
    repoName: "Online-Course-App",
    displayTitle: "Online Course App",
    heroImage: "https://placehold.co/1200x800/04071d/7dd3fc/png?text=Online+Course",
    tags: ["Flutter", "MVVM", "Search & Filter"],
  },
  {
    repoName: "Booky-App",
    displayTitle: "Booky App",
    heroImage: "https://placehold.co/1200x800/0c0e23/7dd3fc/png?text=Booky+App",
    tags: ["Flutter", "API Handling", "Architecture"],
  },
  {
    repoName: "Chat-App",
    displayTitle: "Chat App",
    heroImage: "https://placehold.co/1200x800/04071d/cbacf9/png?text=Chat+App",
    tags: ["Flutter", "Firebase", "Real-time"],
  },
  {
    repoName: "E-Learning-App",
    displayTitle: "E-Learning App",
    heroImage: "https://i.ibb.co/s9BpzsLQ/Gemini-Generated-Image-n4sf84n4sf84n4sf.png",
    tags: ["Flutter", "Dashboards", "Roles", "Notifications"],
    customDescription: "تطبيق كورسات بـ 2 dashboards للطالب والمدرس. الطالب بيقدر يشوف الكورسات، يطلب الاشتراك، ويستلم إشعارات بالميتنج. المدرس بيقدر ينشئ كورس، يرفعه، يعدله، يضيف طلاب، ينشئ حسابات ليهم، ويضيف طالب للكورس مع إرسال إشعارات بالميتنج.",
  },
];
