# Router error button submits the parent form

Use Node.js 20.19+ on the 20.x line, or Node.js 22.12 or later.
Run `npm ci` and `npm run dev`, then open the local URL printed by Vite.
In development the error details start expanded.

The parent route renders a form. Its child loader throws and the child route
renders TanStack Router’s exported `ErrorComponent`. The form counts submit
events and prevents navigation.

1. Observe that **Form submissions** starts at **0**.
2. Click **Hide Error**. The details disappear and the counter reaches **1**.
3. Click **Show Error**. The details return and the counter reaches **2**.

Expected behavior is for the counter to stay at **0** through both clicks.
