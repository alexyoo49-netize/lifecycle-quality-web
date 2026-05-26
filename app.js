const stages = [
  {
    id: "infant",
    label: "영유아기",
    age: "0~5세",
    icon: "01",
    color: "#d9eaf8",
    accent: "#2b6f9f",
    phase: "제1기",
    phaseText: "공동체의 보호 대상",
    summary:
      "신체, 면역, 의사소통이 아직 취약하고 생활 전반을 가족과 보육기관에 의존합니다. 4~5세부터는 보호자 결정만이 아니라 보육 공동체의 질이 삶의 질을 크게 좌우합니다.",
    decision: "공동체 전적 의존",
    decisionScore: 18,
    dependencyScore: 96,
    highlights: [
      ["최우선", "보호자 지원", "수면 부족, 경력단절, 돌봄 공백을 줄이는 가족 지원이 출발점입니다."],
      ["핵심 변화", "4~5세 공동체 영향 확대", "유치원, 어린이집, 통학로, 놀이환경의 품질이 직접 영향을 줍니다."],
      ["진단 포인트", "정체성 조기 식별", "행동, 감정, 흥미 데이터를 통해 발달과 적성을 일찍 파악해야 합니다."]
    ],
    subStages: [
      {
        range: "0~1세",
        title: "전적 보호와 기초 생리활동 관리",
        community: "가족",
        focus: "수유, 수면, 배변, 예방접종, 진료 접근성",
        risk: "부모 수면 부족, 외부활동 제한, 의료 접근성 부족",
        support: "AI 영아 행동 탐지, 원격의료, 육아 보조, 전문가 원격상담"
      },
      {
        range: "2~3세",
        title: "자의식과 선택이 시작되는 보호자 부담 최고조",
        community: "가족",
        focus: "자의식 형성, 육아형태 다양화, 돌봄 공백 대응",
        risk: "대리돌봄 비용 증가, 안전사고, 감정발달 문제",
        support: "유연근무, 직장 내 보육시설, 맞춤형 돌봄서비스, 감정패턴 분석"
      },
      {
        range: "4~5세",
        title: "보육 공동체의 질이 중요해지는 예비 학생기",
        community: "가족 + 유치원·어린이집",
        focus: "정체성 강화, 사회적 관계 형성, 흥미와 적성 탐색",
        risk: "보육시설 접근성, 보육비, 입학 대기, 통학 안전",
        support: "보육인력 확충, 통학로 개선, 개인 맞춤형 교육, 활동 프로그램 지원"
      }
    ],
    tasks: [
      "기초 생리활동, 위생, 건강, 안전을 안정적으로 관리",
      "애착 형성, 감정 패턴 이해, 개인 정체성 조기 식별",
      "보호자 돌봄 부담 완화와 돌봄 공백 해소",
      "보육기관 접근성, 교사, 프로그램, 통학환경의 질 확보"
    ],
    risks: [
      "부모의 수면 부족, 경력단절, 돌봄 공백, 양육비 지출 증가",
      "의료체계 접근성 부족과 응급상황 대응 실패 가능성",
      "보호자의 판단 오류와 발달·심리 문제의 늦은 발견",
      "보육비 부담, 입학 대기, 안전사고 위험 증가"
    ],
    supports: [
      "AI 기반 행동 탐지, 원격의료, 전문가 원격상담 체계",
      "유연근무, 직장 내 보육시설, 맞춤형 돌봄서비스와 보조금",
      "아동 1인당 보육인력 확충과 심리 전문가 연계",
      "통학로, 놀이시설, 보육시설 접근성 개선"
    ],
    communities: [
      ["개인", "신체 발달, 수면과 영양, 언어 발달, 정서 안정도를 조기에 관찰합니다."],
      ["가족", "부모 돌봄 시간, 상호작용 빈도, 양육 스트레스와 돌봄 공백을 함께 봅니다."],
      ["유치원", "발달 지연 탐지, 개인화 학습 적용, 사회성 발달 수준을 확인합니다."]
    ],
    metrics: [
      ["발달 안정도", "웨어러블 건강데이터, AI 발달검사 앱, 영유아 건강검진 데이터"],
      ["돌봄 부담", "생활시간조사, 육아앱 사용 로그, 가정 돌봄 플랫폼 활동 데이터"],
      ["보육 품질", "교실 행동 분석, 놀이 활동 데이터, 시설 접근성 및 대기 현황"]
    ]
  },
  {
    id: "child",
    label: "어린이기",
    age: "6~12세",
    icon: "02",
    color: "#c2dcf2",
    accent: "#1f5f91",
    phase: "제1기",
    phaseText: "공동체의 보호 대상",
    summary:
      "학교라는 제도권 공동체에 진입하고 또래 관계의 영향이 커집니다. 선택은 늘지만 결정권은 제한적이어서 자존감, 학습 흥미, 관계 안전을 함께 봐야 합니다.",
    decision: "부분 선택, 공동체 의존",
    decisionScore: 36,
    dependencyScore: 82,
    highlights: [
      ["최우선", "자존감과 학습 흥미", "성공과 실패 경험이 자아형성에 큰 영향을 줍니다."],
      ["위험 신호", "또래 배척과 사교육 부담", "관계망과 교육비 부담이 동시에 커지는 시기입니다."],
      ["진단 포인트", "학교 적응", "학습 성장률, 활동 참여, 정서 상태를 함께 확인해야 합니다."]
    ],
    subStages: [
      {
        range: "6~7세",
        title: "예비 학생에서 제도권 학습으로 넘어가는 시기",
        community: "가족 + 유치원·초등학교",
        focus: "자존감 형성, 감정 관리, 기초학습과 놀이 기반 교육",
        risk: "정체성 판단기준 부재, 사교육비 부담, 안전사고",
        support: "정체성 조기진단, 보육·심리 인력 확충, 놀이시설 개선"
      },
      {
        range: "8~9세",
        title: "규율과 자기 객관화가 본격화되는 시기",
        community: "가족 + 초등학교",
        focus: "의무교육 적응, 계획 이행, 실패 후 회복탄력성",
        risk: "좌절, 학군 경쟁, 교육격차, 따돌림 위험",
        support: "맞춤형 원격교육, 학교 증설, 교육인력 재배치, 단체활동 지원"
      },
      {
        range: "10~11세",
        title: "추론과 또래 영향이 함께 커지는 고학년 진입기",
        community: "가족 + 초등학교",
        focus: "학업성취, 메타인지, 사회적 선택 역량",
        risk: "학업 흥미 상실, 안전사고, 사교육 지출, 배타적 또래 집단",
        support: "개인 정체성별 학습진단, 관계망 분석, 안전 위험 신호 조기 인지"
      }
    ],
    tasks: [
      "자존감 형성과 기초학습 역량 확보",
      "실패 경험 이후의 회복탄력성, 감정 관리, 책임 수행 연습",
      "또래 관계와 리더십, 집단 적응력 형성",
      "학습 흥미, 재능, 적성에 맞춘 경험 중심 교육"
    ],
    risks: [
      "사교육비 증가, 교육격차와 경쟁의식 확대",
      "학업 흥미 상실, 학업성취 부진, 과도한 개입에 대한 반발",
      "또래 배척, 따돌림, 배타적 관계 형성",
      "외부활동 증가에 따른 안전사고와 범죄 노출"
    ],
    supports: [
      "디지털 기반 정체성 진단과 맞춤형 학습 계획",
      "원격교육 프로그램, 학교 증설, 교육인력 재배치, 노후시설 개선",
      "관계망 분석과 맞춤형 조언을 통한 관계 형성 지원",
      "지역 위험 신호 조기 인지와 아동 놀이시설, 공원환경 개선"
    ],
    communities: [
      ["개인", "학습 몰입도, 창의 활동 참여도, 신체 활동 수준과 정서 상태를 봅니다."],
      ["가족", "가정 학습 지원 수준, 부모와 자녀의 대화 시간, 정서 안정도를 확인합니다."],
      ["학교", "개인화 학습 적용률, 학습 성장률, 프로젝트 활동 참여율을 살핍니다."]
    ],
    metrics: [
      ["학습 성장", "학습 플랫폼 로그, 학생 학습 성장 알고리즘, 과제 수행 데이터"],
      ["관계 안정", "학교 활동 플랫폼, 또래 관계 네트워크, AI 정서 상태 분석"],
      ["활동 안전", "웨어러블 활동량, 지역 안전 신고, 놀이시설 관리 데이터"]
    ]
  },
  {
    id: "teen",
    label: "청소년기",
    age: "13~18세",
    icon: "03",
    color: "#9fc8ea",
    accent: "#1d5b91",
    phase: "제1기",
    phaseText: "공동체의 보호 대상",
    summary:
      "사춘기 변화와 진로 선택, 학업 경쟁이 겹치며 개인 선택권은 커지지만 필수 생활은 여전히 가족과 학교에 의존합니다. 자기진단 도구와 부모의 이해 도구가 함께 필요합니다.",
    decision: "대부분 선택, 필수 생활 의존",
    decisionScore: 52,
    dependencyScore: 68,
    highlights: [
      ["최우선", "정체성 불안 관리", "신체 변화, 외모, 관계, 진로 불안이 동시에 높아집니다."],
      ["위험 신호", "경쟁과 심리불안", "학업 스트레스가 자존감과 학습 능률에 직접 영향을 줍니다."],
      ["진단 포인트", "진로와 위험행동", "진로 탐색, 관계망, 위험 노출을 함께 모니터링합니다."]
    ],
    subStages: [
      {
        range: "13~16세",
        title: "사춘기와 상급학교 적응이 겹치는 시기",
        community: "가족 + 중학교",
        focus: "2차 성징, 자의식 강화, 관계와 진로 불안 관리",
        risk: "정체성 혼란, 학교 적응 실패, 또래 비교불안, 유해 콘텐츠 노출",
        support: "AI 정체성 진단, 실시간 정서상담, 관계망 모니터링, 학업능력 진단"
      },
      {
        range: "17~18세",
        title: "진로 선택과 독립 전 마지막 교육 집중기",
        community: "가족 + 고등학교",
        focus: "진로 선택, 학업 몰입, 대학 진학, 사회활동 준비",
        risk: "학업·진로 스트레스, 교육비 폭증, 사회 경험 부족으로 인한 피해",
        support: "학습 로드맵, 강약점 분석, 원격교육, 법률·제도 상담"
      }
    ],
    tasks: [
      "신체와 심리 변화에 따른 정체성 불안 관리",
      "진로 선택, 학업 몰입, 대학 진학 또는 사회 진입 준비",
      "사회적 관계, 외모, 비교 불안에 대한 정서 안정",
      "성인에 준하는 사회활동을 시작할 때의 법적, 금전적 보호"
    ],
    risks: [
      "학업과 진로 스트레스, 타인 비교, 자존감 저하",
      "외부 도움을 간섭으로 여겨 거부하는 경향",
      "사교육비 폭증과 지역, 소득계층별 교육격차 심화",
      "유해 콘텐츠, 범죄, 금전 피해 노출"
    ],
    supports: [
      "AI 기반 정체성 진단, 맞춤형 교육, 실시간 정서 상담",
      "관계망 모니터링과 위험행동 조기 탐지",
      "양질의 원격교육, 공교육 역량 강화, 진로 로드맵",
      "청소년 법률, 제도 상담과 보호 프로그램 운영"
    ],
    communities: [
      ["개인", "정서 안정도, 사회활동 참여도, 진로 탐색 활동량을 관찰합니다."],
      ["가족", "가족 관계 안정도, 부모 상담 참여도, 교육비 부담 수준을 함께 봅니다."],
      ["학교", "진로 탐색 다양성, 직업 체험 참여율, 위험 행동 지수를 확인합니다."]
    ],
    metrics: [
      ["정서 안정", "청소년 활동 플랫폼, 웨어러블 건강 데이터, AI 정서 분석"],
      ["진로 탐색", "진로 교육 플랫폼, 직업 체험 기록, 상담 참여 데이터"],
      ["위험 예방", "학교 활동 데이터, 관계망 분석, 위험 행동 감지 지표"]
    ]
  },
  {
    id: "young",
    label: "청년기",
    age: "19~34세",
    icon: "04",
    color: "#78add8",
    accent: "#174d7c",
    phase: "제2기",
    phaseText: "공동체 형성 및 유지의 주체",
    summary:
      "책임을 점진적으로 늘리며 의사결정을 완전히 주도하는 시기입니다. 직업 적합도, 경제적 독립, 주거 안정, 사회 네트워크가 삶의 질의 중심이 됩니다.",
    decision: "책임 확대, 완전 주도",
    decisionScore: 68,
    dependencyScore: 38,
    highlights: [
      ["최우선", "사회 진입 기반", "직업 선택, 주거, 금융 생활의 초기 설계가 중요합니다."],
      ["위험 신호", "독립 지연", "취업 불안정과 주거비 부담이 삶의 질을 낮춥니다."],
      ["진단 포인트", "직업 적합도", "역량, 직무 경험, 네트워크 활동을 함께 봅니다."]
    ],
    subStages: [
      {
        range: "19~24세",
        title: "사회 진입 준비와 역량 축적기",
        community: "가족 + 학교·훈련기관",
        focus: "전문 역량 교육, 진로 탐색, 생활 기반 형성",
        risk: "진로 불확실성, 경제 의존, 주거 불안",
        support: "진로 플랫폼, 역량 진단, 청년 주거·생활 지원"
      },
      {
        range: "25~34세",
        title: "직업 안정과 독립 기반을 구축하는 시기",
        community: "가족 + 직장",
        focus: "취업 안정성, 경력 성장, 경제적 독립, 사회 네트워크",
        risk: "직무 부적합, 소득 불안정, 관계 고립, 자산 형성 지연",
        support: "직업 적합도 분석, 경력 코칭, 금융 리포트, 네트워크 연결"
      }
    ],
    tasks: [
      "개인 정체성에 최적화된 직업 선택과 사회 진입 역량 확보",
      "경제적 독립과 안정적 생활 기반 구축",
      "전문 역량 교육, 직업 준비, 사회 네트워크 형성",
      "주거, 금융, 건강 루틴의 초기 설계"
    ],
    risks: [
      "취업 불안정, 직무 부적합, 사회적 고립",
      "주거비와 생활비 부담, 자산 형성 지연",
      "교육과 직무 전환 정보의 비대칭",
      "가족 의존과 독립 사이의 갈등"
    ],
    supports: [
      "취업, 경력 플랫폼 데이터 기반 직업 적합도 분석",
      "청년 주거 지원, 금융 활동 리포트, 생활비 패턴 진단",
      "전문 역량 교육과 직무 활동 로그 기반 성장 코칭",
      "사회활동 플랫폼을 통한 네트워크와 참여 기회 연결"
    ],
    communities: [
      ["개인", "직업 적합도, 취업 안정성, 사회 참여도와 경력 성장 속도를 봅니다."],
      ["가족", "경제적 자립도, 주거 안정성, 생활 기반 안정도를 확인합니다."],
      ["학교·직장", "전문 역량, 직무 준비도, 초기 조직 적응도를 함께 살핍니다."]
    ],
    metrics: [
      ["직업 적합", "취업 및 경력 플랫폼 데이터, 직무 활동 로그, 역량 진단"],
      ["생활 안정", "가계 금융 데이터, 주거 이동 데이터, 생활비 소비 패턴"],
      ["사회 연결", "사회활동 플랫폼, 커뮤니티 참여 기록, 네트워크 활동도"]
    ]
  },
  {
    id: "middle",
    label: "중년기",
    age: "35~49세",
    icon: "05",
    color: "#4f8ec2",
    accent: "#123f6b",
    phase: "제2기",
    phaseText: "공동체 형성 및 유지의 주체",
    summary:
      "가정, 직장, 지역사회 등 여러 공동체에서 문제해결을 요구받습니다. 삶의 질은 다양한 의사결정의 조력, 심리적 안정, 건강과 자산 관리의 지속성에 크게 좌우됩니다.",
    decision: "생활 전반 결정 및 책임",
    decisionScore: 84,
    dependencyScore: 24,
    highlights: [
      ["최우선", "복합 의사결정 보조", "가족, 직장, 자산, 건강 결정을 동시에 처리해야 합니다."],
      ["위험 신호", "피로와 균형 붕괴", "업무와 돌봄이 겹치며 심리적 압박이 높아집니다."],
      ["진단 포인트", "생활 데이터", "건강, 업무, 자산, 가족 소통 패턴을 함께 봅니다."]
    ],
    subStages: [
      {
        range: "개인",
        title: "문제해결 역량과 건강·자산 관리",
        community: "개인",
        focus: "우선순위 판단, 건강 유지, 장기 자산운용",
        risk: "도구 제한, 체력 한계, 심리 압박, 금융 정보 비대칭",
        support: "AI 플래너, 원격 심리 상담, 건강 데이터 처방, 자산 리포트"
      },
      {
        range: "가족",
        title: "자녀 양육, 배우자, 부모와의 다층 관계",
        community: "가족",
        focus: "자녀 교육·건강·진로, 가사노동 배분, 부모와의 소통",
        risk: "일과 삶의 균형 붕괴, 양육 자원 한계, 가족 갈등",
        support: "원격근무, 양육 지원, 가사 자동화, 상황별 소통 조언"
      },
      {
        range: "직장",
        title: "조직 내 복합 문제해결과 경력개발",
        community: "직장",
        focus: "기획, 인사, 실행, 조직관리, 역량 향상",
        risk: "이해관계 관리 복잡성, 과도한 업무, 자기계발 시간 부족",
        support: "디지털 매니저, 업무보조 플랫폼, 원격 경력개발 과정"
      }
    ],
    tasks: [
      "가정, 직장, 지역사회 문제를 동시에 처리하는 문제해결 역량",
      "자녀 양육, 부모와의 관계, 배우자와의 공동 의사결정",
      "생활습관, 운동, 건강검진 등 예방 중심 건강관리",
      "노후대비와 가정 운영을 위한 장기 자산운용"
    ],
    risks: [
      "과도한 업무와 돌봄으로 인한 육체, 정신 피로",
      "일과 삶의 균형 붕괴, 가족 갈등, 휴식 부족",
      "자녀 정체성 파악 미흡과 양육 자원 한계",
      "금융 정보 비대칭과 장기 관리역량 부족"
    ],
    supports: [
      "AI 기반 우선순위 책정, 업무보조, 조직관리 솔루션",
      "원격근무, 양육 전 과정 지원, 가사노동 자동화",
      "생활 데이터 기반 행동 처방과 원격 심리 상담",
      "자산 모니터링 일간 리포트와 장기 관리 계획 조언"
    ],
    communities: [
      ["개인", "건강 데이터, 문제해결 부담, 심리 압박, 자산관리 루틴을 봅니다."],
      ["가족", "자녀 양육, 배우자와의 역할 배분, 부모와의 소통 패턴을 확인합니다."],
      ["직장", "업무 피로도, 조직관리 난이도, 경력개발 접근성을 살핍니다."]
    ],
    metrics: [
      ["의사결정 부담", "일정, 업무 로그, AI 플래너 사용 데이터, 심리 상담 데이터"],
      ["건강 예방", "생활 데이터, 건강검진, 운동 및 수면 패턴"],
      ["가계 안정", "자산 모니터링, 금융 활동 데이터, 장기 지출 전망"]
    ]
  },
  {
    id: "senior",
    label: "장년·노년",
    age: "50세 이상",
    icon: "06",
    color: "#123b6d",
    accent: "#0a2d55",
    phase: "제3기",
    phaseText: "공동체의 보호 대상",
    summary:
      "50~64세는 책임이 줄며 개인 중심 생활로 전환되고, 65세 이후에는 신체와 정신 역량 약화로 공동체 조력이 중요해집니다. 건강, 자산, 관계, 웰다잉을 함께 다뤄야 합니다.",
    decision: "주도권 약화, 조력 필요",
    decisionScore: 44,
    dependencyScore: 72,
    highlights: [
      ["최우선", "역할 변화 지원", "은퇴, 자녀 독립, 건강 변화에 맞춘 새 정체성이 필요합니다."],
      ["위험 신호", "고립과 실행역량 약화", "판단은 가능해도 실행 에너지와 관계망이 줄어듭니다."],
      ["진단 포인트", "건강·관계·자산", "의료, 복지, 심리, 일자리 정보를 통합해야 합니다."]
    ],
    subStages: [
      {
        range: "50~64세",
        title: "책임 감소와 개인 중심 생활 전환",
        community: "직장 + 가족",
        focus: "사회적 역할 변화, 건강관리, 자산운용, 은퇴 대비",
        risk: "정체성 위기, 소득 공백, 부모 돌봄 갈등, 법적 절차 복잡성",
        support: "건강 유지 방안, 자산관리 AI, 은퇴 후 일자리, 원격 법률 상담"
      },
      {
        range: "65세 이상",
        title: "신체·정신 역량 약화와 섬세한 조력 필요",
        community: "가족 + 지역사회",
        focus: "신체 노화, 생활 보조, 외로움, 공동체 소속 회복",
        risk: "응급상황, 생활고, 상실감, 무기력, 지원정보 접근성 부족",
        support: "원격의료, 가사보조, 복지제도 연계, 웰다잉 프로그램, 봉사 참여"
      }
    ],
    tasks: [
      "승진, 은퇴, 자녀 독립에 따른 사회적 역할 재정립",
      "갱년기, 노화, 면역력 약화에 따른 건강관리",
      "부모 돌봄, 상속과 증여, 장례 등 현실 문제 대응",
      "65세 이후 외로움, 상실감, 공동체 축소에 대한 심리 지원"
    ],
    risks: [
      "정체성 위기, 빈 둥지 증후군, 우울과 무기력",
      "명예퇴직, 권고사직, 은퇴 이후 소득 공백",
      "돌봄 갈등, 요양 비용, 법적 절차의 복잡성",
      "응급상황 대응 실패, 지원정보 접근성 부족"
    ],
    supports: [
      "취미, 소모임, 재능기부 등 새로운 정체성 형성 기회",
      "질병 조기 식별, 원격의료, 가사보조, 안전점검",
      "은퇴 후 일자리 연계, 훈련, 인생 2모작 기회",
      "복지제도 연계, 지출관리, 웰다잉 프로그램과 집단심리치료"
    ],
    communities: [
      ["개인", "건강 유지, 자산관리, 역할 변화와 정체성 회복 상태를 봅니다."],
      ["가족", "배우자, 자녀, 부모 돌봄 관계에서 발생하는 갈등과 지출을 확인합니다."],
      ["지역사회", "일자리, 봉사, 소모임, 의료 접근성과 심리 지원 연결성을 살핍니다."]
    ],
    metrics: [
      ["건강·안전", "원격의료, 웨어러블, 응급 감지, 가사보조 서비스 기록"],
      ["소득·자산", "금융 데이터, 복지 연계 기록, 일자리 참여 데이터"],
      ["관계·심리", "상담 데이터, 소모임 참여율, 웰다잉 프로그램 참여 기록"]
    ]
  }
];

