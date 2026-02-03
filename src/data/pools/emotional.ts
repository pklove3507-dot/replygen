import { PoolSet } from "./types";

export const EMOTIONAL_POOL: PoolSet = {
    A: {
        KO: [
            "고객님, 안녕하세요! 소중한 연락주셔서 진심으로 감사드립니다.",
            "안녕하세요, 고객님! 오늘 하루도 평안하시길 바랍니다.",
            "소중한 고객님, 찾아주셔서 감사합니다. ReplyGen입니다.",
            "반갑습니다, 고객님! 고객님의 이야기에 귀 기울이겠습니다.",
            "안녕하세요! 언제나 고객님을 먼저 생각하는 담당자입니다.",
            "고객님, 안녕하세요. 믿고 연락해 주셔서 감사합니다.",
            "안녕하세요, 고객님! 기분 좋은 하루 보내고 계신가요?",
            "고객님, 반갑습니다. 꼼꼼하게 도와드리겠습니다.",
            "안녕하세요! 고객님의 쇼핑 파트너입니다.",
            "소중한 시간 내어 문의해 주셔서 감사합니다. 안녕하세요!"
        ],
        EN: [
            "Hello, wonderful customer! Thank you for contacting us.",
            "Warmest greetings! We hope you are having a lovely day.",
            "Hello! We truly appreciate you reaching out.",
            "Hi there! Thank you for being such a valued customer.",
            "Greetings! We are here to help with whatever you need.",
            "Hello! It is a pleasure to assist you today.",
            "Hi! Thank you for your trust in our service.",
            "Welcome! We are listening carefully to your needs.",
            "Hello, dear customer. Thank you for choosing us.",
            "Hi! We are happy to help you."
        ]
    },
    B: { // Empathy (Detailed, Warm, Sincere)
        default: {
            KO: ["마음이 상하셨을 텐데 진심으로 죄송합니다.", "답답하셨을 상황이라 더욱 죄송한 마음입니다."],
            EN: ["Truly sorry for the distress.", "We understand your frustration completely."]
        },
        delay: {
            KO: [
                "오래 기다리게 해드려 마음이 무겁습니다. 정말 죄송합니다.",
                "상품을 애타게 기다리셨을 텐데, 지연 소식을 전하게 되어 송구합니다.",
                "약속된 시간에 도착하지 못해 불편을 드려 진심으로 죄송합니다.",
                "배송 지연으로 고객님의 소중한 계획에 차질이 생기셨을까 염려됩니다.",
                "하루라도 빨리 받아보시고 싶으셨을 텐데 기대에 못 미쳐 죄송합니다.",
                "믿고 주문해 주셨는데 배송 문제로 실망을 드려 고개 숙여 사과드립니다.",
                "기다림이 길어지게 하여 대단히 죄송하며, 너른 양해를 부탁드립니다.",
                "설레는 마음으로 기다리셨을 텐데, 늦어져서 정말 면목이 없습니다.",
                "배송 흐름이 원활하지 못해 답답하셨죠? 깊이 사과드립니다.",
                "고객님의 소중한 시간을 뺏게 되어 너무나 죄송한 마음뿐입니다."
            ],
            EN: [
                "We are heartbroken to keep you waiting longer than promised.",
                "We sincerely apologize for the delay and any disruption to your plans.",
                "It weighs heavily on us that we couldn't deliver on time.",
                "We know how much you were looking forward to this, and we are sorry."
            ]
        },
        refund_req: {
            KO: [
                "상품이 고객님의 기대에 미치지 못했다니 아쉽고 죄송한 마음입니다.",
                "받아보시고 실망하셨을 고객님을 생각하니 제 마음도 무겁습니다.",
                "만족스러운 경험을 드리지 못해 진심으로 사과드립니다.",
                "믿고 구매해 주셨는데 아쉬움을 드려 너무나 죄송합니다.",
                "불편을 드려 죄송하며, 너른 마음으로 양해해 주시면 감사하겠습니다.",
                "혹시라도 상품에 부족함이 있었는지 꼼꼼히 살피지 못해 죄송합니다.",
                "반품하시게 되어 아쉽지만, 고객님의 결정을 전적으로 존중합니다.",
                "기대에 부응하지 못하고 번거로움을 드려 죄송한 마음입니다.",
                "소중한 시간을 내어 반품 요청을 하게 해드려 송구합니다.",
                "이번엔 아쉽지만 다음엔 꼭 만족을 드리고 싶습니다. 죄송합니다."
            ],
            EN: [
                "We are truly sorry the item didn't sparkle for you.",
                "It breaks our heart that you weren't satisfied with the purchase.",
                "We deeply regret not meeting your expectations this time.",
                "We apologize for the disappointment caused and respect your decision."
            ]
        }
    },
    C: { // Action (Detailed, Warm, "Checking Personally")
        default: {
            KO: ["제가 직접 담당 부서에 확인 요청을 넣어두었습니다.", "가능한 가장 빠른 방법으로 조치하도록 하겠습니다."],
            EN: ["Flagged for review.", "Processing priority."]
        },
        delay: {
            KO: [
                "택배사 지점장님께 직접 연락하여 배송 독촉을 해두었습니다.",
                "물류 허브에서 멈춰있는지 확인 후 이동 요청을 넣었습니다.",
                "제가 직접 배송 흐름을 챙기고, 변동이 생기면 바로 말씀드리겠습니다.",
                "지연된 만큼 더 안전하게 도착할 수 있도록 택배사에 당부했습니다.",
                "지금 바로 담당자에게 연락해서 '긴급 배송' 딱지를 붙여달라고 했습니다."
            ],
            EN: ["Contacted the manager personally.", "Pushed for movement.", "Monitoring heavily."]
        },
        refund_req: {
            KO: [
                "불편함 없으시도록 제가 환불 접수 절차를 직접 밟았습니다.",
                "반품이 확인되면 제가 바로 확인해서 환불 승인을 올리겠습니다.",
                "고객님께서 신경 쓰실 일 없도록 시스템상 접수를 마쳤습니다.",
                "빠른 환불을 위해 담당 부서에 메모를 남겨두었습니다.",
                "수거만 잘 해주시면 나머지는 제가 다 알아서 챙기겠습니다."
            ],
            EN: ["Authorized personally.", "Handling it all.", "Queued with priority notes."]
        }
    },
    D: { // Instructions (Polite, Detailed)
        default: {
            KO: ["궁금한 점 있으시면 밤 늦게라도 편하게 연락 주세요.", "제가 끝까지 책임지겠습니다."],
            EN: ["Contact anytime.", "Taking responsibility."]
        },
        delay: { KO: ["오늘 하루만 조금 더 여유를 다져 기다려 주시길 부탁드립니다.", "내일 저녁까지 못 받으시면 꼭 저에게 다시 알려주세요."], EN: ["Please bear with us.", "Let me know tomorrow."] },
        refund_req: { KO: ["상품은 원래 포장 그대로 문 앞에 놔주시면 됩니다.", "구성품만 잘 챙겨주시면 나머지는 신경 안 쓰셔도 됩니다."], EN: ["Leave as is.", "Check accessories."] }
    },
    E: { // ETA (Positive, Reassuring, Buffered)
        default: {
            KO: ["최대한 빨리 해결해 드릴게요.", "빛의 속도로 처리하겠습니다."],
            EN: ["Solving fast.", "Speedy fix."]
        },
        delay: { KO: ["내일 중으로는 꼭! 도착할 것으로 예상됩니다.", "늦어도 모레 퇴근 전엔 받으실 수 있을 거예요."], EN: ["Tomorrow for sure!", "By day after tomorrow."] },
        refund_req: { KO: ["영업일 기준 3일 뒤면 입금 알림이 띵동! 울릴 예정입니다.", "내일 아침에 취소 완료 문자가 갈 수 있습니다."], EN: ["Ping in 3 days.", "Text tomorrow."] }
    },
    F: { // Closing (Warm, Memorable)
        KO: [
            "믿고 기다려 주셔서 정말 감사합니다. 오늘도 행복하세요!",
            "고객님의 너른 양해에 깊이 감사드리며, 꽃길만 걸으세요.",
            "부족한 점이 많지만, 늘 노력하는 ReplyGen이 되겠습니다.",
            "환절기 건강 유의하시고, 늘 좋은 일만 가득하시길 응원해요!",
            "다시 한번 죄송하고 감사합니다. 편안한 밤 되세요.",
            "소중한 인연에 감사드립니다. 적게 일하고 많이 버세요!",
            "언제든 또 찾아주세요. 항상 여기 있겠습니다.",
            "저희 제품과 함께 즐거운 추억 만드시길 바라요.",
            "고객님의 하루가 별처럼 빛나기를 바랍니다.",
            "감사합니다. 사랑합니다 고객님! ❤️"
        ],
        EN: [
            "Thank you for your warmth and patience.",
            "We truly appreciate you standing by us.",
            "Wishing you a day full of smiles.",
            "Best regards from your friends at ReplyGen.",
            "Stay awesome!",
            "Sending you good vibes.",
            "Thanks for being the best part of ReplyGen.",
            "Have a wonderful rest of your day.",
            "We are always here for you.",
            "With gratitude and care."
        ]
    }
};
