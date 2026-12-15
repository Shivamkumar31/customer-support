import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import mongoose from "mongoose";
import app from "../src/app.js";
import { startSockets } from "../src/sockets/index.js";
import { createUser } from "../src/services/authService.js";
import Ticket from "../src/models/Ticket.js";
import Message from "../src/models/Message.js";
import Feedback from "../src/models/Feedback.js";

const server = createServer(app);
const database = "supportflow_test_" + randomUUID().replaceAll("-", "");
const password = randomUUID();
let base, admin, customer, other, agent, agentId, path;

async function request(method, url, token, body, expected = 200) {
  const response = await fetch(base + url, {
    method,
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify(body)
  });

  const data = await response.json();
  assert.equal(response.status, expected, method + " " + url + " " + (data.message || ""));
  return data;
}

function account(name) {
  return { name, email: name + "@example.com", password };
}

async function login(name) {
  const session = await request("POST", "/auth/login", null, account(name));
  return session.token;
}

before(async () => {
  // Use a fresh database, independent of the developer's MONGO_URI.
  await mongoose.connect("mongodb://127.0.0.1:27017/" + database, { serverSelectionTimeoutMS: 5000 });
  app.locals.io = startSockets(server);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  base = "http://127.0.0.1:" + server.address().port + "/api/v1";

  await createUser(account("owner"), "admin");
  admin = await login("owner");
  await request("POST", "/auth/register", null, { ...account("sam"), role: "admin" }, 201);
  customer = await login("sam");
  await request("POST", "/auth/register", null, account("raj"), 201);
  other = await login("raj");
});

after(async () => {
  await app.locals.io?.close();
  if (mongoose.connection.name === database) await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

test("single-company support workflow", async t => {
  await t.test("reject anonymous requests, duplicate emails and role escalation", async () => {
    await request("GET", "/tickets", null, undefined, 401);
    await request("POST", "/auth/register", null, account("sam"), 409);
    await request("POST", "/agents", customer, account("priya"), 403);
    await request("POST", "/tickets", customer, {}, 400);
  });

  await t.test("persist a new ticket and restrict its history", async () => {
    const ticket = await request("POST", "/tickets", customer, {
      subject: "Booking failed", description: "Payment went through", category: "Booking", priority: "High"
    }, 201);
    path = "/tickets/" + ticket._id;
    assert.equal((await Ticket.findById(ticket._id)).status, "New");
    await request("GET", path, other, undefined, 404);
    await request("GET", path + "/messages", other, undefined, 404);
    await request("POST", path + "/messages", customer, { content: "Hi" }, 409);
  });

  await t.test("admin creates an agent and assigns the ticket", async () => {
    const user = await request("POST", "/agents", admin, account("priya"), 201);
    agentId = user._id;
    agent = await login("priya");
    await request("GET", path, agent, undefined, 404);
    await request("PATCH", path + "/assign", admin, { agentId });
    const ticket = await request("GET", path, agent);
    assert.equal(ticket.agentId._id, agentId);
    assert.equal(ticket.status, "Open");
  });

  await t.test("save chat, notify the recipient and mark notifications read", async () => {
    await request("POST", path + "/messages", customer, { content: "  " }, 400);
    await request("POST", path + "/messages", customer, { content: "Help" }, 201);
    await request("POST", path + "/messages", agent, { content: "Checking" }, 201);
    assert.equal(await Message.countDocuments(), 2);
    const messages = await request("GET", path + "/messages", customer);
    assert.equal(messages[1].content, "Checking");
    const updates = await request("GET", "/notifications", customer);
    assert.equal(updates[0].isRead, false);
    await request("PATCH", "/notifications/read", customer, {});
    assert.equal((await request("GET", "/notifications", customer))[0].isRead, true);
  });

  await t.test("only the agent resolves and only the owner rates once", async () => {
    await request("PATCH", path + "/status", customer, { status: "Resolved" }, 403);
    for (const status of ["Pending", "Resolved"]) {
      await request("PATCH", path + "/status", agent, { status });
    }
    await request("POST", path + "/feedback", other, { rating: 5 }, 404);
    await request("POST", path + "/feedback", customer, { rating: 6 }, 400);
    await request("POST", path + "/feedback", customer, { rating: 5 });
    await request("POST", path + "/feedback", customer, { rating: 4 }, 400);
    assert.equal(await Feedback.countDocuments(), 1);
    assert.equal((await Ticket.findOne()).status, "Closed");
    await request("POST", path + "/messages", agent, { content: "Late" }, 409);
  });
});
