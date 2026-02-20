import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createOrder, getOrders } from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  orders: router({
    create: publicProcedure
      .input(
        z.object({
          fullName: z.string().min(1, "Full name is required"),
          email: z.string().email("Invalid email"),
          phone: z.string().min(1, "Phone number is required"),
          shippingAddress: z.string().min(1, "Shipping address is required"),
        })
      )
      .mutation(async ({ input }) => {
        return createOrder({
          fullName: input.fullName,
          email: input.email,
          phone: input.phone,
          shippingAddress: input.shippingAddress,
        });
      }),
    list: publicProcedure.query(async () => {
      return getOrders();
    }),
  }),
});

export type AppRouter = typeof appRouter;
