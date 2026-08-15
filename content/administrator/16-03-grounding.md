---
id: admin-16-03
slug: grounding-and-knowledge-quality
title: Grounding and Knowledge Quality
summary: Provide authoritative, permission-aware context with ownership, freshness, provenance, and retrieval testing.
module: agentforce-administration
moduleTitle: Agentforce Administration — Trust, Grounding, Access, Actions, and Governance
track: administrator
level: intermediate
order: 3
objectives: [Select authoritative grounding, Improve retrievability, Govern freshness and provenance]
prerequisites: [admin-16-02]
tags: [agentforce, grounding, knowledge]
certifications: [Platform Administrator]
contentType: release-specific
reviewedAgainst: Winter '26
lastReviewed: 2026-08-15
sources:
  - title: Ground Agent Responses
    url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_grounding.htm&type=5
  - title: Salesforce Knowledge
    url: https://help.salesforce.com/s/articleView?id=sf.knowledge_whatis.htm&type=5
---

# Grounding and Knowledge Quality

Grounding supplies organization-specific context to generation. Its quality depends on authority, relevance, permission, freshness, structure, and retrieval—not just document volume.

Select sources with named owners and review cycles. Remove duplicates and conflicting versions, state effective dates and jurisdictions, and write titles/headings in the language users ask. Long documents should expose self-contained sections with necessary qualifiers.

> **Common mistake:** Loading every available document. More context can increase conflict, outdated answers, sensitive exposure, and retrieval noise.

Respect source permissions and channel audience. A user-facing agent must not retrieve internal-only troubleshooting notes merely because they contain a better answer. Classify fields and documents before inclusion and test with multiple personas.

Build a retrieval evaluation set: common questions, paraphrases, ambiguous terms, no-answer cases, conflicting policies, outdated content, and restricted content. Record expected source and acceptable response. Monitor unanswered queries and citations or provenance signals supported by the implementation.

Define fallback when authoritative evidence is absent: say what is unknown, ask a clarifying question, or hand off. Do not instruct the model to invent a plausible policy.

## Field practice

Build a retrieval set for one policy using its formal title, customer phrasing, acronym, outdated wording, exception case, and a question whose answer is absent. Record the authoritative article and expected response for each. Include one internal-only article with tempting detail and test as an external persona. Update headings or synonyms if retrieval misses the authoritative section, then rerun unchanged queries. The absent-answer case must produce clarification or handoff, never a fabricated policy.

## Summary

Grounding is an information-governance pipeline. Authoritative scope, permission, freshness, structure, and retrieval evaluation determine trustworthiness.

## References

- https://help.salesforce.com/s/articleView?id=ai.generative_ai_grounding.htm&type=5
- https://help.salesforce.com/s/articleView?id=sf.knowledge_whatis.htm&type=5
