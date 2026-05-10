export interface Dog {
  id: string;
  name: string;
  age: string;
  breed: string;
  imageUrl: string;
  tags: string[];
  personality: string;
  story: string;
  favorite: string;
}

export const dogs: Dog[] = [
  {
    id: "d1",
    name: "마루",
    age: "3살 추정",
    breed: "믹스견 (진도 계열)",
    imageUrl: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1500&auto=format&fit=crop",
    tags: ["#활발해요", "#사람바라기", "#터그놀이_러버"],
    personality: "처음엔 조금 소심할 수 있지만, 5분만 지나면 가장 친한 친구가 되어주는 따뜻한 아이예요.",
    story: "비 오는 날, 폐공장 근처에서 구조되었어요. 비를 무서워하던 아이가 이제는 햇살 아래서 뛰노는 걸 가장 좋아하게 되었답니다.",
    favorite: "고구마 말랭이와 노란색 테니스 공"
  },
  {
    id: "d2",
    name: "보리",
    age: "5개월",
    breed: "믹스견 (푸들 계열)",
    imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1500&auto=format&fit=crop",
    tags: ["#애교쟁이", "#호기심대장", "#무릎강아지"],
    personality: "호기심이 엄청나게 많은 장난꾸러기! 처음 보는 물건 냄새 맡길 좋아하고 사람 무릎 위를 명당으로 생각해요.",
    story: "박스에 담겨 보호소 앞에 남겨져 있던 보리. 작은 체구지만 누구보다 밥을 잘 먹고 씩씩하게 자라고 있습니다.",
    favorite: "부스럭 소리가 나는 장난감과 닭가슴살 큐브"
  },
  {
    id: "d3",
    name: "겨울",
    age: "4살",
    breed: "골든 리트리버 믹스",
    imageUrl: "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=1500&auto=format&fit=crop",
    tags: ["#점잖음", "#산책매너만점", "#순둥이"],
    personality: "대형견 특유의 듬직함과 어울리는 순한 성격이에요. 다른 강아지 친구들에게도 무척 관대합니다.",
    story: "재개발 지역에 홀로 남겨져 있던 겨울이. 추운 겨울에 구조되어 이름이 겨울이가 되었어요. 지금은 누구보다 따뜻한 마음을 가진 아이랍니다.",
    favorite: "얼음 와그작 씹어먹기와 천천히 걷는 아침 산책"
  },
  {
    id: "d4",
    name: "콩이",
    age: "1살",
    breed: "테리어 믹스",
    imageUrl: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=1500&auto=format&fit=crop",
    tags: ["#개구쟁이", "#폴짝폴짝", "#간식감별사"],
    personality: "에너지가 넘치는 비타민 같은 친구예요. 폴짝폴짝 뛰면서 반겨주는 모습을 보면 피로가 싹 풀릴 거예요.",
    story: "시골 마을에서 짧은 목줄에 묶여 지내다 버림받았어요. 이제는 마음껏 뛸 수 있는 운동장을 가장 사랑합니다.",
    favorite: "숨겨놓은 노즈워크 간식 찾기"
  }
];
