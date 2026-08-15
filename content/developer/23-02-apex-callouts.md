---
id: dev23-02
slug: apex-http-callouts
title: Apex HTTP Callouts
summary: Implement bounded, authenticated, observable callouts with typed payloads and explicit failures.
module: integrations-and-delivery
moduleTitle: Integrations, APIs, Callouts, OAuth, Events, Packaging, CI/CD, and Agentforce Extensions
track: developer
level: advanced
order: 2
objectives: [Build an HTTP callout, Use Named Credentials, Classify remote failures and retries]
prerequisites: [dev20-03, dev21-03, dev23-01]
tags: [callouts, http, named-credentials, integration]
certifications: [Platform Developer I]
contentType: evergreen
reviewedAgainst: "Winter '26"
lastReviewed: 2026-08-15
sources:
  - title: Apex Callouts
    url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts.htm
  - title: Named Credentials
    url: https://developer.salesforce.com/docs/platform/named-credentials/guide/get-started.html
---

# Apex HTTP Callouts

An Apex callout crosses the Salesforce transaction boundary. Named Credentials and External Credentials separate endpoint and authentication policy from code.

```apex
HttpRequest request = new HttpRequest();
request.setEndpoint('callout:Incident_API/incidents');
request.setMethod('POST');
request.setHeader('Content-Type', 'application/json');
request.setTimeout(10000);
request.setBody(JSON.serialize(payload));

HttpResponse response = new Http().send(request);
if (response.getStatusCode() < 200 || response.getStatusCode() >= 300) {
    throw new IncidentGatewayException('Incident API rejected the request.');
}
```

Do not log authorization headers or sensitive bodies. Parse successful responses into typed DTOs and validate required fields.

## Transaction design

Callout and DML ordering is constrained. A queueable job is often appropriate after a record change: it starts a new transaction, requeries current state, and performs the remote call. The initiating UI must then communicate asynchronous completion honestly.

> **Common mistake:** Retrying every non-2xx response. Authentication and validation failures normally require configuration or data repair, while selected timeouts and server failures may be retryable.

Use bounded retries with backoff and an idempotency key recognized by the remote system. Persist attempt and terminal outcome when operations teams need recovery. Respect callout count, timeout, request, response, and heap limits.

Test method, endpoint, headers, payload, status classes, malformed JSON, and timeout behavior with `HttpCalloutMock`.

> **Field note:** A remote 200 response is transport success. Validate the business acknowledgement before marking local work complete.

## Summary

Callouts require managed credentials, typed contracts, bounded time and payload, classified failures, idempotent retries, and operational status beyond the database transaction.

## References

- [Apex Callouts](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts.htm)
- [Named Credentials](https://developer.salesforce.com/docs/platform/named-credentials/guide/get-started.html)
