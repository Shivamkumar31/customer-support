# SupportFlow — MERN Help Desk

A role-based customer-support platform built with the MERN stack. SupportFlow helps a small support team manage a request from the first customer report through agent assignment, live conversation, resolution, and customer feedback.

**[Open the live application](https://frontend-vp12-epi34vi1u-shivamkumar31s-projects.vercel.app/login)** · **[GitHub repository](https://github.com/Shivamkumar31/customer-support)** · **[Backend service](https://customer-support-34sf.onrender.com/)**

> **Demo note:** The live app may take a short time to respond if the backend is waking up. Demo accounts are shared privately for evaluation. Never publish passwords, JWT secrets, MongoDB credentials, or other private configuration in this repository.

---

## Project overview

A customer can report a problem, follow its status, and communicate with the assigned support agent. Admins manage agents and ticket assignment, while agents investigate and resolve requests.

### User roles

| Role | Main capabilities |
|---|---|
| **Customer** | Register, create tickets, choose category and priority, track progress, chat after assignment, rate the resolution, and close a resolved ticket. |
| **Agent** | View assigned tickets, communicate with customers, update ticket status, and mark issues as pending or resolved. |
| **Admin** | Create agent accounts, view and filter tickets, assign or transfer tickets, and review conversations. |

### Ticket lifecycle

A new ticket starts with **New** status. When an admin assigns it, the status becomes **Open**. An agent can move it between **Open** and **Pending** while investigating, then mark it **Resolved**. The customer can submit feedback and close the ticket. Dashboard statistics count resolved and closed tickets together as solved.

---

## Live demo

Open the [SupportFlow login page](https://frontend-vp12-epi34vi1u-shivamkumar31s-projects.vercel.app/login).

### Video walkthrough

**Google Drive demo:** [Add your video link here](GOOGLE_DRIVE_VIDEO_LINK)

Upload the walkthrough to Google Drive, change its sharing permission to **Anyone with the link — Viewer**, and replace `GOOGLE_DRIVE_VIDEO_LINK` with the share URL. The video should demonstrate the Admin, Customer, and Agent workflows in separate browser sessions.

### Demo admin account

| Field | Value |
|---|---|
| Role | Admin |
| Email | `admin@supportflow.local` |
| Password | 9029acf325032c6b5cef81bc |

Do not publish the admin password in this repository. Share it directly with the reviewer through a private channel.

For a complete walkthrough, use three separate browser profiles or private sessions so that the customer, agent, and admin sessions do not overwrite one another. Ask the project owner for the current demo passwords.

### Two-minute reviewer walkthrough

1. **Admin:** Sign in and open **Agents**. Create an agent if a demo agent is not already available, then open **Inbox**.
2. **Customer:** In another browser session, register or sign in and create a ticket such as `Payment deducted but booking failed`. Choose **Payment** and **High** priority.
3. **Admin:** Open the new ticket, select an agent, and assign it.
4. **Agent:** In a third session, open the assigned ticket and send a reply.
5. **Customer:** Check that the reply appears in the customer session. Send a response to verify the reverse direction.
6. **Agent:** Change the ticket to **Pending**, then **Resolved**.
7. **Customer:** Submit a rating and comment, then close the ticket.
8. **Verify:** Review the ticket history and dashboard solved count.

The booking/payment scenario is simulated; SupportFlow does not process real payments or bookings.

---

## Screenshots and diagrams

### Application screenshots

#### 1. Admin inbox — ticket management

The admin can review incoming tickets, search by subject, filter requests, and monitor ticket statistics.

<img width="1682" height="871" alt="image" src="https://github.com/user-attachments/assets/22440cda-68c3-4561-a9e8-9bf78dd5ce07" />


#### 2. Agent conversation — real-time support

The assigned agent can review ticket details, reply to the customer, change status, and view the activity history.

<img width="1425" height="857" alt="image" src="https://github.com/user-attachments/assets/b5ec1f3e-dfce-4fe9-828c-46100e342b47" />


#### 3. Customer view — closed ticket and feedback

After resolution, the customer can review the conversation, submit a rating and comment, and close the ticket.

<img width="1436" height="876" alt="image" src="https://github.com/user-attachments/assets/775d29fa-5c06-4bfe-bb7f-722b8bbc2f26" />


### Architecture and design diagrams

The diagrams below document the data model, request lifecycle, role workflow, and application architecture.

### 1. Database / ER diagram

<img width="1626" height="2632" alt="mermaid-diagram (3)" src="https://github.com/user-attachments/assets/d0470153-fd53-4375-b673-c12629f5654b" />


### 2. Ticket creation API sequence
<img width="1074" height="2696" alt="mermaid-diagram" src="https://github.com/user-attachments/assets/741018eb-649d-4b2e-b5ef-c2147f7d8b80" />



### 3. End-to-end role workflow

<img width="1268" height="4570" alt="mermaid-diagram (1)" src="https://github.com/user-attachments/assets/1bb2e2b8-2e0a-46cb-b9ac-77c7df7f444f" />


### 4. Application architecture

<img width="1074" height="2696" alt="mermaid-diagram" src="https://github.com/user-attachments/assets/431f4bc2-87a4-4f69-b4e3-4d238ad3b3f0" />


---

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Real-time communication | Socket.IO |
| Testing | Node.js test runner, API integration tests |
| Deployment | Vercel (frontend), Render (backend) |

---

## How the application works

### Create a ticket

1. The customer submits the ticket form in the React frontend.
2. The frontend sends `POST /api/v1/tickets` with the user's JWT.
3. Express authentication middleware verifies the token and identifies the logged-in user.
4. Authorization checks that the user has permission to create a customer ticket.
5. The controller passes the validated input and authenticated user to the ticket service.
6. The service creates the ticket document through Mongoose and MongoDB.
7. The API returns **201 Created** with the ticket data.
8. The frontend navigates to the ticket details page using the returned ticket ID.

The customer ID is taken from the verified session, not trusted from a client-supplied ID.

### Messages and real-time updates

Messages are stored separately from ticket documents so the inbox can load ticket summaries without loading every conversation. HTTP requests persist messages first. Socket.IO then signals relevant connected sessions to refresh their data. The database remains the source of truth; clients can fetch the latest state again after reconnecting.

### Ticket access

Ticket details and conversations are restricted to authorized users, such as the ticket's customer, its assigned agent, and an administrator. Role checks and ticket-level access checks are performed on the backend.

---

## Project structure

```text
customer-support/
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── context/          # Session and shared application state
│   │   ├── hooks/            # Reusable React hooks
│   │   ├── pages/            # Role dashboards and ticket screens
│   │   └── services/         # HTTP requests and error handling
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── controllers/      # Request handlers
│   │   ├── middleware/       # Authentication and authorization
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   └── sockets/          # Socket.IO events
│   └── tests/                # API and persistence tests
├── docs/
│   ├── admin-inbox.webp
│   ├── agent-chat.webp
│   ├── customer-closed-ticket.webp
│   ├── er-diagram.webp
│   ├── sequence-diagram.webp
│   ├── workflow-diagram.webp
│   └── architecture-diagram.webp
└── README.md
```

---

## Run locally

### Prerequisites

- Node.js **22.12 or later**
- npm
- MongoDB running locally on port `27017`, or a MongoDB Atlas connection string
- Git

The frontend and server have separate package files and lockfiles. Run each in a separate terminal from the repository root.

### 1. Clone the repository

```bash
git clone https://github.com/Shivamkumar31/customer-support.git
cd customer-support
```

### 2. Start the backend

```bash
cd server
npm ci
npm run dev
```

The API uses port `5000` by default.

### 3. Start the frontend

Open a second terminal at the repository root:

```bash
cd frontend
npm ci
npm run dev
```

Open the local frontend URL printed by Vite. The default configured frontend origin is `http://localhost:8000`; if your Vite configuration prints a different port, use that URL and keep the backend CORS setting in sync.

### 4. First admin account

On a brand-new database, the server creates an initial admin account and prints its email and randomly generated password in the server terminal. Save the credentials privately. Restarting the server does not reset an existing admin account. Public registration creates customer accounts only.

---

## Environment configuration

Local defaults are provided. To override them, copy the relevant `.env.example` file to `.env` inside that application folder.

| Location | Variable | Default / purpose |
|---|---|---|
| `server` | `MONGO_URI` | `mongodb://127.0.0.1:27017/supportflow` |
| `server` | `PORT` | `5000` |
| `server` | `CLIENT_URL` | `http://localhost:8000` |
| `server` | `JWT_SECRET` | Random value at startup; set a private value to keep sessions valid across restarts. |
| `frontend` | `VITE_SERVER_URL` | `http://localhost:5000` |

For MongoDB Atlas, create a database user, allow your machine's IP address, and include the database name in the connection string.

If the browser reports a CORS error, make `CLIENT_URL` match the exact frontend origin, including its port, and restart the API. If you change the frontend port, also update `frontend/vite.config.js`.

**Security:** Never put `JWT_SECRET` or `MONGO_URI` in frontend environment variables. Do not commit `.env` files or real demo passwords.

---

## Tests and build checks

Run backend tests from the `server` directory:

```bash
npm test
```

The integration tests use a MongoDB database with a randomly generated `supportflow_test_` name on local port `27017`, then remove that test database. A local MongoDB instance is required even if the application itself uses Atlas.

Build the frontend from the `frontend` directory:

```bash
npm run build
```

### Verification recorded for this project

| Check | Recorded outcome |
|---|---|
| React production build | Passed |
| Backend API integration workflow | Five subtests passed, covering account permissions, ticket visibility, assignment, messaging, notifications, status changes, and feedback |
| Database checks | Initial/final ticket states, stored message count, and one feedback record verified |
| Three-session browser walkthrough | Registration, assignment, two-way live replies, resolution, and rating verified without manual reloads |

The browser walkthrough was run separately from the backend `npm test` command. Screenshots use sample data.

---

## Current limitations and next improvements

- Designed for a single support team with manual ticket assignment.
- No email-based password recovery, file uploads, SLA timers, or billing integration.
- Inbox and chat currently load full lists; pagination would help as ticket volume grows.
- The Updates view displays the latest 30 notifications.
- Multi-step operations such as feedback submission and ticket closure are separate writes.
- Before wider public use, improve admin provisioning, review session storage, and add API rate limiting.

---

## AI-assisted development disclosure

AI tools, including ChatGPT and Codex, were used as development assistants during implementation and debugging. They supported:

- Investigating frontend-to-backend integration and configuration issues.
- Tracing REST API requests across routes, middleware, controllers, and services.
- Suggesting and reviewing code fixes for identified issues.
- Reviewing authentication, authorization, and ticket-access logic.
- Identifying edge cases and supporting the creation of backend integration tests.
- Reviewing the three-role browser workflow and improving project documentation.

AI-generated suggestions were reviewed and checked against the code, tests, and application behavior before being accepted.

**Product clarification:** AI is part of the development workflow; it is not currently an integrated SupportFlow feature. Ticket assignment is performed manually by the admin.

---

## Author

**Shivam Kumar**  
B.Tech, Computer Science and Engineering — IIIT Kottayam

- GitHub: [@Shivamkumar31](https://github.com/Shivamkumar31)
- Project: [SupportFlow](https://github.com/Shivamkumar31/customer-support)

---

<p align="center">
  Built to make customer support requests easier to track, assign, and resolve.
</p>