const phases = [
  ["제1기", "0~18세", "보호와 발달의 품질이 이후 삶의 기반을 만듭니다."],
  ["제2기", "19~64세", "개인이 공동체를 형성하고 유지하는 주체가 됩니다."],
  ["제3기", "65세 이상", "판단의 주도권을 지키되 실행을 돕는 조력이 중요합니다."]
];

const stageTabs = document.querySelector("#stageTabs");
const phaseStrip = document.querySelector("#phaseStrip");
const stageHeader = document.querySelector("#stageHeader");
const highlightBand = document.querySelector("#highlightBand");
const substageList = document.querySelector("#substageList");
const taskList = document.querySelector("#taskList");
const riskList = document.querySelector("#riskList");
const supportList = document.querySelector("#supportList");
const communityList = document.querySelector("#communityList");
const communityCount = document.querySelector("#communityCount");
const metricList = document.querySelector("#metricList");

let activeStage = stages[0].id;

function makeList(target, items) {
  target.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    })
  );
}

function renderTabs() {
  stageTabs.replaceChildren(
    ...stages.map((stage) => {
      const button = document.createElement("button");
      button.className = "tab-button";
      button.type = "button";
      button.setAttribute("role", "tab");
      button.setAttribute("aria-selected", String(stage.id === activeStage));
      button.dataset.stage = stage.id;
      button.style.setProperty("--stage-color", stage.color);
      button.style.setProperty("--stage-accent", stage.accent);

      const icon = document.createElement("span");
      icon.className = "tab-icon";
      icon.style.background = stage.color;
      icon.style.color = stage.id === "senior" ? "#ffffff" : "#0a2d55";
      icon.textContent = stage.icon;

      const label = document.createElement("span");
      label.innerHTML = `<span class="tab-name">${stage.label}</span><span class="tab-age">${stage.age}</span>`;

      button.append(icon, label);
      button.addEventListener("click", () => {
        activeStage = stage.id;
        render();
      });
      return button;
    })
  );
}

