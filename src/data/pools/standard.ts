import { PoolSet } from "./types";

export const STANDARD_POOL: PoolSet = {
    A: {
        KO: [
            "안녕하세요, 고객님. ReplyGen입니다.",
            "고객님, 안녕하세요. 문의 확인했습니다.",
            "안녕하세요. 담당자입니다.",
            "반갑습니다, 고객님. 상담을 도와드리겠습니다.",
            "문의주셔서 감사합니다. 내용 확인했습니다."
        ],
        EN: [
            "Hello, customer.",
            "Greetings from Support.",
            "Hi there, checking your details now.",
            "Hello, we have received your inquiry.",
            "Thank you for reaching out."
        ]
    },
    B: { // Empathy / Acknowledge (Concise)
        default: {
            KO: ["문의주신 내용 확인했습니다.", "이용에 불편을 드려 죄송합니다."],
            EN: ["Inquiry noted.", "Sorry for the inconvenience."]
        },
        delay: {
            KO: [
                "배송이 예정보다 지연되고 있어 죄송합니다.",
                "약속된 일정보다 늦어져 사과드립니다.",
                "배송 지연으로 불편을 드려 죄송합니다.",
                "예상보다 배송이 늦어지고 있는 점 양해 부탁드립니다.",
                "물류 사정으로 인해 배송이 지연되었습니다."
            ],
            EN: ["Sorry for the shipping delay.", "Apologies regarding the late delivery.", "Delivery is taking longer than expected."]
        },
        refund_req: {
            KO: [
                "환불 요청 확인했습니다.",
                "상품에 만족하지 못하셨다니 죄송합니다.",
                "반품 및 환불 접수 확인하였습니다.",
                "이용에 불편을 드려 죄송합니다. 환불 도와드리겠습니다.",
                "요청하신 환불 건 내용 확인했습니다."
            ],
            EN: ["Refund request received.", "Sorry the item didn't suit you.", "Processing your refund inquiry."]
        }
    },
    C: { // Action (Business/Operational)
        default: {
            KO: ["담당 부서에 전달했습니다.", "규정에 따라 처리하겠습니다."],
            EN: ["Forwarded to team.", "Processing per policy."]
        },
        delay: {
            KO: [
                "택배사에 확인 요청을 보냈습니다.",
                "이동 현황을 모니터링하고 있습니다.",
                "배송 흐름을 조회 중입니다.",
                "택배사 측에 신속 배송을 요청했습니다.",
                "현재 위치를 추적하고 있습니다."
            ],
            EN: ["Checking with carrier.", "Monitoring status.", "Requested updates."]
        },
        refund_req: {
            KO: [
                "반품 입고 확인 후 환불 절차가 진행됩니다.",
                "수거 완료 시 순차적으로 환불 예정입니다.",
                "검수 후 이상이 없으면 환불됩니다.",
                "절차에 따라 취소 처리를 예약했습니다.",
                "반품 송장이 확인되면 환불 단계로 넘어갑니다."
            ],
            EN: ["Refund after receipt.", "Processing upon return.", "Queued for refund."]
        }
    },
    D: { // Instructions (Direct)
        default: {
            KO: ["추가 문의는 남겨주세요.", "확인 부탁드립니다."],
            EN: ["Any questions?", "Please check."]
        },
        delay: {
            KO: ["조금만 더 기다려 주시기 바랍니다.", "변동 시 안내드리겠습니다."],
            EN: ["Please wait.", "Will update you."]
        },
        refund_req: {
            KO: ["상품을 문 앞에 놔주세요.", "포장을 꼼꼼히 부탁드립니다."],
            EN: ["Leave at door.", "Pack securely."]
        }
    },
    E: { // ETA (Buffered)
        default: {
            KO: ["순차적으로 처리될 예정입니다.", "확인 후 안내드리겠습니다."],
            EN: ["Processed in order.", "Will notify."]
        },
        delay: {
            KO: ["1~2일 내 도착 예상됩니다.", "곧 업데이트될 예정입니다."],
            EN: ["Expect in 1-2 days.", "Updates soon."]
        },
        refund_req: {
            KO: ["검수 후 3~5 영업일 소요 예정입니다.", "카드사별로 기간이 상이할 수 있습니다."],
            EN: ["3-5 biz days.", "Varies by bank."]
        }
    },
    F: {
        KO: ["감사합니다.", "좋은 하루 되세요.", "ReplyGen 드림.", "이용해 주셔서 감사합니다."],
        EN: ["Thank you.", "Have a nice day.", "Best regards.", "Thanks."]
    }
};
