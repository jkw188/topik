import { Lecture } from "../../types";

export const lesson5: Lecture = {
  id: "lecture-5",
  title: "Lesson 5: 편지 (Letters & Post Office)",
  part: "Book 2",
  tags: ["Letters", "Post Office", "TOPIK", "Grammar"],
  readingContent: `최근에 회사에서 아주 중요한 서류를 외국 지사로 보내야 했습니다. 그런데 사무실 컴퓨터가 갑자기 고장 나서 서류를 어제까지 준비하지 못했습니다. 만약 컴퓨터가 고장 나지 않으면 어제 항공편으로 보낼 수 있었을 것입니다. 그래서 오늘 아침에 일찍 우체국에 갔습니다.\n\n먼저 서류를 봉투에 넣고 받는 사람의 주소와 우편번호를 확인했습니다. 그리고 직원이 소포의 무게를 쟀습니다. 이 서류는 내일까지 도착해야 합니다. 그러면 비용이 조금 비싸지만 빠른우편이나 등기로 보내야 합니다. 저는 서류가 깨지거나 분실되지 않도록 우표를 잘 붙여 달라고 부탁했습니다.\n\n업무가 끝난 후에는 요즘 한국어능력시험(TOPIK) 공부를 하고 있습니다. 다음 달 시험에 합격하면 회사 동료들에게 한턱낼 것입니다. 요즘 일이 많아서 공부를 많이 하지 못하지만, 제가 만약 한국 사람이라면 시험이 조금 더 쉬울 것이라고 생각하며 즐겁게 공부하고 있습니다.`,
  vietnameseMeaningPassage: `Gần đây, tôi phải gửi một bộ tài liệu rất quan trọng từ công ty đến chi nhánh nước ngoài. Tuy nhiên, vì máy tính ở văn phòng đột nhiên bị hỏng nên tôi đã không thể chuẩn bị xong tài liệu cho đến ngày hôm qua. Nếu máy tính không bị hỏng thì tôi đã có thể gửi bằng đường hàng không vào hôm qua rồi. Vì vậy, sáng sớm nay tôi đã đến bưu điện.\n\nĐầu tiên, tôi bỏ tài liệu vào phong bì và xác nhận lại địa chỉ cũng như mã bưu chính của người nhận. Sau đó, nhân viên đã cân trọng lượng của bưu kiện. Tài liệu này phải đến nơi vào ngày mai. Nếu vậy thì, dù chi phí hơi đắt một chút nhưng tôi phải gửi bằng chuyển phát nhanh hoặc thư bảo đảm. Tôi đã nhờ nhân viên dán tem thật kỹ để tài liệu không bị rách (hỏng) hay thất lạc.\n\nSau khi kết thúc công việc, dạo này tôi đang học thi Kỳ thi năng lực tiếng Hàn (TOPIK). Nếu đỗ kỳ thi tháng sau, tôi sẽ khao các đồng nghiệp trong công ty một chầu. Dạo này vì việc nhiều nên tôi không thể học được nhiều, nhưng tôi vẫn đang học tập vui vẻ và nghĩ rằng nếu mình là người Hàn Quốc thì kỳ thi chắc sẽ dễ hơn một chút.`,
  keyTakeaways: [
    `Grammar - V + 지 못하다 (Cannot): Used for lack of ability or external circumstances (e.g., computer breaking). Tip: In TOPIK Writing, using 지 못하다 sounds more formal and objective than using the short form 못 + V.`,
    `Grammar - A/V + -(으)면 (If): Note the irregulars: 듣다 → 들으면, 춥다 → 추우면, 낫다 → 나으면. Warning: You cannot use past tense before -(으)면. Correct: 공부하면, Incorrect: 공부했으면 (unless expressing a wish).`,
    `Vocabulary - Connective Adverbs (Phó từ liên kết): 그런데: Changes the topic or shows contrast. 그래서: Shows cause and effect. 그러면 (그럼): "If so" / "Then". Essential for logical flow in TOPIK Reading Task 13-15.`,
  ],
  readingQuestions: [
    {
      id: "rq1",
      question:
        "이 글의 내용과 같은 것을 고르십시오. (Chọn câu đúng với nội dung bài viết.)",
      options: [
        { id: "o1", text: "이 사람은 어제 서류를 항공편으로 보냈습니다." },
        {
          id: "o2",
          text: "서류가 급하기 때문에 등기나 빠른우편을 이용해야 합니다.",
        },
        {
          id: "o3",
          text: "이 사람은 한국 사람이라서 한국어능력시험이 쉽습니다.",
        },
        { id: "o4", text: "컴퓨터가 고장 났지만 서류 준비를 다 했습니다." },
      ],
      correctOptionId: "o2",
      explanation:
        "Vì tài liệu gấp nên phải dùng dịch vụ chuyển phát nhanh/bảo đảm.",
    },
    {
      id: "rq2",
      question:
        '다음 밑줄 친 부분과 의미가 비슷한 것을 고르십시오. (Chọn câu có ý nghĩa tương tự với phần gạch chân.)\n"요즘 바빠서 한국어 공부를 **하지 못해요**."',
      options: [
        { id: "o1", text: "할 수 없어요" },
        { id: "o2", text: "하고 싶어요" },
        { id: "o3", text: "하지 않아요" },
        { id: "o4", text: "해야 해요" },
      ],
      correctOptionId: "o1",
      explanation: "V + 지 못하다 = V + ㄹ 수 없다.",
    },
    {
      id: "rq3",
      question:
        '빈칸에 들어갈 알맞은 말을 고르십시오. (Chọn từ thích hợp điền vào chỗ trống.)\n"시험에 합격_______ 친구들에게 한턱낼 거예요."',
      options: [
        { id: "o1", text: "하니까" },
        { id: "o2", text: "하거나" },
        { id: "o3", text: "하면" },
        { id: "o4", text: "하지만" },
      ],
      correctOptionId: "o3",
      explanation: "Dùng cấu trúc điều kiện -(으)면.",
    },
  ],
  vocabulary: [
    {
      id: "v1",
      word: "그리고",
      ipa: "geu-ri-go",
      type: "Phó từ",
      meaning: "Và",
      example:
        "밥을 먹었습니다. 그리고 차를 마셨습니다. (Tôi đã ăn cơm. Và tôi đã uống trà.)",
    },
    {
      id: "v2",
      word: "그러나",
      ipa: "geu-reo-na",
      type: "Phó từ",
      meaning: "Tuy nhiên",
      example:
        "한국어는 어렵습니다. 그러나 재미있습니다. (Tiếng Hàn khó. Tuy nhiên nó thú vị.)",
    },
    {
      id: "v3",
      word: "하지만",
      ipa: "ha-ji-man",
      type: "Phó từ",
      meaning: "Nhưng",
      example:
        "비가 옵니다. 하지만 날씨가 춥지 않습니다. (Trời mưa. Nhưng thời tiết không lạnh.)",
    },
    {
      id: "v4",
      word: "그렇지만",
      ipa: "geu-reo-chi-man",
      type: "Phó từ",
      meaning: "Thế nhưng",
      example:
        "이 옷은 비쌉니다. 그렇지만 예쁩니다. (Cái áo này đắt. Thế nhưng nó đẹp.)",
    },
    {
      id: "v5",
      word: "그런데",
      ipa: "geu-reon-de",
      type: "Phó từ",
      meaning: "Tuy vậy, nhưng",
      example:
        "노래를 잘 부릅니다. 그런데 춤은 못 춥니다. (Hát hay. Tuy vậy nhưng không biết nhảy.)",
    },
    {
      id: "v6",
      word: "그래서",
      ipa: "geu-rae-seo",
      type: "Phó từ",
      meaning: "Nên, vì vậy",
      example:
        "머리가 아팠습니다. 그래서 약을 먹었습니다. (Tôi bị đau đầu. Vì vậy tôi đã uống thuốc.)",
    },
    {
      id: "v7",
      word: "그러면 / 그럼",
      ipa: "geu-reo-myeon / geu-reom",
      type: "Phó từ",
      meaning: "Vậy thì / Thế thì",
      example:
        "지금 바쁩니까? 그러면 나중에 이야기합시다. (Bây giờ bạn bận à? Vậy thì hãy nói chuyện sau nhé.)",
    },
    {
      id: "v8",
      word: "편지",
      ipa: "pyeon-ji",
      type: "Danh từ",
      meaning: "Thư",
      example:
        "고향에 있는 친구에게 편지를 씁니다. (Tôi viết thư cho người bạn ở quê.)",
    },
    {
      id: "v9",
      word: "엽서",
      ipa: "yeop-seo",
      type: "Danh từ",
      meaning: "Bưu thiếp",
      example:
        "여행지에서 예쁜 엽서를 샀습니다. (Tôi đã mua bưu thiếp đẹp ở điểm du lịch.)",
    },
    {
      id: "v10",
      word: "카드",
      ipa: "ka-deu",
      type: "Danh từ",
      meaning: "Card, thiệp",
      example: "생일 카드를 보냈습니다. (Tôi đã gửi thiệp sinh nhật.)",
    },
    {
      id: "v11",
      word: "소포",
      ipa: "so-po",
      type: "Danh từ",
      meaning: "Bưu kiện",
      example:
        "우체국에서 소포를 찾았습니다. (Tôi đã nhận bưu kiện ở bưu điện.)",
    },
    {
      id: "v12",
      word: "봉투",
      ipa: "bong-tu",
      type: "Danh từ",
      meaning: "Phong bì",
      example: "편지를 봉투에 넣으세요. (Hãy bỏ thư vào phong bì.)",
    },
    {
      id: "v13",
      word: "우표",
      ipa: "u-pyo",
      type: "Danh từ",
      meaning: "Tem",
      example: "봉투에 우표를 붙입니댜. (Dán tem lên phong bì.)",
    },
    {
      id: "v14",
      word: "주소",
      ipa: "ju-so",
      type: "Danh từ",
      meaning: "Địa chỉ",
      example: "여기에 주소를 써 주세요. (Hãy viết địa chỉ vào đây.)",
    },
    {
      id: "v15",
      word: "우편번호",
      ipa: "u-pyeon-beon-ho",
      type: "Danh từ",
      meaning: "Mã bưu chính",
      example: "우편번호를 검색합니다. (Tôi tìm kiếm mã bưu chính.)",
    },
    {
      id: "v16",
      word: "귀하",
      ipa: "gwi-ha",
      type: "Danh từ",
      meaning: "Quý khách, các ngài (Kính gửi)",
      example: "김철수 귀하 (Kính gửi ngài Kim Cheol-su)",
    },
    {
      id: "v17",
      word: "올림 / 드림",
      ipa: "ol-lim / deu-rim",
      type: "Danh từ",
      meaning: "Kính thư",
      example: "홍길동 올림 (Hong Gil-dong kính thư)",
    },
    {
      id: "v18",
      word: "빠른우편",
      ipa: "bba-reun-u-pyeon",
      type: "Danh từ",
      meaning: "Chuyển phát nhanh",
      example:
        "급한 서류라서 빠른우편으로 보냈습니다. (Vì là tài liệu gấp nên tôi đã gửi chuyển phát nhanh.)",
    },
    {
      id: "v19",
      word: "등기",
      ipa: "deung-gi",
      type: "Danh từ",
      meaning: "Thư bảo đảm",
      example:
        "이 편지는 등기로 보내 주세요. (Hãy gửi bức thư này bằng thư bảo đảm cho tôi.)",
    },
    {
      id: "v20",
      word: "항공편",
      ipa: "hang-gong-pyeon",
      type: "Danh từ",
      meaning: "Thư gửi đường hàng không",
      example:
        "항공편은 며칠 걸립니까? (Gửi bằng đường hàng không thì mất mấy ngày?)",
    },
    {
      id: "v21",
      word: "편지를 보내다 (부치다)",
      ipa: "pyeon-ji-reul bo-nae-da",
      type: "Động từ",
      meaning: "Gửi thư",
      example: "우체국에서 편지를 보냅니다. (Tôi gửi thư ở bưu điện.)",
    },
    {
      id: "v22",
      word: "소포를 보내다 (부치다)",
      ipa: "so-po-reul bo-nae-da",
      type: "Động từ",
      meaning: "Gửi bưu kiện",
      example: "부모님께 소포를 부쳤습니다. (Tôi đã gửi bưu kiện cho bố mẹ.)",
    },
    {
      id: "v23",
      word: "엽서를 보내다 (부치다)",
      ipa: "yeop-seo-reul bo-nae-da",
      type: "Động từ",
      meaning: "Gửi bưu thiếp",
      example: "친구에게 엽서를 보낼 겁니다. (Tôi sẽ gửi bưu thiếp cho bạn.)",
    },
    {
      id: "v24",
      word: "카드를 보내다 (부치다)",
      ipa: "ka-deu-reul bo-nae-da",
      type: "Động từ",
      meaning: "Gửi card, thiệp",
      example: "크리스마스에 카드를 보냅니다. (Tôi gửi thiệp vào giáng sinh.)",
    },
    {
      id: "v25",
      word: "우표를 붙이다",
      ipa: "u-pyo-reul bu-chi-da",
      type: "Động từ",
      meaning: "Dán tem",
      example: "편지 봉투에 우표를 붙이세요. (Hãy dán tem lên phong bì thư.)",
    },
    {
      id: "v26",
      word: "고장 나다",
      ipa: "go-jang na-da",
      type: "Động từ",
      meaning: "Hỏng hóc",
      example: "컴퓨터가 고장 났습니다. (Máy tính bị hỏng rồi.)",
    },
    {
      id: "v27",
      word: "깨지다",
      ipa: "kkae-ji-da",
      type: "Động từ",
      meaning: "Vỡ, bể",
      example:
        "컵이 바닥에 떨어져서 깨졌습니다. (Cái cốc rơi xuống sàn và bị vỡ.)",
    },
    {
      id: "v28",
      word: "눈싸움",
      ipa: "nun-ssa-um",
      type: "Danh từ",
      meaning: "Nghịch tuyết, chọi tuyết",
      example:
        "아이들이 밖에서 눈싸움을 합니다. (Lũ trẻ đang chơi chọi tuyết bên ngoài.)",
    },
    {
      id: "v29",
      word: "눈썰매장",
      ipa: "nun-sseol-mae-jang",
      type: "Danh từ",
      meaning: "Sân trượt tuyết",
      example:
        "겨울에 눈썰매장에 갑니다. (Tôi đi đến sân trượt tuyết vào mùa đông.)",
    },
    {
      id: "v30",
      word: "(김치를) 담그다",
      ipa: "dam-geu-da",
      type: "Động từ",
      meaning: "Muối (kim chi)",
      example: "어머니께서 김치를 담그십니다. (Mẹ tôi đang muối kim chi.)",
    },
    {
      id: "v31",
      word: "말하기 대회",
      ipa: "mal-ha-gi dae-hoe",
      type: "Danh từ",
      meaning: "Cuộc thi nói",
      example:
        "한국어 말하기 대회에 나갔습니다. (Tôi đã tham gia cuộc thi nói tiếng Hàn.)",
    },
    {
      id: "v32",
      word: "무게를 재다",
      ipa: "mu-ge-reul jae-da",
      type: "Động từ",
      meaning: "Cân (trọng lượng)",
      example: "소포의 무게를 잽니다. (Tôi cân trọng lượng bưu kiện.)",
    },
    {
      id: "v33",
      word: "수목원",
      ipa: "su-mok-won",
      type: "Danh từ",
      meaning: "Vườn cây",
      example:
        "주말에 수목원으로 소풍을 갔습니다. (Tôi đã đi dã ngoại đến vườn cây vào cuối tuần.)",
    },
    {
      id: "v34",
      word: "한국어능력시험",
      ipa: "TOPIK",
      type: "Danh từ",
      meaning: "Kỳ thi năng lực tiếng Hàn",
      example:
        "한국어능력시험을 신청했습니다. (Tôi đã đăng ký kỳ thi năng lực tiếng Hàn.)",
    },
    {
      id: "v35",
      word: "한턱내다",
      ipa: "han-teong-nae-da",
      type: "Động từ",
      meaning: "Đãi, khao",
      example:
        "시험에 합격해서 제가 한턱냈습니다. (Vì đỗ kỳ thi nên tôi đã khao.)",
    },
  ],
  grammars: [
    {
      id: "g1",
      title: "V + 지 못하다",
      explanation:
        'An auxiliary verb attached to the end of a Verb (V). Meaning: "Cannot" (không thể). Function: Expresses that the subject has the intention or will to do something but lacks the ability to perform it, or there is an external reason/circumstance preventing the action from being completed.\n\nPronunciation Note: 못하다 is pronounced as [모:타다 – mô tha ta].\n\nPast Tense Usage: When speaking about the past, use \'지 못했다\'.\n\nComparison: The expression V + 지 못하다 is equivalent to "못 + V" or "V + (으)ㄹ 수 없다".',
      examples: [
        "저는 운전을 하지 못해요. (Tôi không thể lái xe).",
        "한국말을 잘하지 못해요. (Tôi không thể nói tiếng Hàn tốt).",
        "목이 아파서 말하지 못합니다. (Cổ họng bị đau nên không thể nói được).",
        "매운 음식을 먹지 못해요. (Tôi không ăn được món cay).",
        "시간이 없어서 여행을 가지 못했어요. (Vì không có thời gian nên tôi đã không thể đi du lịch).",
        "어제 목이 아파서 아무것도 먹지 못했어요. (Hôm qua vì đau họng nên tôi đã không thể ăn được bất cứ cái gì).",
        "어제는 친구를 만나지 못했어요. (Hôm qua tôi không thể gặp bạn).",
        "감기에 걸려서 학교에 가지 못했어요. (Tôi bị cảm nên đã không thể đến trường).",
        "수영을 하지 못해요. = 수영을 못해요. = 수영을 할 수 없어요. (Tôi không thể bơi).",
        "김치가 너무 매워서 먹지 못합니다. = 김치가 너무 매워서 못 먹습니다. = 김치가 너무 매워서 먹을 수 없습니다. (Vì kim chi cay quá nên tôi không thể ăn được).",
      ],
    },
    {
      id: "g2",
      title: "A/V - (으)면",
      explanation:
        "Meaning: \"If... then...\" (Nếu... thì...). Function: Used when the preceding clause provides a condition and the following clause states the result. Note: Past tense cannot be used before -(으)면.\n\nConjugation Rules:\nRule 1: Stem ending in a vowel (no patchim) or ending in 'ㄹ' + 면 (가면, 바쁘면, 만들면)\nRule 2: Stem ending in a consonant (has patchim) + 으면 (먹으면, 있으면)\nRule 3: Irregular Cases: 듣다 → 들으면, 덥다 → 더우면, 춥다 → 추우면, 짓다 → 지으면, 낫다 → 나으면.\nRule 4: Noun with patchim + 이라면 (일요일이라면), Noun without patchim + 라면 (너라면)",
      examples: [
        "컴퓨터를 많이 하면 눈이 아파요. (Nếu ngồi máy tính nhiều thì đau mắt).",
        "나는 기분이 좋으면 춤을 춰요. (Nếu tâm trạng tốt thì tôi nhảy múa).",
        "돈을 많이 벌면 집을 살 거예요. (Nếu kiếm được nhiều tiền thì tôi sẽ mua nhà).",
        "감기에 걸리면 이 약을 드세요. (Nếu bị cảm thì hãy dùng thuốc này nhé).",
        "친구들과 같이 살면 재미있을 거예요. (Nếu sống cùng bạn bè thì sẽ rất vui).",
        "내일 추우면 산에 안 갈 거예요. (Nếu mai lạnh thì tôi sẽ không đi lên núi).",
        "한국 뉴스를 많이 들으면 한국어를 잘 할 수 있을 거예요. (Nếu nghe thời sự Hàn Quốc nhiều thì tiếng Hàn sẽ có thể tốt hơn).",
        "오늘은 일요일이라면 좋겠어요. (Nếu hôm nay là chủ nhật thì tốt).",
        "내가 너라면 그 친구한테 사과할 거야. (Nếu tớ là cậu thì tớ sẽ xin lỗi người bạn ấy).",
      ],
    },
  ],
  exercises: [
    {
      id: "q1",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n편지 봉투에 ( )을/를 붙이세요.",
      options: [
        { id: "o1", text: "우표" },
        { id: "o2", text: "카드" },
        { id: "o3", text: "엽서" },
        { id: "o4", text: "주소" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 우표",
    },
    {
      id: "q2",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n우체국 직원이 소포의 ( )을/를 잽니다.",
      options: [
        { id: "o1", text: "우편번호" },
        { id: "o2", text: "무게" },
        { id: "o3", text: "항공편" },
        { id: "o4", text: "등기" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 무게",
    },
    {
      id: "q3",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n컵이 바닥에 떨어져서 ( ).",
      options: [
        { id: "o1", text: "고장 났습니다" },
        { id: "o2", text: "깨졌습니다" },
        { id: "o3", text: "한턱냈습니다" },
        { id: "o4", text: "담갔습니다" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 깨졌습니다",
    },
    {
      id: "q4",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n컴퓨터가 ( ). 그래서 이메일을 확인하지 못해요.",
      options: [
        { id: "o1", text: "고장 났습니다" },
        { id: "o2", text: "깨졌습니다" },
        { id: "o3", text: "재채기합니다" },
        { id: "o4", text: "끓입니다" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 고장 났습니다",
    },
    {
      id: "q5",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n시험에 합격해서 기분이 아주 좋습니다. 그래서 제가 친구들에게 ( ).",
      options: [
        { id: "o1", text: "눈싸움했습니다" },
        { id: "o2", text: "담갔습니다" },
        { id: "o3", text: "한턱냈습니다" },
        { id: "o4", text: "부러졌습니다" },
      ],
      correctOptionId: "o3",
      explanation: "Đáp án đúng là: 한턱냈습니다",
    },
    {
      id: "q6",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n겨울에 친구들과 산에 가서 ( )에 갈 겁니다.",
      options: [
        { id: "o1", text: "해열제" },
        { id: "o2", text: "진통제" },
        { id: "o3", text: "수목원" },
        { id: "o4", text: "눈썰매장" },
      ],
      correctOptionId: "o4",
      explanation: "Đáp án đúng là: 눈썰매장",
    },
    {
      id: "q7",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n한국어 말하기 ( )에 나가서 상을 받았습니다.",
      options: [
        { id: "o1", text: "대회" },
        { id: "o2", text: "소포" },
        { id: "o3", text: "우편번호" },
        { id: "o4", text: "주소" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 대회",
    },
    {
      id: "q8",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n비가 옵니다. ( ) 날씨가 춥지 않습니다.",
      options: [
        { id: "o1", text: "그래서" },
        { id: "o2", text: "그러면" },
        { id: "o3", text: "하지만" },
        { id: "o4", text: "그리고" },
      ],
      correctOptionId: "o3",
      explanation: "Đáp án đúng là: 하지만",
    },
    {
      id: "q9",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n지금 바쁩니까? ( ) 나중에 이야기합시다.",
      options: [
        { id: "o1", text: "그러면" },
        { id: "o2", text: "그러나" },
        { id: "o3", text: "하지만" },
        { id: "o4", text: "그리고" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 그러면",
    },
    {
      id: "q10",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n머리가 아팠습니다. ( ) 약을 먹었습니다.",
      options: [
        { id: "o1", text: "그런데" },
        { id: "o2", text: "그렇지만" },
        { id: "o3", text: "그러나" },
        { id: "o4", text: "그래서" },
      ],
      correctOptionId: "o4",
      explanation: "Đáp án đúng là: 그래서",
    },
    {
      id: "q11",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n이 옷은 비쌉니다. ( ) 아주 예쁩니다.",
      options: [
        { id: "o1", text: "그래서" },
        { id: "o2", text: "그렇지만" },
        { id: "o3", text: "그러면" },
        { id: "o4", text: "그리고" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 그렇지만",
    },
    {
      id: "q12",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n노래를 잘 부릅니다. ( ) 춤은 못 춥니다.",
      options: [
        { id: "o1", text: "그래서" },
        { id: "o2", text: "그러면" },
        { id: "o3", text: "그런데" },
        { id: "o4", text: "그리고" },
      ],
      correctOptionId: "o3",
      explanation: "Đáp án đúng là: 그런데",
    },
    {
      id: "q13",
      question:
        "다음 밑줄 친 부분과 의미가 비슷한 것을 고르십시오.\n고향에 있는 부모님께 소포를 <u>보냈습니다</u>.",
      options: [
        { id: "o1", text: "부쳤습니다" },
        { id: "o2", text: "붙였습니다" },
        { id: "o3", text: "쟀습니다" },
        { id: "o4", text: "찾았습니다" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 부쳤습니다",
    },
    {
      id: "q14",
      question:
        "다음 밑줄 친 부분과 의미가 비슷한 것을 고르십시오.\n한국어는 어렵습니다. <u>그러나</u> 재미있습니다.",
      options: [
        { id: "o1", text: "그리고" },
        { id: "o2", text: "그래서" },
        { id: "o3", text: "하지만" },
        { id: "o4", text: "그러면" },
      ],
      correctOptionId: "o3",
      explanation: "Đáp án đúng là: 하지만",
    },
    {
      id: "q15",
      question:
        "다음 밑줄 친 부분과 의미가 비슷한 것을 고르십시오.\n<u>그럼</u>, 내일 몇 시에 만날까요?",
      options: [
        { id: "o1", text: "그래서" },
        { id: "o2", text: "그러나" },
        { id: "o3", text: "그러면" },
        { id: "o4", text: "그런데" },
      ],
      correctOptionId: "o3",
      explanation: "Đáp án đúng là: 그러면",
    },
    {
      id: "q16",
      question:
        "다음 단어들과 관계있는 것을 고르십시오.\n우표, 소포, 봉투, 엽서",
      options: [
        { id: "o1", text: "병원" },
        { id: "o2", text: "우체국" },
        { id: "o3", text: "식당" },
        { id: "o4", text: "도서관" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 우체국",
    },
    {
      id: "q17",
      question:
        "다음 단어들과 관계있는 것을 고르십시오.\n그리고, 그러나, 하지만, 그래서",
      options: [
        { id: "o1", text: "접속부사" },
        { id: "o2", text: "신체 부위" },
        { id: "o3", text: "증상" },
        { id: "o4", text: "우편 종류" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 접속부사",
    },
    {
      id: "q18",
      question: "다음 단어들과 관계있는 것을 고르십시오.\n귀하, 올림, 드림",
      options: [
        { id: "o1", text: "요리하기" },
        { id: "o2", text: "전화하기" },
        { id: "o3", text: "편지 쓰기" },
        { id: "o4", text: "운동하기" },
      ],
      correctOptionId: "o3",
      explanation: "Đáp án đúng là: 편지 쓰기",
    },
    {
      id: "q19",
      question:
        "다음 단어들과 관계있는 것을 고르십시오.\n항공편, 빠른우편, 등기",
      options: [
        { id: "o1", text: "약의 종류" },
        { id: "o2", text: "우편의 종류" },
        { id: "o3", text: "시험의 종류" },
        { id: "o4", text: "대회의 종류" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 우편의 종류",
    },
    {
      id: "q20",
      question: "다음 단어들과 관계있는 것을 고르십시오.\n눈싸움, 눈썰매장",
      options: [
        { id: "o1", text: "봄" },
        { id: "o2", text: "여름" },
        { id: "o3", text: "가을" },
        { id: "o4", text: "겨울" },
      ],
      correctOptionId: "o4",
      explanation: "Đáp án đúng là: 겨울",
    },
    {
      id: "q21",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n컴퓨터를 많이 ( ) 눈이 아파요.",
      options: [
        { id: "o1", text: "하면" },
        { id: "o2", text: "하고" },
        { id: "o3", text: "하지만" },
        { id: "o4", text: "해서" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 하면",
    },
    {
      id: "q22",
      question: "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n매운 음식을 ( ).",
      options: [
        { id: "o1", text: "먹지 않아요" },
        { id: "o2", text: "먹지 못해요" },
        { id: "o3", text: "먹어서" },
        { id: "o4", text: "먹으면" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 먹지 못해요",
    },
    {
      id: "q23",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n시간이 없어서 여행을 ( ).",
      options: [
        { id: "o1", text: "가야 해요" },
        { id: "o2", text: "가면 안 돼요" },
        { id: "o3", text: "가지 못했어요" },
        { id: "o4", text: "가고 싶어요" },
      ],
      correctOptionId: "o3",
      explanation: "Đáp án đúng là: 가지 못했어요",
    },
    {
      id: "q24",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n돈을 많이 ( ) 큰 집을 살 거예요.",
      options: [
        { id: "o1", text: "버르면" },
        { id: "o2", text: "벌면" },
        { id: "o3", text: "벓면" },
        { id: "o4", text: "벌으면" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 벌면",
    },
    {
      id: "q25",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n목이 너무 아파서 말을 ( ).",
      options: [
        { id: "o1", text: "하지 못합니다" },
        { id: "o2", text: "하지 않습니다" },
        { id: "o3", text: "해야 합니다" },
        { id: "o4", text: "하면 됩니다" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 하지 못합니다",
    },
    {
      id: "q26",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n내일 날씨가 ( ) 산에 안 갈 거예요.",
      options: [
        { id: "o1", text: "추우면" },
        { id: "o2", text: "춥면" },
        { id: "o3", text: "춥으면" },
        { id: "o4", text: "추면" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 추우면",
    },
    {
      id: "q27",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n한국 뉴스를 많이 ( ) 한국어를 잘 할 수 있을 거예요.",
      options: [
        { id: "o1", text: "듣으면" },
        { id: "o2", text: "듣면" },
        { id: "o3", text: "들으면" },
        { id: "o4", text: "들면" },
      ],
      correctOptionId: "o3",
      explanation: "Đáp án đúng là: 들으면",
    },
    {
      id: "q28",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n내가 ( ) 그 친구한테 먼저 사과할 거야.",
      options: [
        { id: "o1", text: "너면" },
        { id: "o2", text: "너이면" },
        { id: "o3", text: "너라면" },
        { id: "o4", text: "너이라면" },
      ],
      correctOptionId: "o3",
      explanation: "Đáp án đúng là: 너라면",
    },
    {
      id: "q29",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n오늘이 ( ) 정말 좋겠어요.",
      options: [
        { id: "o1", text: "일요일면" },
        { id: "o2", text: "일요일이라면" },
        { id: "o3", text: "일요일라면" },
        { id: "o4", text: "일요일이면" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 일요일이라면",
    },
    {
      id: "q30",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n감기에 ( ) 병원에 가세요.",
      options: [
        { id: "o1", text: "걸면" },
        { id: "o2", text: "걸리면" },
        { id: "o3", text: "걸려서" },
        { id: "o4", text: "걸리지만" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 걸리면",
    },
    {
      id: "q31",
      question:
        "다음 밑줄 친 부분과 의미가 같은 것을 고르십시오.\n저는 운전을 <u>하지 못해요</u>.",
      options: [
        { id: "o1", text: "운전을 할 수 없어요" },
        { id: "o2", text: "운전을 하고 싶어요" },
        { id: "o3", text: "운전을 하지 않아요" },
        { id: "o4", text: "운전을 해야 해요" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 운전을 할 수 없어요",
    },
    {
      id: "q32",
      question:
        "다음 밑줄 친 부분과 의미가 같은 것을 고르십시오.\n어제 바빠서 친구를 <u>만나지 못했어요</u>.",
      options: [
        { id: "o1", text: "친구를 못 만났어요" },
        { id: "o2", text: "친구를 안 만났어요" },
        { id: "o3", text: "친구를 만나면 안 돼요" },
        { id: "o4", text: "친구를 만나야 했어요" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 친구를 못 만났어요",
    },
    {
      id: "q33",
      question:
        "다음 밑줄 친 부분과 의미가 같은 것을 고르십시오.\n김치가 너무 매워서 <u>먹지 못합니다</u>.",
      options: [
        { id: "o1", text: "먹고 싶지 않습니다" },
        { id: "o2", text: "먹을 수 없습니다" },
        { id: "o3", text: "먹으면 안 됩니다" },
        { id: "o4", text: "먹어야 합니다" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 먹을 수 없습니다",
    },
    {
      id: "q34",
      question:
        "다음 밑줄 친 부분과 의미가 같은 것을 고르십시오.\n수영을 <u>하지 못해요</u>.",
      options: [
        { id: "o1", text: "수영을 안 해요" },
        { id: "o2", text: "수영을 못해요" },
        { id: "o3", text: "수영을 했어요" },
        { id: "o4", text: "수영을 할 수 있어요" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 수영을 못해요",
    },
    {
      id: "q35",
      question:
        "다음 밑줄 친 부분과 의미가 같은 것을 고르십시오.\n감기에 걸려서 학교에 <u>가지 못했어요</u>.",
      options: [
        { id: "o1", text: "갈 수 없었어요" },
        { id: "o2", text: "가고 싶었어요" },
        { id: "o3", text: "가지 않았어요" },
        { id: "o4", text: "가야 했어요" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 갈 수 없었어요",
    },
    {
      id: "q36",
      question:
        "무엇에 대한 이야기입니까? 알맞은 것을 고르십시오.\n편지에 주소를 쓰고 우표를 붙입니다. 그리고 우체국에 가서 편지를 부칩니다.",
      options: [
        { id: "o1", text: "소포 찾기" },
        { id: "o2", text: "편지 보내기" },
        { id: "o3", text: "우표 사기" },
        { id: "o4", text: "편지 읽기" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 편지 보내기",
    },
    {
      id: "q37",
      question:
        "무엇에 대한 이야기입니까? 알맞은 것을 고르십시오.\n급한 서류입니다. 그래서 일반 우편으로 보내지 않습니다. 빠른우편으로 보낼 겁니다.",
      options: [
        { id: "o1", text: "우편의 종류" },
        { id: "o2", text: "우체국 위치" },
        { id: "o3", text: "편지 봉투" },
        { id: "o4", text: "소포 무게" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 우편의 종류",
    },
    {
      id: "q38",
      question:
        "무엇에 대한 이야기입니까? 알맞은 것을 고르십시오.\n저는 노래를 아주 잘 부릅니다. 하지만 춤은 잘 추지 못합니다.",
      options: [
        { id: "o1", text: "취미" },
        { id: "o2", text: "직업" },
        { id: "o3", text: "약속" },
        { id: "o4", text: "능력 (Ability)" },
      ],
      correctOptionId: "o4",
      explanation: "Đáp án đúng là: 능력 (Ability)",
    },
    {
      id: "q39",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n베트남에 계신 부모님께 소포를 보냅니다. ( )으로 보내면 며칠 걸립니까?",
      options: [
        { id: "o1", text: "등기" },
        { id: "o2", text: "빠른우편" },
        { id: "o3", text: "항공편" },
        { id: "o4", text: "우편번호" },
      ],
      correctOptionId: "o3",
      explanation: "Đáp án đúng là: 항공편",
    },
    {
      id: "q40",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n저는 주말에 수목원으로 소풍을 갈 겁니다. 시간이 ( ) 같이 갈까요?",
      options: [
        { id: "o1", text: "없으면" },
        { id: "o2", text: "있으면" },
        { id: "o3", text: "많지만" },
        { id: "o4", text: "없어서" },
      ],
      correctOptionId: "o2",
      explanation: "Đáp án đúng là: 있으면",
    },
    {
      id: "q41",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n어제 감기에 걸려서 너무 아팠습니다. 그래서 밥을 아무것도 ( ).",
      options: [
        { id: "o1", text: "먹지 못했습니다" },
        { id: "o2", text: "먹지 않았습니다" },
        { id: "o3", text: "먹었습니다" },
        { id: "o4", text: "먹어야 했습니다" },
      ],
      correctOptionId: "o1",
      explanation: "Đáp án đúng là: 먹지 못했습니다",
    },
    {
      id: "q42",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n봉투에 편지를 넣었습니다. ( ) 우표를 붙였습니다.",
      options: [
        { id: "o1", text: "그러나" },
        { id: "o2", text: "하지만" },
        { id: "o3", text: "그렇지만" },
        { id: "o4", text: "그리고" },
      ],
      correctOptionId: "o4",
      explanation: "Đáp án đúng là: 그리고",
    },
    {
      id: "q43",
      question:
        "빈칸에 들어갈 가장 알맞은 것을 고르십시오.\n한국어능력시험(TOPIK)을 신청하고 싶습니다. ( ) 인터넷이 고장 나서 신청하지 못했습니다.",
      options: [
        { id: "o1", text: "그래서" },
        { id: "o2", text: "그러면" },
        { id: "o3", text: "그런데" },
        { id: "o4", text: "그리고" },
      ],
      correctOptionId: "o3",
      explanation: "Đáp án đúng là: 그런데",
    },
  ],
  exerciseGroups: [
    {
      id: "group1",
      passage:
        "저는 지난주에 한국어 말하기 대회에 나갔습니다. 대회를 위해서 매일 열심히 연습했습니다. ( ㉠ ) 대회 날에 사람들이 너무 많아서 긴장을 많이 했습니다. 그래서 연습한 것을 다 말하( ㉡ ). 너무 아쉽지만 다음 대회에는 더 잘하고 싶습니다.",
      questions: [
        {
          id: "q44",
          question: "㉠에 들어갈 알맞은 말을 고르십시오.",
          options: [
            { id: "o1", text: "그래서" },
            { id: "o2", text: "그러나" },
            { id: "o3", text: "그러면" },
            { id: "o4", text: "그리고" },
          ],
          correctOptionId: "o2",
          explanation: "Đáp án đúng là: 그러나",
        },
        {
          id: "q45",
          question: "㉡에 들어갈 알맞은 말을 고르십시오.",
          options: [
            { id: "o1", text: "지 못했습니다" },
            { id: "o2", text: "지 않았습니다" },
            { id: "o3", text: "면 됩니다" },
            { id: "o4", text: "야 했습니다" },
          ],
          correctOptionId: "o1",
          explanation: "Đáp án đúng là: 지 못했습니다",
        },
        {
          id: "q46",
          question: "위 글의 내용과 같은 것을 고르십시오.",
          options: [
            { id: "o1", text: "이 사람은 대회에서 상을 받았습니다." },
            { id: "o2", text: "이 사람은 매일 춤을 연습했습니다." },
            { id: "o3", text: "이 사람은 긴장해서 말을 잘 못했습니다." },
            { id: "o4", text: "이 사람은 다음 대회에 나가지 않을 겁니다." },
          ],
          correctOptionId: "o3",
          explanation: "Đáp án đúng là: 이 사람은 긴장해서 말을 잘 못했습니다.",
        },
      ],
    },
    {
      id: "group2",
      passage:
        "내일은 사랑하는 어머니의 생신입니다. 어머니께 선물을 보내고 싶어서 우체국에 갔습니다. 상자에 선물을 넣고 예쁜 ( ㉠ )에 축하 인사도 썼습니다. 그리고 소포의 무게를 재고 ( ㉡ ). 어머니가 선물을 받으시면 참 좋아하실 겁니다.",
      questions: [
        {
          id: "q47",
          question: "㉠에 들어갈 알맞은 말을 고르십시오.",
          options: [
            { id: "o1", text: "소포" },
            { id: "o2", text: "우표" },
            { id: "o3", text: "우편번호" },
            { id: "o4", text: "카드" },
          ],
          correctOptionId: "o4",
          explanation: "Đáp án đúng là: 카드",
        },
        {
          id: "q48",
          question: "㉡에 들어갈 알맞은 말을 고르십시오.",
          options: [
            { id: "o1", text: "한턱냈습니다" },
            { id: "o2", text: "고장 났습니다" },
            { id: "o3", text: "소포를 부쳤습니다" },
            { id: "o4", text: "김치를 담갔습니다" },
          ],
          correctOptionId: "o3",
          explanation: "Đáp án đúng là: 소포를 부쳤습니다",
        },
      ],
    },
    {
      id: "group3",
      passage:
        "김철수 ( ㉠ )\n\n오랜만입니다. 그동안 잘 지냈습니까?\n\n저는 이번 주말에 친구들과 눈썰매장에 갈 겁니다.\n\n겨울에 눈썰매를 ( ㉡ ) 정말 재미있을 겁니다.\n\n철수 씨도 시간이 있으면 같이 갑시다. 연락 기다리겠습니다.\n\n홍길동 ( ㉢ )",
      questions: [
        {
          id: "q49",
          question: "㉠과 ㉢에 들어갈 알맞은 말을 순서대로 고르십시오.",
          options: [
            { id: "o1", text: "귀하 / 올림" },
            { id: "o2", text: "올림 / 귀하" },
            { id: "o3", text: "귀하 / 귀하" },
            { id: "o4", text: "올림 / 올림" },
          ],
          correctOptionId: "o1",
          explanation: "Đáp án đúng là: 귀하 / 올림",
        },
        {
          id: "q50",
          question: "㉡에 들어갈 알맞은 말을 고르십시오.",
          options: [
            { id: "o1", text: "타지 못하면" },
            { id: "o2", text: "타면" },
            { id: "o3", text: "탔어요" },
            { id: "o4", text: "타야 해요" },
          ],
          correctOptionId: "o2",
          explanation: "Đáp án đúng là: 타면",
        },
      ],
    },
  ],
};