function renderPhases() {
  phaseStrip.replaceChildren(
    ...phases.map(([title, age, body]) => {
      const card = document.createElement("div");
      card.className = "phase-card";
      card.innerHTML = `<div><strong>${title} · ${age}</strong><span>${body}</span></div>`;
      return card;
    })
  );
}

function renderHighlights(stage) {
  highlightBand.replaceChildren(
    ...stage.highlights.map(([label, title, body]) => {
      const item = document.createElement("article");
      item.className = "highlight-card";
      item.innerHTML = `<span>${label}</span><strong>${title}</strong><p>${body}</p>`;
      return item;
    })
  );
}

function renderSubStages(stage) {
  substageList.replaceChildren(
    ...stage.subStages.map((item) => {
      const card = document.createElement("article");
      card.className = "substage-card";
      card.innerHTML = `
        <div class="substage-head">
          <span class="substage-range">${item.range}</span>
          <div>
            <strong>${item.title}</strong>
            <small>${item.community}</small>
          </div>
        </div>
        <dl class="substage-defs">
          <div><dt>중점</dt><dd>${item.focus}</dd></div>
          <div><dt>위험</dt><dd>${item.risk}</dd></div>
          <div><dt>지원</dt><dd>${item.support}</dd></div>
        </dl>
      `;
      return card;
    })
  );
}

