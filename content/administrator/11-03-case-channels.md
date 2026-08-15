---
id: admin-11-03
slug: email-web-and-digital-intake
title: Email, Web, and Digital Intake
summary: Normalize multi-channel case creation while protecting deliverability, identity, and data quality.
module: service-cloud
moduleTitle: Service Cloud — Cases, Queues, Assignment, Escalation, Knowledge, and Entitlements
track: administrator
level: intermediate
order: 3
objectives: [Compare case intake channels, Prevent duplicate threads, Secure inbound data]
prerequisites: [admin-11-02]
tags: [email-to-case, web-to-case, channels]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Email-to-Case
    url: https://help.salesforce.com/s/articleView?id=sf.customizesupport_email.htm&type=5
  - title: Web-to-Case
    url: https://help.salesforce.com/s/articleView?id=sf.setting_up_web-to-case.htm&type=5
---

# Email, Web, and Digital Intake

Service channels create Cases with different identity, formatting, attachment, and threading behavior. Normalize essential fields while preserving the source needed for troubleshooting and reporting.

Email-to-Case converts messages and uses thread identifiers to associate replies. Configure routing addresses, verified forwarding, ownership, priority defaults, and email security. Test replies, forwards, altered subjects, attachments, out-of-office loops, and messages from unknown contacts.

Web-to-Case accepts public submissions and therefore requires spam protection, safe field exposure, validation, and a privacy notice. Never expose internal control fields simply because they are convenient for routing.

> **Common mistake:** Building separate lifecycles for every channel. Channel is an intake attribute; process variation should reflect service need.

Define deduplication and parent/major-incident procedures. Set clear acknowledgements without disclosing sensitive data. Monitor failed email services, unmatched replies, spam volume, attachment size, channel-specific response time, and cases missing contact/account context.

Review release-specific capabilities and limits before enabling new messaging channels. Pilot operational staffing and escalation along with the technology.

## Field practice

Send a controlled email conversation through Email-to-Case: original request, customer reply, agent reply, forwarded message, changed subject, attachment, and out-of-office response. Verify thread association and prevent loops. Submit equivalent data through Web-to-Case using only public-safe fields, including spam and oversized inputs. Compare resulting Case source, owner, contact match, priority, acknowledgement, and routing. Any channel-specific difference should be intentional, documented, and covered by monitoring rather than discovered from customer complaints.

## Summary

Multi-channel intake needs secure public fields, reliable threading, normalized routing data, and monitoring for failure and duplication.

## References

- https://help.salesforce.com/s/articleView?id=sf.customizesupport_email.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.setting_up_web-to-case.htm&type=5
