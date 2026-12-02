/* ============================================
   기댈언덕 상담센터 & 부설 AI 연구센터 — KO / EN i18n
============================================ */

(function () {
    const STORAGE_KEY = 'gidael_lang';

    const PAGE_TITLES = {
        home: {
            ko: '기댈언덕 상담센터 & 부설 AI 연구센터 | 강릉 심리평가·심리상담·멘탈헬스 AI',
            en: 'Gidael Counseling Center & AI Research Institute | Clinical Psychology & Mental Health AI'
        },
        services: {
            ko: '상담 / 프로그램 & AI 연구센터 | 기댈언덕 상담센터 & 부설 AI 연구센터',
            en: 'Services & AI Research | Gidael Counseling Center & AI Research Institute'
        },
        about: {
            ko: '센터장 & 연구센터 소개 | 기댈언덕 상담센터 & 부설 AI 연구센터',
            en: 'About & Leadership | Gidael Counseling Center & AI Research Institute'
        },
        contact: {
            ko: '오시는 길 & 문의 | 기댈언덕 상담센터 & 부설 AI 연구센터',
            en: 'Contact & Location | Gidael Counseling Center & AI Research Institute'
        }
    };

    const TRANSLATIONS = {
        ko: {
            'nav.brand': '기댈언덕 상담·AI연구센터',
            'nav.home': '홈',
            'nav.services': '상담/프로그램',
            'nav.about': '센터장 소개',
            'nav.posts': '마음 글',
            'nav.contact': '오시는 길',
            'nav.cta': '상담 문의',

            'footer.desc': '내 자신을 이해하고 그대로 수용하며 편안해질 수 있길.',
            'footer.logo': '기댈언덕 상담센터 & 부설 AI 연구센터',
            'footer.slogan': 'THIS IS ME! · 괜찮아, 내 모습 그대로 편안해지길',
            'footer.biz': '대표: 조준성 · 사업자등록번호: 167-01-04247',
            'footer.address': '강원특별자치도 강릉시 죽헌길85번길 14, 206호',
            'footer.phone': '010-2931-0939',
            'footer.email': 'admin@gidael.co.kr',
            'footer.copy': '© 2026 기댈언덕 상담센터 & 부설 AI 연구센터',

            'home.heroTitle': '그럴 수 있어 <span class="hero-word">괜찮아</span> 그것이 최선이었어',
            'home.heroSub': '기댈언덕 상담센터 &amp; 부설 AI 연구센터.<br>강릉 임상심리 전문가의 근거 기반 심리평가·상담과 멘탈헬스 AI 연구가 함께합니다.',
            'home.heroCta1': '상담 및 협업 문의',
            'home.heroCta2': '프로그램 · AI 연구 보기',
            'home.ov1Title': '상담 / 심리평가',
            'home.ov1Desc': '정확한 진단과 따뜻한 심리 치료, 그리고 건강한 성장을 돕는 프로그램을 제공합니다.',
            'home.ov1More': '프로그램 알아보기',
            'home.ov2Title': '부설 AI 연구센터',
            'home.ov2Desc': '임상심리 전문성을 바탕으로 심리평가 자동화와 AI 상담 보조 솔루션을 연구·개발합니다.',
            'home.ov2More': 'AI R&D 살펴보기',
            'home.ov3Title': '센터장 · 오시는 길',
            'home.ov3Desc': '조준성 대표 · 정신건강 임상심리사 1급<br>강원특별자치도 강릉시 죽헌길85번길 14, 206호',
            'home.ov3More': '소개 및 안내 보기',
            'home.aiBadge': 'Gidael AI Research Institute',
            'home.aiTitle': '부설 AI 연구센터',
            'home.aiDesc': '현장 임상심리 전문가의 도메인 지식과 클라우드 기반 AI 기술을 결합해, 더 정확하고 접근성 높은 정신건강 관리 도구를 만듭니다.',
            'home.ai1Title': '심리평가 자동화 엔진',
            'home.ai1Desc': 'K-WAIS-IV, K-WISC-V, MMPI-2, 로샤 등 표준화 심리검사의 채점 검증, 지표 해석 초안 및 구조화된 임상 보고서 생성을 지원합니다.',
            'home.ai1Tag1': '자동 채점·검증',
            'home.ai1Tag2': '임상 보고서 자동화',
            'home.ai2Title': 'AI 상담 보조 워크스페이스',
            'home.ai2Desc': 'ACT(수용전념치료)·CFT(자비중심치료)·EMDR 등 근거 기반 치료 프로토콜에 맞춰 회기 기록 구조화와 치료적 통찰을 보조합니다.',
            'home.ai2Tag1': '임상 워크플로우 AI',
            'home.ai2Tag2': '근거 기반 치료',
            'home.ai3Title': '디지털 멘탈헬스 R&D',
            'home.ai3Desc': '개인정보 보호 중심(Privacy-by-Design) 클라우드 아키텍처를 기반으로 확장 가능한 정신건강 스크리닝 및 기관 연계 솔루션을 연구합니다.',
            'home.ai3Tag1': '클라우드 보안 설계',
            'home.ai3Tag2': '멘탈헬스 SaaS',
            'home.aiCta': 'AI 연구 프로젝트 자세히 보기',
            'home.aiContact': '연구·도입 문의',
            'home.storiesTitle': '이야기',
            'home.storiesDesc': '심리, 육아, 신앙에 대한 따뜻한 이야기를 나눕니다.',
            'home.storiesAll': '글 모두 보기',

            'svc.title': '상담 / 프로그램 · AI 연구',
            'svc.desc': '정확한 진단과 따뜻한 심리 치료, 그리고 부설 AI 연구센터의 디지털 멘탈헬스 R&D를 함께 제공합니다.',
            'svc.fAll': '전체',
            'svc.fAssess': '심리평가',
            'svc.fTherapy': '치료',
            'svc.fParent': '부모교육',
            'svc.fGrowth': '인격성장',
            'svc.fAi': 'AI 연구센터',
            'svc.more': '자세히 보기',
            'svc.ai1Title': 'AI 심리평가 자동화 엔진',
            'svc.ai1Meta': '부설 AI 연구센터 · R&D',
            'svc.ai1Desc': 'K-WAIS-IV, K-WISC-V, MMPI-2, 로샤 등 표준화 심리검사 데이터의 자동 채점 검증과 임상심리사 검수 기반 구조화 보고서 초안 생성을 연구·개발합니다.',
            'svc.ai1Tag1': '자동 채점·검증',
            'svc.ai1Tag2': '임상 보고서 파이프라인',
            'svc.ai1Tag3': '표준화 검사',
            'svc.ai2Title': '임상 AI 상담 보조 워크스페이스',
            'svc.ai2Meta': '부설 AI 연구센터 · Clinical Copilot',
            'svc.ai2Desc': 'ACT·CFT·EMDR 등 근거 기반 치료(EBP) 프로토콜에 맞춰 회기 노트 구조화, 사례 개념화 보조, 경과 추적 워크플로우를 구축합니다.',
            'svc.ai2Tag1': '사례 개념화 보조',
            'svc.ai2Tag2': 'ACT · CFT · EMDR',
            'svc.ai2Tag3': 'Privacy-by-Design',
            'svc.aiModalTitle': '기댈언덕 부설 AI 연구센터',
            'svc.aiModalSub': '임상심리 전문성과 클라우드 AI를 결합한 디지털 멘탈헬스 R&D',
            'svc.aiModalTag': 'AI Research Institute',
            'svc.aiModalH1': '핵심 연구 영역',
            'svc.aiModalL1': '<strong>표준화 심리평가 자동화</strong>: K-WAIS-IV, K-WISC-V, MMPI-2, Rorschach, SCT 등 검사 프로토콜의 정량 채점 검증 및 임상가 검수용 해석 초안 생성',
            'svc.aiModalL2': '<strong>근거 기반 AI 상담 보조</strong>: ACT·CFT·EMDR 세션 구조화 및 내담자 정서·인지 변화 종단 추적',
            'svc.aiModalL3': '<strong>보안 우선 클라우드 아키텍처</strong>: 민감한 심리·의료 데이터를 위한 암호화·비식별화 기반 확장형 SaaS 인프라',
            'svc.aiModalH2': '기술 스택 & 도메인',
            'svc.c1Title': '소아 / 청소년 심리평가',
            'svc.c1Meta': '심리평가, 약 2~3시간',
            'svc.c1Desc': '발달, 신경학적·인지적 자원, 기질 및 성격 파악을 통해 정확한 진단과 맞춤 양육 방향을 제공합니다. 치료적 진단뿐 아니라 자녀 이해를 위한 평가까지 함께 진행합니다.',
            'svc.c2Title': '학습 / 진로 심리평가',
            'svc.c2Meta': '학습·진로 평가',
            'svc.c2Desc': '능력, 흥미, 가치관, 학습 전략(메타인지·정서·동기)과 환경 요인을 통합적으로 분석하여 학생에게 가장 맞는 학습 방향과 진로 설정을 안내합니다.',
            'svc.c3Title': '성인 심리평가',
            'svc.c3Meta': '성인 심리평가, 약 2~3시간',
            'svc.c3Desc': '정확한 진단과 치료 방향 제공, 그리고 자신의 기질과 성격 특성 파악을 통해 일상의 대처 전략을 세우는 데 도움을 드립니다.',
            'svc.c4Title': '일반 심리치료 및 상담',
            'svc.c4Meta': '치료, 50분',
            'svc.c4Desc': '우울·불안·ADHD, 직장 및 대인관계 부적응 등 적응 문제에 대한 근거 기반 심리치료를 제공합니다. 온라인 / 오프라인 모두 가능합니다.',
            'svc.c5Title': 'EMDR 치료',
            'svc.c5Meta': '치료, 90분',
            'svc.c5Desc': '트라우마를 비롯한 다양한 심리적 문제를 집중적으로 치료합니다. 안구 운동 민감소실 재처리 기법을 통한 깊은 수준의 정서 처리 작업을 진행합니다.',
            'svc.c6Title': '우아바 · 우리 아이 바로 알기',
            'svc.c6Meta': '부모교육, 5회기 × 2시간',
            'svc.c6Desc': '‘잘’이 아닌 ‘편안한’ 양육을 목표로, 개인에게 맞는 실제적 양육 방법과 부모의 정체감을 다지는 5회기 프로그램입니다.',
            'svc.c6More': '회기별 내용',
            'svc.c7Title': '개별 맞춤 부모 교육',
            'svc.c7Meta': '개별 부모 상담',
            'svc.c7Desc': '우리 아이의 기질과 환경에 맞춘 양육 전략과 메타인지적 접근을 개별 상담으로 제공합니다. 자녀의 평가 결과에 기반한 구체적인 가이드가 제시됩니다.',
            'svc.c8Title': 'THIS IS ME! · 인격 성장',
            'svc.c8Meta': '성인 인격성장, 6회기 × 2시간',
            'svc.c8Desc': '나를 깊이 이해하고 있는 모습 그대로 수용하는 여정. 개인 프로그램과 집단 프로그램 두 형태로 운영되며, 자기이해와 건강한 정체감 형성에 초점을 둡니다.',
            'svc.c9Title': '부모교육 특강',
            'svc.c9Meta': '특강, 2시간',
            'svc.c9Desc': '소아~청소년 부모를 대상으로 하는 일반 부모교육 특강을 기관 및 단체 요청에 따라 진행합니다.',

            'about.title': '센터장 · 연구센터 소개',
            'about.lead': '조준성 대표 · 센터장',
            'about.c1Title': '자격 및 학력',
            'about.c1List': '<li>정신건강 임상심리사 1급 843호 (보건복지부)</li><li>MLST 학습전문가</li><li>강원대학교 일반대학원 임상/상담심리 석사</li>',
            'about.c2Title': '부설 AI 연구센터 R&D',
            'about.c2List': '<li>표준화 심리검사(K-WAIS-IV, K-WISC-V, MMPI-2, Rorschach) 자동 채점 및 보고서 생성 엔진 설계</li><li>근거 기반 심리치료(ACT, CFT, EMDR) 임상 워크플로우 AI 보조 도구 개발</li><li>개인정보 보호 중심(Privacy-by-Design) 클라우드 멘탈헬스 플랫폼 아키텍처 연구</li>',
            'about.c3Title': '주요 임상 이력',
            'about.c3List': '<li>현 강릉 율곡병원</li><li>현 강원 광역 아동학대 피해 병원 자문위원 및 심리평가</li><li>강릉 국군병원</li><li>서초/강동/춘천 허그맘 허그인</li><li>하남 마리 정신건강의학과</li><li>춘천 마음숲 정신건강의학과</li><li>목동 정신건강의학과</li><li>초록우산 아동보호 전문기관 심리평가</li>',
            'about.c4Title': '강의 및 사역',
            'about.c4List': '<li>기독교 대한 감리회 권사</li><li>청년부 특강 및 부부/부모교육 수십 회 출강</li><li>하만나 · 우아바 프로그램 리드</li><li>전국 교회·수련회 신앙 인격 성장 특강 다수</li>',
            'about.faithTitle': '신앙 & 사역',
            'about.faithDesc': '기독교적 관점에 기반한 개인 신앙 인격 성장과 건강한 공동체를 위한 교육입니다.',
            'about.p1Title': '하만나',
            'about.p1Sub': '하나님이 만드신 나 바로 알기',
            'about.p1Desc': '성경적 관점으로 나를 깊이 이해하고 신앙적·인격적으로 성장하는 5회기 프로그램입니다. 청소년, 청년, 부부, 부모 대상으로 유연하게 운영됩니다.',
            'about.p1Btn': '회기 내용 보기',
            'about.p2Title': '신앙 공동체 사역',
            'about.p2Sub': '수련회, 리더훈련, 공동체훈련',
            'about.p2Desc': '중/고/청년 수련회, 리더 및 교사 훈련, 공동체 훈련, 유아~청소년 부모교육 등을 지역 교회 현장에서 활발히 진행합니다.',
            'about.p2Btn': '사역 방식 보기',
            'about.histTitle': '특강 및 프로그램 이력',
            'about.histDesc': '전국 교회 · 교육기관 출강 기록',

            'contact.title': '오시는 길 & 문의',
            'contact.desc': '심리상담·평가 예약 및 AI 연구센터 협업·도입 문의를 편하게 남겨 주세요.',
            'contact.orgLabel': '기관명',
            'contact.orgValue': '기댈언덕 상담센터 & 부설 AI 연구센터',
            'contact.bizLabel': '대표 / 사업자번호',
            'contact.bizValue': '조준성 · 167-01-04247',
            'contact.addrLabel': '주소',
            'contact.addrValue': '강원특별자치도 강릉시 죽헌길85번길 14, 206호',
            'contact.phoneLabel': '전화번호',
            'contact.phoneValue': '010-2931-0939',
            'contact.emailLabel': '공식 이메일',
            'contact.kakaoLabel': '카카오 오픈톡',
            'contact.qrCaption': 'QR을 스캔하여 오픈톡으로 바로 연결'
        },
        en: {
            'nav.brand': 'Gidael Counseling & AI',
            'nav.home': 'Home',
            'nav.services': 'Services & AI',
            'nav.about': 'About',
            'nav.posts': 'Insights',
            'nav.contact': 'Contact',
            'nav.cta': 'Get in Touch',

            'footer.desc': 'Advancing mental health through evidence-based clinical psychology and responsible AI.',
            'footer.logo': 'Gidael Counseling Center & AI Research Institute',
            'footer.slogan': 'THIS IS ME! · Clinical Excellence Meets Mental Health AI',
            'footer.biz': 'Director & Founder: Junseong Jo · Business Reg. No.: 167-01-04247',
            'footer.address': 'Room 206, 14 Jukheon-gil 85beon-gil, Gangneung-si, Gangwon-do, Republic of Korea',
            'footer.phone': '+82-10-2931-0939',
            'footer.email': 'admin@gidael.co.kr',
            'footer.copy': '© 2026 Gidael Counseling Center & AI Research Institute',

            'home.heroTitle': 'It’s Okay, <span class="hero-word">You Are Enough</span> You Did Your Best',
            'home.heroSub': 'Gidael Counseling Center &amp; AI Research Institute.<br>Combining Level-1 Clinical Psychology practice with cloud-native Mental Health AI R&amp;D in Gangneung, Korea.',
            'home.heroCta1': 'Contact & Partnerships',
            'home.heroCta2': 'Explore Services & AI R&D',
            'home.ov1Title': 'Clinical Counseling & Assessment',
            'home.ov1Desc': 'Comprehensive psychological diagnostics, evidence-based psychotherapy (ACT, CFT, EMDR), and personal growth programs.',
            'home.ov1More': 'View Clinical Services',
            'home.ov2Title': 'AI Research Institute',
            'home.ov2Desc': 'Developing automated psychological assessment scoring engines and AI-assisted clinical workflow tools built by clinicians.',
            'home.ov2More': 'Explore AI R&D',
            'home.ov3Title': 'Leadership & Location',
            'home.ov3Desc': 'Junseong Jo · Level-1 Mental Health Clinical Psychologist<br>Room 206, 14 Jukheon-gil 85beon-gil, Gangneung-si',
            'home.ov3More': 'About & Directions',
            'home.aiBadge': 'Gidael AI Research Institute',
            'home.aiTitle': 'AI Research Institute',
            'home.aiDesc': 'We bridge frontline clinical psychology expertise with scalable cloud AI to build accurate, clinician-verified mental health software.',
            'home.ai1Title': 'Assessment Automation Engine',
            'home.ai1Desc': 'Automated scoring validation, psychometric index synthesis, and structured clinical report drafting for standardized batteries (K-WAIS-IV, K-WISC-V, MMPI-2, Rorschach).',
            'home.ai1Tag1': 'Automated Scoring',
            'home.ai1Tag2': 'Clinical Report Pipeline',
            'home.ai2Title': 'Clinical AI Copilot Workspace',
            'home.ai2Desc': 'Structured session documentation, case conceptualization support, and progress tracking aligned with ACT, CFT, and EMDR protocols.',
            'home.ai2Tag1': 'Clinical Workflow AI',
            'home.ai2Tag2': 'Evidence-Based Practice',
            'home.ai3Title': 'Digital Mental Health R&D',
            'home.ai3Desc': 'Privacy-by-design cloud infrastructure enabling scalable mental health screening, longitudinal analytics, and institutional SaaS deployment.',
            'home.ai3Tag1': 'Privacy-by-Design Cloud',
            'home.ai3Tag2': 'Mental Health SaaS',
            'home.aiCta': 'Explore AI Research Projects',
            'home.aiContact': 'Inquire About R&D',
            'home.storiesTitle': 'Clinical Insights',
            'home.storiesDesc': 'Psychoeducational articles on mental health, parenting, and resilience (published in Korean).',
            'home.storiesAll': 'View All Articles',

            'svc.title': 'Clinical Services & AI Research',
            'svc.desc': 'Evidence-based psychological assessment and therapy alongside digital mental health R&D at Gidael AI Research Institute.',
            'svc.fAll': 'All',
            'svc.fAssess': 'Assessment',
            'svc.fTherapy': 'Therapy',
            'svc.fParent': 'Parenting',
            'svc.fGrowth': 'Growth',
            'svc.fAi': 'AI Research',
            'svc.more': 'Learn More',
            'svc.ai1Title': 'AI Psychological Assessment Engine',
            'svc.ai1Meta': 'AI Research Institute · R&D',
            'svc.ai1Desc': 'Automated scoring verification and clinician-in-the-loop structured report generation for standardized tests including K-WAIS-IV, K-WISC-V, MMPI-2, and Rorschach.',
            'svc.ai1Tag1': 'Automated Scoring',
            'svc.ai1Tag2': 'Report Pipeline',
            'svc.ai1Tag3': 'Standardized Batteries',
            'svc.ai2Title': 'Clinical AI Counseling Copilot',
            'svc.ai2Meta': 'AI Research Institute · Clinical Copilot',
            'svc.ai2Desc': 'AI-assisted session structuring, case formulation, and outcome tracking tailored for ACT, CFT, and EMDR clinical workflows.',
            'svc.ai2Tag1': 'Case Formulation',
            'svc.ai2Tag2': 'ACT · CFT · EMDR',
            'svc.ai2Tag3': 'Privacy-by-Design',
            'svc.aiModalTitle': 'Gidael AI Research Institute',
            'svc.aiModalSub': 'Digital Mental Health R&D Combining Clinical Psychology & Cloud AI',
            'svc.aiModalTag': 'AI Research Institute',
            'svc.aiModalH1': 'Core Research Areas',
            'svc.aiModalL1': '<strong>Standardized Assessment Automation</strong>: Quantitative scoring validation and structured clinical report drafting for K-WAIS-IV, K-WISC-V, MMPI-2, Rorschach, and SCT.',
            'svc.aiModalL2': '<strong>Evidence-Based Clinical Copilot</strong>: Session structuring and longitudinal emotional/cognitive tracking for ACT, CFT, and EMDR.',
            'svc.aiModalL3': '<strong>Privacy-First Cloud Architecture</strong>: Encrypted, de-identified, scalable SaaS infrastructure built for sensitive psychological data.',
            'svc.aiModalH2': 'Tech Stack & Domains',
            'svc.c1Title': 'Child & Adolescent Assessment',
            'svc.c1Meta': 'Assessment, ~2–3 hrs',
            'svc.c1Desc': 'Evaluates developmental, neurocognitive, temperamental, and personality profiles to guide accurate diagnosis and tailored parenting strategies.',
            'svc.c2Title': 'Learning & Career Assessment',
            'svc.c2Meta': 'Academic & Career Evaluation',
            'svc.c2Desc': 'Integrates cognitive ability, interests, values, learning strategies (metacognition, emotion, motivation), and environment to map optimal academic paths.',
            'svc.c3Title': 'Adult Comprehensive Assessment',
            'svc.c3Meta': 'Adult Assessment, ~2–3 hrs',
            'svc.c3Desc': 'Provides accurate clinical diagnosis, treatment planning, and deep insight into temperament and personality for effective daily coping.',
            'svc.c4Title': 'Individual Psychotherapy & Counseling',
            'svc.c4Meta': 'Therapy, 50 min',
            'svc.c4Desc': 'Evidence-based psychotherapy for depression, anxiety, ADHD, workplace stress, and interpersonal challenges. Available online and in-person.',
            'svc.c5Title': 'EMDR Trauma Therapy',
            'svc.c5Meta': 'Therapy, 90 min',
            'svc.c5Desc': 'Intensive Eye Movement Desensitization and Reprocessing (EMDR) therapy for trauma resolution and deep emotional processing.',
            'svc.c6Title': 'Wooaba · Understanding Our Child',
            'svc.c6Meta': 'Parenting Program, 5 × 2 hrs',
            'svc.c6Desc': 'A 5-session practical parenting curriculum focused on comfortable, sustainable parenting tailored to each parent and child.',
            'svc.c6More': 'View Curriculum',
            'svc.c7Title': '1:1 Tailored Parent Coaching',
            'svc.c7Meta': 'Individual Parent Consultation',
            'svc.c7Desc': 'Personalized metacognitive parenting strategies grounded in your child’s temperament, environment, and assessment profile.',
            'svc.c8Title': 'THIS IS ME! · Personal Growth',
            'svc.c8Meta': 'Adult Growth, 6 × 2 hrs',
            'svc.c8Desc': 'A structured journey toward self-understanding, self-acceptance, and healthy identity formation in individual or group formats.',
            'svc.c9Title': 'Institutional Parenting Workshops',
            'svc.c9Meta': 'Lecture / Workshop, 2 hrs',
            'svc.c9Desc': 'Customized workshops and seminars on child and adolescent development for schools, organizations, and community groups.',

            'about.title': 'Leadership & Institute',
            'about.lead': 'Junseong Jo · Founder & Clinical Director',
            'about.c1Title': 'Credentials & Education',
            'about.c1List': '<li>Level-1 Mental Health Clinical Psychologist #843 (Ministry of Health and Welfare, Korea)</li><li>MLST Certified Learning Specialist</li><li>M.A. in Clinical & Counseling Psychology, Kangwon National University</li>',
            'about.c2Title': 'AI Research Institute R&D',
            'about.c2List': '<li>Architecting automated scoring & clinical report pipelines for K-WAIS-IV, K-WISC-V, MMPI-2, and Rorschach</li><li>Building AI-assisted clinical workflow tools for ACT, CFT, and EMDR practitioners</li><li>Researching privacy-by-design cloud infrastructure for scalable digital mental health SaaS</li>',
            'about.c3Title': 'Clinical Experience',
            'about.c3List': '<li>Gangneung Yulgok Hospital (Current)</li><li>Advisory Committee & Psychological Evaluator, Gangwon Regional Child Abuse Victim Support Hospital (Current)</li><li>Armed Forces Gangneung Hospital</li><li>Hugmom Hugin Psychological Center (Seocho / Gangdong / Chuncheon)</li><li>Hanam Mari Psychiatric Clinic</li><li>Chuncheon Maeumsoop Psychiatric Clinic</li><li>Mokdong Psychiatric Clinic</li><li>ChildFund Korea Child Protection Agency</li>',
            'about.c4Title': 'Lectures & Community',
            'about.c4List': '<li>Lay Minister, Korean Methodist Church</li><li>Dozens of invited seminars on youth, couples, and parenting</li><li>Creator & Lead Facilitator of Hamanna & Wooaba programs</li><li>Keynote speaker for nationwide retreats and faith-based character growth</li>',
            'about.faithTitle': 'Faith & Community',
            'about.faithDesc': 'Character growth and community education integrating clinical psychology with Christian values.',
            'about.p1Title': 'Hamanna',
            'about.p1Sub': 'Understanding Who God Made Me to Be',
            'about.p1Desc': 'A 5-session program exploring self-understanding and personal growth from a biblical and psychological perspective.',
            'about.p1Btn': 'View Sessions',
            'about.p2Title': 'Faith Community Ministry',
            'about.p2Sub': 'Retreats, Leadership & Community Training',
            'about.p2Desc': 'Active workshops for youth retreats, church leaders, teachers, and parents across local communities.',
            'about.p2Btn': 'View Format',
            'about.histTitle': 'Speaking & Program History',
            'about.histDesc': 'Invited lectures across churches & educational institutions',

            'contact.title': 'Contact & Location',
            'contact.desc': 'Reach out for clinical appointments, psychological assessments, or AI Research Institute partnerships.',
            'contact.orgLabel': 'Organization',
            'contact.orgValue': 'Gidael Counseling Center & AI Research Institute',
            'contact.bizLabel': 'Founder / Business Reg. No.',
            'contact.bizValue': 'Junseong Jo · 167-01-04247',
            'contact.addrLabel': 'Address',
            'contact.addrValue': 'Room 206, 14 Jukheon-gil 85beon-gil, Gangneung-si, Gangwon-do, Republic of Korea',
            'contact.phoneLabel': 'Phone',
            'contact.phoneValue': '+82-10-2931-0939',
            'contact.emailLabel': 'Official Email',
            'contact.kakaoLabel': 'Kakao OpenTalk',
            'contact.qrCaption': 'Scan QR to connect via Kakao OpenTalk'
        }
    };

    function detectInitialLang() {
        const params = new URLSearchParams(window.location.search);
        const q = params.get('lang');
        if (q === 'en' || q === 'ko') return q;
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'en' || saved === 'ko') return saved;
        } catch (_) {}
        return 'ko';
    }

    function applyLang(lang) {
        const dict = TRANSLATIONS[lang] || TRANSLATIONS.ko;
        document.documentElement.lang = lang;

        const page = document.body.dataset.page;
        if (page && PAGE_TITLES[page] && PAGE_TITLES[page][lang]) {
            document.title = PAGE_TITLES[page][lang];
        }

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (dict[key] !== undefined) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.dataset.i18nHtml;
            if (dict[key] !== undefined) el.innerHTML = dict[key];
        });

        document.querySelectorAll('[data-lang-opt]').forEach(opt => {
            opt.classList.toggle('is-active', opt.dataset.langOpt === lang);
        });

        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (_) {}
    }

    window.GidaelI18n = {
        init() {
            let currentLang = detectInitialLang();
            applyLang(currentLang);

            document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
                btn.addEventListener('click', () => {
                    currentLang = currentLang === 'ko' ? 'en' : 'ko';
                    applyLang(currentLang);
                });
            });
        }
    };
})();