function renderStage(stage) {
  stageHeader.innerHTML = `
    <article class="stage-title-panel">
      <span class="stage-kicker" style="background:${stage.color};color:${stage.id === "senior" ? "#ffffff" : "#0a2d55"}">${stage.phase} · ${stage.age} · ${stage.phaseText}</span>
      <h2>${stage.label}</h2>
      <p>${stage.summary}</p>
    </article>
    <aside class="decision-panel">
      <span class="decision-label">의사결정 구조</span>
      <strong class="decision-value">${stage.decision}</strong>
      <div class="gauge-group" aria-label="의사결정 구조 게이지">
        <div class="gauge-row">
          <div class="gauge-meta"><span>의사결정 주도도</span></div>
          <div class="meter" aria-hidden="true"><span class="meter-fill autonomy" style="--value:${stage.decisionScore}%"></span></div>
        </div>
        <div class="gauge-row">
          <div class="gauge-meta"><span>공동체 의존도</span></div>
          <div class="meter" aria-hidden="true"><span class="meter-fill dependency" style="--value:${stage.dependencyScore}%"></span></div>
        </div>
      </div>
    </aside>
  `;

  renderHighlights(stage);
  renderSubStages(stage);
  makeList(taskList, stage.tasks);
  makeList(riskList, stage.risks);
  makeList(supportList, stage.supports);

  communityCount.textContent = `${stage.communities.length}개 공동체`;
  communityList.replaceChildren(
    ...stage.communities.map(([name, body]) => {
      const item = document.createElement("div");
      item.className = "community-item";
      item.innerHTML = `<strong class="community-name">${name}</strong><p class="community-body">${body}</p>`;
      return item;
    })
  );

  metricList.replaceChildren(
    ...stage.metrics.map(([name, body]) => {
      const item = document.createElement("div");
      item.className = "metric-item";
      item.innerHTML = `<strong>${name}</strong><p>${body}</p>`;
      return item;
    })
  );
}

function render() {
  const stage = stages.find((item) => item.id === activeStage) || stages[0];
  renderTabs();
  renderStage(stage);
}

renderPhases();
render();
