# SupportFlow

A MERN help desk for a small support team. When a booking fails, the customer can follow one request from the first report to the final rating. The admin sees who owns each request, and the assigned agent can reply without asking the customer to repeat the problem.

![Agent replying to a customer about a failed booking](docs/chat.png)

## What each person can do

| Role | Workflow |
| --- | --- |
| Customer | Register, describe a problem, set category and priority, track updates, chat after assignment, rate and close a resolved ticket. |
| Admin | Create agent accounts, search and filter all requests, assign or transfer active tickets and review conversations. |
| Agent | See assigned requests, exchange messages, use Pending while investigating and mark the issue Resolved. |

A new ticket starts as **New**. Assignment changes it to **Open**. An agent can switch between **Open** and **Pending** before choosing **Resolved**. The customer's rating closes the ticket. The dashboard counts resolved and closed requests together as solved.

<details>
<summary>View admin inbox and customer feedback screenshots</summary>

![Admin inbox before assignment](docs/inbox.png)

![Customer view after rating and closing the ticket](docs/closed.png)

</details>

## Run locally

Use Node.js 22.12+ and npm. Start MongoDB locally on port 27017, or provide an Atlas connection string. The two folders have independent package files and lockfiles. Start both terminals in the repository root.

**Terminal 1 · Express API**

```sh
cd server
npm ci
npm run dev
```

**Terminal 2 · React app**

```sh
cd frontend
npm ci
npm run dev
```

Open [localhost:8000](http://localhost:8000). On first startup with a new database the server creates an admin and prints its email and random password once. Save these privately. Restarting the server does not reset an existing admin. Public registration creates customers only.

### Configuration

Local defaults work without environment files. To change them, copy the relevant .env.example to .env inside that folder before startup. Never commit credentials.

| Location | Setting | Default |
| --- | --- | --- |
| server | MONGO_URI | mongodb://127.0.0.1:27017/supportflow |
| server | PORT | 5000 |
| server | CLIENT_URL | http://localhost:8000 |
| server | JWT_SECRET | Random at startup. Set a private random value for sessions to survive restarts. |
| frontend | VITE_SERVER_URL | http://localhost:5000 |

For Atlas, use a database user, allow the machine's IP and include the database name in MONGO_URI. For a browser CORS error, match CLIENT_URL to the exact Vite origin including its port and restart the API. For a port change, also edit frontend/vite.config.js. Never put a JWT secret or database URI in frontend variables.

## Two-minute demonstration

1. Sign in as admin. Choose **Agents**, create an agent and return to **Inbox**.
2. Open a separate browser session. Register a customer and report “Payment deducted but booking failed” under Payment. Choose High priority.
3. In the admin inbox, open the new ticket, select the agent and click **Assign ticket**.
4. Sign in as the agent in a third session. Reply to the ticket and watch the customer window update without a reload.
5. Mark it Pending, then Resolved. In the customer window choose a rating, add a comment and close the ticket. Check the activity history and solved count.

Use separate browser profiles or fresh tabs opened by typing the URL. Duplicating a tab may copy the session. The booking and payment examples are simulated.

## Architecture and implementation

React, Vite, Tailwind CSS and React Router power the UI. Node.js and Express handle REST requests. Mongoose stores the data in MongoDB. Socket.IO sends live update and typing events. Passwords use bcrypt and the API checks JWTs.

| Source | Responsibility |
| --- | --- |
| frontend/src/pages and components | Role dashboards, ticket forms, chat and feedback |
| frontend/src/context and hooks | Session, socket connection and data refresh |
| frontend/src/services | HTTP requests and error handling |
| server/src/routes and middleware | Endpoint routing, login checks and role permissions |
| server/src/controllers and services | Request handling, ticket access and status transitions |
| server/src/models | User, Ticket, Message, Notification and Feedback schemas |
| server/src/sockets | Authenticated connections and typing events |
| server/tests | API and persistence tests using Node's test runner |

**Example request.** POST /api/v1/tickets takes the customer ID from the verified login. The controller calls the ticket service, which validates the fields and creates a MongoDB document. The server tells the admin inbox to refresh. For details and chat, the same access filter checks the ticket owner or assigned agent.

**Why separate messages?** The inbox can load ticket summaries without loading every conversation. HTTP saves replies first. Socket.IO signals the relevant sessions to fetch current data again, including after reconnecting. This keeps the database authoritative at the cost of extra reads.

## Verification

With a local MongoDB instance running, run **npm test** inside server. Tests create a randomly named supportflow_test_ database on local port 27017 and remove that database afterwards. Even if the app uses Atlas, these tests require local MongoDB. Run **npm run build** inside frontend to check the production build.

| Check | Observed outcome |
| --- | --- |
| React production build | Passed |
| API integration workflow | Passed all five subtests covering account permissions, ticket visibility, assignment, messaging, notifications, status changes and feedback |
| Database checks | Verified initial and final ticket states, stored message count and one feedback record |
| Three-session Chromium demo | Verified registration, assignment, live replies in both directions, resolution and rating without manual reloads |

The browser demo was run separately. The included npm test command covers the backend. The screenshots use sample data.

## Known limitations

- One company, manual assignment and local accounts. No email recovery, file uploads, SLA timers or billing integration.
- The inbox and chat load full lists. Pagination would be the next improvement for larger teams.
- Updates shows the latest 30 notifications. Multiple writes such as feedback and closure are separate operations.
- Intended for local demonstration. Before public hosting, replace console-based admin provisioning, review session storage and add rate limits.

## AI development experience

ChatGPT/Codex assisted with the initial MERN implementation, tracing the frontend origin mismatch, writing integration tests and checking the three-role browser workflow.

### Code0

Code0 usage has not yet been documented. The following are suggested verification tasks, not claims of completed Code0 work. Replace this section with actual development notes before submission.

| Task to perform with Code0 | Evidence to record |
| --- | --- |
| Trace the registration request from Vite to Express and check the allowed origin. | What Code0 suggested and the browser result after restarting. |
| Review the ticket access filter and add a test for a reassigned agent losing access. | The changed test and its pass/fail result. |
| Inspect chat refresh behavior and check a reconnect with two sessions. | What happened to missed messages and which suggestion you accepted or rejected. |
