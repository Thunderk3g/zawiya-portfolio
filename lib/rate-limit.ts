import { Ratelimit } from "@upstash/ratelimit";
import { kv } from "@vercel/kv";

const hasKv =
  !!process.env.KV_REST_API_URL && !!process.env.KV_REST_API_TOKEN;

type LimitResult = {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
};

type RatelimitLike = {
  limit: (identifier: string) => Promise<LimitResult>;
};

export const ratelimit: RatelimitLike = hasKv
  ? new Ratelimit({
      redis: kv,
      limiter: Ratelimit.slidingWindow(5, "1 h"),
      analytics: true,
      prefix: "ratelimit:contact",
    })
  : {
      limit: async () => ({
        success: true,
        limit: 0,
        remaining: 0,
        reset: 0,
      }),
    };
