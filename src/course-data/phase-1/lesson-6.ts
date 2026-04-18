import { Lecture } from "../../types";

export const lesson6: Lecture = {
  id: "lesson-6-weekend-plans",
  title:
    "Lesson 6: 지난 주말과 이번 주말 계획 (Kế hoạch cuối tuần trước và tuần này)",
  part: "Sở thích, Hoạt động & Thì quá khứ",
  tags: ["Past Tense", "Hobbies", "Activities", "Proposals"],
  readingContent: `안녕하십니까? 여러분은 지난 주말을 어떻게 **보냈어요**?

저는 **어제** 집에서 **일찍** **빨래했어**요. 그리고 오후에 **친구를 만났어**요. 우리는 같이 **백화점**에서 **쇼핑했어**요. 저는 **바지**하고 **모자**를 샀어요. 제 친구는 **치마**를 샀어요.

**쇼핑** 후에 우리는 **외식했어**요. **어느** 식당에 갔어요? **한국** 식당에 갔어요. 거기에서 **불고기**하고 **비빔밥**을 **먹었어**요. **과일**도 **먹었어**요. **딸기**하고 **포도**가 아주 달았어요. 저녁에 우리는 **액션 영화를 봤어**요. 저는 **공포 영화**를 **싫어해**요. 그래서 **액션 영화**를 **봤어**요. 아주 **재미있었어**요. 하지만 조금 **피곤했어**요.

이번 주말에 우리 **같이** **운동합시다**. 여러분은 **무슨** 운동을 좋아해요? **축구**하고 **농구**가 어때요? 아니면 **산**에서 **등산합시다**. **산**에 **나무**하고 **새**가 많아요. 아주 아름다워요. **일요일**에 같이 **소풍갑시다**. **김밥**하고 **라면**을 준비합시다. 이번 주말을 즐겁게 **보냅시다**!`,
  vietnameseMeaningPassage: `Xin chào mọi người? Mọi người đã **trải qua** cuối tuần trước như thế nào?

Tôi đã **giặt đồ** **sớm** ở nhà vào **hôm qua**. Và vào buổi chiều tôi đã **gặp bạn**. Chúng tôi đã cùng nhau **mua sắm** ở **cửa hàng bách hóa**. Tôi đã mua **quần** và **mũ**. Bạn của tôi thì đã mua **váy**.

Sau khi **mua sắm**, chúng tôi đã **ăn ngoài**. Chúng tôi đã đi đến nhà hàng **nào**? Chúng tôi đã đi đến một nhà hàng **Hàn Quốc**. Ở đó chúng tôi đã **ăn** **thịt nướng (Bulgogi)** và **cơm trộn (Bibimbap)**. Chúng tôi cũng đã **ăn** **hoa quả**. **Dâu tây** và **nho** đã rất ngọt. Vào buổi tối, chúng tôi đã **xem phim hành động**. Tôi **ghét** **phim kinh dị**. Vì vậy chúng tôi đã **xem** **phim hành động**. Nó đã rất **thú vị**. Tuy nhiên tôi đã hơi **mệt**.

Cuối tuần này chúng ta **hãy cùng nhau** **tập thể dục** **nhé**. Các bạn thích môn thể thao **gì**? **Bóng đá** và **bóng rổ** thì thế nào? Nếu không thì chúng ta **hãy leo núi** ở trên **núi** **đi**. Ở trên **núi** có nhiều **cây** và **chim**. Nó rất đẹp. Vào **Chủ Nhật**, chúng ta **hãy đi dã ngoại** **nhé**. Chúng ta hãy chuẩn bị **cơm cuộn (Kimbap)** và **mì gói**. Chúng ta **hãy trải qua** một kỳ nghỉ cuối tuần thật vui vẻ **nhé**!`,
  keyTakeaways: [
    "Thì quá khứ (-았/었/했어요): Diễn tả hành động đã xảy ra trong quá khứ.",
    'Liên từ nối 하고: Dùng để nối 2 danh từ ("và", "với"), không phân biệt patchim.',
    'Câu đề nghị -(으)ㅂ시다: Dùng để rủ rê, yêu cầu cùng làm việc gì đó ("Hãy cùng...").',
    "Từ để hỏi 무슨 (Cái gì/Gì) và 어느 (Nào) khi đứng trước danh từ.",
  ],
  vocabulary: [
    {
      id: "v-001",
      word: "무슨",
      ipa: "mu seun",
      type: "Determiner",
      meaning: "gì",
      example: "무슨 일이 있었어요? (Đã có chuyện gì xảy ra vậy?)",
    },
    {
      id: "v-002",
      word: "어떤",
      ipa: "eo tteon",
      type: "Determiner",
      meaning: "(thế) nào",
      example: "그는 어떤 사람이에요? (Anh ấy là người như thế nào?)",
    },
    {
      id: "v-003",
      word: "어느",
      ipa: "eo neu",
      type: "Determiner",
      meaning: "nào",
      example:
        "산과 바다 중에서 어느 곳을 더 좋아합니까? (Giữa núi và biển, bạn thích nơi nào hơn?)",
    },
    {
      id: "v-004",
      word: "등산하다",
      ipa: "deung san ha da",
      type: "Verb",
      meaning: "leo núi",
      example:
        "주말에 친구와 등산해요. (Cuối tuần tôi đi leo núi cùng bạn bè.)",
    },
    {
      id: "v-005",
      word: "영화를 보다",
      ipa: "yeong hwa reul bo da",
      type: "Phrase",
      meaning: "xem phim",
      example: "영화관에서 영화를 봐요. (Tôi xem phim ở rạp chiếu phim.)",
    },
    {
      id: "v-006",
      word: "운동하다",
      ipa: "un dong ha da",
      type: "Verb",
      meaning: "vận động",
      example:
        "건강을 위해 매일 운동해요. (Tôi tập thể dục mỗi ngày vì sức khỏe.)",
    },
    {
      id: "v-007",
      word: "여행하다",
      ipa: "yeo haeng ha da",
      type: "Verb",
      meaning: "du lịch",
      example:
        "이번 방학에 제주도를 여행해요. (Kỳ nghỉ này tôi sẽ đi du lịch đảo Jeju.)",
    },
    {
      id: "v-008",
      word: "쇼핑하다",
      ipa: "syo ping ha da",
      type: "Verb",
      meaning: "mua sắm",
      example:
        "백화점에서 옷을 쇼핑해요. (Tôi mua sắm quần áo ở trung tâm thương mại.)",
    },
    {
      id: "v-009",
      word: "수영하다",
      ipa: "su yeong ha da",
      type: "Verb",
      meaning: "bơi",
      example: "수영장에서 수영해요. (Tôi bơi ở hồ bơi.)",
    },
    {
      id: "v-010",
      word: "쉬다",
      ipa: "swi da",
      type: "Verb",
      meaning: "nghỉ",
      example: "피곤해서 집에서 쉬어요. (Vì mệt nên tôi nghỉ ngơi ở nhà.)",
    },
    {
      id: "v-011",
      word: "외식하다",
      ipa: "oe sik ha da",
      type: "Verb",
      meaning: "ăn ngoài",
      example:
        "오늘 저녁은 가족과 외식해요. (Tối nay tôi đi ăn ngoài cùng gia đình.)",
    },
    {
      id: "v-012",
      word: "친구를 만나다",
      ipa: "chin gu reul man na da",
      type: "Phrase",
      meaning: "gặp bạn",
      example:
        "주말에 커피숍에서 친구를 만나요. (Cuối tuần tôi gặp bạn ở quán cà phê.)",
    },
    {
      id: "v-013",
      word: "산책하다",
      ipa: "san chaek ha da",
      type: "Verb",
      meaning: "đi dạo bộ",
      example:
        "강아지와 함께 공원을 산책해요. (Tôi đi dạo bộ ở công viên cùng cún con.)",
    },
    {
      id: "v-014",
      word: "소풍가다",
      ipa: "so pung ga da",
      type: "Verb",
      meaning: "đi dã ngoại",
      example:
        "날씨가 좋아서 소풍가요. (Vì thời tiết đẹp nên tôi đi dã ngoại.)",
    },
    {
      id: "v-015",
      word: "책을 읽다",
      ipa: "chae geul ik da",
      type: "Phrase",
      meaning: "đọc sách",
      example: "도서관에서 책을 읽어요. (Tôi đọc sách ở thư viện.)",
    },
    {
      id: "v-016",
      word: "가수",
      ipa: "ga su",
      type: "Noun",
      meaning: "ca sĩ",
      example: "그 가수가 노래를 아주 잘해요. (Ca sĩ đó hát rất hay.)",
    },
    {
      id: "v-017",
      word: "갈비",
      ipa: "gal bi",
      type: "Noun",
      meaning: "món Galbi (sườn nướng)",
      example: "식당에서 갈비를 먹었어요. (Tôi đã ăn sườn nướng ở nhà hàng.)",
    },
    {
      id: "v-018",
      word: "개",
      ipa: "gae",
      type: "Noun",
      meaning: "con chó",
      example:
        "우리 집에 귀여운 개가 있어요. (Nhà tôi có một chú chó đáng yêu.)",
    },
    {
      id: "v-019",
      word: "고양이",
      ipa: "go yang i",
      type: "Noun",
      meaning: "con mèo",
      example: "고양이가 소파 위에서 자요. (Con mèo đang ngủ trên ghế sofa.)",
    },
    {
      id: "v-020",
      word: "골프",
      ipa: "gol peu",
      type: "Noun",
      meaning: "môn đánh gôn",
      example: "주말마다 골프를 쳐요. (Mỗi cuối tuần tôi đều chơi gôn.)",
    },
    {
      id: "v-021",
      word: "공포 영화",
      ipa: "gong po yeong hwa",
      type: "Noun",
      meaning: "phim kinh dị",
      example:
        "저는 무서워서 공포 영화를 안 봐요. (Vì sợ nên tôi không xem phim kinh dị.)",
    },
    {
      id: "v-022",
      word: "과일",
      ipa: "gwa il",
      type: "Noun",
      meaning: "hoa quả",
      example:
        "아침에 과일을 많이 먹어요. (Buổi sáng tôi ăn rất nhiều hoa quả.)",
    },
    {
      id: "v-023",
      word: "김밥",
      ipa: "gim bap",
      type: "Noun",
      meaning: "món Kimbap (cơm cuộn lá kim)",
      example: "점심으로 김밥을 샀어요. (Tôi đã mua kimbap để ăn trưa.)",
    },
    {
      id: "v-024",
      word: "나무",
      ipa: "na mu",
      type: "Noun",
      meaning: "cây",
      example: "산에 나무가 많아요. (Trên núi có rất nhiều cây.)",
    },
    {
      id: "v-025",
      word: "낚시",
      ipa: "nak ssi",
      type: "Noun",
      meaning: "câu cá",
      example: "아버지와 함께 낚시를 하러 가요. (Tôi đi câu cá cùng với bố.)",
    },
    {
      id: "v-026",
      word: "농구",
      ipa: "nong gu",
      type: "Noun",
      meaning: "bóng rổ",
      example:
        "학교에서 친구들과 농구를 해요. (Tôi chơi bóng rổ với bạn bè ở trường.)",
    },
    {
      id: "v-027",
      word: "동물",
      ipa: "dong mul",
      type: "Noun",
      meaning: "động vật",
      example:
        "동물원에서 여러 동물을 봤어요. (Tôi đã thấy nhiều loài động vật ở sở thú.)",
    },
    {
      id: "v-028",
      word: "드라마",
      ipa: "deu ra ma",
      type: "Noun",
      meaning: "phim truyện, phim truyền hình",
      example:
        "요즘 한국 드라마가 재미있어요. (Dạo này phim truyền hình Hàn Quốc rất hay.)",
    },
    {
      id: "v-029",
      word: "딸기",
      ipa: "ttal gi",
      type: "Noun",
      meaning: "quả dâu",
      example: "딸기가 아주 달고 맛있어요. (Dâu tây rất ngọt và ngon.)",
    },
    {
      id: "v-030",
      word: "라면",
      ipa: "ra myeon",
      type: "Noun",
      meaning: "mì gói",
      example:
        "밤에 배가 고파서 라면을 끓였어요. (Đêm đói bụng nên tôi đã nấu mì gói.)",
    },
    {
      id: "v-031",
      word: "모자",
      ipa: "mo ja",
      type: "Noun",
      meaning: "mũ, nón",
      example: "밖에 나갈 때 모자를 써요. (Tôi đội mũ khi đi ra ngoài.)",
    },
    {
      id: "v-032",
      word: "바다",
      ipa: "ba da",
      type: "Noun",
      meaning: "biển",
      example:
        "여름 휴가 때 바다에 가고 싶어요. (Tôi muốn đi biển vào kỳ nghỉ hè.)",
    },
    {
      id: "v-033",
      word: "바지",
      ipa: "ba ji",
      type: "Noun",
      meaning: "quần",
      example:
        "백화점에서 새 바지를 샀어요. (Tôi đã mua một chiếc quần mới ở trung tâm thương mại.)",
    },
    {
      id: "v-034",
      word: "배",
      ipa: "bae",
      type: "Noun",
      meaning: "quả lê",
      example: "가을에는 배가 맛있어요. (Vào mùa thu lê rất ngon.)",
    },
    {
      id: "v-035",
      word: "배구",
      ipa: "bae gu",
      type: "Noun",
      meaning: "bóng chuyền",
      example:
        "체육 시간에 배구를 배웠어요. (Tôi đã học bóng chuyền trong giờ thể dục.)",
    },
    {
      id: "v-036",
      word: "보내다",
      ipa: "bo nae da",
      type: "Verb",
      meaning: "trải qua",
      example:
        "주말을 즐겁게 보냈어요. (Tôi đã trải qua một cuối tuần vui vẻ.)",
    },
    {
      id: "v-037",
      word: "불고기",
      ipa: "bul go gi",
      type: "Noun",
      meaning: "món Bulgogi",
      example:
        "불고기는 한국의 대표적인 음식이에요. (Bulgogi là món ăn tiêu biểu của Hàn Quốc.)",
    },
    {
      id: "v-038",
      word: "비빔밥",
      ipa: "bi bim bap",
      type: "Noun",
      meaning: "món Bibimbap (cơm trộn)",
      example:
        "식당에서 비빔밥을 주문했어요. (Tôi đã gọi món bibimbap ở nhà hàng.)",
    },
    {
      id: "v-039",
      word: "빨래하다",
      ipa: "ppal rae ha da",
      type: "Verb",
      meaning: "giặt đồ",
      example:
        "주말에 밀린 옷을 빨래해요. (Cuối tuần tôi giặt đống quần áo chưa giặt.)",
    },
    {
      id: "v-040",
      word: "새",
      ipa: "sae",
      type: "Noun",
      meaning: "chim",
      example: "하늘에 새가 날아다녀요. (Chim đang bay lượn trên bầu trời.)",
    },
    {
      id: "v-041",
      word: "선물",
      ipa: "seon mul",
      type: "Noun",
      meaning: "quà tặng",
      example:
        "친구에게 생일 선물을 줬어요. (Tôi đã tặng quà sinh nhật cho bạn.)",
    },
    {
      id: "v-042",
      word: "싫어하다",
      ipa: "sil eo ha da",
      type: "Verb",
      meaning: "ghét",
      example: "저는 매운 음식을 싫어해요. (Tôi ghét thức ăn cay.)",
    },
    {
      id: "v-043",
      word: "액션 영화",
      ipa: "aek syeon yeong hwa",
      type: "Noun",
      meaning: "phim hành động",
      example:
        "주말에 친구와 액션 영화를 봤어요. (Cuối tuần tôi đã xem phim hành động cùng bạn.)",
    },
    {
      id: "v-044",
      word: "야구",
      ipa: "ya gu",
      type: "Noun",
      meaning: "bóng chày",
      example:
        "야구장에서 야구를 관람해요. (Tôi đi xem bóng chày ở sân bóng chày.)",
    },
    {
      id: "v-045",
      word: "요리하다",
      ipa: "yo ri ha da",
      type: "Verb",
      meaning: "nấu ăn",
      example:
        "저녁에 가족을 위해 요리해요. (Buổi tối tôi nấu ăn cho gia đình.)",
    },
    {
      id: "v-046",
      word: "일찍",
      ipa: "il jjik",
      type: "Adverb",
      meaning: "sớm",
      example:
        "내일은 아침 일찍 일어나야 해요. (Ngày mai tôi phải thức dậy sớm vào buổi sáng.)",
    },
    {
      id: "v-047",
      word: "축구",
      ipa: "chuk gu",
      type: "Noun",
      meaning: "bóng đá",
      example:
        "운동장에서 축구를 하고 있어요. (Mọi người đang chơi bóng đá ở sân vận động.)",
    },
    {
      id: "v-048",
      word: "춤을 추다",
      ipa: "chu meul chu da",
      type: "Phrase",
      meaning: "nhảy múa",
      example: "음악에 맞춰서 춤을 춰요. (Nhảy múa theo điệu nhạc.)",
    },
    {
      id: "v-049",
      word: "치다",
      ipa: "chi da",
      type: "Verb",
      meaning: "đánh, chơi (cầu)",
      example: "공원에서 배드민턴을 쳐요. (Đánh cầu lông ở công viên.)",
    },
    {
      id: "v-050",
      word: "치마",
      ipa: "chi ma",
      type: "Noun",
      meaning: "váy",
      example: "여름에는 짧은 치마를 입어요. (Vào mùa hè tôi mặc váy ngắn.)",
    },
    {
      id: "v-051",
      word: "테니스",
      ipa: "te ni seu",
      type: "Noun",
      meaning: "quần vợt",
      example:
        "주말마다 테니스를 배우고 있어요. (Mỗi cuối tuần tôi đều đang học quần vợt.)",
    },
    {
      id: "v-052",
      word: "포도",
      ipa: "po do",
      type: "Noun",
      meaning: "quả nho",
      example: "시장에서 신선한 포도를 샀어요. (Tôi đã mua nho tươi ở chợ.)",
    },
    {
      id: "v-053",
      word: "피곤하다",
      ipa: "pi gon ha da",
      type: "Adjective",
      meaning: "mệt nhọc",
      example:
        "어제 일을 많이 해서 피곤해요. (Hôm qua làm nhiều việc nên tôi thấy mệt mỏi.)",
    },
  ],
  grammars: [
    {
      id: "g-past-tense",
      title: "V/A + 았다/었다/했다 (Thì quá khứ)",
      explanation: `Dùng để diễn tả một hành động hoặc trạng thái đã xảy ra trong quá khứ.
- Gốc từ có nguyên âm ㅏ, ㅗ: + 았다 (Ví dụ: 가다 -> 갔다, 오다 -> 왔다).
- Gốc từ có nguyên âm ㅓ, ㅜ, ㅡ, ㅣ: + 었다 (Ví dụ: 먹다 -> 먹었다, 읽다 -> 읽었다).
- Gốc từ kết thúc bằng 하다: -> 했다 (Ví dụ: 공부하다 -> 공부했다).`,
      examples: [
        "어제 친구를 만났어요. (Hôm qua tôi đã gặp bạn.)",
        "식당에서 비빔밥을 먹었어요. (Tôi đã ăn cơm trộn ở nhà hàng.)",
        "공원에서 산책했어요. (Tôi đã đi dạo ở công viên.)",
      ],
    },
    {
      id: "g-noun-past",
      title: "N + 이었다/였다 (Đã là...)",
      explanation: `Dùng để diễn tả danh tính hoặc trạng thái trong quá khứ của danh từ.
- Danh từ có patchim: + 이었다 (Ví dụ: 학생이었다).
- Danh từ không có patchim: + 였다 (Ví dụ: 의사였다).`,
      examples: [
        "저는 학생이었어요. (Tôi đã từng là học sinh.)",
        "아버지는 의사였어요. (Bố tôi đã từng là bác sĩ.)",
      ],
    },
    {
      id: "g-connective-hago",
      title: "N + 하고 + N (Và, cùng với)",
      explanation: `Liên từ nối hai danh từ chỉ vật hoặc người. Không phân biệt danh từ có patchim hay không.`,
      examples: [
        "빵하고 우유를 샀어요. (Tôi đã mua bánh mì và sữa.)",
        "친구하고 쇼핑했어요. (Tôi đã đi mua sắm cùng với bạn.)",
      ],
    },
    {
      id: "g-proposal-beubsida",
      title: "V + (으)ㅂ시다 (Hãy cùng...)",
      explanation: `Đuôi câu đề nghị hoặc rủ rê người khác cùng thực hiện hành động.
- Động từ không có patchim: + ㅂ시다.
- Động từ có patchim: + 읍시다.
- Động từ kết thúc bằng ㄹ: bỏ ㄹ + ㅂ시다.`,
      examples: [
        "우리 같이 영화를 봅시다. (Chúng ta hãy cùng xem phim nhé.)",
        "한국 음식을 먹읍시다. (Hãy cùng ăn món ăn Hàn Quốc nào.)",
        "내일 만납시다. (Ngày mai hãy gặp nhau nhé.)",
      ],
    },
  ],
  readingQuestions: [
    {
      id: "rq-1",
      question: "조민재 씨는 어제 오후에 무엇을 했어요?",
      options: [
        { id: "o1", text: "집에서 쉬었어요." },
        { id: "o2", text: "친구하고 쇼핑했어요." },
        { id: "o3", text: "산에서 등산했어요." },
        { id: "o4", text: "회사에서 일했어요." },
      ],
      correctOptionId: "o2",
      explanation:
        'Trong bài có đoạn: "오후에 친구를 만났어요. 우리는 같이 백화점에서 쇼핑했어요."',
    },
    {
      id: "rq-2",
      question: "조민재 씨는 왜 액션 영화를 봤어요?",
      options: [
        { id: "o1", text: "액션 영화가 없었어요." },
        { id: "o2", text: "공포 영화를 싫어해요." },
        { id: "o3", text: "친구가 액션 영화를 싫어해요." },
        { id: "o4", text: "영화가 재미없었어요." },
      ],
      correctOptionId: "o2",
      explanation:
        'Trong bài viết: "저는 공포 영화를 싫어해요. 그래서 액션 영화를 봤어요."',
    },
    {
      id: "rq-3",
      question: "이번 주말에 무엇을 할까요?",
      options: [
        { id: "o1", text: "옷을 사요." },
        { id: "o2", text: "한국 음식을 요리해요." },
        { id: "o3", text: "같이 운동하고 소풍가요." },
        { id: "o4", text: "집에서 빨래해요." },
      ],
      correctOptionId: "o3",
      explanation:
        'Tác giả đề nghị: "이번 주말에 우리 같이 운동합시다... 일요일에 같이 소풍갑시다."',
    },
    {
      id: "rq-4",
      question:
        'Chọn từ đúng điền vào ngoặc: "어제 식당에서 비빔밥( ) 먹었습니다."',
      options: [
        { id: "o1", text: "하고" },
        { id: "o2", text: "을" },
        { id: "o3", text: "에서" },
        { id: "o4", text: "가" },
      ],
      correctOptionId: "o2",
      explanation:
        "비빔밥 là tân ngữ của hành động 먹다, vì có patchim nên dùng tiểu từ 을.",
    },
  ],
  exercises: [
    {
      id: "q1",
      question: "어제 친구( ____ ) 도서관에서 공부했어요.",
      options: [
        { id: "o1", text: "하고" },
        { id: "o2", text: "가" },
        { id: "o3", text: "를" },
        { id: "o4", text: "는" },
      ],
      correctOptionId: "o1",
      explanation: '하고 mang nghĩa "với/cùng với" bạn.',
    },
    {
      id: "q2",
      question: "지난 방학에 제주도를 ( ____ ).",
      options: [
        { id: "o1", text: "여행합시다" },
        { id: "o2", text: "여행했어요" },
        { id: "o3", text: "여행해요" },
        { id: "o4", text: "여행입니다" },
      ],
      correctOptionId: "o2",
      explanation:
        'Dấu hiệu "지난 방학" (kỳ nghỉ trước) yêu cầu chia thì quá khứ.',
    },
    {
      id: "q3",
      question: "밤에 배가 고파서 ( ____ )을/를 끓였어요.",
      options: [
        { id: "o1", text: "과일" },
        { id: "o2", text: "바지" },
        { id: "o3", text: "라면" },
        { id: "o4", text: "동물" },
      ],
      correctOptionId: "o3",
      explanation: '라면 (mì gói) là thứ có thể "nấu/đun" (끓이다) khi đói.',
    },
    {
      id: "q4",
      question: "가: ( ____ ) 일이 있었어요? 나: 아무 일도 없었어요.",
      options: [
        { id: "o1", text: "무슨" },
        { id: "o2", text: "어느" },
        { id: "o3", text: "언제" },
        { id: "o4", text: "누구" },
      ],
      correctOptionId: "o1",
      explanation: '무슨 đi với danh từ để hỏi "việc gì/chuyện gì".',
    },
    {
      id: "q5",
      question: "날씨가 좋아서 ( ____ ) 가요. 공원에서 도시락을 먹을 거예요.",
      options: [
        { id: "o1", text: "쇼핑" },
        { id: "o2", text: "소풍" },
        { id: "o3", text: "외식" },
        { id: "o4", text: "수영" },
      ],
      correctOptionId: "o2",
      explanation:
        "소풍 (dã ngoại) thường đi kèm với việc ăn cơm hộp ở công viên.",
    },
    {
      id: "q6",
      question: "식당에서 ( ____ )을/를 주문했어요.",
      options: [
        { id: "o1", text: "영화" },
        { id: "o2", text: "비빔밥" },
        { id: "o3", text: "나무" },
        { id: "o4", text: "낚시" },
      ],
      correctOptionId: "o2",
      explanation: "비빔밥 là món ăn có thể đặt (주문하다) ở nhà hàng.",
    },
    {
      id: "q7",
      question: "가: 우리 같이 영화를 ( ____ ). 나: 네, 좋아요.",
      options: [
        { id: "o1", text: "봅니다" },
        { id: "o2", text: "봅시다" },
        { id: "o3", text: "봤어요" },
        { id: "o4", text: "보세요" },
      ],
      correctOptionId: "o2",
      explanation: "Đuôi câu đề nghị 봅시다 (Hãy cùng xem).",
    },
    {
      id: "q8",
      question: "음악에 맞춰서 ( ____ )을/를 춰요.",
      options: [
        { id: "o1", text: "노래" },
        { id: "o2", text: "골프" },
        { id: "o3", text: "춤" },
        { id: "o4", text: "야구" },
      ],
      correctOptionId: "o3",
      explanation: "Cụm từ 춤을 추다 (nhảy múa).",
    },
    {
      id: "q9",
      question: "강아지와 함께 공원을 ( ____ ).",
      options: [
        { id: "o1", text: "등산해요" },
        { id: "o2", text: "요리해요" },
        { id: "o3", text: "빨래해요" },
        { id: "o4", text: "산책해요" },
      ],
      correctOptionId: "o4",
      explanation:
        "산책하다 (đi dạo) phù hợp với ngữ cảnh ở công viên cùng chó.",
    },
    {
      id: "q10",
      question: "산과 바다 중에서 ( ____ ) 곳을 더 좋아합니까?",
      options: [
        { id: "o1", text: "무슨" },
        { id: "o2", text: "어떤" },
        { id: "o3", text: "어느" },
        { id: "o4", text: "누구" },
      ],
      correctOptionId: "o3",
      explanation:
        "어느 dùng khi lựa chọn giữa các đối tượng cụ thể (Núi và Biển).",
    },
    {
      id: "q11",
      question:
        "아침에 ( ____ )을/를 많이 먹어요. 저는 딸기와 포도를 좋아해요.",
      options: [
        { id: "o1", text: "과일" },
        { id: "o2", text: "선물" },
        { id: "o3", text: "배구" },
        { id: "o4", text: "드라마" },
      ],
      correctOptionId: "o1",
      explanation: "딸기 (dâu) và 포도 (nho) là 과일 (hoa quả).",
    },
    {
      id: "q12",
      question: "저는 무서워서 ( ____ ) 영화를 안 봐요.",
      options: [
        { id: "o1", text: "액션" },
        { id: "o2", text: "로맨스" },
        { id: "o3", text: "공포" },
        { id: "o4", text: "코미디" },
      ],
      correctOptionId: "o3",
      explanation: "무섭다 (sợ) liên quan đến 공포 영화 (phim kinh dị).",
    },
    {
      id: "q13",
      question: "어제 일을 많이 해서 아주 ( ____ ).",
      options: [
        { id: "o1", text: "피곤해요" },
        { id: "o2", text: "싫어해요" },
        { id: "o3", text: "일찍" },
        { id: "o4", text: "쉬어요" },
      ],
      correctOptionId: "o1",
      explanation: "Làm việc nhiều dẫn đến 피곤하다 (mệt mỏi).",
    },
    {
      id: "q14",
      question: "내일 도서관에서 같이 ( ____ ).",
      options: [
        { id: "o1", text: "숙제합시다" },
        { id: "o2", text: "숙제했어요" },
        { id: "o3", text: "숙제입니다" },
        { id: "o4", text: "숙제해요" },
      ],
      correctOptionId: "o1",
      explanation: 'Câu rủ rê "같이" nên dùng đuôi đề nghị 숙제합시다.',
    },
    {
      id: "q15",
      question: "가: 아버지는 선생님( ____ )? 나: 아니요, 공무원이었어요.",
      options: [
        { id: "o1", text: "이었어요" },
        { id: "o2", text: "였어요" },
        { id: "o3", text: "입니다" },
        { id: "o4", text: "입니까" },
      ],
      correctOptionId: "o1",
      explanation: "선생님 có patchim nên dùng 이었어요.",
    },
    {
      id: "q16",
      question: 'Nghĩa của "수영하다" là gì?',
      options: [
        { id: "o1", text: "Bơi" },
        { id: "o2", text: "Leo núi" },
        { id: "o3", text: "Mua sắm" },
        { id: "o4", text: "Dã ngoại" },
      ],
      correctOptionId: "o1",
      explanation: "수영하다 (Su-yeong-ha-da) nghĩa là bơi.",
    },
    {
      id: "q17",
      question: 'Nghĩa của "외식하다" là gì?',
      options: [
        { id: "o1", text: "Nấu ăn" },
        { id: "o2", text: "Ăn ngoài" },
        { id: "o3", text: "Giặt đồ" },
        { id: "o4", text: "Đi dạo" },
      ],
      correctOptionId: "o2",
      explanation: "외식하다 (Oe-sik-ha-da) nghĩa là ăn ngoài.",
    },
    {
      id: "q18",
      question: 'Nghĩa của "모자" là gì?',
      options: [
        { id: "o1", text: "Áo" },
        { id: "o2", text: "Quần" },
        { id: "o3", text: "Váy" },
        { id: "o4", text: "Mũ, nón" },
      ],
      correctOptionId: "o4",
      explanation: "모자 (Mo-ja) nghĩa là mũ hoặc nón.",
    },
    {
      id: "q19",
      question: 'Nghĩa của "딸기" là gì?',
      options: [
        { id: "o1", text: "Quả lê" },
        { id: "o2", text: "Quả nho" },
        { id: "o3", text: "Quả dâu" },
        { id: "o4", text: "Quả táo" },
      ],
      correctOptionId: "o3",
      explanation: "딸기 (Ttal-gi) nghĩa là quả dâu tây.",
    },
    {
      id: "q20",
      question: 'Nghĩa của "일찍" là gì?',
      options: [
        { id: "o1", text: "Muộn" },
        { id: "o2", text: "Sớm" },
        { id: "o3", text: "Mệt mỏi" },
        { id: "o4", text: "Ghét" },
      ],
      correctOptionId: "o2",
      explanation: "일찍 (Il-jjik) nghĩa là sớm.",
    },
    {
      id: "q21",
      question: 'Nghĩa của "고양이" là gì?',
      options: [
        { id: "o1", text: "Con chó" },
        { id: "o2", text: "Con chim" },
        { id: "o3", text: "Con mèo" },
        { id: "o4", text: "Con hổ" },
      ],
      correctOptionId: "o3",
      explanation: "고양이 (Go-yang-i) nghĩa là con mèo.",
    },
    {
      id: "q22",
      question: 'Nghĩa của "선물" là gì?',
      options: [
        { id: "o1", text: "Mua sắm" },
        { id: "o2", text: "Quà tặng" },
        { id: "o3", text: "Bóng đá" },
        { id: "o4", text: "Quần vợt" },
      ],
      correctOptionId: "o2",
      explanation: "선물 (Seon-mul) nghĩa là món quà.",
    },
    {
      id: "q23",
      question: 'Nghĩa của "나무" là gì?',
      options: [
        { id: "o1", text: "Cây" },
        { id: "o2", text: "Biển" },
        { id: "o3", text: "Động vật" },
        { id: "o4", text: "Bạn bè" },
      ],
      correctOptionId: "o1",
      explanation: "나무 (Na-mu) nghĩa là cái cây.",
    },
    {
      id: "q24",
      question: 'Nghĩa của "낚시" là gì?',
      options: [
        { id: "o1", text: "Câu cá" },
        { id: "o2", text: "Bơi lội" },
        { id: "o3", text: "Đánh gôn" },
        { id: "o4", text: "Leo núi" },
      ],
      correctOptionId: "o1",
      explanation: "낚시 (Nak-ssi) nghĩa là câu cá.",
    },
    {
      id: "q25",
      question: 'Nghĩa của "쉬다" là gì?',
      options: [
        { id: "o1", text: "Ngủ" },
        { id: "o2", text: "Chơi" },
        { id: "o3", text: "Nghỉ ngơi" },
        { id: "o4", text: "Nhảy múa" },
      ],
      correctOptionId: "o3",
      explanation: "쉬다 (Swi-da) nghĩa là nghỉ ngơi.",
    },
    {
      id: "q26",
      question: 'Từ tiếng Hàn của "Nấu ăn" là gì?',
      options: [
        { id: "o1", text: "요리하다" },
        { id: "o2", text: "빨래하다" },
        { id: "o3", text: "산책하다" },
        { id: "o4", text: "등산하다" },
      ],
      correctOptionId: "o1",
      explanation: "요리하다 (Yo-ri-ha-da) là nấu ăn.",
    },
    {
      id: "q27",
      question: 'Từ tiếng Hàn của "Giặt đồ" là gì?',
      options: [
        { id: "o1", text: "쇼핑하다" },
        { id: "o2", text: "여행하다" },
        { id: "o3", text: "빨래하다" },
        { id: "o4", text: "운동하다" },
      ],
      correctOptionId: "o3",
      explanation: "빨래하다 (Ppal-rae-ha-da) là giặt quần áo.",
    },
    {
      id: "q28",
      question: 'Từ tiếng Hàn của "Biển" là gì?',
      options: [
        { id: "o1", text: "나무" },
        { id: "o2", text: "바다" },
        { id: "o3", text: "산" },
        { id: "o4", text: "공원" },
      ],
      correctOptionId: "o2",
      explanation: "바다 (Ba-da) là biển.",
    },
    {
      id: "q29",
      question: 'Từ tiếng Hàn của "Quả nho" là gì?',
      options: [
        { id: "o1", text: "딸기" },
        { id: "o2", text: "배" },
        { id: "o3", text: "과일" },
        { id: "o4", text: "포도" },
      ],
      correctOptionId: "o4",
      explanation: "포도 (Po-do) là quả nho.",
    },
    {
      id: "q30",
      question: 'Từ tiếng Hàn của "Con chó" là gì?',
      options: [
        { id: "o1", text: "개" },
        { id: "o2", text: "고양이" },
        { id: "o3", text: "새" },
        { id: "o4", text: "동물" },
      ],
      correctOptionId: "o1",
      explanation: "개 (Gae) là con chó.",
    },
    {
      id: "q31",
      question: 'Từ tiếng Hàn của "Phim hành động" là gì?',
      options: [
        { id: "o1", text: "공포 영화" },
        { id: "o2", text: "액션 영화" },
        { id: "o3", text: "드라마" },
        { id: "o4", text: "영화관" },
      ],
      correctOptionId: "o2",
      explanation: "액션 영화 (Aek-syeon-yeong-hwa) là phim hành động.",
    },
    {
      id: "q32",
      question: 'Từ tiếng Hàn của "Bóng đá" là gì?',
      options: [
        { id: "o1", text: "농구" },
        { id: "o2", text: "배구" },
        { id: "o3", text: "축구" },
        { id: "o4", text: "야구" },
      ],
      correctOptionId: "o3",
      explanation: "축구 (Chuk-gu) là bóng đá.",
    },
    {
      id: "q33",
      question: 'Từ tiếng Hàn của "Ca sĩ" là gì?',
      options: [
        { id: "o1", text: "의사" },
        { id: "o2", text: "주부" },
        { id: "o3", text: "가수" },
        { id: "o4", text: "교사" },
      ],
      correctOptionId: "o3",
      explanation: "가수 (Ga-su) là ca sĩ.",
    },
    {
      id: "q34",
      question: 'Từ tiếng Hàn của "Mua sắm" là gì?',
      options: [
        { id: "o1", text: "쇼핑하다" },
        { id: "o2", text: "외식하다" },
        { id: "o3", text: "여행하다" },
        { id: "o4", text: "수영하다" },
      ],
      correctOptionId: "o1",
      explanation: "쇼핑하다 (Syo-ping-ha-da) là mua sắm.",
    },
    {
      id: "q35",
      question: 'Từ tiếng Hàn của "Quần" là gì?',
      options: [
        { id: "o1", text: "모자" },
        { id: "o2", text: "치마" },
        { id: "o3", text: "바지" },
        { id: "o4", text: "옷" },
      ],
      correctOptionId: "o3",
      explanation: "바지 (Ba-ji) là cái quần.",
    },
    {
      id: "q36",
      question: "어제 백화점에서 바지를 ________.",
      options: [
        { id: "o1", text: "사요" },
        { id: "o2", text: "샀어요" },
        { id: "o3", text: "삽니다" },
        { id: "o4", text: "삽시다" },
      ],
      correctOptionId: "o2",
      explanation: 'Dấu hiệu "어제" (hôm qua) yêu cầu chia thì quá khứ 샀어요.',
    },
    {
      id: "q37",
      question: "주말에 집에서 푹 ________.",
      options: [
        { id: "o1", text: "쉬었어요" },
        { id: "o2", text: "쉬어요" },
        { id: "o3", text: "쉽시다" },
        { id: "o4", text: "쉬다" },
      ],
      correctOptionId: "o1",
      explanation: "Chia ở quá khứ 쉬었어요 (Đã nghỉ ngơi).",
    },
    {
      id: "q38",
      question: "어제 저녁에 불고기를 ________.",
      options: [
        { id: "o1", text: "만들어요" },
        { id: "o2", text: "만듭시다" },
        { id: "o3", text: "만들었어요" },
        { id: "o4", text: "만듭니다" },
      ],
      correctOptionId: "o3",
      explanation: "Thì quá khứ 만들었어요 (Đã làm/nấu).",
    },
    {
      id: "q39",
      question: "저는 작년에 대학교 학생________.",
      options: [
        { id: "o1", text: "였어요" },
        { id: "o2", text: "이었어요" },
        { id: "o3", text: "입니다" },
        { id: "o4", text: "은" },
      ],
      correctOptionId: "o2",
      explanation: "학생 có patchim nên đi với 이었어요.",
    },
    {
      id: "q40",
      question: "부산에 같이 ________.",
      options: [
        { id: "o1", text: "가요" },
        { id: "o2", text: "갑시다" },
        { id: "o3", text: "갔어요" },
        { id: "o4", text: "가세요" },
      ],
      correctOptionId: "o2",
      explanation: 'Lời rủ rê "같이" nên dùng 갑시다.',
    },
    {
      id: "q41",
      question: "저녁 식사를 같이 ________.",
      options: [
        { id: "o1", text: "만들읍시다" },
        { id: "o2", text: "만듭시다" },
        { id: "o3", text: "만들어요" },
        { id: "o4", text: "만들었어요" },
      ],
      correctOptionId: "o2",
      explanation:
        "만들다 kết thúc bằng ㄹ nên bỏ ㄹ rồi cộng ㅂ시다 -> 만듭시다.",
    },
    {
      id: "q42",
      question: "빵________ 우유를 샀어요.",
      options: [
        { id: "o1", text: "하고" },
        { id: "o2", text: "에서" },
        { id: "o3", text: "는" },
        { id: "o4", text: "에" },
      ],
      correctOptionId: "o1",
      explanation: "Nối hai danh từ dùng 하고.",
    },
    {
      id: "q43",
      question: "어제 한국어를 열심히 ________.",
      options: [
        { id: "o1", text: "배웠어요" },
        { id: "o2", text: "배우었어요" },
        { id: "o3", text: "배워요" },
        { id: "o4", text: "배웁시다" },
      ],
      correctOptionId: "o1",
      explanation: "배우다 + 었다 -> 배웠다 (viết gộp).",
    },
    {
      id: "q44",
      question: "어제 노래방에서 노래를 아주 ________.",
      options: [
        { id: "o1", text: "잘해요" },
        { id: "o2", text: "잘합시다" },
        { id: "o3", text: "잘했어요" },
        { id: "o4", text: "잘합니다" },
      ],
      correctOptionId: "o3",
      explanation: "Thì quá khứ 잘했습니다/잘했어요 (Đã làm tốt).",
    },
    {
      id: "q45",
      question: "오늘 서점에서 책________ 공책을 샀어요.",
      options: [
        { id: "o1", text: "에" },
        { id: "o2", text: "은" },
        { id: "o3", text: "와" },
        { id: "o4", text: "하고" },
      ],
      correctOptionId: "o4",
      explanation: "하고 nối hai danh từ vật dụng.",
    },
  ],
  exerciseGroups: [
    {
      id: "eg-reading-comprehension-1",
      passage: `어제 친구하고 백화점에 갔어요. 백화점에서 쇼핑을 했어요. 저는 모자하고 바지를 샀어요. 그리고 저녁에 식당에서 불고기하고 갈비를 먹었어요. 음식이 아주 맛있었어요. 주말을 즐겁게 보냈어요.`,
      questions: [
        {
          id: "q46",
          question: "이 사람은 어제 백화점에서 무엇을 샀습니까?",
          options: [
            { id: "o1", text: "모자하고 바지" },
            { id: "o2", text: "빵하고 우유" },
            { id: "o3", text: "치마하고 바지" },
            { id: "o4", text: "불고기하고 갈비" },
          ],
          correctOptionId: "o1",
          explanation: 'Trong bài có câu: "저는 모자하고 바지를 샀어요."',
        },
        {
          id: "q47",
          question: "이 사람은 저녁에 무엇을 먹었습니까?",
          options: [
            { id: "o1", text: "김밥하고 라면" },
            { id: "o2", text: "불고기하고 비빔밥" },
            { id: "o3", text: "불고기하고 갈비" },
            { id: "o4", text: "과일하고 우유" },
          ],
          correctOptionId: "o3",
          explanation:
            'Trong bài có câu: "저녁에 식당에서 불고기하고 갈비를 먹었어요."',
        },
      ],
    },
    {
      id: "eg-reading-comprehension-2",
      passage: `가: 내일 주말입니다. 우리 같이 운동을 ( ㉠ ).
나: 좋아요. 무슨 운동을 좋아합니까?
가: 저는 축구하고 농구를 좋아합니다.
나: 그럼, 내일 아침 일찍 공원에서 축구를 합시다.
가: 네, 좋습니다.`,
      questions: [
        {
          id: "q48",
          question: "㉠에 들어갈 알맞은 말을 고르십시오.",
          options: [
            { id: "o1", text: "합니다" },
            { id: "o2", text: "합시다" },
            { id: "o3", text: "했어요" },
            { id: "o4", text: "하세요" },
          ],
          correctOptionId: "o2",
          explanation: 'Lời rủ rê "우리 같이" nên dùng đuôi đề nghị 합시다.',
        },
        {
          id: "q49",
          question: "가 씨는 무슨 운동을 좋아합니까?",
          options: [
            { id: "o1", text: "배구하고 농구" },
            { id: "o2", text: "축구하고 야구" },
            { id: "o3", text: "축구하고 농구" },
            { id: "o4", text: "테니스하고 골프" },
          ],
          correctOptionId: "o3",
          explanation:
            'Trong bài đối thoại, 가 nói: "저는 축구하고 농구를 좋아합니다."',
        },
        {
          id: "q50",
          question: "두 사람은 내일 어디에서 축구를 합니까?",
          options: [
            { id: "o1", text: "학교" },
            { id: "o2", text: "공원" },
            { id: "o3", text: "백화점" },
            { id: "o4", text: "식당" },
          ],
          correctOptionId: "o2",
          explanation: '나 nói: "내일 아침 일찍 공원에서 축구를 합시다."',
        },
      ],
    },
  ],
};
