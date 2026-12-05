import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { api } from "../src/api.js";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

test("api() returns parsed JSON on GET success", async () => {
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    return new Response(JSON.stringify([{ code: "INT2204" }]), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  const data = await api("/courses");
  assert.deepEqual(data, [{ code: "INT2204" }]);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "http://127.0.0.1:8000/courses");
  assert.equal(calls[0].options.method, "GET");
  assert.deepEqual(calls[0].options.headers, {});
});

test("api() sends JSON Content-Type header when body is provided and handles 204", async () => {
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    return new Response(null, { status: 204 });
  };

  const result = await api("/enrollments/22000004/WEB-01", {
    method: "DELETE",
    body: { reason: "test" },
  });

  assert.equal(result, null);
  assert.equal(calls[0].options.method, "DELETE");
  assert.deepEqual(calls[0].options.headers, {
    "Content-Type": "application/json",
  });
  assert.equal(calls[0].options.body, JSON.stringify({ reason: "test" }));
});

test("api() surfaces string detail and HTTP status on error responses", async () => {
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ detail: "Lop hoc phan da het cho" }), {
      status: 409,
      headers: { "Content-Type": "application/json" },
    });

  await assert.rejects(
    () => api("/enrollments", { method: "POST", body: {} }),
    (err) => {
      assert.equal(err.status, 409);
      assert.equal(err.message, "HTTP 409: Lop hoc phan da het cho");
      return true;
    },
  );
});

test("api() joins validation error array details", async () => {
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        detail: [
          { msg: "String should have at least 8 characters" },
          { msg: "Field required" },
        ],
      }),
      {
        status: 422,
        headers: { "Content-Type": "application/json" },
      },
    );

  await assert.rejects(
    () => api("/enrollments", { method: "POST", body: {} }),
    (err) => {
      assert.equal(err.status, 422);
      assert.equal(
        err.message,
        "HTTP 422: String should have at least 8 characters; Field required",
      );
      return true;
    },
  );
});

test("api() rethrows AbortError without wrapping", async () => {
  const abortError = new DOMException("The operation was aborted.", "AbortError");
  globalThis.fetch = async () => {
    throw abortError;
  };

  await assert.rejects(() => api("/courses"), (err) => err === abortError);
});
