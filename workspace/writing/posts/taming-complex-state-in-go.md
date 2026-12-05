---
title: Taming complex state in Go
date: 2026-03-13
updated: 2026-07-27
description: "How explicit workflow definitions, state-machine and multi-place markings, transition guards, events and audit trails handle complex state in Go."
tags: [go, workflows, state-machines]
---

A `status` column works until a domain needs parallel approvals, guarded transitions, or an
audit of how an object reached its current state. At that point the problem is not storing a
string. It is defining which transitions are legal and keeping side effects at known
boundaries.

`oullin/workflow` was extracted from work on domain objects with branching lifecycles. The
library provides two related models: a conventional state machine, where a subject occupies
one place, and a Petri-net-style workflow, where it can occupy more than one place.

Source and current API documentation live in
[`oullin/workflow`](https://github.com/oullin/workflow).

## Choose the marking model first

A single-state workflow fits a linear lifecycle such as:

```text
draft -> pending -> active -> suspended
```

A multi-place marking fits a process where legal review and finance approval can both be
active and both must complete before publication. Flattening that into one status usually
creates compound names or state flags whose valid combinations are not defined anywhere.

The definition builder makes places and transitions explicit:

```go
definition, err := workflow.NewDefinitionBuilder().
    AddPlace("draft").
    AddPlace("payment_pending").
    AddPlace("active").
    SetInitialPlaces("draft").
    AddTransition("collect_payment", []string{"draft"}, []string{"payment_pending"}).
    AddTransition("activate", []string{"payment_pending"}, []string{"active"}).
    Build()
if err != nil {
    return err
}
```

What matters is not the fluent syntax. You can validate and review the topology separately
from the service method that invokes a transition.

## Keep state storage outside the engine

The marking store connects the workflow to a domain object through explicit getters and
setters rather than requiring the domain type to embed a framework base type:

```go
markingStore := &store.SingleState[*Subscription]{
    Getter: func(subscription *Subscription) string {
        return subscription.State
    },
    Setter: func(subscription *Subscription, state string) {
        subscription.State = state
    },
}
```

That boundary also leaves persistence to the application. Updating an in-memory marking and
committing a database transaction are separate operations.
Callers still need a transaction strategy and idempotent side effects.

## Guards and events have different jobs

A guard answers whether a transition may occur. Authorisation, required fields, and business
preconditions belong there when they can be evaluated without performing the transition's
consequence.

Events expose the transition lifecycle to application code. They can support audit records,
notifications, or follow-up work. Handlers need the same care as in any event system: you
must know the order they run in, failures need a policy, and a retried handler must not
duplicate an external effect.

An audit trail is useful because it records transitions consistently. It does not replace the
application's actor identity or persistence boundary. The application has to supply those
values correctly.

## Diagrams are generated output

The library can emit Graphviz DOT from a definition. That is useful in design reviews because
the diagram comes from the same topology the engine executes.

```go
dumper := &workflow.GraphvizDumper{}
dot := dumper.Dump(definition)
```

The generated graph is evidence. A decorative "workflow" cover image is not, so I left the old
article artwork out of this archive.

Use this kind of engine when legal transitions and branching state are part of the domain. A
small enum and a switch remain easier to operate when the lifecycle is small.
