export type Intent =
    | "delay" | "refund_req" | "exchange_req" | "return_req"
    | "wrong_missing" | "damaged" | "out_of_stock" | "address_change"
    | "status_check" | "coupon_comp" | "product_inq" | "as_service";

export interface PoolSet {
    A: { KO: string[]; EN: string[] };
    B: Partial<Record<Intent | "default", { KO: string[]; EN: string[] }>>;
    C: Partial<Record<Intent | "default", { KO: string[]; EN: string[] }>>;
    D: Partial<Record<Intent | "default", { KO: string[]; EN: string[] }>>;
    E: Partial<Record<Intent | "default", { KO: string[]; EN: string[] }>>;
    F: { KO: string[]; EN: string[] };
}
