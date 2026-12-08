export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** 프로필 사진 경로. 비워 두면 이름 첫 글자로 원형 아바타를 그립니다. */
  imageUrl?: string;
  links: LinkItem[];
};

// TODO: 보여 주기용 더미 값입니다. 사진과 링크 주소를 실제 값으로 바꿔 주세요.
export const profile: Profile = {
  name: "이다원",
  bio: "바이브코딩은 신이다. | 초보 개발자",
  imageUrl: "/momonga.jpg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
    { id: "blog", title: "Blog", url: "https://example.com/" },
  ],
};
