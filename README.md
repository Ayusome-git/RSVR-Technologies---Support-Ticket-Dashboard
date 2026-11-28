# SupportDesk — Support Ticket Dashboard

## Project overview

SupportDesk is a lightweight support ticket management dashboard built for the RSVR Technologies ReactJS internship technical assessment. It demonstrates asynchronous data fetching, pessimistic status updates, deterministic error recovery, client-side filtering, and accessible keyboard navigation.

## Features

- **Asynchronous ticket fetching**: Loads initial tickets from an in-memory mock API with simulated network latency.
- **Loading and empty states**: Displays a loading indicator while fetching and an actionable empty state when no tickets match the active filter.
- **Status filtering**: Filter tickets by `All`, `Open`, `In progress`, or `Resolved` with live matching counts.
- **Ticket status updates**: Update ticket statuses directly from a native select control using a pessimistic update flow.
- **Deterministic first-save failure**: The first valid status-changing save request after a fresh page load deterministically fails so error handling can be tested reliably.
- **Error recovery and retry**: Preserves the attempted status on failure and provides a one-click `Retry` action both inline and globally when filtered away.
- **Keyboard accessibility**: Semantic HTML, native controls, visible focus indicators, `aria-pressed`, `aria-busy`, `role="alert"`, `aria-live="polite"`, and focus restoration when a retried ticket moves out of the active filter.
- **Responsive design**: Desktop table layout (`md` and above) and mobile card layout without horizontal overflow.

## Technology stack

- React 19
- TypeScript (strict mode)
- Vite
- Tailwind CSS v4
- Lucide React
- ESLint

## Local setup

```bash
git clone https://github.com/Ayusome-git/RSVR-Technologies---Support-Ticket-Dashboard.git
cd RSVR-Technologies---Support-Ticket-Dashboard
npm install
npm run dev
```

Open the local development URL printed in your terminal (typically `http://localhost:5173`).

Additional scripts:

```bash
npm run build
npm run lint
```

## How to reproduce the failed save

1. Refresh the application.
2. Wait for all three tickets to load.
3. Select the `Open` filter.
4. Locate ticket `#101`, `Invoice PDF fails to download`.
5. Change its status from `Open` to `In progress`.
6. Wait for the mock API to reject the first save.
7. Verify that the ticket still displays `Open`.
8. Verify that the error message and `Retry` button are visible.
9. Verify that the `Open` and `In progress` counts remain unchanged.

## How to verify the successful retry

1. Click `Retry`.
2. Wait for the save to complete.
3. Verify that the error disappears.
4. Verify that ticket `#101` disappears from the `Open` filter.
5. Verify that the `Open` filter displays the empty state.
6. Select `In progress`.
7. Verify that tickets `#101` and `#102` are visible.
8. Verify that the counts are `Open: 0`, `In progress: 2`, `Resolved: 1`.
9. Verify that subsequent status updates succeed normally.

## Implementation decisions

- **Pessimistic update strategy**: The canonical `tickets` state is only updated after `updateTicketStatus` resolves, ensuring the UI badge, selector, and summary counts always reflect confirmed server state.
- **Deterministic first failure**: A module-level `hasFailedFirstSave` flag in `src/services/ticketApi.ts` guarantees the first valid status-changing save fails after a fresh page load, making verification predictable rather than flaky.
- **Derived state**: Filtered tickets and summary counts (`Total Tickets`, `Open`, `In Progress`, `Resolved`) are computed directly from the canonical `tickets` state and `activeFilter` during render, avoiding redundant state synchronization bugs.
- **Preserved retry target**: Failed save metadata (`ticketId`, `targetStatus`, `errorMessage`) is stored separately from `tickets`, so clicking `Retry` re-submits the exact attempted status without requiring the user to re-select it, and request IDs prevent stale responses from overwriting newer updates.

## Known limitations

- The mock API stores tickets in memory; refreshing the page resets all ticket statuses and the deterministic failure flag.
- Only one status update request is allowed at a time to keep concurrent state transitions simple and predictable.

## AI tool usage

Google Antigravity was used to assist with implementation, UI development, and debugging.

