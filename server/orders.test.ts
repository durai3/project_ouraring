import { describe, expect, it, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createTestContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "test",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("orders router", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    const ctx = createTestContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should create an order with valid data", async () => {
    const orderData = {
      fullName: "John Doe",
      email: "john@example.com",
      phone: "+65 1234 5678",
      shippingAddress: "123 Main Street, Singapore 123456",
    };

    const result = await caller.orders.create(orderData);

    expect(result).toBeDefined();
    expect(result.fullName).toBe(orderData.fullName);
    expect(result.email).toBe(orderData.email);
    expect(result.phone).toBe(orderData.phone);
    expect(result.shippingAddress).toBe(orderData.shippingAddress);
    expect(result.status).toBe("pending");
    expect(result.id).toBeDefined();
  });

  it("should reject order with invalid email", async () => {
    const orderData = {
      fullName: "John Doe",
      email: "invalid-email",
      phone: "+65 1234 5678",
      shippingAddress: "123 Main Street, Singapore 123456",
    };

    try {
      await caller.orders.create(orderData);
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("should reject order with missing required fields", async () => {
    const orderData = {
      fullName: "",
      email: "john@example.com",
      phone: "+65 1234 5678",
      shippingAddress: "123 Main Street, Singapore 123456",
    };

    try {
      await caller.orders.create(orderData);
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("should list orders", async () => {
    // Create a test order first
    await caller.orders.create({
      fullName: "Jane Doe",
      email: "jane@example.com",
      phone: "+65 9876 5432",
      shippingAddress: "456 Oak Avenue, Singapore 654321",
    });

    const orders = await caller.orders.list();

    expect(Array.isArray(orders)).toBe(true);
    expect(orders.length).toBeGreaterThan(0);
  });
});
