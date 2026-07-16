# Permission Matrix Builder

## What This Library Does

Permission Matrix Builder is a simple Role Based Access Control (RBAC) library built with TypeScript. It allows developers to define permissions in one place and use them throughout an application. The library checks whether a user is allowed to perform an action on a resource and can also protect Express routes with middleware. It supports multiple roles, wildcard permissions, deny rules, and ownership checks.

## Installation

Clone the repository.

```bash
git clone <repository-url>
```

Move into the project folder.

```bash
cd permission-matrix-builder
```

Install the project dependencies.

```bash
npm install
```

## Running Tests

Run all tests using:

```bash
npm test
```

All tests should pass before making changes to the project.

## Defining the Matrix (DSL Reference)

The permission matrix is defined in `src/config/matrix.ts`.

Example:

```ts
export const matrix = {
  viewer: {
    allow: [
      {
        resource: "article",
        actions: ["read"],
      },
    ],
  },

  editor: {
    allow: [
      {
        resource: "article",
        actions: ["update"],
        ownership: "own",
      },
    ],
  },

  admin: {
    allow: [
      {
        resource: "*",
        actions: ["*"],
      },
    ],

    deny: [
      {
        resource: "user",
        actions: ["delete"],
      },
    ],
  },
};
```

Each role contains permission rules.

Each rule has a resource and one or more actions.

Roles can contain both allow and deny rules.

The permission matrix is validated before the library starts.

## Checking a Permission

Use the `hasPermission()` function.

```ts
const user = {
  id: "editor1",
  roles: ["editor"],
};

const resource = {
  ownerId: "editor1",
};

const allowed = hasPermission(user, "update", "article", resource);
```

The function returns `true` when access is allowed and `false` when access is denied.

### Example 1

```ts
const allowed = hasPermission(user, "read", "article", resource);
```

### Example 2

```ts
const allowed = hasPermission(user, "update", "article", resource);
```

### Example 3

```ts
const allowed = hasPermission(user, "delete", "user", resource);
```

## Attaching the Middleware

Protect a route using the `authorize()` middleware.

```ts
router.put("/articles/:id", authorize("update", "article"), (req, res) => {
  res.json({
    message: "Article updated successfully",
  });
});
```

The middleware checks permissions before the route handler runs.

If permission is denied, the middleware returns a **403 Forbidden** response.

If permission is allowed, the request continues to the route handler.

## Multiple Roles

A user can have more than one role.

The library checks every role assigned to the user.

If one role grants permission and no deny rule blocks it, access is allowed.

Example:

```ts
const user = {
  id: "user1",
  roles: ["viewer", "editor"],
};
```

## Wildcard Actions

A wildcard allows every action on a resource.

Example:

```ts
allow: [
  {
    resource: "article",
    actions: ["*"],
  },
];
```

This allows every action on the article resource without listing each action individually.

## Deny Rules and Precedence

Deny rules always have higher priority than allow rules.

Example:

```ts
allow: [
  {
    resource: "*",
    actions: ["*"],
  },
],

deny: [
  {
    resource: "user",
    actions: ["delete"],
  },
],
```

Even though every action is allowed, deleting users is denied.

If no permission matches a request, access is denied by default.

## Ownership Checks

Ownership rules allow users to perform actions only on resources they own.

Example:

```ts
allow: [
  {
    resource: "article",
    actions: ["update"],
    ownership: "own",
  },
];
```

The library compares the user's `id` with the resource's `ownerId`.

If the values match, access is allowed.

If the values do not match, access is denied.

The middleware expects the application to provide the resource so the owner can be checked.

## Role Inheritance

Role inheritance is not implemented in this version of the library.

Each role defines its own permissions directly in the permission matrix.

## Known Limitations

The permission matrix is stored in memory.

Authentication is not included.

The application must provide the current user before authorization.

The application must provide the resource owner for ownership checks.
