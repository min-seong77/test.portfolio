document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================
       1. Core Data Model
       ========================================== */
    const brandingQuotes = {
        confidence: {
            text: "트래픽을 30% 올리는 SEO 전략부터 15만 뷰를 찍는 숏폼 기획까지. 말뿐인 기획이 아닌 결과로 증명하는 올라운드 콘텐츠 마케터 김개똥입니다.",
            tag: "자신감 있는 스타일"
        },
        empathetic: {
            text: "사람들의 일상 속 사소한 고민에 귀 기울입니다. 타겟의 마음에 닿는 공감형 스토리텔링으로 브랜드와 고객의 거리를 한 뼘 더 좁히겠습니다.",
            tag: "따뜻한 공감 스타일"
        },
        professional: {
            text: "철저한 데이터 분석과 최신 트렌드 인사이팅에 기반합니다. 브랜드의 핵심 메시지를 가장 효과적인 포맷으로 전환해 내는 소셜 미디어 콘텐츠 스페셜리스트입니다.",
            tag: "데이터 전문 스타일"
        },
        storytelling: {
            text: "단순한 글이 아닌 '검색되는' 글을 고민했고, 단순한 영상이 아닌 '공유되는' 영상을 만들었습니다. 사람들의 바쁜 스크롤을 멈추게 하는 브랜딩 이야기를 씁니다.",
            tag: "스토리텔링 스타일"
        },
        questioning: {
            text: "아무리 훌륭한 브랜드라도 타겟이 보지 않는다면 의미가 있을까요? 고객이 먼저 찾아오고 자발적으로 공유하게 만드는 콘텐츠의 정답을 제가 보여드리겠습니다.",
            tag: "질문형 스타일"
        }
    };

    const jdRequirements = [
        { id: 1, text: "📱 온드 채널 콘텐츠 기획 및 운영", matchText: "스타트업 C 블로그 개편 프로젝트(오가닉 트래픽 30% 증대)와 교내 매거진 동아리 심층 인터뷰 기사 발행 프로젝트에서 검증된 역량입니다." },
        { id: 2, text: "🎭 브랜드 페르소나 설정 및 운영", matchText: "비건 화장품 가상 브랜드 '그린무드' SNS 채널 운영 프로젝트에서 '환경에 진심인 20대 에코 인플루언서' 페르소나를 성공적으로 정립해 본 역량입니다." },
        { id: 3, text: "🤝 SNS 팬덤(Fan-base) 구축 및 소통", matchText: "에이전시 M의 F&B 브랜드 릴스 캠페인(조회수 15만) 및 그린무드 인스타그램의 양방향 스토리/댓글 인터랙션을 통해 검증되었습니다." },
        { id: 4, text: "📊 데이터 기반 분석 및 SEO 최적화", matchText: "스타트업 C의 구글/네이버 검색 키워드 분석(SEO) 및 에이전시 M의 SNS 인게이지먼트 월간 리포트 분석 경험에서 입증되었습니다." },
        { id: 5, text: "🎨 디자인 툴 핸들링 (Figma/PSD)", matchText: "그린무드 인스타그램 카드뉴스 제작, 성수동 팝업스토어 피그마 스토리보드 기획 및 교내 매거진 레이아웃 편집 과정에서 입증되었습니다." },
        { id: 6, text: "🎥 숏폼 영상 기획 & 편집 (Reels)", matchText: "에이전시 M F&B 인스타그램 릴스 바이럴(15만 뷰)과 연합 마케팅 동아리 팝업스토어 홍보용 B급 숏폼 영상 제작(동아리 1위)을 통해 직접 검증된 영상 편집 역량입니다." },
        { id: 7, text: "🤖 AI 툴 활용 콘텐츠 효율화", matchText: "스타트업 C 블로그 기획 시 ChatGPT를 활용한 카피라이팅 브레인스토밍 및 디자인 이미지 생성 AI 툴 도입을 통해 업무 생산성을 증명했습니다." },
        { id: 8, text: "🔄 타 부서 협업 및 프로젝트 리딩", matchText: "연합 마케팅 동아리 '마인드맵' 크리에이티브 팀장으로서 5명의 다학제 팀을 이끌어 1위를 수상하고 프로젝트 매니징을 완수한 협업 리더십입니다." }
    ];

    const projects = [
        {
            id: 1,
            title: "스타트업 C : 자사 블로그 콘텐츠 개편 및 오가닉 트래픽 30% 증대 프로젝트",
            image: "image/1. 스타트업 C - 자사 블로그 콘텐츠 개편 및 오가닉 트래픽 30_ 증대 프로젝트.jpg",
            tags: ["온드 미디어", "SEO 글쓰기", "데이터 분석"],
            desc: "2030 직장인 타겟 페르소나 설정 및 구글/네이버 키워드 기반 SEO 최적화 콘텐츠 정기 발행으로 전 분기 대비 블로그 오가닉 트래픽 30% 증가를 달성했습니다.",
            metric: "오가닉 트래픽 30% 증대",
            jd_matches: [1, 4, 7],
            background: "스타트업 C에서 콘텐츠 에디터 인턴으로 근무하며 잠재 고객 유입을 위한 자체 채널(Owned Media)인 블로그 활성화를 전담했습니다. 기존의 단발성 소식성 포스팅 구조에서 탈피하여 명확한 타겟 맞춤형 콘텐츠 시리즈를 구축해야 하는 상황이었습니다.",
            role: "2030 직장인 타겟 페르소나를 구체적으로 수립하고, 그들의 실생활 고민을 해결하는 '오피스 라이프 팁' 시리즈를 기획하여 주 2회 발행을 독점적으로 담당했습니다.",
            action: "단순히 글을 쓰는 것에 그치지 않고, 실제 사용자가 유입될 수 있도록 네이버 및 구글 키워드 도구를 활용해 검색량과 경쟁도를 데이터로 분석했습니다. 이를 기반으로 한 SEO 최적화 가이드라인에 맞춰 제목과 단락을 정밀하게 다듬어 발행했으며, ChatGPT를 활용해 다양한 카피 라이팅 톤앤매너 시안을 빠르게 추출하여 기획 속도를 단축했습니다.",
            result: "전 분기 대비 블로그 오가닉 트래픽 30% 증대라는 성과를 냈으며, 주요 타겟 키워드가 검색 포털 상위에 안정적으로 노출되는 효과를 거두었습니다.",
            learning: "글을 매력적으로 쓰는 역량뿐만 아니라, 고객의 검색 데이터를 수치화하여 이를 노출 전략에 결합하는 '데이터 기반의 콘텐츠 설계 능력'을 확실하게 습득했습니다."
        },
        {
            id: 2,
            title: "에이전시 M : 주요 F&B 브랜드 인스타그램 릴스 바이럴 캠페인",
            image: "image/2. 에이전시 M - 주요 F&B 브랜드 인스타그램 릴스 바이럴 캠페인.jpg",
            tags: ["소셜 마케팅", "숏폼 영상", "트렌드 캐치"],
            desc: "최신 SNS 릴스 챌린지 및 밈을 브랜드 제품 특성과 융합하고, 3초 훅 중심의 숏폼 영상(콘티, 촬영 보조, 컷 편집) 기획을 통해 15만 조회수를 이끌어냈습니다.",
            metric: "오가닉 조회수 15만 회",
            jd_matches: [3, 6],
            background: "에이전시 M 소셜 미디어 마케터 인턴 재직 당시, 주요 F&B 클라이언트의 신제품 출시 시점에 맞춰 인스타그램 숏폼(릴스) 바이럴을 진행하여 인지도를 단기간 내에 증대하는 미션을 부여받았습니다.",
            role: "신제품 마케팅 숏폼 캠페인의 기획단에 참여하여 숏폼 아이디어를 도출하고 콘티 작성, 촬영 보조 및 프리미어 프로를 통한 직접적인 영상 컷 편집을 수행했습니다.",
            action: "릴스 스크롤을 멈추게 하는 '초반 3초'의 후킹 기법에 주목했습니다. 당시 틱톡과 릴스에서 유행하는 챌린지 밈(Meme) 요소를 선별하여, 이를 브랜드 신제품의 소구점(맛, 비주얼)과 이질감 없이 융합하는 숏폼 기획을 실행하고 직접 CapCut과 Premiere Pro로 빠른 템포의 영상물로 편집해 냈습니다.",
            result: "자체 기획하고 편집한 인스타그램 릴스 영상이 오가닉 조회수 15만 회를 돌파했으며, 해당 기간 공식 인스타그램 월간 팔로워가 10% 증가하는 바이럴 성공을 이끌어냈습니다.",
            learning: "브랜드가 가진 일관된 톤앤매너를 지켜내면서도 대중이 흥미를 느끼고 자발적으로 공유하는 '밈 마케팅'의 성공 법칙을 배웠으며, 숏폼 영상 제작 전반의 하드 스킬을 단련했습니다."
        },
        {
            id: 3,
            title: "연합 마케팅 동아리 '마인드맵' : 뷰티 브랜드 팝업스토어 바이럴 영상 기획",
            image: "image/3. 연합 마케팅 동아리 _마인드맵_ - 뷰티 브랜드 팝업스토어 바이럴 영상 기획.jpg",
            tags: ["프로젝트 리딩", "비주얼 크리에이팅", "Z세대 타겟"],
            desc: "크리에이티브 팀장으로서 5명의 다학제 팀을 리딩하며, Z세대 타겟 성수동 팝업스토어 홍보 목적 B급 페이크 다큐 숏폼 콘텐츠를 총괄 디렉팅하여 1위를 거두었습니다.",
            metric: "연계 프로젝트 1위 수상",
            jd_matches: [5, 6, 8],
            background: "마케팅 연합동아리 '마인드맵' 크리에이티브 팀장으로서 뷰티 기업과의 실무 연계 프로젝트에 참여했습니다. 미션은 성수동에서 개최되는 신규 라인 팝업스토어를 Z세대에게 널리 바이럴하는 홍보 영상을 제작하는 것이었습니다.",
            role: "크리에이티브 팀(기획자, 디자이너, 영상 편집자 등 5명)의 리더 및 PM으로서 전체적인 프로젝트 일정 조율, 기획안 수립 및 최종 영상 연출과 디렉팅을 총괄했습니다.",
            action: "Z세대의 피로감을 줄이기 위해 뻔한 홍보 스타일을 버리고, B급 감성을 자극하는 페이크 다큐멘터리 방식의 스토리라인을 설계했습니다. 팀원 각자의 장점을 극대화하는 역할 분배를 시도했고, 피그마(Figma)를 통해 기획 뼈대(스토리보드)를 구성해 유관 부서들과 활발하게 의견을 나눴습니다.",
            result: "최종 제작된 영상 콘텐츠는 높은 창의성과 SNS 바이럴 적합도를 인정받아 기업 실무진들로부터 극찬을 받았고, 동아리 내 프로젝트 발표에서 최종 1위를 거두었습니다.",
            learning: "기획이 단순히 기획서에 머무르지 않고 영상이라는 완성도 높은 비주얼 산출물로 발현되기까지 필요한 PM으로서의 리더십, 유관 직군과의 전략적 소통 방식을 철저히 훈련했습니다."
        },
        {
            id: 4,
            title: "연합 마케팅 동아리 '마인드맵' : 가상 비건 브랜드 '그린무드' SNS 채널 운영",
            image: "image/4. 연합 마케팅 동아리 _마인드맵_.jpg",
            tags: ["브랜드 페르소나", "팬덤 빌딩", "인스타그램 운영"],
            desc: "'환경에 진심인 20대 에코 인플루언서' 페르소나 정립 하에 3개월간 인스타그램 계정을 운영하며, 스토리/댓글 롤플레잉 방식 인터랙션으로 소통 반응률을 극대화했습니다.",
            metric: "양방향 인터랙션 극대화",
            jd_matches: [2, 3, 5],
            background: "단순 기획에 머물지 않고 실제 브랜드의 SNS 채널이 굴러가는 전 사이클을 직접 운영하기 위해, 가상의 비건 뷰티 브랜드 '그린무드(Green Mood)'를 동아리 내에서 기획하고 3개월간 인스타그램 채널 운영을 총괄했습니다.",
            role: "그린무드의 마케터 및 디자이너 역할을 수행하며, 브랜드 정체성을 시각적으로 구현하고 인스타그램 콘텐츠의 정기 기획/디자인/발행을 담당했습니다.",
            action: "Z세대가 진심으로 소통하고 싶어 할 만한 '환경에 진심인 20대 에코 인플루언서'라는 명확한 가상 페르소나를 정립했습니다. 피그마(Figma)를 활용해 톤다운된 그린/웜베이지 기반의 카드뉴스 피드를 기획 제작하였으며, 일방적 상품 홍보 대신 피드에서는 유용한 친환경 지식을, 인스타 스토리와 댓글 영역에서는 에코 페르소나와 직접 대화하는 롤플레잉 형식의 양방향 인터랙션을 전개했습니다.",
            result: "일방 통행형 게시물 대비 스토리와 댓글을 통한 타겟들의 자연스러운 참여와 소통 유발로 인게이지먼트 수치를 폭발적으로 극대화하며 충성 고객 팬 빌딩 효과를 검증했습니다.",
            learning: "소셜 마케팅의 본질은 일방향 광고 송출이 아닌 끈끈한 '양방향 관계 맺기(Relation)'에 있으며, 세밀한 텍스트 한 줄, 이모지 하나에서도 브랜드 페르소나의 일관성이 얼마나 강력한 팬덤을 만드는지 깨달았습니다."
        },
        {
            id: 5,
            title: "교내 매거진 동아리 '단국에디터스' : 졸업생 및 창업 동아리 심층 인터뷰 기사 발행",
            image: "image/5. 교내 매กᅥ진 동아리 _단국에디터스_ .jpg",
            tags: ["인터뷰 에디팅", "스토리텔링", "레이아웃 편집"],
            desc: "교내 매거진 에디터로서 창업 대표/졸업생들을 섭외하고 깊이 있는 사전조사 기반의 기사 기획 및 레이아웃 텍스트 에디팅으로 교내외 배포를 완수했습니다.",
            metric: "독자 인사이트 평점 1위",
            jd_matches: [1, 5, 8],
            background: "교내 매거진 동아리 단국에디터스에서 학내 구성원들에게 긍정적인 인사이트와 영감을 줄 수 있는 온드 미디어 콘텐츠 활성화 프로젝트를 주도했습니다.",
            role: "인터뷰 프로젝트의 에디터 겸 총괄 기획자로서 인터뷰이 발굴, 섭외, 질문 설계, 직접 인터뷰 진행 및 레이아웃 편집을 완료했습니다.",
            action: "창업 성공 대표들과 우수 졸업생들을 집중 조망했습니다. 대화 상대에 대한 심층 사전 자료 수집을 거쳐 '정답이 뻔하지 않은 꼬리 질문'들을 설계해 차별화된 깊이의 텍스트를 추출했습니다. 대화 내용을 독자들이 읽기 쉬운 세련된 어조의 인터뷰 아티클로 에디팅했으며, 텍스트와 어우러지는 레이아웃 및 디자인 요소를 포토샵을 활용해 감각적으로 배치했습니다.",
            result: "발행된 인터뷰 시리즈는 매거진 내에서 독자 평점 최고점을 얻으며 교내외에 성공적으로 배포되었고, 매거진 온드 미디어 활성화에 견인차 역할을 하였습니다.",
            learning: "인터뷰 대상자의 고유 강점을 끌어내는 경청 및 질문 설계력, 그리고 긴 호흡의 줄글 기사를 시각적 균형감에 맞춰 배치하는 고밀도 에디팅 디테일 감각을 얻었습니다."
        }
    ];

    const workExperiences = [
        {
            company: "[스타트업 C]",
            role: "콘텐츠 에디터 인턴 (실무 경력)",
            period: "2025.07 ~ 2025.12 (6개월)",
            bulletPoints: [
                "2030 직장인 타겟 페르소나 기반 '오피스 라이프 팁' 시리즈 기획 및 주 2회 발행 전담",
                "구글/네이버 키워드 도구를 활용한 데이터 기반 SEO(검색엔진최적화) 가이드라인 적용",
                "구독 전환 유도를 위한 인바운드 콘텐츠 설계 및 뉴스레터 발행 보조"
            ],
            result: "전 분기 대비 블로그 오가닉 트래픽 30% 증대 및 주요 키워드 상위 노출 기여"
        },
        {
            company: "[에이전시 M]",
            role: "소셜 미디어 마케터 인턴 (실무 경력)",
            period: "2024.12 ~ 2025.02 (3개월)",
            bulletPoints: [
                "F&B 브랜드 공식 인스타그램 릴스 및 카드뉴스 비주얼 콘텐츠 기획/제작",
                "최신 틱톡/릴스 밈 및 챌린지를 적용한 숏폼 콘텐츠 기획안 작성 및 촬영 보조",
                "경쟁사 SNS 모니터링 및 월간 소셜 인게이지먼트 성과 리포팅 작성"
            ],
            result: "기획/제작 참여 릴스 영상 오가닉 조회수 15만 회 달성 및 월간 계정 팔로워 10% 증가"
        }
    ];

    const skillsData = [
        {
            category: "✍️ 기획 및 카피라이팅 (Planning & Editorial)",
            tags: ["콘텐츠 기획", "카피라이팅", "에디토리얼 스토리텔링", "SEO 검색량 분석", "인터뷰 질문 설계"]
        },
        {
            category: "🎨 비주얼 & 영상 디자인 (Visual & Video Editing)",
            tags: ["Figma (기획서 & 카드뉴스)", "Adobe Photoshop", "Adobe Premiere Pro (숏폼 편집)", "CapCut (영상 트렌드 컷팅)"]
        },
        {
            category: "📱 SNS 채널 운영 (Social Media Management)",
            tags: ["Instagram (Reels / Stories)", "네이버 블로그 (오가닉 셋업)", "YouTube & 브런치", "팬덤 인게이지먼트 인터랙션"]
        },
        {
            category: "🤖 AI 도구 & 생산성 (AI Tools & Productivity)",
            tags: ["ChatGPT / Claude (아이디어 & 카피 다변화)", "Midjourney (이미지 시각 레퍼런스)", "Notion", "Slack"]
        }
    ];

    /* ==========================================
       2. Safe DOM Injection Helpers
       ========================================== */
    const clearElement = (el) => {
        el.textContent = '';
        // Safer than innerHTML = '' according to secure guidelines
    };

    /* ==========================================
       3. Initialize Persona Switcher
       ========================================== */
    const initPersonaSwitcher = () => {
        const container = document.getElementById('persona-btn-container');
        const quoteTextEl = document.getElementById('persona-quote-text');
        const styleTagEl = document.getElementById('persona-style-tag');

        if (!container || !quoteTextEl || !styleTagEl) return;

        let activeKey = 'confidence';

        // Set default display
        quoteTextEl.textContent = brandingQuotes[activeKey].text;
        styleTagEl.textContent = brandingQuotes[activeKey].tag;

        Object.keys(brandingQuotes).forEach((key) => {
            const btn = document.createElement('button');
            btn.classList.add('btn-persona');
            btn.textContent = key.charAt(0).toUpperCase() + key.slice(1);
            if (key === activeKey) btn.classList.add('active');

            btn.addEventListener('click', () => {
                // Remove active class from previous active button
                container.querySelectorAll('.btn-persona').forEach(b => b.classList.remove('active'));
                
                // Set active class
                btn.classList.add('active');
                
                // Show quote
                quoteTextEl.textContent = brandingQuotes[key].text;
                styleTagEl.textContent = brandingQuotes[key].tag;
            });

            container.appendChild(btn);
        });
    };

    /* ==========================================
       4. Initialize JD Matching Module
       ========================================== */
    const initJDMatching = () => {
        const chipContainer = document.getElementById('jd-chips-container');
        const infoText = document.getElementById('jd-match-status-text');

        if (!chipContainer || !infoText) return;

        jdRequirements.forEach((req) => {
            const chip = document.createElement('button');
            chip.classList.add('jd-chip');
            chip.textContent = req.text;
            chip.setAttribute('data-id', req.id);

            chip.addEventListener('click', () => {
                const isActive = chip.classList.contains('active');
                
                // Reset all chips
                chipContainer.querySelectorAll('.jd-chip').forEach(c => c.classList.remove('active'));

                if (!isActive) {
                    chip.classList.add('active');
                    infoText.textContent = req.matchText;
                    highlightProjects(req.id);
                } else {
                    // Toggle off
                    infoText.textContent = "요구사항 칩을 클릭하여 매칭된 프로젝트를 확인하세요.";
                    resetProjectHighlights();
                }
            });

            chipContainer.appendChild(chip);
        });
    };

    const highlightProjects = (jdId) => {
        const grid = document.getElementById('projects-grid');
        if (!grid) return;

        const cards = grid.querySelectorAll('.project-card');
        
        cards.forEach((card) => {
            const cardIdStr = card.getAttribute('data-id');
            const cardId = parseInt(cardIdStr, 10);
            const projectObj = projects.find(p => p.id === cardId);

            if (projectObj && projectObj.jd_matches.includes(jdId)) {
                card.classList.remove('dimmed');
                card.classList.add('highlighted');
            } else {
                card.classList.remove('highlighted');
                card.classList.add('dimmed');
            }
        });
    };

    const resetProjectHighlights = () => {
        const grid = document.getElementById('projects-grid');
        if (!grid) return;

        const cards = grid.querySelectorAll('.project-card');
        cards.forEach((card) => {
            card.classList.remove('highlighted');
            card.classList.remove('dimmed');
        });
    };

    /* ==========================================
       5. Initialize Projects Portfolio Grid
       ========================================== */
    const initProjects = () => {
        const grid = document.getElementById('projects-grid');
        if (!grid) return;

        clearElement(grid);

        projects.forEach((proj) => {
            const card = document.createElement('div');
            card.classList.add('project-card');
            card.setAttribute('data-id', proj.id);
            card.setAttribute('id', `project-card-${proj.id}`);

            // Image
            const imgWrapper = document.createElement('div');
            imgWrapper.classList.add('project-img-wrapper');
            const img = document.createElement('img');
            img.setAttribute('src', proj.image);
            img.setAttribute('alt', proj.title);
            imgWrapper.appendChild(img);
            card.appendChild(imgWrapper);

            // Body
            const body = document.createElement('div');
            body.classList.add('project-card-body');

            const tagSpan = document.createElement('span');
            tagSpan.classList.add('project-tag');
            tagSpan.textContent = proj.tags[0];
            body.appendChild(tagSpan);

            const title = document.createElement('h3');
            title.classList.add('project-title');
            title.textContent = proj.title;
            body.appendChild(title);

            const desc = document.createElement('p');
            desc.classList.add('project-desc');
            desc.textContent = proj.desc;
            body.appendChild(desc);

            // Meta
            const meta = document.createElement('div');
            meta.classList.add('project-meta');

            const metric = document.createElement('span');
            metric.classList.add('project-metric');
            metric.textContent = proj.metric;
            meta.appendChild(metric);

            const arrow = document.createElement('span');
            arrow.classList.add('project-arrow');
            arrow.textContent = "자세히 보기 →";
            meta.appendChild(arrow);

            body.appendChild(meta);
            card.appendChild(body);

            // Card click listener
            card.addEventListener('click', () => {
                openProjectModal(proj);
            });

            grid.appendChild(card);
        });
    };

    /* ==========================================
       6. Project Detailed Modal Renderer
       ========================================== */
    const openProjectModal = (proj) => {
        const modal = document.getElementById('project-detail-modal');
        const container = document.getElementById('modal-inner-content');

        if (!modal || !container) return;

        // Clear existing modal contents safely
        clearElement(container);

        // Header block
        const headerSec = document.createElement('div');
        headerSec.classList.add('modal-header-section');

        const tag = document.createElement('span');
        tag.classList.add('project-tag');
        tag.textContent = proj.tags.join(' / ');
        headerSec.appendChild(tag);

        const title = document.createElement('h3');
        title.classList.add('modal-project-title');
        title.textContent = proj.title;
        headerSec.appendChild(title);
        container.appendChild(headerSec);

        // Image block
        const imgContainer = document.createElement('div');
        imgContainer.classList.add('modal-img-container');
        const img = document.createElement('img');
        img.setAttribute('src', proj.image);
        img.setAttribute('alt', proj.title);
        imgContainer.appendChild(img);
        container.appendChild(imgContainer);

        // Body block
        const bodySec = document.createElement('div');
        bodySec.classList.add('modal-body-section');

        // Background
        const bgBlock = createModalDetailBlock("🎬 진행 배경 및 역할", proj.background);
        bodySec.appendChild(bgBlock);

        // My Role
        const roleBlock = createModalDetailBlock("👤 담당 역할", proj.role);
        bodySec.appendChild(roleBlock);

        // Actions Taken
        const actionBlock = createModalDetailBlock("⚙️ 구체적 실행 및 해결 행동", proj.action);
        bodySec.appendChild(actionBlock);

        // Results
        const resultBlock = createModalResultBlock("🏆 성과 및 결과", proj.result);
        bodySec.appendChild(resultBlock);

        // Learnings
        const learningBlock = createModalDetailBlock("🌱 배운 점과 느낀 점", proj.learning);
        bodySec.appendChild(learningBlock);

        container.appendChild(bodySec);

        // Open modal
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // prevent background scrolling
    };

    const createModalDetailBlock = (titleText, contentText) => {
        const block = document.createElement('div');
        block.classList.add('modal-section-block');
        
        const h4 = document.createElement('h4');
        h4.textContent = titleText;
        block.appendChild(h4);

        const p = document.createElement('p');
        p.textContent = contentText;
        block.appendChild(p);

        return block;
    };

    const createModalResultBlock = (titleText, contentText) => {
        const block = document.createElement('div');
        block.classList.add('modal-section-block');

        const h4 = document.createElement('h4');
        h4.textContent = titleText;
        block.appendChild(h4);

        const resBox = document.createElement('div');
        resBox.classList.add('highlight-result-box');
        const p = document.createElement('p');
        p.textContent = contentText;
        resBox.appendChild(p);
        block.appendChild(resBox);

        return block;
    };

    const closeProjectModal = () => {
        const modal = document.getElementById('project-detail-modal');
        if (!modal) return;

        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // restore scrolling
    };

    // Bind Close events
    const closeBtn = document.getElementById('modal-close-btn');
    const backdropBtn = document.getElementById('modal-backdrop-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
    if (backdropBtn) backdropBtn.addEventListener('click', closeProjectModal);

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
        }
    });

    /* ==========================================
       7. Initialize Experience Timeline
       ========================================== */
    const initExperience = () => {
        const container = document.getElementById('timeline-container');
        if (!container) return;

        clearElement(container);

        workExperiences.forEach((exp) => {
            const item = document.createElement('div');
            item.classList.add('timeline-item');

            const dot = document.createElement('div');
            dot.classList.add('timeline-dot');
            item.appendChild(dot);

            const content = document.createElement('div');
            content.classList.add('timeline-content');

            // Timeline Header
            const header = document.createElement('div');
            header.classList.add('timeline-header');
            
            const company = document.createElement('h3');
            company.classList.add('company-title');
            company.textContent = exp.company;
            header.appendChild(company);

            const period = document.createElement('span');
            period.classList.add('work-period');
            period.textContent = exp.period;
            header.appendChild(period);
            content.appendChild(header);

            // Role Tag
            const role = document.createElement('span');
            role.classList.add('role-tag');
            role.textContent = exp.role;
            content.appendChild(role);

            // Bullet list of tasks
            const list = document.createElement('ul');
            list.classList.add('timeline-list');
            exp.bulletPoints.forEach((point) => {
                const li = document.createElement('li');
                li.textContent = point;
                list.appendChild(li);
            });
            content.appendChild(list);

            // Highlighted result
            const result = document.createElement('p');
            result.classList.add('timeline-result');
            result.textContent = `🎯 핵심 성과: ${exp.result}`;
            content.appendChild(result);

            item.appendChild(content);
            container.appendChild(item);
        });
    };

    /* ==========================================
       8. Initialize Skills Tags
       ========================================== */
    const initSkills = () => {
        const container = document.getElementById('skills-container');
        if (!container) return;

        clearElement(container);

        skillsData.forEach((cat) => {
            const group = document.createElement('div');
            group.classList.add('skill-category');

            const name = document.createElement('h3');
            name.classList.add('category-name');
            name.textContent = cat.category;
            group.appendChild(name);

            const tagsContainer = document.createElement('div');
            tagsContainer.classList.add('skills-list-tags');

            cat.tags.forEach((tagText) => {
                const tag = document.createElement('span');
                tag.classList.add('skill-tag');
                tag.textContent = tagText;
                tagsContainer.appendChild(tag);
            });

            group.appendChild(tagsContainer);
            container.appendChild(group);
        });
    };

    /* ==========================================
       9. Scroll Styling Triggers (Sticky Nav effect)
       ========================================== */
    const handleScroll = () => {
        const header = document.getElementById('header-nav');
        if (!header) return;

        if (window.scrollY > 20) {
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
            header.style.backgroundColor = 'rgba(249, 249, 251, 0.95)';
        } else {
            header.style.boxShadow = 'none';
            header.style.backgroundColor = 'rgba(249, 249, 251, 0.85)';
        }
    };

    window.addEventListener('scroll', handleScroll);

    /* ==========================================
       10. Trigger App Initialization
       ========================================== */
    initPersonaSwitcher();
    initJDMatching();
    initProjects();
    initExperience();
    initSkills();
});
