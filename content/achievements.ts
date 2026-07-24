import type { Achievement } from "./types";

// Real achievements. Each entry renders as: title · issuer — date, with an
// optional description and an optional link. Add or remove entries freely.

export const achievements: Achievement[] = [
  {
    title: "3rd Place — Economics Research Forum",
    issuer: "Dept. of Economics, Chung-Ang University",
    date: "2025",
    description:
      "Team research project — “Does building new dormitories lower rents for nearby housing?” I ran the empirical analysis, applying a range of data-analysis methods to large housing datasets. We presented the results at National Taiwan University (Dec 2025) to faculty and students.",
    url: "https://econ.cau.ac.kr/news/notice/?mod=document&keyword=%ED%8F%AC%EB%9F%BC&uid=102",
  },
];
